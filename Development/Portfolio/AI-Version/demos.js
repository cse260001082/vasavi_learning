const dialog = get('dialog');
const demo = get('#demo');
const projects = {
  dice: { title: 'Dice Roll' },
  study: { title: 'Study Sync', open: startTimer },
  maths: { title: 'Gully Maths', open: startQuiz },
  rush: { title: 'Neon Rush', open: startDrive },
  web: { title: 'This portfolio', open: () => {
    get('#draft').onclick = () => {
      dialog.close();
      compare(true);
      get('#after').focus();
    };
  } }
};

for (const button of document.querySelectorAll('[data-demo]')) {
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
    const id = button.dataset.demo;
    const project = projects[id];
    demo.replaceChildren(get('#' + id).content.cloneNode(true));
    get('#demo-title').textContent = project.title;
    dialog.showModal();
    demo.scrollTop = 0;
    const cleanup = project.open?.();
    dialog.addEventListener('close', () => {
      cleanup?.();
      demo.replaceChildren();
    }, { once: true });
  });
}
get('#close').onclick = () => dialog.close();
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

function startTimer() {
  const clock = get('.clock');
  const readout = get('.clock span');
  const start = get('#start');
  const message = get('.timer p');
  const options = dialog.querySelectorAll('[data-minutes]');
  let total = 25 * 60000;
  let remaining = total;
  let deadline;
  let interval;

  function stop() {
    clearInterval(interval);
    interval = null;
  }
  function render() {
    const seconds = Math.ceil(remaining / 1000);
    const digits = value => String(value).padStart(2, '0');
    readout.textContent = digits(Math.floor(seconds / 60)) + ':' + digits(seconds % 60);
    clock.style.setProperty('--remaining', 100 * remaining / total + '%');
  }
  function reset() {
    stop();
    remaining = total;
    render();
    start.textContent = 'Start';
    message.textContent = 'Pick one task and press start.';
  }
  function tick() {
    remaining = Math.max(0, deadline - Date.now());
    render();
    if (!remaining) {
      stop();
      start.textContent = 'Again';
      message.textContent = 'Time’s up! Take a stretch break.';
    }
  }
  start.onclick = () => {
    if (interval) {
      tick();
      if (!remaining) return;
      stop();
      message.textContent = 'Paused.';
      start.textContent = 'Resume';
    } else {
      if (!remaining) remaining = total;
      deadline = Date.now() + remaining;
      interval = setInterval(tick, 200);
      start.textContent = 'Pause';
      message.textContent = 'Session in progress.';
      tick();
    }
  };
  get('#reset').onclick = reset;
  for (const option of options) {
    option.onclick = () => {
      for (const other of options) other.setAttribute('aria-pressed', option === other);
      total = Number(option.dataset.minutes) * 60000;
      reset();
    };
  }
  return stop;
}

function startQuiz() {
  const questions = [
    ['Your team has 47 runs. The target is 62. How many more do you need?', [14, 15, 16], 15, '62 − 47 = 15 runs.'],
    ['You hit a four, then a six. How many runs are left to win?', [5, 6, 7], 5, '15 − 4 − 6 = 5 runs.'],
    ['Two singles and a dot ball later, what’s the minimum you need off the last ball?', [1, 2, 3], 3, '5 − 1 − 1 − 0 = 3 runs.']
  ];
  const next = get('#next');
  const choices = get('.answers');
  const feedback = get('.quiz p');
  let index = 0;
  let score = 0;
  function ask() {
    const [prompt, values, answer, explanation] = questions[index];
    get('.scoreboard').textContent = 'Last over  ·  ' + (index + 1) + ' / 3';
    get('#question').textContent = prompt;
    next.hidden = true;
    feedback.textContent = '';
    choices.replaceChildren();
    for (const value of values) {
      const choice = document.createElement('button');
      choice.textContent = value;
      choices.append(choice);
      choice.onclick = () => {
        const correct = value === answer;
        if (correct) score++;
        for (const item of choices.children) {
          item.disabled = true;
          if (Number(item.textContent) === answer) item.className = 'correct';
          else if (item === choice) item.className = 'incorrect';
        }
        feedback.textContent = (correct ? 'Spot on! ' : 'Almost! ') + explanation;
        index++;
        if (index === questions.length) feedback.textContent += ' You got ' + score + ' out of 3.';
        next.textContent = index === questions.length ? 'Play again' : 'Next question';
        next.hidden = false;
        next.focus({ preventScroll: true });
      };
    }
  }
  next.onclick = () => {
    if (index === questions.length) {
      index = 0;
      score = 0;
    }
    ask();
    choices.firstChild.focus();
  };
  ask();
}

function startDrive() {
  const car = get('#car');
  const block = get('#block');
  const message = get('.game p');
  const drive = get('#drive');
  let lane = 0;
  let obstacle = 0;
  let progress = 0;
  let score = 0;
  let state = 'ready';
  let previous;
  let frame;
  function draw() {
    car.setAttribute('transform', 'translate(' + (240 + 125 * lane) + ' 265)');
    const x = 240 + obstacle * (54 + 71 * progress);
    const y = 94 + 171 * progress;
    block.setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + (.44 + .56 * progress) + ')');
  }
  function steer(delta) {
    if (state === 'over' || state === 'paused') return;
    lane = Math.max(-1, Math.min(1, lane + delta));
    draw();
  }
  function finish(text) {
    state = 'over';
    message.textContent = text;
    drive.textContent = 'Retry';
  }
  function step(now) {
    // A stalled frame should never cost a player the whole round.
    progress += Math.min(60, Math.max(0, now - previous)) / (1800 - score * 82);
    previous = now;
    draw();
    if (progress >= .78 && obstacle === lane) {
      finish('Crash! You cleared ' + score + ' of 12.');
      return;
    }
    if (progress >= 1) {
      score++;
      if (score === 12) {
        finish('Clean run! All 12 barriers cleared.');
        return;
      }
      obstacle = Math.floor(Math.random() * 3) - 1;
      progress = 0;
      message.textContent = 'Barriers cleared · ' + score + ' / 12';
    }
    frame = requestAnimationFrame(step);
  }
  function pause() {
    if (state !== 'running') return;
    cancelAnimationFrame(frame);
    state = 'paused';
    drive.textContent = 'Resume';
    message.textContent = 'Paused · ' + score + ' / 12';
  }
  drive.onclick = () => {
    if (state === 'running') return pause();
    if (state === 'over') lane = obstacle = progress = score = 0;
    state = 'running';
    drive.textContent = 'Pause';
    message.textContent = 'Barriers cleared · ' + score + ' / 12';
    previous = performance.now();
    frame = requestAnimationFrame(step);
  };
  get('#left').onclick = () => steer(-1);
  get('#right').onclick = () => steer(1);
  const keys = event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    if (!event.repeat) steer(event.key === 'ArrowLeft' ? -1 : 1);
  };
  dialog.addEventListener('keydown', keys);
  document.addEventListener('visibilitychange', pause);
  draw();
  return () => {
    cancelAnimationFrame(frame);
    dialog.removeEventListener('keydown', keys);
    document.removeEventListener('visibilitychange', pause);
  };
}
