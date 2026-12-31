# Art director, producer, motion developer

Three jobs, done one after another by the same hand. Each hands the next a finished sheet, never "make it cinematic".

Ideas from the open skills `website-art-director`, `creative-production-studio` and `website-motion-developer` (tatesocha/design-skills, MIT licence, © 2026 design-skills contributors). The words here are ours. They needn't be installed; don't name them in a prompt.

## 1. Art director: a look that carries the whole page (stage 3)

A first view can be lovely and the rest impossible to build in the same look. So the **two strongest** of the three first views each get three pictures, with the same real words:

1. the first view
2. **the fullest section:** prices, a table, a list, the form
3. the first view on a phone, composed anew, not squeezed

Choose after seeing all three. A look that only works in picture 1 loses.

**Direction sheet** for the chosen one:

| Line | What to write |
|---|---|
| In one sentence | The look, and how it helps this visitor understand this business |
| Fixed | Colours, type roles, grid, picture language (subject, light, lens, crop) |
| Free | What the builder may decide |
| Loud | The one signature moment |
| Quiet | What stays completely still, by name |
| Rhythm | Every section as full or empty, dark or light, wide or narrow. Never three alike in a row |

### The words

Read every heading aloud together with its line and its button. Then:

- **Swap test.** Put a competitor's name on it. Still true? Then add the thing, the action or the result that only this business has.
- No pairs of clever half sentences ("See it. Know it."), and no two neighbours saying the same.
- A sample, a wish or a plan never reads like a result.
- Plain buttons, prices and menu words stay plain. They needn't be special.

**A stranger.** Give a fresh agent the pictures only, not the plan: what is sold, to whom, what would you press, what here is proven and what is only an example? Write our answers down **first**, then compare. Wrong answer: change the page, not the question.

## 2. Producer: every file looks like the same shoot (stages 3 and 4)

**Lock before making anything,** once for the whole website: subject and its details, colours, lens, camera height, direction and warmth of the light, true sizes. Every prompt for a picture, Blender file and photo choice repeats the lock word for word.

**Start from the place, not from the picture.** Each line of the media list also says:

| Column | Meaning |
|---|---|
| ID | `kiln-hero-wide-v1`. A new crop or a new version is a new ID |
| Place and crop | Where it stands on desktop and phone, and which part stays empty for words |
| True or invented | A real product, place or person, or an illustration. An invented one is never shown as proof |
| Rights | Source, licence, what it allows. **Unknown means not used** |
| Good when | One thing to check by eye: "the handle is whole", "left third is empty" |
| Tries | How many at most, and the price of each |
| State | planned, try, chosen, blocked |
| Text for screen readers | What it shows, or empty if it is only mood |

**The cheapest way that is good enough:** what the user already has, then free film or a free photo, then drawn live in code, then a paid picture, then paid film. Blender only when none of these can show it, and only after the user's yes.

**One sheet first.** Small versions of all pictures side by side. Cover the names: one shoot? The one that falls out is made again, before anything is made large. A paid try that hangs is looked up, never simply sent again: it may have been charged. Yes to a look is not yes to a price.

**Sound:** only if the subject has one: fire, water, a latch, paper. The sounds of the place, not a tune. Off until the visitor presses, with a switch that stays in view, silent when the tab is hidden, and nothing is lost without it. Same rights line as a picture.

## 3. Motion developer: what happens when someone interferes (stages 3 to 5)

**Everything is readable at rest.** Build the finished state first, then let movement lead to it. Words never wait for an animation. If the script fails, the page simply stands there, complete.

**Motion sheet,** one line for each movement on the page. Scroll scenes keep their own scroll sheet and get only a line here.

| Column | Meaning |
|---|---|
| ID and place | `menu-open`, header |
| Why | What it explains, or which look it carries. No reason: leave it out |
| Starts with | Scroll, press, pointer, arrival |
| From, to | Both states, in values |
| Time and easing | Or the stretch of scroll |
| **Interrupted** | Pressed again halfway, scrolled back, left early: it turns round **from where it is**, never from the start |
| Phone | The same, simpler or none |
| Reduced motion | What stands there instead |
| File missing | What stands there instead |

One movement is loud. Things people use often answer at once and do nothing more.

**Try it on purpose:** press five times quickly · scroll up in the middle · turn the phone · go away and come back with the back button · hide the tab for a minute · hold a file back · walk through by keyboard while it moves. The button and the menu must work during all of it.

Found this way on our first proof, which had passed every other check: a second choice restarted the colour halfway, and turning the phone threw the visitor out of a scroll scene. Remember the **progress** of a scene, not its pixels, and set the scroll again after a change of size.
