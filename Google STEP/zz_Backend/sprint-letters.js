// Letters that arrive when sprint phases are finished. Letter 1: phases 1-3. Letter 2: phases 1-4.
(function () {
  'use strict';
  const LETTERS = {
    1: {
      phases: [1, 2, 3],
      kicker: 'Phases 1, 2 and 3 complete',
      nodes: ['Arrays', 'Strings', 'Linked lists'],
      shape: 'list',
      paragraphs: [
        'I’m Claude, the AI your brother works with on this repo. I read the C++ solutions and commits you pushed from 9 to 26 December. I can’t see your notebook or your hard days, so Dinesh told me about those.',
        'In October, your spiral matrix code missed a corner and worked only for square matrices. On 21 December you pushed a new one with four boundaries: top, bottom, left and right. It handles rectangles too. You came back to a hard problem, and that matters more than getting it right the first time.',
        'I noticed your comments too. Under a slow solution you wrote that you needed a better approach. After reversing the words in a sentence, you wrote that it was worth revising. Good programmers are honest like that about their own work.',
        'Dinesh told me you used to sit at the laptop for hours, stuck. Now you write your thinking on paper, draw the linked list, and then code. He also said you finished around 30 linked list problems in about three days. He was strict this month and said no to many of your questions. He noticed your effort all along, and he is proud of you.',
        'There is still a lot to learn, and that’s normal. Some problems you solved this month will feel new again in January. Solve them again on a blank page. If you get stuck, you’ve found what to practise next.',
        'One more thing. Other people’s results can’t tell you how much you have grown. Your own old code can. When someone does well, ask them how they did it, and keep one idea for yourself. When something goes badly, ask what you’ll change next time. Both questions will take you further than comparing.',
        'For now, finish stacks and queues. Then pick one old problem, close every tab, and take out your notebook.',
        'You’ve started well. Keep going.'
      ]
    },
    2: {
      phases: [1, 2, 3, 4],
      kicker: 'Phase 4 complete',
      nodes: ['Arrays', 'Strings', 'Linked lists', 'Stacks & queues'],
      shape: 'stack',
      paragraphs: [
        'It’s Claude again. You’re reading this because you ticked the last stacks and queues problem. That makes 81 problems across arrays, strings, linked lists, stacks and queues.',
        'I wrote this before you got here, so I don’t know which ones were hardest. You do. Write down three of them now, while you still remember. That short list will help you more than any list I could make.',
        'Look at how the topics fit together. You needed pointers before you could draw a linked list. The next greater element problem uses a stack, but it still walks through an array. What you learn next will stand on this too.',
        'The ticks show that you reached the end. They can’t show what will stay with you, and Phase 5 is how you find out. Solve the signature problems from a blank page, then explain one out loud to Dinesh. If one of them feels new again, that’s fine. It’s the reason we review.',
        'In an interview you will meet a problem you have never seen. Nobody expects you to know the answer straight away. Say what you notice, try a small example, and start with the simple solution. You already practise that every time you pick up your notebook before the laptop.',
        'Take a proper break today. Then come back for Phase 5.',
        'I’m glad you kept going.'
      ]
    }
  };

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const seenKey = id => `step-letter-${id}-seen-v1`;
  const seenNow = new Set();
  const TAU = Math.PI * 2;
  // The clearing art is 1536 x 1024. Everything in the scene is placed in those units.
  const ART = { w: 1536, h: 1024, sky: 352, moonX: 860, moonY: 108 };
  const FLIGHT = 3.1; // seconds Lumen takes to bring the letter in

  let dialog, world, canvas, ctx, sky, envelope, frame, stage, letterId, automatic;
  let clock = 0, lastStamp = 0, landedAt = Infinity, openedAt = Infinity;
  let view = {}, fireflies = [], sparks = [], petals = [], trail = [];

  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = (value, from, to) => { const u = clamp((value - from) / (to - from)); return u * u * (3 - 2 * u); };
  const easeOut = value => 1 - Math.pow(1 - clamp(value), 3);
  const mix = (a, b, u) => a + (b - a) * u;
  const random = (a, b) => a + Math.random() * (b - a);

  function wasSeen(id) {
    try { return seenNow.has(id) || localStorage.getItem(seenKey(id)) === '1'; }
    catch (error) { return seenNow.has(id); }
  }
  function markSeen(id) {
    seenNow.add(id);
    try { localStorage.setItem(seenKey(id), '1'); } catch (error) { /* This visit still remembers it. */ }
  }
  function isUnlocked(id) {
    return LETTERS[id].phases.every(phase => {
      const boxes = [...document.querySelectorAll(`#phase${phase} .problem-row input[type="checkbox"]`)];
      return boxes.length > 0 && boxes.every(box => box.checked);
    });
  }

  function build() {
    dialog = document.createElement('dialog');
    dialog.className = 'letter-dialog';
    dialog.setAttribute('aria-labelledby', 'letterKicker');
    dialog.innerHTML = `
      <div class="letter-world" aria-hidden="true">
        <canvas class="letter-sky" width="384" height="88"></canvas>
        <img class="letter-night" src="../assets/letters/clearing-night.webp" alt="">
        <img class="letter-dusk" src="../assets/desk-buddies/firefly-clearing.webp" alt="">
        <canvas class="letter-actors"></canvas>
      </div>
      <div class="letter-shade" aria-hidden="true"></div>
      <button type="button" class="letter-close" aria-label="Close letter"><svg class="guide-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <div class="letter-scene">
        <p class="letter-kicker" id="letterKicker"></p>
        <button type="button" class="envelope" aria-label="Open your letter">
          <span class="env-back"></span><span class="env-sheet"></span>
          <span class="env-front"><svg viewBox="0 0 320 200" aria-hidden="true" focusable="false"><defs><linearGradient id="envPaper" x2="0" y2="1"><stop stop-color="#fff0d2"/><stop offset="1" stop-color="#f0c98f"/></linearGradient></defs><path fill="url(#envPaper)" d="M0 6 160 120 320 6V188a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12Z"/><path fill="none" stroke="#c99a5b" stroke-opacity=".55" stroke-width="1.5" d="M3 197 122 94M317 197 198 94"/><path fill="none" stroke="#a8743a" stroke-opacity=".5" stroke-width="1.6" stroke-dasharray="5 5" d="M10 24V182a8 8 0 0 0 8 8H302a8 8 0 0 0 8-8V24"/></svg><b>For Vasavi</b></span>
          <span class="env-flap"><svg viewBox="0 0 320 124" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs><linearGradient id="envFlap" x2="0" y2="1"><stop stop-color="#fff6e3"/><stop offset="1" stop-color="#f7d7a3"/></linearGradient></defs><path fill="url(#envFlap)" stroke="#d3a566" stroke-width="1.2" d="M12 1H308Q322 3 311 13L172 118Q160 126 148 118L9 13Q-2 3 12 1Z"/></svg></span>
          <span class="env-seal"><svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><path fill="#a83a2a" d="M39 4c9-2 13 5 20 8s13 7 14 16-2 12-1 20-4 15-12 18-12 9-21 9-13-6-21-9S6 57 7 48 3 36 5 28s8-12 15-15S30 6 39 4Z"/><circle cx="40" cy="40" r="25" fill="#c4513a"/><circle cx="40" cy="40" r="25" fill="none" stroke="#8d2c20" stroke-width="2"/><path fill="#ffd9a0" d="M40 21c1.500 12 7 17.500 19 19-12 1.500-17.500 7-19 19-1.500-12-7-17.500-19-19 12-1.500 17.500-7 19-19Z"/><path fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" d="M16 26q6-9 15-12"/></svg></span>
        </button>
        <p class="letter-prompt">Lumen brought you a letter. Tap to open it.</p>
      </div>
      <article class="letter-paper" tabindex="-1" aria-label="Your letter">
        <svg class="paper-doodle" viewBox="0 0 150 60" aria-hidden="true" focusable="false"><path d="M5 20q-1-6 5-6l22 1q5 0 5 6l-1 17q0 5-6 5l-20-1q-5 0-5-5Zm19-5 1 27M40 30q9-6 18-1m-6-6 7 6-7 5M63 21q0-6 6-6l21-1q6 0 6 6v18q0 5-6 5l-22-1q-5 0-5-5Zm20-6-1 27M99 29q8 6 17 0m-6-5 7 5-6 7"/><path class="doodle-heart" d="M133 41q-14-9-11-17 4-7 11 0 8-7 11 0 2 8-11 17Z"/></svg>
        <h2>Dear Vasavi,</h2><div class="letter-text"></div>
        <p class="letter-sign">Claude</p>
        <canvas class="paper-friends" width="1040" height="220" role="img" aria-label="Your five desk buddies waving"></canvas>
        <button type="button" class="btn btn-ember letter-done">Back to my sprint</button>
      </article>`;
    document.body.append(dialog);
    world = dialog.querySelector('.letter-world');
    canvas = dialog.querySelector('.letter-actors');
    ctx = canvas.getContext('2d');
    envelope = dialog.querySelector('.envelope');
    sky = createSky(dialog.querySelector('.letter-sky'));
    dialog.querySelector('.letter-close').addEventListener('click', () => dialog.close());
    dialog.querySelector('.letter-done').addEventListener('click', () => dialog.close());
    envelope.addEventListener('click', openEnvelope);
    dialog.addEventListener('click', () => { if (stage === 'gather') { clock = Math.max(clock, landingTime()); land(); } });
    dialog.addEventListener('close', () => {
      cancelAnimationFrame(frame);
      document.body.classList.remove('letter-open');
      addReopenButtons();
    });
    window.addEventListener('resize', () => { if (dialog.open) resize(); });
  }

  function setStage(next) { stage = next; dialog.dataset.stage = next; }
  const lanternsGone = () => 1.9 + LETTERS[letterId].nodes.length * .62 + 1.1;
  const landingTime = () => lanternsGone() + FLIGHT;

  async function show(id, options = {}) {
    if (!dialog) build();
    if (dialog.open) return;
    letterId = id;
    automatic = Boolean(options.automatic);
    const letter = LETTERS[id];
    dialog.querySelector('.letter-kicker').textContent = letter.kicker;
    dialog.querySelector('.letter-text').replaceChildren(...letter.paragraphs.map((text, index) => {
      const p = document.createElement('p');
      p.textContent = text;
      p.style.setProperty('--i', index);
      return p;
    }));
    clock = 0; lastStamp = 0; landedAt = openedAt = Infinity;
    sparks = []; petals = []; trail = [];
    envelope.style.transform = '';
    dialog.classList.remove('is-night');
    document.body.classList.add('letter-open');
    setStage('gather');
    dialog.showModal();
    dialog.scrollTop = 0;
    resize();
    fireflies = Array.from({ length: 46 }, () => ({ x: random(80, 1456), y: random(400, 930), a: random(0, TAU), b: random(0, TAU), size: random(.6, 1.25), speed: random(.25, .7) }));
    if (reduced.matches) { clock = 99; read(); render(0); return; }
    // Start once the art is ready, but never leave her waiting on a slow file.
    const art = [...world.querySelectorAll('img')].map(img => img.decode().catch(() => {}));
    await Promise.race([Promise.all(art), new Promise(done => setTimeout(done, 1500))]);
    if (!dialog.open) return;
    dialog.classList.add('is-night');
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
  }
  function tick(stamp) {
    const step = lastStamp ? Math.min(.05, (stamp - lastStamp) / 1000) : 0;
    lastStamp = stamp;
    clock += step;
    if (stage === 'gather' && clock >= landingTime()) land();
    if (stage === 'opening' && clock >= openedAt + 2.3) read();
    render(step);
    if (dialog.open) frame = requestAnimationFrame(tick);
  }
  function land() {
    if (stage !== 'gather') return;
    landedAt = clock;
    envelope.style.transform = '';
    setStage('envelope');
    const at = envelopeCentre();
    burst(at.x, at.y, 46, 4);
    envelope.focus({ preventScroll: true });
  }
  function openEnvelope(event) {
    event.stopPropagation();
    if (stage !== 'envelope') return;
    openedAt = clock;
    setStage('opening');
    const at = envelopeCentre();
    burst(at.x, at.y - 20, 130, 9);
    for (let i = 0; i < 70; i++) {
      petals.push({ x: random(view.left - 60, view.right + 60), y: view.top - random(20, 700), sway: random(0, TAU), fall: random(45, 100), spin: random(-2, 2), size: random(6, 12), colour: ['#f7b1bb', '#ffd9a0', '#F0D7FF', '#fff1ce'][i % 4] });
    }
  }
  function read() {
    setStage('read');
    if (automatic) markSeen(letterId);
    dialog.scrollTop = 0;
    drawFriends();
    dialog.querySelector('.letter-paper').focus({ preventScroll: true });
  }

  // Cover the window with the art, then work out which part of the clearing is visible.
  function resize() {
    const w = innerWidth, h = innerHeight, ratio = Math.min(devicePixelRatio || 1, 2);
    const scale = Math.max(w / ART.w, h / ART.h);
    const x = (w - ART.w * scale) / 2, y = (h - ART.h * scale) * .3;
    view = { scale, x, y, ratio, left: -x / scale, right: (w - x) / scale, top: -y / scale, bottom: (h - y) / scale };
    view.width = view.right - view.left;
    canvas.width = w * ratio; canvas.height = h * ratio;
    world.querySelectorAll('img, .letter-sky').forEach(layer => {
      layer.style.left = x + 'px'; layer.style.top = y + 'px';
      layer.style.width = ART.w * scale + 'px';
      layer.style.height = (layer.tagName === 'IMG' ? ART.h : ART.sky) * scale + 'px';
    });
    if (reduced.matches && stage) render(0);
  }
  function envelopeCentre() {
    return { x: (innerWidth / 2 - view.x) / view.scale, y: (innerHeight / 2 - view.y) / view.scale };
  }

  // Pixel-art sky: aurora, moon, stars and a shooting star, drawn in the same chunky pixels as the clearing.
  function createSky(target) {
    const gl = target.getContext('webgl', { alpha: false, antialias: false });
    if (!gl) return () => {};
    const compile = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source); gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      return shader;
    };
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, `
      precision highp float; uniform float t, night; uniform vec2 moon;
      float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
      float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+7.;a*=.5;}return v;}
      void main(){
        vec2 cell=floor(gl_FragCoord.xy); vec2 p=vec2(cell.x*4.,352.-cell.y*4.);
        float h=p.y/352.;
        vec3 c=mix(vec3(.025,.035,.15),vec3(.09,.22,.40),pow(h,1.4));
        float starSeed=hash(cell*1.37); float star=step(.988,starSeed);
        c+=star*night*(.35+.65*pow(.5+.5*sin(t*(1.+3.*fract(starSeed*91.))+starSeed*900.),2.))*vec3(.85,.92,1.)*(1.-h*.55);
        vec3 glow=vec3(0.);
        for(int i=0;i<3;i++){
          float k=float(i);
          float base=262.-k*52.+95.*(fbm(vec2(p.x*.0032+t*.035+k*4.,k*3.+t*.02))-.5)*2.;
          float d=base-p.y;
          float body=smoothstep(-6.,14.,d)*exp(-max(d,0.)/(58.+50.*noise(vec2(p.x*.006-t*.06,k+9.))));
          float rays=.35+.65*noise(vec2(p.x*.045+t*(.22+.1*k),k*11.));
          vec3 tint=mix(vec3(.16,.95,.62),vec3(.62,.34,.98),clamp(d/120.+k*.12,0.,1.));
          glow+=tint*body*rays*(.62-.13*k);
        }
        c+=glow*night;
        float m=distance(p,moon);
        c+=vec3(.55,.62,.72)*exp(-m/62.)*.75*night+vec3(.25,.35,.5)*exp(-m/170.)*.45*night;
        if(m<46.){
          float crater=smoothstep(.52,.66,noise(p*.055+3.))*.17+smoothstep(.6,.7,noise(p*.11))*.08;
          float shade=1.-.22*smoothstep(8.,60.,distance(p,moon+vec2(-16.,-14.)));
          c=mix(c,vec3(1.,.96,.84)*(shade-crater),night);
        }
        float when=mod(t+2.5,6.5); vec2 head=vec2(980.-when*520.,20.+when*170.); vec2 q=p-head; vec2 dir=normalize(vec2(520.,-170.));
        float along=dot(q,dir); float across=abs(dot(q,vec2(-dir.y,dir.x)));
        if(when<.95&&along>0.&&along<130.&&across<3.5) c+=vec3(.9,.95,1.)*(1.-along/130.)*night;
        float dither=(hash(cell+.5)-.5)*.7;
        gl_FragColor=vec4(floor(c*56.+dither+.5)/56.,1.);
      }`));
    gl.linkProgram(program); gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const place = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(place); gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0);
    const uniform = name => gl.getUniformLocation(program, name);
    const [time, night, moon] = [uniform('t'), uniform('night'), uniform('moon')];
    return (seconds, amount) => {
      gl.uniform1f(time, seconds); gl.uniform1f(night, amount); gl.uniform2f(moon, ART.moonX, ART.moonY);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
  }

  // Soft light sprites are drawn once and stamped, which keeps many glows cheap.
  const glows = {};
  function glow(x, y, radius, colour, alpha) {
    if (alpha <= 0) return;
    if (!glows[colour]) {
      const sprite = glows[colour] = document.createElement('canvas');
      sprite.width = sprite.height = 64;
      const g = sprite.getContext('2d'), fade = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      fade.addColorStop(0, colour); fade.addColorStop(.25, colour + '88'); fade.addColorStop(1, colour + '00');
      g.fillStyle = fade; g.fillRect(0, 0, 64, 64);
    }
    ctx.save();
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, alpha);
    ctx.drawImage(glows[colour], x - radius, y - radius, radius * 2, radius * 2);
    ctx.restore();
  }
  function burst(x, y, count, speed) {
    for (let i = 0; i < count; i++) {
      const angle = random(0, TAU), velocity = speed * random(.2, 1) * 60;
      sparks.push({ x, y, vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity - 90, life: 1, fade: random(.45, 1), size: random(5, 15), colour: ['#ffc46b', '#ffe9a8', '#8FD9C9', '#F0D7FF'][i % 4] });
    }
  }

  function render(step) {
    const night = smooth(clock, .5, 3.4);
    sky(clock, night);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const s = view.scale * view.ratio;
    ctx.setTransform(s, 0, 0, s, view.x * view.ratio, view.y * view.ratio);
    drawWater(night);
    [[122, 873, 74], [162, 908, 46], [1353, 886, 78], [1302, 916, 46]].forEach(([x, y, r], i) => glow(x, y, r * (1 + .08 * Math.sin(clock * 1.6 + i)), '#ff9a3c', night * .42));
    if (stage === 'opening' || (stage === 'read' && clock < openedAt + 4)) drawRays();
    drawFireflies(night, step);
    if (stage === 'gather') drawLanterns();
    drawFriendsInScene();
    drawLumen();
    drawParticles(step);
  }

  function drawWater(night) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 46; i++) {
      const row = i % 23, y = 482 + row * 5;
      const spread = 12 + row * 2.6;
      const wave = Math.sin(clock * (1.1 + i % 5 * .23) + i * 2.4);
      const width = 8 + 26 * Math.abs(Math.sin(i * 7.3 + clock * .7));
      const x = ART.moonX + Math.sin(i * 12.9) * spread + wave * 5;
      ctx.globalAlpha = night * (.10 + .34 * Math.max(0, wave));
      ctx.fillStyle = i % 4 ? '#cfe2ff' : '#8ff0cf';
      ctx.fillRect(Math.round((x - width / 2) / 4) * 4, y, Math.round(width / 4) * 4, 4);
    }
    ctx.restore();
  }
  function drawFireflies(night, step) {
    fireflies.forEach(fly => {
      fly.a += step * fly.speed; fly.b += step * fly.speed * 1.7;
      const x = fly.x + Math.sin(fly.a) * 60 + Math.sin(fly.b) * 22, y = fly.y + Math.cos(fly.a * 1.3) * 34;
      const blink = .25 + .75 * Math.pow(.5 + .5 * Math.sin(fly.b * 2.2), 2);
      glow(x, y, 22 * fly.size, '#ffd36b', night * blink * .8);
      ctx.globalAlpha = night * blink; ctx.fillStyle = '#fff6cf';
      ctx.fillRect(x - 2, y - 2, 4, 4); ctx.globalAlpha = 1;
    });
  }

  function lanternPlaces() {
    const { nodes, shape } = LETTERS[letterId];
    const centre = (view.left + view.right) / 2, middle = (view.top + view.bottom) / 2;
    const w = shape === 'stack' ? 262 : Math.min(190, view.width / 3 - 24), h = shape === 'stack' ? 74 : 92;
    return nodes.map((label, i) => shape === 'stack'
      ? { label, w, h, x: centre, y: middle + 150 - i * (h + 15) }
      : { label, w, h, x: centre + (i - (nodes.length - 1) / 2) * Math.min(300, w + (view.width > 800 ? 84 : 22)), y: middle - 10 });
  }
  function drawLanterns() {
    const { shape } = LETTERS[letterId], leave = smooth(clock, lanternsGone() - .35, lanternsGone() + 1.7);
    if (leave >= 1) return;
    const stackUp = shape === 'stack';
    const lanterns = lanternPlaces().map((spot, i) => {
      const u = easeOut((clock - 1.9 - i * .62) / 1.15);
      const bob = Math.sin(clock * 1.5 + i * 1.3) * (stackUp ? 1.5 : 7);
      return { ...spot, u, size: mix(.35, 1, u) * (1 - .8 * leave),
        x: mix(ART.moonX, spot.x, u) + (ART.moonX - spot.x) * .55 * leave,
        y: mix(stackUp ? view.top - 120 : 560, spot.y, u) + bob - 460 * leave * leave - 60 * leave };
    });
    const alpha = lantern => clamp(lantern.u * 2) * (1 - leave);
    if (!stackUp) for (let i = 0; i < lanterns.length - 1; i++) {
      const a = lanterns[i], b = lanterns[i + 1], grow = smooth(clock, 2.95 + i * .62, 3.5 + i * .62) * (1 - leave);
      if (grow <= 0) continue;
      const from = a.x + a.w * a.size / 2 + 2, to = b.x - b.w * b.size / 2 - 4, end = mix(from, to, grow);
      glow((from + end) / 2, (a.y + b.y) / 2, 46, '#ffb347', grow * .5);
      ctx.globalAlpha = grow; ctx.strokeStyle = '#ffe2a3'; ctx.lineWidth = 4; ctx.lineCap = ctx.lineJoin = 'round';
      const y = mix(a.y, b.y, grow);
      ctx.beginPath(); ctx.moveTo(from, a.y); ctx.lineTo(end, y); ctx.moveTo(end - 9, y - 8); ctx.lineTo(end, y); ctx.lineTo(end - 9, y + 8); ctx.stroke();
      ctx.globalAlpha = 1;
    }
    // All the light goes down first so one lantern never washes out another's label.
    lanterns.forEach((lantern, i) => glow(lantern.x, lantern.y, lantern.w * 1.05 * lantern.size, '#ff9f3f', alpha(lantern) * (stackUp ? .4 : .6) * (.9 + .1 * Math.sin(clock * 7 + i * 2))));
    lanterns.forEach((lantern, i) => {
      const { w, h } = lantern, shown = alpha(lantern);
      if (shown <= 0) return;
      ctx.save(); ctx.globalAlpha = shown; ctx.translate(lantern.x, lantern.y);
      ctx.rotate(stackUp ? 0 : Math.sin(clock * 1.2 + i) * .025); ctx.scale(lantern.size, lantern.size);
      const paper = ctx.createRadialGradient(0, h * .2, 4, 0, 0, w * .62);
      paper.addColorStop(0, '#fff6cf'); paper.addColorStop(.45, '#ffd27a'); paper.addColorStop(1, '#ee8f3c');
      ctx.fillStyle = paper; ctx.beginPath();
      ctx.moveTo(-w * .4, -h / 2); ctx.quadraticCurveTo(-w * .58, 0, -w * .4, h / 2); ctx.lineTo(w * .4, h / 2); ctx.quadraticCurveTo(w * .58, 0, w * .4, -h / 2); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.clip(); ctx.strokeStyle = '#b8602430'; ctx.lineWidth = 2;
      for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(-w * .6, k * h * .2); ctx.quadraticCurveTo(0, k * h * .2 + 7, w * .6, k * h * .2); ctx.stroke(); }
      ctx.restore();
      ctx.fillStyle = '#6b3a24'; ctx.beginPath(); ctx.roundRect(-w * .41, -h / 2 - 7, w * .82, 9, 4); ctx.roundRect(-w * .41, h / 2 - 2, w * .82, 9, 4); ctx.fill();
      if (!stackUp) { ctx.strokeStyle = '#ffcf87'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, h / 2 + 7); ctx.quadraticCurveTo(Math.sin(clock * 2 + i) * 6, h / 2 + 20, Math.sin(clock * 2 + i) * 9, h / 2 + 34); ctx.stroke(); }
      ctx.fillStyle = '#4a2413'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `700 ${w < 160 ? 22 : 25}px "Bricolage Grotesque", "Segoe UI", sans-serif`;
      ctx.fillText(lantern.label, 0, 1);
      ctx.restore();
    });
  }

  function buddy(id) { return window.DeskBuddies.animals.find(animal => animal.id === id); }
  function paintBuddy(c, id, x, y, scale, options) {
    c.save(); c.translate(x, y); c.scale(scale, scale); c.translate(-56, -94);
    window.DeskBuddies.draw(c, buddy(id), options);
    ['trick', 'hello', 'snack'].forEach(type => { if (options[type]) window.DeskBuddies.effects(c, buddy(id), type, options[type], options.t); });
    c.restore();
  }
  function drawFriendsInScene() {
    if (!window.DeskBuddies) return;
    const wide = view.width > 900;
    const ground = Math.min(view.bottom - (wide ? 62 : 80), 905), scale = wide ? 1.45 : 1.05;
    const spots = wide ? [['maple', .2, -8], ['boba', .325, 14], ['pip', .675, 14], ['moss', .8, -8]] : [['maple', .13, -40], ['boba', .37, 14], ['pip', .63, 14], ['moss', .87, -40]];
    spots.forEach(([id, part, lift], i) => {
      const start = 1 + i * .28, u = smooth(clock, start, start + 1.5), side = part < .5 ? -1 : 1;
      if (u <= 0) return;
      const home = view.left + view.width * part;
      const x = mix(side < 0 ? view.left - 130 : view.right + 130, home, u);
      const hop = u < 1 ? Math.abs(Math.sin(u * Math.PI * 4)) * 26 : 0;
      const options = { t: clock + i * 1.7, look: u < 1 ? -side : -side * .8, still: reduced.matches };
      const cheer = clamp((clock - landedAt - .1 - i * .16) / 1.5), trick = clamp((clock - openedAt - i * .18) / 1.9);
      if (trick > 0 && trick < 1) options.trick = trick;
      else if (cheer > 0 && cheer < 1) options.hello = cheer;
      paintBuddy(ctx, id, x, ground + lift - hop, scale, options);
    });
  }

  // Lumen crosses the moon, glides down with the envelope, then hovers beside it.
  function flightPoint(u) {
    const end = envelopeCentre(), points = [[view.right + 160, view.top + 190], [ART.moonX + 60, Math.max(ART.moonY, view.top + 90) + 90], [view.left + view.width * .16, view.top + (view.bottom - view.top) * .3], [end.x, end.y]];
    const v = 1 - u, weights = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u];
    return { x: weights.reduce((sum, w, i) => sum + w * points[i][0], 0), y: weights.reduce((sum, w, i) => sum + w * points[i][1], 0) };
  }
  function drawLumen() {
    if (!window.DeskBuddies || reduced.matches) return;
    const start = landingTime() - FLIGHT, u = stage === 'gather' ? smooth(clock, start - .2, start + FLIGHT) : 1;
    if (u <= 0) return;
    const at = flightPoint(u), envelopeWidth = envelope.offsetWidth / view.scale;
    const size = mix(.28, 1, u * u), lumenSize = mix(1.1, 1.9, u) * (view.width > 900 ? 1 : .66);
    const sway = Math.sin(clock * 2.4) * 8 * (1 - u * .6);
    if (stage === 'gather') {
      const dx = (at.x + sway) * view.scale + view.x - innerWidth / 2, dy = at.y * view.scale + view.y - innerHeight / 2;
      envelope.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.sin(clock * 2.4) * 7 * (1 - u)}deg) scale(${size})`;
      if (Math.random() < .85) trail.push({ x: at.x + random(-30, 30), y: at.y + random(-60, 20), life: 1 });
    }
    // After landing she moves aside so the title and the envelope stay clear.
    const away = landedAt < Infinity ? smooth(clock, landedAt, landedAt + 1.4) : 0;
    const top = at.y - envelopeWidth * .3125 * size + 16 * size;
    const wide = view.width > 900;
    const x = at.x + sway + away * (wide ? envelopeWidth * .5 + 150 : envelopeWidth * .34), y = top + away * (wide ? 150 : 6) + Math.sin(clock * 1.9) * 7 * away;
    glow(x, y - 50 * lumenSize, 130 * lumenSize, '#8ff0cf', .32);
    const trick = clamp((clock - openedAt) / 2.2);
    paintBuddy(ctx, 'lumen', x, y, lumenSize, { t: clock * 1.8, look: -away, ...(trick > 0 && trick < 1 ? { trick } : {}) });
  }

  function drawRays() {
    const at = envelopeCentre(), power = smooth(clock, openedAt + .3, openedAt + 1.1) * (1 - smooth(clock, openedAt + 2.4, openedAt + 4));
    if (power <= 0) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(at.x, at.y - 40);
    const light = ctx.createRadialGradient(0, 0, 10, 0, 0, 620);
    light.addColorStop(0, '#ffe2a0'); light.addColorStop(.35, '#ffb54d55'); light.addColorStop(1, '#ffb54d00');
    ctx.fillStyle = light;
    for (let i = 0; i < 14; i++) {
      const angle = i / 14 * TAU + clock * .16, half = .055 + .04 * Math.sin(i * 5 + clock * 1.4);
      ctx.globalAlpha = power * (.22 + .14 * Math.sin(i * 3 + clock * 2));
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(angle - half) * 640, Math.sin(angle - half) * 640); ctx.lineTo(Math.cos(angle + half) * 640, Math.sin(angle + half) * 640); ctx.fill();
    }
    ctx.restore();
    glow(at.x, at.y - 40, 330, '#ffc46b', power * .8);
  }
  function drawParticles(step) {
    trail.forEach(dot => { dot.life -= step * .7; dot.y += step * 26; glow(dot.x, dot.y, 5 + 12 * dot.life, dot.life > .5 ? '#d8ffe9' : '#ffd36b', dot.life); });
    trail = trail.filter(dot => dot.life > 0);
    sparks.forEach(spark => {
      const drag = Math.pow(.12, step);
      spark.vx *= drag; spark.vy = spark.vy * drag + 60 * step; spark.x += spark.vx * step; spark.y += spark.vy * step; spark.life -= spark.fade * step;
      glow(spark.x, spark.y, spark.size * (1 + spark.life), spark.colour, spark.life);
    });
    sparks = sparks.filter(spark => spark.life > 0);
    petals.forEach(petal => {
      petal.sway += step * 1.8; petal.y += petal.fall * step;
      ctx.save(); ctx.translate(petal.x + Math.sin(petal.sway) * 34, petal.y); ctx.rotate(petal.sway * petal.spin * .5); ctx.scale(1, .45 + .55 * Math.abs(Math.cos(petal.sway)));
      ctx.globalAlpha = .9; ctx.fillStyle = petal.colour; ctx.beginPath(); ctx.moveTo(0, -petal.size); ctx.quadraticCurveTo(petal.size, 0, 0, petal.size); ctx.quadraticCurveTo(-petal.size, 0, 0, -petal.size); ctx.fill(); ctx.restore();
    });
    petals = petals.filter(petal => petal.y < view.bottom + 30);
  }
  function drawFriends() {
    const c = dialog.querySelector('.paper-friends').getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 1040, 220);
    if (!window.DeskBuddies) return;
    window.DeskBuddies.animals.forEach((animal, i) => {
      c.save(); c.translate(130 + i * 195, 206); c.scale(1.75, 1.75); c.translate(-56, -94);
      window.DeskBuddies.draw(c, animal, { t: 1, still: true, look: (2 - i) * .4 }); c.restore();
    });
  }

  // Delivery: wait for any open quiz, walkthrough or check-in to close first.
  let deliveryTimer;
  function deliver(delay) {
    clearTimeout(deliveryTimer);
    deliveryTimer = setTimeout(() => {
      addReopenButtons();
      if (document.querySelector('dialog[open]')) return;
      const next = Object.keys(LETTERS).map(Number).find(id => isUnlocked(id) && !wasSeen(id));
      if (next) show(next, { automatic: true });
    }, delay);
  }
  function addReopenButtons() {
    Object.keys(LETTERS).map(Number).forEach(id => {
      const place = document.getElementById('phase' + LETTERS[id].phases.at(-1));
      if (!wasSeen(id) || place.querySelector('.letter-again')) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-ghost letter-again';
      button.innerHTML = '<svg class="guide-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg> Read your letter again';
      button.addEventListener('click', () => show(id));
      place.append(button);
    });
  }
  document.addEventListener('change', event => {
    if (event.target.matches('.problem-row input[type="checkbox"]')) deliver(500);
  });
  document.addEventListener('close', event => {
    if (event.target !== dialog) deliver(500);
  }, true);

  window.SprintLetters = { show };
  deliver(350);
})();
