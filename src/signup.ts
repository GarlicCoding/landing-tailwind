// 이메일 신청 폼: 클라이언트 측 검증과 성공 토스트

import { $ } from './utils.ts';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TOAST_MS = 4000;

export type EmailValidation = { ok: true } | { ok: false; message: string };

export function validateEmail(raw: string): EmailValidation {
  const value = raw.trim();
  if (value === '') return { ok: false, message: '이메일 주소를 입력해 주세요.' };
  if (!EMAIL_PATTERN.test(value)) return { ok: false, message: '올바른 이메일 형식이 아닙니다. 예: name@company.com' };
  return { ok: true };
}

let toastTimer: number | undefined;

function showToast(message: string): void {
  const toast = $('#toast');
  $('[data-toast-message]', toast).textContent = message;
  toast.hidden = false;
  // 애니메이션을 다시 실행하기 위해 클래스를 재적용
  toast.classList.remove('animate-toast-in');
  void toast.offsetWidth;
  toast.classList.add('animate-toast-in');

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, TOAST_MS);
}

export function initSignup(): void {
  const form = $<HTMLFormElement>('#signup-form');
  const input = $<HTMLInputElement>('#signup-email');
  const error = $('#signup-error');

  const setError = (message: string | null): void => {
    error.textContent = message ?? '';
    error.hidden = message === null;
    input.setAttribute('aria-invalid', String(message !== null));
  };

  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true' && validateEmail(input.value).ok) setError(null);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const result = validateEmail(input.value);
    if (!result.ok) {
      setError(result.message);
      input.focus();
      return;
    }
    setError(null);
    form.reset();
    showToast('신청이 완료되었습니다! 곧 초대 메일을 보내드릴게요.');
  });
}
