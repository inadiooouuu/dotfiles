#!/home/inadio/.config/dms/plugins/lyricRomanizer/.venv/bin/python3
"""Lyrics provider for DMS: LRCLIB lyrics plus a romanized reading.

DMS sends {"title", "artist", "album", "duration"} on stdin and expects
{"format": "ttml"|"plain", "lyrics": "..."} on stdout.
"""

import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from xml.sax.saxutils import escape

USER_AGENT = "dms-lyric-romanizer/1.0 (https://github.com/inadio)"
HERE = os.path.dirname(os.path.abspath(__file__))

DEFAULT_CONFIG = {"pinyinTones": True, "showOriginal": True}


def load_config():
    config = dict(DEFAULT_CONFIG)
    try:
        with open(os.path.join(HERE, "config.json"), encoding="utf-8") as handle:
            config.update(json.load(handle))
    except (OSError, ValueError):
        pass
    return config


CONFIG = load_config()
HINT = ""

KANA = re.compile(r"[\u3040-\u30ff\u31f0-\u31ff]")
HANGUL = re.compile(r"[\uac00-\ud7af\u1100-\u11ff\u3130-\u318f]")
HAN = re.compile(r"[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]")
CYRILLIC = re.compile(r"[\u0400-\u04ff]")
ARABIC = re.compile(r"[\u0600-\u06ff\u0750-\u077f]")
THAI = re.compile(r"[\u0e00-\u0e7f]")
WORD_TAG = re.compile(r"<\d+:\d+(?:[.:]\d+)?>")
TIMESTAMPS = re.compile(r"^((?:\[\d+:\d+(?:[.:]\d+)?\])+)")
ONE_STAMP = re.compile(r"\[(\d+):(\d+(?:[.:]\d+)?)\]")
PUNCT_SPACE = re.compile(r"\s+([,.!?;:%)\]])")
SPACES = re.compile(r"\s+")


def clean(text):
    text = PUNCT_SPACE.sub(r"\1", text)
    return SPACES.sub(" ", text).strip()


def romanize(text):
    """Return a Latin reading of text, or "" when there is nothing to convert."""
    if not text.strip():
        return ""
    if KANA.search(text) or (HINT == "ja" and HAN.search(text)):
        import cutlet

        return clean(cutlet.Cutlet().romaji(text))
    if HANGUL.search(text):
        from korean_romanizer.romanizer import Romanizer

        return clean(Romanizer(text).romanize())
    if HAN.search(text):
        import pypinyin

        style = pypinyin.Style.TONE if CONFIG.get("pinyinTones", True) else pypinyin.Style.NORMAL
        parts = pypinyin.lazy_pinyin(text, style=style, errors=lambda chunk: chunk)
        return clean(" ".join(parts))
    if CYRILLIC.search(text) or ARABIC.search(text) or THAI.search(text):
        import unidecode

        return clean(unidecode.unidecode(text))
    return ""


def split_line_parts(body):
    """Return (lead_text, original_text_or_empty) for one lyric line."""
    plain = WORD_TAG.sub("", body)
    orig, sep, trans = plain.partition("^")
    orig_clean = orig.strip()
    trans_clean = trans.strip()
    reading = romanize(orig_clean)
    if reading and reading.lower() != orig_clean.lower():
        lead = f"{reading} — {trans_clean}" if (sep and trans_clean) else reading
        bg = orig_clean if CONFIG.get("showOriginal", True) else ""
        return lead, bg
    lead = f"{orig_clean} — {trans_clean}" if (sep and trans_clean) else plain.strip()
    return lead, ""


def fmt_time(sec):
    sec = max(0.0, sec)
    mins = int(sec // 60)
    rem = sec - mins * 60
    return f"{mins:02d}:{rem:06.3f}"


def parse_synced(raw, duration):
    entries = []
    for line in raw.splitlines():
        match = TIMESTAMPS.match(line)
        if not match:
            continue
        body = line[len(match.group(1)):]
        lead, bg = split_line_parts(body)
        if not lead:
            continue
        for m in ONE_STAMP.finditer(match.group(1)):
            mins = int(m.group(1))
            secs = float(m.group(2).replace(":", "."))
            entries.append((mins * 60.0 + secs, lead, bg))
    entries.sort(key=lambda item: item[0])
    return entries


def build_ttml(entries, duration):
    paragraphs = []
    total = len(entries)
    for idx, (start, lead, bg) in enumerate(entries):
        est_dur = max(2.0, min(6.5, len(lead) * 0.16 + 1.0))
        if idx + 1 < total:
            next_start = entries[idx + 1][0]
            gap = next_start - start
            end = next_start if gap <= 7.0 else start + est_dur
            end = max(start + 0.2, min(next_start, end))
        elif duration and duration > start:
            end = min(float(duration), start + est_dur)
        else:
            end = start + est_dur

        tokens = re.findall(r"\S+\s*", lead) or [lead]
        weights = [max(1, len(tok.strip())) for tok in tokens]
        total_w = sum(weights)
        cur = start
        spans = []
        for tok, w in zip(tokens, weights):
            w_end = cur + (end - start) * (w / total_w)
            spans.append(
                f'<span begin="{fmt_time(cur)}" end="{fmt_time(w_end)}">{escape(tok)}</span>'
            )
            cur = w_end

        if bg:
            spans.append(f'<span ttm:role="x-bg">{escape(bg)}</span>')

        paragraphs.append(
            f'<p begin="{fmt_time(start)}" end="{fmt_time(end)}">{"".join(spans)}</p>'
        )

    return (
        '<?xml version="1.0" encoding="utf-8"?>'
        '<tt xmlns="http://www.w3.org/ns/ttml" xmlns:ttm="http://www.w3.org/ns/ttml#metadata">'
        "<body><div>"
        + "".join(paragraphs)
        + "</div></body></tt>"
    )


def request_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=4) as response:
        return json.load(response)


def lookup_lyricsplus(track):
    params = {"title": track["title"], "artist": track.get("artist", "")}
    if track.get("album"):
        params["album"] = track["album"]
    if track.get("duration"):
        params["duration"] = int(track["duration"])
    try:
        data = request_json("https://lyricsplus.binimum.org/v2/lyrics/get?" + urllib.parse.urlencode(params))
        if isinstance(data, dict) and data.get("lyrics"):
            return data
    except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, ValueError):
        pass
    return None


def map_words_to_syllabus(tokens, syllabus, line_start, line_end):
    """Map romanized word tokens onto real syllabus timestamps via piecewise-linear interpolation."""
    syls = [
        (
            float(s["time"]) / 1000.0,
            float(s["time"] + max(50, s.get("duration") or 0)) / 1000.0,
        )
        for s in syllabus
        if isinstance(s.get("time"), (int, float))
    ]
    if not syls:
        return None
    n_syl = len(syls)
    # Build monotonic time knots at syllabus boundaries 0..n_syl.
    knots = [syls[0][0]]
    for i, (s0, s1) in enumerate(syls):
        t = s1 if i == n_syl - 1 else max(s1, syls[i + 1][0])
        knots.append(max(knots[-1], t))

    def interp(frac):
        pos = max(0.0, min(1.0, frac)) * n_syl
        idx = min(n_syl - 1, int(pos))
        rem = pos - idx
        return knots[idx] + (knots[idx + 1] - knots[idx]) * rem

    total_chars = sum(max(1, len(t.strip())) for t in tokens) or 1
    acc = 0
    spans = []
    for tok in tokens:
        w = max(1, len(tok.strip()))
        t0 = interp(acc / total_chars)
        acc += w
        t1 = max(t0 + 0.02, interp(acc / total_chars))
        spans.append((tok, t0, t1))
    return spans


def build_ttml_from_lyricsplus(data, duration):
    items = data.get("lyrics") or []
    paragraphs = []
    total = len(items)
    for idx, item in enumerate(items):
        raw_text = (item.get("text") or "").strip()
        t_ms = item.get("time")
        if not raw_text or not isinstance(t_ms, (int, float)):
            continue
        start = float(t_ms) / 1000.0
        d_ms = item.get("duration")
        if isinstance(d_ms, (int, float)) and d_ms > 0:
            end = start + float(d_ms) / 1000.0
        elif idx + 1 < total and isinstance(items[idx + 1].get("time"), (int, float)):
            end = max(start + 0.2, float(items[idx + 1]["time"]) / 1000.0)
        elif duration and duration > start:
            end = min(float(duration), start + 5.0)
        else:
            end = start + 5.0

        lead, bg = split_line_parts(raw_text)
        if not lead:
            continue

        syllabus = item.get("syllabus") or []
        spans = []
        if syllabus and not bg:
            # Pure non-romanized text (e.g. English): use exact syllabus chunks directly.
            for s in syllabus:
                st = s.get("text") or ""
                stm = s.get("time")
                sdm = s.get("duration") or 0
                if not st or not isinstance(stm, (int, float)):
                    continue
                s0 = float(stm) / 1000.0
                s1 = max(s0 + 0.05, float(stm + sdm) / 1000.0)
                spans.append(f'<span begin="{fmt_time(s0)}" end="{fmt_time(s1)}">{escape(st)}</span>')
        else:
            tokens = re.findall(r"\S+\s*", lead) or [lead]
            mapped = map_words_to_syllabus(tokens, syllabus, start, end) if syllabus else None
            if mapped:
                for tok, t0, t1 in mapped:
                    spans.append(f'<span begin="{fmt_time(t0)}" end="{fmt_time(t1)}">{escape(tok)}</span>')
            else:
                weights = [max(1, len(tok.strip())) for tok in tokens]
                total_w = sum(weights)
                cur = start
                for tok, w in zip(tokens, weights):
                    w_end = cur + (end - start) * (w / total_w)
                    spans.append(f'<span begin="{fmt_time(cur)}" end="{fmt_time(w_end)}">{escape(tok)}</span>')
                    cur = w_end

        if bg:
            spans.append(f'<span ttm:role="x-bg">{escape(bg)}</span>')

        is_bg_line = (item.get("element") or {}).get("isBackground") is True
        bg_attr = ' ttm:role="x-bg"' if is_bg_line else ""
        paragraphs.append(f'<p begin="{fmt_time(start)}" end="{fmt_time(end)}"{bg_attr}>{"".join(spans)}</p>')

    if not paragraphs:
        return None
    return (
        '<?xml version="1.0" encoding="utf-8"?>'
        '<tt xmlns="http://www.w3.org/ns/ttml" xmlns:ttm="http://www.w3.org/ns/ttml#metadata">'
        "<body><div>"
        + "".join(paragraphs)
        + "</div></body></tt>"
    )


def lookup(track):
    params = {"track_name": track["title"], "artist_name": track.get("artist", "")}
    if track.get("album"):
        params["album_name"] = track["album"]
    if track.get("duration"):
        params["duration"] = int(track["duration"])
    try:
        found = request_json("https://lrclib.net/api/get?" + urllib.parse.urlencode(params))
        if found.get("syncedLyrics") or found.get("plainLyrics"):
            return found
    except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, ValueError):
        pass

    query = {"track_name": track["title"], "artist_name": track.get("artist", "")}
    try:
        results = request_json("https://lrclib.net/api/search?" + urllib.parse.urlencode(query))
    except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, ValueError):
        return None
    usable = [item for item in results if item.get("syncedLyrics") or item.get("plainLyrics")]
    if not usable:
        return None
    dur = float(track.get("duration") or 0)
    usable.sort(
        key=lambda item: (
            0 if item.get("syncedLyrics") else 1,
            abs(float(item.get("duration") or dur) - dur) if dur else 0,
        )
    )
    return usable[0]


def main():
    try:
        track = json.load(sys.stdin)
    except ValueError:
        sys.exit(0)
    if not track.get("title"):
        sys.exit(0)

    global HINT
    meta = " ".join(str(track.get(key, "")) for key in ("title", "artist", "album"))
    if KANA.search(meta):
        HINT = "ja"
    elif HANGUL.search(meta):
        HINT = "ko"
    elif HAN.search(meta):
        HINT = "zh"

    duration = track.get("duration")

    lp = lookup_lyricsplus(track)
    if lp:
        lp_corpus = "\n".join(str(item.get("text") or "") for item in lp.get("lyrics") or [])
        if KANA.search(lp_corpus):
            HINT = "ja"
        elif HANGUL.search(lp_corpus):
            HINT = "ko"
        elif HAN.search(lp_corpus):
            HINT = "zh"
        ttml = build_ttml_from_lyricsplus(lp, duration)
        if ttml:
            json.dump({"format": "ttml", "lyrics": ttml}, sys.stdout)
            return

    found = lookup(track)
    if not found:
        sys.exit(0)

    corpus = found.get("syncedLyrics") or found.get("plainLyrics") or ""
    if KANA.search(corpus):
        HINT = "ja"
    elif HANGUL.search(corpus):
        HINT = "ko"
    elif HAN.search(corpus):
        HINT = "zh"

    duration = duration or found.get("duration")

    if found.get("syncedLyrics"):
        entries = parse_synced(found["syncedLyrics"], duration)
        if entries:
            json.dump({"format": "ttml", "lyrics": build_ttml(entries, duration)}, sys.stdout)
            return

    if found.get("plainLyrics"):
        lines = []
        for line in found["plainLyrics"].splitlines():
            lead, bg = split_line_parts(line)
            lines.append(f"{bg} ({lead})" if bg else lead)
        json.dump({"format": "plain", "lyrics": "\n".join(lines)}, sys.stdout)


if __name__ == "__main__":
    main()
