# The structure of every prompt

Sections in this order. Leave out one that doesn't apply, and never leave a heading empty. Sections 6 to 11 carry the website, so give them the most room.

1. **Title and source.** What to build in one line, the reference address, the date studied, that **the level of craft, the materials and the kind of motion follow the reference**, which fingerprints were replaced, and that brand, words, people, pictures and numbers are the user's own.
2. **What is in this folder.** `screens/`, `xray/`, `proof/`: what each shows, what the pictures get wrong, how to start the proof.
3. **Before you build.** Read the project first. Up to five questions in one message, each with a suggested answer, the first being which pages. A short plan, then wait for yes. What not to copy, with the fingerprints named one by one. Never invent proof.
4. **How the skills work.** The rules below.
5. **The idea in one paragraph.** What the page feels like and what one thing it asks for.
6. **What makes it look expensive.** The 5 to 8 things, each with its screenshot and values. Then the choices: layout, medium, colours, fonts, big moment, cursor, page change. The direction sheet from `studio.md`: fixed, free, loud, quiet, rhythm. The two other first views from stage 3, in three lines each.
7. **How the reference is really built.** Half a page from the x-ray and the effect cards: what was made beforehand, how a picture is put together, what drives what, where it is weak. So the builder knows what to aim at.
8. **The scenes.** Order with one line each, then a full scene sheet per scene, with its scroll sheet (`scroll-scenes.md`) if the scroll drives it. The finish values for the whole website.
9. **Media list.** First the lock that every picture shares, then every file to be made, with the columns from `studio.md`, part 2: use, medium, how it is made, size, weight, wide and upright, who makes it, price if it costs credits, what is shown until then. Film with its shot words. For a real object **Make the main object real**, from `realism.md`: level, true size, parts, material values, light and lens, what will look fake first.
10. **The system.** From `engineering.md`, part 3, only what this website needs: page, scene engine with state, quality steps, loading order, forms and data, editing, security, going live, folders. One line for each thing left out on purpose.
11. **The build, step by step,** with a gate after every step. The table below, filled in.
12. **Design system.** Colour table with uses and contrast, type table with desktop and phone sizes, spacing, corners, easing, and the materials of the interface.
13. **Home page, top to bottom**, then **the other pages**. For each section: words, layout, states, phone.
14. **Motion sheet** (`studio.md`, part 3), one line for each movement, with what happens when it is interrupted. Then the rules: order, times. Leaving is quicker than arriving. The same kind of thing always takes the same time.
15. **Do better than the reference.** Real faults, each with its fix.
16. **Budgets.** Desktop and phone, with what the proof measured beside them.
17. **Finished when.** A checklist someone else could tick.

## Rules to put in section 4

> - Start each skill at its step, not all at the beginning. Too many at once pull the design apart.
> - **This prompt wins.** If a skill disagrees with its colours, materials, sizes, words or idea, follow the prompt. No skill may strip out light, depth or artwork as "decoration".
> - No skill may start a new interview or a new idea, or add a library that isn't listed here.
> - If a skill is missing, say so in one line and carry on with the description in this prompt.
> - Keep `skills-log.md`: skill, what it changed, where to see it. If it changed nothing, write "nothing, because".

Write each skill line like this, at the place where it's used:

> **Header:** start `progressive-blur`. Take the layered blur. Ignore its sizes and use the ones here.

## The build, step by step

Fill this in for the website. Drop a row that doesn't apply (no form, no data step). "Files" and "Gate" are written out with real names and numbers.

| Step | What happens | Files | Skills and what to take | Gate before going on |
|---|---|---|---|---|
| 0. Look | Run `proof/`, put it beside the reference's first view, name what carries both | none | none | The builder can say which parts of the proof stay |
| 1. Skeleton | All pages with final order, words, links and still pictures | pages, content | `modern-web-guidance:modern-web-guidance` (built-in features first), `landing-page-design` and `design:ux-copy` (a visitor's questions, no invented reviews) | Complete and good-looking without scripts, 320 to 1920px |
| 2. Colour, type, spacing | Fixed once | styles | `vectorlab-ux-skills:colour-palette`, `:typography`, `:spacing`: the method, values are here | Text side by side stands on the same lines, headlines on one line where they fit |
| 3. Big moment | Taken over from `proof/`, connected to the state | engine, state, tuning, first scene | chosen below | Frame time on a real phone. **STOP 1: the user sees it moving** |
| 4. Media | Every file of the media list made, compressed, noted | media | `realism.md` values, helpers from the list | Weights. **Before anything that costs credits: price and yes. Before any Blender scene: yes** |
| 5. Other scenes | One at a time, never two half finished | one module each | chosen below | Forwards, backwards, fast scroll, resize. Each beside its scene sheet |
| 6. Interface | The precise pieces between the scenes, buttons, menu, cursor | components | `emil-design-eng`, `choreograph`, `gestures` if something is dragged | Every state is there, by keyboard too |
| 7. Hand-overs | Scene to scene, page to page, open and close | engine, styles | `modern-web-guidance:modern-web-guidance` for view transitions | Never a hard jump; back button and focus work |
| 8. Data | Forms, storage, message, editing | server, content | `vectorlab-ux-skills:forms` | A test entry arrives, a wrong one doesn't, many quick ones are stopped, nothing typed is lost |
| 9. Phone | Its own camera, pictures and order | all | `mobile-native`, `vectorlab-ux-skills:viewports` | Real phone, thumb reach, no hover needed |
| 10. Break it | No graphics, reduced motion, slow line, long names, ten minutes open | all | `break-ui`, `fix-layout-shift`, `optimize-web-animations` | List of faults is empty |
| 11. Check | Access, sameness, originality, budgets | checks | `design:accessibility-review`, `audit-ai-design-slop`, `audit-reference-originality` | Every section as rich as the reference, and not a copy |
| 12. Judge | A fresh agent scores the sections beside the reference | none | `workflow-score-to-target` | 9 or more, no known fault. **STOP 2: the user** |
| 13. Go live | Preview address, checks again | config | none | **STOP 3: the user's yes for the real address** |

## Menu for special pieces

A starting point, not a limit. Look through the installed skills for a better fit, and read whichever you choose.

| Need | Skill | Watch out |
|---|---|---|
| Scene that plays with the scroll | `scroll-scrubbed-visual-sequence` | Must run backwards too |
| Film, layers, drawn line or sideways reel on the scroll | `scrolltide-ai-studio`, one file from `patterns/` | Code patterns only. Skill line and limits in `scroll-scenes.md` |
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
- Every gate was passed, and `checks/` can repeat what a script can check
- The page changes places: no two scenes in a row share light, distance and ground
- Every page change and every click moves smoothly
- Weights and frame times are within the budgets, measured on the finished website
- If there is a form: a test entry was followed to the person who reads it
- Every movement was interrupted on purpose, and the button and menu worked during all of it
- All pictures side by side look like one shoot, and each has a source and a licence
- A stranger said from the pictures alone what is sold and what to press
- Every scroll scene was looked at from start to end, forwards and backwards: something changes between stops or it is a planned hold, the subject stays in view, and the next section follows without a gap
- Every link opens a finished page; forms were tested with test details only
- Every item from "What makes it look expensive" is there, and no section looks plainer than the reference's
- Someone who knows the reference would not take this for its website: every fingerprint has been replaced
- No name, sentence, picture, artwork, figure or code from the reference is left
- `skills-log.md` is filled in
- The user gets a list of every placeholder still to fill, and of what couldn't be checked
