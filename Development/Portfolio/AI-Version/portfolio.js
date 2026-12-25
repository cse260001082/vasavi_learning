const get = selector => document.querySelector(selector);
const portfolio = get('#portfolio');
const original = get('#original');
const menu = get('#menu');
const links = get('#links');
const sections = Array.from(links.children, link => get(link.hash));
let savedPosition = 0;

function showMenu(open) {
  menu.setAttribute('aria-expanded', open);
  links.classList.toggle('open', open);
}

menu.addEventListener('click', () => {
  showMenu(!links.classList.contains('open'));
  if (links.classList.contains('open')) links.firstElementChild.focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('focusin', event => {
  if (!get('header').contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 940px)').addEventListener('change', () => showMenu(false));

function highlightSection() {
  get('header').classList.toggle('raised', scrollY > 1);
  let active = sections.findLast(section => section.getBoundingClientRect().top <= innerHeight * .36);
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) active = get('#contact');
  for (const link of links.children) {
    if (link.hash === '#' + active?.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();

function compare(before) {
  if (portfolio.hidden === before) return;
  if (before) savedPosition = scrollY;
  document.body.classList.toggle('comparing', before);
  get('#before').setAttribute('aria-pressed', before);
  get('#after').setAttribute('aria-pressed', !before);
  portfolio.hidden = before;
  original.hidden = !before;
  get('.skip').href = before ? '#original' : '#portfolio';
  window.scrollTo({ top: before ? 0 : savedPosition, behavior: 'instant' });
  highlightSection();
}
get('#before').addEventListener('click', () => compare(true));
get('#after').addEventListener('click', () => compare(false));
get('.wordmark').addEventListener('click', () => compare(false));
window.addEventListener('hashchange', () => {
  if (portfolio.hidden && location.hash !== '#original') {
    compare(false);
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
});

// Let the illustrated eyes follow the pointer slightly within the glasses.
const eyes = get('.eyes');
const portrait = get('.portrait');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
window.addEventListener('pointermove', event => {
  if (motion.matches || event.pointerType !== 'mouse' || portfolio.hidden) return;
  const box = portrait.getBoundingClientRect();
  if (box.bottom < 0) return;
  const x = event.clientX - (box.left + box.width * .5);
  const y = event.clientY - (box.top + box.height * .41);
  const distance = Math.max(150, Math.hypot(x, y));
  eyes.setAttribute('transform', 'translate(' + 5 * x / distance + ' ' + 4 * y / distance + ')');
}, { passive: true });

const skills = {
  cpp: {
    file: 'hello.cpp',
    story: 'C++ was my starting point in college. I like predicting the output before I run a program.',
    code: 'int score = 6;\nscore += 4;\ncout << score;',
    action: 'Show output',
    result: '10'
  },
  dsa: {
    file: 'array.txt',
    story: 'When I get stuck on an array problem, I draw boxes and number them from zero. Which value is at index 2?',
    code: 'index    0    1    2    3\nvalue   12    5    9    3',
    action: 'Check index 2',
    result: '9'
  },
  html: {
    file: 'index.html',
    story: 'I wrote the first version of this site in plain HTML. A heading was the very first thing on my page.',
    code: '<h1>Hello, Vasavi!</h1>',
    action: 'Render heading',
    result: 'Hello, Vasavi!'
  },
  css: {
    file: 'style.css',
    story: 'I wanted to know why every website feels different. Even two CSS rules can change how a label looks.',
    code: '.label {\n  background: #a8e6de;\n  border-radius: 14px;\n}',
    action: 'Apply CSS',
    result: 'Lagoon'
  },
  js: {
    file: 'script.js',
    story: 'JavaScript made my first button do something. Here’s a tiny counter that remembers every click.',
    code: 'let taps = 0;\nbutton.onclick = () => {\n  counter.textContent = ++taps;\n};',
    action: 'Tap me',
    result: '0'
  }
};
const tools = document.querySelectorAll('[data-skill]');
const experiment = get('#experiment');
const result = get('#result');
function explore(key) {
  for (const button of tools) button.setAttribute('aria-pressed', button.dataset.skill === key);
  const skill = skills[key];
  get('#filename').textContent = skill.file;
  get('#skill-story').textContent = skill.story;
  get('#sample').textContent = skill.code;
  experiment.textContent = skill.action;
  const alwaysVisible = key === 'css' || key === 'js';
  result.className = '';
  result.textContent = alwaysVisible ? skill.result : '';
  let taps = 0;
  let active = false;
  experiment.onclick = () => {
    if (key === 'js') {
      result.textContent = ++taps;
      return;
    }
    active = !active;
    result.classList.toggle('styled', key === 'css' && active);
    result.classList.toggle('heading-result', key === 'html' && active);
    result.textContent = alwaysVisible || active ? skill.result : '';
    experiment.textContent = active ? 'Reset' : skill.action;
  };
}
for (const button of tools) button.addEventListener('click', () => explore(button.dataset.skill));
explore('cpp');
