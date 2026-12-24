"""Regenerate the CV PDFs in public/cv from the /cv pages.

Usage: npm run build && npx astro preview --port 4329 & python3 scripts/build_cv.py
Requires: pip install playwright && playwright install chromium
"""
import sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4329'
TARGETS = [('/cv/', 'public/cv/Deymer-Villa-CV-EN.pdf'), ('/es/cv/', 'public/cv/Deymer-Villa-CV-ES.pdf')]

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    for path, out in TARGETS:
        page.goto(BASE + path, wait_until='networkidle')
        page.emulate_media(media='print')
        page.pdf(path=out, format='A4', print_background=True, prefer_css_page_size=True)
        page.emulate_media(media='screen')
        print('wrote', out)
    browser.close()
