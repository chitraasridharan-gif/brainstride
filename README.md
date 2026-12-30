# BStride

**Your daily habit for an active mind.** Short, friendly brain games for every day, plus a Calm corner, in English and தமிழ் (Tamil).

**▶ Play now:** https://bstride.app
**Follow:** [@bstride_official](https://www.instagram.com/bstride_official/) on Instagram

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
- **Play in places without signal or data.** After one visit with a connection, it opens straight from the phone.
- **Free and not for profit.** No ads, no sign-up, nothing to buy.

## Why I built it

I built BStride for my own family first: something calm and encouraging that people of every age could enjoy for a few minutes a day. I then opened it up as a way of giving back to my community with the technology skills I've built over many years.

Accessibility is part of that promise. People with disabilities deserve the same daily moment of fun and focus, so BStride is designed with accessibility in mind: large text, read aloud, light and dark modes, no flashing effects, and a Relaxed style with no timers in most games. The games keep being reworked so that colour, speed or touch is never the only way to play, checked by automated tests and, increasingly, by hand.

## Product principles

| Principle | What it means in practice |
|---|---|
| **$0 to run, $0 to use** | One static page on GitHub Pages. No server, no database, no paid APIs, no AI calls at runtime. |
| **Private by design** | Names and progress stay in the browser on the player's device. No accounts. One anonymous visit counter (GoatCounter: no cookies, no personal data), which also notes the label on Instagram and WhatsApp links. It honours Do Not Track and can be turned off in Settings. |
| **Works where people are** | The page is about 113 KB compressed (about 180 KB for a full first visit in English), with a size budget enforced by the checks. Tamil text and fonts load only when needed. After one visit, it works offline. Built for low-bandwidth phones in India as much as for laptops in the US. |
| **Accessible** | 0 violations in automated WCAG 2.2 AA checks, plus manual reviews for colour-blind players, keyboard play and large text. A hands-on VoiceOver check on iPhone is still to do. Big tap targets, large-text mode, read aloud, a Relaxed style with no timers in most games, and no flashing effects.  |
| **Respectful** | No age labels and no health claims. Gentle encouragement, never pressure. Stars reward accuracy, not speed. |
| **Truly bilingual** | Full Tamil interface and Tamil content, such as Tamil sayings, not just translated labels. |

## How it's built

- **Front end:** React-style components on Preact, and Tailwind CSS, precompiled into one HTML file, plus a few cached files (fonts, question banks, Tamil text). Graphics are inline SVG and sounds use the Web Audio API, so there are no image or audio downloads.
- **Game engine:** pure, seeded generators for every game at every level, kept separate from the UI so they can be unit-tested. Content is picked "fresh first", so players rarely see repeats.
- **Coach:** a small rule-based engine (no AI): daily picks, a gentle first week, and level-up suggestions based on recent accuracy.
- **Offline:** a small service worker keeps a copy on the phone. The app opens from it at once and quietly fetches any new version for next time.
- **Hosting:** GitHub Pages at https://bstride.app (repo [bstride-app](https://github.com/chitraasridharan-gif/bstride-app)). The original address, https://chitraasridharan-gif.github.io/brainstride/, stays up and carries each player's progress to the new one in one tap. Visitors with nothing saved there go straight to BStride.app; others see a reminder to move. It has a web app manifest so it can be added to a phone's home screen.

## Quality and release process

- **84 unit tests** cover game logic, scoring, coach rules and data migration.
- **64 automated browser checks** (Playwright) cover every game end to end, accessibility (axe-core automated WCAG 2.2 AA checks), screen fit on six device sizes from iPhone SE to desktop, Tamil text fit, offline mode, keyboard play, large text with read aloud, the download size budget, navigation, and hidden or cut-off tips on phones, a tablet and a computer.
- **Preview before live:** changes go to a separate preview page first. Nothing goes live until I approve it, and GitHub holds each live release until I do. That guards against mistakes.
- **Feedback loop:** a one-minute feedback form that opens with the player's own progress filled in (they can edit or delete it), plus a tester log. For example, a tester noticed that one game's answers could be guessed from grammar alone, and it was redesigned within a day. When the app failed to load on a crowded airport network, it was made 40% lighter and offline-capable the same day, and a size check now guards against regressions.

## Made with AI, led by a human

BStride was designed and built by **Chitraa Sridharan**, a technology leader, with **Claude** (Anthropic) as an AI pair-programmer. I set the vision, the guardrails ($0, privacy, accessibility, no health claims), the product decisions and the review gates. Claude helped write and test the code.

## Note

BStride is for enjoyment and everyday practice. It is not a medical product and does not diagnose, treat or prevent any condition.

© 2026 Chitraa Sridharan. All rights reserved.
