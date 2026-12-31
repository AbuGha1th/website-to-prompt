import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Uses this skill's own playwright-core (npm install), or borrows one from another installed skill on a Mac.
export async function browserParts() {
  try { return { chromium: (await import('playwright-core')).chromium }; } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
  const list = d => { try { return fs.readdirSync(d); } catch { return []; } };
  const skills = path.join(os.homedir(), '.claude/skills'), cache = path.join(os.homedir(), 'Library/Caches/ms-playwright');
  const home = list(skills).flatMap(d => [path.join(skills, d), path.join(skills, d, 'engine')]).find(d => fs.existsSync(path.join(d, 'node_modules/playwright-core')));
  const exe = list(cache).filter(d => /^chromium-\d+$/.test(d)).sort((a, b) => b.split('-')[1] - a.split('-')[1])
    .map(d => path.join(cache, d, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')).find(f => fs.existsSync(f));
  if (!home || !exe) throw new Error('Browser missing. In the skill folder run: npm install && npx playwright-core install chromium');
  return { chromium: createRequire(path.join(home, 'x.js'))('playwright-core').chromium, executablePath: exe };
}

export const TRACKERS = /googletagmanager|google-analytics|doubleclick|facebook|hotjar|clarity\.ms|segment\.(io|com)|mixpanel|posthog|linkedin|tiktok|bing\.com/;
