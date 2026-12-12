// 고객 후기 캐러셀: 자동 재생, 호버/포커스 시 일시정지, 점 내비게이션, 키보드 화살표

import { testimonials } from './data.ts';
import { $, escapeHtml, prefersReducedMotion } from './utils.ts';

const AUTOPLAY_MS = 5000;

export function initCarousel(): void {
  const root = $('#testimonial-carousel');
  const track = $('[data-carousel-track]', root);
  const dots = $('[data-carousel-dots]', root);
  const prev = $<HTMLButtonElement>('[data-carousel-prev]', root);
  const next = $<HTMLButtonElement>('[data-carousel-next]', root);
  const toggle = $<HTMLButtonElement>('[data-carousel-toggle]', root);
  const total = testimonials.length;

  track.innerHTML = testimonials
    .map(
      (item, i) => `
      <figure class="w-full shrink-0 px-1" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${total}">
        <div class="mx-auto max-w-2xl rounded-card border border-line bg-surface p-8 text-center sm:p-10">
          <blockquote class="text-lg leading-relaxed sm:text-xl">“${escapeHtml(item.quote)}”</blockquote>
          <figcaption class="mt-6 flex items-center justify-center gap-3">
            <span class="grid size-11 place-items-center rounded-full bg-linear-135 from-accent to-accent-2 text-xs font-bold text-white" aria-hidden="true">${escapeHtml(item.initials)}</span>
            <span class="text-left">
              <span class="block font-bold">${escapeHtml(item.name)}</span>
              <span class="block text-sm text-muted">${escapeHtml(item.role)}</span>
            </span>
          </figcaption>
        </div>
      </figure>`,
    )
    .join('');

  dots.innerHTML = testimonials
    .map(
      (_, i) =>
        `<button type="button" class="h-2.5 w-2.5 rounded-full bg-line transition-all aria-[current=true]:w-7 aria-[current=true]:bg-accent" data-index="${i}" aria-label="${i + 1}번째 후기 보기"></button>`,
    )
    .join('');

  const slides = Array.from(track.children) as HTMLElement[];
  const dotButtons = Array.from(dots.children) as HTMLButtonElement[];

  let index = 0;
  let timer: number | undefined;
  let hoverPaused = false;
  let userStopped = prefersReducedMotion();

  const goTo = (target: number): void => {
    index = (target + total) % total;
    track.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.setAttribute('aria-hidden', String(!active));
      slide.inert = !active;
    });
    dotButtons.forEach((dot, i) => {
      if (i === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };

  const stop = (): void => {
    if (timer !== undefined) window.clearInterval(timer);
    timer = undefined;
  };

  const start = (): void => {
    stop();
    if (userStopped || hoverPaused || document.hidden) return;
    timer = window.setInterval(() => goTo(index + 1), AUTOPLAY_MS);
  };

  const updateToggle = (): void => {
    toggle.setAttribute('aria-label', userStopped ? '자동 재생 시작' : '자동 재생 정지');
    toggle.textContent = userStopped ? '▶' : '❚❚';
    track.setAttribute('aria-live', userStopped ? 'polite' : 'off');
  };

  prev.addEventListener('click', () => {
    goTo(index - 1);
    start();
  });
  next.addEventListener('click', () => {
    goTo(index + 1);
    start();
  });
  dots.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button[data-index]');
    if (!button) return;
    goTo(Number(button.dataset['index']));
    start();
  });
  toggle.addEventListener('click', () => {
    userStopped = !userStopped;
    updateToggle();
    start();
  });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(index + 1);
    }
  });

  // 마우스 호버 또는 키보드 포커스 중에는 일시정지
  root.addEventListener('mouseenter', () => {
    hoverPaused = true;
    stop();
  });
  root.addEventListener('mouseleave', () => {
    hoverPaused = root.contains(document.activeElement);
    start();
  });
  root.addEventListener('focusin', () => {
    hoverPaused = true;
    stop();
  });
  root.addEventListener('focusout', (event) => {
    if (event.relatedTarget instanceof Node && root.contains(event.relatedTarget)) return;
    hoverPaused = root.matches(':hover');
    start();
  });
  document.addEventListener('visibilitychange', start);

  goTo(0);
  updateToggle();
  start();
}
