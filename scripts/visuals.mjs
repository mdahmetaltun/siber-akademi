#!/usr/bin/env node
/* Görsel anlatımları video ve afişe çevirir: aynı SVG sahneleri kare kare çizip
   ffmpeg ile H.264 MP4'e kodlar. Üretilenler public/media altına yazılır;
   ders sayfaları "Videoyu izle" düğmesini manifest.json'dan alır.

   Kullanım:
     npm run visuals -- --list
     npm run visuals                         (hepsi, TR + EN)
     npm run visuals -- --only kesisme,faktorler --lang tr
     npm run visuals -- --fps 24 --width 1600 --height 900 --no-posters
*/
import { spawn, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLIPS = path.join(ROOT, 'public/media/clips');
const POSTERS = path.join(ROOT, 'public/media/posters');
const MANIFEST = path.join(CLIPS, 'manifest.json');
const FFMPEG = process.env.FFMPEG_PATH || 'ffmpeg';

const argv = process.argv.slice(2);
const flag = name => { const i = argv.indexOf('--' + name); return i >= 0 && (argv[i + 1] === undefined || argv[i + 1].startsWith('--')) ? true : i >= 0 ? argv[i + 1] : undefined; };
const has = name => argv.includes('--' + name);

const { SCENES, PLACEMENT } = await import('../src/visuals/catalog.js');
const sceneIds = Object.keys(SCENES);
const where = Object.fromEntries(sceneIds.map(id => [id, []]));
for (const [mod, map] of Object.entries(PLACEMENT)) for (const [lesson, id] of Object.entries(map)) where[id]?.push(`${mod}:${lesson}`);

if (has('list')) {
  console.log('Mevcut görsel sahneler:');
  for (const id of sceneIds) {
    const s = SCENES[id];
    console.log(`  ${id.padEnd(16)} ${(s.dur / 1000).toFixed(0).padStart(2)}s  ${where[id].join(', ').padEnd(18)} ${s.title[0]} / ${s.title[1]}`);
  }
  process.exit(0);
}

const fps = Math.max(5, Math.min(60, Number(flag('fps') ?? 20)));
const width = Math.max(640, Number(flag('width') ?? 1280));
const height = Math.max(360, Number(flag('height') ?? 720));
const langArg = String(flag('lang') ?? 'all').toLowerCase();
const langs = langArg === 'tr' ? ['tr'] : langArg === 'en' ? ['en'] : ['tr', 'en'];
const only = typeof flag('only') === 'string' ? flag('only').split(',').map(s => s.trim()).filter(Boolean) : null;
const wantPosters = !has('no-posters');
if (langArg !== 'tr' && langArg !== 'en' && langArg !== 'all') throw new Error('--lang tr|en|all olmalı');
if (only) {
  const unknown = only.filter(id => !SCENES[id]);
  if (unknown.length) throw new Error('Bilinmeyen görsel: ' + unknown.join(', ') + '\nGeçerli: ' + sceneIds.join(', '));
}
const ids = only || sceneIds;

/* ffmpeg ve Chrome/Chromium */
const probe = spawnSync(FFMPEG, ['-version'], { stdio: 'ignore' });
if (probe.error || probe.status !== 0) throw new Error('ffmpeg bulunamadı. FFMPEG_PATH=/tam/yol/ffmpeg ayarlayın.');
const chromeCandidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
].filter(Boolean);
const chrome = chromeCandidates.find(p => existsSync(p));
if (!chrome) throw new Error('Chrome/Chromium bulunamadı. CHROME_PATH=/tam/yol/chrome ayarlayın.');

await mkdir(CLIPS, { recursive: true });
if (wantPosters) await mkdir(POSTERS, { recursive: true });

/* ---------- ffmpeg boru hattı ---------- */
function startEncoder(out) {
  const p = spawn(FFMPEG, [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-',
    '-vf', 'scale=in_range=full:out_range=tv',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '23',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', out
  ], { stdio: ['pipe', 'ignore', 'pipe'] });
  let err = '', writeErr = null;
  p.stderr.on('data', d => { err = (err + d).slice(-4000); });
  p.stdin.on('error', e => { writeErr = e; });
  const done = new Promise((resolve, reject) => {
    p.on('error', reject);
    p.on('close', code => code === 0 ? resolve() : reject(new Error(`ffmpeg çıkış ${code}: ${err.trim()}`)));
  });
  return {
    write: buf => new Promise((resolve, reject) => {
      if (writeErr) return reject(writeErr);
      p.stdin.write(buf, e => e ? reject(e) : resolve());
    }),
    end: async () => { p.stdin.end(); await done; }
  };
}

/* ---------- manifest ---------- */
async function readManifest() {
  try { return JSON.parse(await readFile(MANIFEST, 'utf8')); } catch { return {}; }
}
async function writeManifest(m) {
  const sorted = {};
  for (const k of Object.keys(m).sort()) {
    const e = m[k];
    if (!e || !e.mp4 || !existsSync(path.join(ROOT, 'public', e.mp4))) continue;
    if (e.poster && !existsSync(path.join(ROOT, 'public', e.poster))) delete e.poster;
    sorted[k] = e;
  }
  await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + '\n');
  return sorted;
}

/* ---------- tarayıcı + vite ---------- */
const { createServer } = await import('vite');
const { chromium } = await import('playwright-core');
let server, browser;
try {
  server = await createServer({
    root: ROOT, logLevel: 'error', appType: 'spa',
    server: { port: 4399, strictPort: false, host: '127.0.0.1' }
  });
  await server.listen();
  const base = server.resolvedUrls?.local?.[0] || 'http://127.0.0.1:4399/';

  browser = await chromium.launch({
    executablePath: chrome, headless: true,
    args: ['--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none']
  });
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
  const page = await context.newPage();
  page.on('pageerror', e => console.error('[sayfa hatası]', e.message));
  page.on('console', m => { if (m.type() === 'error') console.error('[konsol]', m.text()); });
  await page.goto(base + 'visual.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction('window.__visualReady === true', null, { timeout: 30000 });

  const manifest = await readManifest();
  const todo = [];
  for (const id of ids) for (const lang of langs) todo.push({ id, lang });
  console.log(`Görsel video üretimi: ${todo.length} klip · ${width}×${height} · ${fps} fps · ${langs.join('+')}`);
  console.log(`Chrome: ${chrome}\nÇıktı: public/media/clips, public/media/posters\n`);

  let doneCount = 0;
  const startedAll = Date.now();
  for (const { id, lang } of todo) {
    const sc = SCENES[id], key = `${id}-${lang}`;
    const out = path.join(CLIPS, key + '.mp4');
    const frames = Math.max(2, Math.round(sc.dur / 1000 * fps));
    const posterIdx = Math.round((frames - 1) * 0.96);
    const enc = startEncoder(out);
    const t0 = Date.now();
    let posterBuf = null;
    for (let i = 0; i < frames; i++) {
      const u = i / (frames - 1);
      await page.evaluate(([vid, vlang, vu]) => window.__visual.render(vid, vlang, vu), [id, lang, u]);
      const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
      if (i === posterIdx) posterBuf = buf;
      await enc.write(buf);
    }
    await enc.end();
    let posterRel;
    if (wantPosters && posterBuf) {
      posterRel = `media/posters/${key}.jpg`;
      await writeFile(path.join(ROOT, 'public', posterRel), posterBuf);
    }
    const entry = { id, lang, dur: sc.dur, fps, width, height, frames, mp4: `media/clips/${key}.mp4` };
    if (posterRel) entry.poster = posterRel;
    manifest[key] = entry;
    const sorted = await writeManifest(manifest);
    Object.keys(manifest).forEach(k => { if (!sorted[k]) delete manifest[k]; });
    doneCount++;
    const size = (await readFile(out)).length;
    console.log(`[${String(doneCount).padStart(2)}/${todo.length}] ${key.padEnd(26)} ${frames} kare · ${((Date.now() - t0) / 1000).toFixed(1)}sn · ${(size / 1024).toFixed(0)} KB`);
  }
  console.log(`\nBitti: ${todo.length} klip, ${((Date.now() - startedAll) / 1000).toFixed(1)}sn · manifest: public/media/clips/manifest.json`);
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server) await server.close().catch(() => {});
}
