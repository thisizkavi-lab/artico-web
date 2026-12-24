#!/usr/bin/env python3
"""
Translates Artico IELTS Test 1 decoded explanations and paraphrase bridges into
ja, ne, zh, and ko via Vertex AI gemini-3.5-flash, writing lazy-loaded locale packs
to src/web/ielts/locales/{ja,ne,zh,ko}/explanations.json.

Strict rules:
  - Keep authentic quoted English evidence words intact inside explanations.
  - Zero em dashes or en dashes.
  - Validate target script presence and exact key parity.
"""
from __future__ import annotations

import concurrent.futures
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
LOCALES_DIR = REPO_ROOT / "src" / "web" / "ielts" / "locales"
MODEL = "gemini-3.5-flash"

LANG_SPECS = {
    "ja": {
        "name": "natural polite Japanese (日本語, です・ます調)",
        "script_re": re.compile(r"[\u3040-\u30ff\u4e00-\u9fff]"),
    },
    "ne": {
        "name": "natural clear Nepali in Devanagari script (नेपाली)",
        "script_re": re.compile(r"[\u0900-\u097f]"),
    },
    "zh": {
        "name": "natural concise Simplified Chinese (简体中文)",
        "script_re": re.compile(r"[\u4e00-\u9fff]"),
    },
    "ko": {
        "name": "natural polite Korean (한국어, 해요체)",
        "script_re": re.compile(r"[\uac00-\ud7af]"),
    },
}


def build_env() -> dict[str, str]:
    env = os.environ.copy()
    env["CLOUDSDK_PYTHON"] = sys.executable
    extra = ["/Users/kavi/google-cloud-sdk/bin", "/opt/homebrew/bin", "/usr/local/bin"]
    env["PATH"] = ":".join(extra) + ":" + env.get("PATH", "")
    return env


def get_auth(env: dict[str, str]) -> tuple[str, str]:
    proj = subprocess.check_output(
        ["gcloud", "config", "get-value", "project", "--quiet"], text=True, env=env
    ).strip()
    tok = subprocess.check_output(
        ["gcloud", "auth", "application-default", "print-access-token", "--quiet"], text=True, env=env
    ).strip()
    return proj, tok


def extract_english_items(env: dict[str, str]) -> dict[str, str]:
    node_path = subprocess.check_output(
        ["bash", "-lc", 'export PATH="/opt/homebrew/bin:/usr/local/bin:$(ls -d $HOME/.nvm/versions/node/*/bin 2>/dev/null | tail -1):$PATH"; which node'],
        text=True,
    ).strip()
    js = r"""
import { REF_LISTENING_PAPERS, REF_ACADEMIC_READING_PAPERS, REF_GT_READING_PAPERS } from './src/web/ielts/ref/data/refPapersData.js';
const out = { reasons: {}, bridges: {} };
for (const [skill, list] of [['listening', REF_LISTENING_PAPERS], ['reading', REF_ACADEMIC_READING_PAPERS], ['reading', REF_GT_READING_PAPERS]]) {
  for (const p of list) {
    for (const g of p.groups) {
      for (const q of g.questions) {
        const key = `${skill}:${p.title}:${q.n}`;
        if (q.reason) out.reasons[key] = q.reason;
        if (q.paraphraseBridge) out.bridges[key] = q.paraphraseBridge;
      }
    }
  }
}
console.log(JSON.stringify(out));
"""
    raw = subprocess.check_output([node_path, "--input-type=module", "-e", js], cwd=str(REPO_ROOT), text=True)
    return json.loads(raw)


def translate_chunk(proj: str, tok: str, lang: str, items: dict[str, str]) -> dict[str, str]:
    spec = LANG_SPECS[lang]
    prompt = (
        f"Translate the values of this JSON object of concise IELTS exam answer explanations into {spec['name']}.\n"
        "Rules:\n"
        "1. Return ONLY a valid JSON object with the EXACT same keys.\n"
        "2. Keep quoted English evidence phrases, proper nouns, question numbers, and IELTS terms (TRUE/FALSE/NOT GIVEN, Band 7, Part 1-4) accurate and readable.\n"
        "3. Be crisp, direct, and learner-friendly. NEVER use em dashes or en dashes (use hyphens, colons, or parentheses instead).\n\n"
        + json.dumps(items, ensure_ascii=False)
    )
    url = f"https://aiplatform.googleapis.com/v1beta1/projects/{proj}/locations/global/publishers/google/models/{MODEL}:generateContent"
    payload = {
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2},
    }
    data = json.dumps(payload).encode("utf-8")
    for attempt in range(1, 6):
        req = urllib.request.Request(
            url,
            data=data,
            method="POST",
            headers={
                "Authorization": f"Bearer {tok}",
                "x-goog-user-project": proj,
                "Content-Type": "application/json; charset=utf-8",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=90) as resp:
                body = json.loads(resp.read().decode("utf-8"))
            txt = body["candidates"][0]["content"]["parts"][0]["text"]
            parsed = json.loads(txt)
            cleaned = {}
            for k in items:
                val = str(parsed.get(k, items[k])).replace("\u2014", " - ").replace("\u2013", "-")
                cleaned[k] = val
            return cleaned
        except Exception as e:
            if attempt == 5:
                raise RuntimeError(f"Translation failed for {lang}: {e}")
            time.sleep(1.5 * attempt)
    return items


def translate_lang(proj: str, tok: str, lang: str, source: dict) -> tuple[str, int]:
    reasons = source["reasons"]
    bridges = source["bridges"]
    keys = list(reasons.keys())
    translated_reasons = {}
    batch_size = 35
    for i in range(0, len(keys), batch_size):
        chunk = {k: reasons[k] for k in keys[i : i + batch_size]}
        translated_reasons.update(translate_chunk(proj, tok, lang, chunk))
    translated_bridges = translate_chunk(proj, tok, lang, bridges) if bridges else {}

    # Script & hygiene validation
    spec = LANG_SPECS[lang]
    for k, v in translated_reasons.items():
        if "\u2014" in v or "\u2013" in v:
            raise ValueError(f"Em/en dash leak in {lang}:{k}")
        if not spec["script_re"].search(v):
            raise ValueError(f"Missing target script in {lang}:{k} -> {v}")

    out_path = LOCALES_DIR / lang / "explanations.json"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(
        json.dumps({"reasons": translated_reasons, "bridges": translated_bridges}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    return lang, len(translated_reasons)


def main() -> None:
    env = build_env()
    proj, tok = get_auth(env)
    source = extract_english_items(env)
    print(f"[ielts-i18n] Translating {len(source['reasons'])} reasons + {len(source['bridges'])} bridges into 4 languages...", flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        futs = [pool.submit(translate_lang, proj, tok, lang, source) for lang in ("ja", "ne", "zh", "ko")]
        for f in concurrent.futures.as_completed(futs):
            lang, count = f.result()
            print(f"[ielts-i18n] OK {lang}: {count} translated explanations", flush=True)


if __name__ == "__main__":
    main()
