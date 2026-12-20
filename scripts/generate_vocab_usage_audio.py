#!/usr/bin/env python3
"""
Generate dual-voice (Female Erinome + Male Achird) Gemini 3.8 Flash TTS studio
audio for Vocabulary flip-card spoken usage sentences (`src/web/vocab-usage/lessonXX.js`).

Masters each clip linearly to -16.0 LUFS as compact 24 kHz mono 48 kbps MP3
under `public/audio/artico-course/v1/clips/<xx>/<sha24>-<sha12>.mp3` and registers
`usage::<term>`, `usage::<term>__female`, and `usage::<term>__male` in
`public/audio/artico-course/v1/index/vocab-XX.json`.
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

MODEL = "gemini-3.8-flash-tts"
REPO_ROOT = Path(__file__).resolve().parent.parent
AUDIO_ROOT = REPO_ROOT / "public" / "audio" / "artico-course" / "v1"
FFMPEG = "/Users/kavi/.local/bin/ffmpeg" if Path("/Users/kavi/.local/bin/ffmpeg").exists() else "ffmpeg"

VOICES = {
    "female": (
        "Erinome",
        "Warm, natural young adult American female speaking casually to a friend at a relaxed, clear everyday pace. Natural conversational phrasing, never robotic or announcer-like.",
    ),
    "male": (
        "Achird",
        "Warm, natural young adult American male speaking casually to a friend at a relaxed, clear everyday pace. Natural conversational phrasing, never robotic or announcer-like.",
    ),
}


def get_gcloud_env() -> dict[str, str]:
    env = os.environ.copy()
    env["CLOUDSDK_PYTHON"] = sys.executable
    extra_paths = [
        "/Users/kavi/google-cloud-sdk/bin",
        "/opt/homebrew/bin",
        "/usr/local/bin",
        os.path.expanduser("~/.local/bin"),
    ]
    env["PATH"] = ":".join(extra_paths) + ":" + env.get("PATH", "")
    return env


class VertexAuth:
    def __init__(self) -> None:
        self.env = get_gcloud_env()
        self._lock = threading.Lock()
        self.project = subprocess.check_output(
            ["gcloud", "config", "get-value", "project", "--quiet"],
            text=True, stderr=subprocess.DEVNULL, env=self.env,
        ).strip()
        if not self.project or self.project == "(unset)":
            raise RuntimeError("No gcloud project configured")
        self._token: str | None = None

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
            raise RuntimeError("Failed to get Google Cloud access token")

    def reset(self) -> None:
        with self._lock:
            self._token = None


def deterministic_clip_rel(seed: str) -> str:
    h = hashlib.sha256(seed.encode("utf-8")).hexdigest()
    return f"clips/{h[:2]}/{h[:24]}-{h[24:36]}.mp3"


def synth_to_wav(auth: VertexAuth, voice: str, style: str, text: str, out_wav: Path, label: str) -> None:
    url = (
        f"https://aiplatform.googleapis.com/v1/projects/{auth.project}"
        f"/locations/global/publishers/google/models/{MODEL}:generateContent"
    )
    payload = {
        "contents": [{
            "role": "user",
            "parts": [{"text": text, "speechMetadata": {"style": style}}],
        }],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}},
        },
    }
    data = json.dumps(payload).encode("utf-8")
    backoff = 1.5
    for attempt in range(1, 7):
        req = urllib.request.Request(
            url, data=data, method="POST",
            headers={
                "Authorization": f"Bearer {auth.token()}",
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
                    raise RuntimeError(f"Empty audio payload for {label}")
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
            if e.code == 401 and attempt < 6:
                auth.reset()
                time.sleep(1.0)
                continue
            if e.code in (429, 500, 502, 503, 504) and attempt < 6:
                time.sleep(backoff + random.uniform(0.2, 0.9))
                backoff = min(backoff * 1.8, 25.0)
                continue
            raise RuntimeError(f"Vertex TTS HTTP {e.code} ({label}): {e.read().decode('utf-8', 'replace')[:300]}")
        except Exception:
            if attempt < 6:
                time.sleep(backoff)
                backoff = min(backoff * 1.6, 20.0)
                continue
            raise


def master_wav_to_mp3(in_wav: Path, out_mp3: Path) -> float:
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        trimmed = Path(td) / "trimmed.wav"
        subprocess.run([
            FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
            "-i", str(in_wav),
            "-af", (
                "highpass=f=70,"
                "silenceremove=start_periods=1:start_duration=0.02:start_threshold=-42dB:detection=peak,"
                "areverse,"
                "silenceremove=start_periods=1:start_duration=0.04:start_threshold=-42dB:detection=peak,"
                "areverse,"
                "apad=pad_dur=0.06"
            ),
            "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le", str(trimmed),
        ], check=True)
        # Measure loudness (two-pass linear loudnorm to -16 LUFS)
        probe = subprocess.run([
            FFMPEG, "-hide_banner", "-i", str(trimmed),
            "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json",
            "-f", "null", "-",
        ], capture_output=True, text=True, check=True)
        m = re.search(r"\{[\s\S]*\}", probe.stderr)
        af = "loudnorm=I=-16:TP=-1.5:LRA=11"
        if m:
            stats = json.loads(m.group(0))
            mi = stats.get("input_i", "-16")
            if mi != "-inf":
                af = (
                    f"loudnorm=I=-16:TP=-1.5:LRA=11:linear=true"
                    f":measured_I={mi}"
                    f":measured_LRA={stats.get('input_lra', '7')}"
                    f":measured_TP={stats.get('input_tp', '-2')}"
                    f":measured_thresh={stats.get('input_thresh', '-26')}"
                    f":offset={stats.get('target_offset', '0')}"
                )
        subprocess.run([
            FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
            "-i", str(trimmed),
            "-af", af,
            "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "48k",
            str(out_mp3),
        ], check=True)
        with wave.open(str(trimmed), "rb") as wf:
            secs = round(wf.getnframes() / float(wf.getframerate()), 3)
        return max(0.25, secs)


def load_lesson_usage(lesson_num: int) -> dict[str, str]:
    pad = f"{lesson_num:02d}"
    js_path = REPO_ROOT / "src" / "web" / "vocab-usage" / f"lesson{pad}.js"
    if not js_path.exists():
        raise FileNotFoundError(f"Missing {js_path}")
    out = subprocess.check_output(
        [
            "node", "-e",
            f"import({json.dumps(js_path.as_uri())}).then(m => {{"
            "  const d = m.default || m;"
            "  const res = {};"
            "  for (const [k, v] of Object.entries(d)) if (v && v.spoken) res[k] = v.spoken;"
            "  console.log(JSON.stringify(res));"
            "});",
        ],
        text=True,
        env={**os.environ, "PATH": "/opt/homebrew/bin:/usr/local/bin:" + os.environ.get("PATH", "")},
    )
    return json.loads(out)


def probe_mp3_duration(mp3_path: Path) -> float:
    out = subprocess.check_output([
        FFMPEG, "-hide_banner", "-i", str(mp3_path), "-f", "null", "-",
    ], stderr=subprocess.STDOUT, text=True)
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", out)
    if not m:
        return 2.5
    return round(int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3)), 3)


def generate_lesson(lesson_num: int, workers: int = 6, force: bool = False) -> None:
    pad = f"{lesson_num:02d}"
    usage_map = load_lesson_usage(lesson_num)
    index_path = AUDIO_ROOT / "index" / f"vocab-{pad}.json"
    idx = json.loads(index_path.read_text(encoding="utf-8"))
    clips = idx.setdefault("clips", {})

    tasks: list[tuple[str, str, str, str]] = []
    for term, sentence in usage_map.items():
        for gender in ("female", "male"):
            voice, _ = VOICES[gender]
            rel = deterministic_clip_rel(f"{MODEL}:vocab-usage:v1:{gender}:{voice}:{sentence}")
            out_mp3 = AUDIO_ROOT / rel
            clip_key = f"usage::{term}__{gender}"
            if not force and out_mp3.exists() and out_mp3.stat().st_size > 1500:
                if clip_key not in clips or clips[clip_key][0] != sentence or clips[clip_key][1] != rel:
                    secs = probe_mp3_duration(out_mp3)
                    clips[clip_key] = [sentence, rel, secs]
                continue
            tasks.append((term, sentence, gender, rel))

    print(f"[Lesson {pad}] {len(usage_map)} terms -> {len(tasks)} new clips to synthesize ({len(usage_map)*2 - len(tasks)} cached)", flush=True)

    auth = VertexAuth() if tasks else None
    lock = threading.Lock()
    done_count = 0

    def run_one(item: tuple[str, str, str, str]) -> tuple[str, str, str, str, float]:
        nonlocal done_count
        term, sentence, gender, rel = item
        voice, style = VOICES[gender]
        out_mp3 = AUDIO_ROOT / rel
        with tempfile.TemporaryDirectory() as td:
            raw_wav = Path(td) / "raw.wav"
            synth_to_wav(auth, voice, style, sentence, raw_wav, f"L{pad}:{term}:{gender}")
            secs = master_wav_to_mp3(raw_wav, out_mp3)
        with lock:
            done_count += 1
            if done_count % 10 == 0 or done_count == len(tasks):
                print(f"  synthesized {done_count}/{len(tasks)} ({term} [{gender}] {secs:.2f}s, {out_mp3.stat().st_size // 1024} KB)", flush=True)
        return term, sentence, gender, rel, secs

    if tasks:
        with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:
            for term, sentence, gender, rel, secs in pool.map(run_one, tasks):
                clips[f"usage::{term}__{gender}"] = [sentence, rel, secs]

    # Ensure base key matches female entry (standard Artico convention for dual-voice lookup)
    total_bytes = 0
    for term, sentence in usage_map.items():
        fem = clips[f"usage::{term}__female"]
        mal = clips[f"usage::{term}__male"]
        clips[f"usage::{term}"] = list(fem)
        total_bytes += (AUDIO_ROOT / fem[1]).stat().st_size + (AUDIO_ROOT / mal[1]).stat().st_size

    index_path.write_text(json.dumps(idx, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"[Lesson {pad}] Updated {index_path.name}: {len(usage_map)} dual-voice spoken sentences ({total_bytes / (1024*1024):.2f} MB total).", flush=True)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--lesson", type=int, nargs="+", required=True)
    parser.add_argument("--workers", type=int, default=6)
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()
    for num in args.lesson:
        generate_lesson(num, workers=args.workers, force=args.force)


if __name__ == "__main__":
    main()
