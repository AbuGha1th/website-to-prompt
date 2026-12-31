# website-to-prompt

A Claude Code skill. Give it a website address. It takes the site apart the way a full-stack developer would, proves the hardest part of a new one, and writes a complete build plan for an **original** website with the same level of craft.

> analyse this website and make me a prompt based on it: example.com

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
  proof/                the hardest part of the new website, running
```

The new website keeps the reference's richness: its craft, materials, light, depth and motion. The parts people recognise it by are replaced. The brand, words, pictures and code are new. A small log of earlier prompts keeps two websites from coming out alike.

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

The prompts call other people's skills by name, such as `impeccable`, `ui-research` and `emil-design-eng`. They aren't included here. Without them it still works: the missing ones are skipped and the description in the prompt is used instead.

## Fair use

It takes the level of craft, not the content or the parts a website is known for. The prompts forbid copying names, words, pictures, logos and code, and forbid invented reviews or numbers. The study only looks: it sends no forms and creates no accounts. Screenshots can contain other people's work and private details, so keep them to yourself.

## License

MIT
