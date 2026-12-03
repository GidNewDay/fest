const DESKTOP_QUERY = '(min-width: 1024px)';
const SCROLL_THRESHOLD = 400;

/** Бургер-меню: открытие/закрытие, aria, Esc, закрытие по клику на ссылку и при переходе на десктоп */
export function initBurger() {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  if (!burger || !nav) return;

  const desktop = window.matchMedia(DESKTOP_QUERY);
  const isOpen = () => burger.getAttribute('aria-expanded') === 'true';

  const setOpen = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    burger.classList.toggle('burger--active', open);
    nav.classList.toggle('nav--open', open);
    document.documentElement.classList.toggle('is-menu-open', open);
  };

  burger.addEventListener('click', () => setOpen(!isOpen()));

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      burger.focus();
    }
  });

  desktop.addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}

/** Кнопка «Наверх»: показ после прокрутки, плавный скролл */
export function initScrollTop() {
  const button = document.querySelector('.scroll-top');
  if (!button) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let ticking = false;

  const update = () => {
    button.classList.toggle('scroll-top--visible', window.scrollY > SCROLL_THRESHOLD);
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });

  update();
}
