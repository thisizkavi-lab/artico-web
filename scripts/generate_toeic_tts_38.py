#!/usr/bin/env python3
"""
Unified Studio Gemini 3.8 TTS Generator & Gate-D Verifier for Artico TOEIC L&R.

Features:
  - Uses Vertex AI `gemini-3.8-flash-tts` with ear-verified native Extended Voice
    Library voices from `scripts/toeic-voice-cast.json` (zero accent drift).
  - Exact ETS exam pacing (option-letter pauses, natural turn-taking gaps, optional
    narrator lead-ins) with frame-accurate turn timestamps written to
    `src/web/toeic/audioTimings.generated.json`.
  - Linear EBU R128 mastering to -16.0 LUFS, 24 kHz mono 64 kbps MP3.
  - Built-in Gate-D STT verification (`gemini-3.5-flash-lite`) computing word overlap
    against the source script and auto-retrying anomalous clips.

Manifest format (JSON):
{
  "tracks": [
    {
      "id": "pilot-p1-01",
      "out": "audio/toeic/pilot/pilot-p1-01.mp3",
      "kind": "part1" | "part2" | "part3" | "part4" | "study",
      "segments": [
        { "voiceKey": "NARRATOR", "text": "Number one.", "speaker": "Narrator", "pauseAfter": 0.55 },
        { "voiceKey": "US-M", "text": "A. A worker is carrying a ladder.", "speaker": "A", "pauseAfter": 0.85 }
      ]
    }
  ]
}

Usage:
  CLOUDSDK_PYTHON=/Users/kavi/Documents/kyoto/.venv/bin/python3.12 \
    /Users/kavi/Documents/kyoto/.venv/bin/python3.12 scripts/generate_toeic_tts_38.py <manifest.json> \
    [--force] [--verify] [--workers 4] [--no-timings]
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
TIMINGS_PATH = REPO_ROOT / "src" / "web" / "toeic" / "audioTimings.generated.json"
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
            raise RuntimeError("Failed to obtain Google Cloud access token")

    def reset(self) -> None:
        with self._lock:
            self._token = None


def call_vertex_json(auth: VertexAuth, model: str, payload: dict, label: str, timeout: int = 90) -> dict:
    url = (
        f"https://aiplatform.googleapis.com/v1beta1/projects/{auth.project}"
        f"/locations/global/publishers/google/models/{model}:generateContent"
    )
    data = json.dumps(payload).encode("utf-8")
    backoff = 1.4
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


def synth_unit(auth: VertexAuth, cast: dict, voice_key: str, text: str, style: str, out_wav: Path, label: str) -> None:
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
    if "wav" in mime.lower() or raw[:4] == b"RIFF":
        out_wav.write_bytes(raw)
    else:
        with wave.open(str(out_wav), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(24000)
            wf.writeframes(raw)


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
    n = max(0, int(round(sec * 24000)))
    return b"\x00\x00" * n


def master_wav_to_mp3(in_wav: Path, out_mp3: Path, target_lufs: float, env: dict[str, str]) -> tuple[float, float]:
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
                "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "64k", str(tmp_mp3),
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


_ONES = {
    "one": 1, "two": 2, "three": 3, "four": 4,
    "five": 5, "six": 6, "seven": 7, "eight": 8, "nine": 9,
    "ten": 10, "eleven": 11, "twelve": 12, "thirteen": 13, "fourteen": 14,
    "fifteen": 15, "sixteen": 16, "seventeen": 17, "eighteen": 18, "nineteen": 19,
}
_TENS = {
    "twenty": 20, "thirty": 30, "forty": 40, "fifty": 50,
    "sixty": 60, "seventy": 70, "eighty": 80, "ninety": 90,
}
_SCALES = {"hundred": 100, "thousand": 1000}
_ORDINAL_TO_WORDS = {
    "1st": "first", "2nd": "second", "3rd": "third", "4th": "fourth", "5th": "fifth",
    "6th": "sixth", "7th": "seventh", "8th": "eighth", "9th": "ninth", "10th": "tenth",
    "11th": "eleventh", "12th": "twelfth", "13th": "thirteenth", "14th": "fourteenth",
    "15th": "fifteenth", "16th": "sixteenth", "17th": "seventeenth", "18th": "eighteenth",
    "19th": "nineteenth", "20th": "twentieth", "21st": "twenty first", "22nd": "twenty second",
    "23rd": "twenty third", "24th": "twenty fourth", "25th": "twenty fifth",
    "26th": "twenty sixth", "27th": "twenty seventh", "28th": "twenty eighth",
    "29th": "twenty ninth", "30th": "thirtieth", "31st": "thirty first",
}
_CONTRACTIONS = {
    "won't": "will not",
    "can't": "can not",
    "cannot": "can not",
    "shan't": "shall not",
    "ain't": "is not",
    "let's": "let us",
    "it's": "it is",
    "that's": "that is",
    "there's": "there is",
    "here's": "here is",
    "what's": "what is",
    "who's": "who is",
    "where's": "where is",
    "when's": "when is",
    "how's": "how is",
    "he's": "he is",
    "she's": "she is",
    "i'm": "i am",
    "you're": "you are",
    "we're": "we are",
    "they're": "they are",
    "i've": "i have",
    "you've": "you have",
    "we've": "we have",
    "they've": "they have",
    "i'll": "i will",
    "you'll": "you will",
    "he'll": "he will",
    "she'll": "she will",
    "we'll": "we will",
    "they'll": "they will",
    "it'll": "it will",
    "i'd": "i would",
    "you'd": "you would",
    "he'd": "he would",
    "she'd": "she would",
    "we'd": "we would",
    "they'd": "they would",
}


def _collapse_number_words(tokens: list[str]) -> list[str]:
    out: list[str] = []
    i = 0
    n = len(tokens)
    while i < n:
        tok = tokens[i]
        if tok in ("zero", "oh"):
            out.append("0")
            i += 1
            continue
        if tok in _ONES or tok in _TENS:
            total = 0
            current = 0
            consumed = 0
            j = i
            while j < n:
                w = tokens[j]
                if w in _ONES:
                    # Do not merge two independent numbers like "four twelve" or "five fifteen"
                    if current > 0 and (_ONES[w] >= 10 or current < 20):
                        break
                    current += _ONES[w]
                    consumed += 1
                    j += 1
                elif w in _TENS:
                    if current % 100 != 0:
                        break
                    current += _TENS[w]
                    consumed += 1
                    j += 1
                elif w == "hundred" and current > 0:
                    current *= 100
                    consumed += 1
                    j += 1
                elif w == "thousand" and (current > 0 or total > 0):
                    total += (current if current > 0 else 1) * 1000
                    current = 0
                    consumed += 1
                    j += 1
                elif w == "and" and j + 1 < n and (tokens[j + 1] in _ONES or tokens[j + 1] in _TENS) and current >= 100:
                    consumed += 1
                    j += 1
                else:
                    break
            if consumed > 0:
                out.append(str(total + current))
                i = j
                continue
        out.append(tok)
        i += 1
    return out


def normalize_words(s: str) -> list[str]:
    text = s.lower().replace("\u2018", "'").replace("\u2019", "'")
    # Normalize A.M. / P.M. before punctuation stripping
    text = re.sub(r"\b([ap])\.?\s*m\.?(?=\b|[^a-z0-9])", lambda m: f" {m.group(1)}m ", text)
    # Normalize currencies like $15 or $300.50 -> 15 dollars / 300 50 dollars
    text = re.sub(r"\$(\d+(?:,\d{3})*)(?:\.(\d{1,2}))?", lambda m: (
        f" {m.group(1).replace(',', '')} " + (f"{m.group(2)} " if m.group(2) else "") + "dollars "
    ), text)
    # Normalize percentages
    text = re.sub(r"(\d+(?:\.\d+)?)\s*%", r"\1 percent", text)
    # Normalize times: 4:00 -> 4, 4:30 -> 4 30
    text = re.sub(r"\b(\d{1,2}):00\b", r"\1", text)
    text = re.sub(r"\b(\d{1,2}):(\d{2})\b", r"\1 \2", text)
    # Drop o'clock / o clock
    text = re.sub(r"\bo['\s]?clock\b", " ", text)
    # Expand common contractions & possessive/negative n't
    for k, v in _CONTRACTIONS.items():
        text = re.sub(rf"\b{re.escape(k)}\b", v, text)
    text = re.sub(r"\b([a-z]+)n't\b", r"\1 not", text)
    # Normalize common abbreviations, units, titles, and compound spacing
    text = re.sub(r"\b(\d+(?:\.\d+)?)\s*kg\b", r"\1 kilograms", text)
    text = re.sub(r"\bkg\b", "kilograms", text)
    text = re.sub(r"\bkm\b", "kilometers", text)
    text = re.sub(r"\blbs?\.?\b", "pounds", text)
    text = re.sub(r"\boz\.?\b", "ounces", text)
    text = re.sub(r"\bhrs\.?\b", "hours", text)
    text = re.sub(r"\bhr\.?\b", "hour", text)
    text = re.sub(r"\bmins\.?\b", "minutes", text)
    text = re.sub(r"\b(mr|mister)\.?\b", "mr", text)
    text = re.sub(r"\b(ms|miss)\.?\b", "miss", text)
    text = re.sub(r"\b(mrs|missus)\.?\b", "mrs", text)
    text = re.sub(r"\b(dr|doctor)\.?\b", "dr", text)
    text = re.sub(r"\bpreventative\b", "preventive", text)
    text = re.sub(r"\bco-?workers?\b", lambda m: "coworkers" if m.group(0).endswith("s") else "coworker", text)
    text = re.sub(r"\bline-?ups?\b", lambda m: "lineups" if m.group(0).endswith("s") else "lineup", text)
    text = re.sub(r"\bq\s*&\s*a\b", "q and a", text)
    text = re.sub(r"\bdollar\b", "dollars", text)
    text = re.sub(r"\bcancelling\b", "canceling", text)
    text = re.sub(r"\bcancelled\b", "canceled", text)
    text = re.sub(r"\btravelling\b", "traveling", text)
    text = re.sub(r"\btravelled\b", "traveled", text)
    text = re.sub(r"\blabelling\b", "labeling", text)
    text = re.sub(r"\blabelled\b", "labeled", text)
    text = re.sub(r"\bgrey\b", "gray", text)
    text = re.sub(r"\blyndon", "linden", text)
    text = re.sub(r"\bdot\s+(com|org|net|edu|co|io|ca|uk|au|jp)\b", r" \1", text)
    text = re.sub(r"\b(allister|alistar|alister)\b", "alistair", text)
    text = re.sub(r"\bkeko\b", "keiko", text)
    text = re.sub(r"\b(trombley|tromblay)\b", "tremblay", text)
    text = re.sub(r"\b(willette|olette)\b", "ouellette", text)
    text = re.sub(r"\bcedarville\b", "cedarvale", text)
    text = re.sub(r"\bmyra('?s)?\b", r"meera\1", text)
    text = re.sub(r"\bdeshmuk\b", "deshmukh", text)
    text = re.sub(r"\bwaiving\b", "waving", text)
    # Remove commas inside numbers (e.g. 5,000 -> 5000)
    text = re.sub(r"(?<=\d),(?=\d)", "", text)
    # Hyphens to spaces so twenty-two / five-fifteen / ninety-minute split cleanly
    text = text.replace("-", " ")
    # Expand ordinals like 1st -> first
    for ord_tok, word_tok in _ORDINAL_TO_WORDS.items():
        text = re.sub(rf"\b{ord_tok}\b", word_tok, text)
    # Strip remaining punctuation except apostrophe inside words
    cleaned = re.sub(r"[^a-z0-9'\s]", " ", text)
    raw_tokens = [w.strip("'") for w in cleaned.split() if w.strip("'")]
    return _collapse_number_words(raw_tokens)


def _merge_matching_compounds(seq_a: list[str], seq_b: list[str]) -> list[str]:
    """Merge adjacent tokens in seq_a whenever their concatenation appears as a single token in seq_b."""
    vocab_b = set(seq_b)
    out: list[str] = []
    i = 0
    n = len(seq_a)
    while i < n:
        merged = False
        for k in (4, 3, 2):
            if i + k <= n and (k == 2 or all(t.isdigit() for t in seq_a[i:i + k])):
                joined = "".join(seq_a[i:i + k])
                if joined in vocab_b:
                    out.append(joined)
                    i += k
                    merged = True
                    break
        if not merged:
            out.append(seq_a[i])
            i += 1
    return out


def verify_stt(auth: VertexAuth, cast: dict, mp3_path: Path, expected_text: str, label: str) -> dict:
    payload = {
        "contents": [{
            "role": "user",
            "parts": [
                {"inlineData": {"mimeType": "audio/mp3", "data": base64.b64encode(mp3_path.read_bytes()).decode("ascii")}},
                {"text": "Transcribe EVERY spoken word in this audio file from the very first second (0:00) to the end, including any opening announcer sentences (such as 'Listen to...', 'Questions ... refer to...', 'Number 1...'). Preserve single option letters like A, B, C, D. Plain text only, no commentary."},
            ],
        }],
        "generationConfig": {"temperature": 0},
    }
    body = call_vertex_json(auth, cast.get("sttModel", "gemini-3.5-flash-lite"), payload, f"stt-{label}", timeout=45)
    got = (body["candidates"][0]["content"]["parts"][0].get("text") or "").strip()
    exp_w = normalize_words(expected_text)
    got_w = normalize_words(got)
    exp_aligned = _merge_matching_compounds(exp_w, got_w)
    got_aligned = _merge_matching_compounds(got_w, exp_aligned)
    ratio = difflib.SequenceMatcher(None, exp_aligned, got_aligned).ratio() if exp_aligned else 1.0
    wer = round(1.0 - ratio, 4)
    return {
        "similarity": round(ratio, 3),
        "wer": wer,
        "pass": wer <= 0.02 and ratio >= 0.98,
        "got": got[:160],
    }


def synthesize_track(auth: VertexAuth, cast: dict, track: dict, verify: bool) -> dict:
    tid = track["id"]
    out_rel = track["out"].lstrip("/")
    out_path = PUBLIC_DIR / out_rel
    segments = track["segments"]
    env = auth.env

    max_attempts = 3 if verify else 1
    last_result: dict | None = None

    for attempt in range(1, max_attempts + 1):
        with tempfile.TemporaryDirectory(prefix=f"toeic38-{tid}-") as td:
            tmp = Path(td)
            pcm_chunks: list[bytes] = []
            timings: list[dict] = []
            cursor = 0.0
            full_expected: list[str] = []

            for idx, seg in enumerate(segments):
                vkey = seg.get("voiceKey", "US-F")
                is_narr = vkey == "NARRATOR"
                style = seg.get("style") or (cast["narratorStyle"] if is_narr else cast["defaultStyle"])
                pause_before = float(seg.get("pauseBefore", 0.0))
                pause_after = float(seg.get("pauseAfter", 0.35 if idx < len(segments) - 1 else 0.0))
                text = str(seg["text"]).strip()
                full_expected.append(text)

                if pause_before > 0:
                    pcm_chunks.append(silence_pcm24k(pause_before))
                    cursor += pause_before

                start_t = round(cursor, 2)

                # Split option letters ("A. ...", "B. ...") with a crisp 0.30s exam breath
                opt_match = re.match(r"^([A-D])\.\s+(.+)$", text)
                if opt_match and seg.get("splitOptionLetter", True):
                    letter, body_txt = opt_match.group(1), opt_match.group(2)
                    w_let = tmp / f"seg-{idx}-let.wav"
                    w_body = tmp / f"seg-{idx}-body.wav"
                    synth_unit(auth, cast, vkey, f"{letter}.", cast["narratorStyle"], w_let, f"{tid}-{idx}-let")
                    synth_unit(auth, cast, vkey, body_txt, style, w_body, f"{tid}-{idx}-body")
                    p_let, d_let = trim_to_pcm24k(w_let, tmp, f"{idx}-let", env)
                    p_body, d_body = trim_to_pcm24k(w_body, tmp, f"{idx}-body", env)
                    gap = float(seg.get("optionGap", 0.30))
                    pcm_chunks.extend([p_let, silence_pcm24k(gap), p_body])
                    cursor += d_let + gap + d_body
                else:
                    w_seg = tmp / f"seg-{idx}.wav"
                    synth_unit(auth, cast, vkey, text, style, w_seg, f"{tid}-{idx}")
                    p_seg, d_seg = trim_to_pcm24k(w_seg, tmp, f"{idx}", env)
                    pcm_chunks.append(p_seg)
                    cursor += d_seg

                end_t = round(cursor, 2)
                # Only record non-narrator turns (or all turns if track.includeNarratorTimings)
                if seg.get("trackTiming", not is_narr):
                    accent = seg.get("accent") or (cast["voices"].get(vkey, {}).get("accent", "US"))
                    timings.append({
                        "index": len(timings),
                        "speaker": seg.get("speaker", ""),
                        "accent": accent,
                        "start": start_t,
                        "end": end_t,
                    })

                if pause_after > 0:
                    pcm_chunks.append(silence_pcm24k(pause_after))
                    cursor += pause_after

            merged_wav = tmp / "merged.wav"
            with wave.open(str(merged_wav), "wb") as out_wf:
                out_wf.setnchannels(1)
                out_wf.setsampwidth(2)
                out_wf.setframerate(24000)
                out_wf.writeframes(b"".join(pcm_chunks))

            dur, lufs = master_wav_to_mp3(merged_wav, out_path, float(cast.get("targetLufs", -16.0)), env)
            stt = verify_stt(auth, cast, out_path, " ".join(full_expected), tid) if verify else None
            last_result = {
                "id": tid,
                "out": out_rel,
                "duration": dur,
                "lufs": lufs,
                "model": cast["model"],
                "timings": timings,
                "stt": stt,
            }
            if not stt or stt["pass"]:
                return last_result
            if attempt < max_attempts:
                print(
                    f"  [RETRY {attempt}/2] {tid} failed Gate-D STT (sim={stt['similarity']:.3f}, wer={stt['wer']:.3f}): {stt['got']}",
                    file=sys.stderr,
                )
                time.sleep(0.8)

    assert last_result is not None
    return last_result


def main() -> None:
    ap = argparse.ArgumentParser(description="Generate studio Gemini 3.8 TTS audio for Artico TOEIC L&R.")
    ap.add_argument("manifest", help="Path to JSON track manifest")
    ap.add_argument("--force", action="store_true", help="Regenerate even if output file already exists")
    ap.add_argument("--verify", action="store_true", help="Run Gate-D STT transcript verification on each clip")
    ap.add_argument("--workers", type=int, default=4, help="Parallel worker threads")
    ap.add_argument("--no-timings", action="store_true", help="Do not write to src/web/toeic/audioTimings.generated.json")
    args = ap.parse_args()

    cast = json.loads(CAST_PATH.read_text(encoding="utf-8"))
    manifest = json.loads(Path(args.manifest).read_text(encoding="utf-8"))
    tracks = manifest.get("tracks", [])
    existing_timings = json.loads(TIMINGS_PATH.read_text(encoding="utf-8")) if TIMINGS_PATH.exists() else {}

    todo = []
    skipped = 0
    for tr in tracks:
        out_rel = tr["out"].lstrip("/")
        out_path = PUBLIC_DIR / out_rel
        rec = existing_timings.get(tr["id"])
        has_matching_timing = isinstance(rec, dict) and rec.get("out") == out_rel
        if not args.force and out_path.exists() and (args.no_timings or has_matching_timing):
            skipped += 1
        else:
            todo.append(tr)

    print(f"Artico TOEIC Studio TTS ({cast['model']}) | total={len(tracks)} todo={len(todo)} skipped={skipped} verify={args.verify}")
    if not todo:
        return

    auth = VertexAuth()
    flagged = 0
    try:
        with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.workers)) as ex:
            futs = {ex.submit(synthesize_track, auth, cast, tr, args.verify): tr for tr in todo}
            for fut in concurrent.futures.as_completed(futs):
                res = fut.result()
                stt_note = ""
                if res["stt"]:
                    tag = "STT:OK" if res["stt"]["pass"] else "STT:FLAG"
                    if not res["stt"]["pass"]:
                        flagged += 1
                    stt_note = f" | {tag} (sim={res['stt']['similarity']:.3f}, wer={res['stt']['wer']:.3f})"
                print(f"  [OK] {res['id']:28s} {res['duration']:5.2f}s {res['lufs']:5.1f} LUFS{stt_note} -> {res['out']}")
                if res["stt"] and not res["stt"]["pass"]:
                    print(f"       STT got: {res['stt']['got']}", file=sys.stderr)
                if not args.no_timings:
                    existing_timings[res["id"]] = {
                        "out": res["out"],
                        "duration": res["duration"],
                        "timings": res["timings"],
                    }
    finally:
        if not args.no_timings:
            TIMINGS_PATH.write_text(json.dumps(existing_timings, indent=2) + "\n", encoding="utf-8")
    print(f"Done. Generated={len(todo)} Skipped={skipped} STT_Flagged={flagged}")
    if flagged > 0:
        sys.exit(1)


if __name__ == "__main__":
    main()
