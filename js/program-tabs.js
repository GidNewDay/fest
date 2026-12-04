/**
 * Табы программы фестиваля (WAI-ARIA tabs, автоматическая активация).
 * Данные дней — в DAYS.
 */

const DAYS = [
  {
    kicker: 'Заезд · 5 марта',
    title: 'День знакомства',
    image: 'images/poolside-victory.jpg',
    items: [
      'Заезд и размещение участников, ужин',
      'Знакомство команд и начало фестивального путешествия',
    ],
  },
  {
    kicker: 'Основная программа · 6 марта',
    title: 'День вдохновения',
    image: 'images/banner.jpg',
    items: [
      'Утренняя зарядка с олимпийскими чемпионами',
      'Встречи и мастер-классы с известными деятелями искусства и культуры нашей страны',
      'Лекции от заслуженных тренеров и мастеров спорта международного класса',
      'Спортивные тренировки с олимпийскими чемпионами',
      'Вечерняя развлекательная программа',
    ],
  },
  {
    kicker: 'Основная программа · 7 марта',
    title: 'День мастерства и открытий',
    image: 'images/day-07.jpg',
    items: [
      'Утренняя разминка и тренировки по направлениям',
      'Встречи, лекции и мастер-классы с известными представителями спорта, искусства и культуры',
      'Совместные тренировки с олимпийскими чемпионами',
      'Вечерняя развлекательная программа',
    ],
  },
  {
    kicker: 'Основная программа · 8 марта',
    title: 'День единства и праздника',
    image: 'images/day-08.jpg',
    items: [
      'Утренняя зарядка с олимпийскими чемпионами',
      'Встречи и лекции с представителями спорта, искусства и культуры',
      'Мастер-классы и спортивные тренировки с олимпийскими чемпионами',
      'Праздничный банкет для участников и сопровождающих в честь завершения фестиваля и Международного женского дня',
    ],
  },
  {
    kicker: 'Отъезд · 9 марта',
    title: 'День отъезда участников',
    image: 'images/experience.jpg',
    items: [
      'Завтрак и отъезд участников',
    ],
  },
];

const SWITCH_DELAY = 220; // мс, совпадает с transition у .program__panel

export function initProgramTabs() {
  const root = document.querySelector('.program');
  if (!root) return;

  const tablist = root.querySelector('[role="tablist"]');
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panel = root.querySelector('[role="tabpanel"]');
  if (!tablist || !panel || tabs.length !== DAYS.length) return;

  const kicker = panel.querySelector('.program__kicker');
  const title = panel.querySelector('.program__panel-title');
  const img = panel.querySelector('.program__img');
  const list = panel.querySelector('.program__list');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let current = Math.max(0, tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true'));
  let timer = 0;

  const render = (index) => {
    const day = DAYS[index];

    kicker.textContent = day.kicker;
    title.textContent = day.title;
    img.src = day.image;

    list.replaceChildren(
      ...day.items.map((text, i) => {
        const item = document.createElement('li');
        item.className = 'program__item';

        const num = document.createElement('span');
        num.className = 'program__item-num';
        num.setAttribute('aria-hidden', 'true');
        num.textContent = String(i + 1).padStart(2, '0');

        const label = document.createElement('span');
        label.className = 'program__item-text';
        label.textContent = text;

        item.append(num, label);
        return item;
      })
    );
  };

  const select = (index, { focus = false } = {}) => {
    const tab = tabs[index];
    if (focus) tab.focus();
    if (index === current) return;

    current = index;
    tabs.forEach((t, i) => {
      const active = i === index;
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);

    window.clearTimeout(timer);

    if (reduceMotion.matches) {
      render(index);
      return;
    }

    panel.classList.add('program__panel--changing');
    timer = window.setTimeout(() => {
      render(index);
      // кадр на применение нового контента, затем плавное появление
      requestAnimationFrame(() => panel.classList.remove('program__panel--changing'));
    }, SWITCH_DELAY);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
  });

  tablist.addEventListener('keydown', (event) => {
    const last = tabs.length - 1;
    let next;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        next = current === last ? 0 : current + 1;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        next = current === 0 ? last : current - 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    select(next, { focus: true });
  });
}
