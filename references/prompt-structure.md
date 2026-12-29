# The structure of every prompt

Sections in this order. Leave out one that doesn't apply, and never leave a heading empty. Sections 5, 6, 9 and 10 carry the look, so give them the most room.

1. **Title and source.** What to build in one line, the reference address, the date studied, that **the level of craft, the materials and the kind of motion follow the reference**, which fingerprints were replaced, and that brand, words, people, pictures and numbers are the user's own.
2. **Screenshots.** What each folder shows, and what the pictures get wrong (repeated scenes, areas that didn't load).
3. **Before you build.** Read the project first. Up to five questions in one message, each with a suggested answer, the first being which pages. A short plan, then wait for yes. What not to copy, with the reference's fingerprints named one by one. Never invent proof.
4. **How the skills work.** The rules below.
5. **The idea in one paragraph.** What the page feels like and what one thing it asks for.
6. **What makes it look expensive.** The 5 to 8 things from step 4, each with the screenshot that shows it and its values. Then the six choices: structure, colours, fonts, big moment, cursor, page change.
7. **The build, step by step.** The table below, filled in for this website.
8. **Technology.** The lightest that does the job.
9. **Design system.** Colour table with uses and contrast, type table with desktop and phone sizes, spacing, corners, easing, and the **materials**: surfaces, borders, every shadow layer, gradients, light, texture, artwork. As exact as the colours.
10. **Special pieces.** Mechanism, values, phone version, reduced motion, and its skill line.
11. **Home page, top to bottom**, then **the other pages**.
12. **Motion rules.**
13. **Do better than the reference.** Real faults, each with its fix.
14. **Finished when.** A checklist someone else could tick.

## Rules to put in section 4

> - Start each skill at its step, not all at the beginning. Too many at once pull the design apart.
> - **This prompt wins.** If a skill disagrees with its colours, materials, sizes, words or idea, follow the prompt. No skill may strip out light, depth or artwork as "decoration".
> - No skill may start a new interview or a new idea, or add a library that isn't listed here.
> - If a skill is missing, say so in one line and carry on with the description in this prompt.
> - Keep `skills-log.md`: skill, what it changed, where to see it. If it changed nothing, write "nothing, because".

Write each skill line like this, at the place where it's used:

> **Header:** start `progressive-blur`. Take the layered blur. Ignore its sizes and use the ones here.

## The build, step by step

Fill this in for the website. Drop a row that doesn't apply (no form, no form skill).

| Step | What happens | Skills | Take |
|---|---|---|---|
| 1. Direction | The feeling of each section, one big moment | `impeccable` (`shape`), `design-taste-frontend` | A point of view. The answers are already in this prompt |
| 2. The look | Put the reference's first view beside the plan and name what carries it | none | Every item from "What makes it look expensive" has a place on the page |
| 3. Three first screens | Three first views in the same world as the reference, with real artwork, depth and one moving part. They differ in composition, not in richness. Real screenshots, desktop and phone | `impeccable`, plus the skills of the pieces that appear in the first view | Put each beside the reference's first view. Anything flatter or emptier goes back before the user sees it. **STOP 1: the user chooses** |
| 4. Words | Every sentence, button, error and empty state | `landing-page-design`, `design:ux-copy` | Order of a visitor's questions. Skip invented reviews and urgency |
| 5. Colour, type, spacing | Fixed once, for all pages | `vectorlab-ux-skills:colour-palette`, `vectorlab-ux-skills:typography`, `vectorlab-ux-skills:spacing` | The method. The values are in this prompt |
| 6. Before code | What browsers already do by themselves | `modern-web-guidance:modern-web-guidance` | Built-in features before libraries |
| 7. Special pieces | The big moment first, then the others | chosen below | **STOP 2: the user sees the big moment moving** |
| 8. Cursor | One effect or none | chosen below | Mouse only, with a touch version or nothing |
| 9. Buttons and movement | Hover, press, drag, order | `emil-design-eng`, `choreograph`, `gestures` if something is dragged | What should *not* move, too |
| 10. Between pages | One change that belongs to the idea | built-in view transitions, through `modern-web-guidance:modern-web-guidance` | Back button and focus still work |
| 11. Forms | Empty, wrong, sending, failed, sent | `vectorlab-ux-skills:forms` | Nothing typed is ever lost |
| 12. Phone | Its own design, not a squeezed desktop | `mobile-native`, `vectorlab-ux-skills:viewports` | Thumb reach, real heights, no hover |
| 13. Break it | Long names, slow internet, weak phone | `break-ui`, `fix-layout-shift`, `optimize-web-animations` | Fix what breaks, then test again |
| 14. Final check | Access, sameness, originality | `design:accessibility-review`, `audit-ai-design-slop`, `audit-reference-originality` | Compare every section with `screens/`: as rich, and not a copy |
| 15. Score | Each section out of 10 | `workflow-score-to-target` | **STOP 3** only when every section has 9 or more and no known fault is left. Raise the work, never the number |

## Menu for special pieces

A starting point, not a limit. Look through the installed skills for a better fit, and read whichever you choose.

| Need | Skill | Watch out |
|---|---|---|
| Scene that plays with the scroll | `scroll-scrubbed-visual-sequence` | Must run backwards too |
| Text that lights up while scrolling | `scroll-scrubbed-word-reveal` | Short passages only |
| Headline that arrives word by word | `staggered-word-reveal` | Main headings only |
| One live 3D world | `build-threejs-scroll-worlds` | Heavy. Needs a still version |
| One 3D object | `webgl-3d-object` | Adds three.js |
| Steps on a line | `scroll-progress-timeline` | Steps stay readable while inactive |
| Chapters that move sideways | `horizontal-scroll-scenes` | Phone needs its own plan |
| Row of logos | `marquee-loop` | Nothing people must read |
| Content melting under the header | `progressive-blur` | Many blurs are slow on phones |
| Edges that fade out | `css-alpha-masking` | Only fades edges |
| Fine lit borders | `css-border-gradient` | Quiet, not shiny |
| Shapes that melt together | `gooey-blob-system` | Never put text inside the filter |
| Drifting particles in one section | `ambient-section-particles` | Pause off screen |
| Globe | `cobejs` | Adds a library |
| Page that burns into the next | `paper-cinder-transition` | Only if fire belongs to the idea |

## Menu for the cursor

| Effect | Skill | Watch out |
|---|---|---|
| Light along card edges | `gradient-border-flashlight` | Needs a group of cards |
| Second picture under the pointer | `reveal-hover-effect` | Two pictures with the same crop |
| Soft trail that follows hand speed | `pointer-trail-emitter` | Behind the content, dark areas |
| Ripples through a photo | `shaders-cursor-ripples` | Extra library, not in every browser: needs a still version |
| Sparkling dot trail | `add-shader-cursor-trail` | Extra library, not in every browser: needs a still version |

Keep the normal cursor visible over links and text fields.

## Always in "Finished when"

- Right at 320, 390, 768, 1024, 1440 and 1920px, with no sideways scroll
- Works by keyboard with a clear focus ring; text contrast 4.5:1 or better
- Complete with reduced motion, without WebGL and without JavaScript
- First view within 2.5 seconds on a phone connection, nothing jumps, no console errors
- Every link opens a finished page; forms were tested with test details only
- Every item from "What makes it look expensive" is there, and no section looks plainer than the reference's
- Someone who knows the reference would not take this for its website: every fingerprint has been replaced
- No name, sentence, picture, artwork, figure or code from the reference is left
- `skills-log.md` is filled in
- The user gets a list of every placeholder still to fill, and of what couldn't be checked
