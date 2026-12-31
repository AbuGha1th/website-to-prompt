# How the main object becomes real

Read this in stage 3 when the main object is something people could touch. The prompt gets its own section **Make the main object real** with the values for this website.

**Why it exists:** the first websites built from these prompts fell short on one thing, the main object: trees that were plain cones, a house like plastic, an odd tooth. The layout and the ideas were good. The cause was the method. An object that is only calculated in a shader gets smooth skin, even colour and guessed light.

**Real film and photos come first.** They are real already, and a change takes minutes. Blender can look just as good, but one small change means rendering every picture again, and two whole websites lost most of their time to that. So it is the last resort, **and only after the user says yes**.

---

## 1. How much is needed?

Choose one of three levels and name it in the prompt:

| Level | For | What is made |
|---|---|---|
| **Full** | Food, glass, metal, cloth, machines seen very close. The material sells the website | Real film or a photo sequence of the main object. With the user's yes: rendered pictures or a detailed model |
| **A little** | One thing looks weak when it is calculated: a tree, a boat, a kettle | One to three photos, cut out, or one finished model with a free licence. The rest stays live |
| **None** | Paper, painted wood, drawn or toy-like things, water, sky, light | Nothing. Use sections 2, 3 and 5 for the live scene |

When unsure, take the smaller level and let the judge decide.

### The four ways

Go down the table and stop at the first one that works.

| Way | When | What it costs |
|---|---|---|
| **A. Real film or photos, moved by the scroll** | The camera path is fixed, and the material matters most: glass, fruit, metal, cloth, food, landscape, a room | The film chapter in `scenes-and-media.md`. Free licence, or the user's own; paid film needs a yes to the price |
| **B. A real model, live in the browser** | The visitor turns it, takes it apart or changes its colour | GLB up to about 3 MB with textures. Take a finished one with a free licence (CC0 or CC BY, noted in `CREDITS.md`). Baking light or building one in Blender: ask first. Three.js is allowed for this |
| **C. Live shader** | Water, sky, fog, sand, particles, light, and everything drawn or painted on purpose | Stays as in the example |
| **D. Rendered pictures from Blender, moved by the scroll. Last resort, ask first** | A, B and C can't show the main object | 1440px WebP with see-through ground: 64 to 106 KB each, 960px: 44 to 57 KB **(measured on two scenes)**. 48 to 90 pictures per scene |

**Mixing is normal and usually best:** the object from A or B, the ground and air from C, the words in HTML. When the prompt lets the hand change something in a scene from way A, use a second short sequence or separate layers. Never drop the interaction.

Budget for ways A and D: the first picture shows within 2 seconds. Load every 8th picture first, then fill in. Phones get 960px and every second picture. A home page with sequences may weigh up to 8 MB, but only 1.5 MB before the first scroll. This replaces a smaller budget in the prompt.

---

## 2. Before you make it

1. **Collect six real photographs** of the thing: whole, close, from the side, edge, worn place, in this kind of light. Look only, publish none.
2. **Write down five things** you didn't know before looking. An olive has pale dots, a dull bloom, a small dent at the stalk and a pointed tip, and it ripens from one end. Those five make it real.
3. **Write its true size in millimetres.** Draw or build it in that proportion, one unit for all parts.

---

## 3. Order of work

Never change this order. Texture can't save a wrong outline.

1. **Outline.** Render it black on white. Does a stranger know what it is? If not, go back.
2. **Parts.** What is joined in reality is a separate piece with a gap, a seam, a screw or a stitch. Things have a thickness, also paper, leaves and glass.
3. **Edges.** `soften()` on everything made by hand or machine: 0.2 to 2mm. An edge without a highlight looks cut out.
4. **Material.** Colour, roughness and surface all vary, in three sizes: large stains, middle spots, fine grain. Metal is only metal at 1, everything else at 0.
5. **Use.** Hands polish, corners chip, dust lies in seams. Quietly, where it would really happen.
6. **Neighbours.** Nothing repeats exactly. Each copy gets its own size, turn, colour and one flaw.
7. **Light.** One main light with a clear direction. Real light all around it, weak. Everything else only if something is missing.
8. **Lens.** 65 to 100mm, f/2 to f/5.6. Focus on the front edge of the object.

---

## 4. The Blender starter, only after a yes

`scripts/blender/start.py` has the parts everybody needs: scene, real light, soft lamps, camera, a material that varies, soft edges, a floor that keeps only the shadow, and a loop for many pictures that can be stopped and continued. `scripts/blender/example.py` uses it.

```bash
blender -b --factory-startup --python <skill>/scripts/blender/example.py -- out
cwebp -q 72 -alpha_q 90 out/000.png -o 000.webp
```

Copy it into the project. Work at 25% size and 16 samples until the outline, light and lens are right, then 96 samples. A big sequence is rendered in the background, in parts.

**Faults that came up while it was tested:**

- Two strong lamps give two shadows. It looks cheap at once. Keep one.
- The film look makes colours paler. Start with a darker, stronger colour than the one you want, and check it on the page colour.
- A drop or bowl made of two shapes shows a dark ring where they meet. Turn it from one outline.
- Bumps that are too strong turn skin into leather. Halve them, look, halve them again.
- Too many stripes on a leaf look like a comb. Real veins are nearly invisible.

---

## 5. Judge it before the page is built around it

Photograph the object at the real size on the page, and one part at double size. Then ask a **fresh agent that hasn't seen the work**, with this:

> You are a strict judge of product pictures. You haven't seen this before. Compare it with the six photographs. Give 0 to 2 for each: outline, material, detail up close, light and contact with the ground, finish. Name every fault: where, what, how to fix it, the most costly first. Then say in three lines what would make it a 9. Don't soften the numbers.

- Change **one** thing per round, same camera. Keep the before and after pictures.
- **Go on until it has 9.** Never raise the number instead of the work.
- Three rounds without progress: the way is wrong. Go back to the outline, choose A instead of C, or use a free scan (CC0 only, noted in `CREDITS.md`). Still not? Then ask about D.

**Then put it beside the reference.** Would the picture hold if the page had no words? If not, it isn't finished.
