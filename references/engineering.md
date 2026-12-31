# How it is built, and how ours will be

1. Read the x-ray · 2. Effect cards · 3. The system · 4. Budgets and steps · 5. The judge

## 1. Read the x-ray

| Line | What it tells you |
|---|---|
| `scroll` | "no page height" = one stage that runs its own scroll. Search engines and the back button suffer: ours keeps real page height |
| `scenes`: draws, triangles | Few triangles and a rich picture means the richness is in **textures and passes**, not in shapes. That is the usual case |
| `byKind`: packed texture, light map, 3D model | What was made **before** the page. This list is the hidden half of the work |
| `framebuffers` | Many = the picture is drawn, then treated: glow, colour, blur, blends between two scenes |
| `techniques`, `uniforms` | Names give the method away: `tScene1 tScene2 uProgress` = two scenes blended. `tLUT` = colour table. `tMouseFrost` = the pointer paints into a picture that the glass reads. **A hint, not proof** |
| `frameMs` | 16.7 is as fast as the screen. Measured on this computer only. Says nothing about a phone |
| 0 draws | The scene rests when nothing changes. Good, copy the habit |
| Picture 0 | Often a loader. Then `lcpMs` counts the loader, not the real first view. Look before you quote it |
| `kbBeforeLoad`, `lcpMs`, `longTasksMs` | What the visitor waits for. Often the reference's worst fault, and our chance |
| `realText`, `headings` | Almost none = invisible to search engines and screen readers |
| `forms`, `otherHosts` | Where data goes, which outside services are used |

What stays invisible from outside: database, server code, the editor behind it. Write "not visible", then design ours.

## 2. Effect cards

One per special piece:

> **Name**
> **You see:** one sentence.
> **Done with:** the parts in order, from file to screen. (measured / seen / guess)
> **Driven by:** scroll, pointer, time or a click, and how it settles.
> **Costs:** files in MB, draws, passes.
> **Fails when:** phone, no graphics, reduced motion, slow line.
> **Ours:** the new form of it in our own subject.
> **Simpler way:** the cheapest build with 80% of the feeling, and what is lost.

## 3. The system

Decide each line. Leave out what the website doesn't need, and say that it is left out.

**Page.** Static pages by default (Astro, or what the project already has). All words are real HTML, in reading order, above or beside the canvas. The scene is an extra: without it the page is complete.

**Scene engine.** Only for live graphics.
- **One** canvas, **one** loop, **one** clock for the whole page. It draws only when something changes, and stops when hidden or out of view.
- **One small state**, and everything reads from it: `progress` per scene, `pointer` with speed, `route`, `quality`, `reduced`. Nothing listens to the scroll on its own.
- Scenes are separate modules with the same five parts: `load`, `enter(progress)`, `update(state)`, `leave`, `dispose`. A new scene never touches an old one.
- Numbers that shape the look (camera stops, light, colours, timings) live in **one file**, so they can be tuned without searching. While building, a panel changes them live and prints them back. It is removed before launch.
- Heavy scenes hand over: the next is loaded and drawn once before the old one leaves. Two are alive only during the blend.
- Lost graphics or a shader error: show the still picture, keep the page.

**Quality steps.** Start from the device, then measure: when 20 frames in a row are slow, go down one step. High: all passes, sharpness up to 2. Middle: fewer passes, sharpness 1.5. Low: no passes, smaller textures. Still: pictures only, also for reduced motion and data saver.

**Loading order.**
1. Words, colours, one still picture of the first scene. This is the first view, and it stands alone.
2. The engine and the first scene. The still melts into it at exactly the same camera.
3. The next scene, when the visitor is one scene away. Sound only after a press (`studio.md`, part 2).

A loader only if it shows real progress, belongs to the idea, and never blocks for more than 2 seconds.

**Forms and data.** Follow one entry all the way and write down each station:
field → check in the browser → server function → same check again → spam protection (hidden field, time check, limit per visitor) → stored → message to the owner → answer to the visitor. Say who can read it, how long it is kept and how it is deleted. Every state is designed: empty, wrong, sending, failed, sent. Nothing typed is ever lost. Pressing twice sends once. Payments only on the provider's own page.

**Editing.** What will the owner change next month: prices, hours, products? Those live in one content file or a small editor, never inside components. State which.

**Security.** Keys only on the server, `.env.example` without values, a content security policy that lists the hosts used, own copies of fonts and libraries, versions fixed.

**Found and understood.** Title and description per page, one `h1`, sitemap, share picture, structured data for what the business really is.

**Going live.** Where it is hosted, the one command, a preview address before the real one, how to go back to the last version, long cache for files with a fingerprint in the name, a real 404 page.

**Folders** in the prompt, each with one line of purpose. As few as the website needs:

```
src/pages/  src/components/  src/content/       words and data
src/scene/engine.js  state.js  tuning.js        only with live graphics
src/scene/scenes/<name>.js
media/source/  media/make/                      originals and the scripts that make files
public/media/                                   finished files only
checks/                                         the scripts behind the gates
```

## 4. Budgets and steps

Starting points. Replace them with what the proof measures.

| | Desktop | Phone |
|---|---|---|
| First view, everything needed | 600 KB | 400 KB |
| Before the first scroll | 1.5 MB | 1 MB |
| Whole home page | 8 to 12 MB | 5 MB |
| Draws per frame | 100 | 60 |
| Triangles per frame | 300,000 | 100,000 |
| Passes after the scene | 4 | 1 to 2 |
| Frame | 16.7 ms | 16.7 ms, 33 at worst |
| First view visible | 1.5 s | 2.5 s |

For scale (measured on 30 December 2026): igloo.inc draws 40,000 to 47,000 triangles in about 50 draws, with 11 MB of packed textures. 6G Studio draws about 124,000 in 28 draws, with 11 MB of pictures.

**Textures:** 2048 for what fills the screen, 1024 for the rest. WebP is enough for a few. From about ten large ones on, packed textures (KTX2) save graphics memory; they need the KTX tools. Models: `npx @gltf-transform/cli optimize in.glb out.glb --texture-size 1024 --texture-compress webp`, then look at the result.

**The order of building.** Riskiest first, each with a gate:

1. **Skeleton:** pages, words, state, still pictures. *Gate: complete without scripts, on phone and desktop.*
2. **The big moment** from `proof/`. *Gate: judge, and frame time on a real phone.*
3. **Media:** all files made, compressed, listed. *Gate: weights.*
4. **The other scenes,** one at a time. *Gate: forwards, backwards, fast scroll, resize.*
5. **Hand-overs:** between scenes, pages and states. *Gate: back button, focus, no jump, no flash.*
6. **Data:** forms, editor, messages. *Gate: a test entry arrives, a wrong one doesn't, twenty quick ones are stopped.*
7. **Breaking it:** no graphics, reduced motion, slow line, long names, a tab left open for ten minutes. *Gate: list of faults empty.*
8. **Going live:** preview, checks again, then the real address with the user's yes.

## 5. The judge

A fresh agent, only the pictures (mixed, named A to D), nothing about who made them:

> These are screens of websites, some may come from the same one. One question for each: would a design jury believe that a top studio made it? Score 0 to 10 for: **place** (depth, near and far, air), **light** (one clear source, believable shadows, contact with the ground), **material** (surface up close), **composition** (camera, layout, use of the whole picture), **type** (fits, reads, belongs to the scene), **finish** (edges, colour, grain, no flat areas). For each score name what you see. Then name everything that looks like a toy, a template or a computer default, the most costly first, each with its fix. Then rank all of them. Don't soften the numbers.

Look at every picture yourself first: a loader or a half-finished moment of a famous website flatters ours. Give two views of ours, the first and the strongest later one.

Ours should rank among the others, not below them. If the judge also scores a famous website low, say so when you report, and don't use that as an excuse.
