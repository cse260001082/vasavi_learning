/* One active clock, with a separate reading for each mode. */
(() => {
  'use strict';

  const trigger = document.getElementById('study-timer');
  const triggerText = document.getElementById('clockTriggerText');
  const panel = document.getElementById('clockPanel');
  const display = document.getElementById('timerDisplay');
  const status = document.getElementById('timerState');
  const progress = document.getElementById('timerProgress');
  const announcement = document.getElementById('clockAnnouncement');
  const presets = document.getElementById('clockPresets');
  const primary = document.getElementById('startTimerBtn');
  const reset = document.getElementById('resetTimerBtn');
  const modeButtons = panel.querySelectorAll('[data-clock-mode]');
  const presetButtons = presets.querySelectorAll('[data-mins]');

  const clocks = {
    timer: { limitMs: 45 * 60000, elapsedMs: 0, startedAt: null, state: 'ready' },
    stopwatch: { limitMs: Infinity, elapsedMs: 0, startedAt: null, state: 'ready' },
  };
  const actions = { ready: 'Start', running: 'Pause', paused: 'Resume', complete: 'Start again' };
  const completeText = 'Session complete. Time for a stretch!';
  let mode = 'timer';
  let interval;

  function elapsed(clock, now) {
    const runningMs = clock.startedAt === null ? 0 : Math.max(0, now - clock.startedAt);
    return Math.min(clock.elapsedMs + runningMs, clock.limitMs);
  }

  function format(seconds, showHours) {
    const pad = value => String(value).padStart(2, '0');
    const minutes = Math.floor(seconds / 60);
    const tail = pad(showHours ? minutes % 60 : minutes) + ':' + pad(seconds % 60);
    return showHours ? pad(Math.floor(minutes / 60)) + ':' + tail : tail;
  }

  function setText(element, value) {
    if (element.textContent !== value) element.textContent = value;
  }

  function render(now = Date.now()) {
    const clock = clocks[mode];
    const isTimer = mode === 'timer';
    const label = isTimer ? 'Timer' : 'Stopwatch';
    const timeMs = elapsed(clock, now);
    const seconds = isTimer ? Math.ceil((clock.limitMs - timeMs) / 1000) : Math.floor(timeMs / 1000);
    const digits = format(seconds, !isTimer && seconds >= 3600);
    const { state } = clock;

    setText(display, digits);
    setText(status, { ready: 'Ready', running: isTimer ? 'Focusing' : 'Running', paused: 'Paused', complete: completeText }[state]);
    setText(primary, actions[state]);
    const triggerLabel = state === 'ready' ? label : state === 'complete' ? 'Timer done' : label + ' ' + digits;
    setText(triggerText, triggerLabel);

    if (panel.dataset.focusState !== clocks.timer.state) panel.dataset.focusState = clocks.timer.state;
    if (trigger.dataset.state !== state) trigger.dataset.state = state;
    reset.disabled = state === 'ready';

    if (isTimer) {
      const total = clock.limitMs / 1000;
      if (progress.max !== total) progress.max = total;
      if (progress.value !== total - seconds) progress.value = total - seconds;
    }
  }

  function settle(now, pause = false) {
    const clock = clocks[mode];
    if (clock.state !== 'running') return;
    const timeMs = elapsed(clock, now);
    const finished = timeMs === clock.limitMs;
    if (!pause && !finished) return;
    clock.elapsedMs = timeMs;
    clock.startedAt = null;
    clock.state = finished ? 'complete' : 'paused';
    clearInterval(interval);
    if (finished && !panel.matches(':popover-open')) setText(announcement, completeText);
  }

  function update() {
    const now = Date.now();
    const state = clocks[mode].state;
    settle(now);
    if (state !== clocks[mode].state) renderControls();
    render(now);
  }

  function renderControls() {
    const { state, limitMs } = clocks[mode];
    const isTimer = mode === 'timer';
    presets.hidden = !isTimer;
    progress.hidden = !isTimer;
    display.setAttribute('aria-label', isTimer ? 'Time remaining' : 'Elapsed time');
    for (const button of modeButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.clockMode === mode));
    }
    for (const button of presetButtons) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.mins) * 60000 === limitMs));
      button.disabled = state === 'running' || state === 'paused';
    }
  }

  function selectMode(next) {
    if (next === mode) return;
    settle(Date.now(), true);
    mode = next;
    renderControls();
    render();
  }

  function start() {
    const clock = clocks[mode];
    if (clock.state === 'running') return;
    setText(announcement, '');
    if (clock.state === 'complete') clock.elapsedMs = 0;
    clock.startedAt = Date.now();
    clock.state = 'running';
    interval = setInterval(update, 250);
    renderControls();
    render();
  }

  function resetClock() {
    const clock = clocks[mode];
    clearInterval(interval);
    clock.elapsedMs = 0;
    clock.startedAt = null;
    clock.state = 'ready';
    setText(announcement, '');
    renderControls();
    render();
  }

  primary.addEventListener('click', () => {
    if (clocks[mode].state !== 'running') {
      start();
      return;
    }
    settle(Date.now(), true);
    renderControls();
    render();
  });
  reset.addEventListener('click', () => {
    resetClock();
    primary.focus({ preventScroll: true });
  });
  for (const button of modeButtons) button.addEventListener('click', () => selectMode(button.dataset.clockMode));
  for (const button of presetButtons) {
    button.addEventListener('click', () => {
      clocks.timer.limitMs = Number(button.dataset.mins) * 60000;
      resetClock();
    });
  }

  function openClock(focusAction = false) {
    update();
    if (!panel.matches(':popover-open')) trigger.click();
    if (focusAction) primary.focus({ preventScroll: true });
  }
  for (const link of document.querySelectorAll('a[href="#study-timer"]')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      openClock(true);
    });
  }

  const position = new IntersectionObserver(([entry]) => {
    document.documentElement.classList.toggle('clock-docked', entry.intersectionRatio < 1);
  }, { threshold: 1 });
  position.observe(document.getElementById('clockPosition'));

  panel.addEventListener('beforetoggle', update);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', update);
  window.addEventListener('hashchange', () => {
    if (location.hash === '#study-timer') openClock();
  });

  window.SprintClock = {
    startFocusSession() {
      selectMode('timer');
      update();
      start();
      openClock(true);
    },
  };

  renderControls();
  render();
  trigger.hidden = false;
  if (location.hash === '#study-timer') openClock();
})();
