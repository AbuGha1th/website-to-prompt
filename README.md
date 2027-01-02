# website-to-prompt

A Claude Code skill. Give it a website address. It takes the site apart the way a full-stack developer would, proves the hardest part of a new one, and writes a complete build plan, in one of three ways. It knows 103 other skills and names the right ones at the step where each one helps.

Made by **[Last Detail](https://lastdetail.dev)**. See our websites at **[lastdetail.dev](https://lastdetail.dev)**.

> analyse this website and make me a prompt based on it: example.com

## Three ways

| Say | You get |
|---|---|
| "copy example.com" | The same build, sizes and movement, measured beside the original. Names, words, pictures and code are replaced unless the website is yours |
| "recreate example.com" | An original website of the same kind and level. This is the default |
| "make it better than example.com" | The same level first, then beyond it, with a list of victories that have to be proved |

## How it works

1. **Take apart.** Pictures of every important page and scroll scene, and an x-ray of what is really running: libraries, graphics work, file weights, loading order.
2. **Explain.** Why it looks expensive, how each special effect is done, and its real faults.
3. **Design.** Our own idea, scene by scene, with three different first views to choose from.
4. **Prove.** The part most likely to fail is built and running, then scored by a judge who hasn't seen the work.
5. **Write.** A build plan in steps, each with a check it must pass.

## What you get

```
example-study/
  REBUILD-PROMPT.md     the build plan, ready to paste into a new session
  screens/              desktop and phone pictures of pages, states and scroll scenes
  xray/                 how the reference is built, measured
  WHO.md                who the new website is for, and the evidence
  proof/                the hardest part of the new website, running
```

**A website somebody needs.** The skill asks who it is for, at most three short questions. If you don't know, it looks for a trade that really needs a website in this style, opens real websites of such firms, scores the best three and says how sure it is. You can also ask only that: "who would use a website like this?"

Except in a close copy, the new website keeps the reference's richness: its craft, materials, light, depth and motion. The parts people recognise it by are replaced. The brand, words, pictures and code are new. A small log of earlier prompts keeps two websites from coming out alike.

The `effects/` folder holds a small library of finished effects: backgrounds, page changes, buttons, links, cursors, scroll bars, nature sounds (no music) and colour palettes. See it running: `cd effects && python3 -m http.server 8964`, then open http://localhost:8964. `node scripts/pick.mjs` draws a set that suits a style.

**Film and photos first.** The main object comes from real film, photos or live drawing in the browser. Blender is the last resort, and the skill asks you before it uses it. The same goes for pictures or film that cost money.

## Install

Needs [Claude Code](https://claude.com/claude-code), Node 18 or newer, and ffmpeg. Made on a Mac; the scripts should also run on Linux, but that hasn't been tested.

```bash
git clone https://github.com/AbuGha1th/website-to-prompt ~/.claude/skills/website-to-prompt
cd ~/.claude/skills/website-to-prompt
npm install && npx playwright-core install chromium
```

Start a new session and type `/website-to-prompt` with an address, or just ask in your own words.

## Other skills

The prompts call other people's skills by name, each at the step where it helps. There are 103 of them, and one prompt uses only the few that fit. `references/skills.md` lists most of them with what to take and what to leave; the basic ones stand in the build table in `references/prompt-structure.md`. They aren't included here. Without them it still works: the missing ones are skipped and the description in the prompt is used instead.

## Fair use

It takes the level of craft, not the content. A close copy of somebody else's website is for learning and private use. The prompts forbid copying names, words, pictures, logos and code, and forbid invented reviews or numbers. The study only looks: it sends no forms and creates no accounts. Screenshots can contain other people's work and private details, so keep them to yourself.

## License

[MIT](LICENSE), © 2026 [Last Detail](https://lastdetail.dev). Use it, change it and share it, for paid work too. Keep the copyright line in every copy you pass on. The other skills have their own licences.
