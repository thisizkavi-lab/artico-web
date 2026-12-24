#!/usr/bin/env python3
"""
Parallel Studio Gemini 3.8 Flash TTS Generator for Artico IELTS.

Features:
  - Uses Vertex AI `gemini-3.8-flash-tts` with ear-verified UK, AU, CA, US, IE, NZ,
    and IN Extended Voice Library cast from `scripts/ielts-voice-cast.json`.
  - Resumable per-track cache (skips tracks whose .mp3 + timing cache already exist
    unless --force is passed).
  - Frame-accurate per-line `{ start, end }` timings across multi-speaker sub-turns.
  - Linear EBU R128 mastering to -16.0 LUFS, 24 kHz mono 48 kbps CBR MP3.
  - Writes updated `src/web/ielts/data/audioTimingsV2.js` and
    `src/web/ielts/ref/data/simTests/audioTimingsSim25.js` upon completion.

Usage:
  CLOUDSDK_PYTHON=/Users/kavi/Documents/kyoto/.venv/bin/python3.12 \
    /Users/kavi/Documents/kyoto/.venv/bin/python3.12 scripts/generate_ielts_tts_38.py \
    <manifest.json> [--workers 6] [--force]
"""
from __future__ import annotations

import argparse
import base64
import concurrent.futures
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
CAST_PATH = REPO_ROOT / "scripts" / "ielts-voice-cast.json"
PUBLIC_DIR = REPO_ROOT / "public"
TIMINGS_V2_PATH = REPO_ROOT / "src" / "web" / "ielts" / "data" / "audioTimingsV2.js"
TIMINGS_SIM_PATH = REPO_ROOT / "src" / "web" / "ielts" / "ref" / "data" / "simTests" / "audioTimingsSim25.js"
CACHE_DIR = Path("/Users/kavi/.gemini/antigravity/brain/160a05f1-3ae0-442d-803d-541846e3a404/scratch/ielts-tts-cache")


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


def call_vertex_tts(auth: VertexAuth, cast: dict, voice_key: str, text: str, style: str, out_wav: Path, label: str) -> None:
    voices = cast["voices"]
    vmeta = voices.get(voice_key) or voices["UK-F"]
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
    backoff = 1.3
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
            if e.code == 401 and attempt < 7:
                auth.reset()
                time.sleep(0.8)
                continue
            if e.code in (429, 500, 502, 503, 504) and attempt < 7:
                time.sleep(backoff + random.uniform(0.2, 0.9))
                backoff = min(backoff * 1.8, 25.0)
                continue
            err_body = e.read().decode("utf-8", "replace")[:260]
            raise RuntimeError(f"Vertex HTTP {e.code} ({label}): {err_body}")
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError, RuntimeError) as e:
            if attempt < 7:
                time.sleep(backoff + random.uniform(0.3, 1.0))
                backoff = min(backoff * 1.7, 20.0)
                continue
            raise RuntimeError(f"Vertex error ({label}): {e}")


def trim_to_pcm24k(in_wav: Path, tmp_dir: Path, tag: str, env: dict[str, str]) -> tuple[bytes, float]:
    cleaned = tmp_dir / f"clean-{tag}.wav"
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
            "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le", str(cleaned),
        ],
        check=True,
        env=env,
    )
    with wave.open(str(cleaned), "rb") as wf:
        frames = wf.readframes(wf.getnframes())
        dur = wf.getnframes() / float(wf.getframerate())
    return frames, dur


def silence_pcm24k(sec: float) -> bytes:
    return b"\x00\x00" * max(0, int(round(sec * 24000)))


def master_wav_to_mp3(in_wav: Path, out_mp3: Path, target_lufs: float, bitrate: str, env: dict[str, str]) -> tuple[float, float]:
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    tmp_pre = out_mp3.with_suffix(".pre.wav")
    tmp_mp3 = out_mp3.with_suffix(".tmp.mp3")
    try:
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(in_wav),
                "-af", "highpass=f=75,acompressor=threshold=-22dB:ratio=2.4:attack=8:release=140:makeup=2.5dB",
                "-ar", "24000", "-ac", "1", str(tmp_pre),
            ],
            check=True,
            env=env,
        )
        p = subprocess.run(
            ["ffmpeg", "-hide_banner", "-i", str(tmp_pre), "-af", "ebur128", "-f", "null", "-"],
            capture_output=True, text=True, check=True, env=env,
        )
        m = re.findall(r"I:\s+(-?\d+(?:\.\d+)?)\s+LUFS", p.stderr)
        lufs = float(m[-1]) if m else target_lufs
        gain = max(-18.0, min(24.0, target_lufs - lufs))
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(tmp_pre),
                "-af", f"volume={gain:.2f}dB,alimiter=limit=0.76:attack=2:release=40:level=disabled:asc=0,apad=pad_dur=0.10",
                "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", bitrate, str(tmp_mp3),
            ],
            check=True,
            env=env,
        )
        dur = float(
            subprocess.check_output(
                ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(tmp_mp3)],
                text=True,
                env=env,
            ).strip()
        )
        p2 = subprocess.run(
            ["ffmpeg", "-hide_banner", "-i", str(tmp_mp3), "-af", "ebur128", "-f", "null", "-"],
            capture_output=True, text=True, check=True, env=env,
        )
        m2 = re.findall(r"I:\s+(-?\d+(?:\.\d+)?)\s+LUFS", p2.stderr)
        final_lufs = float(m2[-1]) if m2 else target_lufs
        os.replace(tmp_mp3, out_mp3)
        return round(dur, 2), round(final_lufs, 1)
    finally:
        tmp_pre.unlink(missing_ok=True)
        tmp_mp3.unlink(missing_ok=True)


def style_for(cast: dict, kind: str) -> str:
    if kind == "examiner":
        return cast["examinerStyle"]
    if kind == "lecture":
        return cast["lectureStyle"]
    if kind == "candidate":
        return cast["candidateStyle"]
    return cast["defaultStyle"]


def process_track(auth: VertexAuth, cast: dict, track: dict, force: bool) -> dict:
    out_rel = track["out"]
    out_mp3 = PUBLIC_DIR / out_rel
    cache_meta = CACHE_DIR / f"{track['id']}.json"

    if not force and out_mp3.exists() and out_mp3.stat().st_size > 2000 and cache_meta.exists():
        meta = json.loads(cache_meta.read_text("utf-8"))
        return {"id": track["id"], "out": out_rel, "targetManifest": track["targetManifest"], "cached": True, "meta": meta}

    pcm_chunks: list[bytes] = []
    timings_lines: dict[str, dict[str, float]] = {}
    cursor = 0.0

    with tempfile.TemporaryDirectory(prefix=f"ielts-{track['id']}-") as td:
        tmp = Path(td)
        for li, line in enumerate(track["lines"]):
            line_start = cursor
            style = style_for(cast, line.get("styleKind", "default"))
            sub_turns = line["subTurns"]
            line_end = line_start
            for si, sub in enumerate(sub_turns):
                wav_path = tmp / f"u-{li}-{si}.wav"
                call_vertex_tts(
                    auth,
                    cast,
                    sub["voiceKey"],
                    sub["text"],
                    style,
                    wav_path,
                    f"{track['id']}:{line['lineId']}:{si}",
                )
                pcm, dur = trim_to_pcm24k(wav_path, tmp, f"{li}-{si}", auth.env)
                pcm_chunks.append(pcm)
                cursor += dur
                line_end = cursor
                pause = float(sub.get("pauseAfter", 0.45))
                if pause > 0:
                    pcm_chunks.append(silence_pcm24k(pause))
                    cursor += pause
            timings_lines[line["lineId"]] = {
                "start": round(line_start, 2),
                "end": round(line_end, 2),
            }

        combined = tmp / "combined.wav"
        with wave.open(str(combined), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(24000)
            wf.writeframes(b"".join(pcm_chunks))

        dur, lufs = master_wav_to_mp3(
            combined, out_mp3, float(cast["targetLufs"]), cast.get("bitrate", "48k"), auth.env
        )

    meta = {"duration": dur, "lufs": lufs, "lines": timings_lines}
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    cache_meta.write_text(json.dumps(meta, indent=2), encoding="utf-8")
    return {"id": track["id"], "out": out_rel, "targetManifest": track["targetManifest"], "cached": False, "meta": meta}


def write_timings_js(path: Path, export_name: str, data: dict, header_comment: str) -> None:
    lines = [
        f"/**",
        f" * {header_comment}",
        f" * Auto-generated by scripts/generate_ielts_tts_38.py (gemini-3.8-flash-tts, -16.0 LUFS).",
        f" */",
        f"export const {export_name} = {json.dumps(data, indent=2)}",
        "",
    ]
    path.write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("manifest", type=Path)
    ap.add_argument("--workers", type=int, default=6)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--only", type=str, default="", help="Optional substring filter on track id")
    args = ap.parse_args()

    cast = json.loads(CAST_PATH.read_text("utf-8"))
    manifest = json.loads(args.manifest.read_text("utf-8"))
    tracks = manifest["tracks"]
    if args.only:
        tracks = [t for t in tracks if args.only in t["id"]]

    auth = VertexAuth()
    print(f"[ielts-tts] Starting {len(tracks)} tracks with {args.workers} workers (project={auth.project})", flush=True)

    results = []
    failed = []
    done = 0
    t0 = time.time()

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        futs = {pool.submit(process_track, auth, cast, tr, args.force): tr for tr in tracks}
        for fut in concurrent.futures.as_completed(futs):
            tr = futs[fut]
            done += 1
            try:
                res = fut.result()
                results.append(res)
                tag = "CACHE" if res["cached"] else f"{res['meta']['duration']}s / {res['meta']['lufs']} LUFS"
                print(f"[{done:03d}/{len(tracks):03d}] OK {res['id']} -> {res['out']} ({tag})", flush=True)
            except Exception as exc:
                failed.append((tr["id"], str(exc)))
                print(f"[{done:03d}/{len(tracks):03d}] FAIL {tr['id']}: {exc}", flush=True)

    elapsed = round(time.time() - t0, 1)
    print(f"[ielts-tts] Finished {len(results)}/{len(tracks)} in {elapsed}s (failed={len(failed)})", flush=True)

    if failed:
        for fid, msg in failed:
            print(f"  FAILED {fid}: {msg}", flush=True)
        sys.exit(1)

    if not args.only:
        v2_map = {}
        sim_map = {}
        for r in sorted(results, key=lambda x: x["out"]):
            entry = {"duration": r["meta"]["duration"], "lines": r["meta"]["lines"]}
            if r["targetManifest"] == "sim25":
                sim_map[r["out"]] = entry
            else:
                v2_map[r["out"]] = entry
        write_timings_js(
            TIMINGS_V2_PATH,
            "AUDIO_TIMINGS_V2",
            v2_map,
            "Artico IELTS v2 Studio Multi-Accent Audio Timings (Practice, Study, Guided & Forms 2-3).",
        )
        write_timings_js(
            TIMINGS_SIM_PATH,
            "AUDIO_TIMINGS_SIM25",
            sim_map,
            "Artico IELTS Flagship Simulated Tests 4-10 Studio Multi-Accent Audio Timings.",
        )
        print(f"[ielts-tts] Wrote {len(v2_map)} entries -> {TIMINGS_V2_PATH.name} and {len(sim_map)} entries -> {TIMINGS_SIM_PATH.name}", flush=True)


if __name__ == "__main__":
    main()
