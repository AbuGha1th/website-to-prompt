# Touch: effects, cursor, scroll bar, sound and the small places

Read in stage 3e, after colour.

**Quality before quantity.** The library is short on purpose: only what a leading studio would put on its own website today. A website takes two or three of these, done to the end, and nothing beside them. One poor effect pulls the whole page down; an empty place never does. Old tricks stay out: scrambled letters, falling snow, spark bursts, rings that lag behind the pointer, plain wipes and slats, confetti, bouncing buttons.

Everything here lives in `effects/`, runs in the gallery and has no library behind it.

```bash
cd <skill>/effects && python3 -m http.server 8964         # then open http://localhost:8964, everything runs there
node <skill>/scripts/pick.mjs --mood craft,nature --name "<website>" --save     # a set that suits the style
node <skill>/scripts/pick.mjs --list                      # all, with one line each
node <skill>/scripts/pick.mjs --code silk ink-bleed hair   # the code to take over
```

## 1. Choose

1. **Two or three moods** of this website: quiet, paper, craft, tech, playful, luxury, nature, night, industrial, editorial.
2. **Let the picker draw.** It weighs by mood, avoids what the last five websites had (`effects-log.json` in the project folder), keeps the total loudness down and sometimes leaves something out on purpose.
3. **Now be the designer.** Ask of each: does it come from the subject? Could a competitor use it unchanged? Bend it: the ink becomes milk or oil, the meadow becomes wheat, the window gets the bars of that very house. Replace what doesn't belong and write down why. After a swap, run it again with `--save` only if the log should hold the first draw; otherwise correct the entry.
4. **One material.** The picker carries one through the whole page: water, light, ink, cloth, paper or meadow (`--material ink` to choose it yourself). Background, page change, buttons, cursor, scroll bar and sound look as if they were made from the same material by the same hand. Five good effects from five worlds are a sample book.
5. **Leaving out is a choice.** Say what stays still. A law firm may need one link line and a good scroll bar, nothing more.

Nothing fits? Invent one in the same form (`effects/base.mjs`): `shader` for a living ground, `bench` with `living` for things that remember, such as water and ink. The library is a start, not a fence, and it stays small because most ideas fail the bar below. **Directions worth the work,** one per website, grown from its subject:

- *Ground:* smoke lit from the side, frost growing on a pane, sand combed by wind, brushed metal turning in the light, a city's lights through fog
- *Page change:* a curtain with real weight, a sheet of glass sliding past, a lamp carried into the next room, sand running off the picture
- *Button:* a brass switch, a wet pebble, a stitched tab, a key on a fine instrument
- *Trail:* breath on cold glass, a finger through flour or snow, light combed through velvet
- *Pictures:* two photos turning like a pleated blind, a print developing in its bath, a photo seen through moving glass

**The bar for a new one,** all five or it stays out: it behaves like a real material (weight, light, wetness, resistance), not like a drawing of one · it looks right large, at 1200 pixels, not only as a tile · it is as good at its slowest and fastest · it holds 60 pictures a second · a fresh judge who hasn't been told where it comes from gives it 8 or more from a film strip. Below that: rebuild it another way or leave it out.

**Rules for all:** colours only from the palette. Words stay readable at every moment. At most one loud thing in view. Pressing answers within a tenth of a second. With reduced motion a still picture stands there. Effects sleep when they are out of view. Never two moving canvases on top of each other.

**Pictures** (`effects/pictures.mjs`) need two real photos in high quality: melting shows every fault of a poor one.

**A phone has no pointer.** Each cursor or hover effect gets its line: what happens on a touch instead? A mark where the finger landed, a press that gives way, the picture beside the text, or honestly nothing.

## 2. Scroll bar

**Never the browser's own look.** Choose one:

- **none** in calm, cinematic websites. Then something else shows that it goes on: a cut-off picture, a chapter number
- **barely there:** a hairline that comes while scrolling and goes again. Right for most
- **part of the idea:** a sun on its path, a water level, the name of the room you are in. Only if the subject offers it, and only if it is drawn as finely as everything else

It is a drawing on top of the real scroll: wheel, keys, space bar, touch and search keep working, and it can be dragged. Small scroll areas inside the page get the thin bar in the palette's colour (`.small-bar`). On phones nothing is drawn. Long text pages, shops and anything with a table never get "none".

## 3. Cursor

The normal arrow is often best. An own cursor needs a job: it shows something, frames what can be pressed, or carries the light. Over text fields and long text the normal one always comes back. A cursor **or** a trail, not both.

## 4. Sound

**Never music.** No tune, no chord, no held note, no voice, no jingle, no "ambient track". Only what one would truly hear in that place, and what a thing does when it is touched.

**Does this website want sound at all?** Yes if the place itself makes one and people come for the mood: sea, rain, workshop, fire, forest, mountain, bath house. No for shops, offices, forms, medicine and law. When unsure: no.

| Layer | What it is | Choice |
|---|---|---|
| Place | the air of the scene, almost not noticed | rain, wind, thunder, sea, stream, drops, fire, leaves, night, snow |
| Touch | one short sound for one important press | tick, wood, stone, paper, latch, drop, cloth, gravel |

- **Off until the visitor presses.** One clear switch that says what a press does ("Turn sound on"), always in reach, with a small sign that moves with what is heard. Silent when the tab is hidden, remembered for the visit.
- **Sound has a place.** It changes with the scene (`mix`), and grows dull behind glass or indoors (`indoors`). Walking from the storm into the warm room must be heard with closed eyes.
- **Quiet.** Half as loud as you first think. Thunder is rare and far away.
- **Touch sounds only on a few things.** Never on hover, never on scroll, with one exception: the scroll visibly works a machine or a tool. Then the sound follows that work: starts, grows, changes and stops with it.
- **A switch that seems to do nothing is a fault.** Within a tenth of a second after the press something is heard. Measure what really leaves the page at every place: standing still, working, after switching off, off and on again somewhere else. Nothing may hum on. And say that numbers are no ears: somebody has to listen.
- What moves and what sounds belong together: the flash first, the thunder two seconds later.
- `effects/sound.mjs` makes everything from noise, without files. **A good real recording is better**, above all for sea, forest and fire: free licence, noted like a picture, under 300 KB, looped without a gap, checked for music or voices in the background. Then `{ rain: { url, gain } }`.
- **Listen yourself, or say that nobody has listened.** Measuring finds clipping and wrong levels, not whether it is beautiful.

## 5. The small places people forget

Go through the list and write one line each in the plan. This is where made with care differs from made fast.

1. **The first three seconds.** What stands there before everything is loaded? The first colour and the headline at once, no spinner on white. The loading picture is the first frame of the big moment.
2. **The states nobody designs:** empty list, wrong entry, sending, sent, no connection, page not found. Each in the website's world, with a way on.
3. **The brand in small:** selected text, focus ring, tab icon, tab title, the picture when someone shares the link, the page on paper when printed.
4. **The end.** The foot of the page is a last scene, not a list of links. The visitor leaves with one picture.
5. **Its own hour.** Where it suits, the light follows the visitor's time of day. It must be lovely at every hour, and nothing may depend on it.
6. **Standing still.** If nobody does anything for half a minute, one small thing happens once. Then rest.
7. **Coming back.** The second visit skips the long opening. Back button: same place, same choice.
8. **One hidden thing.** Something to find that nobody needs. Only one, and never in the way.
9. **Numbers and prices** stand in columns with figures of equal width and don't jump while they change.
10. **One idea for the hand.** The website has one action people would show to a friend. If there is none, that is the biggest thing missing.

**In the plan:** the chosen set with its code, what was bent and why, what each does on a phone and with reduced motion, the scroll bar, the sound sheet or "no sound, because", and the ten lines from part 5.
