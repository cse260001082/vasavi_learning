// Copies ticked problems and daily notes as Markdown for zz_Backend/vasavi_progress.md.
(function () {
  const button = document.getElementById('copyProgressBtn');
  const status = document.getElementById('copyProgressStatus');
  const manual = document.getElementById('copyProgressText');
  if (!button) return;

  let copiedTimer;

  const clean = text => text.replace(/\s+/g, ' ').trim();

  // Read titles now, before KaTeX replaces the $...$ parts with rendered math.
  const titles = new Map();
  document.querySelectorAll('.problem-title, .day-title').forEach(el => {
    titles.set(el, clean(el.textContent.replace(/\$([^$]*)\$/g, (match, math) => math.replace(/[\\_]/g, ''))));
  });

  function buildMarkdown() {
    const sections = [];
    let done = 0;
    let total = 0;
    let noteDays = 0;

    document.querySelectorAll('.day-card').forEach(card => {
      const rows = [...card.querySelectorAll('.problem-row')];
      const ticked = rows.filter(row => row.querySelector('input[type="checkbox"]').checked);
      const notes = card.querySelector('.notes-textarea');
      const noteText = notes ? notes.value.trim() : '';
      total += rows.length;
      done += ticked.length;
      if (noteText) noteDays++;
      if (!ticked.length && !noteText) return;

      const lines = [`## Day ${card.dataset.day}: ${titles.get(card.querySelector('.day-title'))} (${ticked.length}/${rows.length})`, ''];
      ticked.forEach(row => {
        const level = row.querySelector('.lvl');
        const title = titles.get(row.querySelector('.problem-title'));
        lines.push(`- [x] ${title}${level ? ` (${clean(level.textContent)})` : ''}`);
      });
      if (noteText) {
        if (ticked.length) lines.push('');
        lines.push('**Notes**', '');
        // Quoting keeps any # or - she typed from changing the file's structure.
        noteText.split(/\r?\n/).forEach(line => lines.push(line ? `> ${line}` : '>'));
      }
      sections.push(lines.join('\n'));
    });

    const now = new Date();
    const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('-');
    const head = `# Vasavi's sprint progress\n\nCopied on ${date}. Done: ${done}/${total}. Days with notes: ${noteDays}.`;
    const body = sections.length ? sections.join('\n\n') : 'Nothing ticked and no notes yet.';
    return { text: `${head}\n\n${body}\n`, done, noteDays };
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      manual.value = text;
      manual.hidden = false;
      manual.select();
      try { return document.execCommand('copy'); }
      catch (fallbackError) { return false; }
    }
  }

  button.addEventListener('click', async () => {
    manual.hidden = true;
    const progress = buildMarkdown();
    const copied = await copy(progress.text);
    clearTimeout(copiedTimer);
    button.classList.toggle('is-copied', copied);
    if (copied) {
      copiedTimer = setTimeout(() => button.classList.remove('is-copied'), 2500);
      manual.hidden = true;
      button.focus({ preventScroll: true });
      status.textContent = `Copied ${progress.done} done and notes from ${progress.noteDays} ${progress.noteDays === 1 ? 'day' : 'days'}. Paste it into zz_Backend/vasavi_progress.md.`;
    } else {
      status.textContent = 'Copying was blocked. Select the text below and press Ctrl+C.';
      manual.focus();
      manual.select();
    }
  });
})();
