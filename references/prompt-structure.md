# The structure of every prompt

Sections in this order. Leave out one that doesn't apply, and never leave a heading empty. Sections 6 to 11 carry the website, so give them the most room.

1. **Title and source.** What to build **and for whom** in one line ("a website for machine shops that work from drawings"), **the way** (copy, same way or better, and what that means here), the reference address, the date studied, that **the level of craft, the materials and the kind of motion follow the reference**, which fingerprints were replaced (in a copy: what was drawn anew), and that brand, words, people, pictures and numbers are the user's own.
2. **What is in this folder.** `screens/`, `xray/`, `proof/`: what each shows, what the pictures get wrong, how to start the proof.
3. **Before you build.** The opening block below, then: read the project first. Up to five questions in one message, each with a suggested answer, the first being which pages. A short plan, then wait for yes. What not to copy, named one by one. Never invent proof.
4. **How the skills work.** The rules below.
5. **Who it is for, then the idea.** From `WHO.md`: the owner, their visitor and the moment they arrive, the one job of the website, what must be on it, what the owner swaps. Then in one paragraph what the page feels like, what the big moment proves to that visitor, and what one thing it asks for.
6. **What makes it look expensive.** The 5 to 8 things, each with its screenshot and values. Then the choices: layout, medium, colours, fonts, big moment, the touch set (background, page change, buttons, links, cursor or trail, scroll bar, sound or none) from `touch.md`. The direction sheet from `studio.md`: fixed, free, loud, quiet, rhythm. The two other first views from stage 3, in three lines each (a copy has none).
7. **How the reference is really built.** Half a page from the x-ray and the effect cards: what was made beforehand, how a picture is put together, what drives what, where it is weak. So the builder knows what to aim at.
8. **The scenes.** Order with one line each, then a full scene sheet per scene, with its scroll sheet (`scroll-scenes.md`) if the scroll drives it. The finish values for the whole website.
9. **Media list.** First the lock that every picture shares, then every file to be made, with the columns from `studio.md`, part 2: use, medium, how it is made, size, weight, wide and upright, who makes it, price if it costs credits, what is shown until then. Film with its shot words. For a real object **Make the main object real**, from `realism.md`: level, true size, parts, material values, light and lens, what will look fake first.
10. **The system.** From `engineering.md`, part 3, only what this website needs: page, scene engine with state, quality steps, loading order, forms and data, editing, security, going live, folders. One line for each thing left out on purpose.
11. **The build, step by step,** with a gate after every step. The table below, filled in.
12. **Design system.** The light the colours come from, then the colour table with share, uses and contrast, and what changes from scene to scene (`colour.md`), type table with desktop and phone sizes, spacing, corners, easing, and the materials of the interface.
13. **Home page, top to bottom**, then **the other pages**. For each section: words, layout, states, phone.
14. **Motion sheet** (`studio.md`, part 3), one line for each movement, with what happens when it is interrupted. Then how the words arrive, the one light effect, the gliding scroll with its file (`motion.md`), and the rules: order, times. Leaving is quicker than arriving. The same kind of thing always takes the same time.
15. **Do better than the reference.** Real faults, each with its fix.
16. **Budgets.** Desktop and phone, with what the proof measured beside them.
17. **Finished when.** A checklist someone else could tick.

## The opening block, in section 3

The builder reads the top most carefully and knows nothing of the study. So the most important things stand here, each said once:

> **Now:** what exists (empty folder, or which project, which versions). **Then:** what stands at the end.
> **Already decided:** the choices of the study that are not up for discussion, and what was tried and failed.
> **Work in:** these folders. **Don't touch:** those.
> **Ask first** before you: delete something, add a library or an outside service that isn't listed, spend money, publish.
> **Stop and report** after two failed attempts at the same fault. Don't try a third time the same way.
> **Done** means: the check was run and its result is quoted. "Should work" is not done.
> **Build all of it:** the richness in section 6 is the task, not decoration. Nothing beyond the plan.

Numbers instead of adjectives, wishes instead of long lists of bans, and no "as discussed". A rule that holds for every section says so.

## Rules to put in section 4

> - Start each skill at its step, not all at the beginning. Too many at once pull the design apart.
> - **This prompt wins.** If a skill disagrees with its colours, materials, sizes, words or idea, follow the prompt. No skill may strip out light, depth or artwork as "decoration".
> - The answers are in this plan. No skill may start a new interview, a new reference or a new idea, or add a library that isn't listed here.
> - If a skill is missing, say so in one line and carry on with the description in this prompt.
> - Keep `skills-log.md`: skill, what it changed, where to see it. If it changed nothing, write "nothing, because".

Write each skill line like this, at the place where it's used:

> **Header:** start `progressive-blur`. Take the layered blur. Ignore its sizes and use the ones here.

## The build, step by step

Fill this in for the website. Drop a row that doesn't apply (no form, no data step). The column "Always useful" holds what nearly every website needs; add what this one needs from `skills.md`. "Files" and "Gate" are written out with real names and numbers.

| Step | What happens | Files | Always useful | Gate before going on |
|---|---|---|---|---|
| 0. Look | Run `proof/`, put it beside the reference's first view, name what carries both | none | none | The builder can say which parts of the proof stay |
| 1. Skeleton | All pages with final order, words, links and still pictures | pages, content | `modern-web-guidance:modern-web-guidance` (built-in features first), `landing-page` (the visitor's doubts, where proof belongs; not its questions) and `design:ux-copy` (no invented reviews) | Complete and good-looking without scripts, 320 to 1920px |
| 2. Colour, type, spacing | Fixed once | styles | `vectorlab-ux-skills:colour-palette`, `:typography`, `:spacing`: the method, values are here. `impeccable` `layout` and `typeset`: reading order, few sizes (none of these for a copy) | The colours still work in grey, no neon over large areas. Text side by side stands on the same lines, headlines on one line where they fit |
| 3. Big moment | Taken over from `proof/`, connected to the state | engine, state, tuning, first scene | from `skills.md` | Frame time on a real phone. **STOP 1: the user sees it moving** |
| 4. Media | Every file of the media list made, compressed, noted | media | values from section 9 | Weights. **Before anything that costs credits: price and yes. Before any Blender scene: yes** |
| 5. Other scenes | One at a time, never two half finished | one module each | from `skills.md` | Forwards, backwards, fast scroll, resize. Each beside its scene sheet |
| 6. Interface | The precise pieces between the scenes, buttons, menu, cursor, scroll bar, sound switch | components | `emil-design-eng`, `choreograph`, `gestures` if something is dragged; `impeccable` `clarify` for labels and errors (not for a copy) | Every state is there, by keyboard too. Every line of the parts list is ticked |
| 7. Hand-overs | Scene to scene, page to page, open and close | engine, styles | `modern-web-guidance:modern-web-guidance` for view transitions | Never a hard jump; back button and focus work |
| 8. Data | Forms, storage, message, editing | server, content | `vectorlab-ux-skills:forms` | A test entry arrives, a wrong one doesn't, many quick ones are stopped, nothing typed is lost |
| 9. Phone | Its own camera, pictures and order | all | `mobile-native`, `vectorlab-ux-skills:viewports`, `impeccable` `adapt` (not for a copy) | Real phone, thumb reach, no hover needed |
| 10. Break it | No graphics, reduced motion, slow line, long names, ten minutes open | all | `break-ui`, `impeccable` `harden`, `fix-layout-shift`, `optimize-web-animations` | List of faults is empty |
| 11. Check | Access, sameness, originality, budgets | checks | `impeccable` `audit` with `detect` and `measure align`, `design:accessibility-review`, `audit-ai-design-slop`, `audit-reference-originality` (not for a copy) | No unexplained finding, desktop and phone. Every section as rich as the reference; same way and better: and not a copy |
| 12. Judge | Repair the heavy faults, then a fresh agent scores the sections beside the reference | none | `impeccable` `critique` first (not for a copy), then `workflow-score-to-target` | 9 or more, no known fault, and the marks of the chosen way (`ways.md`). **STOP 2: the user** |
| 13. Last polish | After the user's corrections: count every size, space, edge, shadow and grey on all pages, bring them down to the plan's own. Nothing new | styles, all pages | `impeccable` `polish` (not for a copy) | The count is no longer than the plan's tables. Same look beside the pictures of step 12, steps 10 and 11 passed again |
| 14. Go live | Preview address, checks again | config | none | **STOP 3: the user's yes for the real address** |

## Always in "Finished when"

- Right at 320, 390, 768, 1024, 1440 and 1920px, with no sideways scroll
- Works by keyboard with a clear focus ring; text contrast 4.5:1 or better
- One set of sizes, spaces, edges and shadows on all pages, counted after the last correction; `measure align` has no unexplained finding
- The menu is readable over every kind of section, and a form still works after going back and forward
- Short sentences stay on one line; where they can't, the break is chosen
- Complete with reduced motion, without WebGL and without JavaScript
- First view within 2.5 seconds on a phone connection, nothing jumps, no console errors
- Every gate was passed, and `checks/` can repeat what a script can check
- Every line of the parts list is ticked, or named as missing with the reason
- The marks of the chosen way are met, with the numbers beside them
- The page changes places: no two scenes in a row share light, distance and ground
- Every page change and every click moves smoothly
- The browser's standard scroll bar is nowhere to be seen (a copy: as in the reference), and keys, wheel and touch still scroll
- Colours were counted on the finished pages: no unexplained warning
- No music anywhere. Sound, if there is any, is natural, starts only after a press and stops when the tab is hidden
- Empty, wrong, sending, sent, offline and not found are designed; so are tab icon, share picture, selected text and the end of the page
- Weights and frame times are within the budgets, measured on the finished website
- If there is a form: a test entry was followed to the person who reads it
- Every movement was interrupted on purpose, and the button and menu worked during all of it
- All pictures side by side look like one shoot, and each has a source and a licence
- A stranger said from the pictures alone what is sold and what to press
- Every scroll scene was looked at from start to end, forwards and backwards: something changes between stops or it is a planned hold, the subject stays in view, and the next section follows without a gap
- Every link opens a finished page; forms were tested with test details only
- Every item from "What makes it look expensive" is there, and no section looks plainer than the reference's
- Same way and better: someone who knows the reference would not take this for its website, every fingerprint has been replaced
- No name, sentence, picture, artwork, figure or code from the reference is left (unless the website is the user's own)
- `skills-log.md` is filled in
- The user gets a list of every placeholder still to fill, and of what couldn't be checked
