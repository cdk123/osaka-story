import { toast } from './toast';

document.addEventListener('click', (e) => {
  const target = e.target as Element | null;
  const speakBtn = target?.closest<HTMLElement>('[data-speak]');
  if (!speakBtn) return;
  e.preventDefault();

  const text = speakBtn.getAttribute('data-speak');
  if (!text) return;

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    document.querySelectorAll<HTMLElement>('[data-speak][data-orig-html]').forEach((btn) => {
      const orig = btn.getAttribute('data-orig-html');
      if (orig !== null) btn.innerHTML = orig;
    });

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.9;

    if (!speakBtn.hasAttribute('data-orig-html')) {
      speakBtn.setAttribute('data-orig-html', speakBtn.innerHTML);
    }
    const origHtml = speakBtn.getAttribute('data-orig-html');
    speakBtn.textContent = '🔊 재생 중...';

    const restore = () => {
      if (origHtml !== null) speakBtn.innerHTML = origHtml;
    };
    utterance.onend = restore;
    utterance.onerror = restore;

    window.speechSynthesis.speak(utterance);
  } else {
    toast('이 브라우저는 음성 재생을 지원하지 않습니다.');
  }
});
