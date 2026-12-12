// 요금제: 월간/연간 토글에 따라 가격을 데이터로부터 다시 렌더링

import { plans, YEARLY_DISCOUNT, type BillingCycle, type Plan } from './data.ts';
import { $, $$, escapeHtml } from './utils.ts';

const won = new Intl.NumberFormat('ko-KR');

interface PriceView {
  amount: string;
  unit: string;
  note: string;
}

/** 결제 주기에 맞는 월 환산 가격 (10원 단위 반올림) */
export function monthlyPriceFor(plan: Plan, cycle: BillingCycle): number | null {
  if (plan.monthlyPrice === null) return null;
  const price = cycle === 'yearly' ? plan.monthlyPrice * (1 - YEARLY_DISCOUNT) : plan.monthlyPrice;
  return Math.round(price / 10) * 10;
}

function getPriceView(plan: Plan, cycle: BillingCycle): PriceView {
  const price = monthlyPriceFor(plan, cycle);

  if (price === null) return { amount: '문의', unit: '', note: '조직 규모에 맞춘 견적 제공' };
  if (price === 0) return { amount: '₩0', unit: plan.unit, note: '영구 무료' };

  if (cycle === 'monthly') {
    return { amount: `₩${won.format(price)}`, unit: plan.unit, note: '매월 청구' };
  }

  const yearlyTotal = price * 12;
  const saved = (plan.monthlyPrice ?? 0) * 12 - yearlyTotal;
  return {
    amount: `₩${won.format(price)}`,
    unit: plan.unit,
    note: `연 ₩${won.format(yearlyTotal)} 청구 · ₩${won.format(saved)} 절약`,
  };
}

function priceMarkup(plan: Plan, cycle: BillingCycle): string {
  const view = getPriceView(plan, cycle);
  const unit = view.unit ? ` <small class="text-[15px] font-normal text-muted">/ ${escapeHtml(view.unit)}</small>` : '';
  return `
    <p class="mt-2 mb-1 text-[42px] leading-tight font-black tabular-nums">${escapeHtml(view.amount)}${unit}</p>
    <p class="text-xs font-medium text-accent-2">${escapeHtml(view.note)}</p>`;
}

function planMarkup(plan: Plan, cycle: BillingCycle): string {
  const popular = plan.popular === true;
  const cardClass = popular
    ? 'border-accent shadow-[0_0_0_1px_var(--color-accent),0_30px_60px_-30px_color-mix(in_oklab,var(--color-accent)_60%,transparent)]'
    : 'border-line';
  const badge = popular
    ? '<span class="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-bold text-accent">추천</span>'
    : '';

  return `
    <article class="reveal flex flex-col rounded-card border bg-surface p-8 ${cardClass}" aria-labelledby="plan-${plan.id}">
      <h3 id="plan-${plan.id}" class="flex items-center gap-2 text-base font-medium text-muted">${escapeHtml(plan.name)} ${badge}</h3>
      <div data-price="${plan.id}">${priceMarkup(plan, cycle)}</div>
      <p class="mt-3 text-muted">${escapeHtml(plan.description)}</p>
      <ul class="mt-[22px] mb-7 grid gap-2.5 text-[15px]">
        ${plan.features
          .map(
            (item) =>
              `<li class="flex gap-2.5"><span class="font-bold text-accent-2" aria-hidden="true">✓</span>${escapeHtml(item)}</li>`,
          )
          .join('')}
      </ul>
      <a class="btn ${popular ? 'btn-primary' : 'btn-ghost'} mt-auto w-full" href="${plan.cta.href}">${escapeHtml(plan.cta.label)}</a>
    </article>`;
}

export function initPricing(): void {
  const grid = $('#plan-grid');
  const buttons = $$<HTMLButtonElement>('[data-billing]');
  const status = $('#billing-status');
  let cycle: BillingCycle = 'monthly';

  grid.innerHTML = plans.map((plan) => planMarkup(plan, cycle)).join('');

  const setCycle = (next: BillingCycle): void => {
    cycle = next;
    for (const button of buttons) {
      const active = button.dataset['billing'] === cycle;
      button.setAttribute('aria-pressed', String(active));
    }
    for (const plan of plans) {
      const slot = grid.querySelector<HTMLElement>(`[data-price="${plan.id}"]`);
      if (slot) slot.innerHTML = priceMarkup(plan, cycle);
    }
    status.textContent = cycle === 'yearly' ? '연간 결제 가격으로 표시합니다. 20% 할인이 적용됩니다.' : '월간 결제 가격으로 표시합니다.';
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const value = button.dataset['billing'];
      if (value === 'monthly' || value === 'yearly') setCycle(value);
    });
  }

  setCycle(cycle);
}
