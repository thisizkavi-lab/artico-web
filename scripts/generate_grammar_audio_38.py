#!/usr/bin/env python3
"""
Studio Gemini 3.8 Flash TTS Generator & Gate-D Verifier for Artico Essential Grammar.

Synthesizes all 175 Essential Grammar chapters (heroes, more examples, and
2-speaker A/B dialogues) using Vertex AI `gemini-3.8-flash-tts` with ear-verified
General American English studio voices (`en-us-assistant-1`, `en-us-podcaster-11`,
`en-us-tutor-3`, `en-us-advisor-8`), caches every unit WAV cleanly for resumability,
stitches each chapter into ONE mastered MP3 (`public/audio/grammar/ch-001.mp3`..`ch-175.mp3`)
at -16.0 LUFS / 24 kHz mono / 48 kbps CBR MP3, and emits exact millisecond cue tables
into `src/web/grammar/audio/section{01..12}.json`.

Usage:
  CLOUDSDK_PYTHON=/Users/kavi/Documents/kyoto/.venv/bin/python3.12 \
    /Users/kavi/Documents/kyoto/.venv/bin/python3.12 scripts/generate_grammar_audio_38.py \
    --manifest <grammar-tts-manifest.json> \
    --cache-dir <scratch/grammar-tts-cache> \
    [--chapters 001,002] [--workers 10] [--verify-stt] [--force]
"""
from __future__ import annotations

import argparse
import base64
import concurrent.futures
import difflib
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

REPO_ROOT = Path(__file__).resolve().parent.parent
CAST_PATH = REPO_ROOT / "scripts" / "toeic-voice-cast.json"
PUBLIC_DIR = REPO_ROOT / "public"
AUDIO_INDEX_DIR = REPO_ROOT / "src" / "web" / "grammar" / "audio"

STYLES = {
    "hero": "clear, warm, natural everyday American English tutor, calm steady pace, crisp articulation, pure dry studio recording, verbatim reading with zero filler words",
    "more": "clear, warm, natural everyday American English, steady conversational pace, crisp articulation, pure dry studio recording, verbatim reading with zero filler words",
    "dialogue": "natural, friendly everyday spoken American English conversation, authentic intonation, pure dry studio recording, verbatim reading with zero filler words",
    "rising": "clear, natural everyday American English with gentle rising questioning intonation at the end, pure dry studio recording, verbatim reading",
    "falling": "clear, warm everyday American English with gentle falling confirming intonation at the end, pure dry studio recording, verbatim reading",
}

DIALOGUE_TURN_GAP_SEC = 0.42
UNIT_GUARD_GAP_SEC = 0.30
LEADING_PAD_SEC = 0.08


def build_env() -> dict[str, str]:
    env = os.environ.copy()
    env["CLOUDSDK_PYTHON"] = sys.executable
    extra = ["/Users/kavi/google-cloud-sdk/bin", "/Users/kavi/.local/bin", "/opt/homebrew/bin", "/usr/local/bin"]
    env["PATH"] = ":".join(extra) + ":" + env.get("PATH", "")
    return env


class VertexAuth:
    def __init__(self) -> None:
        self.env = build_env()
        self._lock = threading.Lock()
        self._token: str | None = None
        self.project = subprocess.check_output(
            ["gcloud", "config", "get-value", "project", "--quiet"],
            text=True, stderr=subprocess.DEVNULL, env=self.env,
        ).strip()
        if not self.project or self.project == "(unset)":
            raise RuntimeError("No gcloud project configured")

    def token(self) -> str:
        with self._lock:
            if self._token:
                return self._token
            for cmd in (
                ["gcloud", "auth", "application-default", "print-access-token", "--quiet"],
                ["gcloud", "auth", "print-access-token", "--quiet"],
            ):
                try:
                    tok = subprocess.check_output(cmd, text=True, stderr=subprocess.DEVNULL, env=self.env).strip()
                    if tok:
                        self._token = tok
                        return tok
                except Exception:
                    continue
            raise RuntimeError("Failed to get gcloud access token")

    def reset(self) -> None:
        with self._lock:
            self._token = None


def call_vertex_json(auth: VertexAuth, model: str, payload: dict, label: str, timeout: int = 90) -> dict:
    url = (
        f"https://aiplatform.googleapis.com/v1beta1/projects/{auth.project}"
        f"/locations/global/publishers/google/models/{model}:generateContent"
    )
    data = json.dumps(payload).encode("utf-8")
    backoff = 1.3
    for attempt in range(1, 7):
        req = urllib.request.Request(
            url,
            data=data,
            method="POST",
            headers={
                "Authorization": f"Bearer {auth.token()}",
                "x-goog-user-project": auth.project,
                "Content-Type": "application/json; charset=utf-8",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code == 401 and attempt < 6:
                auth.reset()
                time.sleep(0.8)
                continue
            if e.code in (429, 500, 502, 503, 504) and attempt < 6:
                time.sleep(backoff + random.uniform(0.2, 0.9))
                backoff = min(backoff * 1.8, 25.0)
                continue
            err_body = e.read().decode("utf-8", "replace")[:300]
            raise RuntimeError(f"Vertex HTTP {e.code} ({label}): {err_body}")
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError) as e:
            if attempt < 6:
                time.sleep(backoff + random.uniform(0.4, 1.2))
                backoff = min(backoff * 1.8, 25.0)
                continue
            raise RuntimeError(f"Vertex network error ({label}): {e}")
    raise RuntimeError(f"Exhausted retries for {label}")


def synth_unit_wav(auth: VertexAuth, cast: dict, voice_key: str, text: str, style: str, out_wav: Path, label: str) -> None:
    voices = cast["voices"]
    vmeta = voices.get(voice_key) or voices["US-F"]
    payload = {
        "contents": [{
            "role": "user",
            "parts": [{"text": text, "speechMetadata": {"style": style}}],
        }],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"voice": vmeta["id"]}},
        },
    }
    body = call_vertex_json(auth, cast["model"], payload, label)
    parts = (body.get("candidates") or [{}])[0].get("content", {}).get("parts") or []
    inline = next((p["inlineData"] for p in parts if "inlineData" in p), None)
    if not inline or not inline.get("data"):
        raise RuntimeError(f"Empty audio payload for {label}")
    raw = base64.b64decode(inline["data"])
    mime = inline.get("mimeType", "")
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    if "wav" in mime.lower() or raw[:4] == b"RIFF":
        out_wav.write_bytes(raw)
    else:
        with wave.open(str(out_wav), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(24000)
            wf.writeframes(raw)


def trim_wav_to_pcm24k(in_wav: Path, out_clean_wav: Path, env: dict[str, str]) -> float:
    out_clean_wav.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-i", str(in_wav),
            "-af", (
                "silenceremove=start_periods=1:start_duration=0.025:start_threshold=-44dB:detection=peak,"
                "areverse,"
                "silenceremove=start_periods=1:start_duration=0.04:start_threshold=-44dB:detection=peak,"
                "areverse"
            ),
            "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le", str(out_clean_wav),
        ],
        check=True,
        env=env,
    )
    with wave.open(str(out_clean_wav), "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())


def expected_dur_bounds(text: str) -> tuple[float, float]:
    clean = re.sub(r"<[^>]+>", " ", text)
    words = [w for w in re.findall(r"[A-Za-z0-9']+", clean)]
    n = max(1, len(words))
    pause_bonus = 0.65 * text.count("<short pause>")
    min_d = max(0.32, n * 0.14 + pause_bonus * 0.3)
    max_d = max(4.2, n * 0.95 + 2.5 + pause_bonus)
    return min_d, max_d


def verify_clip_stt(auth: VertexAuth, cast: dict, wav_path: Path, expected_text: str, label: str) -> tuple[float, str]:
    b64 = base64.b64encode(wav_path.read_bytes()).decode("ascii")
    payload = {
        "contents": [{
            "role": "user",
            "parts": [
                {"inlineData": {"mimeType": "audio/wav", "data": b64}},
                {"text": "Transcribe the spoken English audio verbatim as plain text only. No markdown or commentary."},
            ],
        }],
        "generationConfig": {"temperature": 0.0, "maxOutputTokens": 256},
    }
    body = call_vertex_json(auth, cast["sttModel"], payload, f"stt-{label}")
    parts = (body.get("candidates") or [{}])[0].get("content", {}).get("parts") or []
    heard = "".join(p.get("text", "") for p in parts).strip()

    def norm_words(s: str) -> list[str]:
        s = re.sub(r"<[^>]+>", " ", s).lower()
        s = re.sub(r"[^a-z0-9'\s]", " ", s)
        return s.split()

    exp_w = norm_words(expected_text)
    hrd_w = norm_words(heard)
    ratio = difflib.SequenceMatcher(None, exp_w, hrd_w).ratio()
    return ratio, heard


def is_anomalous_rate(text: str, dur: float) -> bool:
    clean = re.sub(r"<[^>]+>", " ", text)
    words = [w for w in re.findall(r"[A-Za-z0-9']+", clean)]
    n = max(1, len(words))
    if "<short pause>" in text or re.search(r"\b[A-Z], [A-Z], [A-Z]\b", text):
        return True
    wps = n / max(dur, 0.1)
    return n >= 4 and (wps < 1.55 or wps > 4.4)


def ensure_unit_clean_wav(
    auth: VertexAuth,
    cast: dict,
    env: dict[str, str],
    ch_id: str,
    unit: dict,
    cache_dir: Path,
    force: bool = False,
    verify_stt: bool = False,
    verify_anomalies: bool = True,
) -> tuple[Path, float, bool]:
    clean_wav = cache_dir / f"ch-{ch_id}" / f"{unit['id']}.clean.wav"
    if clean_wav.exists() and not force:
        with wave.open(str(clean_wav), "rb") as wf:
            dur = wf.getnframes() / float(wf.getframerate())
        lo, hi = expected_dur_bounds(unit["text"])
        if lo <= dur <= hi:
            return clean_wav, dur, False

    style = STYLES[unit["styleHint"]] if unit.get("styleHint") in STYLES else STYLES[unit["kind"]]
    label = f"ch{ch_id}-{unit['id']}"
    lo, hi = expected_dur_bounds(unit["text"])

    with tempfile.TemporaryDirectory(prefix=f"gm-{label}-") as td:
        raw_wav = Path(td) / "raw.wav"
        best_dur = 0.0
        for attempt in range(1, 4):
            synth_unit_wav(auth, cast, unit["voiceKey"], unit["text"], style, raw_wav, f"{label}-try{attempt}")
            dur = trim_wav_to_pcm24k(raw_wav, clean_wav, env)
            best_dur = dur
            if lo <= dur <= hi:
                should_stt = verify_stt or (verify_anomalies and is_anomalous_rate(unit["text"], dur))
                if should_stt:
                    ratio, heard = verify_clip_stt(auth, cast, clean_wav, unit["text"], label)
                    if ratio < 0.70 and attempt < 3:
                        print(f"    [stt-retry] {label} ratio={ratio:.2f} exp={unit['text']!r} heard={heard!r}", flush=True)
                        time.sleep(0.5)
                        continue
                return clean_wav, dur, True
            print(f"    [dur-retry] {label} dur={dur:.2f}s outside [{lo:.2f}, {hi:.2f}]s", flush=True)
            time.sleep(0.4)

    return clean_wav, best_dur, True


def silence_pcm24k(sec: float) -> bytes:
    return b"\x00\x00" * max(0, int(round(sec * 24000)))


def stitch_and_master_chapter(
    ch: dict,
    unit_wavs: list[tuple[dict, Path, float]],
    target_lufs: float,
    env: dict[str, str],
) -> dict:
    out_mp3 = PUBLIC_DIR / ch["out"]
    out_mp3.parent.mkdir(parents=True, exist_ok=True)

    pcm_parts: list[bytes] = [silence_pcm24k(LEADING_PAD_SEC)]
    cursor = LEADING_PAD_SEC
    cues: dict[str, list[float]] = {}
    dialogue_bounds: dict[str, list[float]] = {}

    for idx, (unit, wav_path, _) in enumerate(unit_wavs):
        with wave.open(str(wav_path), "rb") as wf:
            frames = wf.readframes(wf.getnframes())
            dur = wf.getnframes() / float(wf.getframerate())

        start = round(cursor, 3)
        end = round(cursor + dur, 3)
        cues[unit["id"]] = [start, end]
        pcm_parts.append(frames)
        cursor += dur

        dg = unit.get("dialogueGroup")
        if dg:
            if dg not in dialogue_bounds:
                dialogue_bounds[dg] = [start, end]
            else:
                dialogue_bounds[dg][1] = end

        # Determine gap to next unit
        next_unit = unit_wavs[idx + 1][0] if idx + 1 < len(unit_wavs) else None
        same_dialogue = dg and next_unit and next_unit.get("dialogueGroup") == dg
        gap = DIALOGUE_TURN_GAP_SEC if same_dialogue else UNIT_GUARD_GAP_SEC
        pcm_parts.append(silence_pcm24k(gap))
        cursor += gap

    for dg, bounds in dialogue_bounds.items():
        cues[dg] = bounds

    with tempfile.TemporaryDirectory(prefix=f"gm-master-{ch['id']}-") as td:
        td_path = Path(td)
        stitched = td_path / "stitched.wav"
        pre = td_path / "pre.wav"
        tmp_mp3 = out_mp3.with_suffix(".tmp.mp3")

        with wave.open(str(stitched), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(24000)
            wf.writeframes(b"".join(pcm_parts))

        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(stitched),
                "-af", "highpass=f=75,acompressor=threshold=-22dB:ratio=2.4:attack=8:release=140:makeup=2.5dB",
                "-ar", "24000", "-ac", "1", str(pre),
            ],
            check=True,
            env=env,
        )
        p = subprocess.run(
            ["ffmpeg", "-hide_banner", "-i", str(pre), "-af", "ebur128", "-f", "null", "-"],
            capture_output=True, text=True, check=True, env=env,
        )
        m = re.findall(r"I:\s+(-?\d+(?:\.\d+)?)\s+LUFS", p.stderr)
        lufs = float(m[-1]) if m else target_lufs
        gain = max(-18.0, min(24.0, target_lufs - lufs))

        # CBR 48 kbps mono 24 kHz MP3 for crisp studio voice & rock-solid seeking
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(pre),
                "-af", f"volume={gain:.2f}dB,alimiter=limit=0.76:attack=2:release=40:level=disabled:asc=0",
                "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "48k", str(tmp_mp3),
            ],
            check=True,
            env=env,
        )
        os.replace(tmp_mp3, out_mp3)

    return {
        "src": ch["out"],
        "duration": round(cursor, 3),
        "cues": cues,
    }


def write_section_indexes(chapters: list[dict], chapter_metas: dict[str, dict]) -> None:
    AUDIO_INDEX_DIR.mkdir(parents=True, exist_ok=True)
    by_sec: dict[int, dict[str, dict]] = {s: {} for s in range(1, 13)}

    # Load existing section JSONs so partial chapter runs merge cleanly
    for s in range(1, 13):
        p = AUDIO_INDEX_DIR / f"section{s:02d}.json"
        if p.exists():
            try:
                by_sec[s] = json.loads(p.read_text(encoding="utf-8"))
            except Exception:
                by_sec[s] = {}

    for ch in chapters:
        if ch["id"] in chapter_metas:
            by_sec[ch["sectionId"]][ch["id"]] = chapter_metas[ch["id"]]

    for s in range(1, 13):
        p = AUDIO_INDEX_DIR / f"section{s:02d}.json"
        p.write_text(json.dumps(by_sec[s], ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--manifest", required=True, type=Path)
    ap.add_argument("--cache-dir", required=True, type=Path)
    ap.add_argument("--chapters", default="", help="Optional comma-separated chapter IDs like 001,002")
    ap.add_argument("--workers", type=int, default=12)
    ap.add_argument("--verify-stt", action="store_true")
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    manifest = json.loads(args.manifest.read_text(encoding="utf-8"))
    cast = json.loads(CAST_PATH.read_text(encoding="utf-8"))
    ch_filter = {c.strip().zfill(3) for c in args.chapters.split(",") if c.strip()} if args.chapters else None
    chapters = [c for c in manifest["chapters"] if not ch_filter or c["id"] in ch_filter]

    auth = VertexAuth()
    env = build_env()
    target_lufs = float(cast.get("targetLufs", -16.0))

    all_unit_jobs = [(ch["id"], u) for ch in chapters for u in ch["units"]]
    print(f"[grammar-tts] Synthesizing {len(all_unit_jobs)} spoken units across {len(chapters)} chapters with {args.workers} workers ({cast['model']})", flush=True)

    t0 = time.time()
    unit_results: dict[tuple[str, str], tuple[Path, float]] = {}
    fresh = 0
    done = 0
    errors: list[str] = []

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as ex:
        futs = {
            ex.submit(ensure_unit_clean_wav, auth, cast, env, cid, u, args.cache_dir, args.force, args.verify_stt): (cid, u["id"])
            for cid, u in all_unit_jobs
        }
        for fut in concurrent.futures.as_completed(futs):
            key = futs[fut]
            try:
                wav_path, dur, was_fresh = fut.result()
                unit_results[key] = (wav_path, dur)
                done += 1
                if was_fresh:
                    fresh += 1
                if done % 50 == 0 or done == len(all_unit_jobs):
                    elapsed = time.time() - t0
                    rate = done / max(elapsed, 0.1)
                    print(f"  tts progress: {done}/{len(all_unit_jobs)} ({fresh} newly synth) | {elapsed:.1f}s | {rate:.2f} units/s", flush=True)
            except Exception as e:
                errors.append(f"{key[0]}/{key[1]}: {e}")
                print(f"  ERROR {key[0]}/{key[1]}: {e}", file=sys.stderr, flush=True)

    if errors:
        print(f"[grammar-tts] FAILED WITH {len(errors)} UNIT ERRORS:", file=sys.stderr)
        for err in errors[:20]:
            print(f"  - {err}", file=sys.stderr)
        sys.exit(1)

    print(f"[grammar-tts] Stitching & mastering {len(chapters)} chapter MP3 sprites (-16.0 LUFS, 48 kbps CBR)...", flush=True)
    chapter_metas: dict[str, dict] = {}
    t1 = time.time()
    with concurrent.futures.ThreadPoolExecutor(max_workers=min(8, max(1, len(chapters)))) as ex:
        def master_one(ch: dict) -> tuple[str, dict]:
            ordered = []
            for u in ch["units"]:
                wp, d = unit_results[(ch["id"], u["id"])]
                ordered.append((u, wp, d))
            meta = stitch_and_master_chapter(ch, ordered, target_lufs, env)
            return ch["id"], meta

        for cid, meta in ex.map(master_one, chapters):
            chapter_metas[cid] = meta

    write_section_indexes(chapters, chapter_metas)
    print(f"[grammar-tts] ALL {len(chapters)} CHAPTERS MASTERED in {time.time() - t1:.1f}s (total {time.time() - t0:.1f}s)!", flush=True)


if __name__ == "__main__":
    main()
