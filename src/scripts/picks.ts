import { toast } from './toast';

const STORAGE_KEY = 'osaka_my_picks';

let memoryPicks: string[] | null = null;
let storageWarningShown = false;

function dedupe(ids: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const id of ids) {
    if (typeof id === 'string' && id && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

function readFromStorage(): string[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? dedupe(parsed) : [];
  } catch (err) {
    console.warn('[picks] Failed to read localStorage:', err);
    return null;
  }
}

export function getPicks(): string[] {
  if (memoryPicks !== null) return [...memoryPicks];
  const stored = readFromStorage();
  memoryPicks = stored ?? [];
  return [...memoryPicks];
}

function syncPicksUI(picks = getPicks()) {
  const count = String(picks.length);
  document.querySelectorAll('[data-picks-count]').forEach((el) => {
    el.textContent = count;
  });

  const set = new Set(picks);
  document.querySelectorAll<HTMLElement>('[data-pick-toggle]').forEach((btn) => {
    const id = btn.getAttribute('data-pick-toggle') || '';
    const picked = set.has(id);
    btn.classList.toggle('picked', picked);
    if (btn.hasAttribute('aria-pressed')) {
      btn.setAttribute('aria-pressed', picked ? 'true' : 'false');
    }
    const txt = btn.querySelector('.pick-txt');
    if (txt) txt.textContent = picked ? '찜 완료' : '찜하기';
  });
}

export function setPicks(ids: string[]): string[] {
  const clean = dedupe(ids);
  memoryPicks = [...clean];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  } catch (err) {
    console.warn('[picks] Failed to write localStorage:', err);
    if (!storageWarningShown) {
      storageWarningShown = true;
      toast('브라우저 저장소 제한으로 이 기기에 영구 저장되지 않습니다.');
    }
  }
  syncPicksUI(clean);
  window.dispatchEvent(new CustomEvent('osaka_picks_change', { detail: { picks: clean } }));
  return clean;
}

function togglePick(placeId: string): boolean {
  const current = getPicks();
  const idx = current.indexOf(placeId);
  let added = false;
  if (idx >= 0) {
    current.splice(idx, 1);
  } else {
    current.push(placeId);
    added = true;
  }
  setPicks(current);
  return added;
}

function refreshFromStorage() {
  const stored = readFromStorage();
  if (stored !== null) {
    memoryPicks = stored;
  }
  const picks = getPicks();
  syncPicksUI(picks);
  window.dispatchEvent(new CustomEvent('osaka_picks_change', { detail: { picks } }));
}

function initPicks() {
  syncPicksUI();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPicks);
} else {
  initPicks();
}

document.addEventListener('click', (e) => {
  const target = e.target as Element | null;
  const toggleBtn = target?.closest('[data-pick-toggle]');
  if (!toggleBtn) return;
  e.preventDefault();
  e.stopPropagation();
  const placeId = toggleBtn.getAttribute('data-pick-toggle');
  if (placeId) togglePick(placeId);
});

window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY) {
    refreshFromStorage();
  }
});

// 브라우저 뒤로가기(bfcache) 복원 시 찜 상태·배지 자동 동기화
window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    refreshFromStorage();
  }
});
