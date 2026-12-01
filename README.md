# Braille Learning by Buildiful®

Learn Braille through interactive exercises. A free browser-based introduction to uncontracted Unified English Braille (UEB).

## Features

- Eight progressive topics: alphabet, capital letters, numbers, punctuation, words and short phrases.
- Read exercises (recognize dot patterns) and build exercises (select dots in one or more cells).
- Mixed review prioritizes unfamiliar or frequently missed patterns within the practiced set. Choose any topic for focused practice.
- Lesson completion at 80% or higher; best scores and per-pattern practice history saved in browser storage. Reset progress from Learn.
- Selectable light and dark modes, with the appearance preference saved locally.
- Reference charts and keyboard-operable controls. Select dot buttons with Tab/Space/Enter, or use 1–6 while focus is inside the editor.

This is an introductory pattern-learning aid, not a full UEB transcription course or tactile reading substitute. Punctuation is taught as dot patterns, not as universally unambiguous standalone UEB symbols. Contracted Braille, advanced numeric contexts, multilingual Braille and hardware Braille display integration are outside the current scope. For tactile literacy, use embossed materials or a refreshable Braille display with appropriate instruction.

Curriculum references: [International Council on English Braille – UEB](https://iceb.org/publications/ueb/), [Braille Authority of North America – Braille signage](https://www.brailleauthority.org/signage/), and [APH Braille Brain – alphabet and numbers](https://braillebrain.aphtech.org/uebliterary/unit1). Content and exercise examples are independently assembled.

## Run locally or publish

Run `python3 -m http.server 8000` from this directory and visit `http://localhost:8000/`. No build step or package installation required. For GitHub Pages, publish the contents of this folder from the repository root, including `.nojekyll`. The standard public URL is `https://buildiful.github.io/braille-learning/`.

`js/curriculum.mjs` contains the data, encoding helpers and question selection; `js/app.mjs` manages the browser interface and saved learning progress. No external library is needed for learning. Progress stays in browser storage; no account is required. If storage is blocked, learning still works for the current session.

## Analytics and privacy

The supplied Buildiful Analytics v2.1.0 module measures visits and four allowlisted actions (`lesson_start`, `lesson_complete`, `practice_start`, `practice_complete`) on the official hostname only, subject to its privacy policy. No exercise answers, scores, or dot selections are passed as event parameters. See [Privacy](privacy.html) and [ANALYTICS.md](ANALYTICS.md) for details, including the regional IP lookup, consent controls and required deployment checks.

## License

Application source is MIT-licensed. Official Buildiful® logos, names and brand assets are excluded; see [TRADEMARKS.md](TRADEMARKS.md).
