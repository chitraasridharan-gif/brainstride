# BrainStride

**Your brain fitness coach.** Short, friendly brain games for every day, plus a Calm corner, in English and தமிழ் (Tamil).

**▶ Play now:** https://chitraasridharan-gif.github.io/brainstride/
**Follow:** [@brainstride_official](https://www.instagram.com/brainstride_official/) on Instagram

<p>
  <img src="docs/home.png" width="200" alt="Home screen: today's top picks and favourites">
  <img src="docs/game.png" width="200" alt="Shape Scale game: how many circles balance this?">
  <img src="docs/progress.png" width="200" alt="Progress: accuracy trend per game with level tags">
  <img src="docs/home-tamil.png" width="200" alt="Home screen in Tamil">
</p>

## What it is

- **A growing set of short games** in five areas: Memory, Focus, Problem solving, Visual & speed, and Words & numbers.
- **A gentle coach.** It picks today's games, eases new players in over the first week, and suggests when to move up or step back a level.
- **A Calm corner** with box breathing, gentle breathing, grounding, a body scan, calm colouring and a gratitude moment. Nothing there is scored.
- **For the whole family.** Play styles (Relaxed, Balanced, Challenge), large text, read aloud, light and dark modes, and US or India content packs.
- **Works without signal.** After the first visit it opens straight from the phone, even on a plane or with no data.
- **Free and not for profit.** No ads, no sign-up, nothing to buy.

## Why I built it

I built BrainStride for my own family first: something calm and encouraging that people of every age could enjoy for a few minutes a day. I then opened it up as a way of giving back to my community with the technology skills I've built over many years.

## Product principles

| Principle | What it means in practice |
|---|---|
| **$0 to run, $0 to use** | One static page on GitHub Pages. No server, no database, no paid APIs, no AI calls at runtime. |
| **Private by design** | Names and progress stay in the browser on the player's device. No accounts. One anonymous visit counter (GoatCounter: no cookies, no personal data), which honours Do Not Track and can be turned off in Settings. |
| **Works where people are** | About 140 KB compressed on first visit, with a size budget enforced by the checks. Tamil text and fonts load only when needed. After one visit, it works offline. Built for low-bandwidth phones in India as much as for laptops in the US. |
| **Accessible** | Meets WCAG 2.2 AA (checked automatically). Big tap targets, large-text mode, read aloud, and no flashing effects. |
| **Respectful** | No age labels and no health claims. Gentle encouragement, never pressure. Stars reward accuracy, not speed. |
| **Truly bilingual** | Full Tamil interface and Tamil content, such as Tamil sayings, not just translated labels. |

## How it's built

- **Front end:** React 18 and Tailwind CSS, precompiled into one HTML file, plus a few cached files (fonts, Tamil text). Graphics are inline SVG and sounds use the Web Audio API, so there are no image or audio downloads.
- **Game engine:** pure, seeded generators for every game at every level, kept separate from the UI so they can be unit-tested. Content is picked "fresh first", so players rarely see repeats.
- **Coach:** a small rule-based engine (no AI): daily picks, a gentle first week, and level-up suggestions based on recent accuracy.
- **Offline:** a small service worker keeps a copy on the phone. The app opens from it at once and quietly fetches any new version for next time.
- **Hosting:** GitHub Pages, with a web app manifest so it can be added to a phone's home screen.

## Quality and release process

- **53 unit tests** cover game logic, scoring, coach rules and data migration.
- **41 automated browser checks** (Playwright) cover every game end to end, accessibility (axe-core, WCAG 2.2 AA), screen fit on six device sizes from iPhone SE to desktop, Tamil text fit, offline mode, the download size budget, and navigation.
- **Preview before live:** every change goes to a private preview first. Nothing ships until it has been reviewed on a real phone.
- **Feedback loop:** a one-minute feedback form, plus a tester log. For example, a tester noticed that one game's answers could be guessed from grammar alone, and it was redesigned within a day. When the app failed to load on a crowded airport network, it was made 40% lighter and offline-capable the same day, and a size check now guards against regressions.

## Made with AI, led by a human

BrainStride was designed and built by **Chitraa Sridharan**, a technology leader, with **Claude** (Anthropic) as an AI pair-programmer. I set the vision, the guardrails ($0, privacy, accessibility, no health claims), the product decisions and the review gates. Claude helped write and test the code.

## Note

BrainStride is for enjoyment and everyday practice. It is not a medical product and does not diagnose, treat or prevent any condition.

© 2026 Chitraa Sridharan. All rights reserved.
