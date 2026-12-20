#!/usr/bin/env python3
"""
Generate ETS-exam-calibrated Gemini 3.8 TTS studio audio for the Artico TOEIC
Listening Guide:
  - 4 Official TOEIC Accent Comparison clips (US, UK, Canadian, Australian)
    reading the exact same workplace announcement
  - 6 Demonstrated Exam Examples covering Part 1 (2), Part 2 (2), Part 3 (1), Part 4 (1)

All clips are mastered linearly to -16.0 LUFS (24 kHz mono 64 kbps MP3) into
public/audio/toeic/guide/.
"""
from __future__ import annotations

import base64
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
OUT_DIR = REPO_ROOT / "public" / "audio" / "toeic" / "guide"

ACCENT_PARAGRAPH = (
    "Good morning, everyone. Today’s schedule has changed, so the seminar about "
    "water conservation will start at ten thirty on the fourth floor. If you can’t "
    "attend in person, please pick up a copy of the report at the front desk after the break."
)


def get_gcloud_env() -> dict[str, str]:
    env = os.environ.copy()
    env["CLOUDSDK_PYTHON"] = sys.executable
    extra_paths = ["/Users/kavi/google-cloud-sdk/bin", "/opt/homebrew/bin", "/usr/local/bin", os.path.expanduser("~/.local/bin")]
    env["PATH"] = ":".join(extra_paths) + ":" + env.get("PATH", "")
    return env


class VertexAuth:
    def __init__(self) -> None:
        self.env = get_gcloud_env()
        self.project = subprocess.check_output(
            ["gcloud", "config", "get-value", "project", "--quiet"],
            text=True, stderr=subprocess.DEVNULL, env=self.env,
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
                tok = subprocess.check_output(cmd, text=True, stderr=subprocess.DEVNULL, env=self.env).strip()
                if tok:
                    self._token = tok
                    return tok
            except Exception:
                continue
        raise RuntimeError("Failed to get Google Cloud access token")

    def reset(self) -> None:
        self._token = None


def call_vertex_tts(auth: VertexAuth, payload: dict, out_wav: Path, label: str) -> None:
    url = (
        f"https://aiplatform.googleapis.com/v1/projects/{auth.project}"
        f"/locations/global/publishers/google/models/{MODEL}:generateContent"
    )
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
                time.sleep(backoff + random.uniform(0.2, 0.8))
                backoff = min(backoff * 1.8, 25.0)
                continue
            raise RuntimeError(f"Vertex TTS HTTP {e.code} ({label}): {e.read().decode('utf-8', 'replace')[:300]}")


def synth_single(auth: VertexAuth, voice: str, style: str, text: str, out_wav: Path, label: str) -> None:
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
    call_vertex_tts(auth, payload, out_wav, label)


def synth_multispeaker(auth: VertexAuth, turns: list[tuple[str, str, str, str]], out_wav: Path, label: str) -> None:
    speaker_map: dict[str, str] = {}
    parts = []
    for spk, voice, style, text in turns:
        speaker_map[spk] = voice
        parts.append({"text": text, "speechMetadata": {"speaker": spk, "style": style}})
    payload = {
        "contents": [{"role": "user", "parts": parts}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "multiSpeakerVoiceConfig": {
                    "speakerVoiceConfigs": [
                        {"speaker": s, "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": v}}}
                        for s, v in speaker_map.items()
                    ]
                }
            },
        },
    }
    call_vertex_tts(auth, payload, out_wav, label)


def trim_wav_pcm(in_wav: Path, tmp_dir: Path, idx: int) -> bytes:
    cleaned = tmp_dir / f"trim-{idx}.wav"
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(in_wav),
        "-af", (
            "silenceremove=start_periods=1:start_duration=0.03:start_threshold=-42dB:detection=peak,"
            "areverse,"
            "silenceremove=start_periods=1:start_duration=0.05:start_threshold=-42dB:detection=peak,"
            "areverse"
        ),
        "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le", str(cleaned),
    ], check=True)
    with wave.open(str(cleaned), "rb") as wf:
        return wf.readframes(wf.getnframes())


def stitch_wavs(items: list[tuple[Path, float]], out_wav: Path, tmp_dir: Path) -> None:
    sr = 24000
    chunks: list[bytes] = []
    for i, (wav_path, pause_after) in enumerate(items):
        chunks.append(trim_wav_pcm(wav_path, tmp_dir, i))
        if pause_after > 0:
            chunks.append(b"\x00\x00" * int(round(pause_after * sr)))
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(b"".join(chunks))


def master_to_mp3(in_wav: Path, out_mp3: Path) -> tuple[float, float]:
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    tmp_pre = out_mp3.with_suffix(".pre.wav")
    tmp_mp3 = out_mp3.with_suffix(".tmp.mp3")
    try:
        subprocess.run([
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-i", str(in_wav),
            "-af", (
                "silenceremove=start_periods=1:start_duration=0.03:start_threshold=-42dB:detection=peak,"
                "areverse,"
                "silenceremove=start_periods=1:start_duration=0.05:start_threshold=-42dB:detection=peak,"
                "areverse,"
                "highpass=f=75,"
                "acompressor=threshold=-22dB:ratio=2.6:attack=8:release=140:makeup=3dB"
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
            "-af", f"volume={gain:.2f}dB,alimiter=limit=0.74:attack=2:release=40:level=disabled:asc=0,apad=pad_dur=0.12",
            "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "64k", str(tmp_mp3),
        ], check=True)
        dur = float(subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(tmp_mp3)],
            text=True,
        ).strip())
        p2 = subprocess.run(
            ["ffmpeg", "-hide_banner", "-i", str(tmp_mp3), "-af", "ebur128", "-f", "null", "-"],
            capture_output=True, text=True, check=True,
        )
        m2 = re.findall(r"I:\s+(-?\d+(?:\.\d+)?)\s+LUFS", p2.stderr)
        final_lufs = float(m2[-1]) if m2 else -16.0
        os.replace(tmp_mp3, out_mp3)
        return round(dur, 2), round(final_lufs, 1)
    finally:
        tmp_pre.unlink(missing_ok=True)
        tmp_mp3.unlink(missing_ok=True)


def main() -> None:
    auth = VertexAuth()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    print(f"Using Vertex AI project={auth.project} model={MODEL}")

    with tempfile.TemporaryDirectory(prefix="toeic-guide-tts-") as td:
        tmp = Path(td)

        # 1-4: Four Official TOEIC Exam Accents (exact same workplace announcement)
        accents = [
            (
                "accent-us.mp3", "Erinome",
                "Official ETS TOEIC Listening exam studio announcer, General American English accent (United States). "
                "Professional broadcast clarity, measured exam pace around 155 words per minute, clear rhotic R in 'fourth floor' and 'after', "
                "natural American flapped T in 'water' and 'thirty', flat American vowel in 'can't', crisp neutral workplace announcement tone, pure dry studio audio."
            ),
            (
                "accent-uk.mp3", "Autonoe",
                "Official ETS TOEIC Listening exam studio announcer, Standard Southern British Received Pronunciation (United Kingdom, BBC broadcast clarity). "
                "Measured exam pace around 155 words per minute, non-rhotic syllable-final R in 'fourth floor', 'water', and 'after', "
                "authentic British 'shed-yule' pronunciation for 'schedule', crisp articulated T in 'water' and 'thirty', broad British vowel in 'can't', "
                "formal neutral studio announcement tone, pure dry studio audio."
            ),
            (
                "accent-ca.mp3", "Orus",
                "Official ETS TOEIC Listening exam studio announcer, Standard Canadian English accent (Toronto / CBC broadcast clarity). "
                "Measured exam pace around 155 words per minute, crisp North American rhotic R with authentic subtle Canadian raising on the diphthong in 'about', "
                "clear balanced articulation in 'schedule' and 'thirty', polite neutral workplace announcement tone, pure dry studio audio."
            ),
            (
                "accent-au.mp3", "Zephyr",
                "Official ETS TOEIC Listening exam studio announcer, Educated General Australian English accent (ABC radio broadcast standard, clean international exam clarity without slang). "
                "Measured exam pace around 155 words per minute, non-rhotic R in 'fourth floor', 'water', and 'after', "
                "authentic Australian vowels in 'today's', 'changed', 'thirty', and 'can't', crisp articulated consonants, steady professional studio tone, pure dry studio audio."
            ),
        ]

        for filename, voice, style in accents:
            wav = tmp / filename.replace(".mp3", ".wav")
            synth_single(auth, voice, style, ACCENT_PARAGRAPH, wav, filename)
            dur, lufs = master_to_mp3(wav, OUT_DIR / filename)
            print(f"  OK {filename:24s} {dur:5.2f}s  {lufs:5.1f} LUFS")

        # 5: Part 1 Demo 1 (Lab technician - US exam narrator, crisp exam pause between A/B/C/D)
        p1_us_style = (
            "Official ETS TOEIC Part 1 exam narrator, General American English male voice actor. "
            "Crisp, objective, flat-neutral photograph description delivery, moderate steady exam speed, clear option letter pause, pure dry studio audio."
        )
        p1_lab_lines = [
            "A. She is putting on a pair of safety glasses.",
            "B. She is adjusting a piece of laboratory equipment.",
            "C. She is pouring liquid into a glass beaker.",
            "D. Bottles are being stacked on a lower shelf.",
        ]
        lab_parts = []
        for idx, line in enumerate(p1_lab_lines):
            w = tmp / f"p1-lab-{idx}.wav"
            synth_single(auth, "Achird", p1_us_style, line, w, f"demo-p1-lab-{idx}")
            lab_parts.append((w, 0.85 if idx < 3 else 0.0))
        lab_stitched = tmp / "demo-p1-lab.wav"
        stitch_wavs(lab_parts, lab_stitched, tmp)
        dur, lufs = master_to_mp3(lab_stitched, OUT_DIR / "demo-p1-lab.mp3")
        print(f"  OK {'demo-p1-lab.mp3':24s} {dur:5.2f}s  {lufs:5.1f} LUFS")

        # 6: Part 1 Demo 2 (Empty hall - British exam narrator)
        p1_uk_style = (
            "Official ETS TOEIC Part 1 exam narrator, Standard British RP female voice actor. "
            "Crisp, objective, neutral photograph description delivery, non-rhotic British articulation, moderate steady exam speed, pure dry studio audio."
        )
        p1_hall_lines = [
            "A. Chairs are being arranged in straight rows.",
            "B. A presenter is standing behind a wooden podium.",
            "C. Rows of chairs have been set up facing a podium.",
            "D. Curtains have been drawn across the tall windows.",
        ]
        hall_parts = []
        for idx, line in enumerate(p1_hall_lines):
            w = tmp / f"p1-hall-{idx}.wav"
            synth_single(auth, "Autonoe", p1_uk_style, line, w, f"demo-p1-hall-{idx}")
            hall_parts.append((w, 0.85 if idx < 3 else 0.0))
        hall_stitched = tmp / "demo-p1-hall.wav"
        stitch_wavs(hall_parts, hall_stitched, tmp)
        dur, lufs = master_to_mp3(hall_stitched, OUT_DIR / "demo-p1-hall.mp3")
        print(f"  OK {'demo-p1-hall.mp3':24s} {dur:5.2f}s  {lufs:5.1f} LUFS")

        # 7: Part 2 Demo 1 (Wh- question + word-echo trap - US Q / UK A-C)
        p2_q_us = "Official ETS TOEIC Part 2 speaker, clear General American female voice, natural direct workplace question tone, crisp studio audio."
        p2_r_uk = "Official ETS TOEIC Part 2 respondent, clear Standard British male voice, natural concise reply tone, crisp studio audio."
        p2_wh_items = [
            ("Erinome", p2_q_us, "When is the revised budget report due?", 0.95),
            ("Orus", p2_r_uk, "A. Yes, I reviewed the report this morning.", 0.75),
            ("Orus", p2_r_uk, "B. By four o’clock this afternoon.", 0.75),
            ("Orus", p2_r_uk, "C. On the second floor near accounting.", 0.0),
        ]
        p2_wh_wavs = []
        for idx, (v, st, txt, pause) in enumerate(p2_wh_items):
            w = tmp / f"p2-wh-{idx}.wav"
            synth_single(auth, v, st, txt, w, f"demo-p2-wh-{idx}")
            p2_wh_wavs.append((w, pause))
        p2_wh_stitched = tmp / "demo-p2-wh-trap.wav"
        stitch_wavs(p2_wh_wavs, p2_wh_stitched, tmp)
        dur, lufs = master_to_mp3(p2_wh_stitched, OUT_DIR / "demo-p2-wh-trap.mp3")
        print(f"  OK {'demo-p2-wh-trap.mp3':24s} {dur:5.2f}s  {lufs:5.1f} LUFS")

        # 8: Part 2 Demo 2 (Indirect deflection reply - AU Q / CA A-C)
        p2_q_au = "Official ETS TOEIC Part 2 speaker, clear Educated Australian female voice, natural workplace question tone, pure dry studio audio."
        p2_r_ca = "Official ETS TOEIC Part 2 respondent, clear Standard Canadian male voice, natural concise office reply tone, pure dry studio audio."
        p2_ind_items = [
            ("Zephyr", p2_q_au, "Where did they move the conference projector?", 0.95),
            ("Achird", p2_r_ca, "A. The project starts next Monday.", 0.75),
            ("Achird", p2_r_ca, "B. Ask Kenji, he set up the room earlier.", 0.75),
            ("Achird", p2_r_ca, "C. No, I haven’t been to the conference yet.", 0.0),
        ]
        p2_ind_wavs = []
        for idx, (v, st, txt, pause) in enumerate(p2_ind_items):
            w = tmp / f"p2-ind-{idx}.wav"
            synth_single(auth, v, st, txt, w, f"demo-p2-ind-{idx}")
            p2_ind_wavs.append((w, pause))
        p2_ind_stitched = tmp / "demo-p2-indirect.wav"
        stitch_wavs(p2_ind_wavs, p2_ind_stitched, tmp)
        dur, lufs = master_to_mp3(p2_ind_stitched, OUT_DIR / "demo-p2-indirect.mp3")
        print(f"  OK {'demo-p2-indirect.mp3':24s} {dur:5.2f}s  {lufs:5.1f} LUFS")

        # 9: Part 3 Demo (Seamless multi-speaker office conversation: US Woman + UK Man)
        p3_turns = [
            (
                "Woman", "Erinome",
                "Official ETS TOEIC Part 3 voice actor, clear General American professional woman, natural brisk office conversation pace, pure dry studio audio.",
                "Hi Mark, did you see that our client presentation was moved from Room 204 to the room with video conferencing?"
            ),
            (
                "Man", "Orus",
                "Official ETS TOEIC Part 3 voice actor, clear Standard British RP professional man, natural conversational workplace tone, pure dry studio audio.",
                "Actually, I just checked the schedule. Only the room on the fourth floor has a built-in camera, so we’ll need to bring our handouts upstairs."
            ),
            (
                "Woman", "Erinome",
                "Official ETS TOEIC Part 3 voice actor, clear General American professional woman, mildly surprised checking tone, pure dry studio audio.",
                "Wait, isn’t the fourth-floor room booked until two?"
            ),
            (
                "Man", "Orus",
                "Official ETS TOEIC Part 3 voice actor, clear Standard British RP professional man, reassuring helpful workplace tone, pure dry studio audio.",
                "That’s why I pushed the client call back to two thirty. Could you let reception know so they direct our guests to the right floor?"
            ),
        ]
        p3_wav = tmp / "demo-p3-conv.wav"
        synth_multispeaker(auth, p3_turns, p3_wav, "demo-p3-conv")
        dur, lufs = master_to_mp3(p3_wav, OUT_DIR / "demo-p3-conv.mp3")
        print(f"  OK {'demo-p3-conv.mp3':24s} {dur:5.2f}s  {lufs:5.1f} LUFS")

        # 10: Part 4 Demo (Single-speaker Australian recorded phone message)
        p4_style = (
            "Official ETS TOEIC Part 4 voice actor, Educated General Australian English professional woman. "
            "Clear, friendly, brisk business voicemail delivery, authentic non-rhotic Australian articulation, steady moderate pace, pure dry studio audio."
        )
        p4_text = (
            "Hello Ms. Sato, this is Claire calling from Westside Printing. "
            "Your company’s trade-show brochures are ready ahead of schedule, so you can pick them up today instead of Friday. "
            "However, our main street entrance is closed for paving this afternoon, so please use the side gate on Oak Avenue. "
            "Give us a call at extension 204 when you arrive, and someone will bring the boxes right out to your car."
        )
        p4_wav = tmp / "demo-p4-talk.wav"
        synth_single(auth, "Zephyr", p4_style, p4_text, p4_wav, "demo-p4-talk")
        dur, lufs = master_to_mp3(p4_wav, OUT_DIR / "demo-p4-talk.mp3")
        print(f"  OK {'demo-p4-talk.mp3':24s} {dur:5.2f}s  {lufs:5.1f} LUFS")

    print("All 10 TOEIC guide audio tracks generated successfully.")


if __name__ == "__main__":
    main()
