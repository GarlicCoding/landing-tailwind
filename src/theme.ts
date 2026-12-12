// 다크/라이트 테마 전환 (localStorage 저장, 최초에는 시스템 설정을 따름)

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'flowly-theme';
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function storeTheme(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // 저장소를 쓸 수 없는 환경에서는 현재 세션에만 적용
  }
}

export function getPreferredTheme(): Theme {
  return readStoredTheme() ?? (systemDark.matches ? 'dark' : 'light');
}

function applyTheme(theme: Theme, buttons: readonly HTMLButtonElement[]): void {
  const isDark = theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  for (const button of buttons) {
    button.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  }
}

export function initTheme(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]'));
  applyTheme(getPreferredTheme(), buttons);

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const next: Theme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      storeTheme(next);
      applyTheme(next, buttons);
    });
  }

  // 사용자가 직접 고르지 않았다면 시스템 설정 변경을 따라감
  systemDark.addEventListener('change', (event) => {
    if (readStoredTheme() === null) applyTheme(event.matches ? 'dark' : 'light', buttons);
  });
}
