/* STL essentials: step-through figures, predict checks, reading progress and page navigation. */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  let uid = 0;
  const nextId = (p) => `${p}-${++uid}`;

  const ICON = {
    restart: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 18-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5v14M16 5v14"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m5 12 5 5 9-10"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
  };

  /* ---------- C++ highlighting ---------- */
  const KEYWORDS = new Set("int long char bool double float void auto const return for while do if else struct class using namespace true false unsigned static_cast decltype nullptr break continue new delete template typename sizeof".split(" "));
  const TYPES = new Set("vector string map set multiset unordered_map unordered_set pair tuple array deque list stack queue priority_queue greater less cout cin size_t".split(" "));
  const TOKEN = /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(#[^\n]*)|(\b\d[\d.]*(?:LL|ll|u|U)?\b)|([A-Za-z_]\w*)/g;
  function highlight(src) {
    let out = "";
    let last = 0;
    let m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(src))) {
      out += esc(src.slice(last, m.index));
      const t = m[0];
      let cls = "";
      if (m[1]) cls = "c";
      else if (m[2]) cls = "s";
      else if (m[3]) cls = "p";
      else if (m[4]) cls = "n";
      else if (KEYWORDS.has(t)) cls = "k";
      else if (TYPES.has(t)) cls = "t";
      out += cls ? `<span class="tk-${cls}">${esc(t)}</span>` : esc(t);
      last = m.index + t.length;
    }
    return out + esc(src.slice(last));
  }
  $$("pre.code > code").forEach((code) => { code.innerHTML = highlight(code.textContent); });

  /* ---------- Snippet copy buttons ---------- */
  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {}
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none;";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    ta.remove();
    return ok;
  }

  $$(".snippet").forEach((snip) => {
    const codeEl = $("pre.code > code", snip);
    if (!codeEl) return;
    const raw = codeEl.textContent;
    const prev = snip.previousElementSibling;
    const is17 = Boolean(prev && prev.querySelector(".std17"));

    const head = el("div", "code-head");
    const lang = el("span", "code-lang" + (is17 ? " is-17" : ""), is17 ? "C++17" : "C++");
    const btn = el("button", "code-copy", ICON.copy + "<span>Copy</span>");
    btn.type = "button";
    btn.setAttribute("aria-label", `Copy ${is17 ? "C++17" : "C++"} example`);
    const status = el("span", "sr-only");
    status.setAttribute("aria-live", "polite");

    let timer = null;
    btn.addEventListener("click", async () => {
      const ok = await copyText(raw);
      clearTimeout(timer);
      if (ok) {
        btn.classList.add("copied");
        btn.innerHTML = ICON.check + "<span>Copied</span>";
        status.textContent = "Copied to clipboard.";
      } else {
        const range = document.createRange();
        range.selectNodeContents(codeEl);
        const sel = window.getSelection();
        if (sel) { sel.removeAllRanges(); sel.addRange(range); }
        btn.classList.remove("copied");
        btn.innerHTML = ICON.copy + "<span>Press Ctrl+C</span>";
        status.textContent = "Clipboard unavailable. Code selected; press Ctrl+C.";
      }
      timer = setTimeout(() => {
        btn.classList.remove("copied");
        btn.innerHTML = ICON.copy + "<span>Copy</span>";
        status.textContent = "";
      }, 1800);
    });

    head.append(lang, btn, status);
    snip.insertBefore(head, snip.firstChild);
  });

  /* ---------- Row helpers ---------- */
  // { "0-2": "keep", 4: "hot" } -> { 0: "keep", 1: "keep", 2: "keep", 4: "hot" }
  function states(map) {
    const out = {};
    if (!map) return out;
    Object.keys(map).forEach((key) => {
      const [a, b] = String(key).split("-").map(Number);
      for (let i = a; i <= (Number.isNaN(b) || b === undefined ? a : b); i++) out[i] = map[key];
    });
    return out;
  }
  function mkRow(label, values, o = {}) {
    const st = states(o.st);
    return {
      kind: o.kind || "cells",
      label,
      cells: values.map((v, i) => (v !== null && typeof v === "object" ? v : { v, s: st[i] || "" })),
      m: o.m || {},
      idx: o.idx !== false,
      wrap: !!o.wrap,
      ghostEnd: !!o.end,
      empty: o.empty,
      hl: !!o.hl,
      arrow: o.arrow,
      hotLinks: o.hotLinks || []
    };
  }
  const chain = (label, values, o = {}) => mkRow(label, values, Object.assign({ kind: "chain", idx: false, arrow: "⇄" }, o));
  const outRow = (label, text) => ({ kind: "out", label, text });
  const pad = (arr, n) => arr.concat(Array.from({ length: n - arr.length }, () => ({ v: "", s: "empty" })));

  function stateClass(s) {
    return s ? " " + String(s).split(" ").map((x) => "s-" + x).join(" ") : "";
  }

  function drawCells(r, body) {
    const n = r.cells.length;
    const keys = Object.keys(r.m).map(Number);
    if (!n && !keys.length && !r.ghostEnd) {
      body.appendChild(el("span", "vempty", esc(r.empty || "empty")));
      return;
    }
    const lo = Math.min(0, ...keys);
    const hi = Math.max(n - 1, r.ghostEnd ? n : -1, ...keys);
    for (let i = lo; i <= hi; i++) {
      if (r.kind === "chain" && i > lo) {
        const link = el("span", "vlink" + (r.hotLinks.includes(i) ? " hot" : ""), esc(r.arrow || "→"));
        link.setAttribute("aria-hidden", "true");
        body.appendChild(link);
      }
      const inside = i >= 0 && i < n;
      const c = inside ? r.cells[i] : { v: "", s: "ghost" };
      const col = el("div", "vcol");
      const idxText = c.i !== undefined ? c.i : (inside ? i : "");
      col.appendChild(el("span", "vidx", esc(idxText)));
      col.appendChild(el("span", "vcell" + stateClass(c.s) + (String(c.v).length > 3 ? " small" : ""), esc(c.v)));
      const marks = [].concat(r.m[i] || []);
      if (marks.length) {
        const box = el("div", "vmarks");
        marks.forEach((t) => {
          const [text, tone] = Array.isArray(t) ? t : [t, ""];
          box.appendChild(el("span", "vmark" + (tone === "p" ? " plain" : tone ? " tone-" + tone : ""), esc(text)));
        });
        col.appendChild(box);
      }
      body.appendChild(col);
    }
  }

  function drawTree(r) {
    const a = r.heap;
    const st = states(r.st);
    const box = el("div", "vtree-wrap");
    if (!a.length) {
      box.appendChild(el("span", "vempty", "empty tree"));
      return box;
    }
    const W = 400;
    const levels = Math.floor(Math.log2(a.length)) + 1;
    const H = 30 + levels * 62;
    const pos = (k) => {
      const lv = Math.floor(Math.log2(k + 1));
      const p = k - (2 ** lv - 1);
      return [((p + 0.5) * W) / 2 ** lv, 26 + lv * 62];
    };
    let svg = `<svg class="vtree" viewBox="0 0 ${W} ${H}" role="img" aria-label="Heap drawn as a tree, level by level: ${esc(a.join(", "))}">`;
    for (let k = 1; k < a.length; k++) {
      const [x1, y1] = pos((k - 1) >> 1);
      const [x2, y2] = pos(k);
      svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    }
    a.forEach((v, k) => {
      const [x, y] = pos(k);
      svg += `<g class="${st[k] ? "n-" + st[k] : ""}"><circle cx="${x}" cy="${y}" r="20"/><text class="val" x="${x}" y="${y}">${esc(v)}</text><text class="idx" x="${x}" y="${y + 31}">[${k}]</text></g>`;
    });
    box.innerHTML = svg + "</svg>";
    return box;
  }

  function drawRow(r) {
    const noIdx = r.kind !== "cells" || r.idx === false;
    const row = el("div", "vrow kind-" + r.kind + (noIdx ? " no-idx" : "") + (r.wrap ? " wrap" : "") + (r.hl ? " hl" : ""));
    row.appendChild(el("div", "vlabel", esc(r.label || "")));
    const body = el("div", "vcells");
    if (r.kind === "out") {
      body.style.display = "block";
      body.appendChild(el("div", "vout", esc(r.text || "")));
    } else if (r.kind === "kv") {
      if (!r.cells.length) body.appendChild(el("span", "vempty", esc(r.empty || "empty")));
      r.cells.forEach((c) => {
        const wrap = el("span", "kvwrap");
        wrap.appendChild(el("span", "kv" + stateClass(c.s), `<span class="k">${esc(c.k)}</span><span class="v">${esc(c.v)}</span>`));
        if (c.sub) wrap.appendChild(el("span", "kv-sub", esc(c.sub)));
        body.appendChild(wrap);
      });
    } else if (r.kind === "tree") {
      body.appendChild(drawTree(r));
    } else {
      drawCells(r, body);
    }
    row.appendChild(body);
    return row;
  }

  function button(label, icon, cls) {
    const b = el("button", "vbtn" + (cls ? " " + cls : ""), (icon || "") + (label ? `<span>${esc(label)}</span>` : ""));
    b.type = "button";
    return b;
  }
  const setOff = (b, off) => b.setAttribute("aria-disabled", off ? "true" : "false");
  const isOff = (b) => b.getAttribute("aria-disabled") === "true";

  /* ---------- Step-through figures ---------- */
  function stepper(fig, def) {
    const stage = el("div", "viz-stage");
    const vars = el("ul", "viz-vars");
    const note = el("p", "viz-note");
    note.setAttribute("aria-live", "polite");
    let codeBox = null;
    let lines = [];
    let param = def.param ? def.param.options[0][0] : null;
    let frames = [];
    let i = 0;
    let timer = null;

    if (def.param) {
      const wrap = el("div", "viz-param");
      const id = nextId("param");
      wrap.innerHTML = `<label for="${id}">${esc(def.param.label)}</label>`;
      const sel = el("select");
      sel.id = id;
      def.param.options.forEach(([v, t]) => { const o = el("option", "", esc(t)); o.value = v; sel.appendChild(o); });
      sel.addEventListener("change", () => { param = sel.value; load(); });
      wrap.appendChild(sel);
      fig.appendChild(wrap);
    }
    fig.appendChild(stage);
    fig.appendChild(vars);
    fig.appendChild(note);
    if (def.code) {
      codeBox = el("pre", "viz-code");
      codeBox.setAttribute("aria-label", "Code for this picture");
      lines = def.code.map((line) => {
        const span = el("span", "ln", highlight(line) || " ");
        codeBox.appendChild(span);
        return span;
      });
      fig.appendChild(codeBox);
    }

    const ctrl = el("div", "viz-ctrl");
    const restart = button("", ICON.restart, "icon");
    restart.setAttribute("aria-label", "Back to the first step");
    const back = button("Back", ICON.back, "back");
    const next = button("Next", ICON.next, "primary");
    next.innerHTML = "<span>Next</span>" + ICON.next;
    const play = button("Play", ICON.play, "play");
    const count = el("span", "viz-count");
    ctrl.append(restart, back, next, play, count);
    if (!def.static) fig.appendChild(ctrl);

    function stop() {
      if (!timer) return;
      clearInterval(timer);
      timer = null;
      play.innerHTML = ICON.play + "<span>Play</span>";
    }
    function render() {
      const f = frames[i];
      stage.replaceChildren(...f.rows.map(drawRow));
      const v = f.vars || [];
      vars.replaceChildren(...v.map(([k, val]) => el("li", "", `<b>${esc(k)}</b>${esc(val)}`)));
      vars.hidden = !v.length;
      note.innerHTML = f.note || "";
      const on = [].concat(f.line === undefined ? [] : f.line);
      lines.forEach((ln, k) => ln.classList.toggle("on", on.includes(k)));
      count.textContent = `Step ${i + 1} of ${frames.length}`;
      setOff(back, i === 0);
      setOff(restart, i === 0);
      setOff(next, i === frames.length - 1);
      if (i === frames.length - 1) stop();
    }
    function go(k) {
      i = Math.max(0, Math.min(frames.length - 1, k));
      render();
    }
    function load() {
      stop();
      frames = typeof def.frames === "function" ? def.frames(param) : def.frames;
      i = 0;
      render();
    }
    restart.addEventListener("click", () => { if (!isOff(restart)) { stop(); go(0); } });
    back.addEventListener("click", () => { if (!isOff(back)) { stop(); go(i - 1); } });
    next.addEventListener("click", () => { if (!isOff(next)) { stop(); go(i + 1); } });
    play.addEventListener("click", () => {
      if (timer) { stop(); return; }
      if (i === frames.length - 1) go(0);
      play.innerHTML = ICON.pause + "<span>Pause</span>";
      timer = setInterval(() => { if (i < frames.length - 1) go(i + 1); else stop(); }, 1800);
    });
    ctrl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); stop(); go(i + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); stop(); go(i - 1); }
    });
    load();
  }

  /* ---------- Figure definitions ---------- */
  const FIG = {};

  FIG.halving = {
    frames() {
      const nums = Array.from({ length: 16 }, (_, k) => k + 1);
      const target = 11;
      const F = [];
      let lo = 1;
      let hi = 16;
      let g = 0;
      const row = (mid, found) => mkRow("1 to 16", nums.map((x) => ({
        v: x, i: "",
        s: x === mid ? (found ? "found" : "hot") : (x < lo || x > hi ? "dim" : "")
      })), { idx: false, wrap: true });
      const vars = () => [["guesses", g], ["still possible", hi - lo + 1]];
      F.push({ rows: [row()], vars: vars(), note: "The secret number is somewhere from 1 to 16. Each guess takes the middle of what is left, and the reply is “higher” or “lower”." });
      for (;;) {
        const mid = Math.floor((lo + hi) / 2);
        g++;
        if (mid === target) {
          F.push({ rows: [row(mid, true)], vars: vars(), note: `Guess ${g}: ${mid}. Found it.` });
          break;
        }
        const small = mid < target;
        F.push({ rows: [row(mid)], vars: vars(), note: `Guess ${g}: ${mid}. The reply is “${small ? "higher" : "lower"}”.` });
        if (small) lo = mid + 1; else hi = mid - 1;
        F.push({ rows: [row()], vars: vars(), note: `So everything ${small ? `up to ${mid}` : `from ${mid} up`} is out. One guess removed about half of what was left.` });
      }
      F.push({ rows: [row(target, true)], vars: vars(), note: "16 numbers took 4 guesses here, and never need more than 5. Each guess halves what is left, so doubling the numbers adds just one guess: about 10 guesses for 1,000 numbers and 20 for 1,000,000. That slow growth is O(log n)." });
      return F;
    }
  };

  FIG.iterMap = {
    static: true,
    frames: [{
      rows: [{
        kind: "cells", label: "v", idx: true, wrap: false, ghostEnd: false, hotLinks: [],
        cells: [{ v: "", s: "ghost", i: "" }].concat([3, 8, 1, 9, 4, 7].map((v, k) => ({ v, i: k })), [{ v: "", s: "ghost", i: "" }]),
        m: { 0: "rend()", 1: [["begin()", "a"]], 6: [["rbegin()", "b"]], 7: "end()" }
      }],
      note: "<code>begin()</code> is the first value and <code>end()</code> is the stop line after the last. Walking backwards, <code>rbegin()</code> starts at the last value, <code>++</code> moves it left, and <code>rend()</code> is the stop line before the first value."
    }]
  };

  FIG.range = {
    mount(fig) {
      const base = [3, 8, 1, 9, 4, 7];
      let vals = base.slice();
      let L = 2;
      let R = 5;
      const stage = el("div", "viz-stage");
      const sliders = el("div", "sliders");
      const read = el("div", "readout");
      read.setAttribute("aria-live", "polite");
      const mk = (name, val) => {
        const id = nextId("rng");
        const wrap = el("div", "slider");
        wrap.innerHTML = `<label for="${id}">${name}</label><input id="${id}" type="range" min="0" max="${base.length}" step="1" value="${val}"><output for="${id}">${val}</output>`;
        sliders.appendChild(wrap);
        return [$("input", wrap), $("output", wrap)];
      };
      const [inL, outL] = mk("first = v.begin() +", L);
      const [inR, outR] = mk("last = v.begin() +", R);
      const ctrl = el("div", "viz-ctrl");
      const rev = button("reverse(first, last)");
      const srt = button("sort(first, last)");
      const reset = button("Reset values", ICON.restart);
      ctrl.append(rev, srt, reset);
      fig.append(sliders, stage, read, ctrl);
      function draw() {
        const ok = L <= R;
        const st = {};
        if (ok) for (let k = L; k < R; k++) st[k] = "a";
        const m = {};
        const add = (k, t) => { (m[k] = m[k] || []).push(t); };
        add(L, ["first", "a"]);
        add(R, [R === base.length ? "last = end()" : "last", "b"]);
        stage.replaceChildren(drawRow(mkRow("v", vals, { st, m, end: true })));
        outL.textContent = L;
        outR.textContent = R;
        if (ok) {
          const n = R - L;
          read.innerHTML = `<p><code>[v.begin() + ${L}, v.begin() + ${R})</code> holds <strong>${n}</strong> value${n === 1 ? "" : "s"}${n ? ": " + vals.slice(L, R).join(" ") : " (an empty range)"}.</p><p>last − first = ${R} − ${L} = ${n}</p>`;
        } else {
          read.innerHTML = "<p><strong>first is after last.</strong> That isn’t a valid range: passing it to an algorithm is undefined behaviour.</p>";
        }
        setOff(rev, !ok);
        setOff(srt, !ok);
      }
      inL.addEventListener("input", () => { L = Number(inL.value); draw(); });
      inR.addEventListener("input", () => { R = Number(inR.value); draw(); });
      rev.addEventListener("click", () => {
        if (isOff(rev)) return;
        vals = vals.slice(0, L).concat(vals.slice(L, R).reverse(), vals.slice(R));
        draw();
      });
      srt.addEventListener("click", () => {
        if (isOff(srt)) return;
        vals = vals.slice(0, L).concat(vals.slice(L, R).sort((a, b) => a - b), vals.slice(R));
        draw();
      });
      reset.addEventListener("click", () => { vals = base.slice(); draw(); });
      draw();
    }
  };

  FIG.growth = {
    code: ["vector<int> v;", "for (int x = 1; x <= 9; x++) {", "    v.push_back(x);", "}"],
    frames() {
      const F = [];
      const v = [];
      let cap = 0;
      let copies = 0;
      const slots = (label, c, st) => mkRow(label, Array.from({ length: c }, (_, k) => (k < v.length ? { v: v[k], s: (st && st[k]) || "" } : { v: "", s: "empty" })), { wrap: true, empty: "no storage yet", idx: false });
      const vars = () => [["size", v.length], ["capacity", cap], ["copies so far", copies], ["writes per push", v.length ? ((v.length + copies) / v.length).toFixed(2) : "–"]];
      F.push({ rows: [slots("v", cap)], vars: vars(), line: 0, note: "An empty vector: size 0, capacity 0, no storage yet." });
      for (let x = 1; x <= 9; x++) {
        if (v.length === cap) {
          const oldCap = cap;
          cap = cap ? cap * 2 : 1;
          copies += v.length;
          const rows = [];
          if (oldCap) rows.push(mkRow("old block", v.map((val) => ({ v: val, s: "dim" })), { wrap: true, idx: false }));
          rows.push(slots("new block", cap, Object.fromEntries(v.map((_, k) => [k, "new"]))));
          F.push({
            rows, vars: vars(), line: 2,
            note: oldCap
              ? `Full: size ${v.length} = capacity ${oldCap}. <code>push_back</code> gets a new block twice as big (${cap} slots), copies the ${v.length} value${v.length > 1 ? "s" : ""} across, then frees the old block.`
              : "There is no room at all, so <code>push_back</code> first gets a block with 1 slot."
          });
        }
        v.push(x);
        F.push({ rows: [slots("v", cap, { [v.length - 1]: "hot" })], vars: vars(), line: 2, note: `<code>push_back(${x})</code>: there is a free slot, so this is a single write.` });
      }
      F.push({ rows: [slots("v", cap)], vars: vars(), line: 3, note: "9 pushes caused 1 + 2 + 4 + 8 = 15 copies: 24 writes in all, fewer than 3 per push. Each new block is twice the old one, so the copies always add up to less than 2 × the pushes. A rare big move paid for by many cheap pushes: <strong>amortized O(1)</strong>. (GCC doubles the capacity. Some compilers grow it by 1.5×, which gives the same result.)" });
      return F;
    }
  };

  FIG.shift = {
    code: ["// v = 10 20 30 40 50, with room for one more", "v.insert(v.begin() + 1, 15);", "v.erase(v.begin() + 1);"],
    frames: (() => {
      const r = (vals, st, m) => mkRow("v", vals.map((x, k) => (x === null ? { v: "", s: "empty" } : { v: x, s: (states(st)[k]) || "" })), { m });
      return [
        { rows: [r([10, 20, 30, 40, 50, null], {}, { 1: "begin()+1" })], vars: [["size", 5], ["moves", 0]], line: 1, note: "Insert 15 before index 1. First, everything from index 1 on must move one slot right. It starts from the end so nothing gets overwritten." },
        { rows: [r([10, 20, 30, 40, 50, 50], { 4: "dim", 5: "hot" })], vars: [["size", 5], ["moves", 1]], line: 1, note: "50 moves right." },
        { rows: [r([10, 20, 30, 40, 40, 50], { 3: "dim", 4: "hot" })], vars: [["size", 5], ["moves", 2]], line: 1, note: "40 moves right." },
        { rows: [r([10, 20, 30, 30, 40, 50], { 2: "dim", 3: "hot" })], vars: [["size", 5], ["moves", 3]], line: 1, note: "30 moves right." },
        { rows: [r([10, 20, 20, 30, 40, 50], { 1: "dim", 2: "hot" })], vars: [["size", 5], ["moves", 4]], line: 1, note: "20 moves right. Index 1 is free now." },
        { rows: [r([10, 15, 20, 30, 40, 50], { 1: "new" })], vars: [["size", 6], ["moves", 4]], line: 1, note: "15 goes into index 1. One insert cost 4 moves. At the front, all <em>n</em> values would move: <strong>O(n)</strong>." },
        { rows: [r([10, 20, 30, 40, 50, null], { "1-4": "hot" })], vars: [["size", 5], ["moves", 4]], line: 2, note: "<code>erase(v.begin() + 1)</code> is the same in reverse: 20, 30, 40 and 50 each move one slot left. Also O(n). Only the end is cheap, because nothing sits after it." }
      ];
    })()
  };

  FIG.string = {
    code: ['string s = "dice.roll.html";', "s.find('.')        // 4", "s.rfind('.')       // 9", 's.substr(0, 4)     // "dice"', 's.substr(5, 4)     // "roll"', 's.substr(10)       // "html"', "s.find('z')        // string::npos"],
    frames: (() => {
      const s = "dice.roll.html".split("");
      const r = (st, m) => mkRow("s", s, { st, m });
      const size = [["s.size()", 14]];
      return [
        { rows: [r()], vars: size, line: 0, note: "A string is a row of characters with indexes, just like a vector." },
        { rows: [r({ 4: "found" }, { 4: [["find", "a"]] })], vars: size, line: 1, note: "<code>find</code> scans from the left and stops at the first match: index 4." },
        { rows: [r({ 9: "found" }, { 9: [["rfind", "a"]] })], vars: size, line: 2, note: "<code>rfind</code> scans from the right: index 9. <code>find_last_of(\".\")</code> gives the same here, and <code>find_last_of(\"._\")</code> would accept either character." },
        { rows: [r({ "0-3": "a" }, { 0: "pos 0" }), outRow("result", '"dice"')], vars: size, line: 3, note: "<code>substr(0, 4)</code>: start at index 0 and take <strong>4 characters</strong>." },
        { rows: [r({ "5-8": "a" }, { 5: "pos 5" }), outRow("result", '"roll"')], vars: size, line: 4, note: "<code>substr(5, 4)</code>: start at 5 and take 4. The second number is a length, not where to stop: <code>substr(5, 9)</code> would give <code>\"roll.html\"</code>." },
        { rows: [r({ "10-13": "a" }, { 10: "pos 10" }), outRow("result", '"html"')], vars: size, line: 5, note: "<code>substr(10)</code> with one number takes everything to the end." },
        { rows: [r(), outRow("result", "string::npos")], vars: size, line: 6, note: "There is no <code>'z'</code>, so <code>find</code> returns <code>string::npos</code>. It is a huge unsigned number, not −1 and not an index. Always compare with it before using the result." }
      ];
    })()
  };

  FIG.deque = {
    code: ["deque<int> d;", "d.push_back(20);", "d.push_back(30);", "d.push_front(10);", "d.push_front(5);", "d.pop_back();", "d.pop_front();"],
    frames: (() => {
      const ends = (n) => (n === 0 ? {} : n === 1 ? { 0: ["front()", "back()"] } : { 0: "front()", [n - 1]: "back()" });
      const r = (vals, st) => mkRow("d", vals, { st, m: ends(vals.length), empty: "empty" });
      return [
        { rows: [r([])], line: 0, note: "An empty deque." },
        { rows: [r([20], { 0: "hot" })], line: 1, note: "<code>push_back(20)</code> adds at the back." },
        { rows: [r([20, 30], { 1: "hot" })], line: 2, note: "<code>push_back(30)</code>." },
        { rows: [r([10, 20, 30], { 0: "new" })], line: 3, note: "<code>push_front(10)</code> adds at the front. A vector would shift every value to do this; a deque doesn’t." },
        { rows: [r([5, 10, 20, 30], { 0: "new" })], line: 4, note: "<code>push_front(5)</code>." },
        { rows: [r([5, 10, 20]), outRow("removed", "30")], line: 5, note: "<code>pop_back()</code> removes 30 from the back." },
        { rows: [r([10, 20]), outRow("removed", "5")], line: 6, note: "<code>pop_front()</code> removes 5 from the front. Every step here was O(1), and <code>d[1]</code> (20) still works by index." }
      ];
    })()
  };

  FIG.list = {
    code: ["list<int> l = {10, 20, 30};", "auto it = next(l.begin());   // at 20", "l.insert(it, 15);", "it = l.erase(it);"],
    frames: [
      { rows: [chain("l", [10, 20, 30], { m: { 1: "it" } })], line: 1, note: "Three nodes. Each holds a value and links to both neighbours (⇄). <code>it</code> points at 20." },
      { rows: [chain("l", [10, 20, 30], { m: { 1: "it" } }), chain("new node", [15], { st: { 0: "new" } })], line: 2, note: "<code>insert(it, 15)</code> first makes a new node, somewhere else in memory." },
      { rows: [chain("l", [10, 15, 20, 30], { st: { 1: "new" }, m: { 2: "it" }, hotLinks: [1, 2] })], line: 2, note: "Then only two links change: 10 now links to 15, and 20 links back to 15. Nothing shifts, so this is <strong>O(1)</strong>. <code>it</code> still points at 20." },
      { rows: [chain("l", [10, 15, 20, 30], { st: { 2: "out" }, m: { 2: "it" } })], line: 3, note: "<code>erase(it)</code> unlinks the 20 node: 15 and 30 now link to each other." },
      { rows: [chain("l", [10, 15, 30], { m: { 2: "it" }, hotLinks: [2] })], line: 3, note: "The node is gone, so the old <code>it</code> is dead. That’s why we keep the iterator <code>erase</code> returns: it points at 30, the node after." }
    ]
  };

  FIG.stackQueue = {
    frames() {
      const F = [];
      const st = [];
      const q = [];
      let outS = "";
      let outQ = "";
      const rows = (hot) => {
        const hs = hot ? { [st.length - 1]: "hot" } : {};
        const hq = hot ? { [q.length - 1]: "hot" } : {};
        const qm = q.length === 0 ? {} : q.length === 1 ? { 0: ["front()", "back()"] } : { 0: "front()", [q.length - 1]: "back()" };
        return [
          mkRow("stack", st, { st: hs, m: st.length ? { [st.length - 1]: "top()" } : {}, idx: false, empty: "empty" }),
          mkRow("queue", q, { st: hq, m: qm, idx: false, empty: "empty" }),
          outRow("stack gave", outS.trim()),
          outRow("queue gave", outQ.trim())
        ];
      };
      F.push({ rows: rows(), note: "Push 1, 2 and 3 into both. The stack’s top is drawn on the right; the queue’s front is on the left." });
      [1, 2, 3].forEach((x) => {
        st.push(x);
        q.push(x);
        F.push({ rows: rows(true), note: `<code>push(${x})</code> into both.` });
      });
      while (st.length) {
        const a = st.pop();
        const b = q.shift();
        outS += a + " ";
        outQ += b + " ";
        F.push({ rows: rows(), note: `Read, then <code>pop()</code>: the stack gives ${a} (the newest), the queue gives ${b} (the oldest).` });
      }
      F[F.length - 1].note += " Same pushes, opposite order. Stack: last in, first out. Queue: first in, first out.";
      return F;
    }
  };

  FIG.heap = {
    code: ["priority_queue<int> pq;", "for (int x : {4, 9, 2, 7, 11}) pq.push(x);", "pq.top();    // 11", "pq.pop();"],
    frames() {
      const a = [];
      const F = [];
      const snap = (st, note, line, extra) => F.push({
        rows: [{ kind: "tree", label: "as a tree", heap: a.slice(), st }, mkRow("as an array", a.slice(), { st: Object.fromEntries(Object.entries(st).map(([k, v]) => [k, v])) })],
        vars: [["size", a.length]].concat(extra || []), note, line
      });
      snap({}, "An empty heap. The rule: every parent is ≥ its children, so the biggest value sits at the root, index 0. The children of index <em>i</em> are at 2<em>i</em> + 1 and 2<em>i</em> + 2.", 0);
      [4, 9, 2, 7, 11].forEach((x) => {
        a.push(x);
        let i = a.length - 1;
        snap({ [i]: "new" }, `<code>push(${x})</code>: it goes into the next free spot, index ${i}${i ? `, under its parent at index ${(i - 1) >> 1}` : ""}.`, 1);
        while (i > 0) {
          const p = (i - 1) >> 1;
          if (a[i] > a[p]) {
            [a[i], a[p]] = [a[p], a[i]];
            snap({ [p]: "hot", [i]: "hot" }, `${a[p]} is bigger than its parent ${a[i]}, so they swap. ${a[p]} moves up a level${p === 0 ? " and is now the root" : ""}.`, 1);
            i = p;
          } else {
            snap({ [i]: "keep", [p]: "keep" }, `${a[i]} ≤ its parent ${a[p]}, so it stays. The rule holds again.`, 1);
            break;
          }
        }
      });
      snap({ 0: "keep" }, "<code>top()</code> just reads index 0: 11. That’s O(1).", 2);
      const top = a[0];
      a[0] = a[a.length - 1];
      a.pop();
      snap({ 0: "new" }, `<code>pop()</code> removes ${top}. The last item, ${a[0]}, moves into the root and then sinks.`, 3, [["removed", top]]);
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let b = i;
        if (l < a.length && a[l] > a[b]) b = l;
        if (r < a.length && a[r] > a[b]) b = r;
        if (b === i) {
          snap({ [i]: "keep", 0: "keep" }, `${a[i]} is ≥ its ${l < a.length ? "children" : "(missing) children"}, so it stops. ${a[0]} is the new top.`, 3, [["removed", top]]);
          break;
        }
        [a[i], a[b]] = [a[b], a[i]];
        snap({ [i]: "hot", [b]: "hot" }, `It swaps with its bigger child, ${a[i]}.`, 3, [["removed", top]]);
        i = b;
      }
      snap({ 0: "keep" }, "Why O(log n)? A heap of <em>n</em> items is about log₂ n levels tall: 3 levels for 5 items, 20 for a million. A push climbs at most that far and a pop sinks at most that far.", 3, [["removed", top]]);
      return F;
    }
  };

  FIG.bounds = {
    mount(fig) {
      const vals = fig.dataset.values.split(",").map(Number);
      const isSet = fig.dataset.kind === "set";
      const name = isSet ? "s" : "v";
      let x = isSet ? 7 : 4;
      const lb = (q) => { let k = 0; while (k < vals.length && vals[k] < q) k++; return k; };
      const ub = (q) => { let k = 0; while (k < vals.length && vals[k] <= q) k++; return k; };
      const sliders = el("div", "sliders");
      const id = nextId("x");
      sliders.innerHTML = `<div class="slider"><label for="${id}">x =</label><input id="${id}" type="range" min="${vals[0] - 1}" max="${vals[vals.length - 1] + 1}" step="1" value="${x}"><output for="${id}">${x}</output></div>`;
      const input = $("input", sliders);
      const out = $("output", sliders);
      const stage = el("div", "viz-stage");
      const read = el("div", "readout");
      read.setAttribute("aria-live", "polite");
      fig.append(sliders, stage, read);
      const call = (fn) => (isSet ? `s.${fn}(${x})` : `${fn}(v.begin(), v.end(), ${x})`);
      const where = (k, rel) => (k === vals.length
        ? `<code>end()</code>: no value is ${rel} ${x}`
        : `${isSet ? "" : `index ${k}, `}value ${vals[k]}: the first value ${rel} ${x}`);
      function draw() {
        const a = lb(x);
        const b = ub(x);
        const st = {};
        for (let k = a; k < b; k++) st[k] = "keep";
        const m = {};
        (m[a] = m[a] || []).push(["lower", "a"]);
        (m[b] = m[b] || []).push(["upper", "b"]);
        stage.replaceChildren(drawRow(mkRow(name, vals, { st, m, end: true, idx: !isSet })));
        out.textContent = x;
        let html = `<p><code>${call("lower_bound")}</code> → ${where(a, "≥")}</p><p><code>${call("upper_bound")}</code> → ${where(b, "&gt;")}</p>`;
        if (a === b) html += `<p>${x} isn’t there, so both land on the same spot: where ${x} would be inserted to keep the order.</p>`;
        else html += isSet ? `<p>${x} is in the set (<code>s.count(${x})</code> is 1).</p>` : `<p>upper − lower = ${b} − ${a} = <strong>${b - a}</strong> cop${b - a === 1 ? "y" : "ies"} of ${x}.</p>`;
        read.innerHTML = html;
      }
      input.addEventListener("input", () => { x = Number(input.value); draw(); });
      draw();
    }
  };

  FIG.multiset = {
    code: ["multiset<int> ms = {7, 4, 9, 7, 7};", "auto it = ms.find(7);", "ms.erase(it);      // one copy", "ms.erase(7);       // every copy"],
    frames: [
      { rows: [mkRow("ms", [4, 7, 7, 7, 9], { idx: false })], vars: [["count(7)", 3]], line: 0, note: "Kept sorted, with all three 7s." },
      { rows: [mkRow("ms", [4, 7, 7, 7, 9], { idx: false, st: { 1: "hot" }, m: { 1: "it" } })], vars: [["count(7)", 3]], line: 1, note: "<code>find(7)</code> returns an iterator to one of the 7s. (GCC gives the first; if you need the first for sure, use <code>lower_bound(7)</code>.)" },
      { rows: [mkRow("ms", [4, 7, 7, 7, 9], { idx: false, st: { 1: "out" } })], vars: [["count(7)", 3]], line: 2, note: "<code>erase(it)</code> removes exactly that one node…" },
      { rows: [mkRow("ms", [4, 7, 7, 9], { idx: false })], vars: [["count(7)", 2]], line: 2, note: "…so two 7s are left." },
      { rows: [mkRow("ms", [4, 7, 7, 9], { idx: false, st: { "1-2": "out" } })], vars: [["count(7)", 2]], line: 3, note: "<code>erase(7)</code>, given a value, removes <strong>every</strong> 7 and returns how many it removed (2)." },
      { rows: [mkRow("ms", [4, 9], { idx: false })], vars: [["count(7)", 0]], line: 3, note: "Only 4 and 9 remain. Mixing up these two kinds of erase is the most common multiset bug." }
    ]
  };

  FIG.hash = {
    code: ["unordered_set<int> s;   // 7 buckets in this picture", "for (int x : {14, 3, 22, 8, 31}) s.insert(x);", "s.count(8);    // 1", "s.count(5);    // 0"],
    frames() {
      const B = 7;
      let buckets = Array.from({ length: B }, () => []);
      const F = [];
      const rows = (o = {}) => buckets.map((b, k) => chain("bucket " + k, b.map((v, j) => ({ v, s: (o.cells && o.cells[`${k}:${j}`]) || o.all || "" })), { arrow: "→", empty: "empty", hl: o.bucket === k }));
      F.push({ rows: rows(), line: 0, note: "Seven empty buckets. In this picture an <code>int</code> key goes to bucket <code>key % 7</code>. (GCC really does this for ints; a real table picks its own bucket count and grows it as it fills.)" });
      [14, 3, 22, 8, 31].forEach((x) => {
        const k = x % B;
        buckets[k].push(x);
        const before = buckets[k].slice(0, -1);
        F.push({
          rows: rows({ bucket: k, cells: { [`${k}:${buckets[k].length - 1}`]: "new" } }), line: 1,
          note: `<code>insert(${x})</code>: ${x} % 7 = ${k}, so it goes straight to bucket ${k}.` + (before.length ? ` Bucket ${k} already holds ${before.join(", ")}: a <strong>collision</strong>. They share a short chain.` : "")
        });
      });
      F.push({ rows: rows({ bucket: 1, cells: { "1:0": "dim", "1:1": "found" } }), line: 2, note: "<code>count(8)</code>: 8 % 7 = 1, so only bucket 1 is checked. 22? No. 8? Yes. Two checks, however big the set is." });
      F.push({ rows: rows({ bucket: 5 }), line: 3, note: "<code>count(5)</code>: 5 % 7 = 5. Bucket 5 is empty, so 5 isn’t in the set. One check." });
      buckets = Array.from({ length: B }, (_, k) => (k === 0 ? [0, 7, 14, 21, 28, 35] : []));
      F.push({ rows: rows({ bucket: 0, all: "b" }), note: "The worst case: if the keys were 0, 7, 14, 21, 28 and 35, all six land in bucket 0, and looking up 35 checks every one: <strong>O(n)</strong>. Good hash functions and a growing table make this rare, which is why the cost is called O(1) <em>on average</em>." });
      return F;
    }
  };

  FIG.map = {
    code: ["map<string, int> freq;", "for (const string& w : votes) ++freq[w];", "// votes: red blue red green blue red", 'int pink = freq["pink"];'],
    frames() {
      const votes = ["red", "blue", "red", "green", "blue", "red"];
      const m = new Map();
      const F = [];
      const row = (hot, st) => ({ kind: "kv", label: "freq", cells: [...m.keys()].sort().map((k) => ({ k, v: m.get(k), s: k === hot ? st : "" })), empty: "empty" });
      const votesRow = (idx) => outRow("votes", votes.map((w, j) => (j === idx ? `[${w}]` : w)).join(" "));
      F.push({ rows: [row(), votesRow(-1)], line: 0, note: "An empty map from word to count." });
      votes.forEach((w, idx) => {
        const isNew = !m.has(w);
        if (isNew) {
          m.set(w, 0);
          F.push({ rows: [row(w, "new"), votesRow(idx)], line: 1, note: `Vote ${idx + 1}: “${w}” isn’t a key yet, so <code>freq["${w}"]</code> adds it with the value 0…` });
        }
        m.set(w, m.get(w) + 1);
        F.push({ rows: [row(w, "hot"), votesRow(idx)], line: 1, note: isNew ? "…and <code>++</code> makes it 1." : `Vote ${idx + 1}: “${w}” is already there, so <code>++</code> just adds 1.` });
      });
      F.push({ rows: [row(), votesRow(-1)], line: 1, note: "Done. The keys stay sorted (blue, green, red) whatever order the votes came in, so a loop prints them in that order." });
      F.push({ rows: [row(), votesRow(-1)], line: 3, note: "Now the trap. We only want to <em>look</em> at “pink”…" });
      m.set("pink", 0);
      F.push({ rows: [row("pink", "out"), votesRow(-1)], vars: [["freq.size()", 4]], line: 3, note: "…but <code>freq[\"pink\"]</code> added pink with 0, and the map grew from 3 entries to 4. Use <code>freq.count(\"pink\")</code> or <code>freq.find(\"pink\")</code> to look without adding." });
      return F;
    }
  };

  FIG.capture = {
    code: ["int limit = 5;", "auto byCopy = [limit](int x) { return x > limit; };", "auto byRef  = [&limit](int x) { return x > limit; };", "limit = 10;", "byCopy(7);   // 7 > 5  -> true", "byRef(7);    // 7 > 10 -> false"],
    frames: (() => {
      const kv = (label, k, v, s) => ({ kind: "kv", label, cells: k == null ? [] : [{ k, v, s }], empty: "not made yet" });
      const own = (v, s) => kv("byCopy", "its own limit", v, s);
      const ref = (v, s) => kv("byRef", "limit", v, s);
      return [
        { rows: [kv("main", "limit", 5, "new"), kv("byCopy"), kv("byRef")], line: 0, note: "<code>main</code> has a variable <code>limit</code> holding 5." },
        { rows: [kv("main", "limit", 5), own(5, "new"), kv("byRef")], line: 1, note: "<code>[limit]</code> copies the value into the lambda. From now on <code>byCopy</code> has its own 5." },
        { rows: [kv("main", "limit", 5), own(5), ref("→ main’s limit", "new")], line: 2, note: "<code>[&amp;limit]</code> stores no number, only a way to reach <code>main</code>’s <code>limit</code>." },
        { rows: [kv("main", "limit", 10, "hot"), own(5), ref("→ main’s limit (10)", "hot")], line: 3, note: "Set <code>limit</code> to 10. The copy doesn’t change. The reference sees 10, because it looks at the original." },
        { rows: [kv("main", "limit", 10), own(5, "keep"), ref("→ main’s limit (10)")], vars: [["byCopy(7)", "true"]], line: 4, note: "<code>byCopy(7)</code> checks 7 &gt; 5: <strong>true</strong>." },
        { rows: [kv("main", "limit", 10), own(5), ref("→ main’s limit (10)", "keep")], vars: [["byCopy(7)", "true"], ["byRef(7)", "false"]], line: 5, note: "<code>byRef(7)</code> checks 7 &gt; 10: <strong>false</strong>. Same body, different answers, because of the capture." }
      ];
    })()
  };

  FIG.allOf = {
    code: ["vector<int> v = {6, 8, 3, 10, 12};", "all_of(v.begin(), v.end(), isEven);   // false", "any_of(v.begin(), v.end(), isOdd);    // true"],
    frames: (() => {
      const v = [6, 8, 3, 10, 12];
      const r = (st, m) => mkRow("v", v, { st, m });
      return [
        { rows: [r()], line: 0, note: "Five values. Are they all even?" },
        { rows: [r({ 0: "keep" }, { 0: [["even", "p"]] })], line: 1, note: "<code>all_of</code> checks 6: even. Keep going." },
        { rows: [r({ "0-1": "keep" }, { 0: [["even", "p"]], 1: [["even", "p"]] })], line: 1, note: "8: even. Keep going." },
        { rows: [r({ "0-1": "keep", 2: "out", "3-4": "dim" }, { 0: [["even", "p"]], 1: [["even", "p"]], 2: [["odd!", "b"]] })], vars: [["all_of", "false"]], line: 1, note: "3 is odd. One failure settles it: <code>all_of</code> returns <strong>false</strong> and never looks at 10 or 12." },
        { rows: [r({ 0: "dim" })], line: 2, note: "<code>any_of(isOdd)</code> asks the opposite question: is at least one odd? 6: no." },
        { rows: [r({ "0-1": "dim" })], line: 2, note: "8: no." },
        { rows: [r({ "0-1": "dim", 2: "found" }, { 2: [["odd!", "a"]] })], vars: [["any_of", "true"]], line: 2, note: "3: yes. One success settles it: <code>any_of</code> returns <strong>true</strong> straight away. Both are still O(n) in the worst case, when the deciding value is last or missing." }
      ];
    })()
  };

  FIG.cmpLab = {
    mount(fig) {
      const people = [["Chitra", 90], ["Ben", 85], ["Asha", 90], ["Dev", 70]];
      const CMPS = [
        { label: "marks, then name", code: ["[](const Student& a, const Student& b) {", "    if (a.marks != b.marks) return a.marks > b.marks;", "    return a.name < b.name;", "}"], fn: (a, b) => (a[1] !== b[1] ? a[1] > b[1] : a[0] < b[0]), order: "Asha, Chitra, Ben, Dev" },
        { label: "marks only, with >", code: ["[](const Student& a, const Student& b) {", "    return a.marks > b.marks;", "}"], fn: (a, b) => a[1] > b[1], order: "Chitra and Asha first (in either order), then Ben, then Dev" },
        { label: "marks only, with >=", code: ["[](const Student& a, const Student& b) {", "    return a.marks >= b.marks;   // broken", "}"], fn: (a, b) => a[1] >= b[1], order: "none: this comparator breaks the rules sort relies on" }
      ];
      let which = 0;
      let ia = 2;
      let ib = 0;
      const set = el("fieldset", "choices");
      set.innerHTML = "<legend>Comparator</legend>";
      const group = nextId("cmp");
      CMPS.forEach((c, k) => {
        const lab = el("label", "choice", `<input type="radio" name="${group}" value="${k}"${k === 0 ? " checked" : ""}><span>${esc(c.label)}</span>`);
        set.appendChild(lab);
      });
      const picks = el("div", "lab-picks");
      const opts = people.map(([n, mk], k) => `<option value="${k}">${n} (${mk})</option>`).join("");
      const idA = nextId("a");
      const idB = nextId("b");
      picks.innerHTML = `<label for="${idA}">a =</label><select id="${idA}">${opts}</select><label for="${idB}">b =</label><select id="${idB}">${opts}</select>`;
      const selA = $(`#${idA}`, picks);
      const selB = $(`#${idB}`, picks);
      selA.value = String(ia);
      selB.value = String(ib);
      const code = el("pre", "viz-code");
      const verdict = el("div", "verdict");
      verdict.setAttribute("aria-live", "polite");
      fig.append(set, code, picks, verdict);
      function draw() {
        const c = CMPS[which];
        code.innerHTML = c.code.map((l) => `<span class="ln">${highlight(l)}</span>`).join("");
        const A = people[ia];
        const B = people[ib];
        const ab = c.fn(A, B);
        const ba = c.fn(B, A);
        let text;
        let bad = false;
        if (ab && ba) {
          bad = true;
          text = ia === ib
            ? `<strong>cmp(${A[0]}, ${A[0]}) is true:</strong> ${A[0]} must come before ${A[0]}. That’s impossible, so <code>sort</code> can misbehave or even read outside the vector.`
            : `<strong>Both are true:</strong> each must come before the other. That’s impossible, so <code>sort</code> can misbehave or even read outside the vector.`;
        } else if (ab) text = `<strong>${A[0]} goes before ${B[0]}.</strong>`;
        else if (ba) text = `<strong>${B[0]} goes before ${A[0]}.</strong>`;
        else text = ia === ib
          ? "Both calls are false, as they must be for the same student."
          : `<strong>Neither must come first:</strong> they count as equal. <code>sort</code> may put them either way round; <code>stable_sort</code> keeps their input order.`;
        verdict.className = "verdict" + (bad ? " bad" : "");
        verdict.innerHTML = `<p class="calls">cmp(${A[0]}, ${B[0]}) = ${ab}<br>cmp(${B[0]}, ${A[0]}) = ${ba}</p><p>${text}</p><p>Sorted with this comparator: ${esc(c.order)}.</p>`;
      }
      set.addEventListener("change", (e) => { which = Number(e.target.value); draw(); });
      selA.addEventListener("change", () => { ia = Number(selA.value); draw(); });
      selB.addEventListener("change", () => { ib = Number(selB.value); draw(); });
      draw();
    }
  };

  FIG.stable = {
    code: ["// Chitra 90, Ben 85, Asha 90, Dev 85", "stable_sort(line.begin(), line.end(),", "    [](const Student& a, const Student& b) {", "        return a.marks > b.marks;", "    });"],
    frames: (() => {
      const kv = (list, st, sub) => ({ kind: "kv", label: "line", cells: list.map(([n, mk, pos], j) => ({ k: n, v: mk, s: (st || {})[j] || "", sub: sub ? sub(j, pos) : "was #" + pos })) });
      const input = [["Chitra", 90, 1], ["Ben", 85, 2], ["Asha", 90, 3], ["Dev", 85, 4]];
      const out = [["Chitra", 90, 1], ["Asha", 90, 3], ["Ben", 85, 2], ["Dev", 85, 4]];
      return [
        { rows: [kv(input, {}, (j, pos) => "#" + pos)], line: 0, note: "Four students in this order. Chitra and Asha tie on 90; Ben and Dev tie on 85. The comparator only looks at marks." },
        { rows: [kv(out, { 0: "a", 1: "a", 2: "b", 3: "b" })], line: [1, 2, 3, 4], note: "<code>stable_sort</code>: higher marks first, and each tie keeps its input order. Chitra (#1) stays before Asha (#3), and Ben (#2) before Dev (#4)." },
        { rows: [kv(out, { 0: "a", 1: "a", 2: "b", 3: "b" }, () => "tie: either order")], line: [1, 2, 3, 4], note: "Plain <code>sort</code> would also put the 90s before the 85s, but it makes no promise about ties: Asha could come out before Chitra. When the order of ties matters, use <code>stable_sort</code> or add a tie-break to the comparator." }
      ];
    })()
  };

  FIG.rotate = {
    code: ["vector<int> v = {1, 2, 3, 4, 5, 6};", "rotate(v.begin(), v.begin() + 2, v.end());", "reverse(v.begin(), v.begin() + 3);"],
    frames: [
      { rows: [mkRow("v", [1, 2, 3, 4, 5, 6])], line: 0, note: "Six values." },
      { rows: [mkRow("v", [1, 2, 3, 4, 5, 6], { st: { "0-1": "a", "2-5": "b" }, m: { 0: [["first", "a"]], 2: [["middle", "b"]], 6: "last" }, end: true })], line: 1, note: "<code>rotate(first, middle, last)</code> sees two blocks: <strong>A</strong> = [first, middle) is 1 2, and <strong>B</strong> = [middle, last) is 3 4 5 6." },
      { rows: [mkRow("v", [3, 4, 5, 6, 1, 2], { st: { "0-3": "b", "4-5": "a" } })], line: 1, note: "B now comes before A, and each block kept its own order. The value that was at <code>middle</code> (3) is the new first. This is a left rotation by 2." },
      { rows: [mkRow("v", [3, 4, 5, 6, 1, 2], { st: { "0-2": "a" }, m: { 0: [["first", "a"]], 3: [["last", "b"]] } })], line: 2, note: "<code>reverse(v.begin(), v.begin() + 3)</code> flips only [0, 3): 3 4 5." },
      { rows: [mkRow("v", [5, 4, 3, 6, 1, 2], { st: { "0-2": "new" } })], line: 2, note: "Now 5 4 3. Everything outside the range stays put." }
    ]
  };

  FIG.erase = {
    code: ["vector<int> v = {5, 2, 8, 2, 6};", "auto newEnd = remove(v.begin(), v.end(), 2);", "v.erase(newEnd, v.end());"],
    frames: [
      { rows: [mkRow("v", [5, 2, 8, 2, 6], { st: { 1: "out", 3: "out" }, m: { 5: "end()" }, end: true })], vars: [["v.size()", 5]], line: 0, note: "We want to remove every 2." },
      { rows: [mkRow("v", [5, 8, 6, 2, 6], { st: { "0-2": "keep", "3-4": "junk" }, m: { 3: [["newEnd", "b"]], 5: "end()" }, end: true })], vars: [["v.size()", 5]], line: 1, note: "<code>remove</code> slides the values to keep (5 8 6) to the front, in order, and returns <code>newEnd</code>. The size is <strong>still 5</strong>: the last two slots hold leftovers whose values aren’t promised." },
      { rows: [mkRow("v", [5, 8, 6], { st: { "0-2": "keep" }, m: { 3: "end()" }, end: true })], vars: [["v.size()", 3]], line: 2, note: "<code>erase(newEnd, v.end())</code> cuts the leftovers off. Now the vector really is 5 8 6." }
    ]
  };

  FIG.unique = {
    code: ["vector<int> v = {1, 1, 2, 2, 2, 3, 1};", "auto e = unique(v.begin(), v.end());", "vector<int> w = {1, 1, 2, 2, 2, 3, 1};", "sort(w.begin(), w.end());", "w.erase(unique(w.begin(), w.end()), w.end());"],
    frames: [
      { rows: [mkRow("v", [1, 1, 2, 2, 2, 3, 1], { st: { "0-1": "a", "2-4": "b", 6: "a" } })], line: 0, note: "Runs of equal neighbours: 1 1, then 2 2 2, then 3, then a lone 1 at the end." },
      { rows: [mkRow("v", [1, 2, 3, 1, 2, 3, 1], { st: { "0-3": "keep", "4-6": "junk" }, m: { 4: [["e", "b"]] } })], line: 1, note: "<code>unique</code> keeps the first of each run: 1 2 3 1. The last 1 survives because it isn’t next to the other 1s. Everything from <code>e</code> on is leftovers." },
      { rows: [mkRow("w", [1, 1, 1, 2, 2, 2, 3], { st: { "0-2": "a", "3-5": "b" } })], line: [2, 3], note: "Try again on a fresh copy, <code>w</code>, and sort it first so equal values become neighbours." },
      { rows: [mkRow("w", [1, 2, 3], { st: { "0-2": "keep" } })], line: 4, note: "Now <code>unique</code> plus <code>erase</code> leaves each distinct value once: 1 2 3." }
    ]
  };

  FIG.room = {
    code: ["vector<int> v = {3, 1, 4};", "vector<int> a;              // empty", "copy(v.begin(), v.end(), a.begin());     // no room!", "vector<int> b(3);           // 0 0 0", "copy(v.begin(), v.end(), b.begin());", "vector<int> c;", "copy(v.begin(), v.end(), back_inserter(c));"],
    frames: [
      { rows: [mkRow("v", [3, 1, 4]), mkRow("a", [{ v: "?", s: "out", i: "" }, { v: "?", s: "out", i: "" }, { v: "?", s: "out", i: "" }], { m: { 0: [["a.size() is 0", "b"]] } })], line: [1, 2], note: "<code>a</code> has no elements, so <code>copy</code> writes 3, 1 and 4 into memory that <code>a</code> doesn’t own. That is undefined behaviour: it may crash, or quietly damage other data." },
      { rows: [mkRow("v", [3, 1, 4]), mkRow("b", [3, 1, 4], { st: { "0-2": "new" } })], line: [3, 4], note: "<code>b</code> was made with 3 elements first, so <code>copy</code> overwrites them: 3 1 4." },
      { rows: [mkRow("v", [3, 1, 4]), mkRow("c", [3, 1, 4], { st: { "0-2": "new" } })], vars: [["c.size()", 3]], line: [5, 6], note: "<code>back_inserter(c)</code> turns each write into <code>c.push_back(x)</code>, so <code>c</code> grows as needed. Use it when the destination starts empty or you don’t know how many results there will be, as with <code>copy_if</code>." }
    ]
  };

  FIG.prefix = {
    code: ["vector<int> v = {3, 1, 4, 1, 5};", "partial_sum(v.begin(), v.end(), run.begin());", "adjacent_difference(run.begin(), run.end(), back.begin());"],
    frames() {
      const v = [3, 1, 4, 1, 5];
      const run = [];
      const back = [];
      const F = [];
      const rows = (sv, sr, sb) => [
        mkRow("v", v, { st: sv }),
        mkRow("run", pad(run.map((x, k) => ({ v: x, s: (states(sr)[k]) || "" })), 5)),
        mkRow("back", pad(back.map((x, k) => ({ v: x, s: (states(sb)[k]) || "" })), 5))
      ];
      F.push({ rows: rows(), line: 0, note: "<code>partial_sum</code> writes running totals: each output is the sum of everything so far." });
      v.forEach((x, k) => {
        run.push(k ? run[k - 1] + x : x);
        F.push({ rows: rows({ [k]: "hot" }, k ? { [k - 1]: "a", [k]: "new" } : { 0: "new" }), line: 1, note: k ? `run[${k}] = run[${k - 1}] + v[${k}] = ${run[k - 1]} + ${x} = ${run[k]}` : "run[0] = v[0] = 3" });
      });
      run.forEach((x, k) => {
        back.push(k ? x - run[k - 1] : x);
        F.push({ rows: rows({}, k ? { [k - 1]: "a", [k]: "hot" } : { 0: "hot" }, { [k]: "new" }), line: 2, note: k ? `back[${k}] = run[${k}] − run[${k - 1}] = ${x} − ${run[k - 1]} = ${back[k]}` : "<code>adjacent_difference</code> copies the first value: back[0] = run[0] = 3." });
      });
      F.push({ rows: rows({ "0-4": "keep" }, {}, { "0-4": "keep" }), line: 2, note: "<code>back</code> is exactly <code>v</code> again: <code>adjacent_difference</code> undoes <code>partial_sum</code>. Running totals (also called prefix sums) come up again and again in DSA." });
      return F;
    }
  };

  FIG.merge = {
    code: ["vector<int> a = {1, 2, 2, 5}, b = {2, 3, 5, 5};", "merge(a.begin(), a.end(), b.begin(), b.end(),", "      back_inserter(m));"],
    frames: (() => {
      const a = mkRow("a", [1, 2, 2, 5], { st: { "0-3": "a" }, idx: false });
      const b = mkRow("b", [2, 3, 5, 5], { st: { "0-3": "b" }, idx: false });
      const src = [[1, "a"], [2, "a"], [2, "a"], [2, "b"], [3, "b"], [5, "a"], [5, "b"], [5, "b"]];
      const m = { kind: "cells", label: "m", idx: true, wrap: false, ghostEnd: false, hotLinks: [], m: {}, cells: src.map(([v, s]) => ({ v, s, i: "from " + s })) };
      return [
        { rows: [a, b], line: 0, note: "Two sorted ranges. Values from <code>a</code> are purple, values from <code>b</code> are orange." },
        { rows: [a, b, m], line: [1, 2], note: "<code>merge</code> keeps every value, so <code>m</code> holds 4 + 4 = 8, in sorted order. Each cell is labelled with where it came from. When values tie, the ones from <code>a</code> come first: look at the 2s and the 5s." }
      ];
    })()
  };

  function nextPerm(a) {
    let i = a.length - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    if (i < 0) { a.reverse(); return false; }
    let j = a.length - 1;
    while (a[j] <= a[i]) j--;
    [a[i], a[j]] = [a[j], a[i]];
    for (let l = i + 1, r = a.length - 1; l < r; l++, r--) [a[l], a[r]] = [a[r], a[l]];
    return true;
  }

  FIG.perm = {
    param: { label: "Start v from", options: [["123", "1 2 3 (sorted)"], ["213", "2 1 3 (not sorted)"], ["112", "1 1 2 (with a repeat)"]] },
    code: ["do {", "    print(v);", "} while (next_permutation(v.begin(), v.end()));"],
    frames(p) {
      const start = p.split("").map(Number);
      const all = [];
      const cur = start.slice().sort((x, y) => x - y);
      do all.push(cur.join("")); while (nextPerm(cur));
      const v = start.slice();
      const printed = [];
      const F = [];
      const listRow = (current, final) => mkRow("in order", all.map((s) => ({
        v: s, i: "",
        s: s === current ? "hot" : printed.includes(s) ? "keep" : final ? "out" : ""
      })), { idx: false, wrap: true });
      const vRow = (st) => mkRow("v", v.slice(), { idx: false, st });
      F.push({ rows: [vRow(), listRow(), outRow("printed", "")], line: 0, note: `All ${all.length} arrangements of these values, in dictionary order. <code>v</code> starts at ${v.join(" ")}.` });
      for (;;) {
        printed.push(v.join(""));
        F.push({ rows: [vRow({ "0-2": "hot" }), listRow(v.join("")), outRow("printed", printed.join(" "))], line: 1, note: `Print ${v.join(" ")}.` });
        const ok = nextPerm(v);
        if (!ok) {
          const missed = all.filter((s) => !printed.includes(s));
          F.push({
            rows: [vRow(), listRow(null, true), outRow("printed", printed.join(" "))], vars: [["returned", "false"]], line: 2,
            note: `${printed[printed.length - 1].split("").join(" ")} was the last arrangement, so <code>next_permutation</code> wraps <code>v</code> back to ${v.join(" ")} and returns <strong>false</strong>. The loop ends.` +
              (missed.length ? ` <strong>${missed.length} arrangement${missed.length > 1 ? "s were" : " was"} never printed</strong> (${missed.join(", ")}): everything before the start was skipped. Sort first!` : " Every arrangement was printed exactly once.")
          });
          break;
        }
        F.push({ rows: [vRow({ "0-2": "new" }), listRow(), outRow("printed", printed.join(" "))], vars: [["returned", "true"]], line: 2, note: `<code>next_permutation</code> turns <code>v</code> into ${v.join(" ")} and returns true, so the loop goes round again.` });
      }
      return F;
    }
  };

  FIG.chooser = {
    mount(fig) {
      const Q = {
        start: { q: "What do you mostly do with the data?", a: [
          ["Look up a value by a key (name → marks, number → count)", "keyed"],
          ["Ask “is this value here?”, or keep each value only once", "member"],
          ["Take items out in a fixed order", "order"],
          ["Keep a row of values and read them by position", "row"]
        ] },
        keyed: { q: "Do you need the keys in sorted order, or the nearest key?", a: [["Yes", "=map"], ["No, just fast lookups", "=unordered_map"]] },
        member: { q: "Do you need sorted order, the smallest or largest, or the nearest value?", a: [["Yes", "dups"], ["No, only “is it here?”", "=unordered_set"]] },
        dups: { q: "Can the same value appear more than once, and do you need the copies?", a: [["Yes, keep the copies", "=multiset"], ["No, each value once", "=set"]] },
        order: { q: "Which item should come out next?", a: [["The newest one", "=stack"], ["The oldest one", "=queue"], ["The biggest (or the smallest)", "=priority_queue"], ["Either end, my choice each time", "=deque"]] },
        row: { q: "How does the row change?", a: [["Its size is fixed and known when I write the code", "=array"], ["It grows or shrinks at the end", "=vector"], ["I insert and erase in the middle a lot, through iterators", "=list"]] }
      };
      const RES = {
        map: ["Sorted keys, each with a value.", ["<code>m[key]</code>, <code>find</code>, <code>erase</code>: O(log n)", "<code>lower_bound(k)</code> finds the nearest key"], "#map"],
        unordered_map: ["Key → value with the fastest average lookups, and no order.", ["<code>m[key]</code>, <code>find</code>, <code>erase</code>: O(1) on average"], "#hashing"],
        set: ["Each value once, always sorted.", ["<code>insert</code>, <code>count</code>, <code>erase</code>: O(log n)", "<code>lower_bound</code> and <code>upper_bound</code> find neighbours"], "#set"],
        multiset: ["Sorted values, copies kept.", ["<code>insert</code>, <code>erase(it)</code>: O(log n)", "<code>erase(x)</code> removes every copy"], "#multiset"],
        unordered_set: ["Each value once, fastest average membership checks, no order.", ["<code>insert</code>, <code>count</code>, <code>erase</code>: O(1) on average"], "#hashing"],
        stack: ["Last in, first out.", ["<code>push</code>, <code>top</code>, <code>pop</code>: O(1)"], "#stack-queue"],
        queue: ["First in, first out.", ["<code>push</code>, <code>front</code>, <code>pop</code>: O(1)"], "#stack-queue"],
        priority_queue: ["The best item is always on top.", ["<code>top</code>: O(1)", "<code>push</code>, <code>pop</code>: O(log n)"], "#heap"],
        deque: ["Cheap at both ends, and still indexable.", ["<code>push_front</code>, <code>push_back</code>, both pops: O(1)", "<code>d[i]</code>: O(1)"], "#deque"],
        array: ["Fixed size, no surprises.", ["<code>a[i]</code>: O(1)", "Copies with <code>=</code>"], "#array"],
        vector: ["The default choice.", ["<code>v[i]</code>: O(1)", "<code>push_back</code>: amortized O(1)"], "#vector"],
        list: ["Linked nodes: inserting at an iterator is O(1).", ["No <code>l[i]</code>; reaching a spot is O(n)", "Even here, a vector is often fast enough for interview-sized inputs"], "#list"]
      };
      const box = el("div", "chooser");
      box.setAttribute("aria-live", "polite");
      fig.appendChild(box);
      let path = [];
      function render(focus) {
        const node = path.length ? path[path.length - 1].to : "start";
        let html = "";
        if (path.length) html += `<ul class="chooser-trail" aria-label="Your answers">${path.map((p) => `<li>${esc(p.label)}</li>`).join("")}</ul>`;
        if (node.startsWith("=")) {
          const name = node.slice(1);
          const [why, costs, href] = RES[name];
          html += `<div class="chooser-result" tabindex="-1"><h4>${esc(name)}</h4><p>${why}</p><ul>${costs.map((c) => `<li>${c}</li>`).join("")}</ul><p><a href="${href}">Read the ${esc(name)} section</a></p></div>`;
        } else {
          html += `<p class="chooser-q" tabindex="-1">${esc(Q[node].q)}</p><div class="chooser-opts">${Q[node].a.map(([t], k) => `<button type="button" data-k="${k}">${esc(t)}</button>`).join("")}</div>`;
        }
        box.innerHTML = html;
        const ctrl = el("div", "viz-ctrl");
        if (path.length) {
          const back = button("Back", ICON.back);
          back.addEventListener("click", () => { path.pop(); render(true); });
          const again = button("Start over", ICON.restart);
          again.addEventListener("click", () => { path = []; render(true); });
          ctrl.append(back, again);
          box.appendChild(ctrl);
        }
        if (!node.startsWith("=")) {
          $$(".chooser-opts button", box).forEach((b) => b.addEventListener("click", () => {
            const [label, to] = Q[node].a[Number(b.dataset.k)];
            path.push({ label, to });
            render(true);
          }));
        }
        if (focus) {
          const target = $(".chooser-result, .chooser-q", box);
          if (target) target.focus({ preventScroll: true });
        }
      }
      render(false);
    }
  };

  let figCount = 0;
  $$("[data-viz]").forEach((fig) => {
    const def = FIG[fig.dataset.viz];
    if (!def) return;
    try {
      if (def.mount) def.mount(fig);
      else stepper(fig, def);
      figCount++;
    } catch (err) {
      console.error("STL figure failed:", fig.dataset.viz, err);
    }
  });
  document.documentElement.dataset.figures = String(figCount);

  /* ---------- Predict questions ---------- */
  $$(".predict").forEach((p) => {
    const answer = Number(p.dataset.answer);
    const opts = $$(".opt", p);
    const msg = $(".predict-msg", p);
    const det = $("details", p);
    let solved = false;
    opts.forEach((b, k) => b.addEventListener("click", () => {
      if (solved || b.getAttribute("aria-disabled") === "true") return;
      if (k === answer) {
        solved = true;
        b.classList.add("right");
        msg.textContent = "Right.";
        opts.forEach((o) => { if (o !== b) o.setAttribute("aria-disabled", "true"); });
        if (det) det.open = true;
      } else {
        b.classList.add("wrong");
        b.setAttribute("aria-disabled", "true");
        msg.textContent = "Not quite. Think it through once more and try another answer.";
      }
    }));
  });

  /* ---------- Reading progress ---------- */
  const KEY = "stl-essentials-read-v1";
  let read = new Set();
  let canSave = true;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (Array.isArray(raw)) read = new Set(raw.filter((x) => typeof x === "string"));
    localStorage.setItem(KEY + "-probe", "1");
    localStorage.removeItem(KEY + "-probe");
  } catch (e) {
    canSave = false;
  }
  const tracked = $$(".sec[data-track]");
  const counter = $(".read-count");
  const tocLinks = $$(".toc-panel a");
  function save() {
    if (!canSave) return;
    try { localStorage.setItem(KEY, JSON.stringify([...read])); } catch (e) { canSave = false; }
  }
  function paint() {
    tracked.forEach((sec) => {
      const btn = $(".done-btn", sec);
      if (!btn) return;
      const on = read.has(sec.id);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.innerHTML = ICON.check + `<span>${on ? "Read" : "Mark as read"}</span>`;
    });
    tocLinks.forEach((a) => {
      const id = a.getAttribute("href").slice(1);
      const tick = $(".toc-tick", a);
      if (tick) tick.textContent = read.has(id) ? "✓" : "";
      a.setAttribute("aria-label", a.textContent.replace("✓", "").trim() + (read.has(id) ? " (read)" : ""));
    });
    const n = tracked.filter((s) => read.has(s.id)).length;
    counter.textContent = `${n} of ${tracked.length} read`;
    counter.hidden = false;
    counter.title = canSave ? "" : "This browser isn’t saving progress, so ticks last until you close the page.";
  }
  tracked.forEach((sec) => {
    const btn = $(".done-btn", sec);
    if (!btn) return;
    btn.hidden = false;
    btn.addEventListener("click", () => {
      if (read.has(sec.id)) read.delete(sec.id); else read.add(sec.id);
      save();
      paint();
    });
  });
  paint();
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    try { const raw = JSON.parse(e.newValue || "[]"); read = new Set(Array.isArray(raw) ? raw : []); } catch (err) { read = new Set(); }
    paint();
  });

  /* ---------- Sticky bar: current section, progress, menu ---------- */
  const toc = $(".toc");
  const now = $(".toc-now");
  const bar = $(".progress");
  const sections = $$(".sec");
  let ticking = false;
  function onScroll() {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.setProperty("--p", max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : "0");
    const line = (($(".topbar") || {}).offsetHeight || 56) + 40;
    let cur = null;
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= line) cur = s; });
    const title = cur ? cur.dataset.title : "";
    if (now.textContent !== title) now.textContent = title;
    tocLinks.forEach((a) => a.setAttribute("aria-current", cur && a.getAttribute("href") === "#" + cur.id ? "true" : "false"));
  }
  // Keep the open menu inside the screen, even before the bar has stuck to the top.
  const panel = $(".toc-panel");
  function fitPanel() {
    if (!toc.open) return;
    const top = panel.getBoundingClientRect().top;
    panel.style.maxHeight = Math.max(200, Math.floor(window.innerHeight - top - 12)) + "px";
  }
  toc.addEventListener("toggle", () => {
    if (!toc.open) return;
    const barTop = $(".topbar").getBoundingClientRect().top;
    if (barTop > 0 && window.innerHeight - barTop < 440) window.scrollBy({ top: barTop, behavior: "instant" });
    fitPanel();
  });
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); fitPanel(); }); } }, { passive: true });
  window.addEventListener("resize", () => { onScroll(); fitPanel(); });
  onScroll();

  document.addEventListener("click", (e) => { if (toc.open && !toc.contains(e.target)) toc.open = false; });
  toc.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toc.open) {
      toc.open = false;
      $("summary", toc).focus();
    }
  });
  toc.addEventListener("focusout", (e) => { if (e.relatedTarget && !toc.contains(e.relatedTarget)) toc.open = false; });
  tocLinks.forEach((a) => a.addEventListener("click", () => {
    toc.open = false;
    const target = document.getElementById(a.getAttribute("href").slice(1));
    if (!target) return;
    requestAnimationFrame(() => {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  }));
})();
