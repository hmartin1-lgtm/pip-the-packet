// Packet Quest: Network+ brain dump game. In-memory state only.
const $ = (s, el = document) => el.querySelector(s);
const app = $("#app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const show = a => String(a).split("|")[0];

// ---------- answer checking ----------
function norm(s) {
  return String(s).toLowerCase()
    .replace(/wi-?fi/g, "wifi")
    .replace(/(\d)\s*(mbps|gbps|ghz|watts?|w|meters?|m|km|nm)\b/g, "$1")
    .replace(/\b(mbps|gbps|ghz|watts?|meters?|nm)\b/g, "")
    .replace(/^(the|a|an)\s+/, "")
    .replace(/[^a-z0-9.+]/g, "");
}
function matches(input, answer) {
  const n = norm(input);
  if (!n) return false;
  return String(answer).split("|").some(alt => norm(alt) === n);
}
function cellCorrect(input, cell) {
  if (typeof cell === "object" && cell.kw) {
    const n = norm(input);
    return n.length > 1 && cell.kw.some(k => n.includes(norm(k)));
  }
  return matches(input, cell);
}

// ---------- player state ----------
const state = { xp: 0, streak: 0, best: 0, sound: true, stars: {}, sprintBest: {} };
// ---------- saving (server, keyed by browser) ----------
const API = (() => {
  const raw = window.__API_BASE__ || "";
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  if (raw.startsWith("__PORT_")) return local ? "http://localhost:8000" : null;
  return raw;
})();
const SAVE_KEYS = ["xp", "best", "stars", "sprintBest", "sound"];
function snapshot() { const o = {}; SAVE_KEYS.forEach(k => o[k] = state[k]); o.v = 1; return o; }
function mergeIn(d) {
  if (!d || typeof d !== "object") return;
  if (Number.isFinite(d.xp)) state.xp = Math.max(state.xp, d.xp);
  if (Number.isFinite(d.best)) state.best = Math.max(state.best, d.best);
  ["stars", "sprintBest"].forEach(k => {
    if (d[k] && typeof d[k] === "object") for (const [id, v] of Object.entries(d[k])) if (Number.isFinite(v)) state[k][id] = Math.max(state[k][id] || 0, v);
  });
  if (typeof d.sound === "boolean") { state.sound = d.sound; $("#soundBtn").setAttribute("aria-pressed", state.sound); }
}
let saveT, loaded = false;
function setStatus(t, cls) { const el = $("#saveStatus"); el.textContent = t; el.className = "save-status " + (cls || ""); }
function scheduleSave() {
  if (!loaded) return;
  clearTimeout(saveT);
  saveT = setTimeout(async () => {
    if (!API) { setStatus("Not saving", "bad"); return; }
    setStatus("Saving");
    try {
      const r = await fetch(`${API}/api/progress`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(snapshot()) });
      if (!r.ok) throw new Error(r.status);
      setStatus("Saved", "ok");
    } catch (e) { setStatus("Not saved", "bad"); }
  }, 600);
}
async function loadProgress() {
  if (!API) { setStatus("Not saving", "bad"); loaded = true; return; }
  try {
    const r = await fetch(`${API}/api/progress`);
    if (!r.ok) throw new Error(r.status);
    mergeIn(await r.json());
    setStatus("Saved", "ok");
  } catch (e) { setStatus("Not saved", "bad"); }
  loaded = true;
}
function makeCode() { return "PQ1." + btoa(unescape(encodeURIComponent(JSON.stringify(snapshot())))); }
function readCode(code) {
  const c = String(code).trim();
  if (!c.startsWith("PQ1.")) throw new Error("bad");
  return JSON.parse(decodeURIComponent(escape(atob(c.slice(4)))));
}

const LEVELS = ["Intern", "Help Desk", "Junior Tech", "Network Tech", "Senior Tech", "Network Engineer", "Architect", "Network Wizard"];
function addXP(n) {
  const before = Math.floor(state.xp / 100);
  state.xp += n;
  const after = Math.floor(state.xp / 100);
  if (after > before) toast(`Level up: ${LEVELS[Math.min(after, LEVELS.length - 1)]}`);
  renderHUD();
}
function renderHUD() {
  const lv = Math.floor(state.xp / 100);
  $("#lvl").textContent = lv + 1;
  $("#lvlTitle").textContent = LEVELS[Math.min(lv, LEVELS.length - 1)];
  $("#xpfill").style.width = (state.xp % 100) + "%";
  $("#streak").textContent = state.streak;
  scheduleSave();
}
function hit(ok) {
  if (ok) {
    state.streak++; state.best = Math.max(state.best, state.streak);
    addXP(10 + (state.streak % 5 === 0 ? 15 : 0));
    if (state.streak % 5 === 0) toast(`${state.streak} in a row. +15 bonus XP`);
  } else { state.streak = 0; renderHUD(); }
  beep(ok);
}
let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 1800); }

// ---------- sound ----------
let actx;
function beep(ok) {
  if (!state.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = ok ? [660, 880] : [220, 180];
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = ok ? "triangle" : "sawtooth"; o.frequency.value = f;
      const t = actx.currentTime + i * 0.08;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(ok ? 0.12 : 0.05, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.18);
    });
  } catch (e) { /* audio unavailable */ }
}
$("#soundBtn").addEventListener("click", e => { state.sound = !state.sound; e.currentTarget.setAttribute("aria-pressed", state.sound); scheduleSave(); });
document.addEventListener("click", e => { const g = e.target.closest("[data-go]"); if (g) go(g.dataset.go, g.dataset.arg); });

// ---------- routing ----------
let cleanup = null;
let keyHandler = null;
function go(view, arg) {
  if (cleanup) { cleanup(); cleanup = null; }
  keyHandler = null;
  ({ home, map, chapter, sprint, lightning }[view] || home)(arg);
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
}
document.addEventListener("keydown", e => { if (keyHandler) keyHandler(e); });

const STAR = '<svg viewBox="0 0 24 24" class="CLS"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
const stars = (n, cls = "") => [0, 1, 2].map(i => STAR.replace("CLS", i < n ? "on " + cls : cls)).join("");
const PIP = '<svg viewBox="0 0 64 56" aria-hidden="true" class="CLS"><use href="#pip"/></svg>';

// ---------- home ----------
function home() {
  const mainDone = CHAPTERS.filter(c => c.region === "main" && state.stars[c.id]).length;
  app.innerHTML = `
  <section class="hero">
    <div>
      <span class="kicker">CompTIA Network+ N10-009 · Brain Dump Trainer</span>
      <h1>Help Pip the packet <em>cross the network.</em></h1>
      <p>Every fact from your brain dump sheet, turned into a story you play through. Short rounds, instant feedback, and a timed 5-minute sprint that grades your exam-day brain dump.</p>
    </div>
    ${PIP.replace("CLS", "hero-pip")}
  </section>
  <div class="modes">
    <button class="mode" data-go="map">
      <span class="mode-ico"><svg viewBox="0 0 24 24"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/></svg></span>
      <h2>Story Mode</h2>
      <p>Ten chapters along the Brain Dump Trail plus 12 side quests. Each one is a short story, one memory hook, and a quick 8-question round.</p>
      <span class="tag">${mainDone}/10 trail chapters cleared</span>
    </button>
    <button class="mode" data-go="sprint">
      <span class="mode-ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg></span>
      <h2>Brain Dump Sprint</h2>
      <p>The real thing. Fill the whole sheet from memory in 5 minutes, then see every box you missed. Or drill one table at a time.</p>
      <span class="tag">Final boss</span>
    </button>
    <button class="mode" data-go="lightning">
      <span class="mode-ico"><svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg></span>
      <h2>Lightning Round</h2>
      <p>60 seconds, random questions from everything. Build a combo. Great for a 2-minute start when you can't focus.</p>
      <span class="tag">Best streak: ${state.best}</span>
    </button>
  </div>
  <p class="tip"><b>Not feeling it today?</b> One Lightning Round counts as your 2-minute start. Keyboard works too: press 1-4 to answer, Enter to continue. Your stars and scores save automatically.</p>
  <details class="backup">
    <summary>Backup save code</summary>
    <p class="muted">Progress saves to this browser automatically. To move it to another device or keep an extra backup, copy this code somewhere safe, then paste it on the other device.</p>
    <div class="row"><button class="btn sm" id="mkCode">Show my save code</button></div>
    <textarea id="codeOut" readonly rows="3" aria-label="Your save code" hidden></textarea>
    <form class="type-row" id="loadForm" style="margin-top:12px"><input id="codeIn" placeholder="Paste a save code" aria-label="Paste a save code" autocomplete="off" spellcheck="false" /><button class="btn sm primary">Load</button></form>
    <p class="muted" id="codeMsg" role="status" aria-live="polite"></p>
  </details>`;
  $("#mkCode").addEventListener("click", async () => {
    const out = $("#codeOut"); out.hidden = false; out.value = makeCode(); out.focus(); out.select();
    let copied = false;
    try { await navigator.clipboard.writeText(out.value); copied = true; } catch (e) {}
    $("#codeMsg").textContent = copied ? "Copied to your clipboard." : "Code selected. Press Ctrl+C (or Cmd+C) to copy it.";
  });
  $("#loadForm").addEventListener("submit", e => {
    e.preventDefault();
    try { mergeIn(readCode($("#codeIn").value)); renderHUD(); scheduleSave(); toast("Save code loaded"); home(); }
    catch (err) { $("#codeMsg").textContent = "That code didn't work. Make sure you copied the whole thing, starting with PQ1."; }
  });
}

// ---------- map ----------
function map() {
  const main = CHAPTERS.filter(c => c.region === "main");
  const side = CHAPTERS.filter(c => c.region === "side");
  app.innerHTML = `
  <div class="section-h"><h2>The Brain Dump Trail</h2><span class="muted">Page 1 of your sheet, in memorizing order</span></div>
  <div class="trail">
    ${main.map((c, i) => `
      <button class="station ${state.stars[c.id] ? "done" : ""}" data-go="chapter" data-arg="${c.id}">
        <span class="num">${i + 1}</span>
        <span><h3>${esc(c.title)}</h3><span class="sub">${esc(SPRINT[c.sprint].title)} · pairs with ${esc(c.day)}</span></span>
        <span class="stars" aria-label="${state.stars[c.id] || 0} of 3 stars">${stars(state.stars[c.id] || 0)}</span>
      </button>`).join("")}
    <button class="station boss" data-go="sprint" data-arg="all">
      <span class="num">!</span>
      <span><h3>Final Boss: The 5-Minute Brain Dump</h3><span class="sub">Fill all ten tables from memory before the timer runs out</span></span>
      <span class="combo">${state.sprintBest.all != null ? state.sprintBest.all + "%" : ""}</span>
    </button>
  </div>
  <div class="section-h"><h2>Side Quests</h2><span class="muted">The "Also Memorize" pages</span></div>
  <div class="side-grid">
    ${side.map(c => `
      <button class="side" data-go="chapter" data-arg="${c.id}">
        <h3>${esc(c.title)}</h3><span class="sub">${esc(c.place)}</span>
        <span class="meta"><span>${esc(c.day)}</span><span class="stars">${stars(state.stars[c.id] || 0)}</span></span>
      </button>`).join("")}
  </div>`;
}

// ---------- chapter: story intro ----------
function chapter(id) {
  const c = CHAPTERS.find(x => x.id === id);
  app.innerHTML = `
  <article class="story">
    <button class="btn ghost sm back" data-go="map">Back to map</button>
    <span class="kicker">${esc(c.region === "main" ? "Brain Dump Trail" : "Side Quest")} · ${esc(c.place)}</span>
    <h1>${esc(c.title)}</h1>
    <div>${c.story.map(p => `<div class="scene">${PIP.replace("CLS", "avatar")}<p>${esc(p)}</p></div>`).join("")}</div>
    <div class="hook"><span class="kicker">Memory hook</span><p>${esc(c.hook)}</p></div>
    <div class="row">
      <button class="btn primary" id="startRound">Start the round (8 questions)</button>
      ${c.sprint ? `<button class="btn" data-go="sprint" data-arg="${c.sprint}">Skip to chapter boss: fill the table</button>` : ""}
    </div>
  </article>`;
  $("#startRound").addEventListener("click", () => playRound(c));
  keyHandler = e => { if (e.key === "Enter" && document.activeElement === app) playRound(c); };
}

// ---------- question generation ----------
function poolFor(c, pool) {
  const vals = c.facts.filter(f => f.pool === pool).map(f => show(f.a));
  if (c.extraPools && c.extraPools[pool]) vals.push(...c.extraPools[pool]);
  return [...new Set(vals)];
}
function makeQ(c, f, forceMcq) {
  const pool = poolFor(c, f.pool).filter(v => !matches(v, f.a));
  const canType = f.type && !forceMcq && show(f.a).length <= 22;
  if (canType && Math.random() < 0.4) return { kind: "type", fact: f, c };
  const opts = shuffle([show(f.a), ...shuffle(pool).slice(0, 3)]);
  if (opts.length < 2) return { kind: "type", fact: f, c };
  return { kind: "mcq", fact: f, opts, c };
}
function buildRound(c, n = 8) {
  const qs = [];
  const facts = shuffle(c.facts);
  const orderQ = c.orders ? { kind: "order", order: c.orders[Math.floor(Math.random() * c.orders.length)], c } : null;
  const need = orderQ ? n - 1 : n;
  for (let i = 0; i < need && i < facts.length; i++) qs.push(makeQ(c, facts[i]));
  if (orderQ) qs.splice(Math.min(3, qs.length), 0, orderQ);
  return qs;
}

// ---------- round player (story) ----------
function playRound(c) {
  const queue = buildRound(c);
  const total = queue.length;
  const results = []; // first-try results
  const missed = [];
  let idx = 0; let retried = 0;

  function next() {
    if (idx >= queue.length) return finish();
    const q = queue[idx];
    renderQuestion(q, {
      header: `<div class="dots">${queue.slice(0, total).map((_, i) => `<i class="${i < results.length ? (results[i] ? "ok" : "bad") : i === idx ? "cur" : ""}"></i>`).join("")}${retried ? `<span class="muted" style="font-size:.8rem;margin-left:6px">+${retried} retry</span>` : ""}</div>`,
      kicker: idx >= total ? "Pip came back around. Try again" : `${c.title} · Question ${idx + 1} of ${total}`,
      onAnswer(ok) {
        if (idx < total) results.push(ok);
        if (!ok) {
          if (idx < total) { missed.push(q); queue.push(q.kind === "mcq" ? { ...q, opts: shuffle(q.opts) } : q); retried++; }
        }
      },
      onNext() { idx++; next(); },
      exit: "map"
    });
  }
  function finish() {
    const right = results.filter(Boolean).length;
    const pct = right / total;
    const s = pct >= 0.95 ? 3 : pct >= 0.7 ? 2 : pct > 0 ? 1 : 0;
    state.stars[c.id] = Math.max(state.stars[c.id] || 0, s);
    if (s === 3) addXP(25); else scheduleSave();
    app.innerHTML = `
    <section class="result">
      <span class="kicker">${esc(c.title)} complete</span>
      <div class="big-stars">${stars(s)}</div>
      <h1>${s === 3 ? "Perfect run." : s === 2 ? "Nice work." : "You showed up. That counts."}</h1>
      <p class="score">${right} / ${total} on the first try</p>
      <p class="muted">${esc(c.outro)}</p>
      ${missed.length ? `<div class="missed"><h3>Write these on a sticky note</h3><ul>${missed.map(q => `<li>${q.kind === "order" ? esc(q.order.prompt) + " <b>" + esc(q.order.items.join(" > ")) + "</b>" : esc(q.fact.ask) + " <b>" + esc(show(q.fact.a)) + "</b>"}</li>`).join("")}</ul></div>` : ""}
      <div class="row">
        <button class="btn primary" id="again">Play again</button>
        ${c.sprint ? `<button class="btn amber" data-go="sprint" data-arg="${c.sprint}">Chapter boss: fill the table</button>` : ""}
        <button class="btn" data-go="map">Back to map</button>
      </div>
    </section>`;
    $("#again").addEventListener("click", () => playRound(c));
    keyHandler = e => { if (e.key === "Enter" && document.activeElement === app) playRound(c); };
  }
  next();
}

// ---------- question renderer (shared by story + lightning) ----------
function renderQuestion(q, o) {
  let answered = false;
  const prompt = q.kind === "order" ? q.order.prompt : q.fact.ask;
  app.innerHTML = `
  <section class="q-wrap">
    <div class="q-top">${o.header || ""}<button class="btn ghost sm" data-go="${o.exit}">Quit</button></div>
    ${o.top || ""}
    <div class="q-card" id="card">
      <span class="kicker">${esc(o.kicker)}</span>
      <h2 class="q-prompt">${esc(prompt)}</h2>
      <div id="body"></div>
      <div id="fb"></div>
      <div class="q-actions" id="actions"></div>
    </div>
  </section>`;
  const body = $("#body"), fb = $("#fb"), actions = $("#actions"), card = $("#card");

  function done(ok, correctText) {
    if (answered) return; answered = true;
    hit(ok);
    o.onAnswer(ok);
    card.classList.add(ok ? "pop" : "shake");
    if (o.fast) { setTimeout(() => o.onNext(), ok ? 350 : 1100); if (!ok) fb.innerHTML = `<div class="feedback bad"><p>Answer: <span class="ans">${esc(correctText)}</span></p></div>`; return; }
    const hook = q.c && q.c.hook;
    fb.innerHTML = ok
      ? `<div class="feedback good"><h3>${["Nailed it.", "Correct.", "Yes.", "That's the one.", "Pip approves."][Math.floor(Math.random() * 5)]}</h3></div>`
      : `<div class="feedback bad"><h3>Not quite. You'll see this one again.</h3><p>Answer: <span class="ans">${esc(correctText)}</span></p>${hook ? `<p class="hookline">Hook: ${esc(hook)}</p>` : ""}</div>`;
    actions.innerHTML = `<span></span><button class="btn primary" id="nextBtn">Next</button>`;
    $("#nextBtn").addEventListener("click", o.onNext);
    $("#nextBtn").focus();
  }

  if (q.kind === "mcq") {
    body.innerHTML = `<div class="opts">${q.opts.map((t, i) => `<button class="opt" data-i="${i}"><span class="k">${i + 1}</span><span>${esc(t)}</span></button>`).join("")}</div>`;
    const pick = i => {
      if (answered) return;
      const ok = matches(q.opts[i], q.fact.a);
      body.querySelectorAll(".opt").forEach((b, j) => { b.disabled = true; if (matches(q.opts[j], q.fact.a)) b.classList.add("right"); else if (j === i) b.classList.add("wrong"); });
      done(ok, show(q.fact.a));
    };
    body.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => pick(+b.dataset.i)));
    keyHandler = e => {
      if (!answered && /^[1-4]$/.test(e.key) && +e.key <= q.opts.length) pick(+e.key - 1);
      else if (answered && e.key === "Enter" && !o.fast && document.activeElement.id !== "nextBtn") o.onNext();
    };
  } else if (q.kind === "type") {
    body.innerHTML = `<form class="type-row" id="tf"><input id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer" aria-label="Your answer" /><button class="btn primary">Check</button></form>`;
    const ti = $("#ti"); ti.focus();
    $("#tf").addEventListener("submit", e => {
      e.preventDefault();
      if (answered) return;
      if (!ti.value.trim()) { ti.focus(); return; }
      ti.disabled = true;
      done(matches(ti.value, q.fact.a), show(q.fact.a));
    });
    keyHandler = e => { if (answered && e.key === "Enter" && !o.fast && document.activeElement.id !== "nextBtn") o.onNext(); };
  } else if (q.kind === "order") {
    const items = q.order.items;
    let pool = shuffle(items.map((t, i) => ({ t, i })));
    while (items.length > 2 && pool.every((p, k) => p.i === k)) pool = shuffle(pool);
    const picked = [];
    const draw = () => {
      body.innerHTML = `
        <div class="slots">${items.map((_, k) => `<div class="slot ${picked[k] ? "filled" : ""}" data-k="${k}">${picked[k] ? esc(picked[k].t) : ""}</div>`).join("")}</div>
        <div class="chips">${pool.filter(p => !picked.includes(p)).map(p => `<button class="chip" data-i="${p.i}">${esc(p.t)}</button>`).join("") || '<span class="muted">All placed.</span>'}</div>`;
      body.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => { picked.push(pool.find(p => p.i === +b.dataset.i)); draw(); }));
      actions.innerHTML = `<button class="btn sm" id="undo" ${picked.length ? "" : "disabled"}>Undo</button><button class="btn primary" id="sub" ${picked.length === items.length ? "" : "disabled"}>Check order</button>`;
      $("#undo").addEventListener("click", () => { picked.pop(); draw(); });
      $("#sub").addEventListener("click", submit);
    };
    const submit = () => {
      const ok = picked.every((p, k) => items[k] === p.t);
      body.querySelectorAll(".slot").forEach((s, k) => {
        const good = items[k] === picked[k].t;
        s.classList.add(good ? "ok" : "bad");
        if (!good) s.innerHTML = `${esc(picked[k].t)}<span class="fix">should be: ${esc(items[k])}</span>`;
      });
      body.querySelector(".chips").remove();
      actions.innerHTML = "";
      done(ok, items.join(" > "));
    };
    draw();
    keyHandler = e => { if (answered && e.key === "Enter" && document.activeElement.id !== "nextBtn") o.onNext(); };
  }
}

// ---------- lightning round ----------
function lightning() {
  const allQ = () => {
    const c = CHAPTERS[Math.floor(Math.random() * CHAPTERS.length)];
    const f = c.facts[Math.floor(Math.random() * c.facts.length)];
    const q = makeQ(c, f, true);
    return q.kind === "mcq" ? q : allQ();
  };
  app.innerHTML = `
  <section class="result">
    <span class="kicker">Lightning Round</span>
    <h1>60 seconds. Go fast.</h1>
    <p class="muted">Random questions from every chapter and side quest. Press 1-4 to answer. Wrong answers flash the right one, then you keep going.</p>
    <div class="row"><button class="btn primary" id="go">Start</button><button class="btn" data-go="home">Back</button></div>
  </section>`;
  const start = () => {
    const end = Date.now() + 60000;
    let right = 0, asked = 0, combo = 0, bestCombo = 0;
    const missed = [];
    let timer = setInterval(tick, 200);
    cleanup = () => clearInterval(timer);
    function tick() {
      const left = Math.max(0, end - Date.now());
      const bar = $("#ltbar"); if (bar) bar.style.width = (left / 600) + "%";
      const tt = $("#lttime"); if (tt) tt.textContent = Math.ceil(left / 1000) + "s";
      if (left <= 0) { clearInterval(timer); cleanup = null; finish(); }
    }
    function next() {
      if (Date.now() >= end) return;
      const q = allQ();
      renderQuestion(q, {
        header: `<span class="combo">Score ${right} · Combo x${combo} · <span id="lttime">${Math.ceil((end - Date.now()) / 1000)}s</span></span>`,
        top: `<div class="lt-timer"><div id="ltbar" style="width:${(end - Date.now()) / 600}%"></div></div>`,
        kicker: q.c.title,
        fast: true, exit: "home",
        onAnswer(ok) { asked++; if (ok) { right++; combo++; bestCombo = Math.max(bestCombo, combo); } else { combo = 0; missed.push(q); } },
        onNext: next
      });
    }
    function finish() {
      keyHandler = null;
      app.innerHTML = `
      <section class="result">
        <span class="kicker">Time</span>
        <h1>${right} correct</h1>
        <p class="score">${asked ? Math.round(right / asked * 100) : 0}% accuracy · best combo x${bestCombo}</p>
        ${missed.length ? `<div class="missed"><h3>Missed this round</h3><ul>${missed.slice(0, 10).map(q => `<li>${esc(q.fact.ask)} <b>${esc(show(q.fact.a))}</b></li>`).join("")}</ul></div>` : ""}
        <div class="row"><button class="btn primary" id="again">Go again</button><button class="btn" data-go="home">Home</button></div>
      </section>`;
      $("#again").addEventListener("click", () => go("lightning"));
    }
    next();
  };
  $("#go").addEventListener("click", start);
  keyHandler = e => { if (e.key === "Enter" && document.activeElement === app) start(); };
}

// ---------- brain dump sprint ----------
function sprint(arg) {
  if (!arg) {
    app.innerHTML = `
    <section>
      <span class="kicker">Brain Dump Sprint</span>
      <h1 style="font-size:var(--text-2xl);font-weight:800;margin:8px 0 10px">Write it from memory.</h1>
      <p class="muted" style="max-width:60ch">On exam day you'll write this sheet on your scratch paper in the first 5 minutes. Practice the full thing against the clock, or pick one table to drill. Tab moves to the next box.</p>
      <div class="row" style="margin:20px 0 8px"><button class="btn amber" data-go="sprint" data-arg="all">Full brain dump · 5:00</button></div>
      <p class="muted" style="margin-top:22px;font-size:var(--text-sm)">Or drill one table:</p>
      <div class="sprint-picker">${SPRINT_ORDER.map(k => `<button class="btn sm" data-go="sprint" data-arg="${k}">${esc(SPRINT[k].title)}${state.sprintBest[k] != null ? ` · ${state.sprintBest[k]}%` : ""}</button>`).join("")}</div>
    </section>`;
    return;
  }
  const keys = arg === "all" ? SPRINT_ORDER : [arg];
  const full = arg === "all";
  const limit = full ? 300 : 0;
  const t0 = Date.now();
  let checked = false;

  app.innerHTML = `
  <div class="sprint-top">
    <div class="row"><span class="timer" id="timer">${full ? "5:00" : "0:00"}</span><span class="muted" id="tlabel">${full ? "Time left" : "Time used"}</span></div>
    <div class="row"><button class="btn sm ghost" data-go="sprint">Back</button><button class="btn primary sm" id="check">Check my answers</button></div>
  </div>
  <div class="${full ? "sheet" : ""}">
    ${keys.map(k => {
      const s = SPRINT[k];
      const cols = s.cols.length;
      const tmpl = `grid-template-columns:${s.cols.map((_, i) => i === 0 ? "minmax(70px,0.8fr)" : "minmax(0,1fr)").join(" ")}`;
      return `<div class="block" data-k="${k}"><h3>${esc(s.title)}<span class="bscore"></span></h3>
        <div class="grid" style="${tmpl}">
          ${s.cols.map(h => `<div class="hd">${esc(h)}</div>`).join("")}
          ${s.rows.map((r, ri) => r.map((cell, ci) => typeof cell === "object" && "given" in cell
            ? `<div class="cell given">${esc(cell.given)}</div>`
            : `<div class="cell" data-r="${ri}" data-c="${ci}"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(s.title)} ${esc(r[0].given || "")} ${esc(s.cols[ci])}" /></div>`).join("")).join("")}
        </div></div>`;
    }).join("")}
  </div>
  <div class="row" style="justify-content:center;margin-top:10px"><button class="btn primary" id="check2">Check my answers</button></div>
  <div id="sres"></div>`;
  const first = app.querySelector(".cell input"); if (first) first.focus();

  const timerEl = $("#timer");
  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const iv = setInterval(() => {
    if (checked) return;
    const used = Math.floor((Date.now() - t0) / 1000);
    if (full) {
      const left = limit - used;
      if (left >= 0) { timerEl.textContent = fmt(left); timerEl.classList.toggle("low", left <= 30); }
      else { timerEl.textContent = "+" + fmt(-left); timerEl.className = "timer over"; $("#tlabel").textContent = "Over time, keep going"; }
      if (left === 0) toast("Time. Finish up or check now");
    } else timerEl.textContent = fmt(used);
  }, 250);
  cleanup = () => clearInterval(iv);

  function check() {
    const used = Math.floor((Date.now() - t0) / 1000);
    checked = true;
    let tot = 0, ok = 0;
    const missed = [];
    keys.forEach(k => {
      const s = SPRINT[k]; const blk = app.querySelector(`.block[data-k="${k}"]`);
      let bt = 0, bo = 0;
      blk.querySelectorAll(".cell[data-r]").forEach(el => {
        const r = +el.dataset.r, c = +el.dataset.c; const cell = s.rows[r][c];
        const inp = el.querySelector("input");
        const good = cellCorrect(inp.value, cell);
        bt++; if (good) bo++;
        el.classList.remove("ok", "bad"); el.classList.add(good ? "ok" : "bad");
        const old = el.querySelector(".fix"); if (old) old.remove();
        if (!good) { el.insertAdjacentHTML("beforeend", `<span class="fix">${esc(typeof cell === "object" ? cell.show : show(cell))}</span>`); missed.push(k); }
      });
      blk.querySelector(".bscore").textContent = `${bo}/${bt}`;
      tot += bt; ok += bo;
      if (!full) state.sprintBest[k] = Math.max(state.sprintBest[k] || 0, Math.round(bo / bt * 100));
    });
    const pct = Math.round(ok / tot * 100);
    if (full) state.sprintBest.all = Math.max(state.sprintBest.all || 0, pct);
    addXP(ok * 2); scheduleSave();
    beep(pct >= 70);
    const weak = [...new Set(missed)];
    const weakCh = weak.map(k => CHAPTERS.find(c => c.sprint === k)).filter(Boolean);
    $("#sres").innerHTML = `
      <section class="result" style="margin-top:28px">
        <span class="kicker">Results</span>
        <h1>${pct}%</h1>
        <p class="score">${ok}/${tot} boxes · ${tot - ok} missed · time used ${fmt(used)}</p>
        <p class="muted">${pct === 100 ? "A perfect brain dump. You're ready for this part of the exam." : pct >= 80 ? "So close. The red boxes show the right answer. Read them once out loud." : "Every red box is one thing to learn, not a failure. Replay the chapters below, then come back."}</p>
        ${weakCh.length && full ? `<div class="missed"><h3>Replay these chapters</h3><div class="row">${weakCh.map(c => `<button class="btn sm" data-go="chapter" data-arg="${c.id}">${esc(c.title)}</button>`).join("")}</div></div>` : ""}
        <div class="row">
          ${tot - ok ? `<button class="btn primary" id="retryMissed">Retry only the missed boxes</button>` : ""}
          <button class="btn" data-go="sprint" data-arg="${arg}">Start fresh</button>
          ${!full ? `<button class="btn amber" data-go="sprint" data-arg="all">Try the full brain dump</button>` : ""}
          <button class="btn ghost" data-go="map">Map</button>
        </div>
      </section>`;
    const rm = $("#retryMissed");
    if (rm) rm.addEventListener("click", () => {
      app.querySelectorAll(".cell.bad").forEach(el => { el.classList.remove("bad"); el.querySelector("input").value = ""; const f = el.querySelector(".fix"); if (f) f.remove(); });
      app.querySelectorAll(".cell.ok input").forEach(i => i.disabled = true);
      $("#sres").innerHTML = ""; checked = false;
      const f = app.querySelector(".cell:not(.ok) input"); if (f) { f.focus(); f.scrollIntoView({ block: "center" }); }
    });
    $("#sres").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("#check").addEventListener("click", check);
  $("#check2").addEventListener("click", check);
}

renderHUD();
go("home");
loadProgress().then(() => { renderHUD(); if (app.querySelector(".hero")) home(); });
