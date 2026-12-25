#!/usr/bin/env python3
"""Convert white-background colored-pencil spot illustrations into clean transparent PNGs
for Artico Reading & Understanding and register them in readingArtManifest.json.

Uses exterior BFS flood-fill + soft luminance-to-alpha feathering on the boundary so
interior bright highlights (frosting, teacups, white hats, plates) stay 100% opaque
while the outer white paper melts seamlessly onto cream, sepia, or dark pages.
"""
from __future__ import annotations

import argparse
import collections
import json
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parent.parent
PUBLIC_DIR = REPO_ROOT / "public"
MANIFEST_PATH = REPO_ROOT / "src" / "web" / "reading" / "course" / "readingArtManifest.json"


def white_to_transparent_png(src_path: Path, dst_path: Path, max_dim: int = 860) -> None:
    im = Image.open(src_path).convert("RGBA")
    if max(im.size) > max_dim:
        im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)

    w, h = im.size
    pix = im.load()

    # Exterior flood-fill of near-white background pixels
    visited = bytearray(w * h)
    bg = bytearray(w * h)
    q: collections.deque[tuple[int, int]] = collections.deque()

    def is_bg_candidate(r: int, g: int, b: int) -> bool:
        return r >= 238 and g >= 238 and b >= 238 and (max(r, g, b) - min(r, g, b)) <= 16

    for x in range(w):
        for y in (0, h - 1):
            r, g, b, _ = pix[x, y]
            if is_bg_candidate(r, g, b):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            r, g, b, _ = pix[x, y]
            if is_bg_candidate(r, g, b):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))

    while q:
        cx, cy = q.popleft()
        bg[cy * w + cx] = 1
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                nidx = ny * w + nx
                if not visited[nidx]:
                    r, g, b, _ = pix[nx, ny]
                    if is_bg_candidate(r, g, b):
                        visited[nidx] = 1
                        q.append((nx, ny))

    # Clear pure exterior background and gently feather 2-pixel fringe bordering bg
    for y in range(h):
        row_off = y * w
        for x in range(w):
            idx = row_off + x
            if bg[idx]:
                pix[x, y] = (255, 255, 255, 0)
                continue
            r, g, b, a = pix[x, y]
            # Check if bordering transparent exterior for anti-aliased soft edge
            near_bg = False
            for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                if 0 <= nx < w and 0 <= ny < h and bg[ny * w + nx]:
                    near_bg = True
                    break
            if near_bg:
                lum = (r * 0.299 + g * 0.587 + b * 0.114)
                if lum > 224:
                    alpha = int(max(0, min(255, (250 - lum) / 26.0 * 255)))
                    pix[x, y] = (r, g, b, alpha)

    # Trim excess transparent margin while keeping a tasteful 6% breathing border
    bbox = im.getbbox()
    if bbox:
        bw = bbox[2] - bbox[0]
        bh = bbox[3] - bbox[1]
        pad = max(14, int(max(bw, bh) * 0.06))
        crop_box = (
            max(0, bbox[0] - pad),
            max(0, bbox[1] - pad),
            min(w, bbox[2] + pad),
            min(h, bbox[3] + pad),
        )
        im = im.crop(crop_box)

    dst_path.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst_path, format="PNG", optimize=True)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--map-json", required=True, help="JSON file mapping { covers: {id: src}, spreads: {id: {num: src}} }")
    args = ap.parse_args()

    spec = json.loads(Path(args.map_json).read_text(encoding="utf-8"))
    manifest = (
        json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        if MANIFEST_PATH.exists()
        else {"version": "1.0.0", "covers": {}, "spreads": {}}
    )
    manifest.setdefault("covers", {})
    manifest.setdefault("spreads", {})

    for uid, src in (spec.get("covers") or {}).items():
        rel = f"assets/reading/art/{uid}/cover.png"
        white_to_transparent_png(Path(src), PUBLIC_DIR / rel)
        manifest["covers"][uid] = rel
        print(f"OK cover {uid} -> {rel}")

    for uid, sp_map in (spec.get("spreads") or {}).items():
        manifest["spreads"].setdefault(uid, {})
        for num, src in sp_map.items():
            rel = f"assets/reading/art/{uid}/spread-{int(num):02d}.png"
            white_to_transparent_png(Path(src), PUBLIC_DIR / rel)
            manifest["spreads"][uid][str(num)] = rel
            print(f"OK spread {uid}#{num} -> {rel}")

    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    print(f"Updated {MANIFEST_PATH}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
