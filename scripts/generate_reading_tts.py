#!/usr/bin/env python3
"""Generate mastered Gemini 3.8 Flash studio audiobook MP3s for Artico Reading & Understanding.

Reads locked Act I curriculum JSONs under src/web/reading/course/curriculum/,
synthesizes warm natural storytelling voices via Vertex AI Gemini 3.8 Flash TTS,
masters to -16 LUFS 48k MP3 via ffmpeg, and updates src/web/reading/course/readingAudioManifest.json.

Examples:
  python3 scripts/generate_reading_tts.py --band 1a1
  python3 scripts/generate_reading_tts.py --units 1a1-01,inter-p1-01,inter-p2-01,adv-01
  python3 scripts/generate_reading_tts.py --all --workers 6
"""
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
CURR_DIR = REPO_ROOT / "src" / "web" / "reading" / "course" / "curriculum"
CAST_PATH = REPO_ROOT / "scripts" / "ielts-voice-cast.json"
MANIFEST_PATH = REPO_ROOT / "src" / "web" / "reading" / "course" / "readingAudioManifest.json"
PUBLIC_DIR = REPO_ROOT / "public"

BAND_FILES = {
    "1a1": "band-1a1.json",
    "1a2": "band-1a2.json",
    "1b": "band-1b.json",
    "1c": "band-1c.json",
    "inter-p1": "band-inter-p1.json",
    "inter-p2": "band-inter-p2.json",
    "inter-p3": "band-inter-p3.json",
    "adv": "band-adv.json",
}

STORY_STYLES = {
    "elementary": (
        "warm, gentle, expressive picture-book storyteller reading aloud to a listener, "
        "clear crisp diction, friendly natural pauses, calm 130 words per minute, "
        "dry close-mic studio recording, verbatim reading with zero added words"
    ),
    "intermediate": (
        "natural, engaging conversational audiobook narrator, authentic human warmth and subtle "
        "comic or dramatic timing matching the scene, steady 148 words per minute, "
        "dry close-mic studio recording, verbatim reading with zero added words"
    ),
    "advanced": (
        "refined, deeply expressive literary audiobook narrator, poised natural cadence and "
        "thoughtful breath pauses on key clauses, steady 145 words per minute, "
        "dry close-mic studio recording, verbatim reading with zero added words"
    ),
}

VOICE_POOLS = {
    "elementary": ["US-F", "UK-F", "CA-F", "AU-F"],
    "intermediate": ["US-M", "UK-F2", "CA-M", "AU-M", "US-F", "UK-M"],
    "advanced": ["UK-M2", "UK-F", "US-M", "IE-F", "IN-M", "US-F"],
}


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
    auth: VertexAuth, cast: dict, voice_key: str, text: str, style: str, out_wav: Path, label: str
) -> None:
    voices = cast["voices"]
    vmeta = voices.get(voice_key) or voices["US-F"]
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


def master_wavs_to_mp3(
    wavs: list[Path], out_mp3: Path, env: dict[str, str], sample_rate: int = 24000, gap_sec: float = 0.45
) -> None:
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        td_path = Path(td)
        combined = td_path / "combined.wav"
        if len(wavs) == 1:
            combined = wavs[0]
        else:
            gap_frames = int(sample_rate * gap_sec)
            silence = b"\x00\x00" * gap_frames
            with wave.open(str(combined), "wb") as out_w:
                out_w.setnchannels(1)
                out_w.setsampwidth(2)
                out_w.setframerate(sample_rate)
                for idx, wp in enumerate(wavs):
                    with wave.open(str(wp), "rb") as in_w:
                        out_w.writeframes(in_w.readframes(in_w.getnframes()))
                    if idx < len(wavs) - 1:
                        out_w.writeframes(silence)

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


def load_units(selected_bands: list[str], selected_ids: set[str]) -> list[tuple[str, dict]]:
    out: list[tuple[str, dict]] = []
    bands = list(BAND_FILES.keys()) if (not selected_bands and selected_ids) else (selected_bands or list(BAND_FILES.keys()))
    for b in bands:
        fname = BAND_FILES.get(b)
        if not fname:
            continue
        data = json.loads((CURR_DIR / fname).read_text(encoding="utf-8"))
        items = data.get("books") or data.get("units") or []
        for item in items:
            if selected_ids and item["id"] not in selected_ids:
                continue
            out.append((b, item))
    return out


def level_for_band(band: str) -> str:
    if band in ("1a1", "1a2", "1b", "1c"):
        return "elementary"
    if band.startswith("inter"):
        return "intermediate"
    return "advanced"


def pick_voice(level: str, unit_id: str) -> str:
    pool = VOICE_POOLS[level]
    idx = sum(ord(c) for c in unit_id) % len(pool)
    return pool[idx]


def build_unit_audio(auth: VertexAuth, cast: dict, band: str, unit: dict, force: bool) -> tuple[str, dict]:
    uid = unit["id"]
    level = level_for_band(band)
    voice = pick_voice(level, uid)
    style = STORY_STYLES[level]
    sr = int(cast.get("sampleRate", 24000))

    # Elementary books: generate per-spread MP3s + full story MP3
    if "spreads" in unit:
        spreads_map: dict[str, str] = {}
        with tempfile.TemporaryDirectory() as td:
            td_path = Path(td)
            spread_wavs: list[Path] = []
            for sp in unit["spreads"]:
                sp_num = str(sp.get("spread"))
                rel = f"audio/reading/{uid}/spread-{int(sp_num):02d}.mp3"
                out_mp3 = PUBLIC_DIR / rel
                spreads_map[sp_num] = rel
                w = td_path / f"spread-{int(sp_num):02d}.wav"
                if out_mp3.exists() and out_mp3.stat().st_size > 2000 and not force:
                    # Decode existing mp3 only if full mp3 also needs rebuild
                    continue
                call_vertex_tts(auth, cast, voice, sp["text"], style, w, f"{uid}#s{sp_num}")
                master_wavs_to_mp3([w], out_mp3, auth.env, sample_rate=sr)
                spread_wavs.append(w)

            full_rel = f"audio/reading/{uid}/full.mp3"
            full_mp3 = PUBLIC_DIR / full_rel
            if spread_wavs and len(spread_wavs) == len(unit["spreads"]) and (force or not full_mp3.exists()):
                master_wavs_to_mp3(spread_wavs, full_mp3, auth.env, sample_rate=sr, gap_sec=0.55)
        entry: dict = {"voice": voice, "spreads": spreads_map}
        if (PUBLIC_DIR / f"audio/reading/{uid}/full.mp3").exists():
            entry["full"] = f"audio/reading/{uid}/full.mp3"
        return uid, entry

    # Intermediate & Advanced prose/blocks: generate stitched full MP3 per paragraph/block
    rel = f"audio/reading/{uid}/full.mp3"
    out_mp3 = PUBLIC_DIR / rel
    if out_mp3.exists() and out_mp3.stat().st_size > 4000 and not force:
        return uid, {"voice": voice, "full": rel}

    chunks: list[tuple[str, str]] = []
    if "blocks" in unit:
        speaker_voices: dict[str, str] = {}
        pool = VOICE_POOLS["intermediate"]
        for b in unit["blocks"]:
            spk = b.get("speaker") or "Narrator"
            if spk not in speaker_voices:
                speaker_voices[spk] = pool[len(speaker_voices) % len(pool)]
            chunks.append((speaker_voices[spk], b["text"]))
    else:
        for p in unit.get("paragraphs") or []:
            txt = p if isinstance(p, str) else p.get("text", "")
            if txt.strip():
                chunks.append((voice, txt.strip()))

    with tempfile.TemporaryDirectory() as td:
        td_path = Path(td)
        wavs: list[Path] = []
        for idx, (vkey, txt) in enumerate(chunks):
            w = td_path / f"seg-{idx:02d}.wav"
            call_vertex_tts(auth, cast, vkey, txt, style, w, f"{uid}#p{idx}")
            wavs.append(w)
        master_wavs_to_mp3(wavs, out_mp3, auth.env, sample_rate=sr, gap_sec=0.5)
    return uid, {"voice": voice, "full": rel}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--band", action="append", default=[], help="Band key(s): 1a1, 1a2, 1b, 1c, inter-p1, inter-p2, inter-p3, adv")
    ap.add_argument("--units", default="", help="Comma-separated unit IDs")
    ap.add_argument("--all", action="store_true", help="Generate all 200 units")
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    selected_ids = {u.strip() for u in args.units.split(",") if u.strip()}
    selected_bands = list(BAND_FILES.keys()) if args.all else args.band
    if not selected_bands and not selected_ids:
        print("Specify --band <band>, --units <id1,id2>, or --all")
        return 1

    cast = json.loads(CAST_PATH.read_text(encoding="utf-8"))
    auth = VertexAuth()
    targets = load_units(selected_bands, selected_ids)
    print(f"Generating Gemini 3.8 Flash studio audio for {len(targets)} reading unit(s) (project={auth.project})...")

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8")) if MANIFEST_PATH.exists() else {"version": "1.0.0", "units": {}}
    manifest.setdefault("units", {})
    lock = threading.Lock()

    def run_one(pair: tuple[str, dict]) -> str:
        band, unit = pair
        uid, entry = build_unit_audio(auth, cast, band, unit, args.force)
        with lock:
            manifest["units"][uid] = entry
            MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n", encoding="utf-8")
        return f"OK {uid} ({entry.get('voice')})"

    ok = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
        futs = [pool.submit(run_one, pair) for pair in targets]
        for f in concurrent.futures.as_completed(futs):
            res = f.result()
            ok += 1
            print(f"[{ok}/{len(targets)}] {res}")

    print(f"Done! Updated {MANIFEST_PATH} ({len(manifest['units'])} units registered).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
