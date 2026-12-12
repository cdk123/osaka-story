import { getPicks, setPicks } from './picks';
import { toast } from './toast';
import { shareOrCopy } from './share';

interface LitePlace {
  id: string;
  nameKo: string;
  nameJa: string;
  area: string;
  areaLabel: string;
  categoryLabel: string;
  image: string;
}

export function initPicksPage() {
  const liteEl = document.getElementById('places-lite');
  if (!liteEl) return;

  const placesList: LitePlace[] = JSON.parse(liteEl.textContent || '[]');
  const placesMap = new Map(placesList.map((p) => [p.id, p]));
  const validIds = new Set(placesList.map((p) => p.id));

  let pendingSharedPicks: string[] = [];

  function sanitize(ids: string[]): string[] {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const id of ids) {
      if (id && validIds.has(id) && !seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    }
    return out;
  }

  function cleanPicksParamFromUrl() {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('picks')) {
        url.searchParams.delete('picks');
        window.history.replaceState(window.history.state, '', url.toString());
      }
    } catch (err) {
      console.warn('[picks-page] Failed to clean URL query param:', err);
    }
  }

  function renderPicksView() {
    const rawPicks = getPicks();
    const myPicks = sanitize(rawPicks);
    if (rawPicks.length !== myPicks.length) {
      setPicks(myPicks);
      return;
    }
    const totalNum = document.getElementById('picks-total-num');
    if (totalNum) totalNum.textContent = String(myPicks.length);

    const emptyState = document.getElementById('picks-empty-state');
    if (myPicks.length === 0) {
      emptyState?.removeAttribute('hidden');
      document.querySelectorAll('.picks-area-section').forEach((s) => s.setAttribute('hidden', 'true'));
      return;
    }

    emptyState?.setAttribute('hidden', 'true');

    const groups: Record<string, LitePlace[]> = {
      namba: [],
      shinsaibashi: [],
      umeda: [],
      other: [],
    };

    for (const id of myPicks) {
      const place = placesMap.get(id);
      if (place) {
        const areaKey = groups[place.area] ? place.area : 'other';
        groups[areaKey].push(place);
      }
    }

    for (const area of Object.keys(groups)) {
      const sec = document.getElementById(`area-group-${area}`);
      const grid = document.getElementById(`grid-${area}`);
      const countEl = document.getElementById(`count-${area}`);
      const items = groups[area];
      if (!sec || !grid) continue;

      if (items.length === 0) {
        sec.setAttribute('hidden', 'true');
        grid.innerHTML = '';
        continue;
      }

      sec.removeAttribute('hidden');
      if (countEl) countEl.textContent = String(items.length);
      grid.innerHTML = '';

      for (const place of items) {
        const card = document.createElement('article');
        card.className = 'picked-lite-card';

        const link = document.createElement('a');
        link.className = 'picked-lite-link';
        link.href = `/places/${place.id}/`;

        const img = document.createElement('img');
        img.className = 'picked-lite-thumb';
        img.src = place.image;
        img.alt = place.nameKo;
        img.loading = 'lazy';

        const info = document.createElement('div');
        info.className = 'picked-lite-info';

        const cat = document.createElement('span');
        cat.className = 'picked-lite-cat';
        cat.textContent = place.categoryLabel;

        const ko = document.createElement('strong');
        ko.className = 'picked-lite-ko';
        ko.textContent = place.nameKo;

        const ja = document.createElement('span');
        ja.className = 'picked-lite-ja';
        ja.lang = 'ja';
        ja.textContent = place.nameJa;

        info.append(cat, ko, ja);
        link.append(img, info);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'icon-btn picked-lite-remove picked';
        removeBtn.setAttribute('data-pick-toggle', place.id);
        removeBtn.setAttribute('aria-pressed', 'true');
        removeBtn.setAttribute('aria-label', `${place.nameKo} 찜 해제`);
        removeBtn.textContent = '♥';

        card.append(link, removeBtn);
        grid.appendChild(card);
      }
    }
  }

  const sharePicksBtn = document.getElementById('btn-share-picks-link');
  sharePicksBtn?.addEventListener('click', () => {
    const myPicks = sanitize(getPicks());
    if (myPicks.length === 0) {
      toast('아직 찜한 장소가 없습니다! 먼저 하트로 찜해보세요.');
      return;
    }
    const shareUrl = new URL('/picks/', window.location.origin);
    shareUrl.searchParams.set('picks', myPicks.join(','));

    void shareOrCopy(
      {
        title: '내가 찜한 오사카 미식·명소 코스',
        text: `오사카 여행에서 가보고 싶은 장소 ${myPicks.length}곳을 정리했습니다! 확인해 보세요:`,
        url: shareUrl.toString(),
      },
      '공유 링크가 복사되었습니다. 단톡방이나 메모장에 붙여넣으세요.'
    );
  });

  const confirmDialog = document.getElementById('picks-confirm-dialog') as HTMLDialogElement | null;
  const confirmTitle = document.getElementById('confirm-dialog-title');
  const confirmMsg = document.getElementById('confirm-dialog-msg');

  function askConfirm(title: string, msg: string): Promise<boolean> {
    return new Promise((resolve) => {
      if (!confirmDialog) {
        resolve(false);
        return;
      }
      if (confirmTitle) confirmTitle.textContent = title;
      if (confirmMsg) confirmMsg.textContent = msg;
      confirmDialog.returnValue = '';
      confirmDialog.addEventListener(
        'close',
        () => {
          resolve(confirmDialog.returnValue === 'confirm');
        },
        { once: true }
      );
      confirmDialog.showModal();
    });
  }

  confirmDialog?.addEventListener('click', (e) => {
    if (e.target === confirmDialog) {
      confirmDialog.close('cancel');
    }
  });

  const clearAllBtn = document.getElementById('btn-clear-all-picks');
  if (clearAllBtn) {
    clearAllBtn.addEventListener('click', async () => {
      const myPicks = sanitize(getPicks());
      if (myPicks.length === 0) {
        toast('이미 찜 목록이 비어 있습니다.');
        return;
      }
      if (await askConfirm('찜 목록 비우기', '찜한 모든 장소를 삭제하시겠습니까?')) {
        setPicks([]);
        toast('찜 목록을 비웠습니다.');
      }
    });
  }

  function checkIncomingSharedPicks() {
    const urlParams = new URLSearchParams(window.location.search);
    const incoming = urlParams.get('picks');
    if (!incoming) return;

    const items = sanitize(incoming.split(',').filter(Boolean));
    if (items.length === 0) {
      cleanPicksParamFromUrl();
      return;
    }

    pendingSharedPicks = items;
    const myPicks = sanitize(getPicks());

    if (myPicks.length === 0) {
      setPicks(pendingSharedPicks);
      cleanPicksParamFromUrl();
      toast(`공유받은 ${pendingSharedPicks.length}곳을 내 찜에 담았습니다.`);
      return;
    }

    const banner = document.getElementById('shared-picks-banner');
    const countText = document.getElementById('shared-banner-count-text');
    if (banner) {
      banner.removeAttribute('hidden');
      if (countText) {
        countText.textContent = `친구의 추천 ${pendingSharedPicks.length}곳 / 현재 내 찜 ${myPicks.length}곳`;
      }
    }
  }

  const banner = document.getElementById('shared-picks-banner');
  document.getElementById('btn-merge-picks')?.addEventListener('click', () => {
    const merged = sanitize([...getPicks(), ...pendingSharedPicks]);
    setPicks(merged);
    banner?.setAttribute('hidden', 'true');
    cleanPicksParamFromUrl();
    toast('친구의 찜 목록이 내 찜에 안전하게 합쳐졌습니다!');
  });

  document.getElementById('btn-replace-picks')?.addEventListener('click', async () => {
    if (await askConfirm('찜 목록 교체', '기존 내 찜 목록을 지우고 친구의 찜 목록으로 완전히 교체하시겠습니까?')) {
      setPicks(pendingSharedPicks);
      banner?.setAttribute('hidden', 'true');
      cleanPicksParamFromUrl();
      toast('친구의 찜 목록으로 교체되었습니다!');
    }
  });

  document.getElementById('btn-ignore-picks')?.addEventListener('click', () => {
    banner?.setAttribute('hidden', 'true');
    cleanPicksParamFromUrl();
  });

  window.addEventListener('osaka_picks_change', renderPicksView);
  checkIncomingSharedPicks();
  renderPicksView();
}
