// 상단 내비게이션: 모바일 메뉴 열기/닫기, 스크롤 시 그림자

import { $ } from './utils.ts';

export function initNav(): void {
  const header = $('#site-header');
  const toggle = $<HTMLButtonElement>('#menu-toggle');
  const menu = $('#mobile-menu');
  const desktop = window.matchMedia('(min-width: 768px)');

  const setOpen = (open: boolean): void => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    menu.hidden = !open;
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  desktop.addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });

  const onScroll = (): void => {
    header.classList.toggle('shadow-lg', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
