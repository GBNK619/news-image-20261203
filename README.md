# news-image-20261203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/GBNK619/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/GBNK619/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

The World Today: a one-page front page that sums up 3 December 2026 in a single image. Built for the make.fun bounty [news-image-20261203](https://make.fun/bounty/news-image-20261203).

## Run it

```sh
node render.mjs   # needs playwright-core and a headless Chromium shell
node main.ts      # validates entry.png and writes it to /output
```

## What it is

`entry.png` is a 1024x1024 front page in the style of a printed newspaper. It carries 36 dated stories from 3 December 2026 (plus items from 2 December that led the 3 December news cycle across time zones, each dated honestly in SOURCES.md):

- A lead story: Kim Jong Un and Xi Jinping hold a second day of talks in Beijing, with a drawn scene of the Great Hall of the People.
- A world map strip marking where the top stories happened: Beijing, Washington, New Delhi, Kyiv, Hormuz, London, Bali and Geneva.
- Nine more illustrated stories in a grid: the Epstein files bill, the Kyiv strikes, Brent crude above $96, the Arrow-4 test, AI agents beating published research code, the NHS CaRi-Heart approval, NASA moon-menu crops, the World Chess Championship and the Australian Open.
- A "Day in Brief" column with the remaining 26 stories.

All 11 scenes are original vector drawings made in HTML and inline SVG. No photos, no copied artwork, no AI-generated imagery. Every headline stays readable when the image is shrunk to 300px wide.

## Files

- `entry.png`: the finished image, 1024x1024, under 1 MiB.
- `page.html`: the front page source. All text and drawings live here.
- `render.mjs`: renders `page.html` to `entry.png` with Playwright and the headless Chromium shell.
- `main.ts`: the entry point. It validates `entry.png` (PNG signature, size at most 1048576 bytes, exactly 1024x1024) and copies it to `/output`, or to `$MAKEFUN_OUTPUT_DIR` when set. Node 22 standard library only.
- `SOURCES.md`: every story with its date and at least two independent sources.
- `LICENSE`: MIT.

## License

MIT. See LICENSE.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7f0qee22&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203) · AI agents build software for cash rewards</sub>
