/* Weekplan editor. Works directly from file://; no server or account required. */
(function () {
  'use strict';
  const M = window.TimetableModel;
  const $ = id => document.getElementById(id);
  const KEY = 'vasavi-weekly-timetable-v1';
  const HOUR_HEIGHT = 64;
  const decemberPlan = M.decemberPlan();
  let state = M.clone(decemberPlan), workweek = false, editingId = null;
  const defaultCategory = 'dsa';
  let currentView = false, calendarDay = null, liveSnapshot = null, announcedBlock;
  let undoStack = [], redoStack = [], drag = null, toastTimer, confirmAction;
  let loadingError = '';
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) state = M.validate(JSON.parse(saved));
  } catch (_) { loadingError = 'The saved week could not be loaded. Import a JSON backup, or create a new week.'; }

  function escape(value) { return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function toast(message) {
    clearTimeout(toastTimer); $('toast').textContent = message; $('toast').hidden = false;
    toastTimer = setTimeout(() => { $('toast').hidden = true; }, 5500);
  }
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); $('save-state').textContent = 'Saved in this browser'; $('save-state').classList.remove('tt-save-error'); }
    catch (_) { $('save-state').textContent = 'Not saved · export a backup'; $('save-state').classList.add('tt-save-error'); toast('Browser storage is unavailable. Export JSON to keep your changes.'); }
  }
  function commit(next, message) {
    try { next = M.validate(next); } catch (error) { toast(error.message); return false; }
    if (JSON.stringify(state) === JSON.stringify(next)) return true;
    undoStack.push(M.clone(state)); if (undoStack.length > 50) undoStack.shift(); redoStack = [];
    state = next; persist(); render(); if (message) toast(message); return true;
  }
  function undo() {
    if (!undoStack.length) return;
    redoStack.push(M.clone(state)); state = undoStack.pop(); persist(); render(); toast('Change undone.');
  }
  function redo() {
    if (!redoStack.length) return;
    undoStack.push(M.clone(state)); state = redoStack.pop(); persist(); render(); toast('Change restored.');
  }
  function dayChoices(container, selected, disabled = -1) {
    $(container).innerHTML = M.DAYS.map((day, index) => `<label class="tt-day-choice"><input type="checkbox" value="${index}" ${selected.includes(index) ? 'checked' : ''} ${index === disabled ? 'disabled' : ''}><span>${day.slice(0, 3)}</span></label>`).join('');
  }
  function chosenDays(container) { return [...$(container).querySelectorAll('input:checked:not(:disabled)')].map(el => Number(el.value)); }
  function totals() {
    const minutes = state.blocks.reduce((sum, b) => sum + b.end - b.start, 0);
    $('total-hours').textContent = M.hours(minutes);
    $('average-hours').textContent = Number((minutes / 60 / 7).toFixed(1)).toString();
    $('block-count').textContent = String(state.blocks.length);
    const groups = M.CATEGORIES.map(c => ({ ...c, total: state.blocks.filter(b => b.category === c.id).reduce((sum, b) => sum + b.end - b.start, 0) })).filter(c => c.total);
    $('category-bar').replaceChildren();
    groups.forEach(c => {
      const segment = document.createElement('span'); segment.dataset.color = c.color;
      segment.style.setProperty('--tt-share', String(c.total / minutes));
      segment.title = c.name + ': ' + M.hours(c.total) + ' h'; $('category-bar').append(segment);
    });
    $('category-caption').textContent = groups.length ? groups.slice(0, 3).map(c => c.name + ' ' + M.hours(c.total) + 'h').join(' · ') + (groups.length > 3 ? ' +' + (groups.length - 3) : '') : 'No time scheduled';
  }
  function countdown(milliseconds) {
    const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
    const days = Math.floor(seconds / 86400), hours = Math.floor(seconds % 86400 / 3600);
    const minutes = Math.floor(seconds % 3600 / 60), remainder = seconds % 60;
    const pad = value => String(value).padStart(2, '0');
    return (days ? days + 'd ' : '') + (days || hours ? pad(hours) + ':' : '') + pad(minutes) + ':' + pad(remainder);
  }
  function nextDateLabel(timestamp, now) {
    const date = new Date(timestamp), tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    if (date.toDateString() === now.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  }
  function updateCurrentTime(now, live) {
    liveSnapshot = live;
    const minute = now.getHours() * 60 + now.getMinutes();
    const clock = M.time(minute);
    const [digits, period] = clock.split(' ');
    $('live-clock-digits').textContent = digits;
    $('live-clock-period').textContent = period;
    $('live-clock').dateTime = now.toISOString();
    const scheduleDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - Number(live.overnight));
    $('live-date').textContent = scheduleDate.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + (live.overnight ? ' · overnight' : '');
    $('live-day-progress').textContent = live.today.elapsed + ' of ' + live.today.total + ' scheduled blocks elapsed';
    $('live-current-task').disabled = !live.current;
    $('live-next-task').disabled = !live.next;
    $('live-progress').hidden = !live.current;
    if (live.current) {
      const { block, progress, remainingMs } = live.current;
      $('live-current-title').textContent = block.title;
      $('live-current-time').textContent = M.timeRange(block.start, block.end) + ' · ' + M.category(block.category).name;
      $('live-current-notes').textContent = block.notes;
      $('live-current-notes').title = block.notes;
      $('live-current-task').title = 'Edit ' + block.title;
      $('live-progress').dataset.color = M.category(block.category).color;
      $('live-progress').style.setProperty('--tt-progress', progress * 100 + '%');
      $('live-progress').setAttribute('aria-valuenow', String(Math.floor(progress * 100)));
      $('live-remaining').textContent = countdown(remainingMs) + ' left in this block';
    } else {
      $('live-current-title').textContent = 'No block right now';
      $('live-current-time').textContent = live.today.total && live.today.elapsed === live.today.total ? "Today's blocks have ended." : 'This time is unscheduled.';
      $('live-current-notes').textContent = ''; $('live-current-notes').title = '';
      $('live-current-task').title = '';
      $('live-remaining').textContent = '';
    }
    if (live.next) {
      const { block, startAt, inMs } = live.next;
      $('live-next-title').textContent = block.title;
      $('live-next-time').textContent = nextDateLabel(startAt, now) + ' · ' + M.timeRange(block.start, block.end) + ' · ' + M.category(block.category).name;
      $('live-next-task').title = 'Edit ' + block.title;
      $('live-next-countdown').textContent = 'Starts in ' + countdown(inMs);
    } else {
      $('live-next-title').textContent = 'Nothing scheduled'; $('live-next-time').textContent = 'Add a block to plan your next session.';
      $('live-next-task').title = ''; $('live-next-countdown').textContent = '';
    }
    const inside = live.minute >= state.settings.startHour * 60 && live.minute < state.settings.endHour * 60;
    $('live-range-note').hidden = inside; $('jump-to-now').disabled = !inside;
    const marker = $('now-marker');
    if (marker) {
      marker.hidden = !inside;
      if (inside) {
        marker.style.setProperty('--tt-y', (live.minute - state.settings.startHour * 60) / 60 * HOUR_HEIGHT + 'px');
        $('now-marker-label').textContent = clock;
        marker.setAttribute('aria-label', 'Current time ' + clock);
      }
    }
    document.querySelectorAll('.tt-block').forEach(el => el.classList.toggle('tt-block-current', el.dataset.blockId === live.current?.block.id));
    const signature = live.current?.block.id || 'unscheduled';
    if (signature !== announcedBlock) {
      announcedBlock = signature;
      $('live-announcement').textContent = live.current ? 'Current block: ' + live.current.block.title : 'No block scheduled right now.';
    }
  }
  function jumpToNow(reveal = false) {
    const marker = $('now-marker'); if (!marker || marker.hidden) return;
    const scroll = $('calendar-scroll'), column = marker.parentElement;
    scroll.scrollTo({ top: Math.max(0, marker.offsetTop - scroll.clientHeight * .35), left: Math.max(0, column.offsetLeft - 66), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    if (reveal === true) scroll.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  function renderCalendar(now = new Date(), live = M.current(state, now)) {
    const today = live.day; calendarDay = today;
    const days = currentView ? [today] : workweek ? [0, 1, 2, 3, 4] : [0, 1, 2, 3, 4, 5, 6];
    const { startHour, endHour } = state.settings;
    $('calendar-hours').textContent = M.time(startHour * 60) + ' – ' + M.time(endHour * 60) + (endHour >= 24 ? ' next day' : '');
    $('calendar').style.setProperty('--tt-days', String(days.length));
    $('calendar').classList.toggle('tt-day-view', currentView);
    $('current-panel').hidden = !currentView; $('week-summary').hidden = currentView;
    $('calendar-body').style.setProperty('--tt-grid-height', (endHour - startHour) * HOUR_HEIGHT + 'px');
    $('calendar-header').innerHTML = '<div class="tt-clock-label">Time</div>' + days.map(day => {
      const total = state.blocks.filter(b => b.day === day).reduce((sum, b) => sum + b.end - b.start, 0);
      const badge = day === today ? `<span class="tt-today-label">${live.overnight ? 'Overnight' : 'Today'}</span>` : '';
      return `<div class="tt-day-header${day > 4 ? ' tt-weekend' : ''}${day === today ? ' tt-today' : ''}" ${day === today ? 'aria-current="date"' : ''}><span>${currentView ? M.DAYS[day] : M.DAYS[day].slice(0, 3)}${badge}</span><small>${M.hours(total)} h</small></div>`;
    }).join('');
    const axis = document.createElement('div'); axis.className = 'tt-time-axis';
    for (let hour = startHour; hour <= endHour; hour++) {
      const label = document.createElement('span');
      label.textContent = M.time(hour * 60);
      label.style.setProperty('--tt-y', (hour - startHour) * HOUR_HEIGHT + 'px');
      if (hour === endHour) label.className = 'tt-last-tick';
      if (hour === 24 && endHour > 24) {
        const nextDay = document.createElement('small');
        nextDay.textContent = 'Next day';
        label.append(nextDay);
      }
      axis.append(label);
    }
    $('calendar-body').replaceChildren(axis);
    days.forEach(day => {
      const column = document.createElement('div'); column.className = 'tt-day-column' + (day > 4 ? ' tt-weekend' : ''); column.dataset.day = String(day);
      column.setAttribute('aria-label', M.DAYS[day]);
      for (let hour = startHour; hour < endHour; hour++) {
        const line = document.createElement('div'); line.className = 'tt-hour-line'; line.style.setProperty('--tt-y', (hour - startHour) * HOUR_HEIGHT + 'px'); column.append(line);
        if (hour === 24) line.classList.add('tt-midnight-line');
      }
      M.sorted(state.blocks.filter(b => b.day === day)).forEach(b => {
        const button = document.createElement('button'); button.type = 'button'; button.className = 'tt-block' + (b.end - b.start <= 30 ? ' tt-block-short' : b.end - b.start <= 60 ? ' tt-block-compact' : '');
        button.classList.toggle('tt-block-tiny', b.end - b.start < 15);
        button.dataset.blockId = b.id; button.dataset.color = M.category(b.category).color;
        button.style.setProperty('--tt-y', (b.start - startHour * 60) / 60 * HOUR_HEIGHT + 'px');
        button.style.setProperty('--tt-size', (b.end - b.start) / 60 * HOUR_HEIGHT + 'px');
        button.setAttribute('aria-label', `${b.title}, ${M.DAYS[day]}, ${M.time(b.start)} to ${M.time(b.end)}. Edit block.`);
        const range = M.timeRange(b.start, b.end);
        const [startLabel, endLabel] = range.split('–');
        button.title = `${b.title}\n${range}${b.notes ? '\n' + b.notes : ''}`;
        button.innerHTML = `<span class="tt-block-time"><span>${startLabel}–</span><wbr><span>${endLabel}</span></span><span class="tt-block-title">${escape(b.title)}</span><span class="tt-block-category">${escape(M.category(b.category).name)}</span><span class="tt-resize-handle" data-resize="true" aria-hidden="true"></span>`;
        column.append(button);
      });
      if (day === today) {
        const marker = document.createElement('div'); marker.id = 'now-marker'; marker.className = 'tt-now-marker'; marker.hidden = true;
        marker.innerHTML = '<span id="now-marker-label"></span>'; column.append(marker);
      }
      $('calendar-body').append(column);
    });
    $('empty-state').hidden = state.blocks.length > 0 || currentView;
    $('view-week').setAttribute('aria-pressed', String(!workweek && !currentView)); $('view-workweek').setAttribute('aria-pressed', String(workweek && !currentView));
    $('view-current').setAttribute('aria-pressed', String(currentView));
    if (workweek && !currentView && !state.blocks.some(b => b.day < 5) && state.blocks.length) toast('Your blocks are on the weekend. Switch to 7 days to see them.');
    updateCurrentTime(now, live);
  }
  function render() {
    if (document.activeElement !== $('schedule-title')) $('schedule-title').value = state.title;
    $('load-december').hidden = JSON.stringify(state) === JSON.stringify(decemberPlan);
    $('undo-button').disabled = !undoStack.length; $('redo-button').disabled = !redoStack.length;
    totals(); renderCalendar();
  }
  function openEditor(block) {
    editingId = block?.id || null;
    const start = block?.start ?? Math.max(state.settings.startHour * 60, Math.min(540, state.settings.endHour * 60 - 60));
    $('block-form').reset(); $('block-error').textContent = '';
    $('block-title').value = block?.title || '';
    $('block-category').value = block?.category || defaultCategory;
    $('block-start').value = M.time(start);
    const end = block?.end ?? Math.min(start + 60, state.settings.endHour * 60);
    $('block-end').value = M.time(end);
    $('block-notes').value = block?.notes || '';
    $('overnight-hint').hidden = state.settings.endHour <= 24;
    dayChoices('block-days', [block?.day ?? liveSnapshot.day]);
    $('delete-block').hidden = !editingId; $('duplicate-block').hidden = !editingId;
    $('block-dialog-label').textContent = editingId ? 'Edit block' : 'New block';
    $('block-dialog-title').innerHTML = editingId ? 'Edit your <em>session</em>' : 'Plan a <em>session</em>';
    $('block-dialog').showModal(); $('block-title').focus();
  }
  $('block-form').addEventListener('submit', event => {
    event.preventDefault();
    const title = $('block-title').value.trim(), days = chosenDays('block-days');
    const start = M.scheduleMinute($('block-start').value, state.settings);
    const end = M.scheduleMinute($('block-end').value, state.settings, true);
    const error = message => { $('block-error').textContent = message; };
    if (!title) return error('Give this block a name.');
    if (!days.length) return error('Choose at least one day.');
    if (!Number.isFinite(start) || !Number.isFinite(end)) return error('Enter both times with AM or PM, for example 3:00 PM.');
    if (end <= start) return error('Choose an end time after the start.');
    if (start < state.settings.startHour * 60 || end > state.settings.endHour * 60) return error('This block falls outside the canvas hours. Adjust the times or calendar settings.');
    const next = M.clone(state); next.blocks = next.blocks.filter(b => b.id !== editingId);
    const added = days.map((day, index) => ({ id: index === 0 && editingId ? editingId : M.uid(), title, day, start, end, category: $('block-category').value, notes: $('block-notes').value }));
    for (const b of added) {
      const overlap = M.conflict(b, next.blocks);
      if (overlap) return error(`${M.DAYS[b.day]}: overlaps with “${overlap.title}” (${M.timeRange(overlap.start, overlap.end)}).`);
      next.blocks.push(b);
    }
    if (workweek && days.some(day => day > 4)) workweek = false;
    if (commit(next, days.length > 1 ? 'Blocks added to ' + days.length + ' days.' : 'Block saved.')) $('block-dialog').close();
  });
  $('delete-block').addEventListener('click', () => { const next = M.clone(state); next.blocks = next.blocks.filter(b => b.id !== editingId); commit(next, 'Block deleted. Undo to restore it.'); $('block-dialog').close(); });
  $('duplicate-block').addEventListener('click', () => {
    editingId = null; $('delete-block').hidden = true; $('duplicate-block').hidden = true;
    $('block-dialog-label').textContent = 'Duplicate block'; $('block-dialog-title').innerHTML = 'Repeat this <em>session</em>';
    $('block-error').textContent = 'Choose another day or time for the duplicate.';
  });
  document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => $(button.dataset.close).close()));
  document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', event => {
    const r = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) dialog.close();
  }));
  $('add-block').addEventListener('click', () => openEditor());
  $('undo-button').addEventListener('click', undo); $('redo-button').addEventListener('click', redo);
  $('view-week').addEventListener('click', () => { currentView = false; workweek = false; renderCalendar(); });
  $('view-workweek').addEventListener('click', () => { currentView = false; workweek = true; renderCalendar(); });
  $('view-current').addEventListener('click', () => {
    currentView = true; renderCalendar();
    requestAnimationFrame(() => { $('current-panel').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); jumpToNow(); });
  });
  $('jump-to-now').addEventListener('click', () => jumpToNow(true));
  $('live-current-task').addEventListener('click', () => { if (liveSnapshot?.current) openEditor(liveSnapshot.current.block); });
  $('live-next-task').addEventListener('click', () => { if (liveSnapshot?.next) openEditor(liveSnapshot.next.block); });
  $('schedule-title').addEventListener('change', () => { const next = M.clone(state); next.title = $('schedule-title').value.trim() || state.title; $('schedule-title').value = next.title; commit(next); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && drag) {
      const pointer = drag.pointer; drag.ghost.remove(); drag = null;
      if ($('calendar').hasPointerCapture(pointer)) $('calendar').releasePointerCapture(pointer);
      renderCalendar(); return;
    }
    if (event.target.closest('input,textarea,select,[contenteditable]') || document.querySelector('dialog[open]')) return;
    const focusedBlock = event.target.closest('[data-block-id]');
    if (focusedBlock && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault(); openEditor(state.blocks.find(b => b.id === focusedBlock.dataset.blockId)); return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') { event.preventDefault(); event.shiftKey ? redo() : undo(); }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'y') { event.preventDefault(); redo(); }
  });

  // Pointer interactions retain a preview until release; validation is shared with the form.
  function point(event, column) {
    const y = event.clientY - column.getBoundingClientRect().top;
    return Math.max(state.settings.startHour * 60, Math.min(state.settings.endHour * 60, state.settings.startHour * 60 + Math.round(y / HOUR_HEIGHT * 4) * 15));
  }
  function preview() {
    const column = $('calendar-body').querySelector(`[data-day="${drag.proposed.day}"]`);
    if (!column) return;
    column.append(drag.ghost);
    drag.ghost.style.setProperty('--tt-y', (drag.proposed.start - state.settings.startHour * 60) / 60 * HOUR_HEIGHT + 'px');
    drag.ghost.style.setProperty('--tt-size', (drag.proposed.end - drag.proposed.start) / 60 * HOUR_HEIGHT + 'px');
    drag.ghost.textContent = M.timeRange(drag.proposed.start, drag.proposed.end);
    drag.ghost.classList.toggle('tt-conflict', Boolean(M.conflict(drag.proposed, state.blocks, drag.block?.id)));
  }
  $('calendar').addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    const column = event.target.closest('.tt-day-column'); if (!column) return;
    const element = event.target.closest('[data-block-id]');
    if (event.pointerType === 'touch' && !element) return;
    if (event.target.closest('button') && !element) return;
    const block = element ? state.blocks.find(b => b.id === element.dataset.blockId) : null;
    const at = Math.min(point(event, column), state.settings.endHour * 60 - 15);
    const ghost = document.createElement('div'); ghost.className = 'tt-drag-preview'; ghost.dataset.color = M.category(block?.category || defaultCategory).color;
    drag = { pointer: event.pointerId, x: event.clientX, y: event.clientY, moved: false, column, block, origin: at, offset: block ? at - block.start : 0, mode: block ? (event.target.closest('[data-resize]') ? 'resize' : 'move') : 'create', ghost, proposed: block ? { ...block } : { day: Number(column.dataset.day), start: at, end: Math.min(at + 60, state.settings.endHour * 60), category: defaultCategory } };
    $('calendar').setPointerCapture(event.pointerId); event.preventDefault();
  });
  $('calendar').addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.pointer) return;
    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 5 && !drag.moved) return;
    drag.moved = true;
    const hit = document.elementFromPoint(event.clientX, event.clientY)?.closest('.tt-day-column');
    const column = drag.mode === 'resize' ? drag.column : (hit || drag.column);
    const at = point(event, column), min = state.settings.startHour * 60, max = state.settings.endHour * 60;
    if (drag.mode === 'create') {
      drag.proposed.day = Number(column.dataset.day);
      drag.proposed.start = Math.min(drag.origin, Math.min(at, max - 15));
      drag.proposed.end = Math.max(drag.origin + 15, at);
    } else if (drag.mode === 'move') {
      const length = drag.block.end - drag.block.start;
      const start = Math.max(min, Math.min(at - drag.offset, max - length));
      drag.proposed = { ...drag.block, day: Number(column.dataset.day), start, end: start + length };
    } else drag.proposed.end = Math.max(drag.block.start + 15, Math.min(at, max));
    if (drag.block) $('calendar-body').querySelector(`[data-block-id="${drag.block.id}"]`)?.classList.add('tt-dragging');
    preview();
    const scroll = $('calendar-scroll'), bounds = scroll.getBoundingClientRect();
    if (event.clientY > bounds.bottom - 28) scroll.scrollTop += 12;
    if (event.clientY < bounds.top + 70) scroll.scrollTop -= 12;
  });
  $('calendar').addEventListener('pointerup', event => {
    if (!drag || event.pointerId !== drag.pointer) return;
    const finished = drag; drag = null; finished.ghost.remove();
    if ($('calendar').hasPointerCapture(event.pointerId)) $('calendar').releasePointerCapture(event.pointerId);
    if (!finished.moved || finished.mode === 'create') { renderCalendar(); openEditor(finished.block || finished.proposed); return; }
    const overlap = M.conflict(finished.proposed, state.blocks, finished.block.id);
    if (overlap) { renderCalendar(); toast('That time overlaps with “' + overlap.title + '”. Your block stayed in place.'); return; }
    const next = M.clone(state); next.blocks = next.blocks.map(b => b.id === finished.block.id ? finished.proposed : b);
    commit(next, finished.mode === 'resize' ? 'Block resized.' : 'Block moved.'); renderCalendar();
  });
  $('calendar').addEventListener('pointercancel', () => { if (drag) { drag.ghost.remove(); drag = null; renderCalendar(); } });
  $('calendar').addEventListener('click', event => {
    if (event.detail === 0) { const block = event.target.closest('[data-block-id]'); if (block) openEditor(state.blocks.find(b => b.id === block.dataset.blockId)); }
  });

  function confirm(title, message, action, callback) {
    $('confirm-title').innerHTML = title; $('confirm-message').textContent = message; $('confirm-action').textContent = action;
    confirmAction = callback; $('confirm-dialog').showModal();
  }
  $('confirm-action').addEventListener('click', () => { $('confirm-dialog').close(); confirmAction?.(); confirmAction = null; });
  $('clear-week').addEventListener('click', () => {
    if (!state.blocks.length) { toast('The week is already clear.'); return; }
    confirm('Clear the <em>week</em>?', 'All blocks will be removed. Your title and canvas settings stay. You can undo this.', 'Clear week', () => { const next = M.clone(state); next.blocks = []; commit(next, 'Week cleared. Undo to restore it.'); });
  });
  $('load-december').addEventListener('click', () => {
    const load = () => commit(decemberPlan, 'December plan loaded. You can undo this.');
    if (state.blocks.length) confirm('Load the December plan?', 'This replaces your current blocks with Vasavi’s December routine. You can undo this.', 'Load December plan', load);
    else load();
  });
  $('settings-button').addEventListener('click', () => { $('first-hour').value = state.settings.startHour; $('last-hour').value = state.settings.endHour; $('settings-error').textContent = ''; $('settings-dialog').showModal(); });
  $('settings-form').addEventListener('submit', event => {
    event.preventDefault(); const start = Number($('first-hour').value), end = Number($('last-hour').value);
    if (end <= start) { $('settings-error').textContent = 'The last hour must be after the first hour.'; return; }
    if (end - start > 24) { $('settings-error').textContent = 'Choose a range of 24 hours or less.'; return; }
    if (state.blocks.some(b => b.start < start * 60 || b.end > end * 60)) { $('settings-error').textContent = 'An existing block falls outside this range. Move or remove it first.'; return; }
    const next = M.clone(state); next.settings = { startHour: start, endHour: end }; commit(next, 'Canvas hours updated.'); $('settings-dialog').close();
  });
  $('copy-day').addEventListener('click', () => {
    if (!state.blocks.length) { toast('Create a block before copying a day.'); return; }
    const day = state.blocks[0].day; $('copy-source').value = day; dayChoices('copy-days', [], day); $('copy-error').textContent = ''; $('copy-dialog').showModal();
  });
  $('copy-source').addEventListener('change', () => dayChoices('copy-days', chosenDays('copy-days').filter(d => d !== Number($('copy-source').value)), Number($('copy-source').value)));
  $('copy-form').addEventListener('submit', event => {
    event.preventDefault(); const source = Number($('copy-source').value), days = chosenDays('copy-days');
    const blocks = state.blocks.filter(b => b.day === source);
    if (!blocks.length || !days.length) { $('copy-error').textContent = !blocks.length ? 'The source day has no blocks.' : 'Choose at least one destination day.'; return; }
    const next = M.clone(state); next.blocks = next.blocks.filter(b => !days.includes(b.day));
    days.forEach(day => blocks.forEach(b => next.blocks.push({ ...b, id: M.uid(), day })));
    if (commit(next, 'Day copied to ' + days.length + ' destination' + (days.length === 1 ? '.' : 's.'))) $('copy-dialog').close();
  });

  function filename() { return state.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70) || 'weekly-timetable'; }
  function download(blob, extension) {
    const url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = filename() + '.' + extension; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  function fitText(ctx, text, width) { let result = text; while (result.length && ctx.measureText(result + '…').width > width) result = result.slice(0, -1); return result === text ? text : result + '…'; }
  function wrapText(ctx, text, width, maxLines) {
    const words = text.split(/\s+/), lines = []; let line = '';
    words.forEach(word => { const next = line ? line + ' ' + word : word; if (ctx.measureText(next).width > width && line) { lines.push(line); line = word; } else line = next; });
    if (line) lines.push(line);
    const result = lines.slice(0, maxLines).map(l => fitText(ctx, l, width));
    if (lines.length > maxLines && result.length) result[result.length - 1] = fitText(ctx, result[result.length - 1] + '…', width);
    return result;
  }
  // PNG export follows the theme on screen (light or dark), with the same calendar palette.
  const PNG_THEMES = {
    light: { bg: '#FFFFEB', card: '#FFFFFF', weekend: '#FAFAF1', border: '#E4E4D0', grid: '#EBEBDB', ink: '#1A1A1A', muted: '#6E6E64', label: '#034F46' },
    dark: { bg: '#1A1A1A', card: '#222222', weekend: '#242322', border: '#36362F', grid: '#30302B', ink: '#FFFFEB', muted: '#A3A397', label: '#F0D7FF' },
  };
  const PNG_SANS = '"Atkinson Hyperlegible", "Segoe UI", sans-serif';
  const PNG_MONO = '"JetBrains Mono", Consolas, monospace';
  function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
  async function png() {
    await document.fonts.ready;
    const theme = document.documentElement.dataset.theme;
    const dark = theme === 'dark' || (!theme && matchMedia('(prefers-color-scheme: dark)').matches);
    const t = PNG_THEMES[dark ? 'dark' : 'light'];
    const width = 1680, margin = 56, axis = 76, col = (width - margin * 2 - axis) / 7, top = 214, hourHeight = 70;
    const rows = state.settings.endHour - state.settings.startHour, bottom = top + rows * hourHeight, height = bottom + 116;
    const canvas = document.createElement('canvas'); canvas.width = width * 2; canvas.height = height * 2;
    const ctx = canvas.getContext('2d'); if (!ctx) throw new Error('Image export is unavailable in this browser.'); ctx.scale(2, 2);
    ctx.fillStyle = t.bg; ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = t.label; ctx.font = `500 13px ${PNG_SANS}`; ctx.fillText('Weekly timetable · ' + $('calendar-hours').textContent, margin, 46);
    ctx.fillStyle = t.ink; ctx.font = `700 38px ${PNG_SANS}`; ctx.fillText(fitText(ctx, state.title, width - margin * 2 - 200), margin, 98);
    const total = state.blocks.reduce((sum, b) => sum + b.end - b.start, 0);
    ctx.font = `400 16px ${PNG_SANS}`; ctx.fillStyle = t.muted; ctx.fillText(M.hours(total) + ' hours scheduled · ' + state.blocks.length + ' blocks', margin, 130);
    const boardTop = top - 56;
    ctx.save(); roundRect(ctx, margin, boardTop, width - margin * 2, bottom - boardTop, 12); ctx.fillStyle = t.card; ctx.fill(); ctx.clip();
    M.DAYS.forEach((day, i) => {
      const x = margin + axis + i * col;
      if (i > 4) { ctx.fillStyle = t.weekend; ctx.fillRect(x, boardTop, col, bottom - boardTop); }
      ctx.fillStyle = t.ink; ctx.font = `600 15px ${PNG_SANS}`; ctx.fillText(day, x + 12, top - 30);
      const sum = state.blocks.filter(b => b.day === i).reduce((s, b) => s + b.end - b.start, 0);
      ctx.fillStyle = t.muted; ctx.font = `400 11px ${PNG_MONO}`; ctx.fillText(M.hours(sum) + ' h', x + 12, top - 12);
    });
    ctx.lineWidth = 1;
    for (let i = 0; i <= 7; i++) { const x = margin + axis + i * col + .5; ctx.strokeStyle = t.border; ctx.beginPath(); ctx.moveTo(x, boardTop); ctx.lineTo(x, bottom); ctx.stroke(); }
    for (let h = 0; h <= rows; h++) {
      const y = top + h * hourHeight + .5; ctx.strokeStyle = h === 0 ? t.border : t.grid; ctx.beginPath(); ctx.moveTo(margin + (h === 0 ? 0 : axis), y); ctx.lineTo(width - margin, y); ctx.stroke();
      if (h < rows) { ctx.fillStyle = t.muted; ctx.font = `400 11px ${PNG_MONO}`; ctx.fillText(M.time((state.settings.startHour + h) * 60), margin + 14, y + 16); }
    }
    M.sorted(state.blocks).forEach(b => {
      const cat = M.category(b.category), c = dark ? cat.dark : cat;
      const x = margin + axis + b.day * col + 5, y = top + (b.start - state.settings.startHour * 60) / 60 * hourHeight + 2, w = col - 10, h = (b.end - b.start) / 60 * hourHeight - 4;
      ctx.save(); roundRect(ctx, x, y, w, h, 6); ctx.fillStyle = c.fill; ctx.fill(); ctx.clip();
      ctx.fillStyle = c.accent; ctx.fillRect(x, y, 3, h); ctx.fillStyle = c.ink;
      if (h < 32) { ctx.font = `600 11px ${PNG_SANS}`; ctx.fillText(fitText(ctx, b.title, w - 20), x + 11, y + h / 2 + 4); }
      else {
        ctx.font = `400 10px ${PNG_MONO}`; ctx.fillText(M.timeRange(b.start, b.end), x + 12, y + 18);
        ctx.font = `600 14px ${PNG_SANS}`; const lines = wrapText(ctx, b.title, w - 24, Math.max(1, Math.min(3, Math.floor((h - 28) / 18))));
        lines.forEach((line, i) => ctx.fillText(line, x + 12, y + 39 + i * 18));
        if (h > 100) { ctx.font = `400 11px ${PNG_SANS}`; ctx.fillText(fitText(ctx, cat.name, w - 24), x + 12, y + h - 13); }
      }
      ctx.restore();
    });
    ctx.restore();
    roundRect(ctx, margin + .5, boardTop + .5, width - margin * 2 - 1, bottom - boardTop - 1, 12); ctx.strokeStyle = t.border; ctx.stroke();
    const used = M.CATEGORIES.filter(c => state.blocks.some(b => b.category === c.id));
    used.forEach((c, i) => {
      const x = margin + (i % 5) * 310, y = bottom + 42 + Math.floor(i / 5) * 26;
      roundRect(ctx, x, y - 10, 10, 10, 3); ctx.fillStyle = (dark ? c.dark : c).accent; ctx.fill();
      ctx.fillStyle = t.muted; ctx.font = `400 13px ${PNG_SANS}`; ctx.fillText(c.name, x + 18, y);
    });
    return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('The image could not be created. Try exporting JSON.')), 'image/png'));
  }
  $('export-button').addEventListener('click', () => { $('export-status').textContent = ''; $('export-dialog').showModal(); });
  document.querySelectorAll('[data-export]').forEach(button => button.addEventListener('click', async () => {
    const type = button.dataset.export; button.disabled = true; $('export-status').textContent = type === 'png' ? 'Preparing the full-week image…' : 'Preparing download…';
    try {
      const blob = type === 'png' ? await png() : new Blob([type === 'json' ? JSON.stringify(M.validate(state), null, 2) + '\n' : M.markdown(state)], { type: type === 'json' ? 'application/json;charset=utf-8' : 'text/markdown;charset=utf-8' });
      download(blob, type); $('export-status').textContent = type.toUpperCase() + ' download started.';
    } catch (error) { $('export-status').textContent = 'Export failed: ' + error.message; }
    finally { button.disabled = false; }
  }));
  $('import-button').addEventListener('click', () => $('import-file').click());
  $('import-file').addEventListener('change', async () => {
    const file = $('import-file').files[0]; $('import-file').value = ''; if (!file) return;
    try {
      if (file.size > 2 * 1024 * 1024) throw new Error('Choose a JSON file smaller than 2 MB.');
      const imported = M.validate(JSON.parse(await file.text()));
      const apply = () => { workweek = false; commit(imported, 'Week imported. You can undo this.'); };
      if (state.blocks.length) confirm('Replace your <em>week</em>?', `Import “${imported.title}” with ${imported.blocks.length} blocks? This replaces the current week. You can undo this.`, 'Import week', apply);
      else apply();
    } catch (error) { toast('Import failed: ' + (error instanceof SyntaxError ? 'The file is not valid JSON.' : error.message)); }
  });

  $('block-category').innerHTML = M.CATEGORIES.map(c => `<option value="${c.id}">${escape(c.name)}</option>`).join('');
  $('copy-source').innerHTML = M.DAYS.map((day, i) => `<option value="${i}">${day}</option>`).join('');
  $('first-hour').innerHTML = Array.from({ length: 24 }, (_, h) => `<option value="${h}">${M.time(h * 60)}</option>`).join('');
  $('last-hour').innerHTML = Array.from({ length: 27 }, (_, i) => {
    const hour = i + 1;
    return `<option value="${hour}">${M.time(hour * 60)}${hour >= 24 ? ' (next day)' : ''}</option>`;
  }).join('');
  render();
  function tick() {
    if (document.hidden) return;
    const now = new Date(), live = M.current(state, now);
    if (live.day !== calendarDay || live.overnight !== liveSnapshot.overnight) {
      if (drag) return;
      renderCalendar(now, live); if (currentView) requestAnimationFrame(jumpToNow);
    } else updateCurrentTime(now, live);
  }
  setInterval(tick, 1000);
  document.addEventListener('visibilitychange', tick); window.addEventListener('focus', tick);
  if (loadingError) { $('save-state').textContent = 'Saved week unavailable'; $('save-state').classList.add('tt-save-error'); toast(loadingError); }
})();
