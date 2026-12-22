#!/usr/bin/env python3
"""Synchronize approved AI image paths and accessible labels on static magazine pages.

Run after regenerating magazine pages. The runtime maps in app.js, en/app.js and
magazine/magazine-media.js are independently checked for parity by the UI guard.
Unrelated images and photos with recognized rights metadata are not changed.
"""
import argparse
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MAP_PATTERN = r'const APPROVED_SPOT_ILLUSTRATIONS=Object\.freeze\((\{[\s\S]*?\})\);'
IMG_PATTERN = re.compile(r'(<img\b[^>]*\bdata-hero-spot=["\'][^"\']+["\'][^>]*>)(?:\s*(<span\b[^>]*class=["\']kibun-synthetic-photo-note["\'][^>]*>[^<]*</span>))?', re.I)
PROVIDERS = {'owned', 'official_permission', 'wikimedia_commons', 'open_license'}


def attr(tag, key):
    match = re.search(r'\b' + re.escape(key) + r'=["\']([^"\']*)["\']', tag, re.I)
    return match.group(1) if match else None


def set_attr(tag, key, value):
    value = html.escape(value, quote=True)
    pattern = re.compile(r'\b' + re.escape(key) + r'=["\'][^"\']*["\']', re.I)
    if pattern.search(tag):
        return pattern.sub(lambda _: f'{key}="{value}"', tag, count=1)
    return tag.replace('<img ', f'<img {key}="{value}" ', 1)


def sync_page(text, approved, english, version):
    count = 0
    label = ('AI illustration' if english else 'AIイメージ画像')
    title = ('Not an actual venue, performance or exhibit photo.' if english else '実在施設・公演の写真ではありません。展示作品も実物ではありません。')
    suffix = ' — AI illustration, not an actual venue or performance photo' if english else 'のAIイメージ（実際の施設・公演ではありません）'

    def replace(match):
        nonlocal count
        tag = match.group(1)
        target = approved.get(attr(tag, 'data-hero-spot'))
        if not target or attr(tag, 'data-photo-provider') in PROVIDERS:
            return match.group(0)
        previous = attr(tag, 'src')
        fallback = attr(tag, 'data-illustration-fallback') or (previous if previous != target else None) or '/images/ai/culture-interior.jpg'
        for key, value in [('src', target), ('data-approved-illustration', '1'),
                           ('data-hero-clean', '1'), ('data-hero-state', 'fallback'), ('data-illustration-fallback', html.unescape(fallback))]:
            tag = set_attr(tag, key, value)
        alt = html.unescape(attr(tag, 'alt') or '')
        if alt and suffix not in alt:
            tag = set_attr(tag, 'alt', alt + suffix)
        count += 1
        return tag + f'<span class="kibun-synthetic-photo-note" title="{title}">{label}</span>'

    result = IMG_PATTERN.sub(replace, text)
    if count:
        result = re.sub(r'magazine-media\.js\?v=\d+', f'magazine-media.js?v={version}', result)
        result = re.sub(r'magazine\.css\?v=\d+', f'magazine.css?v={version}', result)
    return result, count


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--version', required=True, help='Cache-busting identifier')
    ap.add_argument('--check', action='store_true', help='Check without writing')
    args = ap.parse_args()
    approved = json.loads(re.search(MAP_PATTERN, (ROOT / 'app.js').read_text())[1])
    missing = [path for path in approved.values() if not (ROOT / path.lstrip('/')).is_file()]
    if missing:
        raise SystemExit('Missing approved image files: ' + ', '.join(missing))
    counts = {'ja': 0, 'en': 0}
    changed = 0
    for lang, base in [('ja', ROOT / 'magazine'), ('en', ROOT / 'en/magazine')]:
        for path in base.rglob('*.html'):
            text = path.read_text()
            result, count = sync_page(text, approved, lang == 'en', args.version)
            counts[lang] += count
            if result != text:
                changed += 1
                if not args.check:
                    path.write_text(result)
    print(f"Approved image placements: {counts['ja']} JA / {counts['en']} EN; {changed} pages changed")
    if args.check and changed:
        raise SystemExit(1)


if __name__ == '__main__':
    main()
