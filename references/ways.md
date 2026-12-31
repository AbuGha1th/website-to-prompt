# Three ways: copy, same way, better

Decide first, from the user's words. Don't ask: say in one line which way you took, so they can correct you.

| | **Copy** | **Same way** (when nothing is said) | **Better** |
|---|---|---|---|
| They say | "copy", "clone", "exactly like", "as close as possible" | "recreate", "like this", "based on" | "better than", "beat it", "next level" |
| Goal | Beside the original, a visitor finds no difference in build, size or movement | Same level and same kind of build, but its own website | A jury that knows neither prefers ours |
| From the reference | Layout, sizes, colours, spacing, order, timing, every state | Craft, materials, light, depth, kind of motion | The same, plus what it wanted to be and didn't manage |
| New | Name, logo, words, pictures, code | Those, and every fingerprint | Those, and at least one moment the reference doesn't have |
| Leave out | Ideas, three first views, picker, variety log | Nothing | Nothing |
| Must pass | Side by side, in numbers and pictures | "Same level, not a copy" | Blind comparison, twice |

**Mixed wishes** are normal: "copy the scroll, but better colours". Give each part its own way in the parts list. If the user describes something the reference doesn't have, take it as a wish for the new website and say so in one line.

## Whose website is it?

- **Somebody else's:** name, logo, words, pictures, artwork and code are replaced by equally rich ones of the same size and weight. A close copy is for learning and private use. Before it goes public it is turned into "same way", and the prompt says so at the top.
- **The user's own, or they have permission:** take their word for it and write it into the prompt. Brand, words, pictures and facts stay, in every way. Start with looking as always, and ask for the project folder and original files beside it, not instead.
- **Their own, and it is live:** then "better" is no new website but a **plan of changes**. Read the project first and keep what it is built with. Work on a branch. Every address, form, payment and visitor count keeps working: list all old addresses, and check them again at the end. Before and after are measured in the same way. The build table gets one row per change instead of the usual steps: what, files, before, after, check, way back.
- **Never,** in any way: a page that passes itself off as another company, someone else's sign-in or payment page, a look-alike address.

## The parts list (all three ways)

Made in stage 1, kept as `xray/parts.md`. One line for everything a visitor can see or do, so that nothing gets forgotten. Go through page by page, desktop and phone: sections, menu, buttons, links, hovers, forms, gates, loaders, page changes, scroll scenes, scroll bar, cursor, sound, error page, end of the page.

| No. | Part | Where | Starts by | States | Seen in | Weight | Way |
|---|---|---|---|---|---|---|---|
| P07 | Picture grows to full width | Home, 3rd section | scroll | small, full, phone | `states/grow/` | 3 | copy |

*Weight:* 3 the page falls apart without it, 2 clearly missed, 1 nice. *Way:* copy, same, better, or **left out** with the reason. In the plan every line turns up in exactly one build step, and at the end every line is ticked, half done or missing. The share, by weight, is reported as it is: 62% is 62%.

## Copy

**Layout or artwork?** Where a thing sits, how big it is and how it moves is copied. What it shows is drawn anew: a feather that opens the page stays an opening shape of the same size, place and movement, but it is our own drawing.

**Leave out,** because the reference decides: stages 3a and 3c, `colour.md`, the ways of arriving and the light effect in `motion.md` 3 and 4, the picker and the scroll bar rule in `touch.md`, the smallest type size, the variety check, and the checks in stage 5 that belong to them.

1. **Measure more.** `capture.mjs --width 768` and `--width 1920` as well. Scroll stops every 10%. "CUT SHORT" or a loader in the picture means the list of parts isn't finished. Values come from the page, never from a screenshot.
2. **Measure movements,** don't guess them. For every line of the motion sheet:

```bash
node <skill>/scripts/timing.mjs <reference> ".title .word"                     # comes into view: start, length, curve, gap to the next
node <skill>/scripts/timing.mjs <reference> ".menu" --click ".burger"          # or --hover
node <skill>/scripts/timing.mjs <reference> ".title .word" --scroll 4          # hangs on the scroll: from which to which position
```

3. **Write what is there,** not what would be nice. Its faults are copied only where they shape the look; bad contrast, missing keyboard use and dead links are repaired quietly and listed.
4. **Replacement pictures** keep crop, brightness, direction of light and main colour. A copy with the wrong picture looks wrong everywhere.
5. **Fonts:** the same one if its licence allows it, otherwise the nearest in width and height of the small letters. Set size and spacing again until lines break at the same words.
6. **Compare after every step, part by part.** Percentages only match if both pages are equally long. So write `pairs.json` from the parts list, which place or state of theirs belongs to which of ours (form at the top of the script), menus and hovers included (keyboard focus and form errors by hand):

```bash
node <skill>/scripts/beside.mjs <reference> <ours> <study>/beside --pairs <study>/xray/pairs.json     # --click '<selector>' if it waits behind an "enter"
```

**Look at the pictures first.** `differences.md` compares page length, headlines, text, menu and buttons, not everything. Colours of words that arrive on the scroll are read before they arrive: check those by eye. **Never judge by the likeness of structure:** clearly matching pairs with our own words and artwork scored as low as 0.05 to 0.36, no better than unrelated websites. It is only good for ours against ours, before and after a change (untouched: 0.97 to 1.0).

| The proof passes when | The finished website passes when (goes into the prompt) |
|---|---|
| Its values are within 3% or explained | The same, on every page |
| Its movements start, last and end within a tenth of the original's time | The same, for the whole motion sheet |
| Every pair of its scene stands up side by side | Page length within 5%, all parts of weight 3 and nine out of ten by weight |
| A fresh agent with the pairs, asked "what would a visitor notice?", finds nothing big | The same, for every pair |

The judge's marks: in a copy no point below the reference's own score, instead of the 8 and 9 of the other ways.

**The builder needs the tools too:** put `browser.mjs`, `beside.mjs`, `timing.mjs` and `motion.mjs` with `pairs.json` into the study's `checks/`, together with a `package.json` that asks for `playwright-core` (then `npm install && npx playwright-core install chromium`; ffmpeg is needed too), and name them there in the prompt.

## Same way

This is what stages 1 to 5 describe. `beside.mjs` helps here too, for length, rhythm and size of type. A high likeness is no goal: when even the pictures look exchanged, too much was taken over.

## Better

First reach the same level, then go beyond it. Better never means *more*.

1. **Where does the reference lose?** Take its real faults, its weakest scene and the measured waits. Read what visitors complain about if there are public reviews.
2. **Write the list of victories:** three to five lines, each one provable. "First view in 1.1 instead of 4.6 seconds." "The menu works by keyboard." "The fourth section is now a place instead of three cards." Words like *modern* or *smoother* without a number or a picture don't count.
3. **One moment it doesn't have,** grown from our subject: `ideas.md`. It takes the place of its weakest scene, not a place beside it.
4. **Cut** what the reference carries along without need. A calmer page with one strong moment wins against a full one.
5. **Everything it does well stays at least as good.** Go through its expensive things one by one.

**Passed when:** two fresh judges get the same pairs, in opposite order, without knowing which is ours (`engineering.md`, part 5). The user's own old and new website are compared in the same way. Ours is ahead in at least four of the six points with both, behind in none, and every victory on the list is proved. If the reference wins, say so with the scores and keep working on the lowest point.
