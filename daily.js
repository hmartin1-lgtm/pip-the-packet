// Packet Quest: Daily Modules engine. Each study day is a module of activities; finishing one unlocks the next.
// Days 1-3 come from the Story Mode case files in the Network+ Exam Prep project.

// ---------- Day 2 quiz chapter: binary ----------
(function () {
  const PV = [128, 64, 32, 16, 8, 4, 2, 1];
  const bin = n => n.toString(2).padStart(8, "0");
  const lit = n => PV.filter(v => n & v);
  const VALS = [1, 3, 10, 16, 50, 64, 100, 127, 128, 168, 172, 192, 224, 240, 248, 252, 254, 255];
  const near = n => [...new Set([n + 2, n - 2, n ^ 64, n ^ 16, n ^ 1, n * 2 % 256, Math.floor(n / 2)].filter(x => x >= 0 && x <= 255 && x !== n))].map(String);
  const facts = [];
  VALS.forEach(n => facts.push(Q("dec|" + n, `What is ${bin(n)} in decimal?`, String(n), near(n),
    `Add the lit bits: ${lit(n).join(" + ")} = ${n}.`, true)));
  [10, 64, 100, 127, 168, 172, 192, 224, 240, 255].forEach(n => facts.push(Q("enc|" + n, `Write ${n} in 8-bit binary.`, bin(n),
    near(n).map(x => bin(+x)), `Take the biggest place value that fits, then move right: ${lit(n).join(" + ")} = ${n}, so ${bin(n)}.`, true)));
  for (let k = 0; k <= 8; k++) facts.push(Q("pow|" + k, `2 to the power of ${k} (2^${k}) = ?`, String(2 ** k),
    [2 ** (k + 1), 2 ** Math.max(0, k - 1), k * 2, 2 ** k + 2].filter(x => x !== 2 ** k).map(String), "Start at 1 and keep doubling: 1, 2, 4, 8, 16, 32, 64, 128, 256.", true));
  const F = (k, ask, a, opts, hook, type = false) => facts.push(Q("fact|" + k, ask, a, opts, hook, type));
  F("left", "What is the place value of the leftmost bit in a byte?", "128", ["256", "64", "255", "1"], "Byte place values: 128 64 32 16 8 4 2 1.", true);
  F("bits", "How many bits are in one octet (one byte)?", "8", ["4", "16", "32", "7"], "Octet = 8, like an octopus has 8 arms.", true);
  F("max", "What is the highest value one IP octet can hold?", "255", ["256", "254", "128", "1024"], "All 8 bits on = 255. That's why IP octets stop at 255.", true);
  F("count", "How many different values can one byte hold (0 to 255)?", "256", ["255", "128", "512", "8"], "0 through 255 is 256 values. That 256 is where the block-size formula comes from.", true);
  F("dbl", "Each place value is ___ the one to its right.", "Double|twice|2x|two times", ["Half", "Ten times", "The same as", "Four times"], "Right to left, keep doubling. Left to right, keep halving.");
  F("todec", "To turn binary into decimal, you...", "Add the place values of the 1 bits", ["Multiply all the bits together", "Count the number of 0s", "Subtract each bit from 255"], "Binary to decimal: add the lit bits.");
  F("tobin", "To turn decimal into binary, you...", "Take the biggest place value that fits, then move right", ["Divide by 10 until you reach 0", "Write a 1 for every digit", "Start with 255 and add"], "Decimal to binary: biggest value that fits, subtract, move right.");
  F("ip32", "An IPv4 address is how many bits long?", "32", ["8", "64", "128", "24"], "4 octets x 8 bits = 32 bits.", true);
  F("allon", "Binary 11111111 = ?", "255", ["256", "128", "254"], "All 8 bits on is 255.", true);
  const IPQ = [["11000000.10101000.00000001.00001010", "192.168.1.10"], ["00001010.00000000.00000000.00000001", "10.0.0.1"], ["10101100.00010000.00000000.00000001", "172.16.0.1"], ["11111111.11111111.11111111.00000000", "255.255.255.0"]];
  IPQ.forEach(([b, a], i) => facts.push(Q("ip|" + i, `Convert to dotted decimal: ${b}`, a,
    [a.split(".").reverse().join("."), a.replace(/\.(\d+)$/, (m, x) => "." + (+x + 1)), a.replace(/^(\d+)/, m => String(+m - 1))], "Each octet is its own byte. Convert one at a time.", true)));
  CHAPTERS.push({
    id: "bin", region: "daily", day: "Day 2", title: "The Binary Keypad", place: "Binary and powers of 2",
    story: [
      "The server room keypad only takes decimal numbers, but every clue is written in binary. Each of the 8 bits in a byte has a place value: 128 64 32 16 8 4 2 1.",
      "Binary to decimal: add the place values of the bits that are on. Decimal to binary: take the biggest place value that fits, subtract it, and keep moving right. All 8 bits on is 255, the biggest number an IP octet can hold."
    ],
    hook: "Start at 1 on the right and keep doubling: 1 2 4 8 16 32 64 128. All 8 on = 255.",
    outro: "The keypad turns green. You speak binary now.",
    facts,
    mix: { dec: 3, enc: 2, pow: 2, fact: 2, ip: 1 },
    orders: [{ prompt: "Put the 8 place values of a byte in order, left to right.", items: PV.map(String), cat: "pow" }]
  });
})();

// ---------- the 28-day path (titles from the daily worksheets) ----------
const DAY_LIST = [
  ["OSI model + IP basics", "STORY"], ["Binary and powers of 2", "SPEED"], ["Subnet masks: the phantom device", "GAME"],
  ["Subnetting: network, broadcast, range", "BUILD"], ["Ports and protocols + TCP vs UDP", "SPEED"], ["IPv4 special addresses and classes", "STORY"],
  ["Troubleshooting methodology + Week 1 boss", "GAME"], ["Copper cabling and Ethernet standards", "BUILD"], ["T568A/B wiring and connectors", "BUILD"],
  ["Fiber, connectors, and transceivers", "STORY"], ["Switching: MAC tables, VLANs, STP", "BUILD"], ["Routing: static vs dynamic, AD", "GAME"],
  ["DHCP and DNS", "STORY"], ["IPv6 addressing + Week 2 boss", "GAME"], ["Network devices, functions, every port", "SPEED"],
  ["Network management: SNMP, syslog", "STORY"], ["Disaster recovery, HA, documentation", "GAME"], ["Security concepts: CIA, AAA, PKI", "BUILD"],
  ["Network attacks and mitigations", "STORY"], ["Security features: ACLs, 802.1X, zones", "GAME"], ["Topologies and architectures + Week 3 boss", "BUILD"],
  ["Wireless standards and channels", "SPEED"], ["Wireless security and configuration", "BUILD"], ["Remote access and cloud", "STORY"],
  ["Troubleshooting cabling and interfaces", "GAME"], ["Troubleshooting services + command line", "STORY"], ["Performance and wireless troubleshooting", "SPEED"],
  ["Final boss: full brain dump + mixed review", "GAME"]
];

const sub = n => { const blk = 2 ** (32 - n); return { mask: 256 - blk, blk, hosts: blk - 2, ones: n - 24 }; };
const DUMP = { 1: "osi", 2: "subnet", 3: "subnet", 4: "subnet", 5: "ports", 6: "all", 7: "tshoot", 8: "copper", 9: "copper", 10: "fiber", 11: "all", 12: "ad", 13: "ports", 14: "all", 15: "ports", 16: "syslog", 17: "all", 18: "all", 19: "osi", 20: "ports", 21: "all", 22: "wifi", 23: "wifi", 24: "ports", 25: "copper", 26: "tshoot", 27: "wifi", 28: "all" };
const ACT_LBL = { case: "Case file", sort: "Sorting game", quiz: "3-round quiz" };

// ---------- unlock rules ----------
const actKey = (n, id) => n + "." + id;
const actIsDone = (n, id) => !!state.daily[actKey(n, id)];
const dayActs = n => (DAYS[n] ? DAYS[n].acts : []);
const dayDone = n => !!state.daily[n] || (!!DAYS[n] && DAYS[n].acts.every(a => actIsDone(n, a.id)));
const dayUnlocked = n => n >= 1 && n <= DAY_LIST.length; // every day is open
const daysClosed = () => DAY_LIST.filter((_, i) => dayDone(i + 1)).length;
const nextDay = () => { for (let n = 1; n <= DAY_LIST.length; n++) if (!dayDone(n) && dayUnlocked(n)) return n; return DAY_LIST.length; };
const dayChapters = n => CHAPTERS.filter(c => c.region !== "daily" && new RegExp(`\\bDay ${n}\\b|\\+ ${n}\\b`).test(c.day));
const dayTitle = n => (DAYS[n] ? DAYS[n].title : DAY_LIST[n - 1][0]);
const actTitle = (n, a) => a.type === "quiz" ? `${(CHAPTERS.find(c => c.id === a.chapter) || {}).title || a.chapter}` : a.title;
const LOCK = '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

// next activity in the day that still needs doing (after `id` first, then wrap)
function nextAct(n, id) {
  const acts = dayActs(n), i = acts.findIndex(a => a.id === id);
  const order = acts.slice(i + 1).concat(acts.slice(0, Math.max(i, 0)));
  return order.find(a => !actIsDone(n, a.id)) || null;
}
// mark an activity finished; returns the unlock banner when the whole day just completed
function actDone(n, id) {
  const wasDay = dayDone(n);
  if (id && !actIsDone(n, id)) { state.daily[actKey(n, id)] = 1; addXP(20); }
  if (!id) state.daily[n] = 1;
  let html = "";
  if (!wasDay && dayDone(n)) {
    state.daily[n] = 1; addXP(50);
    html = `<div class="dc-unlock"><span class="kicker">Day ${n} · Module complete · +50 XP</span><p>${n < DAY_LIST.length ? `<b>Up next, Day ${n + 1}:</b> ${esc(dayTitle(n + 1))}.` : "That was the last day. You're ready for the exam."}</p>${n < DAY_LIST.length ? `<button class="btn amber" data-go="dday" data-arg="${n + 1}">Go to Day ${n + 1}</button>` : ""}</div>`;
  }
  scheduleSave();
  return html;
}
// buttons at the end of every activity
function actEndRow(n, id, repeatLabel) {
  const nx = nextAct(n, id), d = DUMP[n] || "all";
  return `<h2 class="dc-h2" style="margin-top:22px">Want to repeat it or go to Brain Dump mode?</h2>
  <div class="row">
    ${nx ? `<button class="btn primary" data-go="dact" data-arg="${actKey(n, nx.id)}">Next: ${esc(actTitle(n, nx))}</button>` : ""}
    <button class="btn${nx ? "" : " primary"}" id="rep">${repeatLabel}</button>
    <button class="btn amber" data-go="sprint" data-arg="${d}">Brain Dump mode${d !== "all" && SPRINT[d] ? ": " + esc(SPRINT[d].title) : ""}</button>
    <button class="btn ghost" data-go="dday" data-arg="${n}">Back to Day ${n}</button>
  </div>`;
}

// ---------- hub ----------
function daily() {
  const done = daysClosed(), nx = nextDay();
  app.innerHTML = `
  <button class="btn ghost sm" data-go="home" style="margin-top:18px">Back home</button>
  <div class="section-h"><h2>Daily Modules</h2><span class="muted">${done}/${DAY_LIST.length} days complete</span></div>
  <p class="muted dc-lead">Each study day is a module with a few short activities: a case file, sorting games and a 3-round quiz. Every day is open, so jump to whatever you need. Finishing every activity in a day checks it off.</p>
  <div class="mbar dc-prog" aria-hidden="true"><div style="width:${done / DAY_LIST.length * 100}%"></div></div>
  <div class="dc-path">
    ${DAY_LIST.map(([t, mode], i) => {
      const n = i + 1, ok = dayDone(n), open = dayUnlocked(n), D = DAYS[n];
      const acts = dayActs(n), fin = acts.filter(a => actIsDone(n, a.id)).length;
      const cls = ok ? "done" : open ? "open" : "locked";
      const status = ok ? `${CHECK} Complete` : open ? (D ? `${fin}/${acts.length} activities` : "Practice") : `${LOCK} Locked`;
      return `<button class="dc-day ${cls}${n === nx ? " next" : ""}" ${open ? `data-go="dday" data-arg="${n}"` : `disabled aria-disabled="true"`} aria-label="Day ${n}: ${esc(dayTitle(n))}. ${ok ? "Complete" : open ? "Open" : "Locked"}">
        <span class="dc-n">${n}</span>
        <span class="dc-t"><b>${esc(dayTitle(n))}</b><span class="sub">${D ? acts.map(a => ACT_LBL[a.type]).filter((v, j, arr) => arr.indexOf(v) === j).join(", ") + ` · ${acts.length} activities` : "Module coming. Practice quizzes for now"} · ${mode}</span></span>
        <span class="dc-s">${status}</span>
      </button>`;
    }).join("")}
  </div>`;
}

// ---------- one day's module page ----------
function dday(arg) {
  const n = +arg;
  if (!n || !dayUnlocked(n)) return daily();
  const D = DAYS[n];
  if (!D) return dayPractice(n);
  const acts = D.acts, fin = acts.filter(a => actIsDone(n, a.id)).length;
  const nx = nextAct(n, null), d = DUMP[n] || "all";
  app.innerHTML = `
  <section class="dc-wrap">
    <button class="btn ghost sm" data-go="daily" style="margin-top:18px">All days</button>
    <span class="kicker" style="display:block;margin-top:14px">Day ${n} · ${DAY_LIST[n - 1][1]}</span>
    <h1 class="dc-h1">${esc(D.title)}</h1>
    <p class="muted">${fin}/${acts.length} activities done. ${dayDone(n) ? (n < DAY_LIST.length ? `Day ${n} is checked off. Replay anything here for extra practice.` : "Every day is complete.") : `Finish all ${acts.length} to check off Day ${n}. Do them in any order.`}</p>
    <div class="mbar dc-prog" aria-hidden="true"><div style="width:${fin / acts.length * 100}%"></div></div>
    <div class="dc-path">
      ${acts.map((a, i) => {
        const ok = actIsDone(n, a.id);
        const sub2 = a.type === "case" ? `${a.file} · ${a.clues.length} clues` : a.type === "sort" ? `${a.buckets.length} buckets · ${a.items.length} items` : "Missed questions repeat until right";
        return `<button class="dc-day ${ok ? "done" : "open"}${nx && nx.id === a.id ? " next" : ""}" data-go="dact" data-arg="${actKey(n, a.id)}">
          <span class="dc-n">${i + 1}</span>
          <span class="dc-t"><b>${esc(actTitle(n, a))}</b><span class="sub">${ACT_LBL[a.type]} · ${esc(sub2)}</span></span>
          <span class="dc-s">${ok ? `${CHECK} Done` : "Open"}</span>
        </button>`;
      }).join("")}
    </div>
    <div class="row" style="margin-top:18px">
      ${nx ? `<button class="btn primary" data-go="dact" data-arg="${actKey(n, nx.id)}">Start: ${esc(actTitle(n, nx))}</button>` : ""}
      <button class="btn amber" data-go="sprint" data-arg="${d}">Brain Dump mode</button>
      ${markBtn(n)}
    </div>
  </section>`;
  wireMark(n, dday);
  const b = app.querySelector(".row .btn.primary"); if (b) b.focus({ preventScroll: true });
}

// route an activity: arg is "day.id"
function dact(arg) {
  const [ns, id] = String(arg).split(".");
  const n = +ns;
  if (!dayUnlocked(n) || !DAYS[n]) return daily();
  const a = DAYS[n].acts.find(x => x.id === id);
  if (!a) return dday(n);
  if (a.type === "case") return caseRun(n, a);
  if (a.type === "sort") return sortRun(n, a);
  const ch = CHAPTERS.find(c => c.id === a.chapter);
  return playRound(ch, { day: n, act: a.id });
}
// old links: dcase(n) opens the day module
function dcase(arg) { return String(arg).includes(".") ? dact(arg) : dday(arg); }

// ---------- sorting game ----------
function sortRun(n, a) {
  const queue = shuffle(a.items.map(([t, b, w]) => ({ t, b, w })));
  const total = queue.length, missed = [];
  let idx = 0, first = 0;
  const shell = inner => `<section class="dc-wrap"><div class="q-top"><span class="kicker">Day ${n} · Sorting game</span><button class="btn ghost sm" data-go="dday" data-arg="${n}">Quit</button></div><div class="dc-file"><span class="dc-tab">SORT</span>${inner}</div></section>`;
  function draw() {
    if (idx >= queue.length) return end();
    const it = queue[idx], firstPass = idx < total, left = queue.length - idx;
    let answered = false;
    app.innerHTML = shell(`
      <div class="dc-cluehead"><span class="kicker">${esc(a.title)} · ${firstPass ? `Item ${idx + 1} of ${total}` : "Back again. Get it right to finish"}</span><span class="muted" style="font-size:.85rem">${left} left</span></div>
      ${idx === 0 ? `<p class="muted">${esc(a.intro)}</p>` : ""}
      <div class="mbar" aria-hidden="true" style="margin:8px 0 14px"><div style="width:${Math.min(idx, total) / total * 100}%"></div></div>
      <div class="dc-sortcard" id="card">${esc(it.t)}</div>
      <div class="dc-buckets" id="bk" style="grid-template-columns:repeat(${Math.min(a.buckets.length, a.buckets.length > 5 ? 4 : a.buckets.length)},1fr)">${a.buckets.map((b, k) => `<button class="opt" data-k="${k}"><span class="k">${k + 1}</span><span>${esc(b)}</span></button>`).join("")}</div>
      <div id="fb"></div><div class="row" id="nx"></div>`);
    const btns = app.querySelectorAll("#bk .opt");
    const pick = b => {
      if (answered) return;
      answered = true;
      const k = +b.dataset.k, ok = k === it.b, why = it.w || a.why;
      btns.forEach(x => x.disabled = true);
      btns[it.b].classList.add("right");
      if (ok) { beep(true); addXP(3); if (firstPass) first++; }
      else {
        b.classList.add("wrong"); beep(false);
        if (firstPass) missed.push(it);
        queue.push(it);
        $("#card").classList.add("shake"); setTimeout(() => $("#card") && $("#card").classList.remove("shake"), 400);
      }
      $("#fb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><h3>${ok ? "Right." : `Not quite. It goes in ${esc(a.buckets[it.b])}.`}</h3><p>${esc(why)}</p>${ok ? "" : `<p class="hookline">It'll come back around until you get it.</p>`}</div>`;
      $("#nx").innerHTML = `<button class="btn primary" id="nb">Next</button>`;
      $("#nb").onclick = () => { idx++; draw(); };
      $("#nb").focus();
    };
    btns.forEach(b => b.onclick = () => pick(b));
    keyHandler = e => {
      if (!answered && /^[1-9]$/.test(e.key) && btns[+e.key - 1]) pick(btns[+e.key - 1]);
      else if (answered && e.key === "Enter" && document.activeElement.id !== "nb") { idx++; draw(); }
    };
  }
  function end() {
    keyHandler = null;
    const banner = actDone(n, a.id);
    app.innerHTML = shell(`<div class="dc-stamp">SORTED</div>
      <h1 class="dc-h1">Sorting done.</h1>
      <p>Every item landed in the right bucket. ${first}/${total} on the first try.</p>
      ${banner}
      ${missed.length ? `<div class="missed"><h3>Write these on a sticky note</h3><ul>${missed.map(m => `<li>${esc(m.t)} <b>${esc(a.buckets[m.b])}</b></li>`).join("")}</ul></div>` : ""}
      <div class="dc-how" style="grid-template-columns:1fr"><div><b>REMEMBER</b>${esc(a.why)}</div></div>
      ${actEndRow(n, a.id, "Repeat the sort")}`);
    $("#rep").onclick = () => sortRun(n, a);
    (app.querySelector(".row .btn.primary") || $("#rep")).focus();
  }
  draw();
}

// ---------- case player ----------
function caseRun(n, C) {
  let ci = 0, firstRight = 0, clueTotal = 0;
  const steps = ["Start", "Case", "Closed"];
  const bar = s => `<div class="dc-steps">${steps.map((t, i) => `<span class="${i < s ? "d" : i === s ? "n" : ""}">${t}</span>`).join("")}</div>`;
  const shell = (s, inner) => `<section class="dc-wrap"><div class="q-top">${bar(s)}<button class="btn ghost sm" data-go="dday" data-arg="${n}">Quit</button></div><div class="dc-file"><span class="dc-tab">${C.file}</span>${inner}</div></section>`;
  const startClues = () => { ci = 0; clue(); };

  function brief() {
    app.innerHTML = shell(-1, `
      <span class="kicker">Day ${n} · ${esc(dayTitle(n))}</span>
      <h1 class="dc-h1">${esc(C.title)}</h1>
      <p>${C.brief}</p>
      <div class="dc-how">${C.start ? `<div><b>START · 2 min</b>${esc(C.start.title)}. On a low-energy day, this alone is a win.</div>` : ""}<div><b>CASE</b>${C.clues.length} clues. Wrong answers stay until you get them.</div><div><b>CLOSE IT</b>Closing the case checks it off for Day ${n}. Then pick the next activity.</div></div>
      <div class="row">
        ${C.start ? `<button class="btn primary" id="goStart">Start the 2-minute start</button><button class="btn" id="goCase">Skip to the case</button>` : `<button class="btn primary" id="goCase">Open the case file</button>`}
      </div>`);
    if ($("#goStart")) $("#goStart").onclick = startCh;
    $("#goCase").onclick = startClues;
    ($("#goStart") || $("#goCase")).focus();
  }

  function startCh() {
    const s = C.start;
    const after = () => { $("#stDone").hidden = false; $("#toCase").onclick = startClues; $("#toCase").focus(); };
    const doneHTML = `<div class="row" id="stDone" hidden><button class="btn primary" id="toCase">Open the case file</button><button class="btn ghost" data-go="dday" data-arg="${n}">Minimum day: stop here</button></div>`;
    if (s.kind === "order") {
      app.innerHTML = shell(0, `<span class="kicker">Start · 2 minutes</span><h2 class="dc-h2">${esc(s.title)}</h2><p class="muted">${esc(s.text)}</p><div id="ord"></div><div id="fb"></div>${doneHTML}`);
      orderWidget($("#ord"), s, () => { $("#fb").innerHTML = `<div class="feedback good"><h3>Done. That's a win for today.</h3><p>${esc(s.items.join("  ·  "))}</p></div>`; after(); });
    } else if (s.kind === "masklab") {
      const seen = new Set();
      app.innerHTML = shell(0, `<span class="kicker">Start · 2 minutes</span><h2 class="dc-h2">${esc(s.title)}</h2><p class="muted">${esc(s.text)}</p>
        <div class="dc-lab"><div class="dc-pfx" id="px">/24</div><input type="range" min="24" max="30" value="24" id="sl" aria-label="Prefix length">
        <div class="dc-bits"><span class="muted">255.255.255.</span>${[128, 64, 32, 16, 8, 4, 2, 1].map((v, i) => `<span class="bt" id="b${i}" title="${v}">0</span>`).join("")}</div>
        <div class="dc-out"><div><b id="om"></b><span>Mask octet</span></div><div><b id="ob"></b><span>Block = 256 − mask</span></div><div><b id="oh"></b><span>Hosts = block − 2</span></div></div>
        <div class="dc-vis">${[24, 25, 26, 27, 28, 29, 30].map(k => `<span id="v${k}">/${k}</span>`).join("")}</div></div>
        <p class="muted" id="lh">Visited 1 of 7. Keep sliding.</p>${doneHTML}`);
      const upd = () => {
        const k = +$("#sl").value, c = sub(k); seen.add(k); $("#px").textContent = "/" + k;
        for (let i = 0; i < 8; i++) { const on = i < c.ones; $("#b" + i).className = "bt" + (on ? " on" : ""); $("#b" + i).textContent = on ? "1" : "0"; }
        $("#om").textContent = c.mask; $("#ob").textContent = c.blk; $("#oh").textContent = c.hosts; $("#v" + k).className = "y";
        if (seen.size < 7) $("#lh").textContent = `Visited ${seen.size} of 7. Keep sliding.`;
        else if ($("#stDone").hidden) { $("#lh").innerHTML = "<b>Lab complete. That's a win for today.</b> Notice: /26 gives mask 192 and block 64."; after(); }
      };
      $("#sl").addEventListener("input", upd); upd(); $("#sl").focus();
    }
  }

  function clue() {
    keyHandler = null;
    const c = C.clues[ci];
    let missed = false;
    const total = C.clues.length;
    const head = `<div class="dc-cluehead"><span class="kicker">Clue ${ci + 1} of ${total}</span>${c.lv ? `<span class="dc-lv ${c.lv === "BOSS" ? "boss" : c.lv === "GUIDED" ? "guided" : ""}">${c.lv}</span>` : ""}</div>`;
    const finish = expl => {
      keyHandler = null;
      clueTotal++; if (!missed) firstRight++;
      $("#fb").innerHTML = `<div class="feedback good"><h3>${missed ? "Got it." : "First try."}</h3><p>${expl}</p></div>`;
      $("#nx").innerHTML = `<button class="btn primary" id="nextClue">${ci < total - 1 ? "Next clue" : "Close the case"}</button>`;
      $("#nextClue").onclick = () => { if (ci < total - 1) { ci++; clue(); } else closed(); };
      $("#nextClue").focus();
    };
    const wrong = (msg, el) => { missed = true; if (el) { el.classList.add("shake"); setTimeout(() => el.classList.remove("shake"), 400); } $("#fb").innerHTML = `<div class="feedback bad"><h3>Not yet. Try again.</h3><p>${msg}</p></div>`; beep(false); };
    const evBox = tag => `<div class="dc-ev"><span class="dc-evl">EVIDENCE #${ci + 1} · ${tag}</span><p>${c.ev}</p></div>`;

    if (c.kind === "tower") {
      const tower = [7, 6, 5, 4, 3, 2, 1].map(l => `<div class="fl ${l === c.l ? "cur" : l > c.l ? "ok" : "dim"}"><span class="n">L${l}</span><span class="nm">${LN[l]}</span><span class="tg">${l > c.l ? "CLEARED" : l === c.l ? "PIP IS HERE" : ""}</span></div>`).join("");
      const units = ["Data", "Segment", "Packet", "Frame", "Bits"].map(u => `<span class="${u === c.u ? "on" : ""}">${u}</span>`).join("→");
      app.innerHTML = shell(1, `${head}<div class="dc-body"><div class="dc-tower">${tower}</div><div class="dc-right">
        ${evBox("FLOOR L" + c.l)}
        <h2 class="dc-q">${esc(c.q)}</h2><div class="opts" id="opts">${c.o.map((l, k) => `<button class="opt" data-l="${l}"><span class="k">${k + 1}</span><span>Layer ${l} (${LN[l]})</span></button>`).join("")}</div>
        <div id="fb"></div><div class="row" id="nx"></div><p class="dc-units">PDU right now: ${units}</p></div></div>`);
      const pick = b => {
        if (b.disabled) return;
        if (+b.dataset.l !== c.l) { b.classList.add("wrong"); b.disabled = true; return wrong("Look at the highlighted words on the evidence card.", b); }
        b.classList.add("right"); app.querySelectorAll("#opts .opt").forEach(x => x.disabled = true); beep(true); addXP(10);
        finish(c.f);
      };
      app.querySelectorAll("#opts .opt").forEach(b => b.onclick = () => pick(b));
      keyHandler = e => { const b = app.querySelectorAll("#opts .opt")[+e.key - 1]; if (/^[1-3]$/.test(e.key) && b) pick(b); };
    } else if (c.kind === "mcq") {
      const opts = shuffle(c.o.map((t, i) => ({ t, ok: i === 0 })));
      app.innerHTML = shell(1, `${head}${evBox("READ IT")}
        <h2 class="dc-q">${esc(c.q)}</h2><div class="opts" id="opts">${opts.map((o, k) => `<button class="opt" data-ok="${o.ok ? 1 : 0}"><span class="k">${k + 1}</span><span>${esc(o.t)}</span></button>`).join("")}</div>
        <div id="fb"></div><div class="row" id="nx"></div>`);
      const btns = app.querySelectorAll("#opts .opt");
      const pick = b => {
        if (b.disabled) return;
        if (b.dataset.ok !== "1") { b.classList.add("wrong"); b.disabled = true; return wrong("Re-read the bold words in the evidence and try another answer.", b); }
        b.classList.add("right"); btns.forEach(x => x.disabled = true); beep(true); addXP(10);
        finish(c.f);
      };
      btns.forEach(b => b.onclick = () => pick(b));
      keyHandler = e => { const b = btns[+e.key - 1]; if (/^[1-9]$/.test(e.key) && b) pick(b); };
    } else if (c.kind === "decode") {
      const PV = [128, 64, 32, 16, 8, 4, 2, 1];
      app.innerHTML = shell(1, `${head}${evBox("DECODE")}
        <div class="dc-board">${[...c.b].map((x, i) => `<div><span class="pv">${PV[i]}</span><button class="bit${x === "1" ? " one" : ""}" data-i="${i}" ${x === "1" ? "" : "disabled"} aria-label="Bit worth ${PV[i]}, ${x === "1" ? "on" : "off"}">${x}</button></div>`).join("")}</div>
        <p class="dc-sum" id="sm">Tap each lit 1 to collect its value.</p>
        <form class="type-row" id="tf"><input id="ti" inputmode="numeric" autocomplete="off" placeholder="What number is this?" aria-label="Decimal value" /><button class="btn primary">Check</button></form>
        <div id="fb"></div><div class="row" id="nx"></div>`);
      const got = [];
      app.querySelectorAll(".bit.one").forEach(b => b.onclick = () => { if (b.classList.contains("hit")) return; b.classList.add("hit"); got.push(PV[+b.dataset.i]); $("#sm").textContent = got.join(" + ") + " = ?"; });
      $("#tf").onsubmit = e => {
        e.preventDefault(); const v = $("#ti").value.trim(); if (!v) return;
        if (+v !== c.a) { $("#ti").select(); return wrong(`Add the place values above each lit 1${got.length ? "" : " (tap them to collect them)"}.`, $("#tf")); }
        $("#ti").disabled = true; beep(true); addXP(10); finish(c.f);
      };
      $("#ti").focus();
    } else if (c.kind === "encode") {
      const PV = [128, 64, 32, 16, 8, 4, 2, 1];
      app.innerHTML = shell(1, `${head}${evBox("ENCODE")}
        <div class="dc-board">${PV.map((v, i) => `<div><span class="pv">${v}</span><button class="bit tg" data-i="${i}" aria-pressed="false" aria-label="Bit worth ${v}">0</button></div>`).join("")}</div>
        <p class="dc-sum" id="sm">Total: <b>0</b> / ${c.target}</p><div id="fb"></div><div class="row" id="nx"></div>`);
      const bits = app.querySelectorAll(".bit.tg");
      bits.forEach(b => b.onclick = () => {
        const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); b.classList.toggle("on", on); b.textContent = on ? "1" : "0";
        let t = 0; bits.forEach(x => { if (x.classList.contains("on")) t += PV[+x.dataset.i]; });
        $("#sm").innerHTML = `Total: <b>${t}</b> / ${c.target}`;
        if (t > c.target) wrong("Too high. Turn a bit off. Take the biggest value that fits first."); else if ($("#fb").querySelector(".bad")) $("#fb").innerHTML = "";
        if (t === c.target) { bits.forEach(x => x.disabled = true); beep(true); addXP(10); finish(c.f); }
      });
      bits[0].focus();
    } else if (c.kind === "type") {
      app.innerHTML = shell(1, `${head}${evBox("TYPE IT")}
        <h2 class="dc-q">${esc(c.q)}</h2><form class="type-row" id="tf"><input id="ti" autocomplete="off" placeholder="Type your answer" aria-label="Your answer" /><button class="btn primary">Check</button></form>
        <div id="fb"></div><div class="row" id="nx"></div>`);
      $("#tf").onsubmit = e => {
        e.preventDefault(); const v = $("#ti").value.trim(); if (!v) return;
        if (!matches(v, c.a)) { $("#ti").select(); return wrong(c.hint, $("#tf")); }
        $("#ti").disabled = true; beep(true); addXP(15); finish(c.f);
      };
      $("#ti").focus();
    } else if (c.kind === "order") {
      app.innerHTML = shell(1, `${head}<h2 class="dc-h2">${esc(c.title)}</h2><p class="muted">${esc(c.text)}</p><div id="ord"></div><div id="fb"></div><div class="row" id="nx"></div>`);
      orderWidget($("#ord"), c, () => { addXP(15); finish("In order: <b>" + c.items.map(esc).join(" → ") + "</b>."); }, () => { missed = true; });
    } else if (c.kind === "subnet") {
      subnetCase(c, head, finish, wrong, () => { missed = true; });
    }
  }

  function subnetCase(c, head, finish, wrong, markMiss) {
    const k = sub(c.n), net = Math.floor(c.h / k.blk) * k.blk, bc = net + k.blk - 1;
    const A = [k.mask, k.blk, net, bc, k.hosts, net + 1, bc - 1];
    const LBL = ["Mask octet", "Block size", "Network", "Broadcast", "Usable hosts", "First usable", "Last usable"];
    const Qs = [`/${c.n} means what in the last mask octet?`, "What's the block size?", `Which network is .${c.h} in? (last octet)`, "What's the broadcast address? (last octet)", "How many usable hosts?", "What's the first usable host? (last octet)", "What's the last usable host? (last octet)"];
    const N = c.range ? 7 : 5, DOT = [2, 3, 5, 6];
    const bits = "1".repeat(k.ones) + "0".repeat(8 - k.ones);
    const sumOnes = [128, 64, 32, 16, 8, 4, 2, 1].slice(0, k.ones);
    const starts = []; for (let x = 0; x < 256; x += k.blk) starts.push(x);
    const near = starts.filter(x => x <= c.h).slice(-2).concat(starts.filter(x => x > c.h).slice(0, 1));
    const HINT = [
      `/${c.n} − 24 = <b>${k.ones} ones</b> in the last octet: <code>${bits}</code>. Add the place values of those 1s.`,
      `Block size = <b>256 − ${k.mask}</b>.`,
      `Count up by ${k.blk}: ${near.join(", ")}... Which one is at or just below <b>.${c.h}</b>?`,
      `Broadcast = <b>next network minus 1</b>. The next network after .${net} is .${net + k.blk}.`,
      `Hosts = <b>block − 2</b>, because the network and broadcast addresses can't go to devices.`,
      `First usable = <b>network + 1</b>. The network is .${net}.`,
      `Last usable = <b>broadcast − 1</b>. The broadcast is .${bc}.`
    ];
    const METHOD = ["Slash minus 24 tells you how many 1s are in the last octet. Add their place values.", "256 minus the mask.", "Count up from 0 by the block size and stop at or below the host number.", "Take the next network and subtract 1.", "Block size minus 2.", "Network plus 1.", "Broadcast minus 1."];
    const WHY = [
      `${k.ones} ones = ${sumOnes.join(" + ")} = <b>${k.mask}</b>.`,
      `256 − ${k.mask} = <b>${k.blk}</b>.`,
      `${near.join(", ")}: .${c.h} falls in the block that starts at <b>.${net}</b>.`,
      `Next network .${net + k.blk} − 1 = <b>.${bc}</b>.`,
      `${k.blk} − 2 = <b>${k.hosts}</b> usable hosts.`,
      `.${net} + 1 = <b>.${net + 1}</b>.`,
      `.${bc} − 1 = <b>.${bc - 1}</b>.`
    ];
    let si = 0, misses = 0, showHint = c.lv === "GUIDED";
    function draw() {
      const cnt = 256 / k.blk;
      const segs = si >= 2 ? Array.from({ length: cnt }, (_, i) => `<div class="seg${si >= 3 && i * k.blk === net ? " net" : ""}" style="width:${100 / cnt}%"></div>`).join("") : `<div class="seg" style="width:100%"></div>`;
      app.innerHTML = shell(1, `${head}
        <div class="dc-ev"><span class="dc-evl">DEVICE LOG #${ci + 1} · FIND ITS ${c.range ? "RANGE" : "SUBNET"}</span><p>${esc(c.story)} Address: <code>${c.ip}/${c.n}</code></p></div>
        <div class="dc-track" style="grid-template-columns:repeat(${N},1fr)">${LBL.slice(0, N).map((l, i) => `<div class="${i < si ? "dn" : i === si ? "cur" : ""}"><span>${l}</span><b>${i < si ? (DOT.includes(i) ? "." : "") + A[i] : "?"}</b></div>`).join("")}</div>
        <div class="dc-street"><div class="bar">${segs}</div><div class="mk" style="left:${(c.h + 0.5) / 256 * 100}%">.${c.h}</div><div class="ends"><span>.0</span><span>last octet</span><span>.255</span></div></div>
        ${si < N ? `<h2 class="dc-q">Step ${si + 1} of ${N} · ${esc(Qs[si])}</h2>
        <div id="hint">${showHint ? `<div class="dc-hint">${HINT[si]}</div>` : c.lv === "HINT ON TAP" ? `<button class="btn ghost sm" id="hb">Hint</button>` : ""}</div>
        <form class="type-row" id="tf"><input id="ti" inputmode="numeric" autocomplete="off" placeholder="Type a number" aria-label="${LBL[si]}" /><button class="btn primary">Check</button></form>` : ""}
        <div id="fb"></div><div class="row" id="nx"></div>`);
      if (si >= N) return finish(`<b>${c.ip}/${c.n}</b> is in network <b>.${net}</b>, broadcast <b>.${bc}</b>, with <b>${k.hosts}</b> usable hosts${c.range ? ` from <b>.${net + 1}</b> to <b>.${bc - 1}</b>` : ""}.`);
      if ($("#hb")) $("#hb").onclick = () => { showHint = true; $("#hint").innerHTML = `<div class="dc-hint">${HINT[si]}</div>`; $("#ti").focus(); };
      $("#tf").onsubmit = e => {
        e.preventDefault(); const raw = $("#ti").value.trim(); if (!raw) return;
        const v = +raw.split(".").pop();
        if (v !== A[si]) {
          misses++; markMiss(); $("#ti").select();
          if (c.lv === "BOSS") return wrong(misses === 1 ? `Method: ${METHOD[si]}` : HINT[si], $("#tf"));
          showHint = true; $("#hint").innerHTML = `<div class="dc-hint">${HINT[si]}</div>`;
          return wrong("Use the hint above and try again.", $("#tf"));
        }
        beep(true); addXP(5);
        $("#ti").disabled = true;
        $("#fb").innerHTML = `<div class="feedback good"><h3>Step ${si + 1} done.</h3><p>Why: ${WHY[si]}</p></div>`;
        $("#nx").innerHTML = `<button class="btn primary" id="ns">${si < N - 1 ? "Next step" : "Trace it"}</button>`;
        $("#ns").onclick = () => { si++; misses = 0; showHint = c.lv === "GUIDED"; draw(); };
        $("#ns").focus();
      };
      $("#ti").focus();
    }
    draw();
  }

  function closed() {
    const banner = actDone(n, C.id);
    app.innerHTML = shell(2, `<div class="dc-stamp">CASE CLOSED</div>
      <p>${C.closed}</p>
      ${banner}
      <div class="dc-how"><div><b>FIRST-TRY CLUES</b><span class="dc-score">${firstRight}/${clueTotal}</span></div><div style="grid-column:span 2"><b>REMEMBER</b>${C.recap.map(esc).join("<br>")}</div></div>
      ${actEndRow(n, C.id, "Repeat the case")}`);
    $("#rep").onclick = () => caseRun(n, C);
    (app.querySelector(".row .btn.primary") || $("#rep")).focus();
  }
  brief();
}

// tap-in-order widget used by start chapters and "explain it back"
function orderWidget(el, s, onDone, onMiss) {
  const pool = shuffle(s.items.map((t, i) => ({ t, i })));
  let nx = 0;
  el.innerHTML = `<div class="slots${s.labels ? " labeled" : ""}">${s.items.map((_, i) => `<div class="slot" id="os${i}"${s.labels ? ` data-label="${esc(s.labels[i])}"` : ""}><span class="v"></span></div>`).join("")}</div>
    <div class="chips" id="oc">${pool.map(p => `<button class="chip" data-i="${p.i}">${esc(p.t)}</button>`).join("")}</div><p class="muted dc-ohint" id="oh"></p>`;
  el.querySelectorAll(".chip").forEach(b => b.onclick = () => {
    if (+b.dataset.i !== nx) { b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); $("#oh", el).textContent = s.hint; beep(false); if (onMiss) onMiss(); return; }
    b.remove(); $("#os" + nx, el).classList.add("filled"); $("#os" + nx + " .v", el).textContent = s.items[nx]; nx++; beep(true);
    if (nx === s.items.length) { $("#oc", el).remove(); $("#oh", el).textContent = ""; onDone(); }
  });
}

// days without a module yet: practice the matching chapters
function dayPractice(n) {
  const [t] = DAY_LIST[n - 1];
  const chs = dayChapters(n);
  app.innerHTML = `
  <article class="story">
    <button class="btn ghost sm back" data-go="daily">Back to all days</button>
    <span class="kicker">Day ${n} · Unlocked</span>
    <h1>${esc(t)}</h1>
    <div class="scene">${PIP.replace("CLS", "avatar")}<p>This day's module is still being written. Until it's ready, practice the chapters that cover today's topic. Finishing any of their 3-round quizzes checks off Day ${n}.</p></div>
    <div class="side-grid" style="margin-top:16px">
      ${chs.length ? chs.map(c => `<button class="side" data-dayq="${c.id}"><h3>${esc(c.title)}</h3><span class="sub">${esc(c.place)}</span><span class="meta"><span>3-round quiz</span><span class="stars">${stars(state.stars[c.id] || 0)}</span></span></button>`).join("")
        : `<p class="muted">No chapter matches this day yet. Use a Lightning Round or the Brain Dump Sprint for now.</p>`}
    </div>
  </article>`;
  app.querySelectorAll("[data-dayq]").forEach(b => b.onclick = () => playRound(CHAPTERS.find(c => c.id === b.dataset.dayq), { day: n }));
  app.querySelector(".story").insertAdjacentHTML("beforeend", `<div class="row" style="margin-top:18px">${markBtn(n)}</div>`);
  wireMark(n, dayPractice);
}
// "I already did this day" toggle: checks the whole day off (or undoes it)
function markBtn(n) {
  return `<button class="btn ghost" id="markDay">${dayDone(n) ? `Unmark Day ${n}` : `Mark Day ${n} as done`}</button>`;
}
function wireMark(n, redraw) {
  const b = $("#markDay"); if (!b) return;
  b.onclick = () => {
    if (dayDone(n)) { delete state.daily[n]; dayActs(n).forEach(a => delete state.daily[actKey(n, a.id)]); }
    else { state.daily[n] = 1; dayActs(n).forEach(a => state.daily[actKey(n, a.id)] = 1); }
    scheduleSave(); redraw(n);
  };
}
