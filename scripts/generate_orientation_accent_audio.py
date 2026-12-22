#!/usr/bin/env python3
"""
Generate 12 authentic World English Accent clips for Artico Orientation using
Gemini 3.8 Flash TTS (gemini-3.8-flash-tts) with native regional voices from
the Vertex AI Extended Voice Library + Gemini 3.8 Voice Design (VOICE_TYPE_PROMPTED).

All 12 speakers read the exact same calm, phonetically diagnostic everyday line
(BATH/TRAP, water T-flapping vs crisp T, rhotic vs non-rhotic R, Canadian raising,
KIT/STRUT/LOT vowels, and syllable-timed vs stress-timed rhythm) without theatrical acting.

Outputs loudness-mastered (-16.0 LUFS, 24 kHz mono 64 kbps MP3) files to:
  public/audio/orientation/accents/<id>.mp3
"""
from __future__ import annotations

import base64
import concurrent.futures
import json
import os
import random
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import wave
from pathlib import Path

MODEL = "gemini-3.8-flash-tts"
REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = REPO_ROOT / "public" / "audio" / "orientation" / "accents"

SHARED_LINE = (
    "Could you pass me a glass of water before we head out? "
    "The morning bus stops right around the corner from the park."
)

STYLE = (
    "clear, warm, natural everyday conversation, steady pace, "
    "verbatim reading with no filler words"
)

# 9 native Extended Voice Library voices + 7 Gemini 3.8 Voice Design IDs (all ear-audited)
ACCENTS: list[tuple[str, str, str]] = [
    ("us", "en-us-assistant-1", "Midwest / General American (Extended Library)"),
    ("nyc", "voice_1f60c04e-d5f8-4439-b0e8-7a37bdedb5b4", "Brooklyn / New York City (Voice Design)"),
    ("boston", "voice_60054d4c-ad2c-45b1-ae7f-cf2fc31e527f", "Boston / Massachusetts (Voice Design)"),
    ("south-carolina", "voice_8545b9dd-f847-462c-8a44-c42871e61ff3", "Charleston / South Carolina (Voice Design)"),
    ("aae", "voice_c706066c-90d2-4013-bf73-26607783b13e", "African American English / Atlanta (Voice Design)"),
    ("texas", "voice_f2047b9a-6d9d-4a29-9d47-bb9bc696d081", "Austin Texas (Voice Design)"),
    ("canadian", "en-ca-assistant-6", "Toronto / Canada (Extended Library)"),
    ("uk", "en-gb-assistant-1", "Winchester / Southern England (Extended Library)"),
    ("scottish", "en-gb-assistant-6", "Glasgow / Scotland (Extended Library)"),
    ("irish", "en-ie-assistant-2", "Dublin / Ireland (Extended Library)"),
    ("nigerian", "voice_c3f2890c-bdd6-40c8-89aa-14ed00b4852d", "Lagos / Nigeria (Voice Design)"),
    ("south-african", "en-za-assistant-3", "Cape Town / South Africa (Extended Library)"),
    ("indian", "en-in-assistant-10", "India (Extended Library)"),
    ("singaporean", "voice_713c4bb8-5db5-41f4-bd11-2ef0a48fbe05", "Singapore (Voice Design)"),
    ("australian", "en-au-podcaster-2", "Sydney / Australia (Extended Library)"),
    ("nz", "en-nz-assistant-1", "Auckland / New Zealand (Extended Library)"),
]


def get_env() -> dict[str, str]:
    env = os.environ.copy()
    env["CLOUDSDK_PYTHON"] = sys.executable
    extra = [
        "/Users/kavi/.local/bin",
        "/Users/kavi/google-cloud-sdk/bin",
        "/opt/homebrew/bin",
        "/usr/local/bin",
    ]
    env["PATH"] = ":".join(extra) + ":" + env.get("PATH", "")
    return env


class VertexAuth:
    def __init__(self) -> None:
        self.env = get_env()
        self.project = subprocess.check_output(
            ["gcloud", "config", "get-value", "project", "--quiet"],
            text=True,
            stderr=subprocess.DEVNULL,
            env=self.env,
        ).strip()
        if not self.project or self.project == "(unset)":
            raise RuntimeError("No gcloud project configured")
        self._token: str | None = None

    def token(self) -> str:
        if self._token:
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
                    return tok
            except Exception:
                continue
        raise RuntimeError("Failed to get Google Cloud access token")

    def reset(self) -> None:
        self._token = None


def call_vertex_tts(auth: VertexAuth, voice_id: str, text: str, out_wav: Path, label: str) -> None:
    url = (
        f"https://aiplatform.googleapis.com/v1beta1/projects/{auth.project}"
        f"/locations/global/publishers/google/models/{MODEL}:generateContent"
    )
    payload = {
        "contents": [{
            "role": "user",
            "parts": [{"text": text, "speechMetadata": {"style": STYLE}}],
        }],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"voice": voice_id}},
        },
    }
    data = json.dumps(payload).encode("utf-8")
    backoff = 1.5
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
                time.sleep(backoff + random.uniform(0.2, 0.8))
                backoff = min(backoff * 1.8, 25.0)
                continue
            raise RuntimeError(
                f"Vertex TTS HTTP {e.code} ({label}): {e.read().decode('utf-8', 'replace')[:300]}"
            )


def master_to_mp3(in_audio: Path, out_mp3: Path, env: dict[str, str]) -> tuple[float, float]:
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    tmp_pre = out_mp3.with_suffix(".pre.wav")
    tmp_mp3 = out_mp3.with_suffix(".tmp.mp3")
    try:
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(in_audio),
                "-af", (
                    "silenceremove=start_periods=1:start_duration=0.02:start_threshold=-42dB:detection=peak,"
                    "areverse,"
                    "silenceremove=start_periods=1:start_duration=0.04:start_threshold=-42dB:detection=peak,"
                    "areverse,"
                    "highpass=f=75,"
                    "acompressor=threshold=-22dB:ratio=2.2:attack=8:release=140:makeup=2.2dB"
                ),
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
        lufs = float(m[-1]) if m else -16.0
        gain = max(-18.0, min(24.0, -16.0 - lufs))
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(tmp_pre),
                "-af", f"volume={gain:.2f}dB,alimiter=limit=0.74:attack=2:release=40:level=disabled:asc=0,apad=pad_dur=0.10",
                "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "64k", str(tmp_mp3),
            ],
            check=True,
            env=env,
        )
        dur = float(
            subprocess.check_output(
                [
                    "ffprobe", "-v", "error", "-show_entries", "format=duration",
                    "-of", "default=noprint_wrappers=1:nokey=1", str(tmp_mp3),
                ],
                text=True,
                env=env,
            ).strip()
        )
        p2 = subprocess.run(
            ["ffmpeg", "-hide_banner", "-i", str(tmp_mp3), "-af", "ebur128", "-f", "null", "-"],
            capture_output=True, text=True, check=True, env=env,
        )
        m2 = re.findall(r"I:\s+(-?\d+(?:\.\d+)?)\s+LUFS", p2.stderr)
        final_lufs = float(m2[-1]) if m2 else -16.0
        os.replace(tmp_mp3, out_mp3)
        return round(dur, 2), round(final_lufs, 1)
    finally:
        tmp_pre.unlink(missing_ok=True)
        tmp_mp3.unlink(missing_ok=True)


def generate_one(auth: VertexAuth, tmp: Path, item: tuple[str, str, str]) -> dict:
    accent_id, voice_id, note = item
    out_mp3 = OUT_DIR / f"{accent_id}.mp3"
    wav_path = tmp / f"{accent_id}.wav"
    call_vertex_tts(auth, voice_id, SHARED_LINE, wav_path, accent_id)
    dur, lufs = master_to_mp3(wav_path, out_mp3, auth.env)
    return {
        "id": accent_id,
        "voice": voice_id,
        "source": note,
        "duration": dur,
        "lufs": lufs,
        "bytes": out_mp3.stat().st_size,
    }


def main() -> None:
    auth = VertexAuth()
    auth.token()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    print(f"Generating {len(ACCENTS)} Orientation accent clips via {MODEL} (project={auth.project})...")

    results = []
    with tempfile.TemporaryDirectory(prefix="orientation-accents-") as td:
        tmp = Path(td)
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
            futs = [pool.submit(generate_one, auth, tmp, item) for item in ACCENTS]
            for fut in concurrent.futures.as_completed(futs):
                res = fut.result()
                results.append(res)
                print(f"  ✓ {res['id']:<14} {res['duration']:>4.2f}s  {res['lufs']:>5.1f} LUFS  {res['bytes'] // 1024} KB  ({res['voice']})")

    results.sort(key=lambda r: [a[0] for a in ACCENTS].index(r["id"]))
    manifest = {"model": MODEL, "line": SHARED_LINE, "clips": results}
    (OUT_DIR / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"Done! Wrote {len(results)} clips + manifest.json to {OUT_DIR}")


if __name__ == "__main__":
    main()
