// Downloads infobox images (official posters & logos) from Wikipedia pages.
// Usage: node scripts/fetch-wiki-images.mjs <manifest.json>
// manifest: [{ "page": "Wikipedia Page Title", "out": "public/images/....auto", "file"?: "File:Name.ext", "field"?: "logo" }]
import fs from 'node:fs';
import path from 'node:path';

const UA = 'PKChroniclesArchive/1.0 (local fan archive build script; contact: local-dev)';
const manifest = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, asJson = true) {
  for (let attempt = 0; attempt < 6; attempt++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA, 'Api-User-Agent': UA } });
    if (r.status === 429 || r.status >= 500) {
      const wait = Number(r.headers.get('retry-after') || 0) * 1000 || 4000 * (attempt + 1);
      await sleep(wait);
      continue;
    }
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return asJson ? r.json() : Buffer.from(await r.arrayBuffer());
  }
  throw new Error('rate-limited');
}

const api = (params, host = 'en.wikipedia.org') =>
  get(`https://${host}/w/api.php?` + new URLSearchParams({ format: 'json', formatversion: '2', ...params }));

async function fileUrl(fileTitle) {
  const t = fileTitle.startsWith('File:') ? fileTitle : 'File:' + fileTitle;
  const j = await api({ action: 'query', titles: t, prop: 'imageinfo', iiprop: 'url' });
  return j.query.pages[0]?.imageinfo?.[0]?.url;
}

async function infoboxFile(page, fields) {
  const j = await api({ action: 'parse', page, prop: 'wikitext', section: '0', redirects: '1' });
  const wt = j.parse?.wikitext || '';
  for (const f of fields) {
    const m = wt.match(new RegExp(`\\|\\s*${f}\\s*=\\s*(?:\\[\\[)?(?:File:|Image:)?([^|\\]\\n]+?\\.(?:jpe?g|png|svg|webp|gif))`, 'i'));
    if (m) return m[1].trim();
  }
  return null;
}

const results = [];
for (const item of manifest) {
  try {
    let fname = item.file || (await infoboxFile(item.page, item.fields || ['image', 'logo', 'poster']));
    if (!fname) { results.push({ ...item, status: 'NO_IMAGE' }); console.log('NO_IMAGE', item.page); await sleep(1500); continue; }
    await sleep(800);
    const src = await fileUrl(fname);
    if (!src) { results.push({ ...item, fname, status: 'NO_URL' }); console.log('NO_URL', fname); continue; }
    const ext = path.extname(new URL(src).pathname).toLowerCase() || '.jpg';
    const out = item.out.replace(/\.auto$/, ext);
    await sleep(800);
    const buf = await get(src, false);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, buf);
    results.push({ ...item, fname, out, src, bytes: buf.length, status: 'OK' });
    console.log('OK', out, buf.length, src);
  } catch (e) {
    results.push({ ...item, status: 'ERR ' + e.message });
    console.log('ERR', item.page || item.file, e.message);
  }
  await sleep(1500);
}
fs.writeFileSync(process.argv[2].replace(/\.json$/, '.result.json'), JSON.stringify(results, null, 2));
