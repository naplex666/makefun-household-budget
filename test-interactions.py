import asyncio
from playwright.async_api import async_playwright

BASE = "http://127.0.0.1:18099"
CHROME = "/home/hatch/.cache/ms-playwright/chromium-1187/chrome-linux/chrome"


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        page = await browser.new_page(viewport={"width": 1280, "height": 800})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)

        # 1. Transactions: search filter
        await page.goto(BASE + "/#/transactions", wait_until="networkidle")
        await page.wait_for_function("window.__shotReady === true", timeout=15000)
        await page.fill("#tx-search", "costco")
        await page.wait_for_timeout(300)
        print("search costco ->", await page.text_content("#tx-count"))

        # 2. Add a transaction
        await page.fill("#tx-search", "")
        await page.fill("#tx-desc", "Test Bakery")
        await page.select_option("#tx-cat", "dining")
        await page.fill("#tx-amount", "12.50")
        await page.click("#tx-submit")
        await page.wait_for_timeout(400)
        print("after add msg ->", await page.text_content("#tx-msg"))
        print("after add count ->", await page.text_content("#tx-count"))

        # 3. Edit it back out: click Edit on the new row, change amount, save
        await page.fill("#tx-search", "bakery")
        await page.wait_for_timeout(200)
        await page.click("[data-edit]")
        await page.fill("#tx-amount", "15.00")
        await page.click("#tx-submit")
        await page.wait_for_timeout(400)
        print("after edit msg ->", await page.text_content("#tx-msg"))

        # 4. Delete it
        await page.fill("#tx-search", "bakery")
        await page.wait_for_timeout(200)
        await page.click("[data-del]")
        await page.wait_for_timeout(400)
        print("after delete count ->", await page.text_content("#tx-count"))

        # 5. Goals: quick-add $25 to emergency fund
        await page.goto(BASE + "/#/goals", wait_until="networkidle")
        await page.wait_for_function("window.__shotReady === true", timeout=15000)
        before = await page.text_content(".goal-card .goal-amount")
        await page.click('[data-goal="emergency"][data-add="25"]')
        await page.wait_for_timeout(400)
        after = await page.text_content(".goal-card .goal-amount")
        print("goal before ->", before.strip(), "| after +25 ->", after.strip())

        # 6. Bills: mark streaming paid
        await page.goto(BASE + "/#/bills", wait_until="networkidle")
        await page.wait_for_function("window.__shotReady === true", timeout=15000)
        await page.click('[data-pay="streaming"]')
        await page.wait_for_timeout(400)
        print("bills lede ->", (await page.text_content(".lede")).strip()[:120])

        # 7. Budgets page renders with warnings
        await page.goto(BASE + "/#/budgets", wait_until="networkidle")
        await page.wait_for_function("window.__shotReady === true", timeout=15000)
        txt = await page.text_content("#app")
        print("budgets has Over ->", "Over by" in txt, "| Near ->", "nearly there" in txt)

        print("page errors:", errors if errors else "none")
        await browser.close()


asyncio.run(main())
