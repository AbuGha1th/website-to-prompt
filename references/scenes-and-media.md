# Scenes, and the files behind them

## The scene sheet

One per scene. In the prompt it stands beside the scroll sheet.

| Line | What to write |
|---|---|
| Place | Where are we, what time of day, what weather |
| Near / middle / far | What stands in each. Near may be cut off by the edge of the picture |
| Air | Fog, dust, steam, spray, light in the air. Its colour is the colour of the horizon |
| Light | One main light: from where, how high, how warm, how soft. What it hits first. What fills the shadows |
| Camera | Height, lens in mm, what it looks at, the start and the end of its way |
| Subject | Where it stands in the picture, how large, how it touches the ground |
| Life | What moves without the visitor, slowly |
| Hand | What the pointer or finger does to the place, and how that settles |
| Words | Which quiet part of the picture they stand in |
| Medium | Film, photo, live graphics, model, and why. Rendered pictures only with the user's yes |
| Finish | The values below |
| Hand-over | What carries the eye into the next scene: a shape, a colour, a movement, a shared object |

**Three tests before building.** Cover the main object: is there still a place? Cover the words: is there still a story? Make it grey and small: is there still one clear light?

## Which medium

| It must… | Use | Because |
|---|---|---|
| Look real, with a camera on a fixed way: a landscape, a room, water | **Film** on the scroll | Real light and nature that code can't reach |
| Look real up close, on a fixed way: food, glass, cloth, metal | **Film or photos** taken close, on the scroll | Already real, and quick to change |
| Be turned, opened, coloured by the visitor | **Model**, finished, with a free licence | The hand decides the view |
| Show a true place, person or product | **Photo**, cut into 3 to 5 depth layers if it should move | Truth |
| Answer the hand everywhere: water, fog, sand, particles, light, glass | **Live graphics** | Only this reacts |
| None of these can show the main object | **Rendered pictures** from Blender. **Ask the user first** | Exact control, but one change means rendering everything again |

**Mixing is what the best ones do.** A real picture or model as the body, live air and light around it, the pointer's trace on top, words in HTML.

Installed helpers, read before naming: `threejs-landscape`, `3d-high-resolution-textures`, `3d-sky-background`, `threejs-weather`, `project-depth-mapped-layers`, `refract-liquid-glass`, `light-threejs-backgrounds`, `scroll-scrubbed-visual-sequence`. Real objects: `realism.md`.

## The finish: from render to picture

What separates a 3D demo from a film picture. Values are starting points; tune by eye and write the final ones into the prompt.

1. **Light from a real place.** A light map (HDRI, CC0) at 0.3 to 1.0, plus **one** strong lamp. Metal and glass without something to mirror look like plastic.
2. **Shadows baked** into the textures for all that stands still. Live shadow only under what moves. Everything touches the ground with a dark, narrow contact shadow.
3. **Colour, roughness and surface vary** in three sizes. No flat value anywhere.
4. **Film curve:** AgX or ACES, exposure 1.0 to 1.2.
5. **Glow** only from what really shines: threshold 0.8 to 1.0, strength 0.2 to 0.45. Everything glowing is the first sign of a beginner.
6. **One colour table** (LUT or a small grade) over the whole picture: shadows lean one way, lights the other.
7. **Fog** in the colour of the sky at the horizon, thicker near the ground.
8. **Grain** 0.02 to 0.05, moving. It also hides stripes in soft gradients; so does a little noise added before the last step.
9. **Edges** smoothed after all passes, since the usual smoothing is lost once passes are used.

Order: scene → glass → glow → film curve → colour table → grain → edges.

**It looks like a toy when:** the ground is one colour, the shadow is grey and soft on all sides, every edge is sharp, all parts are the same size, the object floats, the lens is wide, the light comes from everywhere.

### Many real things in one live scene (needs Blender, so ask first)

Tested in the first study made with this skill (a kiln with 9,900 bricks, 20 draws, 1.2 MB):

- Worked example: `scripts/blender/bake-many.py` (shapes and light) and `scripts/blender/surface.py`. Take the method; bricks and kilns are used up.
- Build the shapes once in Blender, calculate the light **per corner** (Cycles, `target='VERTEX_COLORS'`) and write place, turn and light into one small binary file. The page draws them as copies of one shape and reads the light back.
- Surfaces like walls get one light picture (2048 x 1024, stored as a square root so that dark parts keep their steps).
- What changes live is only what must: fire, warmth of the hand, air, colour.
- What the judge punished, in this order: identical copies with razor edges, a front lit from nowhere, texture that shimmers in the distance, burnt-out light, a standard panel laid over the depth.
- The cure: move every corner a few millimetres, vary pits and chips per copy, let one narrow beam rake over **one** side and keep the other in shade, fade detail smaller than a pixel, squeeze bright daylight before it reaches the film curve, put controls low and without a box.
- **Surfaces are pictures, not live noise.** The largest single jump in quality: slope in red and green, tone in blue, made beforehand by `scripts/blender/surface.py`, repeated, with mipmaps and anisotropy 8. Live noise shimmers at a slant and turns soft up close. Different copies take different layers (`DataArrayTexture`).
- A stack or wall never faces the camera flat. Let it start beside the camera and run away.
- `renderer.setSize` as well as the size of the passes, or everything is drawn tiny and looks blurred.

## Film

Method learned from the open notes on "Vacance" by Sam1983Aing (repository under the MIT licence). The words are ours. If you take one of its scripts, keep its licence text beside it.

1. **Fix the pictures first.** The first and the last picture of each shot, checked for everything the page needs: an empty part for the words, no second subject behind the headline, the same light. A fault here costs a few credits, later it costs the film.
2. **Draft small.** Two or three drafts at the lowest size. Judge **only the movement**.
3. **Pay once** for the full version of the chosen draft. Compare it with the draft; details can change.
4. **Chain.** The next shot starts on the real last frame of the finished file, never on a new picture.
5. **One movement per shot.** A glide and a turn are two shots. Asked for both, the model cheats with a fade.
6. **Phone:** its own upright version. A cut-out of the wide one loses the subject.

**Words for a shot,** in this order: opens on the first picture · one unbroken camera move, no cuts, no fades, no morphing · what the camera does, second by second · what moves in the scene · **what stays completely still, by name** · light and colour · what must not appear · ends on the last picture.

**Changing one thing in a picture:** say that everything stays the same, then "the only change:", then that one thing.

**Loops:** the same picture first and last, camera locked. Then blend the last 0.8 seconds into the first.

**On the page:**

```bash
# for the scroll: every frame can be reached at once (bigger file, no stutter)
ffmpeg -i in.mp4 -an -vf "scale=1920:-2,format=yuv420p" -c:v libx264 -g 1 -keyint_min 1 -crf 20 -preset slow -movflags +faststart scrub.mp4
# the last frame, for the next shot and as still picture
ffmpeg -sseof -0.2 -i in.mp4 -update 1 -q:v 1 last.png
```

- Copy each finished frame to a canvas; a video that is searching can't be drawn.
- Several loops at once are slow: pack them into one film and let each card draw its part.
- Bake a different speed into the file. Changing it while playing jumps in Safari.
- Test with a real scroll on a real phone, not with screenshots.

**In the prompt, for every shot:** number, use, first picture, last picture, the words, seconds, size, wide and upright, drafts, price on that day, and what to show until it exists. Prices change: look them up and give the date. **Nothing is generated before the user says yes to the price.**

## Photos

Real ones from the user first. Else a free licence that allows shops and templates (noted in `CREDITS.md`), no recognisable people without permission, and the user's own limits on what may be shown. One grade over all of them, so they look like one day with one camera.
