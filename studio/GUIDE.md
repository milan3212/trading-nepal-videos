# Making a day's videos
1. `bash studio/setup.sh`
2. Pick topics from `topics.md` (skip anything under Done; keep the mix varied).
3. Write `studio/days/YYYY-MM-DD.js` with `V.push({...},{...})`. Copy the structure of `examples.js` (entries 7-9 are the newest style).
4. `python3 studio/build.py check YYYY-MM-DD`. Fix every PROBLEM line, then open every sheet PNG and fix overlaps, wrong numbers, empty cards.
5. `python3 studio/build.py render YYYY-MM-DD` (about 1.5 min per video; give it a 10 min timeout and run it again if it stops, finished files are kept).
6. Move the topics to Done, delete `reels/` day folders older than 5 days, commit, push to main.

## Entry format
- `file`: ASCII name without spaces, such as `book-value`. `bg`, `fg`: background and text colour, different for every video of the day.
- `beats`: `['caption shown', 'text spoken']`, one short sentence each, caption up to about 65 characters. The spoken text has no digits, % or Latin letters: write Nepali words (पी ई, आई पी ओ, एस एन्ड पी फाइभ हन्ड्रेड).
- `scenes`: `[firstBeat, html]`. Items: `tx` text, `card`, `svg`, `stamp`, `ask` numbered row, `row`, `tick`, `cross`, `coins`, `cnt` counter, `end(beat, question, Y, I)` for the last two beats.
- Item arguments: x, y, width, (height), beat, animation (`now up left pop stamp growX growY draw`), content, css, `data-f="0..1"` = when in the beat it appears.
- Keep items between x 60-1020 and y 270-1290. Title 84-130 px.
- The voice adds a stray "a" to some words ending in a consonant. The phoneme print-out shows it; add a halant (्) in the spoken text.

## Every video
Hook with the surprise in the first beat, one idea, one worked example with round numbers, then a comment question and "फलो गर्नुहोस्". 20-35 seconds, 7-11 beats.
