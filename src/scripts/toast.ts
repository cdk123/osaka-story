let timer: ReturnType<typeof setTimeout> | undefined;

type PopoverElement = HTMLElement & {
  showPopover?: () => void;
  hidePopover?: () => void;
};

function hideToast(el: PopoverElement) {
  if (typeof el.hidePopover === 'function') {
    try {
      if (el.matches(':popover-open')) el.hidePopover();
    } catch (err) {
      console.warn('[toast] hidePopover failed:', err);
    }
  }
  el.setAttribute('hidden', 'true');
}

export function toast(msg: string) {
  const el = document.getElementById('toast') as PopoverElement | null;
  if (!el) return;

  // 동일 메시지 연속 호출 시에도 스크린리더 aria-live가 재발화되도록 텍스트를 비운 뒤 갱신
  el.textContent = '';
  el.removeAttribute('hidden');
  if (typeof el.showPopover === 'function') {
    try {
      if (el.matches(':popover-open')) el.hidePopover?.();
      el.showPopover();
    } catch (err) {
      console.warn('[toast] showPopover failed:', err);
    }
  }
  requestAnimationFrame(() => {
    el.textContent = msg;
  });

  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    hideToast(el);
  }, 2500);
}
