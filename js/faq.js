/**
 * Аккордеон FAQ.
 * Разметка: .faq-item__trigger[aria-expanded][aria-controls] → .faq-item__panel
 * Раскрытие анимируется в CSS (grid-template-rows 0fr → 1fr).
 */

const SINGLE_OPEN = false; // false — ответы открываются независимо; true — при открытии одного остальные закрываются

export function initFaq() {
  const triggers = [...document.querySelectorAll('.faq-item__trigger')];
  if (!triggers.length) return;

  const getPanel = (trigger) => document.getElementById(trigger.getAttribute('aria-controls'));

  const setOpen = (trigger, open) => {
    const panel = getPanel(trigger);
    if (!panel) return;

    trigger.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('faq-item__panel--open', open);
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const willOpen = trigger.getAttribute('aria-expanded') !== 'true';

      if (willOpen && SINGLE_OPEN) {
        triggers.forEach((other) => {
          if (other !== trigger) setOpen(other, false);
        });
      }

      setOpen(trigger, willOpen);
    });
  });
}