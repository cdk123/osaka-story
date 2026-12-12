import { toast } from './toast';
import { shareOrCopy } from './share';

export function initPlaceDetail() {
  const dialog = document.getElementById('show-driver-dialog') as HTMLDialogElement | null;
  const openBtn = document.getElementById('open-show-dialog');
  const scrollArea = document.getElementById('dialog-scroll-area');

  if (dialog && openBtn) {
    const tabBtns = dialog.querySelectorAll<HTMLElement>('[data-modal-tab]');
    const panes = {
      taxi: document.getElementById('modal-tab-taxi'),
      entrance: document.getElementById('modal-tab-entrance'),
      order: document.getElementById('modal-tab-order'),
    };

    function selectTab(name: 'taxi' | 'entrance' | 'order') {
      tabBtns.forEach((btn) => {
        const active = btn.getAttribute('data-modal-tab') === name;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      (Object.keys(panes) as ('taxi' | 'entrance' | 'order')[]).forEach((key) => {
        panes[key]?.classList.toggle('active', key === name);
      });
      if (scrollArea) scrollArea.scrollTop = 0;
    }

    const orderBtns = dialog.querySelectorAll<HTMLButtonElement>('[data-order-item]');

    function resetOrderSelections() {
      orderBtns.forEach((btn) => {
        btn.classList.remove('selected');
        btn.setAttribute('aria-pressed', 'false');
        const badge = btn.querySelector('.sig-hand');
        if (badge) badge.textContent = '선택';
      });
    }

    openBtn.addEventListener('click', () => {
      selectTab('taxi');
      resetOrderSelections();
      dialog.showModal();
    });

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener('close', () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    });

    orderBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = !btn.classList.contains('selected');
        btn.classList.toggle('selected', next);
        btn.setAttribute('aria-pressed', next ? 'true' : 'false');
        const badge = btn.querySelector('.sig-hand');
        if (badge) badge.textContent = next ? '✓ 선택됨' : '선택';
      });
    });

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = btn.getAttribute('data-modal-tab') as 'taxi' | 'entrance' | 'order' | null;
        if (t) selectTab(t);
      });
    });
  }

  document.getElementById('btn-copy-address')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget as HTMLElement;
    const text = btn.getAttribute('data-copy') || '';
    if (!text) return;
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(text);
      toast('일본어 주소와 상호가 복사되었습니다!');
    } catch (err) {
      console.warn('[place-detail] Address copy failed:', err);
      toast('주소 복사에 실패했습니다.');
    }
  });

  document.getElementById('btn-share-place')?.addEventListener('click', (e) => {
    const btn = e.currentTarget as HTMLElement;
    const title = btn.getAttribute('data-place-title') || '오사카 장소';
    void shareOrCopy(
      {
        title: `${title} — 알면 맛있는 오사카`,
        text: `오사카 추천 장소 [${title}] 상세 정보입니다:`,
        url: window.location.href,
      },
      '장소 링크가 복사되었습니다. 카톡에 붙여넣으세요.'
    );
  });
}
