function initDisclosures() {
  const roots = document.querySelectorAll<HTMLElement>('[data-disclosure-root]');
  roots.forEach((root) => {
    if (root.dataset.disclosureBound === 'true') return;
    root.dataset.disclosureBound = 'true';

    const trigger = root.querySelector<HTMLButtonElement>('[data-disclosure-trigger]');
    const panel = root.querySelector<HTMLElement>('[data-disclosure-panel]');
    if (!trigger || !panel) return;

    const setOpen = (open: boolean) => {
      root.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    trigger.addEventListener('click', () => {
      setOpen(!root.classList.contains('is-open'));
    });

    if (root.hasAttribute('data-disclosure-autoclose')) {
      panel.addEventListener('click', (event) => {
        const target = event.target as HTMLElement | null;
        if (target?.closest('a, button')) {
          setOpen(false);
        }
      });
    }

    root.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && root.classList.contains('is-open')) {
        setOpen(false);
        trigger.focus();
      }
    });
  });
}

initDisclosures();
