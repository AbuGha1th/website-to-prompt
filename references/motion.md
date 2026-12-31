# Movement and words

A page can score well in still pictures and still feel cheap: the figure shakes, the scroll jerks, the words are simply there. We learned this on twelve rebuilds. The judge had seen only stills; the user saw the shake at once. Four rules came out of it.

## 1. Scrolling glides

Smoothing libraries usually jump to full speed at each wheel notch and only slow down softly. That feels rough. `scripts/glide.js` holds `glide(lenis)`: a critically damped spring in place of Lenis' own step. Copy the file into the website's source, with `new Lenis({ lerp: .1, autoRaf: false })`, and call `lenis.raf(time)` in the one loop.

- Measured on our twelve: the jolt from frame to frame fell from about 10 to 13 px to about 2 px.
- With reduced motion set `lerp: 1`; the spring then stays out of the way. Touch scrolling stays the phone's own.
- Menus and windows still use `lenis.stop()` and `lenis.start()`.
- No page scroll (a dragged strip)? Let the strip follow the pushed value about 95 ms behind.

## 2. Nothing hangs on raw speed

Scroll speed jumps at every notch. A figure, card or picture that turns with it shakes. Use the **position** for where things stand, and `lenis.soft` (speed, smoothed twice) for a lean or a stretch. The main object never turns with speed at all.

## 3. Words arrive in the website's own way

One way per website, born from its subject, used on every heading. `say()` in `glide.js` splits text into words or letters and keeps the sentence whole for screen readers; the look is a few lines of CSS (`@keyframes arrive` on `.sc`). Ways that worked:

| Subject | How the words come |
|---|---|
| Playground | Letters drop in with a tilt of their own and settle |
| Stock and labels | A coloured bar prints over each word and pulls away |
| Craft, weaving | Words come alternately from above and below |
| Lamps, homes | Lamp amber, cooling to white, line by line |
| Ribbed buildings | Lines close out of upright slats |
| Posters | Tall letters unroll from the top |

0.7 to 1.9 seconds, 20 to 75 ms apart. Long body text stays still or comes word by word once. Without JavaScript and with reduced motion the words simply stand there. Don't use the same way on two websites in a row.

**Type details, every time:** a text face that belongs to this subject, not the same neutral one again. Nothing under 11 px, reading text from 14 px. `text-wrap: balance` for headings, `pretty` for text. Equal-width numerals where numbers change. Words over a picture: check them on its brightest spot, on the phone too.

## 4. One light effect that is only theirs

One per website, besides the big moment, and it must cost next to nothing: one more light, one value in a vertex step, one CSS mask, one transform. Examples: a torch follows the hand through a pump room, lamps come on one by one, a slow wave runs through a roof, a scan line crosses a screen. No second graphics canvas, no blur over the whole page, no library for it. An effect that starts when something comes into view must also start for people who scroll past quickly.

## 5. The movement test

```bash
node <skill>/scripts/motion.mjs <url> <study>/proof/motion                # and once with: phone
node <skill>/scripts/motion.mjs <url> <study>/proof/motion --watch "window.__rot"
```

It scrolls with real wheel notches and writes `motion.json` and `film.png`, twelve pictures of one scroll. `--watch` follows any number the page exposes, such as the turn of the main object: expose it in the proof.

`"scrolled": 0` means the page never moved and nothing was tested: `--wait 12000` for a long loader, `--click` for a gate, `--from 40` to start further down.

| Passes when | |
|---|---|
| `scrollJoltPx.p95` | 4 or less on desktop with a mouse wheel. On the phone run it says nothing: the steps are made by the script, so read only `frameMs` and the film there |
| `frameMs.p95` | under 20 |
| `watched.turnsBackAndForth` | 0 while scrolling one way, apart from slow breathing that belongs to the scene |

Then look at `film.png`, and at three to four pictures of each heading while it arrives. Say in the report what was judged only from stills.
