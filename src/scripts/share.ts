import { toast } from './toast';

export interface SharePayload {
  title: string;
  text: string;
  url: string;
}

/**
 * Web Share API 우선 공유, 미지원·오류 시 클립보드 복사로 안전 폴백(Fail-Closed).
 * 사용자의 명시적 공유 취소(AbortError)만 조용히 종료한다.
 */
export async function shareOrCopy(
  payload: SharePayload,
  copiedMessage: string,
  failedMessage = '링크 복사에 실패했습니다. 주소창에서 직접 복사해 주세요.'
): Promise<void> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share(payload);
      return;
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      console.warn('[share] Web Share API failed, falling back to clipboard:', err);
    }
  }

  try {
    await navigator.clipboard.writeText(payload.url);
    toast(copiedMessage);
  } catch (err) {
    console.warn('[share] Clipboard write failed:', err);
    toast(failedMessage);
  }
}
