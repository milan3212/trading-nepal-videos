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
One idea, one worked example with round numbers, then a comment question and "फलो गर्नुहोस्". 15-30 seconds, 6-10 beats. The HOOK RULES below come first and override the older examples.

## HOOK RULES (first 3 seconds) - from our own data, 26 Dec 2026
Our best video so far ("हरेक ट्रेडमा १% मात्र घाटा", 400+ reach) followed these rules; most older videos lost viewers before 3 s. Copy the structure of `days/2026-12-26-test.js` and `days/2026-12-26-hook.js`.
1. Moving from frame 1: the first scene's main card has `data-f="0.001"` and a `cnt(from,to)` counter or other motion, so something changes before 1 s. Never open on a still text card.
2. Result or number first: the first caption states the surprising number or outcome ("७० ट्रेडपछि आधा पैसा गायब"), not an introduction, greeting or question about the topic.
3. Voice starts at once (build.py starts it at 0.05 s); the first spoken line is under 3 seconds.
4. Speak to "तपाईँ" and the viewer's own money, job, IPO or family, not a foreign investor's story; save stories for later beats.
5. Contradict a belief or open a loop: "धेरैले यस्तो सोच्छन्, तर..." or "अन्त्यमा हिसाब हेर्नुहोस्", and pay it off in the video.
6. Big on-screen hook text (90-110 px) in the first beat, plus a `stamp` within 1-2 s.
7. A visual change every 2-3 seconds: new card, bar, counter or stamp; never two beats on the same static frame.
8. Every video looks different: rotate background colours and the first-scene layout (counter card, bars, big ? , two-card compare).
9. End with a question answered in one word or number ("हो वा होइन", "नम्बर लेख्नुहोस्"), and make the last line loop back to the hook.
10. Check frames at 0.3, 1.5 and 3 s of the rendered video (ffmpeg -ss) before posting: if nothing moves or the hook is unreadable, fix it.

