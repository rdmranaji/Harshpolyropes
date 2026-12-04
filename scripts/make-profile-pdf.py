"""Regenerate public/downloads/harsh-poly-ropes-company-profile.pdf from lib/data.js.
Usage: python3 scripts/make-profile-pdf.py   (needs node + playwright with Chrome/Chromium)"""
import subprocess, pathlib, asyncio, os
from playwright.async_api import async_playwright
root = pathlib.Path(__file__).resolve().parent.parent
html = subprocess.run(["node", str(root / "scripts/profile-html.mjs")], capture_output=True, text=True, check=True).stdout
tmp = root / ".profile.html"; tmp.write_text(html)
out = root / "public/downloads/harsh-poly-ropes-company-profile.pdf"
async def main():
    async with async_playwright() as p:
        exe = "/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None
        b = await p.chromium.launch(executable_path=exe, args=["--no-sandbox"])
        pg = await b.new_page()
        await pg.goto(tmp.as_uri(), wait_until="load"); await pg.wait_for_timeout(1200)
        await pg.pdf(path=str(out), format="A4", print_background=True, prefer_css_page_size=True)
        await b.close()
asyncio.run(main()); tmp.unlink()
print("wrote", out, out.stat().st_size, "bytes")
