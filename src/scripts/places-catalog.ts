export function initPlacesCatalog() {
  const filterBar = document.getElementById('catalog-filter-bar');
  if (!filterBar) return;

  const searchInput = document.getElementById('catalog-search-input') as HTMLInputElement | null;
  const clearSearchBtn = document.getElementById('btn-clear-search');
  const areaSelect = document.getElementById('filter-area') as HTMLSelectElement | null;
  const categorySelect = document.getElementById('filter-category') as HTMLSelectElement | null;
  const companionSelect = document.getElementById('filter-companion') as HTMLSelectElement | null;
  const catChips = document.querySelectorAll<HTMLElement>('[data-cat-chip]');
  const resetBtn = document.getElementById('btn-reset-filters');
  const resetEmptyBtn = document.getElementById('btn-reset-filters-empty');
  const matchingCountEl = document.getElementById('matching-count');
  const filterStatusEl = document.getElementById('catalog-filter-status');
  const noResultsBox = document.getElementById('no-results-box');
  const sectionBlocks = document.querySelectorAll<HTMLElement>('[data-section-block]');

  function syncChips(selectedCat: string, scrollActive = false) {
    catChips.forEach((chip) => {
      const active = chip.getAttribute('data-cat-chip') === selectedCat;
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (active && scrollActive) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        chip.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      }
    });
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

  function applyFilters(scrollActiveChip = false, shouldSyncUrl = true) {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const area = areaSelect?.value || 'all';
    const cat = categorySelect?.value || 'all';
    const comp = companionSelect?.value || 'all';

    if (clearSearchBtn) {
      if (query) clearSearchBtn.removeAttribute('hidden');
      else clearSearchBtn.setAttribute('hidden', 'true');
    }
    syncChips(cat, scrollActiveChip);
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
    if (searchInput) searchInput.value = '';
    if (areaSelect) areaSelect.value = 'all';
    if (categorySelect) categorySelect.value = 'all';
    if (companionSelect) companionSelect.value = 'all';
    applyFilters(false, true);
  }

  catChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const val = chip.getAttribute('data-cat-chip') || 'all';
      if (categorySelect) categorySelect.value = val;
      applyFilters(false, true);
    });
  });

  searchInput?.addEventListener('input', () => applyFilters(false, false));
  clearSearchBtn?.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    applyFilters(false, false);
  });
  areaSelect?.addEventListener('change', () => applyFilters(false, true));
  categorySelect?.addEventListener('change', () => applyFilters(true, true));
  companionSelect?.addEventListener('change', () => applyFilters(false, false));
  resetBtn?.addEventListener('click', resetAll);
  resetEmptyBtn?.addEventListener('click', resetAll);

  // 초기 URL 쿼리 (?cat=, ?area=) 반영
  const params = new URLSearchParams(window.location.search);
  const initCat = params.get('cat');
  const initArea = params.get('area');
  if (initCat && categorySelect && [...categorySelect.options].some((o) => o.value === initCat)) {
    categorySelect.value = initCat;
  }
  if (initArea && areaSelect && [...areaSelect.options].some((o) => o.value === initArea)) {
    areaSelect.value = initArea;
  }
  applyFilters(Boolean(initCat), false);
}
