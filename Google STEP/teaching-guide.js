/* Offline mentor controls. The sprint tracker owns its own progress keys. */
(function () {
  'use strict';

  const guide = globalThis.SprintTeachingGuide;
  const lessons = globalThis.SprintLessons;
  const get = id => document.getElementById(id);
  if (!guide || !lessons || !guide.schedule.every(day =>
    day.items.every(({ id }) => Object.hasOwn(lessons, id) && Object.hasOwn(guide.problems, id))
  )) {
    get('guide-error').hidden = false;
    return;
  }

  const { schedule, problems, days, toolkit } = guide;
  const items = new Map(schedule.flatMap(day => day.items.map(item => [item.id, item])));
  const tools = new Map(toolkit.map(tool => [tool.id, tool]));
  const dayViews = new Map();
  const problemViews = new Map();
  const stateKey = 'step-teaching-guide-v1';
  const seededIds = ['q_4_2', 'q_4_3'];
  const dateFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });
  const search = get('search');
  const presentation = get('presentation');
  const dateKey = date => [
    date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('-');

  function dateFromKey(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const date = new Date(value + 'T12:00:00');
    return Number.isNaN(date.getTime()) || dateKey(date) !== value ? null : date;
  }

  function dueDate(flagged) {
    const date = dateFromKey(flagged);
    date.setDate(date.getDate() + 3);
    return date;
  }

  function initialState(raw) {
    if (raw === null) {
      const today = dateKey(new Date());
      return { statuses: {}, queue: Object.fromEntries(seededIds.map(id => [id, today])), safe: false };
    }
    let saved;
    try { saved = JSON.parse(raw); } catch { saved = null; }
    const statuses = {};
    const queue = {};
    for (const { day } of schedule) {
      const status = saved?.statuses?.[day];
      if (status === 'prepped' || status === 'taught') statuses[day] = status;
    }
    for (const id of items.keys()) {
      const date = saved?.queue?.[id];
      if (dateFromKey(date)) queue[id] = date;
    }
    return { statuses, queue, safe: saved?.safe === true };
  }

  function loadState() {
    try {
      return initialState(localStorage.getItem(stateKey));
    } catch {
      get('storage-status').hidden = false;
      return initialState(null);
    }
  }

  let state = loadState();
  function save() {
    try {
      localStorage.setItem(stateKey, JSON.stringify(state));
      get('storage-status').hidden = true;
    } catch {
      get('storage-status').hidden = false;
    }
  }

  function el(tag, content, className) {
    const element = document.createElement(tag);
    if (content) element.textContent = content;
    if (className) element.className = className;
    return element;
  }

  function link(href, label) {
    const anchor = el('a', label);
    anchor.href = href;
    return anchor;
  }

  function list(tag, entries) {
    const element = el(tag);
    for (const entry of entries) element.append(el('li', entry));
    return element;
  }

  function terms(entries) {
    const dl = el('dl');
    for (const [term, description] of entries) {
      const body = el('dd');
      body.append(description);
      dl.append(el('dt', term), body);
    }
    return dl;
  }

  function details(summary, ...body) {
    const disclosure = el('details');
    disclosure.append(el('summary', summary), ...body);
    return disclosure;
  }

  function button(label, action) {
    const control = el('button', label);
    control.type = 'button';
    control.addEventListener('click', action);
    return control;
  }

  function titleText(title) {
    return title.replace(/\$([^$]+)\$/g, (_, math) => math.replaceAll('s_1', 's₁'));
  }

  function renderToolkit() {
    const cards = get('stl-cards');
    for (const tool of toolkit) {
      const card = el('article', '', 'card stl-card');
      card.id = 'tool-' + tool.id;
      const content = details('Teaching notes', terms([
        ['The pain point', el('div', tool.pain, 'pain')],
        ['Pen-and-paper mental model', tool.model],
        ['Minimal C++ API', list('ul', tool.api)],
        ['#1 beginner bug', tool.bug],
        ['Tiny toy trace', el('pre', tool.trace, 'trace')]
      ]));
      content.dataset.spoiler = '';
      card.append(el('h4', tool.title), link('#day-' + tool.firstDay, 'First use · Day ' + tool.firstDay), content);
      cards.append(card);
    }
  }

  function referenceText(id, seen = new Set()) {
    if (seen.has(id)) return '';
    seen.add(id);
    const problem = problems[id];
    return [...problem.uses.map(dep => referenceText(dep, seen)), problem.code].filter(Boolean).join('\n\n');
  }

  function renderProblem(item) {
    const { id, title } = item;
    const problem = problems[id];
    const lesson = lessons[id];
    const card = el('article', '', 'problem');
    card.id = id;
    const name = el('h4');
    name.append(link('#' + id, titleText(title)));
    const toggle = button('Queue cold re-solve', () => {
      if (state.queue[id]) delete state.queue[id];
      else state.queue[id] = dateKey(new Date());
      save();
      renderQueue();
    });
    const header = el('div', '', 'problem-header');
    header.append(name, toggle);

    const hints = details('Hint ladder',
      ...[
        ['1 · Gentle nudge', lesson.hint],
        ['2 · Structural clue', problem.clue],
        ['3 · Core invariant', problem.invariant || lesson.idea]
      ].map(([label, hint]) => {
        const step = details(label, el('p', hint));
        step.className = 'hint';
        return step;
      })
    );
    const pre = el('pre');
    pre.append(el('code', referenceText(id)));
    pre.tabIndex = 0;
    const reference = details('Minimal C++ reference', el('p', problem.cost), pre);
    const notes = details('Whiteboard teaching notes',
      terms([
        ['Brute force', problem.brute],
        ['Repeated work or extra state', problem.waste],
        ['Bridge to the better approach', problem.bridge],
        ['Pen-and-paper trace', el('pre', problem.trace, 'trace')],
        ['Socratic checks', list('ul', problem.questions)],
        ['Edge cases to break her first draft', list('ul', problem.edges)]
      ]), hints, reference
    );
    notes.dataset.spoiler = '';
    const safeNote = el('p', 'Teaching notes hidden in spoiler-safe mode.', 'presentation-note');
    safeNote.hidden = true;
    card.append(header, notes, safeNote);
    problemViews.set(id, { card, toggle, notes, safeNote, search: [title, ...problem.questions, problem.bridge].join(' ').toLowerCase() });
    return card;
  }

  function renderDays() {
    for (const { day, title, items: dayItems } of schedule) {
      const { topics, skim, tools: linkedTools } = days[day];
      const section = get('day-' + day);
      const titleBlock = el('div');
      titleBlock.append(...section.children);
      const status = el('select');
      status.setAttribute('aria-label', 'Day ' + day + ' mentor status');
      for (const [value, label] of [['', 'Unmarked'], ['prepped', 'Prepped'], ['taught', 'Taught']]) {
        const option = el('option', label);
        option.value = value;
        status.append(option);
      }
      status.value = state.statuses[day] || '';
      status.addEventListener('change', () => {
        if (status.value) state.statuses[day] = status.value;
        else delete state.statuses[day];
        save();
      });
      const header = el('div', '', 'day-header');
      header.append(titleBlock, status);
      const skimBlock = el('div', '', 'skim');
      const skimLabel = el('strong', day === 4 ? '5-minute pre-class skim · Cold Re-Solve Check' : '5-minute pre-class skim');
      const teachingSkim = el('p', day === 4 ? skim.replace('Cold Re-Solve Check. ', '') : skim);
      teachingSkim.dataset.mentorSkim = '';
      skimBlock.append(skimLabel, teachingSkim);
      if (linkedTools.length) {
        const prerequisites = el('p');
        prerequisites.append('C++ prerequisites · ');
        for (const [index, tool] of linkedTools.entries()) {
          if (index) prerequisites.append(' · ');
          prerequisites.append(link('#tool-' + tool, tools.get(tool).title));
        }
        skimBlock.append(prerequisites);
      } else {
        const prerequisite = day === 3 ? 'C++ prerequisites · Two vector indices and the bitwise XOR operator.'
          : day === 4 ? 'C++ prerequisites · Pairs, sort and a hash map from the starter kit.'
          : 'C++ prerequisites · Revisit only the toolkit used by the chosen review problem.';
        skimBlock.append(el('p', prerequisite));
      }
      section.append(header, skimBlock, ...dayItems.map(renderProblem));
      const anchor = link('#' + section.id, 'Day ' + day);
      anchor.append(el('span', ' · ' + titleText(title)));
      get('day-nav').append(anchor);
      dayViews.set(day, {
        section, anchor, status, search: ['day ' + day, title, topics, ...linkedTools.map(id => tools.get(id).title)].join(' ').toLowerCase()
      });
    }
  }

  function renderQueue() {
    for (const [id, view] of problemViews) {
      const queued = Object.hasOwn(state.queue, id);
      view.toggle.setAttribute('aria-pressed', String(queued));
      const label = queued ? 'Queued for re-solve' : 'Queue cold re-solve';
      view.toggle.textContent = label;
      view.toggle.setAttribute('aria-label', label + ' · ' + titleText(items.get(id).title));
    }
    const queue = get('queue-list');
    const focused = queue.contains(document.activeElement);
    const today = dateKey(new Date());
    const entries = Object.entries(state.queue).sort((a, b) => a[1].localeCompare(b[1]));
    queue.replaceChildren();
    let due = 0;
    for (const [id, flagged] of entries) {
      const day = id.split('_')[1];
      const date = dueDate(flagged);
      const isDue = dateKey(date) <= today;
      if (isDue) ++due;
      const entry = el('li', '', isDue ? 'due' : '');
      const summary = el('div');
      const dueLabel = el('time', (isDue ? 'Due · ' : 'Scheduled · ') + dateFormatter.format(date));
      dueLabel.dateTime = dateKey(date);
      summary.append(link('#' + id, 'Day ' + day + ' · ' + titleText(items.get(id).title)), dueLabel);
      const clear = button('Clear', () => {
        delete state.queue[id];
        save();
        renderQueue();
      });
      clear.setAttribute('aria-label', 'Clear ' + titleText(items.get(id).title) + ' from the queue');
      entry.append(summary, clear);
      queue.append(entry);
    }
    get('queue-status').textContent = entries.length ? entries.length + ' queued · ' + due + ' due' : 'The queue is empty.';
    if (focused) (queue.querySelector('button') || get('queue-title')).focus({ preventScroll: true });
  }

  function applyPresentation() {
    presentation.setAttribute('aria-pressed', String(state.safe));
    document.documentElement.toggleAttribute('data-spoiler-safe', state.safe);
    for (const disclosure of document.querySelectorAll('[data-spoiler]')) {
      if (state.safe) {
        disclosure.open = false;
        for (const nested of disclosure.querySelectorAll('details[open]')) nested.open = false;
      }
      disclosure.hidden = state.safe;
    }
    for (const view of problemViews.values()) view.safeNote.hidden = !state.safe;
  }

  function applySearch() {
    const query = search.value.trim().toLowerCase().replace(/\s+/g, ' ');
    let dayCount = 0, problemCount = 0;
    const dayNumber = /^(?:day )?(\d+)$/.exec(query);
    for (const { day, items: dayItems } of schedule) {
      const view = dayViews.get(day);
      const dayMatches = dayNumber ? Number(dayNumber[1]) === day : view.search.includes(query);
      let shown = 0;
      for (const { id } of dayItems) {
        const problem = problemViews.get(id);
        const matches = dayMatches || (!dayNumber && problem.search.includes(query));
        problem.card.hidden = !matches;
        shown += Number(matches);
      }
      view.section.hidden = shown === 0;
      view.anchor.hidden = shown === 0;
      dayCount += Number(shown > 0);
      problemCount += shown;
    }
    get('search-status').textContent = query
      ? (dayCount ? dayCount + ' matching days · ' + problemCount + ' items' : 'No matches. Clear the search to see all days.')
      : schedule.length + ' days · ' + items.size + ' items';
  }

  function revealAnchor() {
    const id = location.hash.slice(1);
    const target = get(id);
    const day = target?.closest('.day');
    if (day && (day.hidden || target.hidden)) {
      search.value = '';
      applySearch();
    }
    const tool = target?.closest('.stl-card');
    if (tool && !state.safe) tool.querySelector('details').open = true;
    for (const { anchor } of dayViews.values()) {
      if (day && anchor.hash === '#' + day.id) anchor.setAttribute('aria-current', 'location');
      else anchor.removeAttribute('aria-current');
    }
    target?.scrollIntoView({ block: 'start' });
  }

  renderToolkit();
  renderDays();
  get('queue-title').tabIndex = -1;
  for (const section of document.querySelectorAll('[data-interactive]')) section.hidden = false;
  save();
  renderQueue();
  applyPresentation();
  applySearch();
  if (location.hash) requestAnimationFrame(revealAnchor);
  window.addEventListener('hashchange', revealAnchor);
  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor && anchor.hash === location.hash) requestAnimationFrame(revealAnchor);
  });
  window.addEventListener('pageshow', renderQueue);
  window.addEventListener('storage', event => {
    if (event.key !== stateKey && event.key !== null) return;
    state = initialState(event.newValue);
    for (const [day, view] of dayViews) view.status.value = state.statuses[day] || '';
    renderQueue();
    applyPresentation();
  });
  search.addEventListener('input', applySearch);
  presentation.addEventListener('click', () => {
    state.safe = !state.safe;
    save();
    applyPresentation();
  });
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
        !event.target.closest('input, textarea, select, [contenteditable]')) {
      event.preventDefault();
      search.focus();
    }
  });
})();

