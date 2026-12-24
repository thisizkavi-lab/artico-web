#!/usr/bin/env python3
"""
Multi-language Translator & Structural Validator for Artico Essential Grammar.

Translates all 175 Essential Grammar chapters + 12 section headings into:
  - ja (Japanese / 日本語)
  - ne (Nepali / नेपाली)
  - zh (Simplified Chinese / 中文)
  - ko (Korean / 한국어)

Uses Vertex AI `gemini-3.5-flash` with strict JSON schema, language-tailored
editorial style guides matching Social Fluency, zero em/en dashes, per-chapter
resumable caching, strict structural parity validation, and direct assembly into:
  - src/web/grammar/locales/{lang}/catalog.json
  - src/web/grammar/locales/{lang}/section{01..12}.json

Usage:
  CLOUDSDK_PYTHON=/Users/kavi/Documents/kyoto/.venv/bin/python3.12 \
    /Users/kavi/Documents/kyoto/.venv/bin/python3.12 scripts/translate_grammar_i18n.py \
    --source <grammar-i18n-source.json> \
    --cache-dir <scratch/grammar-i18n-cache> \
    --langs ja,ne,zh,ko [--chapters 001,002] [--workers 10] [--assemble]
"""
from __future__ import annotations

import argparse
import concurrent.futures
import json
import os
import random
import re
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
LOCALES_OUT = REPO_ROOT / "src" / "web" / "grammar" / "locales"
MODEL = "gemini-3.5-flash"

LANG_SPECS = {
    "ja": {
        "name": "Japanese (日本語)",
        "script_re": re.compile(r"[\u3040-\u30ff\u3400-\u9fff]"),
        "forbidden_re": re.compile(r"[\uac00-\ud7a3\u0900-\u097f]"),
        "style": (
            "Warm, clear, approachable modern Japanese in polite です・ます form (matching Artico Social Fluency). "
            "Write for everyday learners, NOT stiff grammar textbooks. Avoid archaic/heavy grammar terms where plain words work "
            "(e.g., prefer '現在進行形' or '今していること', '短い形', '元の形', '主語' only when crystal clear). "
            "Keep English target words/forms in English (like am, is, are, I'm, don't, -ing, from Japan) WITHOUT wrapping every word in unnecessary brackets. "
            "For heroArrows, keep labels ultra-short (2 to 10 Japanese characters, e.g. '元の形', '短縮形', 'I + am', '場所の前'). "
            "For heroGlosses, moreGlosses, and dialogueGlosses, write natural everyday spoken Japanese translations (never robotic literal translations). "
            "For recap bullets, end with the English example in ASCII parentheses like '(I'm Yuki)' when the source has one so our UI extracts the 'e.g.' chip cleanly. "
            "NEVER use em dash (—) or en dash (–); use '・', '、', or ASCII '-' instead."
        ),
    },
    "ne": {
        "name": "Nepali (नेपाली)",
        "script_re": re.compile(r"[\u0900-\u097f]"),
        "forbidden_re": re.compile(r"[\u3040-\u30ff\uac00-\ud7a3\u4e00-\u9fff]"),
        "style": (
            "Warm, natural, contemporary Nepali in proper Devanagari script (matching Artico Social Fluency). "
            "Use clean, accurate Nepali orthography (e.g., 'सँग' with chandrabindu, 'गर्नुहोस्', 'प्रयोग', 'वाक्य', polite 'तपाईं' tone). "
            "Explain grammar in simple everyday Nepali that a real Nepali speaker naturally uses, never stiff Sanskritized jargon. "
            "Keep English target grammar words/forms in English (like am, is, are, I'm, don't, -ing, from Japan). "
            "For heroArrows, keep labels very short (2 to 18 characters, e.g. 'पूरा रूप', 'छोटो रूप', 'I + am', 'ठाउँअघि'). "
            "For heroGlosses, moreGlosses, and dialogueGlosses, write natural everyday spoken Nepali translations. "
            "For recap bullets, keep the English example at the end in ASCII parentheses like '(I'm Yuki)' when the source has one so our UI extracts the 'e.g.' chip cleanly. "
            "NEVER use em dash (—) or en dash (–); use commas or ASCII '-' instead."
        ),
    },
    "zh": {
        "name": "Simplified Chinese (简体中文)",
        "script_re": re.compile(r"[\u4e00-\u9fff]"),
        "forbidden_re": re.compile(r"[\u3040-\u30ff\uac00-\ud7a3\u0900-\u097f]"),
        "style": (
            "Warm, crisp, natural Simplified Chinese (matching Artico Social Fluency). "
            "Use plain, friendly explanations for everyday learners, avoiding dry academic textbook phrasing. "
            "Keep English target grammar words/forms in English (like am, is, are, I'm, don't, -ing, from Japan). "
            "For heroArrows, keep labels ultra-short (2 to 8 Chinese characters, e.g. '完整形式', '缩写', 'I + am', '接地点'). "
            "For heroGlosses, moreGlosses, and dialogueGlosses, write natural everyday spoken Mandarin translations. "
            "For recap bullets, keep the English example at the end in ASCII parentheses like '(I'm Yuki)' when the source has one so our UI extracts the 'e.g.' chip cleanly. "
            "NEVER use em dash (—), Chinese long dash (——), or en dash (–); use commas, '·', or ASCII '-' instead."
        ),
    },
    "ko": {
        "name": "Korean (한국어)",
        "script_re": re.compile(r"[\uac00-\ud7a3]"),
        "forbidden_re": re.compile(r"[\u3040-\u30ff\u0900-\u097f]"),
        "style": (
            "Warm, friendly, clear modern Korean in polite 해요체 (matching Artico Social Fluency: '~해요', '~써요', '~해 보세요'). "
            "Explain in plain everyday Korean rather than stiff academic grammar jargon. "
            "Keep English target grammar words/forms in English (like am, is, are, I'm, don't, -ing, from Japan). "
            "For heroArrows, keep labels ultra-short (2 to 12 Korean characters, e.g. '기본형', '줄임말', 'I + am', '장소 앞'). "
            "For heroGlosses, moreGlosses, and dialogueGlosses, write natural everyday spoken Korean translations. "
            "For recap bullets, keep the English example at the end in ASCII parentheses like '(I'm Yuki)' when the source has one so our UI extracts the 'e.g.' chip cleanly. "
            "NEVER use em dash (—) or en dash (–); use commas, '·', or ASCII '-' instead."
        ),
    },
}


def build_env() -> dict[str, str]:
    env = os.environ.copy()
    env["CLOUDSDK_PYTHON"] = sys.executable
    extra = ["/Users/kavi/google-cloud-sdk/bin", "/Users/kavi/.local/bin", "/opt/homebrew/bin", "/usr/local/bin"]
    env["PATH"] = ":".join(extra) + ":" + env.get("PATH", "")
    return env


class VertexAuth:
    def __init__(self) -> None:
        self.env = build_env()
        self._lock = threading.Lock()
        self._token: str | None = None
        self.project = subprocess.check_output(
            ["gcloud", "config", "get-value", "project", "--quiet"],
            text=True, stderr=subprocess.DEVNULL, env=self.env,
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
                    tok = subprocess.check_output(cmd, text=True, stderr=subprocess.DEVNULL, env=self.env).strip()
                    if tok:
                        self._token = tok
                        return tok
                except Exception:
                    continue
            raise RuntimeError("Failed to get gcloud access token")

    def reset(self) -> None:
        with self._lock:
            self._token = None


def call_vertex(auth: VertexAuth, prompt: str, label: str, max_tokens: int = 8192) -> dict:
    url = (
        f"https://aiplatform.googleapis.com/v1beta1/projects/{auth.project}"
        f"/locations/global/publishers/google/models/{MODEL}:generateContent"
    )
    payload = {
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseMimeType": "application/json",
            "temperature": 0.25,
            "maxOutputTokens": max_tokens,
            "thinkingConfig": {"thinkingBudget": 0},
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
            raw_text = "".join(p.get("text", "") for p in parts if not p.get("thought")).strip()
            if not raw_text:
                raise ValueError("Empty response text")
            return json.loads(raw_text)
        except urllib.error.HTTPError as e:
            if e.code == 401 and attempt < 6:
                auth.reset()
                time.sleep(0.8)
                continue
            if e.code in (429, 500, 502, 503, 504) and attempt < 6:
                time.sleep(backoff + random.uniform(0.3, 1.0))
                backoff = min(backoff * 1.8, 25.0)
                continue
            err_body = e.read().decode("utf-8", "replace")[:300]
            raise RuntimeError(f"Vertex HTTP {e.code} ({label}): {err_body}")
        except Exception as e:
            if attempt < 6:
                time.sleep(backoff + random.uniform(0.3, 1.0))
                backoff = min(backoff * 1.6, 20.0)
                continue
            raise RuntimeError(f"Vertex error ({label}): {e}")
    raise RuntimeError(f"Exhausted retries for {label}")


def scrub_dashes(obj):
    if isinstance(obj, str):
        # Replace em dash, en dash, Chinese double em dash cleanly
        s = obj.replace("——", "、").replace("\u2014", " - ").replace("\u2013", "-")
        return re.sub(r" {2,}", " ", s).strip()
    if isinstance(obj, list):
        return [scrub_dashes(x) for x in obj]
    if isinstance(obj, dict):
        return {k: scrub_dashes(v) for k, v in obj.items()}
    return obj


def validate_chapter_translation(lang: str, src: dict, out: dict) -> list[str]:
    errs: list[str] = []
    spec = LANG_SPECS[lang]

    def check_str(val, field, require_script=True):
        if not isinstance(val, str) or not val.strip():
            errs.append(f"{field}: missing or empty string")
            return
        if "\u2014" in val or "\u2013" in val:
            errs.append(f"{field}: contains em/en dash")
        if spec["forbidden_re"].search(val):
            errs.append(f"{field}: contains wrong language script: {val[:60]}")
        if require_script and not spec["script_re"].search(val):
            errs.append(f"{field}: missing {lang} script: {val[:60]}")

    check_str(out.get("title"), "title")
    check_str(out.get("subtitle"), "subtitle")

    ck = out.get("colorKey")
    if not isinstance(ck, dict):
        errs.append("colorKey: missing dict")
    else:
        check_str(ck.get("aLabel"), "colorKey.aLabel", require_script=False)
        check_str(ck.get("bLabel"), "colorKey.bLabel", require_script=False)

    pts = out.get("points")
    if not isinstance(pts, list) or len(pts) != len(src["points"]):
        errs.append(f"points: expected {len(src['points'])}, got {len(pts) if isinstance(pts, list) else type(pts)}")
    else:
        for pi, (spt, opt) in enumerate(zip(src["points"], pts)):
            if not isinstance(opt, dict):
                errs.append(f"points[{pi}]: not dict")
                continue
            check_str(opt.get("title"), f"p{pi+1}.title")
            check_str(opt.get("explain"), f"p{pi+1}.explain")

            hg = opt.get("heroGlosses")
            if not isinstance(hg, list) or len(hg) != len(spt["heroTexts"]):
                errs.append(f"p{pi+1}.heroGlosses: expected {len(spt['heroTexts'])}, got {len(hg) if isinstance(hg, list) else 'bad'}")
            else:
                for hi, g in enumerate(hg):
                    check_str(g, f"p{pi+1}.heroGlosses[{hi}]")

            ha = opt.get("heroArrows")
            if not isinstance(ha, list) or len(ha) != len(spt["heroArrows"]):
                errs.append(f"p{pi+1}.heroArrows: expected {len(spt['heroArrows'])}, got {len(ha) if isinstance(ha, list) else 'bad'}")
            else:
                for hi, (sa, oa) in enumerate(zip(spt["heroArrows"], ha)):
                    if not isinstance(oa, list) or len(oa) != len(sa):
                        errs.append(f"p{pi+1}.heroArrows[{hi}]: expected {len(sa)}, got {len(oa) if isinstance(oa, list) else 'bad'}")
                    else:
                        for ai, a in enumerate(oa):
                            check_str(a, f"p{pi+1}.heroArrows[{hi}][{ai}]", require_script=False)

            if spt["buildCaption"] is not None:
                check_str(opt.get("buildCaption"), f"p{pi+1}.buildCaption")
            if spt["buildHeaders"]:
                bh = opt.get("buildHeaders")
                if not isinstance(bh, list) or len(bh) != len(spt["buildHeaders"]):
                    errs.append(f"p{pi+1}.buildHeaders: expected {len(spt['buildHeaders'])}")
                else:
                    for bi, h in enumerate(bh):
                        check_str(h, f"p{pi+1}.buildHeaders[{bi}]", require_script=False)

            if spt["memo"] is not None:
                check_str(opt.get("memo"), f"p{pi+1}.memo")

            mg = opt.get("moreGlosses")
            if not isinstance(mg, list) or len(mg) != len(spt["moreTexts"]):
                errs.append(f"p{pi+1}.moreGlosses: expected {len(spt['moreTexts'])}")
            else:
                for mi, g in enumerate(mg):
                    check_str(g, f"p{pi+1}.moreGlosses[{mi}]")

            dg = opt.get("dialogueGlosses")
            if not isinstance(dg, list) or len(dg) != len(spt["dialogueLines"]):
                errs.append(f"p{pi+1}.dialogueGlosses: expected {len(spt['dialogueLines'])}")
            else:
                for di, g in enumerate(dg):
                    check_str(g, f"p{pi+1}.dialogueGlosses[{di}]")

    recap = out.get("recap")
    if not isinstance(recap, list) or len(recap) != len(src["recap"]):
        errs.append(f"recap: expected {len(src['recap'])}")
    else:
        for ri, r in enumerate(recap):
            check_str(r, f"recap[{ri}]")

    ws = out.get("worksheetSections")
    if not isinstance(ws, list) or len(ws) != len(src["worksheetSections"]):
        errs.append(f"worksheetSections: expected {len(src['worksheetSections'])}")
    else:
        for wi, w in enumerate(ws):
            if not isinstance(w, dict):
                errs.append(f"worksheetSections[{wi}]: not dict")
            else:
                check_str(w.get("heading"), f"ws[{wi}].heading")
                check_str(w.get("instruction"), f"ws[{wi}].instruction")

    yt = out.get("yourTurn")
    if not isinstance(yt, dict):
        errs.append("yourTurn: missing dict")
    else:
        check_str(yt.get("cue"), "yourTurn.cue")
        check_str(yt.get("placeholder"), "yourTurn.placeholder", require_script=False)
        check_str(yt.get("hint"), "yourTurn.hint")
        if src["yourTurn"]["success"] is not None:
            check_str(yt.get("success"), "yourTurn.success")

    return errs


def build_chapter_prompt(lang: str, ch: dict) -> str:
    spec = LANG_SPECS[lang]
    arrow_shapes = "\n".join(
        f"     * points[{pi}].heroArrows MUST be an array of {len(pt['heroArrows'])} arrays with inner lengths {[len(a) for a in pt['heroArrows']]}"
        for pi, pt in enumerate(ch["points"])
    )
    compact_src = {
        "id": ch["id"],
        "title": ch["title"],
        "subtitle": ch["subtitle"],
        "colorKey": ch["colorKey"],
        "points": [
            {
                "number": pt["number"],
                "title": pt["title"],
                "explain": pt["explain"],
                "heroTexts": pt["heroTexts"],
                "heroArrows": [[a["arrow"] for a in arr] for arr in pt["heroArrows"]],
                "buildCaption": pt["buildCaption"],
                "buildHeaders": pt["buildHeaders"],
                "memo": pt["memo"],
                "moreTexts": pt["moreTexts"],
                "dialogueLines": pt["dialogueLines"],
            }
            for pt in ch["points"]
        ],
        "recap": ch["recap"],
        "worksheetSections": [
            {"heading": ws["heading"], "instruction": ws["instruction"]}
            for ws in ch["worksheetSections"]
        ],
        "yourTurn": {
            "cue": ch["yourTurn"]["cue"],
            "placeholder": ch["yourTurn"]["placeholder"],
            "hint": ch["yourTurn"]["hint"],
            "success": ch["yourTurn"]["success"],
        },
    }
    return f"""You are a senior English-learning curriculum editor for Artico Essential Grammar.
Translate the following Essential Grammar chapter from English into {spec['name']}.

STYLE GUIDE:
{spec['style']}

CRITICAL STRUCTURAL RULES (MUST MATCH 100%):
1. Return ONE valid JSON object with the EXACT keys below:
{{
  "title": string,
  "subtitle": string,
  "searchKeywords": string,
  "colorKey": {{ "aLabel": string, "bLabel": string }},
  "points": [
    {{
      "title": string,
      "explain": string,
      "heroGlosses": [string, ...],
      "heroArrows": [[string, ...], ...],
      "buildCaption": string | null,
      "buildHeaders": [string, ...],
      "memo": string | null,
      "moreGlosses": [string, ...],
      "dialogueGlosses": [string, ...]
    }}
  ],
  "recap": [string, ...],
  "worksheetSections": [
    {{ "heading": string, "instruction": string }}
  ],
  "yourTurn": {{
    "cue": string,
    "placeholder": string,
    "hint": string,
    "success": string | null
  }}
}}
2. Exact array lengths MUST match the input:
   - `points` length == {len(ch['points'])}
   - EXACT `heroArrows` nested array shapes (2D array of arrays of strings, NEVER flatten):
{arrow_shapes}
   - For each point: `heroGlosses` length == `heroTexts` length; `buildHeaders` length == `buildHeaders` input (empty [] if input is []); `moreGlosses` length == `moreTexts` length; `dialogueGlosses` length == `dialogueLines` length (do NOT include "A:" or "B:" prefix inside dialogueGlosses, just the translated line itself!).
   - `buildCaption` is null if input `buildCaption` is null; `memo` is null if input `memo` is null; `yourTurn.success` MUST be a non-empty translated string whenever input `yourTurn.success` is non-null.
   - `recap` length == {len(ch['recap'])}; `worksheetSections` length == {len(ch['worksheetSections'])}. Every `worksheetSections[].heading` and `subtitle` MUST be written in {spec['name']} (you may include key English grammar tokens inside the {spec['name']} phrasing).
3. `searchKeywords`: 5 to 10 helpful search keywords WRITTEN IN {spec['name']} (native script, e.g. Japanese/Nepali Devanagari/Chinese/Korean words a learner would type to search for this grammar topic, optionally plus 1-2 core English tokens), space-separated. MUST include native {spec['name']} words.
4. In `colorKey`, `points[].title`, `explain`, `memo`, and `recap`, keep the key English grammar words (like `am`, `is`, `are`, `I'm`, `don't`, `going to`, `-ing`, etc.) in English so learners recognize the exact English forms.
5. For `yourTurn.placeholder`: keep the English starter example prompt if the English placeholder is an English sentence starter (e.g. "Write your sentence in English..." localized, or localized hint + short English starter).
6. For `heroGlosses`, `moreGlosses`, `dialogueGlosses`: translate the meaning of each English sentence cleanly and naturally into {spec['name']} (for dialogue lines, omit speaker prefix "A:" / "B:").
7. ZERO em dashes (—) and ZERO en dashes (–) anywhere.

INPUT CHAPTER JSON:
{json.dumps(compact_src, ensure_ascii=False)}"""


def translate_sections_meta(auth: VertexAuth, lang: str, sections: list[dict], cache_file: Path) -> list[dict]:
    if cache_file.exists():
        return json.loads(cache_file.read_text(encoding="utf-8"))
    spec = LANG_SPECS[lang]
    prompt = f"""You are a senior English-learning curriculum editor for Artico Essential Grammar.
Translate these 12 section titles and 1-line subtitles into {spec['name']}.

STYLE GUIDE:
{spec['style']}

Return JSON: {{ "sections": [ {{ "id": number, "title": string, "subtitle": string }} ] }}
Keep all 12 items in exact order (id 1..12). Keep English grammar tokens like there is/are, a/the, was/were, -ed/-ing, used to in English inside subtitles. ZERO em dashes or en dashes.

INPUT:
{json.dumps(sections, ensure_ascii=False)}"""
    res = scrub_dashes(call_vertex(auth, prompt, f"sections-{lang}", max_tokens=4096))
    items = res.get("sections")
    if not isinstance(items, list) or len(items) != len(sections):
        raise RuntimeError(f"Bad sections response for {lang}")
    cache_file.parent.mkdir(parents=True, exist_ok=True)
    cache_file.write_text(json.dumps(items, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return items


def translate_one_chapter(auth: VertexAuth, lang: str, ch: dict, cache_dir: Path, force: bool = False) -> tuple[str, str, bool]:
    out_file = cache_dir / lang / f"ch-{ch['id']}.json"
    if out_file.exists() and not force:
        try:
            existing = json.loads(out_file.read_text(encoding="utf-8"))
            if not validate_chapter_translation(lang, ch, existing):
                return (lang, ch["id"], False)
        except Exception:
            pass

    prompt = build_chapter_prompt(lang, ch)
    last_errs: list[str] = []
    for attempt in range(1, 5):
        fix_note = ""
        if last_errs:
            fix_note = "\n\nPREVIOUS ATTEMPT HAD VALIDATION ERRORS. FIX EVERY SINGLE ONE:\n- " + "\n- ".join(last_errs[:10])
        res = scrub_dashes(call_vertex(auth, prompt + fix_note, f"{lang}-ch{ch['id']}-try{attempt}"))
        errs = validate_chapter_translation(lang, ch, res)
        if not errs:
            # Strip dialogue speaker prefixes if accidentally included
            for pt in res["points"]:
                pt["dialogueGlosses"] = [
                    re.sub(r"^[ABＡＢ]\s*[:：]\s*", "", g).strip()
                    for g in pt["dialogueGlosses"]
                ]
            out_file.parent.mkdir(parents=True, exist_ok=True)
            out_file.write_text(json.dumps(res, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            return (lang, ch["id"], True)
        last_errs = errs
        time.sleep(0.6)

    raise RuntimeError(f"Failed validation for {lang} ch-{ch['id']} after 4 attempts: {last_errs[:6]}")


def assemble_locales(src: dict, langs: list[str], cache_dir: Path, auth: VertexAuth) -> None:
    sections_src = src["sections"]
    chapters_by_sec: dict[int, list[dict]] = {s["id"]: [] for s in sections_src}
    for ch in src["chapters"]:
        chapters_by_sec[ch["sectionId"]].append(ch)

    for lang in langs:
        lang_cache = cache_dir / lang
        lang_out = LOCALES_OUT / lang
        lang_out.mkdir(parents=True, exist_ok=True)

        sec_meta = translate_sections_meta(auth, lang, sections_src, lang_cache / "sections-meta.json")
        catalog_chapters: dict[str, dict] = {}
        assembled_chapters = 0

        for sec_id in range(1, 13):
            sec_dict: dict[str, dict] = {}
            for ch in chapters_by_sec[sec_id]:
                cf = lang_cache / f"ch-{ch['id']}.json"
                if not cf.exists():
                    continue
                data = json.loads(cf.read_text(encoding="utf-8"))
                sec_dict[ch["id"]] = data
                catalog_chapters[ch["id"]] = {
                    "title": data["title"],
                    "subtitle": data["subtitle"],
                    "searchKeywords": data.get("searchKeywords", ""),
                }
                assembled_chapters += 1

            sec_path = lang_out / f"section{sec_id:02d}.json"
            sec_path.write_text(json.dumps(sec_dict, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")

        catalog_path = lang_out / "catalog.json"
        catalog_obj = {
            "lang": lang,
            "sections": {str(s["id"]): {"title": s["title"], "subtitle": s["subtitle"]} for s in sec_meta},
            "chapters": catalog_chapters,
        }
        catalog_path.write_text(json.dumps(catalog_obj, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
        print(f"[assemble] {lang}: {assembled_chapters}/175 chapters assembled into {lang_out}")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", required=True, type=Path)
    ap.add_argument("--cache-dir", required=True, type=Path)
    ap.add_argument("--langs", default="ja,ne,zh,ko")
    ap.add_argument("--chapters", default="", help="Optional comma-separated chapter IDs like 001,002")
    ap.add_argument("--workers", type=int, default=10)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--assemble", action="store_true")
    args = ap.parse_args()

    src = json.loads(args.source.read_text(encoding="utf-8"))
    langs = [l.strip() for l in args.langs.split(",") if l.strip()]
    for l in langs:
        if l not in LANG_SPECS:
            raise SystemExit(f"Unsupported lang: {l}")

    ch_filter = {c.strip().zfill(3) for c in args.chapters.split(",") if c.strip()} if args.chapters else None
    chapters = [c for c in src["chapters"] if not ch_filter or c["id"] in ch_filter]

    auth = VertexAuth()
    tasks = [(lang, ch) for lang in langs for ch in chapters]
    print(f"[translate-grammar] Starting {len(tasks)} tasks ({len(langs)} langs x {len(chapters)} chapters) with {args.workers} workers on {MODEL}")

    t0 = time.time()
    done = 0
    fresh = 0
    errors: list[str] = []

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as ex:
        futs = {
            ex.submit(translate_one_chapter, auth, lang, ch, args.cache_dir, args.force): (lang, ch["id"])
            for lang, ch in tasks
        }
        for fut in concurrent.futures.as_completed(futs):
            lang, cid = futs[fut]
            try:
                _, _, was_fresh = fut.result()
                done += 1
                if was_fresh:
                    fresh += 1
                if done % 25 == 0 or done == len(tasks):
                    elapsed = time.time() - t0
                    rate = done / max(elapsed, 0.1)
                    print(f"  progress: {done}/{len(tasks)} ({fresh} newly translated) | {elapsed:.1f}s | {rate:.2f} ch/s", flush=True)
            except Exception as e:
                errors.append(f"{lang}-{cid}: {e}")
                print(f"  ERROR {lang}-{cid}: {e}", file=sys.stderr, flush=True)

    if errors:
        print(f"[translate-grammar] COMPLETED WITH {len(errors)} ERRORS:", file=sys.stderr)
        for err in errors[:20]:
            print(f"  - {err}", file=sys.stderr)
        sys.exit(1)

    if args.assemble:
        assemble_locales(src, langs, args.cache_dir, auth)

    print(f"[translate-grammar] ALL {done} TASKS COMPLETE in {time.time() - t0:.1f}s!")


if __name__ == "__main__":
    main()
