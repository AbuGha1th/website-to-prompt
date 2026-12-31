# Colour, the way a painter chooses it

Read in stage 3e, before any other choice that shows. The aim: nobody could guess that a computer picked it. Bright yellow, neon green or orange on black says safety vest, not design.

## 1. Take the colours from the place

Don't choose colours, **find** them. Name the subject, its place and the hour of the day. Then list ten things you would really see there and the colour each has **in that light**: a brick at dusk is brown violet, not red. Real film or photos on the page? Take the colours from them, never the other way round.

From the ten, keep five roles:

| Role | What it does | About how much of the page |
|---|---|---|
| paper | the ground | 60% |
| ink | text and the deepest dark | 15% |
| main | the colour people remember afterwards | 15% |
| second | its neighbour, holds main and paper together | 7% |
| accent | the spark: one button, one mark, one lit window | 3% or less |

The shares are a start. A page flooded in its main colour can be right, if it was decided and something else rests.

## 2. What makes a combination good

- **Light first, colour second.** Look at it in grey. If main, second and accent become one grey, the picture falls apart. Move one lighter or darker.
- **One temperature rules, the other answers.** A cool page wants one small warm place, a warm page one cool one. That single meeting does more than five bright colours.
- **Shadows have a colour.** Never the same colour with black added. Warm light, cool shadow, and the other way round.
- **No black or white from the tube.** Give the dark a little blue, brown or green and the light a little cream, grey or pink. Pure black and white are allowed when the idea is print or a screen, and the plan says so.
- **Loud colour is spent, not spread.** The stronger it is, the smaller it gets. One colour may shout, the ones beside it speak quietly.
- **Colours lean on each other.** Mix a little of the ground into every other colour and they belong together. Two strangers side by side need a third one between them.
- **Surprise once.** A colour nobody expects in this trade, that is still true to the subject. A dentist needn't be blue, nor a farm green.

## 3. What each place on the page needs

| Place | Colour |
|---|---|
| Ground | paper, and from scene to scene a neighbour of it, never five unrelated ones |
| Long text | ink on paper, at least 7:1. Never the accent |
| The one button that matters | the accent or main, and nothing else near it in that colour |
| Links, small icons, lines | ink, thinned out. Not another colour |
| Hover and pressed | the same colour, nearer to the light or deeper into the shade. Never a new one |
| Focus ring | the accent, or ink where the accent is weak |
| Error, success | red and green **from this palette's own light**, with a word beside them |
| Shadows | a deep, clear mix of the ground's shadow colour, never grey |
| Selected text, scroll bar, tab icon, share picture | the same five. This is where cheap pages give themselves away |
| Film and photos | one shared grade, so that they sit in the same air |

**The page changes light.** Give each scene its hour or its place, and let paper, ink and accent move with it: morning, noon, inside, night. The colours glide while the scroll passes the border. Never a hard cut. Check the text contrast in the middle of the change too, that is where it fails.

## 4. How to do it

1. Write three palettes from three different lights of the same subject. `effects/palettes.mjs` holds finished examples to learn from or to bend. Never take one unchanged twice in a row, and never the one the last five websites had.
2. `node <skill>/scripts/colour.mjs --palette '#paper #ink #main #second #accent'` checks the contrast and warns of neon.
3. Try each on the real first view **and** the fullest section. Small, side by side, in colour and in grey. Choose by eye.
4. Once the proof stands: `node <skill>/scripts/colour.mjs first-view.png section.png phone.png`. It counts what is truly on the page. Every warning is fixed, or the plan gives the reason.

The numbers catch the worst. They can't see beauty: a page can pass and be dull. Then go back to the ten things.

**In the plan:** the light in one line, the five roles with values and shares, what changes from scene to scene, the table from part 3 filled in, and one line on where the colours come from.
