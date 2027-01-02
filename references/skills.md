# The helpers: which skill, when, for what

Other people's skills, sorted by need. Opened in stage 3, used in the prompt at the step where they help. Every one of these was read; many more are installed and were left out because they are weak, dated or bring their own look.

**How to choose**

1. Go down the scene sheets and the parts list. For each thing that is hard to build, look for the **one** best helper here. Easy things need none.
2. **Use them generously, but each at its place:** the ones in the build table, plus one for every hard part, usually five to ten more and seldom more than three in one step. Two that do the same job never stand in one plan.
3. It must fit the material of the website. Glass over a paper website is wrong, however good the glass is.
4. Open its file and read it before you name it. Skills change. Look at its helper files too: often they hold the real value.
5. Not installed, or needs something the website doesn't have? Write the method into the prompt in two sentences instead.
6. Nothing fits? Search the list of installed skills by what the thing *does* ("refract", "stagger", "peel"), read the find, and judge it: working code or exact values, or only advice?

**Nearly all bring their own colours, fonts and subject.** Take the mechanism, leave the look. Never take over the demo picture, page or words.

**Two dependencies decide a lot.** "3D" below means Three.js: only if the website has a live scene anyway. "React" means a React project. Nobody adds either of them for a button.

## By the way you work

| Way | Always | Beside it |
|---|---|---|
| Copy | `replica-diff` for a second look at the layout of single sections (`imgdiff.py`, both at the same size and state) | `replica-recon` if the thing is an app with accounts and flows: its list of screens and states. Leave its rules on scope and its folders |
| Same way | `audit-reference-originality` at the end | `ui-research` in stage 2 |
| Better | `ui-research`: four to six websites that solve the weakest scene well; `workflow-score-to-target`: the lowest point first | `replica-entrepreneur` if the reference sells a product with public reviews |

A copy never runs `audit-reference-originality` or `vectorlab-ux-skills:typography` (its smallest sizes and line heights would overrule the reference), `emil-design-eng` must not change times that were measured on the reference, and `audit-ai-design-slop` takes nothing away from it.

## One helper that comes back: `impeccable`

The others solve one thing once. This one looks after the whole and returns at several steps, each time with **one** of its commands. Write it into the prompt like that, never as "use impeccable".

| Where | Command | Take | Leave |
|---|---|---|---|
| Stage 3, and build step 2 | `layout`, `typeset` | What is read first, what belongs together, one short row of sizes | Its choice of fonts. The values of the plan stay |
| Step 6, interface | `craft-floor.md`, `clarify` | Every state of every control; labels and errors that say what to do | Changing facts, prices or the voice |
| Step 9, phone | `adapt` | What is put in another order, what goes, what the thumb reaches | Making the big moment smaller only because it is a phone |
| Step 10, break it | `harden` | Long names, no connection, pressed twice, back and forward in a form | Languages the website doesn't have |
| Step 11, check | `audit`, `detect`, `measure align` | The list of faults with file and line | Its marks: they are not our marks |
| Stage 4, and step 12 before the judge | `critique` | Faults by weight, P0 and P1 first | The score, the questions at the end |
| Stage 4, and step 13 after the user's corrections | `polish` | **One set** of sizes, spaces, edges, shadows and greys for all pages | Every new idea |

**Copy:** only `harden`, `audit`, `detect` and `measure align`. Nothing that changes a look measured on the reference.

**How to start it.** `impeccable polish <address or file>`; the two tools are in its folder: `scripts/impeccable measure align <address>` and `scripts/impeccable detect --json <address> --viewport 390x844`. Say with it: "The brief is this plan. No interview, no PRODUCT.md or DESIGN.md, no new look. Scenes, light and depth stay." For `critique` add "delegated read-only run, skip the questions".

**Why `polish` stands after the corrections:** ten small wishes, each done well, leave ten sizes of title, five shadows and three left edges behind. Nobody sees which one is wrong, only that the website "feels a bit off". So count them on the finished pages first, with every value and where it stands, and bring them down to the plan's own few. Then look at three places that are always forgotten: the menu over every kind of section, the form after going back a step, and short sentences that break badly (put the second sentence or the link on a line of its own, on purpose).

A clean measurement proves no beauty. It only leaves the judge free to look at what matters.

## Taking apart, designing, writing (stages 1 to 5)

| Need | Skill | Take | Leave |
|---|---|---|---|
| Long pages with empty stretches in the picture | `stitched-full-page-capture` | How it warms up and settles a page | Its article files |
| The right word for a movement | `animation-vocabulary` | Terms for the motion sheet | |
| Is an effect the trick or only its staging? | `web-technique-to-skill` | The one-sentence mechanism | Packing, commits |
| Story told by scrolling | `nateherk-design:scroll-craft` | Curve of feeling, one peak, check for dead scroll | Interview, paid pictures, bans |
| A page with subscription prices | `pricing-page` | Order of plans, phone layout, common questions | Its interview, invented savings. Not for a shop with goods |
| Software shown at work | `product-proof-saas` | A demo with fixed sample data, every state | Pale blue look |
| Booking | `editorial-service-booking` | The states: slot gone, choice kept | Ivory look |
| Security, companies, approvals | `operational-enterprise-ai` | What must be explained | Dark look |
| Parts of an app inside the website | `21st:21st` | Find one component, look at how it is built | Its colours. Needs an account; publish nothing |
| **The finished plan** | `prompt-master:prompt-master` | Its list of prompt faults and the template for coding agents: read the plan against them once, before it is delivered | Its three questions, its output form, its shortening. Never cut scenes, values or states to save words |

## Scenes and scroll (steps 3 to 5)

Real film and photos come first (`scenes-and-media.md`). Everything here gets the softened scroll value from `motion.md`: several of these follow the raw wheel in their own code.

| Need | Skill | Take | Watch out |
|---|---|---|---|
| Film or picture row on the scroll | `scroll-scrubbed-visual-sequence` | Loading, still picture, dropped old requests | Softened value; must run backwards |
| A long story in beats | `scroll-world-storytelling` | The list of beats | Its film demo jumps; how to encode film stands in `scenes-and-media.md` |
| Walk into a place | `motionsites-web-builder:walk-in` | `scrub.md`: decoded pictures, one time value | Needs film of a place |
| Layers, drawn line, sideways reel | `scrolltide-ai-studio` | One file from `patterns/` | Limits in `scroll-scenes.md` |
| Chapters that move sideways | `horizontal-scroll-scenes` | Rest and travel times, table of faults | Phone needs its own plan |
| One 3D world through all chapters | `build-threejs-scroll-worlds` | `scroll-conductor.js`, budgets | 3D, the biggest job here |
| Camera trip through a finished 3D scene | `scroll-3d-scene-tour` | Stops the camera really reaches, focal lengths | 3D, blur is slow on phones |
| One thing turns into another between scenes | `scroll-scrubbed-object-handoff` | Phases, measured places | 3D, cut-out artwork |
| Page tears, burns or dissolves into the next along a ragged edge | `paper-cinder-transition` | The ragged front in one pass | 3D. Embers only if fire belongs to the idea |
| Many moving parts on one page | `gsap` | Cleaning up, new measuring after pictures load | Only basics. **One** motion engine: not beside `glide.js` or CSS timelines that do the same |
| The same as one full kit | `cinematic-gsap-lenis-motion-system` | Values for softened scroll and text | GSAP and Lenis. Its pictures travel further than their spare edge: give them more edge |
| Object to pick up and turn | `3d-orbit-inspect-demo` | The whole handling, times, keyboard | 3D |
| Depth when the pointer moves | `add-mouse-driven-orbit` | Damping, small angles | 3D, nothing on touch |
| Photo that takes light from the pointer | `relight-painted-surfaces` | Code and the script for the light maps | 3D, needs three extra maps |
| Photo that ripples on a click | `create-photo-grid-ripples` | Wave of 860 ms | 3D |
| Surface that falls into grains | `hover-particle-dissolve` | How the grains sit on the shape | 3D, plan the touch |
| Object is scanned into being | `build-wireframe-scan-reveal` | Wire first, then surface | 3D, seen often: only if it is about building or measuring |
| Plan folds up into a room | `3d-floorplan-intro` | Hinges, shadows | 3D, needs a finished room, can be skipped |
| Globe | `cobejs` | Small and light | Adds a library |

**Nature and materials, all 3D and all heavy on phones:**

| Need | Skill |
|---|---|
| Open sea · harbour at night · under water | `3d-ultra-realistic-water` · `3d-harbour-water` · `3d-underwater-god-rays` |
| Rain, storm, lying snow · fine flakes near the lens | `threejs-weather` · `render-depth-snow` |
| Land and grass · sky with fitting light · shafts of light | `threejs-landscape` · `3d-sky-background` · `3d-sky-rays` |
| A lit background behind words | `light-threejs-backgrounds` |
| Cloth · paper · wood | `3d-cloth-material` · `3d-paper-material` · `3d-wood-material` |
| Photo textures that stay sharp | `3d-high-resolution-textures` |
| Drops on the lens (falling rain: `threejs-weather` leads; drops only on buttons: `rain-on-controls`) | `build-lens-raindrops` |
| Seal of wax | `sculpt-wax-seals` |
| Real focal length and depth of field | `control-camera-lenses` |

## Surfaces and controls (step 6)

First look in `effects/` (`touch.md`): its glass button, links and cursors need no library.

**Glass that really bends the picture.** Only over a live scene the page draws itself: the glass reads that scene as a texture and can't read ordinary HTML. Words and buttons stay real HTML above it, and without graphics there is a plain translucent fill. Choose **one**, and let all glass on the page read the same picture of the scene:

| Need | Skill | Take | Watch out |
|---|---|---|---|
| Dark controls over a bright or busy scene | `black-liquid-glass` | `control-lens.glsl`, menu that grows from its button's corner | The ink drops are for loud websites only |
| Clear, wet glass | `refract-rain-glass` | `lens.glsl`, the pair of highlights | Made for four pills and one panel |
| A panel to drag | `refract-liquid-glass` | Bending formula, spring | |
| *With one of them:* the press | `shade-glass-button-press` | Dent and wave on letting go | Not a button by itself |
| *With one of them:* rain that runs off buttons | `rain-on-controls` | Hits and running drops | The same code as `water.glsl` in `refract-rain-glass`: never both |

**Edges and frames.** One kind per website:

| Need | Skill | Take | Watch out |
|---|---|---|---|
| A finer edge on one important surface | `css-border-gradient` | Both patterns, 1px, opacity under 0.4 | Its violet. The page's own light sets the angle. Never on everything |
| A light that runs over a group of cards | `gradient-border-flashlight` | Neighbours light up too | Common by now: only if light is the material |
| Metal edge | `liquid-metal-border` | Silver setting | React, metal websites only |
| Cut corners | `corner-diagonals` | Cuts of 8, 14, 24px | The focus ring is cut off too: draw it inside. Machines and technology only |
| Quiet guide lines · technical frame | `container-lines` · `framed-grid-layout` | Line and square sizes | Seen often. One of the two |
| Shadows on a light, flat page | `beautiful-shadows` | Three layers | |
| Content melting away under the header | `progressive-blur` | The layers | Short strip, slow on phones |

**Words, icons, pictures:**

| Need | Skill | Take | Watch out |
|---|---|---|---|
| Buttons with only a sign | `vectorlab-ux-skills:icon-buttons` | A name on hover **and** on keyboard focus, `aria-label`, 44px square | Only signs everyone knows. The main button keeps its words |
| Headline word by word | `staggered-word-reveal` | 0.07 s apart | One headline. `motion.md` goes first |
| The same with GSAP | `masked-reveal` | Mask | Test it: words may stay displaced |
| One sentence that lights up on the scroll | `scroll-scrubbed-word-reveal` | The formula, links stay links | Once per website |
| Second picture under the pointer | `reveal-hover-effect` | Code, 260px | Two pictures with the same crop |
| Drawing under a painting | `reveal-ink-on-hover` | Keyboard and touch version | |
| Brush lettering as real artwork | `ink-brush-heading` | Cutting out the ink | Needs a picture generator: price first |
| Drawing that is painted in once | `paint-ink-on-scroll` | Order of arrival, drying | Transparent drawing |
| Dust in one section | `ambient-section-particles` | Pausing off screen | Dust or pollen, never confetti |
| Trail that follows the hand | `pointer-trail-emitter` | Even spacing at any speed | Dark areas, behind the words |
| Row that runs on | `marquee-loop` | | Nothing people must read |
| Something to drag or swipe | `gestures` | One to one, speed on letting go | |
| Several things that move together | `choreograph` | Who leads, who follows | |

**If the project is built with Tailwind** (and only then): `tailwindcss`. Look up the version first, its setup is the one of version 3. Take how classes are kept in order, and that names put together in code go missing in the finished build. Leave its indigo and grey. The plan's colours, sizes and spacing go into the theme first, so nobody reaches for the ready-made ones. For a new website plain CSS with variables is enough.

## Finishing (steps 9 to 14)

The build table names the ones nearly every website needs. More, when there is a reason:

| Need | Skill | Take | Leave |
|---|---|---|---|
| Movement that stutters or can't be interrupted | `improve-animations` | "interrupt" and "performance" | "remove" |
| Flows with a form or shop | `replica-test` | Numbered cases: goes well, edge, goes wrong. Made from the parts list | Its app folders |
| Names left over from the reference | `replica-brand` | `sweep.py` over the finished files | Name finding |
| Texts of errors, buttons, empty places | `vectorlab-ux-skills:errors`, `:verbs`, `:labels` | The rules | |
| Waiting | `vectorlab-ux-skills:loaders` | Which kind at which waiting time | |
| Found by search engines | `marketing:seo-audit` | Lists for the page and the technology | Interview, keyword tools |

All rules of the `vectorlab-ux-skills` are made for apps. They check controls, forms and words, never the scenes, the big type or the glass.

## When two disagree

- **The plan wins,** then the measured reference, then the skill.
- Small controls: `emil-design-eng` sets the times. Scenes and groups: the motion sheet and `choreograph`.
- Skills that take away (`audit-ai-design-slop`) remove only what fails a named check, never richness.
- `break-ui` stops after its report: write "+ fix" behind it. Skills that begin with questions get "the answers are in this plan".
- Some skills can only be started by the user typing their name (`disable-model-invocation: true` at the top of the file). Then write the method into the plan instead of the name.
