#!/usr/bin/env python3
"""
Generate dual-voice (Female: Erinome, Male: Achird) Gemini 3.8 TTS studio audio
for ALL options (both right and wrong) in Social Fluency "Check real situations"
quizzes, mastered linearly to -16.0 LUFS (24 kHz mono 64 kbps MP3).

Writes deterministic clip keys to public/audio/artico-course/v1/index/lesson-NNN.json:
  - quiz-<qid>-opt<i>, quiz-<qid>-opt<i>__female, quiz-<qid>-opt<i>__male
  - quiz-<qid>, quiz-<qid>__female, quiz-<qid>__male (pointing to correctIndex)
"""
from __future__ import annotations

import argparse
import base64
import concurrent.futures
import hashlib
import json
import os
import random
import re
import subprocess
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.request
import wave
from pathlib import Path

FEMALE_VOICE = "Erinome"
MALE_VOICE = "Achird"

VOICE_STYLE = {
    FEMALE_VOICE: (
        "Warm, clear young American woman in her twenties, natural everyday "
        "conversational spoken English, clear enunciation, steady moderate pace, "
        "pure dry studio audio"
    ),
    MALE_VOICE: (
        "Warm, clear young American man in his twenties, natural everyday "
        "conversational spoken English, clear enunciation, steady moderate pace, "
        "pure dry studio audio"
    ),
}


class GCloudAuth:
    def __init__(self, project_override: str | None = None):
        self._lock = threading.Lock()
        self._token: str | None = None
        self._fetched_at = 0.0
        self._env = os.environ.copy()
        if "CLOUDSDK_PYTHON" not in self._env:
            self._env["CLOUDSDK_PYTHON"] = sys.executable
        self.project = project_override or self._detect_project()
        if not self.project:
            raise RuntimeError("No Google Cloud project found; pass --project")

    def _detect_project(self) -> str:
        env_proj = os.environ.get("GOOGLE_CLOUD_PROJECT") or os.environ.get("GCLOUD_PROJECT")
        if env_proj:
            return env_proj.strip()
        out = subprocess.check_output(
            ["gcloud", "config", "get-value", "project"],
            stderr=subprocess.DEVNULL, text=True, env=self._env,
        ).strip()
        return "" if out in ("", "(unset)") else out

    def invalidate(self) -> None:
        with self._lock:
            self._token = None
            self._fetched_at = 0.0

    def get_token(self) -> str:
        with self._lock:
            now = time.time()
            if self._token and (now - self._fetched_at) < 2700:
                return self._token
            for cmd in (
                ["gcloud", "auth", "application-default", "print-access-token"],
                ["gcloud", "auth", "print-access-token"],
            ):
                try:
                    tok = subprocess.check_output(cmd, stderr=subprocess.DEVNULL, text=True, env=self._env).strip()
                    if tok:
                        self._token = tok
                        self._fetched_at = now
                        return tok
                except Exception:
                    continue
            raise RuntimeError("Could not obtain Google Cloud access token")


def deterministic_clip_rel(voice: str, text: str) -> str:
    seed = f"sf-quiz-opt:v28:g38:64k:{voice}:{text}"
    h1 = hashlib.sha256(seed.encode("utf-8")).hexdigest()[:24]
    h2 = hashlib.sha256((seed + ":v28").encode("utf-8")).hexdigest()[:12]
    return f"clips/{h1[:2]}/{h1}-{h2}.mp3"


def probe_duration(mp3_path: Path) -> float:
    p = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(mp3_path)],
        capture_output=True, text=True, check=True,
    )
    return round(float(p.stdout.strip()), 3)


def synthesize_wav(auth: GCloudAuth, model: str, voice: str, text: str, out_wav: Path, max_retries: int = 8) -> None:
    url = (
        f"https://aiplatform.googleapis.com/v1/projects/{auth.project}"
        f"/locations/global/publishers/google/models/{model}:generateContent"
    )
    payload = json.dumps({
        "contents": [{
            "role": "user",
            "parts": [{"text": text, "speechMetadata": {"style": VOICE_STYLE[voice]}}],
        }],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}},
        },
    }).encode("utf-8")

    backoff = 1.5
    for attempt in range(1, max_retries + 1):
        token = auth.get_token()
        req = urllib.request.Request(
            url, data=payload, method="POST",
            headers={
                "Authorization": f"Bearer {token}",
                "x-goog-user-project": auth.project,
                "Content-Type": "application/json; charset=utf-8",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=90) as resp:
                body = json.loads(resp.read().decode("utf-8"))
                parts = (body.get("candidates") or [{}])[0].get("content", {}).get("parts") or []
                inline = next((p["inlineData"] for p in parts if "inlineData" in p), None)
                if not inline or not inline.get("data"):
                    raise RuntimeError(f"Empty audio for {voice}: {text}")
                raw = base64.b64decode(inline["data"])
                mime = inline.get("mimeType", "")
                if "wav" in mime.lower() or raw[:4] == b"RIFF":
                    out_wav.write_bytes(raw)
                else:
                    with wave.open(str(out_wav), "wb") as wf:
                        wf.setnchannels(1)
                        wf.setsampwidth(2)
                        wf.setframerate(24000)
                        wf.writeframes(raw)
                return
        except urllib.error.HTTPError as e:
            if e.code == 401 and attempt < max_retries:
                auth.invalidate()
                time.sleep(1.0)
                continue
            if e.code in (429, 500, 502, 503, 504) and attempt < max_retries:
                time.sleep(backoff + random.uniform(0.2, 0.8))
                backoff = min(backoff * 1.8, 30.0)
                continue
            raise RuntimeError(f"Vertex TTS HTTP {e.code} ({voice} '{text}'): {e.read().decode('utf-8', 'replace')[:240]}")
        except Exception:
            if attempt < max_retries:
                time.sleep(backoff + random.uniform(0.2, 0.8))
                backoff = min(backoff * 1.8, 30.0)
                continue
            raise


def master_wav_to_mp3(in_wav: Path, out_mp3: Path) -> float:
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    tid = threading.get_ident()
    tmp_pre = Path(str(out_mp3) + f".{tid}.pre.wav")
    tmp_mp3 = Path(str(out_mp3) + f".{tid}.tmp.mp3")
    try:
        subprocess.run([
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-i", str(in_wav),
            "-af", (
                "silenceremove=start_periods=1:start_duration=0.04:start_threshold=-42dB:detection=peak,"
                "areverse,"
                "silenceremove=start_periods=1:start_duration=0.06:start_threshold=-42dB:detection=peak,"
                "areverse,"
                "highpass=f=75,"
                "acompressor=threshold=-22dB:ratio=2.8:attack=8:release=140:makeup=3dB"
            ),
            "-ar", "24000", "-ac", "1", str(tmp_pre),
        ], check=True)

        p = subprocess.run(
            ["ffmpeg", "-hide_banner", "-i", str(tmp_pre), "-af", "ebur128", "-f", "null", "-"],
            capture_output=True, text=True, check=True,
        )
        m = re.findall(r"I:\s+(-?\d+(?:\.\d+)?)\s+LUFS", p.stderr)
        lufs = float(m[-1]) if m else -16.0
        gain = max(-18.0, min(24.0, -16.0 - lufs))

        subprocess.run([
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-i", str(tmp_pre),
            "-af", f"volume={gain:.2f}dB,alimiter=limit=0.74:attack=2:release=40:level=disabled:asc=0,apad=pad_dur=0.10",
            "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "64k", str(tmp_mp3),
        ], check=True)
        dur = probe_duration(tmp_mp3)
        if tmp_mp3.stat().st_size < 1100 or dur < 0.25:
            raise RuntimeError(f"Mastered clip too small/short: {out_mp3} ({dur}s)")
        os.replace(tmp_mp3, out_mp3)
        return dur
    finally:
        for p in (tmp_pre, tmp_mp3):
            if p.exists():
                p.unlink()


def build_global_existing_map(audio_root: Path) -> dict[tuple[str, str], list]:
    """Scan all lesson-001..145 indexes for existing dual-voice clips on disk."""
    existing: dict[tuple[str, str], list] = {}
    index_dir = audio_root / "index"
    for p in sorted(index_dir.glob("lesson-*.json")):
        try:
            idx = json.loads(p.read_text(encoding="utf-8"))
        except Exception:
            continue
        for k, entry in (idx.get("clips") or {}).items():
            if not isinstance(entry, list) or len(entry) < 3:
                continue
            t, asset, sec = entry[0], entry[1], entry[2]
            if not isinstance(t, str) or not isinstance(asset, str):
                continue
            if k.endswith("__female") and (t, "female") not in existing:
                if (audio_root / asset).exists():
                    existing[(t, "female")] = entry
            elif k.endswith("__male") and (t, "male") not in existing:
                if (audio_root / asset).exists():
                    existing[(t, "male")] = entry
    return existing


def process_lessons(
    repo_root: Path,
    lesson_nums: list[int],
    auth: GCloudAuth,
    model: str,
    workers: int,
    dry_run: bool = False,
) -> None:
    audio_root = repo_root / "public/audio/artico-course/v1"
    existing_by_text = build_global_existing_map(audio_root)

    # Load all target lessons and gather unique missing (text, gender, voice) jobs
    lessons_data: dict[int, tuple[dict, Path, dict]] = {}
    jobs: list[tuple[str, str, str]] = []
    seen_jobs: set[tuple[str, str]] = set()
    on_disk_reused = 0
    total_option_slots = 0

    for lesson_num in lesson_nums:
        lesson_path = repo_root / f"public/social-fluency/lessons/lesson-{lesson_num}.json"
        index_path = audio_root / f"index/lesson-{lesson_num:03d}.json"
        lesson = json.loads(lesson_path.read_text(encoding="utf-8"))
        idx = json.loads(index_path.read_text(encoding="utf-8"))
        lessons_data[lesson_num] = (lesson, index_path, idx)

        for q in lesson.get("situationalQuestions") or []:
            for opt in q.get("options") or []:
                total_option_slots += 1
                for gender, voice in (("female", FEMALE_VOICE), ("male", MALE_VOICE)):
                    if (opt, gender) in existing_by_text:
                        continue
                    rel = deterministic_clip_rel(voice, opt)
                    out_mp3 = audio_root / rel
                    if out_mp3.exists() and out_mp3.stat().st_size > 1100:
                        dur = probe_duration(out_mp3)
                        existing_by_text[(opt, gender)] = [opt, rel, dur]
                        on_disk_reused += 1
                        continue
                    if (opt, gender) not in seen_jobs:
                        seen_jobs.add((opt, gender))
                        jobs.append((opt, gender, voice))

    print(
        f"Batch lessons {lesson_nums[0]}..{lesson_nums[-1]} ({len(lesson_nums)} chapters): "
        f"{total_option_slots} option slots, {on_disk_reused} reused from disk cache, "
        f"{len(jobs)} new clips to synthesize (model={model}, workers={workers}).",
        flush=True,
    )
    if dry_run:
        return

    results: dict[tuple[str, str], list] = dict(existing_by_text)

    def run_one(job: tuple[str, str, str]) -> tuple[tuple[str, str], list]:
        text, gender, voice = job
        rel = deterministic_clip_rel(voice, text)
        out_mp3 = audio_root / rel
        if out_mp3.exists() and out_mp3.stat().st_size > 1100:
            dur = probe_duration(out_mp3)
            return (text, gender), [text, rel, dur]
        with tempfile.TemporaryDirectory() as td:
            wav_path = Path(td) / "raw.wav"
            synthesize_wav(auth, model, voice, text, wav_path)
            dur = master_wav_to_mp3(wav_path, out_mp3)
        return (text, gender), [text, rel, dur]

    if jobs:
        t0 = time.time()
        done = 0
        failed: list[tuple[tuple[str, str, str], str]] = []
        with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as ex:
            fut_map = {ex.submit(run_one, j): j for j in jobs}
            for fut in concurrent.futures.as_completed(fut_map):
                job = fut_map[fut]
                try:
                    k, entry = fut.result()
                    results[k] = entry
                except Exception as exc:
                    failed.append((job, str(exc)))
                done += 1
                if done % 50 == 0 or done == len(jobs):
                    elapsed = max(0.1, time.time() - t0)
                    rate = done / elapsed
                    eta_s = int((len(jobs) - done) / max(rate, 0.01))
                    print(
                        f"  [{done}/{len(jobs)}] synthesized & mastered "
                        f"({rate:.2f} clips/s, ETA ~{eta_s // 60}m{eta_s % 60:02d}s, failed={len(failed)})",
                        flush=True,
                    )
        if failed:
            sample = "; ".join(f"{j[1]}:{j[0][:40]} -> {err[:120]}" for j, err in failed[:5])
            raise RuntimeError(f"{len(failed)} clips failed to synthesize. First errors: {sample}")

    # Atomically update every target lesson index & verify 0 missing MP3s
    for lesson_num in lesson_nums:
        lesson, index_path, idx = lessons_data[lesson_num]
        clips: dict[str, list] = idx.setdefault("clips", {})
        questions = lesson.get("situationalQuestions") or []
        for q in questions:
            qid = q["id"]
            correct_idx = q["correctIndex"]
            for i, opt in enumerate(q["options"]):
                f_entry = results[(opt, "female")]
                m_entry = results[(opt, "male")]
                opt_key = f"quiz-{qid}-opt{i}"
                clips[opt_key] = [opt, f_entry[1], f_entry[2]]
                clips[f"{opt_key}__female"] = [opt, f_entry[1], f_entry[2]]
                clips[f"{opt_key}__male"] = [opt, m_entry[1], m_entry[2]]
                if i == correct_idx:
                    base_key = f"quiz-{qid}"
                    clips[base_key] = [opt, f_entry[1], f_entry[2]]
                    clips[f"{base_key}__female"] = [opt, f_entry[1], f_entry[2]]
                    clips[f"{base_key}__male"] = [opt, m_entry[1], m_entry[2]]

        missing = sum(
            1 for entry in clips.values()
            if isinstance(entry, list) and len(entry) >= 2 and not (audio_root / entry[1]).exists()
        )
        if missing:
            raise RuntimeError(f"Lesson {lesson_num}: {missing} missing MP3 files!")

        tmp_idx = Path(str(index_path) + ".tmp")
        tmp_idx.write_text(json.dumps(idx, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        os.replace(tmp_idx, index_path)

    print(
        f"DONE: updated {len(lesson_nums)} lesson indexes cleanly ({total_option_slots} option slots × 2 voices verified, 0 missing).",
        flush=True,
    )


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--lesson", type=int, default=None)
    ap.add_argument("--from", dest="from_lesson", type=int, default=None)
    ap.add_argument("--to", dest="to_lesson", type=int, default=None)
    ap.add_argument("--model", default="gemini-3.8-flash-tts")
    ap.add_argument("--workers", type=int, default=12)
    ap.add_argument("--project", default=None)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    if args.lesson is not None:
        lesson_nums = [args.lesson]
    elif args.from_lesson is not None and args.to_lesson is not None:
        lesson_nums = list(range(args.from_lesson, args.to_lesson + 1))
    else:
        ap.error("Specify either --lesson N or --from START --to END")

    repo_root = Path(__file__).resolve().parent.parent
    auth = GCloudAuth(args.project)
    process_lessons(repo_root, lesson_nums, auth, args.model, args.workers, dry_run=args.dry_run)


if __name__ == "__main__":
    main()
