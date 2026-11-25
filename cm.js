// CertMaster Modules: every lesson from the CompTIA Network+ CertMaster Perform course,
// in course order. Each lesson has notes to read, flip cards, and a quiz that covers every card.
// Content lives in cm/m*.js (one file per module) and is loaded after this file.
const CM = {};
const CM_TITLES = {
  1: "Explaining Network Topologies", 2: "Supporting Cabling and Physical Installations", 3: "Configuring Interfaces and Switches",
  4: "Configuring Network Addressing", 5: "Configuring Routing and Advanced Switching", 6: "Implementing Network Services",
  7: "Explaining Application Services", 8: "Supporting Network Management", 9: "Explaining Network Security Concepts",
  10: "Applying Network Security Features", 11: "Supporting Network Security Design", 12: "Configuring Wireless Networks",
  13: "Comparing Remote Access Methods", 14: "Summarizing Cloud Concepts"
};
const CM_STEPS = [["notes", "Read the notes"], ["cards", "Flip cards"], ["quiz", "Lesson quiz"]];
const cmKey = (id, step) => `cm:${id}:${step}`;
const cmDoneStep = (id, step) => !!state.daily[cmKey(id, step)];
const cmLessonDone = L => cmDoneStep(L.id, "quiz");
const cmModDone = n => !!CM[n] && CM[n].lessons.every(cmLessonDone);
const cmLesson = id => { const M = CM[parseInt(id, 10)]; return M ? M.lessons.find(l => l.id === id) : null; };
const cmCards = L => L.topics.flatMap(tp => (tp.c || []).map(([term, def]) => ({ term, def, topic: tp.t })));
const cmChecks = L => L.topics.flatMap(tp => (tp.q || []).map(q => ({ q, topic: tp.t })));
const cmItems = L => cmCards(L).length + cmChecks(L).length;
function cmMark(id, step) { if (!state.daily[cmKey(id, step)]) { state.daily[cmKey(id, step)] = 1; scheduleSave(); } }
function cmNextLesson(id) {
  const n = parseInt(id, 10), M = CM[n]; if (!M) return null;
  const i = M.lessons.findIndex(l => l.id === id);
  if (i >= 0 && i < M.lessons.length - 1) return M.lessons[i + 1];
  for (let m = n + 1; m <= 14; m++) if (CM[m]) return CM[m].lessons[0];
  return null;
}
function cmNextStep(L) { const s = CM_STEPS.find(([k]) => !cmDoneStep(L.id, k)); return s ? s[0] : null; }

// ---------- quiz chapters built from the cards ----------
const cmChCache = {};
function cmChapter(L) {
  if (cmChCache[L.id]) return cmChCache[L.id];
  const pid = "cm" + L.id, facts = [];
  L.topics.forEach(tp => {
    (tp.c || []).forEach(([term, def]) => {
      const key = pid + "|" + term, why = `${term}: ${def}`;
      facts.push({ ask: `Which term matches this? ${def}`, a: term, pool: pid + ":t", type: false, key, item: term, why, cat: tp.t });
      facts.push({ ask: `What is ${term}?`, a: def, pool: pid + ":d", type: false, key, item: term, why, cat: tp.t });
    });
    (tp.q || []).forEach(([ask, a, wrong, why]) => {
      facts.push({ ask, a, opts: wrong, type: false, key: pid + "|q|" + ask, item: ask, hook: why, why, cat: tp.t });
    });
  });
  return (cmChCache[L.id] = { id: pid, region: "cm", cm: true, title: `Lesson ${L.id}: ${L.t}`, facts, day: "", sprint: "",
    outro: `Every card and check question in Lesson ${L.id} has been answered correctly.` });
}
// module review: 3 rounds mixed from every lesson in the module
function cmReview(n) {
  const id = "cmrev" + n;
  if (cmChCache[id]) return cmChCache[id];
  const facts = CM[n].lessons.flatMap(L => cmChapter(L).facts.map(f => ({ ...f, cat: L.id })));
  return (cmChCache[id] = { id, region: "cm", notime: true, title: `Module ${n} review`, facts, day: "", sprint: "",
    outro: `Mixed review of every lesson in Module ${n}. Replay it for a different set of questions.` });
}

// ---------- views ----------
function cm() {
  const built = Object.keys(CM).map(Number);
  const done = built.filter(cmModDone).length;
  app.innerHTML = `
  <section class="dc-wrap">
    <button class="btn ghost sm" data-go="home" style="margin-top:18px">Home</button>
    <span class="kicker" style="display:block;margin-top:14px">CompTIA Network+ CertMaster Perform</span>
    <h1 class="dc-h1">CertMaster Modules</h1>
    <p class="muted">Every lesson from your CertMaster course, in course order. Each lesson has notes, flip cards, and a quiz that covers every card. ${done}/${built.length} built modules complete.</p>
    <div class="dc-path">
      ${Object.keys(CM_TITLES).map(Number).map(n => {
        const M = CM[n];
        if (!M) return `<div class="dc-day locked"><span class="dc-n">${n}</span><span class="dc-t"><b>Module ${n}: ${esc(CM_TITLES[n])}</b><span class="sub">Being added</span></span><span class="dc-s">Soon</span></div>`;
        const ld = M.lessons.filter(cmLessonDone).length;
        const cards = M.lessons.reduce((a, L) => a + cmItems(L), 0);
        return `<button class="dc-day ${cmModDone(n) ? "done" : "open"}" data-go="cmod" data-arg="${n}">
          <span class="dc-n">${n}</span>
          <span class="dc-t"><b>Module ${n}: ${esc(M.t)}</b><span class="sub">${M.lessons.length} lessons · ${cards} cards and check questions · ${ld}/${M.lessons.length} lessons done</span></span>
          <span class="dc-s">${cmModDone(n) ? `${CHECK} Done` : "Open"}</span>
        </button>`;
      }).join("")}
    </div>
  </section>`;
}

function cmod(arg) {
  const n = +arg, M = CM[n];
  if (!M) return cm();
  const ld = M.lessons.filter(cmLessonDone).length;
  const nx = M.lessons.find(L => !cmLessonDone(L));
  app.innerHTML = `
  <section class="dc-wrap">
    <button class="btn ghost sm" data-go="cm" style="margin-top:18px">All modules</button>
    <span class="kicker" style="display:block;margin-top:14px">Module ${n}</span>
    <h1 class="dc-h1">${esc(M.t)}</h1>
    <p class="muted">${ld}/${M.lessons.length} lessons done. A lesson is done when you finish its quiz.</p>
    <div class="mbar dc-prog" aria-hidden="true"><div style="width:${ld / M.lessons.length * 100}%"></div></div>
    <div class="dc-path">
      ${M.lessons.map(L => {
        const steps = CM_STEPS.map(([k, lbl]) => `${cmDoneStep(L.id, k) ? "✓ " : ""}${lbl}`).join(" · ");
        return `<button class="dc-day ${cmLessonDone(L) ? "done" : "open"}${nx && nx.id === L.id ? " next" : ""}" data-go="clesson" data-arg="${L.id}">
          <span class="dc-n">${esc(L.id)}</span>
          <span class="dc-t"><b>${esc(L.t)}</b><span class="sub">${cmItems(L)} cards and checks · ${steps}</span></span>
          <span class="dc-s">${cmLessonDone(L) ? `${CHECK} Done` : "Open"}</span>
        </button>`;
      }).join("")}
    </div>
    <div class="row" style="margin-top:18px">
      ${nx ? `<button class="btn primary" data-go="clesson" data-arg="${nx.id}">Start: Lesson ${esc(nx.id)}</button>` : ""}
      <button class="btn amber" id="modReview">Module ${n} review quiz</button>
    </div>
  </section>`;
  $("#modReview").addEventListener("click", () => playRound(cmReview(n), { exit: "cmod", exitArg: n, backLbl: `Back to Module ${n}` }));
  const b = app.querySelector(".row .btn.primary"); if (b) b.focus({ preventScroll: true });
}

function clesson(id) {
  const L = cmLesson(id);
  if (!L) return cm();
  const n = parseInt(id, 10), nxs = cmNextStep(L);
  const nCards = cmCards(L).length, nQ = cmChecks(L).length;
  const sub = { notes: `${L.topics.length} topics · every term and explanation`, cards: `${nCards} cards · missed cards come back until you know them`, quiz: `Covers all ${nCards + nQ} cards and check questions · missed questions repeat until right` };
  app.innerHTML = `
  <section class="dc-wrap">
    <button class="btn ghost sm" data-go="cmod" data-arg="${n}" style="margin-top:18px">Module ${n}</button>
    <span class="kicker" style="display:block;margin-top:14px">Lesson ${esc(L.id)}${L.obj ? ` · Exam objectives ${esc(L.obj)}` : ""}</span>
    <h1 class="dc-h1">${esc(L.t)}</h1>
    <p class="muted">Topics: ${L.topics.map(tp => esc(tp.t)).join(" · ")}</p>
    <div class="dc-path">
      ${CM_STEPS.map(([k, lbl], i) => `<button class="dc-day ${cmDoneStep(L.id, k) ? "done" : "open"}${nxs === k ? " next" : ""}" data-go="${k === "notes" ? "cnotes" : k === "cards" ? "ccards" : "cquiz"}" data-arg="${L.id}">
          <span class="dc-n">${i + 1}</span>
          <span class="dc-t"><b>${lbl}</b><span class="sub">${sub[k]}</span></span>
          <span class="dc-s">${cmDoneStep(L.id, k) ? `${CHECK} Done` : "Open"}</span>
        </button>`).join("")}
    </div>
    <div class="row" style="margin-top:18px">
      ${nxs ? `<button class="btn primary" data-go="${nxs === "notes" ? "cnotes" : nxs === "cards" ? "ccards" : "cquiz"}" data-arg="${L.id}">Start: ${CM_STEPS.find(s => s[0] === nxs)[1]}</button>` : ""}
      ${!nxs && cmNextLesson(L.id) ? `<button class="btn primary" data-go="clesson" data-arg="${cmNextLesson(L.id).id}">Next: Lesson ${esc(cmNextLesson(L.id).id)}</button>` : ""}
    </div>
  </section>`;
  const b = app.querySelector(".row .btn.primary"); if (b) b.focus({ preventScroll: true });
}

function cnotes(id) {
  const L = cmLesson(id);
  if (!L) return cm();
  app.innerHTML = `
  <section class="dc-wrap cm-notes">
    <button class="btn ghost sm" data-go="clesson" data-arg="${L.id}" style="margin-top:18px">Lesson ${esc(L.id)}</button>
    <span class="kicker" style="display:block;margin-top:14px">Lesson ${esc(L.id)} notes</span>
    <h1 class="dc-h1">${esc(L.t)}</h1>
    <p class="muted">Every term and explanation from this lesson, grouped by topic. Read one topic at a time, then flip the cards.</p>
    ${L.topics.map((tp, ti) => `
      <div class="cm-topic">
        <h2><span class="cm-tn">${ti + 1}</span>${esc(tp.t)}</h2>
        <dl>${(tp.c || []).map(([term, def]) => `<div class="cm-row"><dt>${esc(term)}</dt><dd>${esc(def)}</dd></div>`).join("")}</dl>
        ${(tp.q || []).length ? `<div class="cm-checks"><h3>Check yourself</h3>${tp.q.map(([ask, a, , why]) => `<details><summary>${esc(ask)}</summary><p><b>${esc(a)}</b>. ${esc(why || "")}</p></details>`).join("")}</div>` : ""}
      </div>`).join("")}
    <div class="row" style="margin-top:18px">
      <button class="btn primary" id="readDone">I read it. Flip the cards</button>
      <button class="btn ghost" data-go="clesson" data-arg="${L.id}">Back to lesson</button>
    </div>
  </section>`;
  $("#readDone").addEventListener("click", () => { cmMark(L.id, "notes"); go("ccards", L.id); });
}

function ccards(id) {
  const L = cmLesson(id);
  if (!L) return cm();
  const all = cmCards(L);
  let deck = all.slice(), pos = 0, flipped = false, known = 0, again = 0, reverse = false;
  const draw = () => {
    if (pos >= deck.length) return finished();
    const c = deck[pos];
    const front = reverse ? c.def : c.term, back = reverse ? c.term : c.def;
    app.innerHTML = `
    <section class="q-wrap">
      <div class="q-top"><div class="dots"><span class="combo">${known}/${all.length} known</span>${again ? `<span class="muted" style="font-size:.85rem;margin-left:8px">${deck.length - pos} cards left in the stack</span>` : ""}</div><button class="btn ghost sm" data-go="clesson" data-arg="${L.id}">Quit</button></div>
      <div class="mbar" aria-hidden="true" style="margin-bottom:14px"><div style="width:${known / all.length * 100}%"></div></div>
      <div class="q-card cm-card${flipped ? " flipped" : ""}" id="card">
        <span class="kicker">Lesson ${esc(L.id)} · ${esc(c.topic)}</span>
        <h2 class="q-prompt">${esc(front)}</h2>
        ${flipped ? `<p class="cm-back">${esc(back)}</p>` : `<p class="muted">Say the ${reverse ? "term" : "meaning"} out loud, then flip.</p>`}
        <div class="q-actions">
          ${flipped
            ? `<button class="btn" id="again"><span class="k">2</span> Study again</button><button class="btn primary" id="knew"><span class="k">1</span> Knew it</button>`
            : `<button class="btn ghost sm" id="rev">${reverse ? "Show terms first" : "Show meanings first"}</button><button class="btn primary" id="flip">Flip (Space)</button>`}
        </div>
      </div>
    </section>`;
    if (flipped) {
      $("#knew").addEventListener("click", knew); $("#again").addEventListener("click", miss); $("#knew").focus();
    } else {
      $("#flip").addEventListener("click", flip); $("#rev").addEventListener("click", () => { reverse = !reverse; draw(); }); $("#flip").focus();
    }
  };
  const flip = () => { flipped = true; draw(); };
  const knew = () => { known++; pos++; flipped = false; draw(); };
  const miss = () => { deck.push(deck[pos]); again++; pos++; flipped = false; draw(); };
  keyHandler = e => {
    if (pos >= deck.length) return;
    if (!flipped && (e.key === " " || e.key === "Enter")) { e.preventDefault(); flip(); }
    else if (flipped && e.key === "1") knew();
    else if (flipped && e.key === "2") miss();
  };
  function finished() {
    cmMark(L.id, "cards");
    keyHandler = null;
    app.innerHTML = `
    <section class="result">
      <span class="kicker">Lesson ${esc(L.id)} · Flip cards</span>
      <h1>All ${all.length} cards known.</h1>
      <p class="score">${again ? `${again} card${again === 1 ? "" : "s"} needed another look` : "Every card on the first try"}</p>
      <div class="row">
        <button class="btn primary" data-go="cquiz" data-arg="${L.id}">Take the lesson quiz</button>
        <button class="btn" data-go="ccards" data-arg="${L.id}">Flip them again</button>
        <button class="btn ghost" data-go="clesson" data-arg="${L.id}">Back to lesson</button>
      </div>
    </section>`;
    $(".btn.primary").focus();
  }
  draw();
}

function cquiz(id) {
  const L = cmLesson(id);
  if (!L) return cm();
  const nl = cmNextLesson(L.id);
  playRound(cmChapter(L), {
    exit: "clesson", exitArg: L.id, backLbl: `Back to Lesson ${L.id}`,
    onDone() {
      cmMark(L.id, "quiz");
      const n = parseInt(L.id, 10);
      return `<p class="dc-unlock">${cmModDone(n) ? `Module ${n} is complete. Every lesson's quiz is done.` : `Lesson ${esc(L.id)} is done.`}${nl ? ` Up next: <button class="btn sm primary" data-go="clesson" data-arg="${nl.id}">Lesson ${esc(nl.id)}: ${esc(nl.t)}</button>` : ""}</p>`;
    }
  });
}

function cmHomeLine() {
  for (const n of Object.keys(CM).map(Number).sort((a, b) => a - b)) {
    const L = CM[n].lessons.find(l => !cmLessonDone(l));
    if (L) return `Up next: <b>Lesson ${esc(L.id)}, ${esc(L.t)}</b>.`;
  }
  return "";
}
