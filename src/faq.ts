// 접근성을 고려한 FAQ 아코디언 (button + aria-expanded + aria-controls)

import { faqs } from './data.ts';
import { $, escapeHtml } from './utils.ts';

export function initFaq(): void {
  const list = $('#faq-list');

  list.innerHTML = faqs
    .map(
      (item, i) => `
      <div class="border-b border-line">
        <h3>
          <button type="button" id="faq-q-${i}" aria-expanded="false" aria-controls="faq-a-${i}"
            class="group flex w-full items-center justify-between gap-4 py-5 text-left font-bold transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <span>${escapeHtml(item.question)}</span>
            <span class="grid size-7 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-300 group-aria-expanded:rotate-45 motion-reduce:transition-none" aria-hidden="true">+</span>
          </button>
        </h3>
        <div id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}" inert
          class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out data-[open=true]:grid-rows-[1fr] motion-reduce:transition-none">
          <div class="overflow-hidden">
            <p class="pb-5 text-muted">${escapeHtml(item.answer)}</p>
          </div>
        </div>
      </div>`,
    )
    .join('');

  list.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button[aria-controls]');
    if (!button) return;
    const panelId = button.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;

    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    panel.dataset['open'] = String(open);
    panel.inert = !open;
  });
}
