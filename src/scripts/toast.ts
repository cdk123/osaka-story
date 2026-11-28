let timer: ReturnType<typeof setTimeout> | undefined;

export function toast(msg: string) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.removeAttribute('hidden');
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    el.setAttribute('hidden', 'true');
  }, 2500);
}
