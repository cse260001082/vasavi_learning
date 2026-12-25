const before = document.querySelector('#before');
const after = document.querySelector('#after');
const original = document.querySelector('#original');
const preview = document.querySelector('#preview');

function showOriginal(active) {
  before.setAttribute('aria-pressed', active);
  after.setAttribute('aria-pressed', !active);
  original.hidden = !active;
  preview.hidden = active;
}

before.addEventListener('click', () => showOriginal(true));
after.addEventListener('click', () => showOriginal(false));

const palettes = document.querySelectorAll('button[data-palette]');
function selectPalette(choice) {
  document.documentElement.dataset.palette = choice.dataset.palette;
  for (const button of palettes) {
    button.setAttribute('aria-pressed', button === choice);
  }
}

for (const button of palettes) {
  button.addEventListener('click', () => {
    selectPalette(button);
    try {
      localStorage.setItem('vasavi-portfolio-palette', button.dataset.palette);
    } catch {
      // Switching colors still works if the browser blocks local storage.
    }
  });
}

try {
  const saved = localStorage.getItem('vasavi-portfolio-palette');
  const match = [...palettes].find(button => button.dataset.palette === saved);
  if (match) selectPalette(match);
} catch {
  // Keep Grape Soda for this visit.
}
