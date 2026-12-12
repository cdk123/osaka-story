import { toast } from './toast';

let activeRunId = 0;
let activeBtn: HTMLElement | null = null;
let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
let speakDelayTimer: ReturnType<typeof setTimeout> | undefined;
let cachedJaVoice: SpeechSynthesisVoice | null = null;

function findJapaneseVoice(): SpeechSynthesisVoice | null {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return cachedJaVoice;
  const exact = voices.find((v) => v.lang.toLowerCase() === 'ja-jp' && v.localService);
  const exactAny = voices.find((v) => v.lang.toLowerCase() === 'ja-jp');
  const prefix = voices.find((v) => v.lang.toLowerCase().startsWith('ja'));
  cachedJaVoice = exact || exactAny || prefix || null;
  return cachedJaVoice;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  findJapaneseVoice();
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    findJapaneseVoice();
  });
}

function resetButton(btn: HTMLElement) {
  const orig = btn.getAttribute('data-orig-label');
  if (orig !== null) btn.textContent = orig;
  btn.classList.remove('speaking');
  btn.setAttribute('aria-pressed', 'false');
}

function stopSpeaking(): boolean {
  activeRunId += 1;
  if (fallbackTimer) {
    clearTimeout(fallbackTimer);
    fallbackTimer = undefined;
  }
  if (speakDelayTimer) {
    clearTimeout(speakDelayTimer);
    speakDelayTimer = undefined;
  }
  let wasActive = false;
  if ('speechSynthesis' in window) {
    wasActive = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    if (wasActive) {
      window.speechSynthesis.cancel();
    }
  }
  if (activeBtn) {
    resetButton(activeBtn);
    activeBtn = null;
  }
  return wasActive;
}

document.addEventListener('click', (e) => {
  const target = e.target as Element | null;
  const speakBtn = target?.closest<HTMLElement>('[data-speak]');
  if (!speakBtn) return;
  e.preventDefault();

  const text = speakBtn.getAttribute('data-speak');
  if (!text) return;

  // 같은 버튼을 다시 누르면 재생 중지
  if (activeBtn === speakBtn) {
    stopSpeaking();
    return;
  }

  if ('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
    const canceledPrev = stopSpeaking();

    const runId = ++activeRunId;
    activeBtn = speakBtn;

    if (!speakBtn.hasAttribute('data-orig-label')) {
      speakBtn.setAttribute('data-orig-label', (speakBtn.textContent || '발음 듣기').trim());
    }
    speakBtn.textContent = '재생 중...';
    speakBtn.classList.add('speaking');
    speakBtn.setAttribute('aria-pressed', 'true');

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.9;
    const jaVoice = findJapaneseVoice();
    if (jaVoice) utterance.voice = jaVoice;

    const restore = () => {
      if (runId !== activeRunId) return;
      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
        fallbackTimer = undefined;
      }
      resetButton(speakBtn);
      if (activeBtn === speakBtn) activeBtn = null;
    };

    utterance.onend = restore;
    utterance.onerror = (ev) => {
      const code = (ev as SpeechSynthesisErrorEvent).error;
      restore();
      if (code && code !== 'canceled' && code !== 'interrupted') {
        toast('음성 재생에 실패했습니다. 기기 음량이나 브라우저 음성 설정을 확인해 주세요.');
      }
    };

    // 일부 브라우저에서 onend가 누락될 때를 대비한 안전 복구 타이머
    fallbackTimer = setTimeout(restore, Math.max(4500, text.length * 360));

    const startSpeak = () => {
      if (runId !== activeRunId) return;
      window.speechSynthesis.speak(utterance);
    };

    if (canceledPrev) {
      speakDelayTimer = setTimeout(startSpeak, 30);
    } else {
      startSpeak();
    }
  } else {
    toast('이 브라우저는 음성 재생을 지원하지 않습니다.');
  }
});

window.addEventListener('pagehide', stopSpeaking);
