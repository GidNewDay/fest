/**
 * Точка входа. Каждый модуль экспортирует init-функции.
 */
import { initBurger, initScrollTop } from './navigation.js';

const ready = (fn) => {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn, { once: true });
  } else {
    fn();
  }
};

ready(() => {
  document.documentElement.classList.add('js');

  initBurger();
  initScrollTop();
});
