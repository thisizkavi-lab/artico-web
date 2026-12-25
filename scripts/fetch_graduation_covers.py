#!/usr/bin/env python3
"""Fetch real original book covers for all 48 books in graduation-library.json
via Open Library Covers API and Google Books API, verify image quality/dimensions,
save locally to public/assets/reading/library-covers/<id>.jpg, and update graduation-library.json.
"""
from __future__ import annotations

import concurrent.futures
import io
import json
import time
import urllib.parse
import urllib.request
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parent.parent
LIB_PATH = REPO_ROOT / "src" / "web" / "reading" / "course" / "curriculum" / "graduation-library.json"
OUT_DIR = REPO_ROOT / "public" / "assets" / "reading" / "library-covers"
OUT_DIR.mkdir(parents=True, exist_ok=True)

HEADERS = {"User-Agent": "ArticoReadingLibrary/1.0 (contact@articoweb.com)"}

# Optional exact Open Library / ISBN hints for classic editions with iconic covers
TITLE_QUERY_OVERRIDES = {
    "Blue Mimosa (Shirishko Phool)": ("Blue Mimosa", "Parijat"),
    "The Autobiography of a Yogi": ("Autobiography of a Yogi", "Yogananda"),
    "In Search of Lost Time (Swann's Way)": ("Swann's Way", "Marcel Proust"),
    "The Adventures of Huckleberry Finn": ("Adventures of Huckleberry Finn", "Mark Twain"),
}


def http_get_json(url: str, timeout: int = 18) -> dict:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8", errors="ignore"))


def download_and_validate_cover(url: str, dst: Path) -> tuple[bool, tuple[int, int]]:
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=18) as resp:
            raw = resp.read()
        if len(raw) < 4500:
            return False, (0, 0)
        im = Image.open(io.BytesIO(raw)).convert("RGB")
        w, h = im.size
        if w < 140 or h < 200:
            return False, (w, h)
        ratio = w / float(h)
        if ratio < 0.48 or ratio > 0.92:
            return False, (w, h)
        # Reject near-blank solid placeholder images (low variance)
        extrema = im.getextrema()
        if all((hi - lo) < 22 for lo, hi in extrema):
            return False, (w, h)
        # Resize cleanly if huge while preserving sharpness
        if h > 720:
            im.thumbnail((520, 720), Image.Resampling.LANCZOS)
        im.save(dst, format="JPEG", quality=88, optimize=True)
        return True, im.size
    except Exception:
        return False, (0, 0)


def candidate_urls_openlibrary(title: str, author: str) -> list[str]:
    q = urllib.parse.urlencode({"title": title, "author": author, "limit": 8})
    url = f"https://openlibrary.org/search.json?{q}"
    out: list[str] = []
    try:
        data = http_get_json(url)
        for doc in (data.get("docs") or [])[:8]:
            cid = doc.get("cover_i")
            if cid:
                out.append(f"https://covers.openlibrary.org/b/id/{cid}-L.jpg?default=false")
            for isbn in (doc.get("isbn") or [])[:2]:
                out.append(f"https://covers.openlibrary.org/b/isbn/{isbn}-L.jpg?default=false")
    except Exception:
        pass
    return out


def candidate_urls_google_books(title: str, author: str) -> list[str]:
    q = urllib.parse.urlencode({"q": f'intitle:"{title}" inauthor:"{author}"', "maxResults": 6})
    url = f"https://www.googleapis.com/books/v1/volumes?{q}"
    out: list[str] = []
    try:
        data = http_get_json(url)
        for item in (data.get("items") or [])[:6]:
            links = (item.get("volumeInfo") or {}).get("imageLinks") or {}
            for key in ("large", "medium", "thumbnail", "smallThumbnail"):
                u = links.get(key)
                if u:
                    u = u.replace("http://", "https://").replace("&edge=curl", "")
                    if "zoom=1" in u:
                        out.append(u.replace("zoom=1", "zoom=2"))
                    out.append(u)
    except Exception:
        pass
    return out


def fetch_one(book: dict) -> tuple[str, str | None, str]:
    bid = book["id"]
    dst = OUT_DIR / f"{bid}.jpg"
    if dst.exists() and dst.stat().st_size > 5000:
        im = Image.open(dst)
        return bid, f"assets/reading/library-covers/{bid}.jpg", f"CACHED {im.size}"

    title = book["title"]
    author = book["author"]
    if title in TITLE_QUERY_OVERRIDES:
        title, author = TITLE_QUERY_OVERRIDES[title]
    # Clean subtitle parentheses for broader matching
    clean_title = title.split("(")[0].strip()
    clean_author = author.split("&")[0].strip()

    urls = candidate_urls_openlibrary(clean_title, clean_author)
    urls += candidate_urls_google_books(clean_title, clean_author)
    if not urls:
        urls = candidate_urls_openlibrary(clean_title, "")

    seen: set[str] = set()
    for u in urls:
        if u in seen:
            continue
        seen.add(u)
        ok, size = download_and_validate_cover(u, dst)
        if ok:
            return bid, f"assets/reading/library-covers/{bid}.jpg", f"OK {size} ({u[:48]}...)"
    return bid, None, f"MISS ({title} / {author})"


def main() -> int:
    data = json.loads(LIB_PATH.read_text(encoding="utf-8"))
    books = data.get("books") or []
    print(f"Fetching original covers for {len(books)} books...")

    results: dict[str, str] = {}
    misses: list[dict] = []

    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        futs = {pool.submit(fetch_one, b): b for b in books}
        for fut in concurrent.futures.as_completed(futs):
            b = futs[fut]
            bid, rel, msg = fut.result()
            print(f"  {bid:8s} | {b['title'][:34]:34s} | {msg}")
            if rel:
                results[bid] = rel
            else:
                misses.append(b)

    for b in books:
        if b["id"] in results:
            b["cover"] = results[b["id"]]

    LIB_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"\nDone: {len(results)}/{len(books)} covers saved. Misses: {len(misses)}")
    for m in misses:
        print(f"  MISSING: {m['id']} - {m['title']} by {m['author']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
