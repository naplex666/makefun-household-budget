import asyncio
import sys
from playwright.async_api import async_playwright

BASE = "http://127.0.0.1:18099"
CHROME = "/home/hatch/.cache/ms-playwright/chromium-1187/chrome-linux/chrome"
OUT = "/home/hatch/workspace/makefun-household-budget/screenshots"

SHOTS = [
    ("1-dashboard.jpg", "#/", 1280, 1000, 0),
    ("2-transactions.jpg", "#/transactions", 1280, 800, 0),
    ("3-goals.jpg", "#/goals", 1280, 800, 0),
    ("4-phone.jpg", "#/", 390, 844, 0),
    ("5-budgets.jpg", "#/budgets", 1280, 1000, 0),
    ("6-bills.jpg", "#/bills", 1280, 1000, 0),
]


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        for name, route, w, h, scroll in SHOTS:
            page = await browser.new_page(viewport={"width": w, "height": h})
            await page.goto(BASE + "/" + route, wait_until="networkidle")
            await page.wait_for_function("window.__shotReady === true", timeout=15000)
            await page.wait_for_timeout(400)
            await page.screenshot(path=f"{OUT}/{name}", type="jpeg", quality=82)
            await page.close()
            print("shot", name)
        await browser.close()


asyncio.run(main())
