const DURATION = 1800; // мс
const easeOutCubic = (t) => 1 - (1 - t) ** 3;

const format = (value) => value.toLocaleString('ru-RU');

function animate(el) {
  const target = Number(el.dataset.counter);
  const suffix = el.dataset.counterSuffix ?? '';
  if (Number.isNaN(target)) return;

  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / DURATION, 1);
    el.textContent = format(Math.round(target * easeOutCubic(progress))) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

/**
 * Разметка:
 *   <ul data-counters>
 *     <li><span data-counter="600" data-counter-suffix="+">600+</span></li>
 *   </ul>
 * Без JS и при prefers-reduced-motion остаётся финальное значение из HTML.
 */
export function initCounters() {
  const groups = document.querySelectorAll('[data-counters]');
  if (!groups.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll('[data-counter]').forEach(animate);
        obs.unobserve(entry.target); // только при первом появлении
      });
    },
    { threshold: 0.4 }
  );

  groups.forEach((group) => {
    // стартуем с нуля, чтобы не было «мигания» финального значения
    group.querySelectorAll('[data-counter]').forEach((el) => {
      el.textContent = '0' + (el.dataset.counterSuffix ?? '');
    });
    observer.observe(group);
  });
}
