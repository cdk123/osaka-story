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

    const tabOrder: ('taxi' | 'entrance' | 'order')[] = ['taxi', 'entrance', 'order'];

    function selectTab(name: 'taxi' | 'entrance' | 'order', focusBtn = false) {
      tabBtns.forEach((btn) => {
        const active = btn.getAttribute('data-modal-tab') === name;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        btn.setAttribute('tabindex', active ? '0' : '-1');
        if (active && focusBtn) btn.focus();
      });
      tabOrder.forEach((key) => {
        const pane = panes[key];
        if (!pane) return;
        const active = key === name;
        pane.classList.toggle('active', active);
        if (active) pane.removeAttribute('hidden');
        else pane.setAttribute('hidden', 'true');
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
      if (dialog.open) return;
      selectTab('taxi');
      resetOrderSelections();
      dialog.showModal();
    });

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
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
      btn.addEventListener('keydown', (e) => {
        const cur = btn.getAttribute('data-modal-tab') as 'taxi' | 'entrance' | 'order' | null;
        if (!cur) return;
        const idx = tabOrder.indexOf(cur);
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          selectTab(tabOrder[(idx + 1) % tabOrder.length], true);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          selectTab(tabOrder[(idx - 1 + tabOrder.length) % tabOrder.length], true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          selectTab(tabOrder[0], true);
        } else if (e.key === 'End') {
          e.preventDefault();
          selectTab(tabOrder[tabOrder.length - 1], true);
        }
      });
    });
  }

  let copyResetTimer: ReturnType<typeof setTimeout> | undefined;
  document.getElementById('btn-copy-address')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget as HTMLElement;
    const text = btn.getAttribute('data-copy') || '';
    if (!text) return;
    if (!btn.hasAttribute('data-orig-label')) {
      btn.setAttribute('data-orig-label', (btn.textContent || '일본어 주소 & 상호 복사').trim());
    }
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(text);
      btn.textContent = '일본어 주소·상호 복사 완료';
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        const orig = btn.getAttribute('data-orig-label');
        if (orig) btn.textContent = orig;
      }, 1800);
      toast('일본어 주소와 상호를 복사했습니다.');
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
      '장소 링크를 복사했습니다. 메신저나 메모장에 붙여 넣으세요.'
    );
  });
}
