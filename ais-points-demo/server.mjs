/**
 * AIS Points Loyalty demo — zero-dependency launcher (demo only).
 *
 * Serves the page and a generated /config.js. deploy-config.json holds public values only:
 * the platform endpoint, project id, the PUBLIC SDK key (pk_…), the SDK channel id and an
 * optional softphone share link for the pipeline voice channel.
 *
 * Run:  node server.mjs   →   http://localhost:5299
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, extname } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 5299);
const HOST = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');

function load() {
  let pinned = {};
  const f = join(HERE, 'deploy-config.json');
  if (existsSync(f)) {
    try { pinned = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { console.error('deploy-config.json is not valid JSON:', e.message); }
  }
  delete pinned._note;
  return { ...process.env, ...pinned };
}
const env = load();
const config = {
  endpoint: (env.ENDPOINT || '').replace(/\/+$/, ''),
  projectId: env.PROJECT_ID || '',
  apiKey: env.SDK_PUBLIC_KEY || '',
  channelId: env.CHANNEL_ID || '',
  phoneShareUrl: /^https:\/\//.test(env.PHONE_SHARE_URL || '') ? env.PHONE_SHARE_URL : '',
};
if (!config.endpoint || !config.projectId || !config.apiKey.startsWith('pk_')) {
  console.error('deploy-config.json needs ENDPOINT, PROJECT_ID and a public SDK_PUBLIC_KEY (pk_…).');
  process.exit(1);
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
const PUBLIC = new Set(['/index.html', '/app.js', '/scenarios.js', '/greet-audio.js', '/styles.css']);

createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');
  const path = url.pathname === '/' ? '/index.html' : url.pathname;
  if (path === '/healthz') { res.writeHead(200).end('ok'); return; }
  if (path === '/config.js') {
    res.writeHead(200, { 'content-type': TYPES['.js'], 'cache-control': 'no-store' });
    res.end(`window.DEMO_CONFIG = ${JSON.stringify(config)};\n`);
    return;
  }
  // Recorded caller lines for autoplay on a live call: /voice/<scene>-<lang>-<n>.pcm only.
  if (/^\/voice\/[a-z]+-(en|th)-\d{1,2}\.pcm$/.test(path)) {
    try {
      const data = await readFile(join(HERE, path));
      res.writeHead(200, { 'content-type': 'application/octet-stream', 'cache-control': 'public, max-age=3600' });
      res.end(data);
    } catch { res.writeHead(404).end('Not found'); }
    return;
  }
  if (!PUBLIC.has(path)) { res.writeHead(404).end('Not found'); return; }
  try {
    const data = await readFile(join(HERE, path));
    res.writeHead(200, { 'content-type': TYPES[extname(path)], 'cache-control': 'no-store' });
    res.end(data);
  } catch { res.writeHead(404).end('Not found'); }
}).listen(PORT, HOST, () => {
  console.log(`AIS Points demo → http://localhost:${PORT}  (project ${config.projectId})`);
});
