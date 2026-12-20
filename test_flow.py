"""Run with Python, Playwright and its Chromium browser, or set FLOW_BROWSER."""

import os
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright


def smoke(out):
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("FLOW_BROWSER"))
        page = browser.new_page(locale="en", reduced_motion="reduce")
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on(
            "request",
            lambda r: errors.append(r.url) if r.url.startswith("http") else None,
        )
        page.goto(Path(__file__).with_name("index.html").resolve().as_uri())
        for width, height in [(1440, 900), (390, 844)]:
            page.set_viewport_size({"width": width, "height": height})
            for scene in ["soda", "orbit"]:
                page.select_option("#scene", scene)
                for ratio in ["1:1", "16:9", "9:16"]:
                    page.select_option("#shape", ratio)
                    assert page.evaluate(
                        "document.documentElement.scrollWidth <= innerWidth"
                    )
                    box = page.locator("canvas").bounding_box()
                    a, b = map(int, ratio.split(":"))
                    assert abs(box["width"] / box["height"] - a / b) < 0.01, box
                page.screenshot(path=out / f"{scene}-{width}.png", full_page=True)
                with page.expect_download() as save:
                    page.click("#still")
                save.value.save_as(out / f"{scene}.png")
        page.click("#lang")
        assert "Сохранить видео" in page.inner_text("#export")
        page.fill("#title", "КОСМОС")
        page.select_option("#length", "4")
        for scene in ["orbit", "soda"]:
            page.select_option("#scene", scene)
            with page.expect_download(timeout=20000) as save:
                page.click("#export")
            path = out / save.value.suggested_filename
            save.value.save_as(path)
            assert path.stat().st_size > 10000
        assert not errors, errors
        browser.close()


if __name__ == "__main__":
    with TemporaryDirectory() as temp:
        smoke(Path(temp))
    print("Both scenes passed.")
