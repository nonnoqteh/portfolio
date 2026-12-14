<div align="center">

# ✨ ن.نُقطه — Portfolio ✨

**همه چیز از یه نقطه شروع میشه…**  
*A zero-build, single-file bilingual personal portfolio packed with interactive UI demos, vector line-art, and 7 playable mini-games.*

[![Live on GitHub Pages](https://img.shields.io/badge/🌐_GitHub_Pages-Live-2ea44f?style=for-the-badge)](https://nonnoqteh.github.io/portfolio/)
[![Cloudflare Workers](https://img.shields.io/badge/⚡_Cloudflare_Workers-Deploy-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://portfolio.nonnoqteh.workers.dev/)
[![Bilingual](https://img.shields.io/badge/🌍_Language-EN_%7C_FA_(RTL)-6366f1?style=for-the-badge)](#)
[![Zero Build](https://img.shields.io/badge/📦_Build-Zero_Dependencies-111827?style=for-the-badge)](#)
[![Mini Games](https://img.shields.io/badge/🎮_Mini--Games-7_Playable-ec4899?style=for-the-badge)](#-7-playable-mini-games)

</div>

---

## 🌟 Highlights | ویژگی‌های شاخص

- 🌐 **Bilingual (English & Persian / RTL)** — Instant switching with `localStorage` persistence and embedded base64 fonts (*Noto Nastaliq Urdu*, *Vazirmatn*, *Montserrat*, *Noto Emoji*) so it works even offline.
- 🌓 **Day & Night Themes** — Custom animated sun/moon rocker switch following system preference on first visit.
- 🧭 **Expanding Bottom Dock** — Responsive, accessible `<expanding-dock>` Web Component that tracks the active section while scrolling and hides during gameplay.
- 🔍 **Smart Local Search** — `<rounded-search>` Web Component with live bilingual suggestions, fuzzy typo tolerance (1-edit & transpositions), and keyboard navigation (`↑` `↓` `Enter` `Esc`).
- 🏔️ **Interactive Vector Scenery** — Hand-crafted SVG mountains, clouds, and snow with pointer/scroll parallax (`prefers-reduced-motion` aware).
- 🎨 **Design Showcase** — Three live interactive UI demos: **Label-Dock**, **signin-signup-web**, and **rounded-search**.
- 🏆 **Top-10 League System** — Global leaderboard via Cloudflare Workers KV (`/api/league`), with automatic seamless fallback to `localStorage` on static hosts like GitHub Pages.

---

## 🎮 7 Playable Mini-Games

All 7 games run directly in the browser with synthesized **Web Audio SFX**, keyboard/mouse/touch controls, and personal best tracking:

| Game | Persian | Description | Controls |
| :--- | :--- | :--- | :--- |
| 🎯 **Sky Hunt** | شکار آسمان | Hunt flying line-art & golden birds over the mountain sky | Click / Tap |
| 🪱 **Earthworm** | کرم خاکی | Classic underground snake eating apples | `WASD` / Arrows / Swipe / D-Pad |
| 🌊 **River Dash** | موج‌سواری رودخانه | Jump over rocks & collect stars on the river | `Space` / `↑` / Tap |
| 🚀 **Space Dodge** | نبرد فضایی | Dodge & blast rotating vector asteroids in orbit | `WASD` / Arrows / Mouse / D-Pad + `Space` |
| ⚡ **Circuit Rush** | مدار الکترونیکی | Rotate PCB traces to light the target LED before time runs out | Click / Tap tiles |
| 🧱 **Retro Breakout** | آجرشکن نوستالژیک | Classic paddle & bouncing ball brick-breaker | `←` `→` / `A` `D` / Mouse / Touch |
| 💡 **Simon Signal** | حافظه LED | Repeat the glowing 4-LED synth sequence | `1`–`4` / Click / Tap |

---

## 📁 Project Structure

```text
portfolio/
├── .github/
│   └── workflows/
│       └── pages.yml        # 🚀 GitHub Pages auto-deploy workflow
├── public/
│   ├── index.html           # 🧩 Complete single-file site (HTML + CSS + JS + SVG + Fonts)
│   ├── og-image.jpg         # 🖼️ Open Graph social preview image
│   └── img/
│       └── icon-128.png     # 📱 App / favicon icon
├── src/
│   └── worker.js            # ⚡ Cloudflare Worker (/api/league + static asset serving)
├── wrangler.jsonc           # 🛠️ Cloudflare Workers & optional KV configuration
└── CHANGELOG.md             # 📝 Version history
```

---

## 🚀 Run & Deploy

### 🖥️ Local Preview
```bash
cd public
python -m http.server 5580 --bind 127.0.0.1
```
Then open `http://127.0.0.1:5580` in your browser.

### 🌍 GitHub Pages
Push to `main` — the [GitHub Pages workflow](.github/workflows/pages.yml) automatically publishes `./public` to:
> **https://nonnoqteh.github.io/portfolio/**

*(On GitHub Pages, the leaderboard automatically runs in **Local** mode using `localStorage`.)*

### ⚡ Cloudflare Workers (with Global KV Leaderboard)
```bash
npx --yes wrangler@4 deploy -c wrangler.jsonc
```
To enable the shared **Global** Top-10 leaderboard across all visitors, create a KV namespace (`npx wrangler kv namespace create LEAGUE`) and uncomment `kv_namespaces` in `wrangler.jsonc`.

---

## 📬 Contact

- 👤 **Name:** Nawid Dadwar (`ن.نُقطه`)
- 📧 **Email:** [non.noqteh@gmail.com](mailto:non.noqteh@gmail.com)
- 💬 **Telegram:** [@nonnoqteh](https://t.me/nonnoqteh)

---

<div align="center">

*تمام وجودم تقدیم به پدرم و مادرم.* 💛

</div>
