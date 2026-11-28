import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';

const DIST_DIR = path.resolve('dist');
const PORT = 4410;
const CDP_PORT = 9334;
const CHROME_PATH = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const WIDTHS = [360, 375];

const ROUTES = [
  '/?tab=overview',
  '/?tab=stories',
  '/?tab=december',
  '/?tab=explore',
  '/?tab=spots',
  '/?tab=survival',
  '/?tab=picks'
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8'
};

function startServer() {
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
    let pathname = decodeURIComponent(reqUrl.pathname);

    if (pathname.endsWith('/')) {
      pathname = path.join(pathname, 'index.html');
    } else if (!path.extname(pathname)) {
      const asDir = path.join(DIST_DIR, pathname, 'index.html');
      if (fs.existsSync(asDir)) {
        pathname = path.join(pathname, 'index.html');
      }
    }

    const filePath = path.join(DIST_DIR, pathname);
    if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });

  return new Promise((resolve, reject) => {
    server.on('error', reject);
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });
}

async function waitForCdp(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find((t) => t.type === 'page');
        if (page) return page;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('CDP 연결 시간 초과');
}

function createCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();

  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id);
      pending.delete(m.id);
      if (m.error) reject(new Error(m.error.message));
      else resolve(m.result);
    }
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const i = ++id;
      pending.set(i, { resolve, reject });
      ws.send(JSON.stringify({ id: i, method, params }));
    });

  return {
    ready: new Promise((resolve, reject) => {
      ws.addEventListener('open', resolve, { once: true });
      ws.addEventListener('error', reject, { once: true });
    }),
    send,
    evalJs: async (expression) => {
      const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (res.exceptionDetails) {
        throw new Error(res.exceptionDetails.text || 'Runtime.evaluate failed');
      }
      return res.result?.value;
    },
    close: () => ws.close()
  };
}

const AUDIT_FN = (width) => `(() => {
  const vw = window.innerWidth;
  const sw = document.documentElement.scrollWidth;
  const overflow = vw !== ${width} || sw > ${width};

  const interactiveSel = 'a[href], button, select, input, textarea, [role="tab"], summary';
  const seen = new Set();
  const smallTargets = [];
  const smallInputs = [];

  for (const el of document.querySelectorAll(interactiveSel)) {
    if (seen.has(el)) continue;
    seen.add(el);

    if (el.closest('[hidden]')) continue;
    const dlg = el.closest('dialog');
    if (dlg && !dlg.hasAttribute('open')) continue;

    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;

    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;

    // 폼 요소 폰트 크기 검사 (16px 미만 시 iOS 자동 확대)
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) {
      const fs = parseFloat(cs.fontSize);
      if (fs < 16) {
        smallInputs.push({
          tag: el.tagName.toLowerCase(),
          id: el.id || '',
          cls: (el.className || '').toString().trim().split(/\\s+/)[0] || '',
          fontSize: Number(fs.toFixed(1))
        });
      }
    }

    // 유일한 예외: 문장 안의 inline 링크(display === 'inline')
    if (el.tagName === 'A' && cs.display === 'inline') continue;

    const minSide = Math.min(r.width, r.height);
    if (minSide < 44) {
      smallTargets.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className && typeof el.className === 'string' ? el.className.trim().split(/\\s+/)[0] : '') || el.id || el.tagName.toLowerCase(),
        w: Math.round(r.width),
        h: Math.round(r.height),
        txt: (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ').slice(0, 20)
      });
    }
  }

  // 클래스별 집계
  const targetSummary = {};
  for (const t of smallTargets) {
    const k = t.cls + ':' + t.w + 'x' + t.h;
    if (!targetSummary[k]) targetSummary[k] = { ...t, count: 0 };
    targetSummary[k].count++;
  }

  return {
    vw,
    sw,
    overflow,
    smallTargetCount: smallTargets.length,
    smallTargets: Object.values(targetSummary).sort((a, b) => b.count - a.count),
    smallInputs
  };
})()`;

async function main() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('dist 폴더가 없습니다. 먼저 npm run build를 실행하세요.');
    process.exit(1);
  }

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'osaka-audit-'));
  const server = await startServer();
  const chrome = spawn(
    CHROME_PATH,
    [
      '--headless=new',
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${userDataDir}`,
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      'about:blank'
    ],
    { stdio: 'ignore' }
  );

  let client;
  let hasFailures = false;

  try {
    const page = await waitForCdp();
    client = createCdpClient(page.webSocketDebuggerUrl);
    await client.ready;
    await client.send('Page.enable');
    await client.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

    for (const width of WIDTHS) {
      await client.send('Emulation.setDeviceMetricsOverride', {
        width,
        height: 740,
        deviceScaleFactor: 2,
        mobile: true
      });

      for (const route of ROUTES) {
        await client.send('Page.navigate', { url: `http://127.0.0.1:${PORT}${route}` });
        await new Promise((r) => setTimeout(r, 900));
        const res = await client.evalJs(AUDIT_FN(width));

        const routeFailed = res.overflow || res.smallTargetCount > 0 || res.smallInputs.length > 0;
        if (routeFailed) hasFailures = true;

        const status = routeFailed ? 'FAIL' : 'PASS';
        console.log(`[${status}] width=${width} route=${route} vw=${res.vw} scrollW=${res.sw} under44=${res.smallTargetCount} smallInputs=${res.smallInputs.length}`);

        if (res.overflow) {
          console.log(`  - 가로 넘침: innerWidth=${res.vw}, scrollWidth=${res.sw} (기준 ${width})`);
        }
        if (res.smallInputs.length > 0) {
          console.log(`  - 16px 미만 입력창: ${res.smallInputs.map((i) => `${i.tag}#${i.id}(${i.fontSize}px)`).join(', ')}`);
        }
        if (res.smallTargets.length > 0) {
          for (const t of res.smallTargets.slice(0, 15)) {
            console.log(`  - 44px 미만 (${t.count}개): .${t.cls} [${t.w}x${t.h}] "${t.txt}"`);
          }
          if (res.smallTargets.length > 15) {
            console.log(`  - ... 외 ${res.smallTargets.length - 15}개 유형`);
          }
        }
      }
    }
  } finally {
    if (client) client.close();
    if (chrome.exitCode === null) {
      await new Promise((resolve) => {
        const timer = setTimeout(() => {
          chrome.kill('SIGKILL');
          resolve();
        }, 2000);
        chrome.once('exit', () => {
          clearTimeout(timer);
          resolve();
        });
        chrome.kill('SIGTERM');
      });
    }
    server.close();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
    } catch {}
  }

  if (hasFailures) {
    console.error('\n모바일 회귀 검사 실패: 위 위반 사항을 해결해야 합니다.');
    process.exit(1);
  }
  console.log('\n모바일 회귀 검사 통과: 모든 경로에서 위반 0건');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
