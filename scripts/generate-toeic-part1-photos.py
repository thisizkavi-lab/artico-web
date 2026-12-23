#!/usr/bin/env python3
"""
Artico TOEIC Part 1 Documentary Photo Generator (Vertex AI + FFmpeg).

Generates authentic 4:3 (1200x900) baseline JPEG photographs from a JSON manifest
using Vertex AI `gemini-2.5-flash-image` in `us-central1` and FFmpeg center-crop.
Pure Python stdlib + gcloud auth + ffmpeg (zero third-party Python deps).

Manifest format (JSON array or {"photos": [...]}):
[
  {
    "out": "public/assets/toeic/part1/p1-study-02.jpg",
    "prompt": "Documentary photograph of ..."
  }
]

Usage:
  CLOUDSDK_PYTHON=/Users/kavi/Documents/kyoto/.venv/bin/python3.12 \
    PATH="/Users/kavi/google-cloud-sdk/bin:/Users/kavi/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH" \
    /Users/kavi/Documents/kyoto/.venv/bin/python3.12 scripts/generate-toeic-part1-photos.py <manifest.json> \
    [--force] [--workers 2]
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
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_PYTHON = "/Users/kavi/Documents/kyoto/.venv/bin/python3.12"
DEFAULT_MODEL = "gemini-2.5-flash-image"
DEFAULT_LOCATION = "us-central1"


def build_env() -> dict[str, str]:
    env = os.environ.copy()
    py = env.get("CLOUDSDK_PYTHON")
    if not py or not Path(py).exists():
        env["CLOUDSDK_PYTHON"] = sys.executable if sys.version_info >= (3, 11) else DEFAULT_PYTHON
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


def resolve_out_path(raw_out: str) -> Path:
    cleaned = raw_out.strip().lstrip("/")
    if cleaned.startswith("public/"):
        return REPO_ROOT / cleaned
    if cleaned.startswith("assets/"):
        return REPO_ROOT / "public" / cleaned
    return REPO_ROOT / cleaned


def is_valid_jpeg(path: Path) -> bool:
    if not path.exists() or path.stat().st_size < 1024:
        return False
    with path.open("rb") as f:
        head = f.read(3)
    return head == b"\xff\xd8\xff"


def call_vertex_image(
    auth: VertexAuth,
    model: str,
    location: str,
    prompt: str,
    label: str,
    use_image_config: bool = True,
    timeout: int = 120,
) -> tuple[bytes, str]:
    url = (
        f"https://{location}-aiplatform.googleapis.com/v1beta1/projects/{auth.project}"
        f"/locations/{location}/publishers/google/models/{model}:generateContent"
    )
    gen_cfg: dict = {"responseModalities": ["IMAGE"]}
    effective_prompt = prompt
    if use_image_config:
        gen_cfg["imageConfig"] = {"aspectRatio": "4:3"}
    else:
        effective_prompt = f"{prompt.rstrip()} Landscape 4:3 horizontal composition."

    payload = {
        "contents": [{
            "role": "user",
            "parts": [{"text": effective_prompt}],
        }],
        "generationConfig": gen_cfg,
    }
    data = json.dumps(payload).encode("utf-8")
    backoff = 1.6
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
                body = json.loads(resp.read().decode("utf-8"))
                parts = (body.get("candidates") or [{}])[0].get("content", {}).get("parts") or []
                inline = next((p["inlineData"] for p in parts if "inlineData" in p), None)
                if not inline or not inline.get("data"):
                    raise RuntimeError(f"Empty image payload for {label}")
                return base64.b64decode(inline["data"]), inline.get("mimeType", "image/png")
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", "replace")
            if e.code == 400 and use_image_config and "imageConfig" in err_body:
                return call_vertex_image(auth, model, location, prompt, label, use_image_config=False, timeout=timeout)
            if e.code == 401 and attempt < 6:
                auth.reset()
                time.sleep(0.8)
                continue
            if e.code in (429, 500, 502, 503, 504) and attempt < 6:
                time.sleep(backoff + random.uniform(0.2, 0.9))
                backoff = min(backoff * 1.8, 25.0)
                continue
            raise RuntimeError(f"Vertex HTTP {e.code} ({label}): {err_body[:350]}")
    raise RuntimeError(f"Exhausted retries for {label}")


def normalize_to_1200x900_jpg(raw_bytes: bytes, mime: str, out_path: Path, env: dict[str, str]) -> int:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    ext = ".jpg" if "jpeg" in mime.lower() or "jpg" in mime.lower() else ".png"
    with tempfile.TemporaryDirectory(prefix="toeic-p1-") as td:
        tmp_dir = Path(td)
        raw_file = tmp_dir / f"raw{ext}"
        tmp_jpg = tmp_dir / "out.jpg"
        raw_file.write_bytes(raw_bytes)
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(raw_file),
                "-vf", "scale=1200:900:force_original_aspect_ratio=increase,crop=1200:900",
                "-pix_fmt", "yuvj420p",
                "-q:v", "3",
                str(tmp_jpg),
            ],
            check=True,
            env=env,
        )
        if not is_valid_jpeg(tmp_jpg):
            raise RuntimeError(f"FFmpeg produced invalid JPEG for {out_path}")
        os.replace(tmp_jpg, out_path)
    return out_path.stat().st_size


def generate_one(auth: VertexAuth, item: dict, model: str, location: str) -> tuple[Path, int]:
    out_path = resolve_out_path(item["out"])
    prompt = (
        f"{item['prompt'].strip()} "
        "Authentic documentary 35mm workplace photography, natural daylight or realistic indoor lighting, "
        "sharp focus, unposed realistic people and objects, zero text, zero watermarks, zero logos, no borders."
    )
    raw_bytes, mime = call_vertex_image(auth, model, location, prompt, out_path.name)
    size = normalize_to_1200x900_jpg(raw_bytes, mime, out_path, auth.env)
    return out_path, size


def load_manifest(path: Path) -> list[dict]:
    data = json.loads(path.read_text(encoding="utf-8"))
    if isinstance(data, list):
        return data
    if isinstance(data, dict):
        for key in ("photos", "items", "tracks"):
            if isinstance(data.get(key), list):
                return data[key]
    raise ValueError(f"Unsupported manifest structure in {path}")


def main() -> None:
    ap = argparse.ArgumentParser(description="Generate 1200x900 TOEIC Part 1 documentary JPEG photos via Vertex AI.")
    ap.add_argument("manifest", help="Path to JSON manifest ([{out, prompt}, ...])")
    ap.add_argument("--force", action="store_true", help="Overwrite existing valid JPEG files")
    ap.add_argument("--workers", type=int, default=2, help="Parallel worker threads")
    ap.add_argument("--model", default=DEFAULT_MODEL, help=f"Vertex model ID (default: {DEFAULT_MODEL})")
    ap.add_argument("--location", default=DEFAULT_LOCATION, help=f"Vertex region (default: {DEFAULT_LOCATION})")
    args = ap.parse_args()

    entries = load_manifest(Path(args.manifest))
    todo = []
    skipped = 0
    for item in entries:
        out_path = resolve_out_path(item["out"])
        if not args.force and is_valid_jpeg(out_path):
            skipped += 1
        else:
            todo.append(item)

    print(f"Artico TOEIC Part 1 Photos ({args.model}@{args.location}) | total={len(entries)} todo={len(todo)} skipped={skipped}")
    if not todo:
        return

    auth = VertexAuth()
    failed = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.workers)) as ex:
        futs = {ex.submit(generate_one, auth, item, args.model, args.location): item for item in todo}
        for fut in concurrent.futures.as_completed(futs):
            item = futs[fut]
            try:
                out_path, size = fut.result()
                rel = out_path.relative_to(REPO_ROOT)
                print(f"  [OK] {rel} ({size // 1024} KiB, 1200x900 JPEG)")
            except Exception as exc:
                failed += 1
                print(f"  [ERR] {item.get('out')}: {exc}", file=sys.stderr)

    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
