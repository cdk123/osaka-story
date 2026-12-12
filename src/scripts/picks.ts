const STORAGE_KEY = 'osaka_my_picks';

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

export function getPicks(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? dedupe(parsed) : [];
  } catch (err) {
    console.warn('[picks] Failed to read localStorage:', err);
    return [];
  }
}

export function syncPicksUI(picks = getPicks()) {
  const count = String(picks.length);
  document.querySelectorAll('[data-picks-count]').forEach((el) => {
    el.textContent = count;
    if (el.hasAttribute('data-hide-zero')) {
      if (picks.length === 0) el.setAttribute('hidden', 'true');
      else el.removeAttribute('hidden');
    }
  });

  const set = new Set(picks);
  document.querySelectorAll<HTMLElement>('[data-pick-toggle]').forEach((btn) => {
    const id = btn.getAttribute('data-pick-toggle') || '';
    const picked = set.has(id);
    btn.classList.toggle('picked', picked);
    btn.setAttribute('aria-pressed', picked ? 'true' : 'false');
  });
}

export function setPicks(ids: string[]): string[] {
  const clean = dedupe(ids);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  } catch (err) {
    console.warn('[picks] Failed to write localStorage:', err);
  }
  syncPicksUI(clean);
  window.dispatchEvent(new CustomEvent('osaka_picks_change', { detail: { picks: clean } }));
  return clean;
}

export function togglePick(placeId: string): boolean {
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
    const picks = getPicks();
    syncPicksUI(picks);
    window.dispatchEvent(new CustomEvent('osaka_picks_change', { detail: { picks } }));
  }
});
