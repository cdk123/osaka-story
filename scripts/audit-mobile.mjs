import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';

const DIST_DIR = path.resolve('dist');
const WIDTHS = [360, 375];
const HEIGHT = 800;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(`Google Chrome binary not found. Checked: ${candidates.join(', ')}`);
}

function discoverRoutes(distDir) {
  if (!fs.existsSync(distDir)) {
    throw new Error(`dist directory not found at ${distDir}. Run npm run build first.`);
  }

  const routes = [];

  function walk(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('_')) continue;
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && entry.name === 'index.html') {
        const relDir = path.relative(distDir, currentDir);
        const route = relDir === '' ? '/' : `/${relDir.split(path.sep).join('/')}/`;
        routes.push(route);
      }
    }
  }

  walk(distDir);

  if (fs.existsSync(path.join(distDir, '404.html'))) {
    routes.push('/404.html');
  }

  routes.sort((a, b) => {
    if (a === '/') return -1;
    if (b === '/') return 1;
    if (a === '/404.html') return 1;
    if (b === '/404.html') return -1;
    return a.localeCompare(b);
  });

  return routes;
}

function startStaticServer(distDir) {
  const server = http.createServer((req, res) => {
    try {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let reqPath = decodeURIComponent(reqUrl.pathname);

      if (reqPath.endsWith('/')) {
        reqPath = `${reqPath}index.html`;
      } else if (!path.extname(reqPath)) {
        const asHtmlIndex = path.join(distDir, reqPath, 'index.html');
        if (fs.existsSync(asHtmlIndex)) {
          reqPath = path.join(reqPath, 'index.html');
        }
      }

      const resolved = path.resolve(distDir, `.${reqPath}`);
      if (!resolved.startsWith(distDir) || !fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found');
        return;
      }

      const ext = path.extname(resolved).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(resolved).pipe(res);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(String(err));
    }
  });

  return new Promise((resolve, reject) => {
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function launchChrome(chromePath) {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'osaka-audit-chrome-'));
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--mute-audio',
  ];
  if (process.env.CI) {
    args.push('--no-sandbox', '--disable-setuid-sandbox');
  }
  args.push('about:blank');

  const proc = spawn(chromePath, args, { stdio: ['ignore', 'pipe', 'pipe'] });

  let wsUrl = null;
  let stderrBuf = '';

  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Timed out waiting for Chrome DevTools WS URL. stderr: ${stderrBuf}`));
    }, 15000);

    const onData = (chunk) => {
      const text = chunk.toString();
      stderrBuf += text;
      const match = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        wsUrl = match[1];
        clearTimeout(timer);
        resolve();
      }
    };

    proc.stderr.on('data', onData);
    proc.stdout.on('data', onData);
    proc.once('exit', (code) => {
      if (!wsUrl) {
        clearTimeout(timer);
        reject(new Error(`Chrome exited early with code ${code}. stderr: ${stderrBuf}`));
      }
    });
  });

  // Get first page target WebSocket URL
  const parsedWs = new URL(wsUrl);
  const targetsRes = await fetch(`http://127.0.0.1:${parsedWs.port}/json/list`);
  const targets = await targetsRes.json();
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
  if (!pageTarget?.webSocketDebuggerUrl) {
    throw new Error('No inspectable page target returned by Chrome DevTools.');
  }

  return { proc, userDataDir, pageWsUrl: pageTarget.webSocketDebuggerUrl };
}

async function closeChrome(proc, userDataDir) {
  if (proc && proc.exitCode === null && !proc.killed) {
    proc.kill('SIGTERM');
    await Promise.race([
      new Promise((resolve) => proc.once('exit', resolve)),
      sleep(2000).then(() => {
        if (proc.exitCode === null) {
          proc.kill('SIGKILL');
        }
      }),
    ]);
  }
  if (userDataDir) {
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
    } catch (err) {
      console.warn('[audit:mobile] Temp profile cleanup warning:', err?.message || err);
    }
  }
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });

    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id) {
        const entry = this.pending.get(msg.id);
        if (entry) {
          this.pending.delete(msg.id);
          if (msg.error) {
            entry.reject(new Error(`${entry.method}: ${msg.error.message}`));
          } else {
            entry.resolve(msg.result);
          }
        }
      } else if (msg.method) {
        const set = this.listeners.get(msg.method);
        if (set) {
          for (const cb of set) cb(msg.params || {});
        }
      }
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { method, resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  on(method, cb) {
    if (!this.listeners.has(method)) {
      this.listeners.set(method, new Set());
    }
    this.listeners.get(method).add(cb);
    return () => this.listeners.get(method)?.delete(cb);
  }

  waitForEvent(method, timeoutMs = 5000) {
    return new Promise((resolve) => {
      let done = false;
      const off = this.on(method, (params) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        off();
        resolve({ timedOut: false, params });
      });
      const timer = setTimeout(() => {
        if (done) return;
        done = true;
        off();
        resolve({ timedOut: true, params: null });
      }, timeoutMs);
    });
  }

  close() {
    try {
      this.ws.close();
    } catch (err) {
      console.warn('[audit:mobile] WebSocket close warning:', err?.message || err);
    }
  }
}

const AUDIT_PAGE_FN = `async () => {
  const issues = [];
  const vw = window.innerWidth;

  const isVisible = (el) => {
    if (!el || el.nodeType !== 1) return false;
    if (el.closest('[hidden], .sr-only')) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) {
      return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  const describeEl = (el) => {
    const tag = el.tagName.toLowerCase();
    const id = el.id ? '#' + el.id : '';
    const cls = typeof el.className === 'string' && el.className.trim()
      ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.')
      : '';
    const text = (el.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 28);
    return tag + id + cls + (text ? '("' + text + '")' : '');
  };

  // 1. Viewport / document horizontal overflow
  if (document.documentElement.scrollWidth > vw + 1) {
    issues.push({
      type: 'viewport-overflow',
      detail: 'scrollWidth=' + document.documentElement.scrollWidth + ' > innerWidth=' + vw,
    });
  }

  // 2. Horizontal scroll containers & element horizontal overflow (no rail exemptions)
  for (const el of document.querySelectorAll('body *')) {
    if (!isVisible(el)) continue;
    const cs = getComputedStyle(el);
    if (cs.overflowX === 'auto' || cs.overflowX === 'scroll') {
      issues.push({
        type: 'horizontal-scroll-container',
        detail: describeEl(el) + ' overflowX=' + cs.overflowX + ' scrollWidth=' + el.scrollWidth + ' clientWidth=' + el.clientWidth,
      });
    }
    const r = el.getBoundingClientRect();
    if (r.right > vw + 1.5 || r.left < -1.5) {
      issues.push({
        type: 'element-overflow',
        detail: describeEl(el) + ' rect=[' + Math.round(r.left) + '..' + Math.round(r.right) + '] vw=' + vw,
      });
    }
  }

  // 3. Touch targets < 44px (excluding inline <a>)
  const interactiveSelector = 'a, button, summary, input:not([type="hidden"]), select, textarea, [role="button"], [role="tab"]';
  for (const el of document.querySelectorAll(interactiveSelector)) {
    if (!isVisible(el)) continue;
    const cs = getComputedStyle(el);
    if (el.tagName === 'A' && cs.display === 'inline') continue;
    const r = el.getBoundingClientRect();
    if (r.width < 43.5 || r.height < 43.5) {
      issues.push({
        type: 'small-touch-target',
        detail: describeEl(el) + ' size=' + r.width.toFixed(1) + 'x' + r.height.toFixed(1),
      });
    }
  }

  // 4. Form controls < 16px (iOS auto-zoom)
  for (const el of document.querySelectorAll('input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]), select, textarea')) {
    if (!isVisible(el)) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 15.9) {
      issues.push({
        type: 'small-input-font',
        detail: describeEl(el) + ' fontSize=' + fs + 'px',
      });
    }
  }

  // 5. Visible text < 12px
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const checkedFontEls = new Set();
  const visibleTextEls = [];
  let node;
  while ((node = walker.nextNode())) {
    if (!node.nodeValue || !node.nodeValue.trim()) continue;
    const el = node.parentElement;
    if (!el || checkedFontEls.has(el)) continue;
    checkedFontEls.add(el);
    if (el.closest('script, style, noscript, svg, [hidden], .sr-only')) continue;
    if (!isVisible(el)) continue;
    visibleTextEls.push(el);
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 11.9) {
      issues.push({
        type: 'small-text',
        detail: describeEl(el) + ' fontSize=' + fs + 'px',
      });
    }
  }

  // 5b. Long prose paragraphs in <main> must be >= 16px (prevents 13~14px mobile body regression)
  for (const el of document.querySelectorAll('main p, main li, main blockquote')) {
    if (!isVisible(el)) continue;
    if (el.closest('figcaption, dialog, .dia-example-box, .d-pill-list')) continue;
    if (el.classList.contains('card-menu') || el.classList.contains('stat-note')) continue;
    const text = (el.textContent || '').trim().replace(/\\s+/g, ' ');
    if (text.length < 60) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 15.9) {
      issues.push({
        type: 'small-body-prose',
        detail: describeEl(el) + ' (' + text.length + '자) fontSize=' + fs + 'px < 16px',
      });
    }
  }

  // 5c. Heading hierarchy: exactly 1 visible <h1> and no skipped heading levels
  const visibleHeadings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')]
    .filter((h) => isVisible(h) && !h.closest('dialog'))
    .map((h) => parseInt(h.tagName[1], 10));
  const h1Count = visibleHeadings.filter((lvl) => lvl === 1).length;
  if (h1Count !== 1) {
    issues.push({
      type: 'invalid-h1-count',
      detail: 'visible h1 count=' + h1Count + ' (expected 1)',
    });
  }
  for (let i = 1; i < visibleHeadings.length; i++) {
    if (visibleHeadings[i] - visibleHeadings[i - 1] > 1) {
      issues.push({
        type: 'heading-level-skip',
        detail: 'h' + visibleHeadings[i - 1] + ' -> h' + visibleHeadings[i],
      });
      break;
    }
  }

  // 5d. WCAG AA contrast check on solid backgrounds (skips gradient/photo overlays & aria-hidden)
  const parseRGBA = (str) => {
    const m = str && str.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
    if (!m) return [0, 0, 0, 0];
    return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
  };
  const blend = (fg, bg) => {
    const a = fg[3];
    return [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a), 1];
  };
  const getBg = (el) => {
    const stack = [];
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const bg = parseRGBA(getComputedStyle(cur).backgroundColor);
      if (bg[3] > 0) stack.push(bg);
      if (bg[3] >= 1) break;
      cur = cur.parentElement;
    }
    let out = [244, 241, 234, 1];
    for (let i = stack.length - 1; i >= 0; i--) out = blend(stack[i], out);
    return out;
  };
  const lum = (c) =>
    [c[0], c[1], c[2]]
      .map((v) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      })
      .reduce((acc, v, i) => acc + v * [0.2126, 0.7152, 0.0722][i], 0);
  const contrastRatio = (c1, c2) => {
    const l1 = lum(c1);
    const l2 = lum(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  const contrastReported = new Set();
  for (const el of visibleTextEls) {
    if (el.closest('[aria-hidden="true"]')) continue;
    const rawText = (el.textContent || '').trim();
    if (!/[A-Za-z0-9\\uAC00-\\uD7A3\\u3040-\\u30FF\\u4E00-\\u9FFF]/.test(rawText)) continue;
    let overBgImage = false;
    let cur = el;
    while (cur && cur !== document.body) {
      if (getComputedStyle(cur).backgroundImage !== 'none') {
        overBgImage = true;
        break;
      }
      cur = cur.parentElement;
    }
    if (overBgImage) continue;
    const cs = getComputedStyle(el);
    const fg = parseRGBA(cs.color);
    const bg = getBg(el);
    const ratio = contrastRatio(blend(fg, bg), bg);
    const fs = parseFloat(cs.fontSize);
    const fw = parseInt(cs.fontWeight, 10) || 400;
    const min = fs >= 24 || (fs >= 18.66 && fw >= 700) ? 3.0 : 4.5;
    if (ratio < min - 0.05) {
      const key = describeEl(el);
      if (!contrastReported.has(key)) {
        contrastReported.add(key);
        issues.push({
          type: 'low-contrast',
          detail: key + ' ratio=' + ratio.toFixed(2) + ' < ' + min,
        });
      }
    }
  }

  // 6. Missing or empty alt on <img>
  for (const img of document.querySelectorAll('img')) {
    const alt = img.getAttribute('alt');
    if (alt === null || alt.trim() === '') {
      issues.push({
        type: 'missing-alt',
        detail: 'img src=' + (img.getAttribute('src') || '(none)'),
      });
    }
  }

  // 7. Hero banner text clipping & opened responsive disclosure checks
  for (const hero of document.querySelectorAll('.hero-visual-banner, .dec-hero-visual, .ch-hero-banner')) {
    if (!isVisible(hero)) continue;
    const ov = hero.querySelector('[class*="overlay"]');
    if (ov) {
      const hr = hero.getBoundingClientRect();
      const or = ov.getBoundingClientRect();
      if (hero.scrollHeight > hero.clientHeight + 2 || or.height > hr.height + 2) {
        issues.push({
          type: 'hero-clipped',
          detail: describeEl(hero) + ' boxH=' + Math.round(hr.height) + ' overlayH=' + Math.round(or.height),
        });
      }
    }
  }

  for (const trigger of document.querySelectorAll('[data-disclosure-trigger]')) {
    if (!isVisible(trigger)) continue;
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) {
      issues.push({ type: 'disclosure-missing-panel', detail: describeEl(trigger) + ' aria-controls=' + panelId });
      continue;
    }
    trigger.click();
    if (trigger.getAttribute('aria-expanded') !== 'true' || !isVisible(panel)) {
      issues.push({ type: 'disclosure-open-failed', detail: describeEl(trigger) });
      continue;
    }
    for (const child of panel.querySelectorAll('a, button')) {
      if (!isVisible(child)) continue;
      const cr = child.getBoundingClientRect();
      if (cr.right > vw + 1.5 || cr.left < -1.5) {
        issues.push({ type: 'disclosure-child-overflow', detail: describeEl(child) });
      }
      if (cr.width < 43.5 || cr.height < 43.5) {
        issues.push({ type: 'disclosure-small-touch-target', detail: describeEl(child) + ' size=' + cr.width.toFixed(1) + 'x' + cr.height.toFixed(1) });
      }
    }
    trigger.click();
  }

  // 8. #open-show-dialog interactive check when present
  const showTrigger = document.getElementById('open-show-dialog');
  if (showTrigger) {
    showTrigger.click();
    await new Promise((r) => setTimeout(r, 120));
    const dialog = document.querySelector('dialog[open]') || document.getElementById('show-dialog');
    if (!dialog || !dialog.open) {
      issues.push({
        type: 'dialog-open-failed',
        detail: '#open-show-dialog did not open dialog',
      });
    } else {
      const dlgRect = dialog.getBoundingClientRect();
      if (dialog.scrollWidth > dialog.clientWidth + 1 || dlgRect.right > vw + 1.5 || dlgRect.left < -1.5) {
        issues.push({
          type: 'dialog-overflow',
          detail: 'dialog scrollWidth=' + dialog.scrollWidth + ' clientWidth=' + dialog.clientWidth + ' vw=' + vw,
        });
      }
      const tabs = dialog.querySelectorAll('[role="tab"], .show-tab');
      if (tabs.length >= 2) {
        const tabList = tabs[0].parentElement;
        if (tabList && tabList.scrollWidth > tabList.clientWidth + 1) {
          issues.push({
            type: 'dialog-tab-overflow',
            detail: 'tablist scrollWidth=' + tabList.scrollWidth + ' > clientWidth=' + tabList.clientWidth,
          });
        }
      }
      for (const btn of dialog.querySelectorAll('button, [role="tab"], a')) {
        if (!isVisible(btn)) continue;
        const br = btn.getBoundingClientRect();
        if (br.width < 43.5 || br.height < 43.5) {
          issues.push({
            type: 'dialog-small-touch-target',
            detail: describeEl(btn) + ' size=' + br.width.toFixed(1) + 'x' + br.height.toFixed(1),
          });
        }
      }
      const closeBtn = dialog.querySelector('[data-close-dialog], .dialog-close, button[aria-label*="닫기"], button[value="cancel"]');
      if (closeBtn) {
        closeBtn.click();
      } else {
        dialog.close();
      }
      await new Promise((r) => setTimeout(r, 60));
      if (dialog.open) {
        issues.push({
          type: 'dialog-close-failed',
          detail: 'dialog remained open after close',
        });
      }
    }
  }

  return issues;
}`;

async function main() {
  const routes = discoverRoutes(DIST_DIR);
  const chromePath = findChrome();
  const { server, port } = await startStaticServer(DIST_DIR);
  const { proc, userDataDir, pageWsUrl } = await launchChrome(chromePath);
  const cdp = new CDPClient(pageWsUrl);

  const failures = [];
  let totalChecks = 0;

  try {
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Log.enable');

    let runtimeErrors = [];
    cdp.on('Runtime.exceptionThrown', (params) => {
      const text = params.exceptionDetails?.exception?.description || params.exceptionDetails?.text || 'Runtime exception';
      runtimeErrors.push(text);
    });
    cdp.on('Log.entryAdded', (params) => {
      if (params.entry?.level === 'error') {
        runtimeErrors.push(params.entry.text || 'Log error');
      }
    });
    cdp.on('Runtime.consoleAPICalled', (params) => {
      if (params.type === 'error') {
        const text = (params.args || []).map((a) => a.value ?? a.description ?? '').join(' ').trim();
        runtimeErrors.push(text || 'console.error');
      }
    });

    for (const width of WIDTHS) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width,
        height: HEIGHT,
        deviceScaleFactor: 2,
        mobile: true,
      });

      for (const route of routes) {
        totalChecks += 1;
        runtimeErrors = [];
        const url = `http://127.0.0.1:${port}${route}`;
        const loadedPromise = cdp.waitForEvent('Page.loadEventFired', 5000);
        await cdp.send('Page.navigate', { url });
        await loadedPromise;
        await sleep(150);

        const evalRes = await cdp.send('Runtime.evaluate', {
          expression: `(${AUDIT_PAGE_FN})()`,
          awaitPromise: true,
          returnByValue: true,
        });

        const pageIssues = Array.isArray(evalRes?.result?.value) ? evalRes.result.value : [];
        for (const err of runtimeErrors) {
          pageIssues.push({ type: 'console-or-runtime-error', detail: err });
        }

        if (pageIssues.length > 0) {
          failures.push({ width, route, issues: pageIssues });
        }
      }
    }

    // Desktop pass (1280px) across all distinct layout routes + representative place detail
    const firstPlaceDetail = routes.find((r) => r.startsWith('/places/') && r !== '/places/');
    const desktopRoutes = routes.filter((r) => !r.startsWith('/places/') || r === '/places/' || r === firstPlaceDetail);
    const DESKTOP_WIDTH = 1280;
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: DESKTOP_WIDTH,
      height: HEIGHT,
      deviceScaleFactor: 1,
      mobile: false,
    });

    for (const route of desktopRoutes) {
      totalChecks += 1;
      runtimeErrors = [];
      const url = `http://127.0.0.1:${port}${route}`;
      const loadedPromise = cdp.waitForEvent('Page.loadEventFired', 5000);
      await cdp.send('Page.navigate', { url });
      await loadedPromise;
      await sleep(150);

      const evalRes = await cdp.send('Runtime.evaluate', {
        expression: `(${AUDIT_PAGE_FN})()`,
        awaitPromise: true,
        returnByValue: true,
      });

      const pageIssues = Array.isArray(evalRes?.result?.value) ? evalRes.result.value : [];
      for (const err of runtimeErrors) {
        pageIssues.push({ type: 'console-or-runtime-error', detail: err });
      }

      if (pageIssues.length > 0) {
        failures.push({ width: DESKTOP_WIDTH, route, issues: pageIssues });
      }
    }
  } finally {
    cdp.close();
    await closeChrome(proc, userDataDir);
    await new Promise((resolve) => server.close(resolve));
  }

  console.log(`Audit summary: routes=${routes.length}, mobileWidths=[${WIDTHS.join(', ')}], desktopWidth=1280, pageRuns=${totalChecks}, failedPages=${failures.length}`);

  if (failures.length > 0) {
    for (const failure of failures) {
      console.error(`\n[FAIL] ${failure.width}px ${failure.route}`);
      for (const issue of failure.issues) {
        console.error(`  - ${issue.type}: ${issue.detail}`);
      }
    }
    process.exitCode = 1;
  } else {
    console.log('PASS: All routes passed all mobile audit checks with 0 violations.');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
