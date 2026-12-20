# River Flow Lite

[**Open Flow Lite in your browser →**](https://riverproductionhq.github.io/river-flow-lite/) · [Русский](README.ru.md) · [Download ZIP](https://github.com/RiverProductionHQ/river-flow-lite/archive/refs/heads/main.zip)

Turn a line of text into a short animated ad or a cartoon loop. Open `index.html` in desktop Chrome or Edge. It works offline after you unzip the project.

![Two clips made with Flow Lite, a citrus can and a waving space cat](demo.gif)

## Make your first clip

1. Choose **Citrus** or **Orbit**. Switching scenes resets the title, tagline and accent.
2. Type a short name and a line of copy. Pick a color, aspect ratio and length.
3. Scrub to a frame to save a PNG, or click **Save video**. Keep the tab visible until recording ends.

The renderer draws every frame in Canvas. Both scenes loop and support Cyrillic. There are no uploads, model weights, trackers or account requirements.

| Frame | Pixels |
|---|---|
| Vertical | 720 × 1280 |
| Square | 720 × 720 |
| Wide | 1280 × 720 |

**Export** is silent and takes 4, 6 or 8 seconds in real time. WebM is preferred. MP4 is a fallback in supporting browsers. Recording performance depends on your device. For H.264 MP4 or another layout use [River Video Tools](https://github.com/RiverProductionHQ/river-video-tools).

## Change a scene

Edit `scenes.js`. The renderer receives the canvas, scene key, copy, accent and the position in the loop from 0 to 1. Controls and recording live in `studio.js`.

## Run the browser test

```sh
python -m pip install playwright
python -m playwright install chromium
python test_flow.py
```

The test exercises both scenes, mobile and desktop widths, three ratios, language switching and actual video and PNG downloads. Only the test needs Python.

---

[Report an issue](https://github.com/RiverProductionHQ/river-flow-lite/issues) with your version and a small synthetic example. Keep credentials, private messages and client media out of reports.

[River Production](https://github.com/RiverProductionHQ) · [River Publisher](https://riverproduction.ru/produkty/river-publisher/) · [MIT license](LICENSE)
