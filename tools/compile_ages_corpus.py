"""Compile pinned official AGES Initiatives liturgical libraries into offline JSON packs.

Builds compact, deduplicated parallel English + Patriarchal Greek (+ phonetic transliteration)
packs under public/corpus/ for:
  horologion, octoechos, triodion, pentecostarion, heirmologion, euchologion,
  hieratikon, eothina, and menaion/m01..m12.
"""
from __future__ import annotations

import datetime as dt
import html
import json
import re
import sys
import unicodedata
import urllib.request
import zipfile
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE_DIR = ROOT / ".cache" / "ages"
OUT_DIR = ROOT / "public" / "corpus"

EN_PRIORITY = ("US_public", "US_dedes", "US_goadedes", "US_oca", "US_goa", "UK_lash")

# Caps keep total uncompressed corpus compact for mobile APK bundling (< 18 MB).
BOOK_CAPS = {
    "horologion": 260,
    "octoechos": 380,
    "triodion": 280,
    "pentecostarion": 240,
    "heirmologion": 220,
    "euchologion": 200,
    "hieratikon": 200,
    "eothina": 60,
}
MENAION_DAY_CAP = 5

GREEK_DIGRAPHS = [
    ("αυ", "av"), ("ευ", "ev"), ("ηυ", "iv"),
    ("ου", "ou"), ("αι", "e"), ("ει", "i"), ("οι", "i"), ("υι", "i"),
    ("μπ", "b"), ("ντ", "d"), ("γκ", "g"), ("γγ", "ng"), ("γχ", "nch"), ("τσ", "ts"), ("τζ", "dz"),
]

GREEK_MAP = {
    "α": "a", "β": "v", "γ": "g", "δ": "d", "ε": "e", "ζ": "z", "η": "i", "θ": "th",
    "ι": "i", "κ": "k", "λ": "l", "μ": "m", "ν": "n", "ξ": "x", "ο": "o", "π": "p",
    "ρ": "r", "σ": "s", "ς": "s", "τ": "t", "υ": "y", "φ": "f", "χ": "ch", "ψ": "ps", "ω": "o",
}


def gr_to_phonetic(text: str) -> str:
    """Deterministic Greek polytonic/monotonic text to readable English phonetic transliteration."""
    if not text:
        return ""
    decomposed = unicodedata.normalize("NFD", text)
    stripped = "".join(ch for ch in decomposed if unicodedata.category(ch) != "Mn")
    out: list[str] = []
    i = 0
    n = len(stripped)
    while i < n:
        ch = stripped[i]
        nxt = stripped[i + 1] if i + 1 < n else ""
        pair = (ch + nxt).lower()
        is_cap = ch.isupper()
        matched_di = None
        for g, lat in GREEK_DIGRAPHS:
            if pair == g:
                # Special modern Greek av/af, ev/ef rule before voiceless consonants
                if g in ("αυ", "ευ", "ηυ") and i + 2 < n and stripped[i + 2].lower() in "κπτθφχσξψ":
                    matched_di = lat[:-1] + "f"
                else:
                    matched_di = lat
                break
        if matched_di is not None:
            out.append(matched_di.capitalize() if is_cap else matched_di)
            i += 2
            continue
        low = ch.lower()
        if low in GREEK_MAP:
            rep = GREEK_MAP[low]
            out.append(rep.capitalize() if is_cap else rep)
        else:
            out.append(ch)
        i += 1
    return re.sub(r"\s+", " ", "".join(out)).strip()


def load_archives(sources: dict[str, str]) -> dict[str, dict[str, str]]:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    db: dict[str, dict[str, str]] = {}
    for repo, sha in sources.items():
        zip_path = CACHE_DIR / f"{repo}.zip"
        if not zip_path.exists():
            url = f"https://codeload.github.com/AGES-Initiatives/{repo}/zip/{sha}"
            print(f"Downloading {repo}@{sha[:8]} ...")
            urllib.request.urlretrieve(url, zip_path)
        with zipfile.ZipFile(zip_path, "r") as z:
            comment = z.comment.decode("utf-8", errors="ignore").strip()
            if comment and comment != sha:
                raise RuntimeError(f"Checksum mismatch for {repo}: got {comment}, expected {sha}")
            for name in z.namelist():
                if not name.endswith(".ares"):
                    continue
                res = Path(name).stem
                if res not in db:
                    db[res] = {}
                table = db[res]
                raw = z.read(name).decode("utf-8-sig", errors="replace")
                for line in raw.splitlines():
                    m = re.match(r"^([\w.\-]+)\s*=\s*(.*)", line)
                    if not m:
                        continue
                    k, v = m.groups()
                    v = v.split(" //")[0].strip()
                    if v and k not in table:
                        table[k] = v
    return db


REF_RE = re.compile(r"^([\w.\-]+_(?:en|gr)_[A-Za-z]+_[A-Za-z]+)\.(.+)$")


def resolve_text(db: dict[str, dict[str, str]], res: str, key: str, depth: int = 0) -> tuple[str, str] | None:
    if depth > 12:
        return None
    val = db.get(res, {}).get(key, "")
    if not val:
        return None
    if val.startswith('"'):
        end = val.rfind('"')
        if end <= 0:
            return None
        s = html.unescape(val[1:end]).strip()
        s = re.sub(r"\s+", " ", s)
        if not s or len(s) < 18:
            return None
        bad = ("[missing]", "For media only", "TBD", "TODO", "...")
        if any(b in s for b in bad) or s in ("…", "-", "*", "Amen."):
            return None
        # Exclude bare citation labels
        if re.fullmatch(r"[\d:\-,\s]+", s):
            return None
        return s, res.split("_")[-1]
    ref = REF_RE.match(val)
    if ref:
        return resolve_text(db, ref.group(1), ref.group(2), depth + 1)
    if val in db.get(res, {}):
        return resolve_text(db, res, val, depth + 1)
    return None


def resolve_mode(db: dict[str, dict[str, str]], res: str, key: str, depth: int = 0) -> int | None:
    if depth > 10:
        return None
    val = db.get(res, {}).get(key, "")
    if not val:
        return None
    m = re.search(r"misc\.Mode(\d)", val)
    if m:
        tone = int(m.group(1))
        return tone if 1 <= tone <= 8 else None
    ref = REF_RE.match(val)
    if ref:
        return resolve_mode(db, ref.group(1), ref.group(2), depth + 1)
    if val in db.get(res, {}):
        return resolve_mode(db, res, val, depth + 1)
    return None


def resolve_melody(db: dict[str, dict[str, str]], res: str, key: str, depth: int = 0) -> str | None:
    if depth > 8:
        return None
    val = db.get(res, {}).get(key, "")
    if not val:
        return None
    if val.startswith('"'):
        end = val.rfind('"')
        if end > 0:
            s = html.unescape(val[1:end]).strip()
            return s if s and len(s) < 72 and "[missing]" not in s else None
    ref = REF_RE.match(val)
    if ref:
        return resolve_melody(db, ref.group(1), ref.group(2), depth + 1)
    return None


def infer_genre(key: str) -> str:
    lk = key.lower()
    if "apolytik" in lk or "dismissal" in lk or "common" in lk:
        return "apolytikion"
    if "kontak" in lk:
        return "kontakion"
    if "katavas" in lk:
        return "katavasia"
    if "heirm" in lk or "irm" in lk or "ode" in lk:
        return "heirmos"
    if "sticher" in lk or "apostich" in lk or "praise" in lk or "kekrag" in lk or "doxast" in lk:
        return "sticheron"
    if "litany" in lk or "ekten" in lk:
        return "litany"
    if "psalm" in lk:
        return "psalm"
    if "tropar" in lk or "theotok" in lk or "hypakoe" in lk or "exapost" in lk or "sessional" in lk:
        return "troparion"
    return "hymn"


def pretty_title(res_stem: str, key: str, tone: int | None) -> str:
    parts = [p for p in key.split(".") if p and p.lower() not in ("text", "title")]
    label = parts[-1] if parts else key
    label = re.sub(r"([a-z])([A-Z])", r"\1 \2", label)
    label = re.sub(r"(\d+)", r" \1", label).replace("_", " ").strip()
    label = re.sub(r"\s+", " ", label)
    if len(label) > 48:
        label = label[:45].rstrip() + "…"
    tone_suffix = f" (Tone {tone})" if tone else ""
    if res_stem.startswith("me.m"):
        return f"{label}{tone_suffix}"
    return f"{label}{tone_suffix}" if label else f"Hymn{tone_suffix}"


def classify_book(res_base: str) -> tuple[str | None, str]:
    if res_base.startswith("ho."):
        return "horologion", "Horologion"
    if res_base.startswith("oc."):
        m = re.match(r"oc\.m(\d)\.d(\d)", res_base)
        if m:
            days = {
                "1": "Sunday", "2": "Monday", "3": "Tuesday", "4": "Wednesday",
                "5": "Thursday", "6": "Friday", "7": "Saturday"
            }
            return "octoechos", f"Tone {m.group(1)} · {days.get(m.group(2), 'Day ' + m.group(2))}"
        return "octoechos", "Octoechos"
    if res_base.startswith("tr."):
        return "triodion", "Lenten Triodion"
    if res_base.startswith("pe."):
        return "pentecostarion", "Pentecostarion"
    if res_base.startswith("he."):
        return "heirmologion", "Heirmologion"
    if res_base.startswith("eu."):
        return "euchologion", "Euchologion"
    if res_base.startswith("li.") or res_base.startswith("hi.") or res_base.startswith("da."):
        return "hieratikon", "Divine Liturgy & Daily"
    if res_base.startswith("eo."):
        return "eothina", "Sunday Eothina"
    if res_base.startswith("me.m"):
        return "menaion", "Menaion"
    return None, ""


def trim_hymn(text: str, max_len: int = 520) -> str:
    if len(text) <= max_len:
        return text
    cut = text.rfind(" ", 0, max_len)
    if cut < 180:
        cut = max_len
    return text[:cut].rstrip(" ,;:") + "…"


def build_entry(
    db: dict[str, dict[str, str]],
    res_base: str,
    book: str,
    section: str,
    key: str,
    en_resources: list[str],
    gr_res: str | None,
) -> dict | None:
    if not key.endswith(".text"):
        return None
    base_key = key[:-5]
    if any(skip in base_key for skip in (".MM.", ".acrostic", ".title", ".rubric", ".actor", ".mode", ".melody", ".poet", ".source", "NotMetered", "Metered")):
        return None
    # Prefer English lookup in priority order
    en_hit = None
    en_res_used = None
    for er in en_resources:
        hit = resolve_text(db, er, key)
        if hit:
            en_hit = hit
            en_res_used = er
            break
    if not en_hit or not en_res_used:
        return None
    en_text, en_author = en_hit

    gr_text = ""
    if gr_res:
        gh = resolve_text(db, gr_res, key)
        if gh:
            gr_text = gh[0]

    # Mode lookup across English priority & Greek
    tone = None
    m_oc = re.match(r"oc\.m(\d)\.", res_base)
    if m_oc:
        tone = int(m_oc.group(1))
    if tone is None:
        for cand in [gr_res, *en_resources]:
            if not cand:
                continue
            tone = resolve_mode(db, cand, base_key + ".mode")
            if tone is not None:
                break

    melody_ref = None
    for cand in en_resources[:3]:
        melody_ref = resolve_melody(db, cand, base_key + ".melody.text") or resolve_melody(db, cand, base_key + ".melody")
        if melody_ref:
            break

    en_trimmed = trim_hymn(en_text)
    gr_trimmed = trim_hymn(gr_text) if gr_text else ""

    source = f"{en_author} / gr-gr-cog" if gr_trimmed else en_author
    return {
        "id": f"{res_base}.{base_key}",
        "book": book,
        "section": section,
        "title": pretty_title(res_base, key, tone),
        "tone": tone,
        "melodyRef": melody_ref,
        "genre": infer_genre(base_key),
        "en": en_trimmed,
        "gr": gr_trimmed,
        "grTranslit": gr_to_phonetic(gr_trimmed) if gr_trimmed else "",
        "source": source,
    }


def score_priority(entry: dict) -> tuple[int, int, int, int]:
    """Rank hymnological items so core chanted hymns (both EN+GR, with tone) are kept first."""
    has_gr = 1 if entry["gr"] else 0
    has_tone = 1 if entry["tone"] else 0
    genre_rank = {
        "apolytikion": 5, "kontakion": 4, "troparion": 4, "heirmos": 4,
        "sticheron": 3, "katavasia": 3, "psalm": 3, "litany": 3, "hymn": 1,
    }.get(entry["genre"], 1)
    good_len = 1 if 35 <= len(entry["en"]) <= 480 else 0
    return (has_gr, genre_rank, has_tone, good_len)


def main() -> None:
    sources = json.loads((ROOT / "tools" / "sources.json").read_text(encoding="utf-8"))
    db = load_archives(sources)
    print(f"Loaded {len(db)} .ares resource files.")

    # Group resource stems by logical base (strip _en_XX_author / _gr_GR_cog)
    by_base: dict[str, dict[str, list[str] | str | None]] = defaultdict(lambda: {"en": [], "gr": None})
    for res in db:
        m_gr = re.match(r"^(.+)_gr_GR_cog$", res)
        if m_gr:
            by_base[m_gr.group(1)]["gr"] = res
            continue
        m_en = re.match(r"^(.+)_en_([A-Za-z]+_[A-Za-z]+)$", res)
        if m_en:
            base, lang = m_en.group(1), m_en.group(2)
            if lang in EN_PRIORITY:
                en_list = by_base[base]["en"]
                assert isinstance(en_list, list)
                en_list.append(res)

    books: dict[str, list[dict]] = defaultdict(list)
    menaion_by_month: dict[int, dict[int, list[dict]]] = defaultdict(lambda: defaultdict(list))
    seen_texts: dict[str, set[str]] = defaultdict(set)

    for res_base in sorted(by_base.keys()):
        book, section = classify_book(res_base)
        if not book:
            continue
        group = by_base[res_base]
        en_list = group["en"]
        assert isinstance(en_list, list)
        if not en_list:
            continue
        en_list.sort(key=lambda r: next((i for i, p in enumerate(EN_PRIORITY) if r.endswith("_" + p)), 99))
        gr_res = group["gr"] if isinstance(group["gr"], str) else None

        # Collect candidate keys from priority English resources + Greek
        cand_keys: list[str] = []
        seen_k: set[str] = set()
        for src in [*en_list[:2], *([gr_res] if gr_res else [])]:
            if not src:
                continue
            for k in db.get(src, {}):
                if k.endswith(".text") and k not in seen_k:
                    seen_k.add(k)
                    cand_keys.append(k)

        if book == "menaion":
            mm = re.match(r"me\.m(\d{2})\.d(\d{2})", res_base)
            if not mm:
                continue
            month, day = int(mm.group(1)), int(mm.group(2))
            day_title = None
            for er in en_list:
                th = resolve_text(db, er, "meDA.commemoration.full") or resolve_text(db, er, "meDA.commemoration.first")
                if th:
                    day_title = th[0]
                    break
            sec_label = f"{month:02d}/{day:02d} · {day_title}" if day_title else f"{month:02d}/{day:02d}"
            day_entries: list[dict] = []
            local_seen: set[str] = set()
            for k in cand_keys:
                e = build_entry(db, res_base, book, sec_label, k, en_list, gr_res)
                if not e:
                    continue
                sig = e["en"][:90].lower()
                if sig in local_seen:
                    continue
                local_seen.add(sig)
                day_entries.append(e)
            day_entries.sort(key=score_priority, reverse=True)
            menaion_by_month[month][day].extend(day_entries[:MENAION_DAY_CAP])
        else:
            for k in cand_keys:
                e = build_entry(db, res_base, book, section, k, en_list, gr_res)
                if not e:
                    continue
                sig = e["en"][:90].lower()
                if sig in seen_texts[book]:
                    continue
                seen_texts[book].add(sig)
                books[book].append(e)

    # Write output JSON packs
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    menaion_dir = OUT_DIR / "menaion"
    menaion_dir.mkdir(parents=True, exist_ok=True)

    manifest_books: list[dict] = []
    total_entries = 0
    total_bytes = 0

    for book_id, cap in BOOK_CAPS.items():
        entries = books.get(book_id, [])
        # For Octoechos, ensure balanced representation across all 8 tones!
        if book_id == "octoechos" and len(entries) > cap:
            per_tone = cap // 8
            chosen: list[dict] = []
            by_t: dict[int, list[dict]] = defaultdict(list)
            for e in entries:
                by_t[e["tone"] or 1].append(e)
            for t in range(1, 9):
                grp = by_t.get(t, [])
                grp.sort(key=score_priority, reverse=True)
                chosen.extend(grp[:per_tone])
            entries = chosen
        else:
            entries.sort(key=score_priority, reverse=True)
            entries = entries[:cap]

        out_file = OUT_DIR / f"{book_id}.json"
        payload = json.dumps(entries, ensure_ascii=False, separators=(",", ":"))
        out_file.write_text(payload, encoding="utf-8")
        size = out_file.stat().st_size
        total_bytes += size
        total_entries += len(entries)
        tone_counts = dict(sorted(Counter(str(e["tone"]) for e in entries if e["tone"]).items()))
        manifest_books.append({
            "id": book_id,
            "file": f"corpus/{book_id}.json",
            "count": len(entries),
            "bytes": size,
            "tones": tone_counts,
        })
        print(f"  {book_id:15s}: {len(entries):4d} entries, {size/1024:7.1f} KB, tones={tone_counts}")

    # Write Menaion split by month m01..m12
    menaion_total = 0
    menaion_bytes = 0
    menaion_tones: Counter[str] = Counter()
    for month in range(1, 13):
        month_entries: list[dict] = []
        for day in sorted(menaion_by_month[month].keys()):
            month_entries.extend(menaion_by_month[month][day])
        out_file = menaion_dir / f"m{month:02d}.json"
        payload = json.dumps(month_entries, ensure_ascii=False, separators=(",", ":"))
        out_file.write_text(payload, encoding="utf-8")
        sz = out_file.stat().st_size
        menaion_total += len(month_entries)
        menaion_bytes += sz
        for e in month_entries:
            if e["tone"]:
                menaion_tones[str(e["tone"])] += 1
        print(f"  menaion/m{month:02d}   : {len(month_entries):4d} entries, {sz/1024:7.1f} KB")

    total_entries += menaion_total
    total_bytes += menaion_bytes
    manifest_books.append({
        "id": "menaion",
        "file": "corpus/menaion/m01.json",
        "count": menaion_total,
        "bytes": menaion_bytes,
        "tones": dict(sorted(menaion_tones.items())),
    })

    manifest = {
        "version": "1.0.0",
        "builtAt": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "totalEntries": total_entries,
        "totalBytes": total_bytes,
        "license": "CC BY-NC-SA 4.0 / CC0 (AGES Initiatives English) + Patriarchal Greek (gr-gr-cog) — non-commercial liturgical study use",
        "sources": sources,
        "books": manifest_books,
    }
    (OUT_DIR / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"TOTAL: {total_entries} entries, {total_bytes / (1024*1024):.2f} MB uncompressed.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
