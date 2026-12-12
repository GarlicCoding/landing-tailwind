import './style.css';

import { initCarousel } from './carousel.ts';
import { initFaq } from './faq.ts';
import { renderFeatures } from './features.ts';
import { initNav } from './nav.ts';
import { initPricing } from './pricing.ts';
import { initReveal } from './reveal.ts';
import { initSignup } from './signup.ts';
import { initTheme } from './theme.ts';

initTheme();
initNav();
renderFeatures();
initPricing();
initCarousel();
initFaq();
initSignup();
initReveal();

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
