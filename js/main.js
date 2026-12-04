/**
 * Точка входа. Каждый модуль экспортирует init-функции.
 */
import { initBurger, initScrollTop } from "./navigation.js";
import { initCounters } from "./counters.js";
import { initProgramTabs } from "./program-tabs.js";
import { initFaq } from "./faq.js"

const ready = (fn) => {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fn, { once: true });
  } else {
    fn();
  }
};

ready(() => {
  document.documentElement.classList.add("js");

  initBurger();
  initScrollTop();
  initCounters();
  initProgramTabs();
  initFaq();
});
