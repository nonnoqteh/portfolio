# Changelog — portfolio

Format: version — date — what changed (file).

## 1.19.0 — 2026-12-03
- `src/worker.js`: added `breakout` (`top:breakout`) and `simon` (`top:simon`) leaderboard support to `/api/league`.
- `public/index.html`: added the 6th and 7th mini-games in `#play`:
  - **Retro Breakout (آجرشکن نوستالژیک)**: classic paddle & bouncing ball brick-breaker with 5×8 brick waves, 3 lives, keyboard/mouse/touch + mobile Left/Right arcade buttons, retro square-wave SFX, and **Breakout League**.
  - **Simon Signal (حافظه LED)**: 4-LED glowing sequence memory game with distinct synth tones, progressive length & speed scaling per round, tap & `1`–`4` key controls, and **Simon League**.
- Page version updated to 1.19.0.
- Packaging: `portfolio-v1.19.0.zip` → `portfolio-v1.19.0/`.

## 1.18.0 — 2026-12-03
- `src/worker.js`: added `circuit` (`top:circuit`) leaderboard support to `/api/league`.
- `public/index.html`: added the 5th mini-game **Circuit Rush (مدار الکترونیکی)** in `#play` (`.circuit-opt` centered below the 2×2 grid on desktop), with a dark/light PCB board (`.pcb`, `.pcb-cv`), guaranteed-solvable procedural circuit paths (`4×4` → `5×5` → `6×6`), 1-tap trace rotation, live BFS current propagation lighting up copper/emerald traces & the target LED, per-stage countdown timer, Web Audio SFX, and its own Top-10 **Circuit League**.
- Page version updated to 1.18.0.
- Packaging: `portfolio-v1.18.0.zip` → `portfolio-v1.18.0/`.

## 1.17.0 — 2026-12-03
- `src/worker.js`: added `space` (`top:space`) leaderboard support to `/api/league`.
- `public/index.html`: added the 4th mini-game **Space Dodge (نبرد فضایی)** in `#play` (`.pgrid` arranged as a 2×2 grid on desktop), with a camera ascent high above the sky (`html.orbiting`), vector Line-Art white & blue spaceship, rotating vector asteroids, laser firing + dodge scoring, mouse/touch/keyboard + nostalgic D-pad & Fire controls on mobile, Web Audio SFX, and its own Top-10 **Space League**.
- Page version updated to 1.17.0.
- Packaging: `portfolio-v1.17.0.zip` → `portfolio-v1.17.0/`.

## 1.16.0 — 2026-12-03
- `src/worker.js`: added `river` (`top:river`) leaderboard support to `/api/league`.
- `public/index.html`: added the **River Dash (موج‌سواری رودخانه)** mini-game as a 3rd card in `#play` (`.pgrid` updated to 3 columns on desktop), with a smooth camera zoom onto the mountain/river background (`html.riding`), animated river waves, boat/skiff jumping over rocks (`Tap` / `Space` / `↑` and fast-drop `↓`), collectible golden stars (`+3`), progressive speed scaling, Web Audio SFX, and its own Top-10 **River League**.
- Page version updated to 1.16.0.
- Packaging: `portfolio-v1.16.0.zip` → `portfolio-v1.16.0/`.

## 1.15.0 — 2026-12-03
- `public/index.html`: replaced the top-nav `.play-btn` and `.pk-wrap` modal with a dedicated `#play` section between `#about` and `#contact` (`.play`, `.pgrid`, `.pcard`) plus an `<a href="#play">` nav link highlighted by the active-section observer.
- `public/index.html`: restyled the **Earthworm** mini-game arena (`.earth`, `.earth-bg`, `.worm-cv`, grid) in black/white/gray monochrome, with a pinkish earthworm (`#f7a1b5` / `#eb7f98` / `#da6883`) and a red apple (`#e53935`).
- `public/index.html`: upgraded mobile `.dpad` into a nostalgic tactile 3x3 cross D-pad with center pivot and retro directional arrows.
- Page version updated to 1.15.0.
- Packaging: `portfolio-v1.15.0.zip` → `portfolio-v1.15.0/`.

## 1.14.0 — 2026-12-03
- `src/worker.js`: updated `/api/league` to support per-game leaderboards via `?game=hunt` (`top`) and `?game=worm` (`top:worm`).
- `public/index.html`: added a **Choose a Mini-Game** modal (`.pk-wrap`) from the nav Play button, smooth camera transitions (panning **up into the sky** for Sky Hunt and **diving underground** into `.earth` for Earthworm), and the new **Earthworm (کرم خاکی)** canvas mini-game with apple eating, progressive speed, self-collision Game Over, keyboard/swipe/D-pad controls, Web Audio SFX, and its own Top-10 League.
- Page version updated to 1.14.0.
- Packaging: `portfolio-v1.14.0.zip` → `portfolio-v1.14.0/`.

## 1.13.0 — 2026-12-03
- `src/worker.js`, `wrangler.jsonc`: added a lightweight Cloudflare Worker (`GET /api/league`, `POST /api/league`) with optional `LEAGUE` KV namespace binding for a shared global Top-10 leaderboard, while still serving `./public` assets cleanly.
- `public/index.html`: added the **Hunters League (لیگ شکارچی‌ها)** modal (`.lg-wrap`) with ranked Top-10 badges (`#1`–`#3` gold/silver/bronze), player highlight, HUD trophy button, and Game Over name-submission form (`.go-form`) that syncs with `/api/league` when `LEAGUE` KV is bound or seamlessly falls back to `localStorage`.
- Page version updated to 1.13.0.
- Packaging: `portfolio-v1.13.0.zip` → `portfolio-v1.13.0/`.

## 1.12.0 — 2026-12-03
- `public/index.html`: added the interactive **Sky Hunt** bird-hunting mini-game played directly over the existing mountain/sky/snow background, triggered from the top nav capsule (`Play` / `بازی`). Includes animated SVG line-art birds (standard `+1` and rare swift golden `+3`), desktop crosshair reticle, hit spark particles, synthesized Web Audio SFX with mute toggle, progressive speed & spawn scaling, 3-miss Game Over modal with `localStorage` best score, and full EN/FA + dark/light support.
- `public/index.html`: updated About text to Nawid's custom bio and made the Contact section right-aligned (RTL) when switched to Persian.
- Page version updated to 1.12.0.
- Packaging: `portfolio-v1.12.0.zip` → `portfolio-v1.12.0/`.

## 1.11.0 — 2026-12-03
- `public/index.html`: fixed footer `.fname` CSS typo (`aa.fname` → `.fname`).
- `public/index.html`: added `unicode-range` to embedded `Noto Nastaliq Urdu` and `Vazirmatn` `@font-face` rules and lazy-loaded full Google Fonts when switching to/loading `fa` so new Persian characters (e.g. `گ`) render cleanly.
- `public/index.html`: added desktop-only (`pointer: fine`), `prefers-reduced-motion`-safe layered parallax for sky, mountains (3 depth groups), and snow; interactive cursor/hover glow on the `ن` dot; and a minimal `.scroll-cue` at the bottom of Hero.
- `public/index.html`: added a new bilingual `#about` section (`.acard` glass card + `.chips` craft/stack pills) with an inline SVG nav link and updated `.scroll-cue` target.
- `public/index.html`: redesigned Contact rows into glassmorphic `.crow` cards with bilingual labels (`Name`, `Phone`, `Mail`, `Telegram`) and one-click `.cp` copy buttons with `Copied!` / `کپی شد!` feedback.
- `public/index.html`: balanced light/dark contrast (`--mute`, light `--sun`), responsive section/footer spacing, top scroll progress hairline (`nav::after`), scrolled nav capsule contrast, and active nav link styling.
- Page version updated to 1.11.0.
- Packaging: `portfolio-v1.11.0.zip` → `portfolio-v1.11.0/`.

## 1.10.0 — 2026-12-01
- `public/index.html`: top-right menu redesigned to be prettier and more compact — Contact, language and theme buttons now sit together in one glass capsule (rounded border, soft blur and shadow) with small gaps instead of wide spacing; each item has a rounded hover/active highlight instead of the underline; the bar's top/bottom padding is smaller (20px → 14px); all items share one height (32px, 30px on mobile).
- Page version updated to 1.10.0.
- Packaging: `portfolio-v1.10.0.zip` → `portfolio-v1.10.0/`.

## 1.9.0 — 2026-12-01
- `public/index.html`: removed every weather mode except snow — sunny, cloudy, rain, wind and fog (their SVG layers and patterns, CSS, animations/keyframes, and the random weather picker script with its `sessionStorage` key). The page is now always snowy: `<html data-weather="snow">`.
- Page version updated to 1.9.0.
- Packaging: `portfolio-v1.9.0.zip` → `portfolio-v1.9.0/`.

## 1.8.0 — 2026-12-01
- `public/index.html`: removed the Deadlock Wiki project — the whole Projects section (card + heading), the "Projects" menu link, its CSS (`.projects`, `.stage`, `.proj*`), the Deadlock `WebSite` entry in JSON-LD, and the `navProjects` / `projectsTitle` text keys (EN + FA).
- `public/index.html`: Contact section — added a Telegram row (`@nonnoqteh`, links to https://t.me/nonnoqteh) after Mail, same icon-in-circle style as the other rows.
- `public/img/deadlock-mark.png`, `public/img/deadlock-mark-light.png`: deleted (no longer used).
- Page version updated to 1.8.0.
- Packaging: `portfolio-v1.8.0.zip` → `portfolio-v1.8.0/`.

## 1.7.0 — 2026-11-30
- `public/index.html`: removed the whole background-music feature — the `<audio>` element, the music button/panel (HTML), all `.sound-*` CSS, the music script block, the music text keys in the EN/FA dictionaries, and `.sound-controls` from the language-switch fade list. Page version updated to 1.7.0.
- `public/audio/`: deleted (`track1.mp3` … `track4.mp3`) — about 2.9 MB less to upload.
- `.gitattributes`: removed the `*.mp3` / `*.wav` binary rules (no audio files left).
- Packaging: `portfolio-v1.7.0.zip` → `portfolio-v1.7.0/`.

## 1.6.0 — 2026-11-20
- `public/img/deadlock-mark-light.png` (new): light-mode version of the Deadlock logo — same orange mark, with the cream center turned dark so it stays visible on white.
- `public/index.html`: in day (light) mode the Deadlock project tile is now white with the light logo; night mode keeps the dark tile and the original logo.
- `public/index.html`: day/night theme follows the visitor's system setting on every visit, including live changes while the page is open. A manual toggle now lasts only for the current browser tab session (before, it was saved permanently and could override the system); the old saved choice is cleared on load.
- Packaging: `portfolio-v1.6.0.zip` → `portfolio-v1.6.0/`.

## 1.5.2 — 2026-11-20
- `public/index.html`: bug fix — the "tap to start" listeners were removed right after the first event (pointerdown), which browsers don't accept as user activation on touch, so the music could stay silent until the icon was pressed. Listeners are now removed only after the music has actually started with sound.
- Packaging: `portfolio-v1.5.2.zip` → `portfolio-v1.5.2/`.

## 1.5.1 — 2026-11-20
- `public/audio/`: tracks renamed to `track1.mp3` … `track4.mp3` and reordered: track1 = Santur — Shur (was track-3-santur), track2 = Rain (was track-1-rain), track3 = Forest & Birds (was track-2-forest), track4 = Ney & Sea (unchanged order).
- `public/index.html`: playlist updated to the new file names/order; every visit now starts from track1 (Santur) — the saved track index is cleared on load.
- Packaging: `portfolio-v1.5.1.zip` → `portfolio-v1.5.1/`.

## 1.5.0 — 2026-11-20
- `public/index.html`: autoplay on entry made more reliable. Browsers block audible autoplay until the visitor interacts, so: (1) when blocked, a small hint ("Tap anywhere to play music" / «برای پخش موسیقی بزنید») appears next to the icon with a pulsing ring, and disappears when music starts; (2) the first click, tap or key press anywhere on the page now starts the music with sound; (3) removed `scroll`/`wheel`/`touchstart` as triggers — browsers don't count them as user interaction and they could pause the music.
- Packaging: `portfolio-v1.5.0.zip` → `portfolio-v1.5.0/`.

## 1.4.1 — 2026-11-20
- Added versioning: this CHANGELOG.md, `<meta name="version">` and a version comment in `public/index.html`. No behavior change.
- Packaging: the zip and its top-level folder names now include the version (`portfolio-v1.4.1.zip` → `portfolio-v1.4.1/`).

## 1.4.0 — 2026-11-20
- `public/index.html`: music now repeats — the current track loops (`audio.loop=true`); removed the auto-advance to the next track and the next-track preload. Prev/next buttons still switch tracks.

## 1.3.0 — 2026-11-20
- `public/index.html`: volume always starts at 30 and music autoplays on every visit; saved volume/mute values are cleared on load.

## 1.2.0 — 2026-11-20
- `public/index.html`: music player collapsed to a single round icon (mobile + desktop); click opens the full controls (play/pause, prev/next, volume). Closes on X, outside click, Escape, or after 7s idle. Pulsing ring while playing.

## 1.1.0 — 2026-11-20
- `public/audio/`: converted the 4 WAV files to MP3 (128 kbps, ~720 KB each instead of ~7.9 MB) and renamed to match the code: `track-1-rain.mp3`, `track-2-forest.mp3`, `track-3-santur.mp3`, `track-4-ney.mp3`; WAVs removed.
- `public/index.html`: fixed the broken audio paths; `<audio>` now `preload="auto" autoplay playsinline`; added `click`, `pointerup`, `touchend` as events that unmute the autoplay; next-track preload (removed again in 1.4.0).
- `.gitattributes`: added `*.mp3` and `*.wav` as binary.

## 1.0.0 — as uploaded (portfolio.rar)
- Original project. Audio paths pointed to .mp3 files that did not exist (files were track-N.wav), so no music played.
