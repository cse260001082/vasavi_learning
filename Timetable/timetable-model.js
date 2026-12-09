/* Weekly timetable data, validation and portable text exports. No dependencies. */
(function (root, factory) {
  const model = factory();
  if (typeof module === 'object' && module.exports) module.exports = model;
  else root.TimetableModel = model;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const DECEMBER_HOURS = { startHour: 6, endHour: 27 };
  const CATEGORIES = [
    // Category colours also feed the PNG export.
    { id: 'dsa', name: 'DSA', color: 'orange', fill: '#ffe9d9', ink: '#5e3211', accent: '#ff6d00', dark: { fill: '#563218', ink: '#ffcaa3', accent: '#ff6d00' } },
    { id: 'cpp', name: 'C++ and STL', color: 'blue', fill: '#e7f3fd', ink: '#2f4659', accent: '#097fe8', dark: { fill: '#304252', ink: '#c2dff9', accent: '#62aef0' } },
    { id: 'dev', name: 'Web dev (optional)', color: 'purple', fill: '#f3e9fc', ink: '#453258', accent: '#ad6ded', dark: { fill: '#423251', ink: '#dfc6f8', accent: '#ad6ded' } },
    { id: 'contest', name: 'Coding contest', color: 'rose', fill: '#FBE5EB', ink: '#532735', accent: '#BC486C', dark: { fill: '#4C2834', ink: '#F9C7D6', accent: '#EB8FAA' } },
    { id: 'aiml', name: 'AI/ML', color: 'green', fill: '#ddf3e1', ink: '#194622', accent: '#1aae39', dark: { fill: '#1f4226', ink: '#ade2b8', accent: '#1aae39' } },
    { id: 'break', name: 'Break / personal', color: 'gray', fill: '#f1f1f1', ink: '#424242', accent: '#a3a3a3', dark: { fill: '#3f3f3f', ink: '#dbdbdb', accent: '#a3a3a3' } },
    { id: 'class', name: 'Classes', color: 'teal', fill: '#dff0f0', ink: '#1e413f', accent: '#2a9d99', dark: { fill: '#223e3d', ink: '#b2dcda', accent: '#2a9d99' } },
    { id: 'lab', name: 'Labs', color: 'green', fill: '#ddf3e1', ink: '#194622', accent: '#1aae39', dark: { fill: '#1f4226', ink: '#ade2b8', accent: '#1aae39' } },
    { id: 'oop', name: 'C++ and OOP', color: 'blue', fill: '#e7f3fd', ink: '#2f4659', accent: '#097fe8', dark: { fill: '#304252', ink: '#c2dff9', accent: '#62aef0' } },
    { id: 'assignment', name: 'Assignments', color: 'brown', fill: '#f0eae5', ink: '#40332a', accent: '#9c7054', dark: { fill: '#3e332c', ink: '#dbccc1', accent: '#b48a6c' } },
    { id: 'review', name: 'Revision', color: 'yellow', fill: '#fff3db', ink: '#5e4716', accent: '#ffb110', dark: { fill: '#56431c', ink: '#ffe3a9', accent: '#ffb110' } },
  ];
  const category = id => CATEGORIES.find(c => c.id === id) || CATEGORIES[0];
  const clone = value => JSON.parse(JSON.stringify(value));
  function uid() { return globalThis.crypto?.randomUUID?.() || 'b-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2); }
  function decemberPlan() {
    const daytime = [
      { category: 'dev', title: 'Web Development (optional)', start: 600, end: 720 },
      { category: 'dsa', title: 'DSA Questions', start: 720, end: 840, notes: 'Early STEP preparation.' },
      { category: 'break', title: 'Lunch', start: 840, end: 900 },
      { category: 'cpp', title: 'Striver Playlist', start: 900, end: 1020 },
    ];
    const blocks = DAYS.flatMap((_, day) => daytime.map(block => ({
      ...block,
      day,
      id: `december-${day}-${block.category}`,
    })));
    return validate({ version: 2, title: 'Vasavi’s December plan', settings: DECEMBER_HOURS, blocks });
  }
  function time(minutes, seconds) {
    const hour = Math.floor(minutes / 60) % 24;
    const pad = value => String(value).padStart(2, '0');
    const clock = (hour % 12 || 12) + ':' + pad(minutes % 60);
    return clock + (seconds === undefined ? '' : ':' + pad(seconds)) + (hour < 12 ? ' AM' : ' PM');
  }
  function timeRange(start, end) {
    const first = time(start), last = time(end);
    return (first.slice(-3) === last.slice(-3) ? first.slice(0, -3) : first) + '–' + last;
  }
  function minutes(value) {
    const match = /^(0?[1-9]|1[0-2])(?::([0-5]\d))?\s*(AM|PM)$/i.exec(value.trim());
    if (!match) return NaN;
    const [, hour, minute = '00', period] = match;
    return ((Number(hour) % 12) + (period.toUpperCase() === 'PM' ? 12 : 0)) * 60 + Number(minute);
  }
  function scheduleMinute(value, settings, atEnd = false) {
    const minute = minutes(value);
    const start = settings.startHour * 60;
    const end = settings.endHour * 60;
    // Overnight hours follow midnight within the selected schedule day.
    return (end > 1440 && minute < start) || (atEnd && (minute === 0 || minute + 1440 === end))
      ? minute + 1440
      : minute;
  }
  function hours(value) { return Number((value / 60).toFixed(2)).toString(); }
  function sorted(blocks) { return [...blocks].sort((a, b) => a.day - b.day || a.start - b.start || a.title.localeCompare(b.title)); }
  function conflict(block, blocks, excludeId) { return blocks.find(b => b.id !== excludeId && b.day === block.day && block.start < b.end && block.end > b.start); }
  function validate(value) {
    const fail = message => { throw new Error(message); };
    if (!value || typeof value !== 'object' || (value.version !== 1 && value.version !== 2)) fail('This is not a supported timetable JSON file.');
    if (typeof value.title !== 'string' || !value.title.trim() || value.title.length > 80) fail('The schedule needs a title of 1–80 characters.');
    let settings = value.settings;
    if (!settings || !Number.isInteger(settings.startHour) || !Number.isInteger(settings.endHour) || settings.startHour < 0 || settings.startHour >= 24 || settings.endHour > 27 || settings.startHour >= settings.endHour || settings.endHour - settings.startHour > 24) fail('The calendar hour range is invalid.');
    // Bring existing December plans with the former default hours onto the wider grid.
    if (value.version === 1 && settings.startHour === 10 && settings.endHour === 17 && value.title === 'Vasavi’s December plan') {
      settings = DECEMBER_HOURS;
    }
    if (!Array.isArray(value.blocks) || value.blocks.length > 500) fail('A schedule can contain up to 500 blocks.');
    const blocks = [], ids = new Set();
    for (const b of value.blocks) {
      if (!b || typeof b.id !== 'string' || !/^[\w-]{1,100}$/.test(b.id) || ids.has(b.id)) fail('Block IDs must be unique letters, numbers or hyphens.');
      if (typeof b.title !== 'string' || !b.title.trim() || b.title.length > 80) fail('Every block needs a name of 1–80 characters.');
      if (!Number.isInteger(b.day) || b.day < 0 || b.day > 6) fail('A block has an invalid day.');
      if (!Number.isInteger(b.start) || !Number.isInteger(b.end) || b.end <= b.start || b.start < settings.startHour * 60 || b.end > settings.endHour * 60) fail('Blocks must fit within the calendar hours and end after they start.');
      if (!CATEGORIES.some(c => c.id === b.category)) fail('A block has an unknown category.');
      if (b.notes !== undefined && (typeof b.notes !== 'string' || b.notes.length > 1000)) fail('Block notes must be text, up to 1,000 characters.');
      const clean = { id: b.id, title: b.title.trim(), category: b.category, day: b.day, start: b.start, end: b.end, notes: b.notes || '' };
      if (conflict(clean, blocks)) fail('The schedule contains overlapping blocks. Adjust the times before importing.');
      ids.add(b.id); blocks.push(clean);
    }
    return { version: 2, title: value.title.trim(), settings: { startHour: settings.startHour, endHour: settings.endHour }, blocks: sorted(blocks) };
  }
  function markdown(state) {
    const escape = value => String(value).replace(/\\/g, '\\\\').replace(/[|`*_<>\[\]#]/g, '\\$&').replace(/\r?\n/g, '<br>');
    const total = state.blocks.reduce((sum, b) => sum + b.end - b.start, 0);
    const lines = ['# ' + escape(state.title), '', 'Recurring weekly timetable · AM/PM', '', '**Scheduled:** ' + hours(total) + ' hours / week', ''];
    DAYS.forEach((day, index) => {
      const blocks = sorted(state.blocks.filter(b => b.day === index));
      lines.push('## ' + day, '', '**Total:** ' + hours(blocks.reduce((sum, b) => sum + b.end - b.start, 0)) + ' hours', '');
      if (!blocks.length) { lines.push('No blocks scheduled.', ''); return; }
      lines.push('| Time | Block | Category | Duration | Notes |', '| --- | --- | --- | --- | --- |');
      blocks.forEach(b => {
        const overnight = b.start >= 1440 ? ' (next day)' : b.end > 1440 ? ' (ends next day)' : '';
        lines.push('| ' + timeRange(b.start, b.end) + overnight + ' | ' + escape(b.title) + ' | ' + escape(category(b.category).name) + ' | ' + hours(b.end - b.start) + ' h | ' + escape(b.notes) + ' |');
      });
      lines.push('');
    });
    return lines.join('\n');
  }
  function current(state, now = new Date()) {
    const timestamp = now.getTime();
    if (!Number.isFinite(timestamp)) throw new Error('A valid local date is required.');
    const wallMinute = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60 + now.getMilliseconds() / 60000;
    const overnight = wallMinute < (state.settings.endHour - 24) * 60;
    const offsetToToday = overnight ? -1 : 0;
    const day = (now.getDay() + 6 + offsetToToday) % 7;
    const minute = wallMinute + (overnight ? 1440 : 0);
    const occurrence = (block, offset) => ({
      block,
      startAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + offsetToToday + offset, 0, block.start).getTime(),
      endAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + offsetToToday + offset, 0, block.end).getTime(),
    });
    const today = sorted(state.blocks.filter(b => b.day === day)).map(b => occurrence(b, 0));
    const active = today.find(b => b.startAt <= timestamp && timestamp < b.endAt) || null;
    let next = null;
    // Include the same weekday next week for a routine with just one block.
    for (let offset = 0; offset <= 7; offset++) {
      for (const block of state.blocks) {
        if (block.day !== (day + offset) % 7) continue;
        const candidate = occurrence(block, offset);
        if (candidate.startAt > timestamp && (!next || candidate.startAt < next.startAt)) next = candidate;
      }
    }
    return {
      day, minute, overnight, current: active && { ...active, remainingMs: active.endAt - timestamp, progress: Math.max(0, Math.min(1, (timestamp - active.startAt) / (active.endAt - active.startAt))) },
      next: next && { ...next, inMs: next.startAt - timestamp },
      today: { total: today.length, elapsed: today.filter(b => b.endAt <= timestamp).length },
    };
  }
  return { DAYS, CATEGORIES, category, clone, uid, decemberPlan, time, timeRange, minutes, scheduleMinute, hours, sorted, conflict, validate, markdown, current };
});
