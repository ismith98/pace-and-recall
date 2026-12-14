# Pace and recall

A small installable web app (PWA) with a daily reading routine of about 4 minutes: read faster without losing comprehension, and remember what you read.

## The daily routine
1. **Preview** (15 s): title and first sentences only, then pick the main idea.
2. **Paced read** (~1 min): a highlight moves at your target words per minute.
3. **Check** (45 s): three comprehension questions.
4. **Scan** (20 s): find one fact as fast as you can.
5. **Recall** (1 min): spaced-repetition flashcards.

The tracked number is **effective speed** = words per minute × share of questions right. The target pace rises only when comprehension holds.

You can also paste your own text for a paced read, a written summary from memory, and your own flashcards.

## Files
- `index.html`: layout and styles
- `app.js`: the drills, pacing, scheduling and progress
- `passages.js`: the built-in passages, questions and cards
- `sw.js`, `manifest.webmanifest`, `icon-*.png`: offline support and installing to the home screen

No build step and no backend. Progress is stored in the browser's localStorage on your device.

## Run locally
```
python3 -m http.server 8765
```
Then open http://localhost:8765.
