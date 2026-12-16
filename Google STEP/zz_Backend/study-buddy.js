/* Today's study buddy for the STEP roadmap and the sprint tracker.
   One Desk Buddies animal visits each day, and it asks "Are you ready for a session?"
   when a page opens, at most once every five hours across both pages. */
(() => {
  "use strict";

  const { animals, draw, drawSnack, effects, pulse } = window.DeskBuddies;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const keys = {
    perch: "step-buddy-perch-v1",
    lumenPerch: "step-lumen-perch-v1",
    dropped: "step-buddy-dropped-v1",
    fed: "step-buddy-fed-v1",
    asked: "step-buddy-asked-v1"
  };
  const askGap = 5 * 60 * 60 * 1000;
  const durations = { trick: 2.45, hello: 1.55, snack: 2.15 };
  const stillPoses = { trick: .54, hello: .54, snack: .24 };
  // How far each trick travels left and right, so a buddy near a screen edge eases back into view.
  const reach = { maple: [4, 4], boba: [10, 10], lumen: [14.5, 14.5], pip: [0, 16], moss: [0, 0] };
  const pad = 9;
  const inMemory = new Map();
  const startTimer = document.getElementById("startTimerBtn");
  const timerDisplay = document.getElementById("timerDisplay");

  function read(key) {
    try { return localStorage.getItem(key); }
    catch { return inMemory.get(key) ?? null; }
  }
  function write(key, value) {
    inMemory.set(key, value);
    try { localStorage.setItem(key, value); } catch { /* Keep this visit usable. */ }
  }
  function dayKey(now = new Date()) {
    // The snack and the buddy follow the device's calendar day, including local midnight.
    return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
      .map(part => String(part).padStart(2, "0")).join("-");
  }

  // The buddy comes from the date, so both pages agree without storage.
  // Every five days each buddy visits once in a shuffled order, and nobody stays two days running.
  function dayNumber(date) {
    return Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);
  }
  function shuffledBlock(block) {
    let seed = block * 977 + 31;
    const random = () => {
      seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    const order = animals.map((_, index) => index);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }
  function buddyFor(date = new Date()) {
    const day = dayNumber(date), count = animals.length;
    const block = Math.floor(day / count);
    const order = shuffledBlock(block);
    if (order[0] === shuffledBlock(block - 1)[count - 1]) [order[0], order[1]] = [order[1], order[0]];
    return animals[order[day - block * count]];
  }

  function savedPerch() {
    for (const key of [keys.perch, keys.lumenPerch]) {
      try {
        const spot = JSON.parse(read(key));
        if (spot && [spot.x, spot.y].every(value => Number.isFinite(value) && value >= 0 && value <= 1)) return spot;
      } catch { /* A stale setting falls back to the corner. */ }
    }
    return { x: 1, y: 1 };
  }

  const widget = document.createElement("div");
  widget.className = "buddy-companion";
  widget.innerHTML = `
    <canvas class="buddy-art" width="224" height="168" aria-hidden="true"></canvas>
    <button class="buddy-pet" type="button"></button>
    <button class="buddy-snack" type="button" hidden><canvas width="22" height="22" aria-hidden="true"></canvas><span></span></button>
    <span class="buddy-fed" hidden>Fed today ✓</span>
    <span class="buddy-caption" aria-hidden="true" hidden></span>
    <span class="buddy-announcement" role="status"></span>
  `;
  document.body.append(widget);
  const pet = widget.querySelector(".buddy-pet");
  const snackButton = widget.querySelector(".buddy-snack");
  const snackName = snackButton.querySelector("span");
  const snackIcon = snackButton.querySelector("canvas").getContext("2d");
  const fedLabel = widget.querySelector(".buddy-fed");
  const caption = widget.querySelector(".buddy-caption");
  const announcement = widget.querySelector(".buddy-announcement");
  const art = widget.querySelector(".buddy-art");
  const canvas = art.getContext("2d");

  let buddy = buddyFor();
  let perch = savedPerch();
  let drag = null, ignorePointerClick = false, nextTrick = 0, claimingSnack = false;
  let pose = null, clock = 0, lastFrame = null, frame = 0;
  let captionTimer, midnightTimer, studyTimer;
  let studying = false, timerSeconds = null;
  let session = null, stagePose = null, askWhenVisible = false;

  function setBuddy(next) {
    buddy = next;
    pose = null;
    pet.setAttribute("aria-label", buddy.name + " the " + buddy.species.toLowerCase() +
      ", today's study buddy. Activate for a trick or use the arrow keys to move.");
    pet.title = buddy.name + " · Click for a trick · Drag to move";
    snackName.textContent = "Feed " + buddy.name;
    snackButton.setAttribute("aria-label", "Feed " + buddy.name + " today's " + buddy.snack.toLowerCase());
    snackButton.title = "Daily snack · " + buddy.snack;
    snackIcon.setTransform(1, 0, 0, 1, 0, 0);
    snackIcon.clearRect(0, 0, 22, 22);
    snackIcon.translate(11, 10);
    drawSnack(snackIcon, buddy.id);
    render();
  }

  function bounds() {
    return {
      x: Math.max(0, document.documentElement.clientWidth - widget.offsetWidth - 2 * pad),
      y: Math.max(0, document.documentElement.clientHeight - widget.offsetHeight - 2 * pad)
    };
  }
  function positionWidget() {
    const available = bounds();
    const left = pad + available.x * perch.x;
    const top = pad + available.y * perch.y;
    widget.style.setProperty("--buddy-left", left + "px");
    widget.style.setProperty("--buddy-top", top + "px");
    widget.classList.toggle("buddy-near-top", top < 48);
    widget.classList.toggle("buddy-near-left", left < 30);
    widget.classList.toggle("buddy-near-right", left > available.x + pad - 30);
  }
  function moveWidget(x, y) {
    const available = bounds();
    perch = {
      x: Math.max(0, Math.min(1, (x - pad) / (available.x || 1))),
      y: Math.max(0, Math.min(1, (y - pad) / (available.y || 1)))
    };
    positionWidget();
  }
  function savePerch() { write(keys.perch, JSON.stringify(perch)); }

  function say(message) {
    caption.textContent = message;
    announcement.textContent = buddy.name + " says, “" + message + "”";
    caption.hidden = false;
    clearTimeout(captionTimer);
    captionTimer = setTimeout(() => {
      caption.hidden = true;
      if (reducedMotion.matches) { pose = null; render(); }
    }, 2600);
  }
  function react(type, line) {
    pose = { type, start: clock };
    say(line || (type === "trick" ? buddy.play : type === "snack" ? buddy.fed : buddy.hello));
    render();
  }
  function playTrick() {
    react(nextTrick ? "hello" : "trick");
    nextTrick = 1 - nextTrick;
  }

  function showSnack() {
    const today = dayKey();
    const fed = read(keys.fed) === today;
    if (fed && document.activeElement === snackButton) pet.focus({ preventScroll: true });
    snackButton.hidden = fed;
    fedLabel.hidden = !fed;
    if (!fed && read(keys.dropped) !== today) {
      write(keys.dropped, today);
      snackButton.classList.remove("buddy-drop");
      void snackButton.offsetWidth;
      snackButton.classList.add("buddy-drop");
      announcement.textContent = buddy.name + "'s daily " + buddy.snack.toLowerCase() + " is ready.";
    }
  }
  function refresh() {
    const today = buddyFor();
    if (today !== buddy) {
      setBuddy(today);
      say(buddy.name + " is here today!");
    }
    showSnack();
    clearTimeout(midnightTimer);
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    midnightTimer = setTimeout(refresh, tomorrow - now + 100);
  }
  function claimSnack() {
    const today = dayKey();
    if (read(keys.fed) === today) { showSnack(); return; }
    write(keys.fed, today);
    showSnack();
    react("snack");
  }
  snackButton.addEventListener("click", async () => {
    // Serialize simultaneous claims when both guide pages are open on the same origin.
    if (claimingSnack) return;
    claimingSnack = true;
    try {
      if (navigator.locks) await navigator.locks.request(keys.fed, claimSnack);
      else claimSnack();
    } catch {
      claimSnack();
    } finally {
      claimingSnack = false;
    }
  });

  pet.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    const box = widget.getBoundingClientRect();
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: box.left, top: box.top, moved: false };
    ignorePointerClick = false;
    pet.setPointerCapture(event.pointerId);
  });
  pet.addEventListener("pointermove", event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      pose = null;
      caption.hidden = true;
      render();
    }
    moveWidget(drag.left + dx, drag.top + dy);
  });
  function finishDrag(event) {
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved) {
      ignorePointerClick = true;
      savePerch();
    }
    if (event.type === "pointerup" && event.pointerType === "touch" && !drag.moved) {
      // A phone may suppress its synthesized click just after a drag.
      ignorePointerClick = true;
      playTrick();
    }
    drag = null;
  }
  pet.addEventListener("pointerup", finishDrag);
  pet.addEventListener("pointercancel", finishDrag);
  pet.addEventListener("lostpointercapture", finishDrag);
  pet.addEventListener("click", event => {
    if (ignorePointerClick && event.detail > 0) {
      ignorePointerClick = false;
      return;
    }
    playTrick();
  });
  pet.addEventListener("keydown", event => {
    const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    const box = widget.getBoundingClientRect();
    const step = event.shiftKey ? 56 : 22;
    moveWidget(box.left + direction[0] * step, box.top + direction[1] * step);
    savePerch();
  });

  // On the tracker, the buddy reads a book while the focus timer counts down.
  function seconds(text) {
    const [minutes, rest] = text.split(":").map(Number);
    return minutes * 60 + rest;
  }
  function setStudying(value) {
    if (value === studying) return;
    studying = value;
    if (studying && caption.hidden) say("I’ll read alongside you.");
    render();
  }
  if (timerDisplay) {
    timerSeconds = seconds(timerDisplay.textContent);
    new MutationObserver(() => {
      const now = seconds(timerDisplay.textContent);
      const ticking = now === timerSeconds - 1;
      timerSeconds = now;
      clearTimeout(studyTimer);
      if (ticking) studyTimer = setTimeout(() => setStudying(false), 1600);
      setStudying(ticking);
    }).observe(timerDisplay, { childList: true, characterData: true, subtree: true });
  }

  // "Are you ready for a session?" appears when a page opens, once per five hours on this browser.
  function claimSession() {
    const now = Date.now();
    const last = Number(read(keys.asked));
    if (last > 0 && now >= last && now - last < askGap) return false;
    write(keys.asked, String(now));
    return true;
  }
  async function maybeAsk() {
    if (document.hidden) { askWhenVisible = true; return; }
    askWhenVisible = false;
    if (session?.dialog.open || document.querySelector("dialog[open]")) return;
    let due;
    try { due = navigator.locks ? await navigator.locks.request(keys.asked, claimSession) : claimSession(); }
    catch { due = claimSession(); }
    if (due) openSession();
  }
  function buildSession() {
    const dialog = document.createElement("dialog");
    dialog.className = "buddy-session";
    dialog.setAttribute("aria-labelledby", "buddy-session-title");
    dialog.setAttribute("aria-describedby", "buddy-session-speech buddy-session-bio");
    const yes = startTimer
      ? '<button type="button" class="buddy-session-yes">Yes, let’s go!</button>'
      : '<a class="buddy-session-yes" href="sprint_tracker.html">Yes, let’s go!</a>';
    dialog.innerHTML = `
      <div class="buddy-session-stage">
        <p class="buddy-session-speech" id="buddy-session-speech"></p>
        <canvas width="128" height="100" aria-hidden="true"></canvas>
      </div>
      <div class="buddy-session-body">
        <p class="buddy-session-name"></p>
        <h2 id="buddy-session-title">Are you ready for a session?</h2>
        <p class="buddy-session-bio" id="buddy-session-bio"></p>
        <div class="buddy-session-actions">
          ${yes}
          <button type="button" class="buddy-session-later">Not yet</button>
        </div>
        <p class="buddy-session-note"></p>
      </div>
    `;
    document.body.append(dialog);
    const parts = {
      dialog,
      stage: dialog.querySelector("canvas").getContext("2d"),
      speech: dialog.querySelector(".buddy-session-speech"),
      name: dialog.querySelector(".buddy-session-name"),
      bio: dialog.querySelector(".buddy-session-bio"),
      yes: dialog.querySelector(".buddy-session-yes"),
      note: dialog.querySelector(".buddy-session-note"),
      answer: "later"
    };
    const close = answer => {
      parts.answer = answer;
      if (dialog.open) dialog.close();
    };
    parts.yes.addEventListener("click", () => close("yes"));
    dialog.querySelector(".buddy-session-later").addEventListener("click", () => close("later"));
    dialog.addEventListener("click", event => { if (event.target === dialog) close("later"); });
    dialog.addEventListener("cancel", () => { parts.answer = "later"; });
    dialog.addEventListener("close", () => {
      stagePose = null;
      if (parts.answer === "yes" && startTimer) {
        const timer = document.getElementById("study-timer");
        if (timer) timer.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "center" });
        startTimer.click();
        startTimer.focus({ preventScroll: true });
        react("trick", "Let’s do this!");
      } else if (parts.answer === "later") {
        react("hello", "No rush. I’ll check in later.");
      }
    });
    return parts;
  }
  function openSession() {
    session ||= buildSession();
    session.answer = "later";
    session.speech.textContent = "Hi Vasavi! " + buddy.hello;
    session.name.textContent = "Today’s buddy · " + buddy.name + " the " + buddy.species.toLowerCase();
    session.bio.textContent = buddy.bio;
    if (startTimer) {
      session.note.textContent = "Yes starts your " + (timerDisplay?.textContent || "45:00") + " focus timer.";
    } else {
      session.yes.href = document.getElementById("ctaMain")?.getAttribute("href") || "sprint_tracker.html";
      session.note.textContent = "Yes opens your sprint tracker.";
    }
    stagePose = { type: "hello", start: clock };
    if (session.dialog.showModal) session.dialog.showModal();
    else session.dialog.setAttribute("open", "");
    render();
  }

  function paint(c, action) {
    const still = reducedMotion.matches;
    const progress = !action ? 0 : still ? stillPoses[action.type] : (clock - action.start) / durations[action.type];
    const options = { t: still ? 0 : clock, still, studying: studying && !action };
    if (action) options[action.type] = progress;
    draw(c, buddy, options);
    if (action) effects(c, buddy, action.type, progress, still ? 0 : clock);
    return progress;
  }
  function finished(action) {
    return action && !reducedMotion.matches && clock - action.start >= durations[action.type];
  }
  function render() {
    if (finished(pose)) pose = null;
    if (finished(stagePose)) stagePose = null;
    canvas.clearRect(0, 0, art.width, art.height);
    canvas.save();
    canvas.translate(62, 38);
    canvas.scale(.91, .91);
    if (pose?.type === "trick" && !reducedMotion.matches) {
      const [left, right] = reach[buddy.id] || [0, 0];
      const swing = pulse((clock - pose.start) / durations.trick, 0, 1);
      canvas.translate((left * (1 - perch.x) - right * perch.x) * swing, 0);
    }
    paint(canvas, pose);
    canvas.restore();
    if (session?.dialog.open) {
      const c = session.stage;
      c.clearRect(0, 0, 128, 100);
      c.save();
      c.translate(9, 2);
      paint(c, stagePose);
      c.restore();
    }
  }
  function tick(stamp) {
    if (lastFrame == null) lastFrame = stamp;
    const gap = stamp - lastFrame;
    if (gap >= 30) {
      clock += Math.min(gap, 90) / 1000;
      lastFrame = stamp;
      render();
    }
    frame = requestAnimationFrame(tick);
  }
  function updateMotion() {
    cancelAnimationFrame(frame);
    lastFrame = null;
    if (!reducedMotion.matches && !document.hidden) frame = requestAnimationFrame(tick);
    render();
  }

  reducedMotion.addEventListener("change", updateMotion);
  addEventListener("resize", positionWidget);
  addEventListener("pageshow", event => {
    if (!drag) { perch = savedPerch(); positionWidget(); }
    refresh();
    if (event.persisted) maybeAsk();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      refresh();
      if (askWhenVisible) maybeAsk();
    }
    updateMotion();
  });
  addEventListener("storage", event => {
    if (event.key === keys.fed || event.key === keys.dropped || event.key === null) showSnack();
    if (!drag && (event.key === keys.perch || event.key === null)) { perch = savedPerch(); positionWidget(); }
  });
  setBuddy(buddy);
  positionWidget();
  refresh();
  updateMotion();
  // Let the page settle first, then say hello.
  setTimeout(maybeAsk, 600);
})();
