// 기능 카드 렌더링

import { features } from './data.ts';
import { $, escapeHtml } from './utils.ts';

export function renderFeatures(): void {
  const grid = $('#feature-grid');
  grid.innerHTML = features
    .map(
      (feature, index) => `
      <article class="reveal group rounded-card border border-line bg-surface p-7 transition hover:-translate-y-1 hover:border-accent/60 motion-reduce:hover:translate-y-0" style="transition-delay:${index * 60}ms">
        <div class="mb-[18px] grid size-11 place-items-center rounded-xl bg-accent/15 text-[22px] transition group-hover:scale-110 motion-reduce:group-hover:scale-100" aria-hidden="true">${feature.icon}</div>
        <h3 class="mb-1.5 text-lg font-bold">${escapeHtml(feature.title)}</h3>
        <p class="text-[15px] text-muted">${escapeHtml(feature.description)}</p>
      </article>`,
    )
    .join('');
}
