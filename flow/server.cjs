// Wohna Flow helper (http://127.0.0.1:7890). Started by: npm run flow:chrome   (or: node flow/server.cjs)
//
// Chrome can only save inside Downloads/, so the extension saves to Downloads/Wohna/<promo>/ and this moves each finished
// file into the promo that flow/load.mjs loaded:
//   scene007__….jpg        -> promos/<promo>/media/images/inbox/
//   scene007-video__….mp4  -> promos/<promo>/media/videos/scenes/scene7.mp4 (an older take -> scenes/replaced/)
//   char03__….jpg          -> promos/<promo>/media/images/characters/
// Anything it can't place stays in Downloads/Wohna/. Live log: flow/logs/extension_live.log (the run before: .prev.log).
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LOG_DIR = path.join(__dirname, 'logs');
const LOG_FILE = path.join(LOG_DIR, 'extension_live.log');
const PREV_LOG = path.join(LOG_DIR, 'extension_live.prev.log');
const DL_ROOT = path.join(os.homedir(), 'Downloads', 'Wohna');
const TARGET_FILE = path.join(__dirname, 'extension', 'flow_target.json');

// The promo folder for a download: promos/<promo>, or the folder flow/load.mjs recorded
function storyFolder(story) {
  const inbox = path.join('media', 'images', 'inbox');
  try {
    const t = JSON.parse(fs.readFileSync(TARGET_FILE, 'utf8'));
    if (t.story === story && t.dir && fs.existsSync(t.dir)) return { dir: t.dir, images: t.images || inbox };
  } catch (e) {}
  const own = path.join(ROOT, 'promos', story);
  return fs.existsSync(own) ? { dir: own, images: inbox } : null;
}

fs.mkdirSync(LOG_DIR, { recursive: true });

function startLog(why) {
  try { if (fs.existsSync(LOG_FILE)) fs.renameSync(LOG_FILE, PREV_LOG); } catch (e) {}
  fs.writeFileSync(LOG_FILE, `=== Wohna Auto-Pilot Live Log (${why}) ${new Date().toISOString()} ===\n`, 'utf8');
}

function logLine(level, msg) {
  fs.appendFileSync(LOG_FILE, `[${new Date().toLocaleTimeString()}] [${level}] ${msg}\n`, 'utf8');
}

function moveFile(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  try {
    fs.renameSync(src, dst);
  } catch (e) {
    if (e.code !== 'EXDEV') throw e;
    fs.copyFileSync(src, dst);
    fs.unlinkSync(src);
  }
}

function stamp() {
  return new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
}

// Returns a short description of what happened, or throws
function routeDownload(file) {
  const rel = path.relative(DL_ROOT, path.resolve(file));
  const parts = rel.split(path.sep);
  if (rel.startsWith('..') || path.isAbsolute(rel) || parts.length !== 2) return `left in Downloads (not a Wohna story download)`;
  const [story, name] = parts;
  const target = storyFolder(story);
  if (!target) return `left in Downloads (no folder for story "${story}")`;
  const storyDir = target.dir;

  let m;
  if ((m = name.match(/^scene(\d+)-video__/i))) {
    const n = parseInt(m[1], 10);
    const dir = path.join(storyDir, 'media', 'videos', 'scenes');
    const dst = path.join(dir, `scene${n}${path.extname(name).toLowerCase()}`);
    if (fs.existsSync(dst)) moveFile(dst, path.join(dir, 'replaced', `scene${n}__${stamp()}${path.extname(dst)}`));
    moveFile(file, dst);
    return `-> ${dst}`;
  }
  let dst = null;
  if (/^scene\d+__/i.test(name)) dst = path.join(storyDir, target.images, name);
  else if (/^char\d+__/i.test(name)) dst = path.join(storyDir, 'media', 'images', 'characters', name);
  if (!dst) return `left in Downloads (no scene/char prefix)`;
  moveFile(file, dst);
  return `-> ${dst}`;
}

// Chrome may still hold the file for a moment after "complete"
async function routeWithRetry(file) {
  for (let i = 0; ; i++) {
    try {
      return routeDownload(file);
    } catch (e) {
      if (i >= 9 || !['EBUSY', 'EPERM', 'EACCES'].includes(e.code)) throw e;
      await new Promise(r => setTimeout(r, 500));
    }
  }
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => { try { resolve(JSON.parse(body)); } catch (e) { reject(e); } });
  });
}

startLog('server start');

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  const reply = (code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
  try {
    if (req.method === 'POST' && req.url === '/log') {
      const data = await readJson(req);
      if (data.reset) {
        startLog(`new run${data.story ? `: ${data.story}` : ''}`);
      } else {
        fs.appendFileSync(LOG_FILE, `[${data.time || new Date().toLocaleTimeString()}] [${(data.level || 'info').toUpperCase()}] ${data.msg}\n`, 'utf8');
      }
      return reply(200, { ok: true });
    }
    if (req.method === 'POST' && req.url === '/file') {
      const data = await readJson(req);
      const what = await routeWithRetry(data.path);
      logLine('SUCCESS', `📂 ${path.basename(data.path)} ${what}`);
      return reply(200, { ok: true, what });
    }
    reply(404, { ok: false });
  } catch (e) {
    try { logLine('ERROR', `📂 server: ${e.message}`); } catch (e2) {}
    reply(400, { ok: false, error: e.message });
  }
});

server.on('error', (e) => {
  console.log(e.code === 'EADDRINUSE' ? 'The Flow helper is already running in another window.' : e.message);
  process.exit(e.code === 'EADDRINUSE' ? 0 : 1);
});
server.listen(7890, '127.0.0.1', () => {
  console.log(`Flow helper running. Downloads in ${DL_ROOT} are moved into the promo folder. Log: ${LOG_FILE}`);
});
