# Scroll scenes

For every piece the scroll drives. Read it in stage 2 to describe the reference's scene, and in stages 3 and 5 to write the new one. How a film is made: `scenes-and-media.md`.

The method and the code patterns come from the skill `scrolltide-ai-studio` (its `patterns/` folder, MIT licence, © 2026 Scrolltide).

## The scroll sheet

Fill in one per scene. In the study, each value is measured or marked as a guess. In the prompt, the values belong to the **new** scene, never the reference's list copied over.

| Line | What to write |
|---|---|
| Sentence | What scrolling does, in one sentence |
| Kind | Film, layers, drawn line, reel, or live 3D |
| Length | How far the page scrolls while the scene stands still, in `svh`. The script prints it. Section height = this + 100 |
| Beats | A list of windows from 0 to 1, each with what happens in it, in order |
| Holds | The windows where the picture rests so that words can be read |
| Words | Which line shows in which window, and where it stands |
| Subject | Where the main thing is in the picture during each beat, so nothing covers it |
| Media | What must be made: number of frames or layers, size, weight, a wide and an upright version |
| Way out | How the scene hands over to the next section, and in which colour |
| Phone | Its own length, picture and beats |
| Reduced motion | What stands still and which picture is shown |

Beats look like this:

```
0.00-0.18  the shop door is closed, headline visible
0.18-0.45  the camera moves in, headline leaves
0.45-0.60  HOLD on the counter: price and button
0.60-1.00  the light goes out, the ground of the next section rises
```

## Which kind

| Kind | When | Pattern file | Watch out |
|---|---|---|---|
| Film | A camera moves, something turns or opens | `patterns/film.md` | Hundreds of pictures, often 8 to 18 MB. The first one loads alone, the rest later. Say the weight in the prompt |
| Layers | Depth from still pictures | `patterns/layers.md` | All layers are cut from one picture, or they drift apart |
| Drawn line | A route, a process, an order | `patterns/drawn.md` | The number beside it must agree with the line |
| Reel | 3 to 6 pictures to pass | `patterns/reel.md` | Stays an ordinary list for keyboard and screen reader |

Each one also needs `patterns/engine.md`. For live 3D and lit-up text, use the skills in the menu.

## The skill line for the prompt

Fill in the file name:

> **Big moment:** open the installed skill `scrolltide-ai-studio` and read only `patterns/engine.md` and `patterns/<kind>.md`. Take the mechanism. Ignore its colours, type, words and lengths and use the scroll sheet here. Don't open `library/`, don't use `house-style.md`, don't start from one of its builds and don't download its media. Keep a comment with "MIT, © 2026 Scrolltide" and the licence text beside any code you take.

If the skill isn't installed, the scroll sheet and the rules below are enough to build the scene.

**Why not the library:** its builds and media may be used for one's own and clients' websites, but not sold or shared as templates or prompts. Our prompts and the websites made from them may be sold. Its house style would also make every website look related. What its pages teach as ideas is in `ideas.md`.

## Rules to put in the prompt

- One loop moves everything on the page. Never two scroll libraries.
- The scene follows the scroll position, so it also runs backwards. No CSS `transition` on anything the scroll moves.
- The page keeps its normal scroll. Smoothing (Lenis) only if it is listed under Technology, and off with reduced motion.
- The section is tall and its content is `position: sticky`. No parent may have `overflow: hidden`, or it stops sticking; use `overflow-x: clip`.
- Heights in `svh`, so the phone's address bar doesn't shift the scene.
- One heavy scene on screen at a time, with a quiet section between two.
- Without JavaScript, the first picture and all words are there.
