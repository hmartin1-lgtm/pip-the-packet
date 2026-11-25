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
const state = { xp: 0, streak: 0, best: 0, sound: true, stars: {}, sprintBest: {}, plays: {}, mastery: {}, daily: {} };
// fact id: short stable hash of the question text
function fid(f) { if (f._id) return f._id; let h = 5381; for (const ch of f.ask + "|" + f.a) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0; return (f._id = h.toString(36)); }
// ---------- saving (server, keyed by browser) ----------
const API = (() => {
  const raw = window.__API_BASE__ || "";
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  if (raw.startsWith("__PORT_")) return local ? "http://localhost:8000" : null;
  return raw;
})();
const SAVE_KEYS = ["xp", "best", "stars", "sprintBest", "sound", "plays", "mastery", "daily"];
function snapshot() { const o = {}; SAVE_KEYS.forEach(k => o[k] = state[k]); o.v = 1; return o; }
function mergeIn(d) {
  if (!d || typeof d !== "object") return;
  if (Number.isFinite(d.xp)) state.xp = Math.max(state.xp, d.xp);
  if (Number.isFinite(d.best)) state.best = Math.max(state.best, d.best);
  if (d.mastery && typeof d.mastery === "object") for (const [id, v] of Object.entries(d.mastery)) {
    if (Array.isArray(v) && v.length === 2 && v.every(Number.isFinite) && (!state.mastery[id] || v[0] > state.mastery[id][0])) state.mastery[id] = [v[0], v[1]];
  }
  ["stars", "sprintBest", "plays", "daily"].forEach(k => {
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
// Each level costs 100 XP more than the last: 150, 250, 350, 450...
const levelCost = lv => 150 + 100 * (lv - 1);
function levelInfo(xp = state.xp) {
  let lv = 1, rest = xp;
  while (rest >= levelCost(lv)) { rest -= levelCost(lv); lv++; }
  return { lv, into: rest, need: levelCost(lv) };
}
const levelName = lv => LEVELS[Math.min(lv - 1, LEVELS.length - 1)];
function addXP(n) {
  const before = levelInfo().lv;
  state.xp += Math.round(n);
  const after = levelInfo().lv;
  if (after > before) toast(`Level ${after}: ${levelName(after)}. Replays just got harder`);
  renderHUD();
}
function renderHUD() {
  const { lv, into, need } = levelInfo();
  $("#lvl").textContent = lv;
  $("#lvlTitle").textContent = levelName(lv);
  $("#xpfill").style.width = (into / need * 100) + "%";
  $(".xpbar").title = `${into} / ${need} XP to level ${lv + 1}`;
  $("#streak").textContent = state.streak;
  scheduleSave();
}
function hit(ok, mult = 1) {
  if (ok) {
    state.streak++; state.best = Math.max(state.best, state.streak);
    addXP(10 * mult + (state.streak % 5 === 0 ? 15 : 0));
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
  clearInterval(window.__qTimer);
  keyHandler = null;
  ({ home, map, chapter, sprint, lightning, daily, dcase, dday, dact, cm, cmod, clesson, ccards, cnotes, cquiz }[view] || home)(arg);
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
  <button class="mode dc-mode cm-mode" data-go="cm">
    <span class="mode-ico"><svg viewBox="0 0 24 24"><path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h6M8 12h6M18 20h2V7"/></svg></span>
    <span><h2>CertMaster Modules</h2>
    <p>Your CompTIA CertMaster course, lesson by lesson. Notes, flip cards and a quiz that covers every term and explanation. ${typeof cmHomeLine === "function" ? cmHomeLine() : ""}</p></span>
    <span class="tag">${typeof CM === "object" ? Object.keys(CM).filter(n => cmModDone(+n)).length : 0}/14 modules complete</span>
  </button>
  <button class="mode dc-mode" data-go="dday" data-arg="${nextDay()}">
    <span class="mode-ico"><svg viewBox="0 0 24 24"><path d="M4 5h6l2 2h8v12H4z"/><path d="M8 13h8M8 16h5"/></svg></span>
    <span><h2>Daily Modules</h2>
    <p>Each study day is a module with a case file, sorting games and a 3-round quiz. Every day is open. Up next: <b>Day ${nextDay()}, ${esc(dayTitle(nextDay()))}</b>.</p></span>
    <span class="tag">${daysClosed()}/${DAY_LIST.length} days complete</span>
  </button>
  <div class="modes">
    <button class="mode" data-go="map">
      <span class="mode-ico"><svg viewBox="0 0 24 24"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/></svg></span>
      <h2>Story Mode</h2>
      <p>Ten chapters along the Brain Dump Trail, 12 side quests, and the Acronym Archive. Each round is 10 questions or fewer, pulled fresh from a big question pool every time.</p>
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
      <p>60 seconds of rapid questions from up to 3 topics you pick, or everything. Build a combo. Great for a 2-minute start when you can't focus.</p>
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
  const abbr = CHAPTERS.filter(c => c.region === "abbr");
  app.innerHTML = `
  <button class="btn ghost sm" data-go="daily" style="margin-top:18px">Daily Modules: ${daysClosed()}/${DAY_LIST.length} complete</button>
  <div class="section-h"><h2>The Brain Dump Trail</h2><span class="muted">Page 1 of your sheet, in memorizing order</span></div>
  <div class="trail">
    ${main.map((c, i) => `
      <button class="station ${state.stars[c.id] ? "done" : ""}" data-go="chapter" data-arg="${c.id}">
        <span class="num">${i + 1}</span>
        <span><h3>${esc(c.title)}</h3><span class="sub">${esc(SPRINT[c.sprint].title)} · pairs with ${esc(c.day)} · ${chapterMastery(c).mastered}/${chapterMastery(c).total} mastered${state.plays[c.id] ? ` · next: <b class="tier t${tierFor(c)}">${TIERS[tierFor(c)].name}</b>` : ""}</span></span>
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
        <span class="meta"><span>${esc(c.day)}${state.plays[c.id] ? ` · <b class="tier t${tierFor(c)}">${TIERS[tierFor(c)].name}</b>` : ""}</span><span class="stars">${stars(state.stars[c.id] || 0)}</span></span>
      </button>`).join("")}
  </div>
  <div class="section-h" id="acronyms"><h2>Acronym Archive</h2><span class="muted">All ${ACR_OFFICIAL.length} official CompTIA acronyms + ${ACR_EXTRAS.length} from your course</span></div>
  <div class="side-grid">
    ${abbr.map(c => { const m = chapterMastery(c); return `
      <button class="side" data-go="chapter" data-arg="${c.id}">
        <h3>${esc(c.title)}</h3><span class="sub">${esc(c.place)} · ${m.mastered}/${m.total} mastered</span>
        <div class="mbar" aria-hidden="true"><div style="width:${m.mastered / m.total * 100}%"></div></div>
        <span class="meta"><span>${state.plays[c.id] ? `<b class="tier t${tierFor(c)}">${TIERS[tierFor(c)].name}</b>` : "New"}</span><span class="stars">${stars(state.stars[c.id] || 0)}</span></span>
      </button>`; }).join("")}
  </div>`;
}

// ---------- difficulty tiers ----------
const TIERS = [
  { name: "Rookie", desc: "8 questions, mostly multiple choice.", n: 8, type: 0.4, opts: 4, time: 0, mult: 1, basic: 99 },
  { name: "Standard", desc: "10 questions, more typing.", n: 10, type: 0.6, opts: 4, time: 0, mult: 1.2, basic: 4 },
  { name: "Tough", desc: "10 questions, mostly typing, 5 answer choices, fewer easy name questions.", n: 10, type: 0.75, opts: 5, time: 0, mult: 1.4, basic: 2 },
  { name: "Expert", desc: "10 questions, mostly typing, 25 seconds each.", n: 10, type: 0.9, opts: 5, time: 25, mult: 1.7, basic: 1 },
  { name: "Master", desc: "10 questions, type every answer you can, 15 seconds each.", n: 10, type: 1, opts: 6, time: 15, mult: 2, basic: 1 },
];
// First play of a chapter is always Rookie. Replays scale with your level.
function tierFor(c) {
  if (!state.plays[c.id]) return 0;
  return Math.max(1, Math.min(4, 1 + Math.floor((levelInfo().lv - 1) / 2)));
}

// ---------- mastery tracking ----------
const itemKey = f => f.key || fid(f);
function record(f, ok) {
  const id = fid(f); const m = state.mastery[id] || [0, 0];
  m[0]++; if (ok) m[1]++; state.mastery[id] = m;
}
function groups(c) {
  const g = new Map();
  c.facts.forEach(f => { const k = itemKey(f); if (!g.has(k)) g.set(k, []); g.get(k).push(f); });
  return [...g.values()];
}
function groupStats(facts) {
  let seen = 0, right = 0;
  facts.forEach(f => { const m = state.mastery[fid(f)]; if (m) { seen += m[0]; right += m[1]; } });
  return { seen, right, mastered: right >= 2 && right / seen >= 0.75 };
}
function chapterMastery(c) {
  const gs = groups(c).map(groupStats);
  return { total: gs.length, mastered: gs.filter(g => g.mastered).length, unseen: gs.filter(g => !g.seen).length };
}

// ---------- chapter: story intro ----------
function chapter(id) {
  const c = CHAPTERS.find(x => x.id === id);
  const t = tierFor(c), T = TIERS[t];
  const m = chapterMastery(c);
  const drillN = m.total;
  app.innerHTML = `
  <article class="story">
    <button class="btn ghost sm back" data-go="map">Back to map</button>
    <span class="kicker">${esc(c.region === "main" ? "Brain Dump Trail" : c.region === "abbr" ? "Acronym Archive" : c.region === "daily" ? "Daily Case" : "Side Quest")} · ${esc(c.place)}</span>
    <h1>${esc(c.title)}</h1>
    <div>${c.story.map(p => `<div class="scene">${PIP.replace("CLS", "avatar")}<p>${esc(p)}</p></div>`).join("")}</div>
    <div class="hook"><span class="kicker">Memory hook</span><p>${esc(c.hook)}</p></div>
    <div class="chapter-meta">
      <div><span class="kicker">Difficulty</span><p><b class="tier t${t}">${T.name}</b> ${esc(T.desc)}${t ? ` XP x${T.mult}.` : " Replays get harder as you level up."}</p></div>
      <div><span class="kicker">Mastery</span><p><b>${m.mastered} / ${m.total}</b> items mastered${m.unseen ? ` · ${m.unseen} not seen yet` : ""}</p>
        <div class="mbar" aria-hidden="true"><div style="width:${m.mastered / m.total * 100}%"></div></div></div>
    </div>
    <div class="row">
      <button class="btn primary" id="startRound">Start the quiz (${QUIZ_ROUNDS} rounds, up to ${T.n} questions each)</button>
      ${c.sprint ? `<button class="btn ghost" data-go="sprint" data-arg="${c.sprint}">Chapter boss: fill the table</button>` : ""}
    </div>
    <p class="muted small-note">Missed questions keep coming back until you get them right. Each round draws different questions from a pool of ${c.facts.length + (c.orders ? c.orders.length : 0)} questions, starting with the ones you haven't seen or keep missing, so each replay is different.</p>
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
function makeQ(c, f, forceMcq, T = TIERS[0]) {
  const pool = (f.opts ? f.opts.slice() : poolFor(c, f.pool)).filter(v => !matches(v, f.a));
  const canType = f.type && !forceMcq && show(f.a).length <= 22;
  if (canType && Math.random() < T.type) return { kind: "type", fact: f, c };
  const opts = shuffle([show(f.a), ...shuffle(pool).slice(0, T.opts - 1)]);
  if (opts.length < 2) return { kind: "type", fact: f, c };
  return { kind: "mcq", fact: f, opts, c };
}
function buildRound(c, T, used = new Set(), usedOrders = new Set(), R = QUIZ_ROUNDS) {
  let gsAll = groups(c);
  // skip items already asked earlier in this quiz, unless the chapter is too small
  const fresh = gsAll.filter(g => !used.has(itemKey(g[0])));
  const gs0 = fresh.length >= Math.min(T.n, 4) ? fresh : gsAll;
  const gs = gs0.map(facts => {
    const st = groupStats(facts);
    const score = st.seen === 0 ? 0 : 1 + st.right / st.seen + Math.min(st.seen, 6) * 0.08;
    return { facts, score: score + Math.random() * 0.35 };
  }).sort((a, b) => a.score - b.score);
  const freshOrders = (c.orders || []).filter(o => !usedOrders.has(o.prompt));
  const ordList = freshOrders.length ? freshOrders : (c.orders || []);
  const ord = ordList.length && (freshOrders.length ? Math.random() < 0.8 : Math.random() < 0.3) ? ordList[Math.floor(Math.random() * ordList.length)] : null;
  const orderQ = ord ? { kind: "order", order: ord, c } : null;
  // small chapters: spread items across the 3 rounds instead of repeating them
  const perRound = Math.max(5, Math.ceil(gsAll.length / R));
  const take = Math.max(1, Math.min(T.n, perRound) - (orderQ ? 1 : 0), 1);
  const catOf = g => g.facts[0].cat || String(g.facts[0].key || "").split("|")[0] || "x";
  // quota per category (largest remainder), so every type of question shows up each round
  const cats = [...new Set(gs.map(catOf))];
  const w = k => c.mix ? (c.mix[k] ?? c.mix.other ?? 1) : 1;
  const totalW = cats.reduce((a, k) => a + w(k), 0);
  const quota = {}; let given = 0;
  const raw = cats.map(k => { const q = take * w(k) / totalW + (ord && ord.cat === k ? -1 : 0); quota[k] = Math.max(0, Math.floor(q)); given += quota[k]; return [k, q - Math.floor(q)]; });
  raw.sort((a, b) => b[1] - a[1] || Math.random() - 0.5).forEach(([k]) => { if (given < take) { quota[k]++; given++; } });
  const chosen = []; let basics = 0;
  const okBasic = g => { const b = g.facts.every(f => f.basic); return !b || basics < T.basic; };
  const add = g => { if (g.facts.every(f => f.basic)) basics++; chosen.push(g); };
  for (const k of cats) { let n = quota[k]; for (const g of gs) { if (!n) break; if (catOf(g) === k && okBasic(g)) { add(g); n--; } } }
  for (const g of gs) { if (chosen.length >= take) break; if (!chosen.includes(g) && okBasic(g)) add(g); }
  chosen.length = Math.min(chosen.length, take);
  shuffle(chosen);
  const qs = chosen.map(g => {
    // within an item, prefer the direction you've seen least
    const f = g.facts.slice().sort((a, b) => ((state.mastery[fid(a)] || [0])[0] - (state.mastery[fid(b)] || [0])[0]) || (Math.random() - 0.5))[0];
    return makeQ(c, f, false, T);
  });
  if (orderQ) qs.splice(Math.min(3, qs.length), 0, orderQ);
  return qs;
}

// ---------- quiz player (story): 3 rounds, missed questions repeat until right ----------
const QUIZ_ROUNDS = 3;
function playRound(c, opt = {}) {
  const day = opt.day || 0, exitTo = opt.exit || (day ? (DAYS[day] ? "dday" : "daily") : "map"), exitArg = opt.exit ? (opt.exitArg || "") : (day && DAYS[day] ? day : "");
  const t = tierFor(c), T = TIERS[t];
  // CertMaster lesson quizzes cover every card: at least 3 rounds, more if the lesson is big
  const QUIZ_ROUNDS = c.cm ? Math.max(3, Math.ceil(groups(c).length / T.n)) : 3;
  const used = new Set(); const usedOrders = new Set();
  const xp0 = state.xp;
  let firstRight = 0, firstTotal = 0;
  const missedAll = [];
  let round = 0;

  function startRound() {
    round++;
    const queue = buildRound(c, T, used, usedOrders, QUIZ_ROUNDS);
    queue.forEach(q => { if (q.fact) used.add(itemKey(q.fact)); else usedOrders.add(q.order.prompt); });
    const total = queue.length;
    const results = [];
    let idx = 0, retried = 0;
    const fixed = new Set(); // queue entries answered correctly at least once
    function next() {
      if (idx >= queue.length) return endRound();
      const q = queue[idx];
      const first = idx < total;
      const dots = queue.slice(0, total).map((_, i) => `<i class="${i < results.length ? (results[i] ? "ok" : "bad") : i === idx ? "cur" : ""}"></i>`).join("");
      const left = queue.length - idx;
      renderQuestion(q, {
        header: `<div class="dots"><span class="combo" style="margin-right:8px">Round ${round}/${QUIZ_ROUNDS}</span>${dots}<span class="tier t${t}" style="margin-left:8px">${T.name}</span>${retried ? `<span class="muted" style="font-size:.8rem;margin-left:6px">${left - (first ? total - idx : 0)} to fix</span>` : ""}</div>`,
        kicker: first ? `${c.title} · Round ${round} · Question ${idx + 1} of ${total}` : "Pip came back around. Get this one right to finish the round",
        time: T.time && !c.cm && !c.notime ? (q.kind === "order" ? T.time * 2 : T.time) : 0,
        mult: first ? T.mult : T.mult * 0.5,
        onAnswer(ok) {
          if (q.fact) record(q.fact, ok);
          if (first) { results.push(ok); firstTotal++; if (ok) firstRight++; }
          if (!ok) {
            if (first) missedAll.push(q);
            queue.push(q.kind === "mcq" ? { ...q, opts: shuffle(q.opts) } : q); // keeps coming back until it's right
            retried++;
          }
        },
        onNext() { idx++; next(); },
        exit: exitTo, exitArg
      });
    }
    function endRound() {
      scheduleSave();
      if (round >= QUIZ_ROUNDS) return finish();
      const right = results.filter(Boolean).length;
      app.innerHTML = `
      <section class="result">
        <span class="kicker">${esc(c.title)} · Round ${round} of ${QUIZ_ROUNDS} done</span>
        <h1>${right === total ? "Clean round." : "Every miss fixed."}</h1>
        <p class="score">${right} / ${total} on the first try${retried ? ` · ${retried} retr${retried === 1 ? "y" : "ies"} until right` : ""}</p>
        <p class="muted">Round ${round + 1} uses different questions from the same chapter.</p>
        <div class="row"><button class="btn primary" id="nextRound">Start round ${round + 1}</button><button class="btn" data-go="${exitTo}" data-arg="${exitArg}">Stop for now</button></div>
      </section>`;
      $("#nextRound").addEventListener("click", startRound);
      $("#nextRound").focus();
      keyHandler = e => { if (e.key === "Enter" && document.activeElement === app) startRound(); };
    }
    next();
  }

  function finish() {
    const pct = firstTotal ? firstRight / firstTotal : 0;
    const s = pct >= 0.95 ? 3 : pct >= 0.7 ? 2 : pct > 0 ? 1 : 0;
    state.stars[c.id] = Math.max(state.stars[c.id] || 0, s);
    state.plays[c.id] = (state.plays[c.id] || 0) + 1;
    if (s === 3) addXP(25 * T.mult); else scheduleSave();
    const dayBanner = opt.onDone ? opt.onDone() : day ? actDone(day, opt.act || null) : "";
    const nxA = day && opt.act ? nextAct(day, opt.act) : null;
    const m = chapterMastery(c);
    const nextT = TIERS[tierFor(c)];
    const dumpArg = c.sprint || "";
    app.innerHTML = `
    <section class="result">
      <span class="kicker">${esc(c.title)} · ${T.name}</span>
      <div class="big-stars">${stars(s)}</div>
      <h1>Quiz complete.</h1>
      ${dayBanner}
      <p class="score">All ${QUIZ_ROUNDS} rounds done and every question answered correctly · ${firstRight} / ${firstTotal} on the first try · +${state.xp - xp0} XP</p>
      <p class="muted">${esc(c.outro)}</p>
      <p class="muted">Mastered ${m.mastered} of ${m.total} items${m.unseen ? `, ${m.unseen} still unseen` : ""}. Next replay: <b class="tier t${tierFor(c)}">${nextT.name}</b></p>
      ${missedAll.length ? `<div class="missed"><h3>Write these on a sticky note</h3><ul>${missedAll.map(q => `<li>${q.kind === "order" ? esc(q.order.prompt) + " <b>" + esc(q.order.items.join(" > ")) + "</b>" : esc(q.fact.ask) + " <b>" + esc(show(q.fact.a)) + "</b>" + (q.fact.hook ? `<span class="li-hook">${esc(q.fact.hook)}</span>` : "")}</li>`).join("")}</ul></div>` : ""}
      <h2 style="margin-top:22px;font-size:1.25rem">Want to repeat the quiz or go to Brain Dump mode?</h2>
      <div class="row">
        ${nxA ? `<button class="btn primary" data-go="dact" data-arg="${actKey(day, nxA.id)}">Next: ${esc(actTitle(day, nxA))}</button>` : ""}
        <button class="btn${nxA ? "" : " primary"}" id="again">Repeat the quiz</button>
        <button class="btn amber" data-go="sprint" ${dumpArg ? `data-arg="${dumpArg}"` : ""}>${dumpArg ? `Brain Dump mode: ${esc(SPRINT[dumpArg].title)}` : "Brain Dump mode"}</button>
        <button class="btn ghost" data-go="${exitTo}" data-arg="${exitArg}">${opt.backLbl || (day ? (DAYS[day] ? `Back to Day ${day}` : "Back to all days") : "Back to map")}</button>
      </div>
    </section>`;
    $("#again").addEventListener("click", () => playRound(c, opt));
    $("#again").focus();
    keyHandler = e => { if (e.key === "Enter" && document.activeElement === app) playRound(c, opt); };
  }
  startRound();
}

// ---------- question renderer (shared by story + lightning) ----------
function renderQuestion(q, o) {
  let answered = false;
  const prompt = q.kind === "order" ? q.order.prompt : q.fact.ask;
  app.innerHTML = `
  <section class="q-wrap">
    <div class="q-top">${o.header || ""}<button class="btn ghost sm" data-go="${o.exit}"${o.exitArg ? ` data-arg="${o.exitArg}"` : ""}>Quit</button></div>
    ${o.top || ""}
    ${o.time ? `<div class="qtimer" aria-label="Time left"><div id="qtfill"></div><span id="qtnum">${o.time}s</span></div>` : ""}
    <div class="q-card" id="card">
      <span class="kicker">${esc(o.kicker)}</span>
      <h2 class="q-prompt">${esc(prompt)}</h2>
      <div id="body"></div>
      <div id="fb"></div>
      <div class="q-actions" id="actions"></div>
    </div>
  </section>`;
  const body = $("#body"), fb = $("#fb"), actions = $("#actions"), card = $("#card");

  function done(ok, correctText, timedOut) {
    if (answered) return; answered = true;
    clearInterval(window.__qTimer);
    hit(ok, o.mult || 1);
    o.onAnswer(ok);
    card.classList.add(ok ? "pop" : "shake");
    if (o.fast) { setTimeout(() => o.onNext(), ok ? 350 : 1100); if (!ok) fb.innerHTML = `<div class="feedback bad"><p>Answer: <span class="ans">${esc(correctText)}</span></p></div>`; return; }
    const hook = (q.fact && q.fact.hook) || (q.c && q.c.hook);
    const allLine = q.fact && q.fact.all ? `<p class="allans">All correct answers: <b>${esc(q.fact.all.join(", "))}</b></p>` : "";
    fb.innerHTML = ok
      ? `<div class="feedback good"><h3>${["Nailed it.", "Correct.", "Yes.", "That's the one.", "Pip approves."][Math.floor(Math.random() * 5)]}</h3>${allLine}${q.fact && q.fact.why ? `<p class="hookline">${esc(q.fact.why)}</p>` : ""}</div>`
      : `<div class="feedback bad"><h3>${timedOut ? "Time's up." : "Not quite."} You'll see this one again.</h3><p>Answer: <span class="ans">${esc(correctText)}</span></p>${allLine}${hook ? `<p class="hookline">Hook: ${esc(hook)}</p>` : ""}</div>`;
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
      if (!answered && /^[1-6]$/.test(e.key) && +e.key <= q.opts.length) pick(+e.key - 1);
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
        <div class="slots ${q.order.labels ? "labeled" : ""}">${items.map((_, k) => `<div class="slot ${picked[k] ? "filled" : ""}" data-k="${k}"${q.order.labels ? ` data-label="${esc(q.order.labels[k])}"` : ""}>${picked[k] ? esc(picked[k].t) : ""}</div>`).join("")}</div>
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

  // optional per-question timer (Expert / Master replays). Running out counts as wrong.
  clearInterval(window.__qTimer);
  if (o.time) {
    const t0 = Date.now(), ms = o.time * 1000;
    window.__qTimer = setInterval(() => {
      const fill = $("#qtfill"), num = $("#qtnum");
      if (!fill || answered) { clearInterval(window.__qTimer); return; }
      const left = Math.max(0, ms - (Date.now() - t0));
      fill.style.width = (left / ms * 100) + "%";
      fill.classList.toggle("low", left < 5000);
      num.textContent = Math.ceil(left / 1000) + "s";
      if (left <= 0) {
        clearInterval(window.__qTimer);
        body.querySelectorAll("button, input").forEach(el => el.disabled = true);
        if (q.kind === "mcq") body.querySelectorAll(".opt").forEach((b, j) => { if (matches(q.opts[j], q.fact.a)) b.classList.add("right"); });
        if (q.kind === "order") { const ch = body.querySelector(".chips"); if (ch) ch.remove(); actions.innerHTML = ""; }
        done(false, q.kind === "order" ? q.order.items.join(" > ") : show(q.fact.a), true);
      }
    }, 200);
  }
}

// ---------- lightning round ----------
let ltPick = []; // chapter ids; empty = everything
const TOPIC = { bin: "Binary", acr1: "Acronyms A-D", acr2: "Acronyms E-L", acr3: "Acronyms M-R", acr4: "Acronyms S", acr5: "Acronyms T-Z", acr6: "Bonus acronyms", acrall: "All acronyms", ipv6: "IPv6", conn: "Connectors", ieee: "IEEE standards", cloud: "Cloud models", cmds: "Commands", ipv4: "IPv4 special addresses" };
const topicName = c => TOPIC[c.id] || (c.sprint && SPRINT[c.sprint] ? SPRINT[c.sprint].title.replace(/ \(.*\)$/, "") : c.place);
function lightning() {
  const allQ = () => {
    const src = ltPick.length ? CHAPTERS.filter(c => ltPick.includes(c.id)) : CHAPTERS;
    // weight chapters by how many questions they have
    const facts = src.flatMap(c => c.facts.map(f => [c, f]));
    const [c, f] = facts[Math.floor(Math.random() * facts.length)];
    const q = makeQ(c, f, true);
    return q.kind === "mcq" ? q : allQ();
  };
  const pickHTML = () => `
    <button data-pick="" aria-pressed="${!ltPick.length}">Everything</button>
    ${CHAPTERS.map(c => `<button data-pick="${c.id}" aria-pressed="${ltPick.includes(c.id)}" ${!ltPick.includes(c.id) && ltPick.length >= 3 ? "disabled" : ""} title="${esc(c.title)}">${esc(topicName(c))}</button>`).join("")}`;
  app.innerHTML = `
  <section class="result">
    <span class="kicker">Lightning Round</span>
    <h1>60 seconds. Go fast.</h1>
    <p class="muted">Pick up to 3 chapters, or Everything. Press 1-4 to answer. Wrong answers flash the right one, then you keep going.</p>
    <div class="lt-pick" id="ltPick" role="group" aria-label="Lightning Round topics">${pickHTML()}</div>
    <p class="muted" id="ltSel" style="font-size:.9rem"></p>
    <div class="row"><button class="btn primary" id="go">Start</button><button class="btn" data-go="home">Back</button></div>
  </section>`;
  const syncSel = () => { $("#ltSel").textContent = ltPick.length ? `Quizzing: ${ltPick.map(id => topicName(CHAPTERS.find(c => c.id === id))).join(", ")} (${ltPick.length}/3)` : "Quizzing: everything on the brain dump"; };
  syncSel();
  $("#ltPick").addEventListener("click", e => {
    const b = e.target.closest("button[data-pick]"); if (!b || b.disabled) return;
    const id = b.dataset.pick;
    if (!id) ltPick = [];
    else if (ltPick.includes(id)) ltPick = ltPick.filter(x => x !== id);
    else if (ltPick.length < 3) ltPick.push(id);
    $("#ltPick").innerHTML = pickHTML(); syncSel();
  });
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
        onAnswer(ok) { record(q.fact, ok); asked++; if (ok) { right++; combo++; bestCombo = Math.max(bestCombo, combo); } else { combo = 0; missed.push(q); } },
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
        <div class="grid-scroll"><div class="grid ${cols >= 5 ? "wide" : ""}" style="${tmpl}">
          ${s.cols.map(h => `<div class="hd">${esc(h)}</div>`).join("")}
          ${s.rows.map((r, ri) => r.map((cell, ci) => typeof cell === "object" && "given" in cell
            ? `<div class="cell given">${esc(cell.given)}</div>`
            : `<div class="cell" data-r="${ri}" data-c="${ci}"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(s.title)} ${esc(r[0].given || "")} ${esc(s.cols[ci])}" /></div>`).join("")).join("")}
        </div></div></div>`;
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
        else if (typeof cell === "object" && cell.kw) el.insertAdjacentHTML("beforeend", `<span class="fix all">All: ${esc(cell.show)}</span>`);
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
