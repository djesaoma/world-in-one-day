from pathlib import Path
from playwright.sync_api import sync_playwright

base_dir = Path(__file__).resolve().parent
html_path = base_dir / "poster.html"
screenshot_path = base_dir / "entry.png"

with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    page = browser.new_page(
        viewport={"width": 1024, "height": 1024},
        device_scale_factor=1,
    )
    page.emulate_media(media="screen")
    page.goto(html_path.as_uri(), wait_until="load")
    page.wait_for_timeout(500)
    page.screenshot(path=str(screenshot_path), full_page=False, type="png")
    browser.close()

print(screenshot_path)
