#!/usr/bin/env python3
"""Generate mastered studio Gemini 3.8 Flash TTS MP3s for Artico IELTS Study v3 & Speaking."""
from __future__ import annotations

import argparse
import base64
import concurrent.futures
import json
import os
import random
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
CAST_PATH = REPO_ROOT / "scripts" / "ielts-voice-cast.json"
PUBLIC_DIR = REPO_ROOT / "public"


def build_env() -> dict[str, str]:
    env = os.environ.copy()
    env["CLOUDSDK_PYTHON"] = sys.executable
    extra = [
        "/Users/kavi/google-cloud-sdk/bin",
        "/Users/kavi/.local/bin",
        "/opt/homebrew/bin",
        "/usr/local/bin",
    ]
    env["PATH"] = ":".join(extra) + ":" + env.get("PATH", "")
    return env


class VertexAuth:
    def __init__(self) -> None:
        self.env = build_env()
        self._lock = threading.Lock()
        self._token: str | None = None
        self._token_ts = 0.0
        self.project = subprocess.check_output(
            ["gcloud", "config", "get-value", "project", "--quiet"],
            text=True,
            stderr=subprocess.DEVNULL,
            env=self.env,
        ).strip()
        if not self.project or self.project == "(unset)":
            raise RuntimeError("No gcloud project configured")

    def token(self) -> str:
        with self._lock:
            if self._token and (time.time() - self._token_ts) < 2400:
                return self._token
            for cmd in (
                ["gcloud", "auth", "application-default", "print-access-token", "--quiet"],
                ["gcloud", "auth", "print-access-token", "--quiet"],
            ):
                try:
                    tok = subprocess.check_output(
                        cmd, text=True, stderr=subprocess.DEVNULL, env=self.env
                    ).strip()
                    if tok:
                        self._token = tok
                        self._token_ts = time.time()
                        return tok
                except Exception:
                    continue
            raise RuntimeError("Failed to obtain Google Cloud access token")

    def reset(self) -> None:
        with self._lock:
            self._token = None


def call_vertex_tts(
    auth: VertexAuth, cast: dict, voice_key: str, text: str, style_key: str, out_wav: Path, label: str
) -> None:
    voices = cast["voices"]
    vmeta = voices.get(voice_key) or voices["UK-F"]
    style = cast.get(style_key) or cast["defaultStyle"]
    url = (
        f"https://aiplatform.googleapis.com/v1beta1/projects/{auth.project}"
        f"/locations/global/publishers/google/models/{cast['model']}:generateContent"
    )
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
    data = json.dumps(payload).encode("utf-8")
    backoff = 1.4
    for attempt in range(1, 8):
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
            with urllib.request.urlopen(req, timeout=110) as resp:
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
                    wf.setframerate(int(cast.get("sampleRate", 24000)))
                    wf.writeframes(raw)
            return
        except urllib.error.HTTPError as err:
            if err.code == 401:
                auth.reset()
            if err.code in (401, 429, 500, 502, 503, 504) and attempt < 7:
                time.sleep(backoff + random.uniform(0.1, 0.5))
                backoff = min(backoff * 1.8, 20.0)
                continue
            detail = err.read().decode("utf-8", errors="ignore")[:300]
            raise RuntimeError(f"HTTP {err.code} on {label}: {detail}") from err
        except Exception:
            if attempt < 7:
                time.sleep(backoff)
                backoff = min(backoff * 1.8, 20.0)
                continue
            raise


def stitch_and_master(
    wavs: list[Path],
    out_mp3: Path,
    env: dict[str, str],
    sample_rate: int = 24000,
    gap_sec: float = 0.42,
) -> tuple[float, list[dict[str, float]]]:
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    turn_timings: list[dict[str, float]] = []
    with tempfile.TemporaryDirectory() as td:
        td_path = Path(td)
        combined = td_path / "combined.wav"
        cursor = 0.0
        gap_frames = int(sample_rate * gap_sec)
        silence_frames = b"\x00\x00" * gap_frames
        if len(wavs) == 1:
            with wave.open(str(wavs[0]), "rb") as in_w:
                dur = in_w.getnframes() / float(in_w.getframerate() or sample_rate)
            turn_timings.append({"start": 0.0, "end": round(dur, 3)})
            cursor = dur
            combined = wavs[0]
        else:
            with wave.open(str(combined), "wb") as out_w:
                out_w.setnchannels(1)
                out_w.setsampwidth(2)
                out_w.setframerate(sample_rate)
                for idx, wpath in enumerate(wavs):
                    with wave.open(str(wpath), "rb") as in_w:
                        frames = in_w.readframes(in_w.getnframes())
                        dur = in_w.getnframes() / float(in_w.getframerate() or sample_rate)
                    start_t = cursor
                    end_t = start_t + dur
                    turn_timings.append({"start": round(start_t, 3), "end": round(end_t, 3)})
                    out_w.writeframes(frames)
                    cursor = end_t
                    if idx < len(wavs) - 1:
                        out_w.writeframes(silence_frames)
                        cursor += gap_frames / float(sample_rate)

        cmd = [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-i",
            str(combined),
            "-af",
            "loudnorm=I=-16:TP=-1.5:LRA=11:linear=true",
            "-ar",
            str(sample_rate),
            "-ac",
            "1",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "48k",
            str(out_mp3),
        ]
        subprocess.run(cmd, check=True, env=env)
    return round(cursor, 3), turn_timings


def process_track(
    auth: VertexAuth, cast: dict, track: dict, force: bool
) -> tuple[str, dict | None]:
    out_mp3 = PUBLIC_DIR / track["outRel"]
    if out_mp3.exists() and out_mp3.stat().st_size > 4000 and not force:
        return f"SKIP {track['id']}", None
    with tempfile.TemporaryDirectory() as td:
        td_path = Path(td)
        turn_wavs: list[Path] = []
        for idx, turn in enumerate(track["turns"]):
            w = td_path / f"turn-{idx:02d}.wav"
            call_vertex_tts(
                auth,
                cast,
                turn["voice"],
                turn["text"],
                turn.get("style", "defaultStyle"),
                w,
                f"{track['id']}#{idx}",
            )
            turn_wavs.append(w)
        duration, turn_timings = stitch_and_master(
            turn_wavs,
            out_mp3,
            auth.env,
            int(cast.get("sampleRate", 24000)),
            float(track.get("gapSec", 0.42)),
        )
    kb = out_mp3.stat().st_size / 1024.0
    timing_entry = {
        "duration": duration,
        "turns": turn_timings,
    }
    return f"OK   {track['id']} ({kb:.1f} KB, {duration:.2f}s, {len(track['turns'])} turns)", timing_entry


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("manifest")
    parser.add_argument("--workers", type=int, default=8)
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--prefix", action="append", default=[])
    parser.add_argument("--timings-out", default="")
    args = parser.parse_args()

    cast = json.loads(CAST_PATH.read_text("utf-8"))
    manifest = json.loads(Path(args.manifest).read_text("utf-8"))
    tracks = manifest["tracks"]
    if args.prefix:
        tracks = [tr for tr in tracks if any(tr["id"].startswith(p) for p in args.prefix)]
    auth = VertexAuth()
    print(f"Synthesizing {len(tracks)} IELTS tracks with {cast['model']} ({args.workers} workers)...")

    failures = []
    timings: dict[str, dict] = {}
    if args.timings_out and Path(args.timings_out).exists():
        try:
            timings = json.loads(Path(args.timings_out).read_text("utf-8"))
        except Exception:
            timings = {}

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        futs = {pool.submit(process_track, auth, cast, tr, args.force): tr["id"] for tr in tracks}
        for fut in concurrent.futures.as_completed(futs):
            tid = futs[fut]
            try:
                msg, tentry = fut.result()
                print(msg, flush=True)
                if tentry is not None:
                    timings[tid] = tentry
            except Exception as exc:
                print(f"FAIL {tid}: {exc}", flush=True)
                failures.append((tid, str(exc)))

    if args.timings_out:
        Path(args.timings_out).write_text(json.dumps(timings, indent=2), "utf-8")
        print(f"Wrote exact turn timings for {len(timings)} tracks to {args.timings_out}")

    print(f"Done: {len(tracks) - len(failures)}/{len(tracks)} succeeded, {len(failures)} failed.")
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
