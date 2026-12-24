#!/usr/bin/env python3
"""Compute real 280-bin waveforms and silence-aligned spoken beat timings for IELTS Speaking Study v3."""
from __future__ import annotations

import array
import json
import math
import re
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
PUBLIC_DIR = REPO_ROOT / "public"
CAST_PATH = REPO_ROOT / "scripts" / "ielts-voice-cast.json"
OUT_TS = REPO_ROOT / "src" / "web" / "ielts" / "study" / "data" / "speakingAudioMeta.ts"

SAMPLE_RATE = 24000
PEAK_BINS = 280


def decode_pcm(mp3_path: Path) -> array.array:
    cmd = [
        "/Users/kavi/.local/bin/ffmpeg",
        "-v",
        "error",
        "-i",
        str(mp3_path),
        "-f",
        "s16le",
        "-ac",
        "1",
        "-ar",
        str(SAMPLE_RATE),
        "-",
    ]
    raw = subprocess.check_output(cmd)
    samples = array.array("h")
    samples.frombytes(raw)
    return samples


def compute_peaks(samples: array.array, bins: int = PEAK_BINS) -> list[float]:
    n = len(samples)
    if n == 0:
        return [0.0] * bins
    raw_peaks: list[float] = []
    step = n / float(bins)
    for i in range(bins):
        a = int(i * step)
        b = min(n, max(a + 1, int((i + 1) * step)))
        # 95th-percentile-like max inside slice for crisp speech envelope
        m = 0
        for v in samples[a:b]:
            av = -v if v < 0 else v
            if av > m:
                m = av
        raw_peaks.append(m / 32768.0)
    top = max(raw_peaks) or 1.0
    return [round(min(1.0, p / top), 2) for p in raw_peaks]


def build_energy_frames(samples: array.array, hop_ms: int = 20) -> list[float]:
    hop = int(SAMPLE_RATE * hop_ms / 1000)
    energies: list[float] = []
    for i in range(0, len(samples), hop):
        chunk = samples[i : i + hop]
        if not chunk:
            break
        s2 = sum(v * v for v in chunk)
        energies.append(math.sqrt(s2 / len(chunk)) / 32768.0)
    return energies


def find_best_pause(
    energies: list[float],
    target_sec: float,
    min_sec: float,
    max_sec: float,
    window_sec: float = 1.4,
    hop_ms: int = 20,
) -> float:
    lo = max(min_sec, target_sec - window_sec)
    hi = min(max_sec, target_sec + window_sec)
    if hi <= lo:
        return round(target_sec, 2)
    i_lo = max(1, int(lo * 1000 / hop_ms))
    i_hi = min(len(energies) - 2, int(hi * 1000 / hop_ms))
    if i_hi <= i_lo:
        return round(target_sec, 2)
    best_i = i_lo
    best_score = float("inf")
    for idx in range(i_lo, i_hi + 1):
        # 3-frame (60ms) smoothed RMS energy + tiny tie-breaker toward proportional target
        local_e = (energies[idx - 1] + energies[idx] + energies[idx + 1]) / 3.0
        t = idx * hop_ms / 1000.0
        dist_penalty = abs(t - target_sec) * 0.012
        score = local_e + dist_penalty
        if score < best_score:
            best_score = score
            best_i = idx
    return round(best_i * hop_ms / 1000.0, 2)


def split_sentences(text: str) -> list[str]:
    clean = re.sub(r"\s+", " ", text.strip())
    parts = re.split(r"(?<!\bMr)(?<!\bMrs)(?<!\bMs)(?<!\bDr)(?<=[.!?])\s+", clean)
    return [p.strip() for p in parts if p.strip()]


def group_part2_beats(sentences: list[str]) -> list[int]:
    n = len(sentences)
    if n <= 4:
        return [1] * n
    # Distribute sentences into 4 balanced beats
    base = n // 4
    rem = n % 4
    counts = [base + (1 if i < rem else 0) for i in range(4)]
    return counts


def align_chunks(
    energies: list[float],
    chunks: list[str],
    start_sec: float,
    end_sec: float,
    window_sec: float = 1.25,
) -> list[dict[str, float]]:
    if len(chunks) <= 1:
        return [{"start": round(start_sec, 2), "end": round(end_sec, 2)}]
    weights = [max(3, len(c.split())) for c in chunks]
    total_w = float(sum(weights))
    span = max(0.5, end_sec - start_sec)

    cuts = [round(start_sec, 2)]
    acc = 0.0
    for idx in range(len(chunks) - 1):
        acc += weights[idx]
        frac = acc / total_w
        target = start_sec + span * frac
        min_allowed = cuts[-1] + 0.65
        remaining_slots = len(chunks) - 1 - idx
        max_allowed = end_sec - 0.65 * remaining_slots
        cut = find_best_pause(energies, target, min_allowed, max_allowed, window_sec=window_sec)
        cuts.append(cut)
    cuts.append(round(end_sec, 2))

    lines: list[dict[str, float]] = []
    for i in range(len(chunks)):
        lines.append({"start": cuts[i], "end": cuts[i + 1]})
    return lines


def main() -> int:
    manifest_path = Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/ielts-study-v3-audio.json")
    timings_path = Path(sys.argv[2] if len(sys.argv) > 2 else "/tmp/ielts-speaking-turn-timings.json")

    manifest = json.loads(manifest_path.read_text("utf-8"))
    cast = json.loads(CAST_PATH.read_text("utf-8"))
    turn_timings = json.loads(timings_path.read_text("utf-8")) if timings_path.exists() else {}

    meta: dict[str, dict] = {}
    practice_p2_timings: dict[str, dict] = {}

    for tr in manifest["tracks"]:
        tid = tr["id"]
        kind = tr.get("kind", "")
        mp3_path = PUBLIC_DIR / tr["outRel"]
        if not mp3_path.exists():
            print(f"WARN missing {mp3_path}", file=sys.stderr)
            continue

        if kind == "practice-p2-examiner":
            samples = decode_pcm(mp3_path)
            dur = round(len(samples) / float(SAMPLE_RATE), 2)
            practice_p2_timings[tr["outRel"]] = {
                "duration": dur,
                "lines": {"p2-prompt": {"start": 0.0, "end": dur}},
            }
            continue

        if kind not in ("sp1", "sp2", "sp3"):
            continue

        samples = decode_pcm(mp3_path)
        duration = round(len(samples) / float(SAMPLE_RATE), 2)
        peaks = compute_peaks(samples, PEAK_BINS)
        energies = build_energy_frames(samples)

        vkey = tr.get("candidateVoice", "UK-F")
        vmeta = cast["voices"].get(vkey, {})
        accent = tr.get("candidateAccent", "British")
        gender = vmeta.get("gender", "F")

        if kind in ("sp1", "sp3"):
            tt = turn_timings.get(tid, {}).get("turns") or []
            if len(tt) >= 2:
                ex_start = 0.0
                ex_end = round(float(tt[0]["end"]), 2)
                cand_start = round(float(tt[1]["start"]), 2)
            else:
                ex_words = len(tr["turns"][0]["text"].split())
                cand_words = len(tr["turns"][1]["text"].split())
                est = duration * (ex_words / max(1, ex_words + cand_words))
                cut = find_best_pause(energies, est, 1.0, max(1.5, duration - 3.0), window_sec=1.5)
                ex_start, ex_end, cand_start = 0.0, cut, cut
            cand_sentences = split_sentences(tr["turns"][1]["text"])
            cand_lines = align_chunks(energies, cand_sentences, cand_start, duration, window_sec=1.1)
            lines = [{"start": ex_start, "end": ex_end}] + cand_lines
            meta[tid] = {
                "duration": duration,
                "accent": accent,
                "gender": gender,
                "lines": lines,
                "peaks": peaks,
            }
        else:
            # Part 2 continuous talk split into 4 natural spoken beats
            sentences = split_sentences(tr["turns"][0]["text"])
            beat_counts = group_part2_beats(sentences)
            beat_texts: list[str] = []
            idx = 0
            for c in beat_counts:
                beat_texts.append(" ".join(sentences[idx : idx + c]))
                idx += c
            lines = align_chunks(energies, beat_texts, 0.0, duration, window_sec=2.2)
            meta[tid] = {
                "duration": duration,
                "accent": accent,
                "gender": gender,
                "beatCounts": beat_counts,
                "lines": lines,
                "peaks": peaks,
            }

    header = (
        "// Auto-computed real 280-bin waveforms and silence-aligned spoken timings for IELTS Speaking Study v3.\n"
        "export interface SpeakingAudioTrackMeta {\n"
        "  duration: number\n"
        "  accent: string\n"
        "  gender: 'F' | 'M'\n"
        "  beatCounts?: number[]\n"
        "  lines: Array<{ start: number; end: number }>\n"
        "  peaks: number[]\n"
        "}\n\n"
        "export const SPEAKING_STUDY_AUDIO_META: Record<string, SpeakingAudioTrackMeta> = "
    )
    OUT_TS.write_text(header + json.dumps(meta, separators=(",", ":")) + "\n", "utf-8")
    print(f"Wrote {len(meta)} Speaking Study tracks to {OUT_TS} ({OUT_TS.stat().st_size / 1024:.1f} KB)")
    if practice_p2_timings:
        p2_out = Path("/tmp/practice-p2-examiner-timings.json")
        p2_out.write_text(json.dumps(practice_p2_timings, indent=2), "utf-8")
        print(f"Wrote {len(practice_p2_timings)} Practice Part 2 examiner timings to {p2_out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
