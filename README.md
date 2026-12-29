# website-to-prompt

A Claude Code skill. Give it a website address and it studies the site, then writes a complete prompt for building an **original** website with the same level of craft.

> analyse this website and make me a prompt based on it: example.com

## What you get

```
example-study/
  REBUILD-PROMPT.md     the prompt, ready to paste into a new session
  screens/              desktop and phone pictures of up to six pages
  first-screen/         a working first view, as proof of the look
```

The prompt covers the idea, design system, special pieces, every page, motion, the reference's real faults with fixes, and a checklist for "finished". It names the right skill at each building step, and stops twice so you can choose a first screen and approve the big moment.

The new website keeps the reference's richness: its craft, materials, light, depth and motion. The parts people recognise it by, such as the accent colour, the first view and the main illustration, are replaced. The brand, words, pictures and code are new. A small log of earlier prompts keeps two websites from coming out alike.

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
