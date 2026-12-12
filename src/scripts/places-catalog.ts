export function initPlacesCatalog() {
  const filterBar = document.getElementById('catalog-filter-bar');
  if (!filterBar) return;

  const searchInput = document.getElementById('catalog-search-input') as HTMLInputElement | null;
  const clearSearchBtn = document.getElementById('btn-clear-search');
  const areaSelect = document.getElementById('filter-area') as HTMLSelectElement | null;
  const companionSelect = document.getElementById('filter-companion') as HTMLSelectElement | null;
  const catChips = [...document.querySelectorAll<HTMLButtonElement>('[data-cat-chip]')];
  const subcatToggle = document.getElementById('btn-subcat-toggle');
  const subcatLabelEl = document.getElementById('subcat-active-label');
  const resetBtn = document.getElementById('btn-reset-filters');
  const resetEmptyBtn = document.getElementById('btn-reset-filters-empty');
  const matchingCountEl = document.getElementById('matching-count');
  const filterStatusEl = document.getElementById('catalog-filter-status');
  const noResultsBox = document.getElementById('no-results-box');
  const sectionBlocks = document.querySelectorAll<HTMLElement>('[data-section-block]');

  const validCats = new Set(catChips.map((chip) => chip.getAttribute('data-cat-chip') || ''));
  const subcatCount = catChips.filter((chip) => !chip.classList.contains('cat-group-chip')).length;
  let currentCat = 'all';

  function syncChips(selectedCat: string) {
    let activeSubLabel = '';
    catChips.forEach((chip) => {
      const val = chip.getAttribute('data-cat-chip') || '';
      const active = val === selectedCat;
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (active && !chip.classList.contains('cat-group-chip')) {
        const label = chip.getAttribute('data-cat-label') || chip.textContent?.trim() || '';
        const cnt = chip.querySelector('.chip-cnt')?.textContent?.trim();
        activeSubLabel = cnt ? `${label} (${cnt}곳)` : label;
      }
    });

    if (subcatLabelEl) {
      subcatLabelEl.textContent = activeSubLabel || `전체 (${subcatCount}개 분류)`;
    }
    subcatToggle?.classList.toggle('has-selection', Boolean(activeSubLabel));
  }

  function syncUrlQuery(cat: string, area: string) {
    try {
      const url = new URL(window.location.href);
      if (cat && cat !== 'all') url.searchParams.set('cat', cat);
      else url.searchParams.delete('cat');
      if (area && area !== 'all') url.searchParams.set('area', area);
      else url.searchParams.delete('area');
      const next = url.pathname + (url.search ? url.search : '') + url.hash;
      const cur = window.location.pathname + window.location.search + window.location.hash;
      if (next !== cur) {
        window.history.replaceState(window.history.state, '', next);
      }
    } catch (err) {
      console.warn('[places-catalog] Failed to sync URL query:', err);
    }
  }

  function applyFilters(shouldSyncUrl = true) {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const area = areaSelect?.value || 'all';
    const cat = currentCat;
    const comp = companionSelect?.value || 'all';

    if (clearSearchBtn) {
      if (query) clearSearchBtn.removeAttribute('hidden');
      else clearSearchBtn.setAttribute('hidden', 'true');
    }
    syncChips(cat);
    if (shouldSyncUrl) syncUrlQuery(cat, area);

    let totalMatched = 0;

    sectionBlocks.forEach((sec) => {
      const secId = sec.getAttribute('data-section-block') || '';
      const secGroup = sec.getAttribute('data-section-group') || '';
      const catMatchesSec = cat === 'all' || cat === secGroup || cat === secId;

      const cards = sec.querySelectorAll<HTMLElement>('.place-card-compact');
      let secMatched = 0;

      cards.forEach((card) => {
        const cardArea = card.getAttribute('data-area') || '';
        const cardComps = (card.getAttribute('data-companions') || '').split(',');
        const searchable = (
          card.getAttribute('data-search') ||
          card.querySelector('.card-body')?.textContent ||
          ''
        ).toLowerCase();

        const visible =
          catMatchesSec &&
          (area === 'all' || cardArea === area) &&
          (comp === 'all' || cardComps.includes(comp)) &&
          (!query || searchable.includes(query));

        if (visible) {
          card.removeAttribute('hidden');
          secMatched++;
          totalMatched++;
        } else {
          card.setAttribute('hidden', 'true');
        }
      });

      const secCountEl = sec.querySelector(`[data-sec-count="${secId}"]`);
      if (secCountEl) secCountEl.textContent = String(secMatched);

      if (secMatched > 0) {
        sec.removeAttribute('hidden');
        sec.classList.toggle('search-active', Boolean(query));
      } else {
        sec.setAttribute('hidden', 'true');
        sec.classList.remove('search-active');
      }
    });

    if (matchingCountEl) matchingCountEl.textContent = String(totalMatched);
    if (filterStatusEl) {
      filterStatusEl.textContent =
        totalMatched === 0 ? '조건에 맞는 장소가 없습니다.' : `총 ${totalMatched}곳의 장소가 표시됩니다.`;
    }
    if (noResultsBox) {
      if (totalMatched === 0) noResultsBox.removeAttribute('hidden');
      else noResultsBox.setAttribute('hidden', 'true');
    }
  }

  function resetAll() {
    currentCat = 'all';
    if (searchInput) searchInput.value = '';
    if (areaSelect) areaSelect.value = 'all';
    if (companionSelect) companionSelect.value = 'all';
    applyFilters(true);
  }

  catChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      currentCat = chip.getAttribute('data-cat-chip') || 'all';
      applyFilters(true);
    });
  });

  searchInput?.addEventListener('input', () => applyFilters(false));
  clearSearchBtn?.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    applyFilters(false);
  });
  areaSelect?.addEventListener('change', () => applyFilters(true));
  companionSelect?.addEventListener('change', () => applyFilters(false));
  resetBtn?.addEventListener('click', resetAll);
  resetEmptyBtn?.addEventListener('click', resetAll);

  // 초기 URL 쿼리 (?cat=, ?area=) 반영
  const params = new URLSearchParams(window.location.search);
  const initCat = params.get('cat');
  const initArea = params.get('area');
  if (initCat && validCats.has(initCat)) {
    currentCat = initCat;
  }
  if (initArea && areaSelect && [...areaSelect.options].some((o) => o.value === initArea)) {
    areaSelect.value = initArea;
  }
  applyFilters(false);
}
