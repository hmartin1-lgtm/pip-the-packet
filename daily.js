// Packet Quest: Daily Cases. One case per study day, each unlocks the next.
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

const LN = { 7: "Application", 6: "Presentation", 5: "Session", 4: "Transport", 3: "Network", 2: "Data Link", 1: "Physical" };
const sub = n => { const blk = 2 ** (32 - n); return { mask: 256 - blk, blk, hosts: blk - 2, ones: n - 24 }; };

const CASES = {
  1: {
    title: "The Case of the Vanishing Webpage", file: "CASE FILE 001", quiz: "osi",
    brief: "It's 7:42pm. A student types a website into their browser and gets nothing. You're the detective on duty. Follow the request down all 7 floors of the OSI building and find where it disappeared.",
    start: { kind: "order", title: "Write the floor directory", text: "Before you go in, put the 7 OSI layers in order from the top floor (Layer 7) to the ground floor (Layer 1). Mnemonic: All People Seem To Need Data Processing.",
      items: [7, 6, 5, 4, 3, 2, 1].map(n => LN[n]), labels: [7, 6, 5, 4, 3, 2, 1].map(n => "L" + n), hint: "Top to bottom: All People Seem To Need Data Processing." },
    clues: [
      { l: 7, u: "Data", ev: "Browser history shows <code>GET https://campusportal.edu</code> at 7:42pm. The browser <b>made the HTTP request</b>.", q: "Which layer creates requests like HTTP?", o: [7, 4, 2], f: "HTTP, DNS and SMTP live at <b>Application</b>. The request was made. Floor cleared." },
      { l: 6, u: "Data", ev: "The padlock icon proves the request was <b>encrypted with TLS</b> before it left.", q: "Which layer handles encryption and formatting?", o: [3, 6, 1], f: "Encryption and formatting happen at <b>Presentation</b>. Floor cleared." },
      { l: 5, u: "Data", ev: "Logs show a <b>conversation with the server was opened</b> and is waiting for a reply.", q: "Which layer starts and stops conversations?", o: [2, 7, 5], f: "Opening and closing conversations is <b>Session</b>. Floor cleared." },
      { l: 4, u: "Segment", ev: "TCP stamped <b>destination port 443</b> on the data. It's now called a segment.", q: "Ports, TCP and UDP belong to which layer?", o: [4, 3, 6], f: "Ports and TCP/UDP mean <b>Transport</b>. Its PDU is the <b>segment</b>. Floor cleared." },
      { l: 3, u: "Packet", ev: "Source IP <code>192.168.1.10</code> and the server's <b>IP address</b> were added. It's now a packet.", q: "IP addresses and routers live on which layer?", o: [2, 3, 4], f: "IP addresses and routers are <b>Network</b>. PDU: <b>packet</b>. Floor cleared." },
      { l: 2, u: "Frame", ev: "The laptop's <b>MAC address</b> <code>AA:BB:CC:11:22:33</code> was added. The frame is ready for the switch.", q: "MAC addresses and switches work at which layer?", o: [1, 3, 2], f: "MACs and switches are <b>Data Link</b>. Switch = 2, router = 3. Floor cleared." },
      { l: 1, u: "Bits", ev: "Under the desk: the Ethernet <b>cable is unplugged</b>. Link light OFF. No bits are leaving.", q: "Cables, signals and link lights are which layer?", o: [1, 2, 4], f: "Cables and signals are <b>Physical</b>. You found the culprit." }
    ].map(c => ({ kind: "tower", ...c })),
    closed: "<b>Layer 1 (Physical) did it.</b> The cable under the desk was unplugged, so no bits ever left the laptop. Plugging it back in brings the webpage back. Exam tip: troubleshoot bottom up. Check the cable and link light first.",
    recap: ["Layer 7 Application is the top, Layer 1 Physical is the bottom.", "Going down, the PDU changes: Data, Segment, Packet, Frame, Bits.", "Switch = Layer 2 (MAC). Router = Layer 3 (IP). Ports and TCP/UDP = Layer 4."]
  },
  2: {
    title: "The Case of the Locked Server Room", file: "CASE FILE 002", quiz: "bin",
    brief: "The unplugged cable from Case 001 was a distraction. Someone changed the server room keypad overnight. It only takes decimal numbers, but every note left behind is written in binary. Crack the notes to get through the door.",
    start: { kind: "order", title: "Build the keypad", text: "Each of the 8 bits in a byte has a place value. Tap them in order from left to right, starting with the biggest. Trick: start at 1 on the right and keep doubling.",
      items: ["128", "64", "32", "16", "8", "4", "2", "1"], hint: "The biggest value in a byte is 128. Each one after it is half." },
    clues: [
      { kind: "decode", b: "00000001", a: 1, ev: "A sticky note on the keypad. Only <b>the last bit</b> is lit.", f: "Only the 1s place is on, so it's <b>1</b>. Every byte is built this way." },
      { kind: "decode", b: "00001010", a: 10, ev: "Scratched into the desk: <b>two bits</b> lit near the right end.", f: "8 + 2 = <b>10</b>. Just add the place values of the lit bits." },
      { kind: "decode", b: "11000000", a: 192, ev: "Written on a coffee cup: the <b>two biggest</b> bits are on.", f: "128 + 64 = <b>192</b>. You'll see 192 everywhere in private IP addresses." },
      { kind: "decode", b: "10101000", a: 168, ev: "A torn receipt in the trash. Every <b>other</b> bit is lit on the left side.", f: "128 + 32 + 8 = <b>168</b>. Remember 192 and 168? Hold on to them." },
      { kind: "decode", b: "11111111", a: 255, ev: "Every light on the keypad panel is <b>on</b>.", f: "All 8 bits on = <b>255</b>, the biggest number a byte can hold. That's why IP octets stop at 255." },
      { kind: "encode", target: 100, ev: "The keypad flashes: <b>ENTER 100 IN BINARY</b>. Tap bits on and off until the total hits 100.", f: "64 + 32 + 4 = 100, which is <b>01100100</b>. Trick: take the biggest value that fits, then keep going right." },
      { kind: "type", ev: "The final lock shows an <b>IP address in binary</b>: <code>11000000.10101000.00000001.00001010</code>. You've already cracked every one of these octets.", q: "Type the door code in dotted decimal.", a: "192.168.1.10", hint: "Each octet is one byte you already decoded: 192, 168, 1, 10.", f: "It's <b>192.168.1.10</b>, the same laptop from Case 001. Each octet is just one byte." }
    ],
    closed: "<b>Door code: 192.168.1.10.</b> The keypad clicks and the server room opens.",
    recap: ["128 64 32 16 8 4 2 1 are the place values in a byte.", "Binary to decimal: add the lit bits. Decimal to binary: take the biggest value that fits, then move right.", "255 = all bits on, the highest value an IP octet can hold. Tomorrow: /24 means 24 ones."]
  },
  3: {
    title: "The Case of the Phantom Device", file: "CASE FILE 003", quiz: "subnet",
    brief: "You got into the server room. Now the logs show a device nobody recognizes, hiding somewhere on the network. To trace it, work out which subnet each suspect lives in. This time you type every answer, and each step shows you why it's right, so you can explain the method back.",
    start: { kind: "masklab", title: "The Mask lab", text: "Drag the slider through every prefix from /24 to /30. Watch the 1s fill in from the left. Each new 1 cuts the block size in half." },
    clues: [
      { kind: "subnet", ip: "192.168.1.10", n: 26, h: 10, lv: "GUIDED", story: "Suspect 1 is the laptop from Case 001. Hints are on for every step." },
      { kind: "subnet", ip: "192.168.1.130", n: 26, h: 130, lv: "GUIDED", story: "Suspect 2 is a printer on the same /26. Same mask, but a different block." },
      { kind: "subnet", ip: "10.0.0.77", n: 27, h: 77, lv: "HINT ON TAP", story: "Suspect 3 is a security camera. The prefix is now /27. Tap Hint if you're stuck. A wrong answer shows it for you." },
      { kind: "subnet", ip: "172.16.5.200", n: 28, h: 200, lv: "HINT ON TAP", story: "Suspect 4 is a smart TV in the lobby. The blocks get smaller at /28." },
      { kind: "subnet", ip: "192.168.50.45", n: 29, h: 45, lv: "BOSS", story: "The phantom device. No hint button. Miss a step and you get the method, miss it again and you get the step." },
      { kind: "order", title: "Explain the method back", text: "Prove it clicked. Put the 4 subnetting steps in order.", items: ["Find the mask octet from the slash", "Block size = 256 minus the mask", "Count up by the block size to find the network", "Broadcast = next network minus 1"], hint: "Mask first, then block size, then count up, then broadcast." }
    ],
    closed: "<b>Phantom found at 192.168.50.40/29.</b> Network .40, broadcast .47, 6 usable hosts.",
    recap: ["Mask octet from the slash: /26 = 2 ones = 192.", "Block size = 256 minus the mask.", "Count up by the block size to find the network. Broadcast = next network minus 1. Hosts = block minus 2."]
  }
};

// ---------- unlock rules ----------
const dayDone = n => !!state.daily[n];
const dayUnlocked = n => n <= 3 || dayDone(n - 1);
const nextDay = () => { for (let n = 1; n <= DAY_LIST.length; n++) if (!dayDone(n) && dayUnlocked(n)) return n; return DAY_LIST.length; };
const dayChapters = n => CHAPTERS.filter(c => c.region !== "daily" && new RegExp(`\\bDay ${n}\\b|\\+ ${n}\\b`).test(c.day));
const LOCK = '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

// ---------- hub ----------
function daily() {
  const done = DAY_LIST.filter((_, i) => dayDone(i + 1)).length;
  const nx = nextDay();
  app.innerHTML = `
  <button class="btn ghost sm" data-go="home" style="margin-top:18px">Back home</button>
  <div class="section-h"><h2>Daily Cases</h2><span class="muted">${done}/${DAY_LIST.length} cases closed</span></div>
  <p class="muted dc-lead">One case per study day. Close a case and finish its 3-round quiz to unlock the next day. Days 1 to 3 are open now.</p>
  <div class="mbar dc-prog" aria-hidden="true"><div style="width:${done / DAY_LIST.length * 100}%"></div></div>
  <div class="dc-path">
    ${DAY_LIST.map(([t, mode], i) => {
      const n = i + 1, ok = dayDone(n), open = dayUnlocked(n), built = !!CASES[n];
      const cls = ok ? "done" : open ? "open" : "locked";
      const status = ok ? `${CHECK} Closed` : open ? (built ? "Open" : "Practice") : `${LOCK} Locked`;
      return `<button class="dc-day ${cls}${n === nx ? " next" : ""}" ${open ? `data-go="dcase" data-arg="${n}"` : `disabled aria-disabled="true"`} aria-label="Day ${n}: ${esc(t)}. ${ok ? "Closed" : open ? "Open" : "Locked"}">
        <span class="dc-n">${n}</span>
        <span class="dc-t"><b>${esc(CASES[n] ? CASES[n].title : t)}</b><span class="sub">${CASES[n] ? esc(t) : "Case file coming. Practice quizzes for now"} · ${mode}</span></span>
        <span class="dc-s">${status}</span>
      </button>`;
    }).join("")}
  </div>`;
}

// ---------- case player ----------
function dcase(arg) {
  const n = +arg;
  if (!dayUnlocked(n)) return daily();
  const C = CASES[n];
  if (!C) return dayPractice(n);
  let stage = -1, ci = 0, firstRight = 0, clueTotal = 0;
  const steps = ["Start", "Case", "Quiz"];
  const bar = s => `<div class="dc-steps">${steps.map((t, i) => `<span class="${i < s ? "d" : i === s ? "n" : ""}">${t}</span>`).join("")}</div>`;
  const shell = (s, inner) => `<section class="dc-wrap"><div class="q-top">${bar(s)}<button class="btn ghost sm" data-go="daily">Quit</button></div><div class="dc-file"><span class="dc-tab">${C.file}</span>${inner}</div></section>`;

  function brief() {
    app.innerHTML = shell(-1, `
      <span class="kicker">Day ${n} · ${esc(DAY_LIST[n - 1][0])}</span>
      <h1 class="dc-h1">${esc(C.title)}</h1>
      <p>${C.brief}</p>
      <div class="dc-how"><div><b>START · 2 min</b>${esc(C.start.title)}. On a low-energy day, this alone counts.</div><div><b>CASE</b>${C.clues.length} clues. Wrong answers stay until you get them.</div><div><b>QUIZ</b>3 rounds. Missed questions repeat until right. Finishing unlocks Day ${n + 1}.</div></div>
      <div class="row">
        <button class="btn primary" id="goStart">Start the 2-minute start</button>
        <button class="btn" id="goCase">Skip to the case</button>
        ${dayDone(n) ? `<button class="btn ghost" id="goQuiz">Jump to the quiz</button>` : ""}
      </div>`);
    $("#goStart").onclick = startCh; $("#goCase").onclick = () => { ci = 0; clue(); };
    if ($("#goQuiz")) $("#goQuiz").onclick = quiz;
    $("#goStart").focus();
  }

  function startCh() {
    const s = C.start;
    const after = () => {
      $("#stDone").hidden = false;
      $("#toCase").onclick = () => { ci = 0; clue(); };
      $("#toCase").focus();
    };
    const doneHTML = `<div class="row" id="stDone" hidden><button class="btn primary" id="toCase">Open the case file</button><button class="btn ghost" data-go="daily">Minimum day: stop here</button></div>`;
    if (s.kind === "order") {
      app.innerHTML = shell(0, `<span class="kicker">Start · 2 minutes</span><h2 class="dc-h2">${esc(s.title)}</h2><p class="muted">${esc(s.text)}</p><div id="ord"></div><div id="fb"></div>${doneHTML}`);
      orderWidget($("#ord"), s, () => { $("#fb").innerHTML = `<div class="feedback good"><h3>Done. Today counts.</h3><p>${esc(s.items.join("  ·  "))}</p></div>`; after(); });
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
        else if ($("#stDone").hidden) { $("#lh").innerHTML = "<b>Lab complete. Today counts.</b> Notice: /26 gives mask 192 and block 64. You learned 192 yesterday."; after(); }
      };
      $("#sl").addEventListener("input", upd); upd(); $("#sl").focus();
    }
  }

  function clue() {
    stage = 1;
    const c = C.clues[ci];
    let missed = false, hintOn = false, hintBtn = true;
    const total = C.clues.length;
    const head = `<div class="dc-cluehead"><span class="kicker">Clue ${ci + 1} of ${total}</span>${c.lv ? `<span class="dc-lv ${c.lv === "BOSS" ? "boss" : c.lv === "GUIDED" ? "guided" : ""}">${c.lv}</span>` : ""}</div>`;
    const finish = expl => {
      clueTotal++; if (!missed) firstRight++;
      $("#fb").innerHTML = `<div class="feedback good"><h3>${missed ? "Got it." : "First try."}</h3><p>${expl}</p></div>`;
      $("#nx").innerHTML = `<button class="btn primary" id="nextClue">${ci < total - 1 ? "Next clue" : "Close the case"}</button>`;
      $("#nextClue").onclick = () => { if (ci < total - 1) { ci++; clue(); } else closed(); };
      $("#nextClue").focus();
    };
    const wrong = (msg, el) => { missed = true; if (el) { el.classList.add("shake"); setTimeout(() => el.classList.remove("shake"), 400); } $("#fb").innerHTML = `<div class="feedback bad"><h3>Not yet. Try again.</h3><p>${msg}</p></div>`; beep(false); };

    if (c.kind === "tower") {
      const tower = [7, 6, 5, 4, 3, 2, 1].map(l => `<div class="fl ${l === c.l ? "cur" : l > c.l ? "ok" : "dim"}"><span class="n">L${l}</span><span class="nm">${LN[l]}</span><span class="tg">${l > c.l ? "CLEARED" : l === c.l ? "PIP IS HERE" : ""}</span></div>`).join("");
      const units = ["Data", "Segment", "Packet", "Frame", "Bits"].map(u => `<span class="${u === c.u ? "on" : ""}">${u}</span>`).join("→");
      app.innerHTML = shell(1, `${head}<div class="dc-body"><div class="dc-tower">${tower}</div><div class="dc-right">
        <div class="dc-ev"><span class="dc-evl">EVIDENCE #${ci + 1} · FLOOR L${c.l}</span><p>${c.ev}</p></div>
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
    } else if (c.kind === "decode") {
      const PV = [128, 64, 32, 16, 8, 4, 2, 1];
      app.innerHTML = shell(1, `${head}<div class="dc-ev"><span class="dc-evl">EVIDENCE #${ci + 1} · DECODE</span><p>${c.ev}</p></div>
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
      app.innerHTML = shell(1, `${head}<div class="dc-ev"><span class="dc-evl">EVIDENCE #${ci + 1} · ENCODE</span><p>${c.ev}</p></div>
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
      app.innerHTML = shell(1, `${head}<div class="dc-ev"><span class="dc-evl">EVIDENCE #${ci + 1} · FINAL LOCK</span><p>${c.ev}</p></div>
        <h2 class="dc-q">${esc(c.q)}</h2><form class="type-row" id="tf"><input id="ti" autocomplete="off" placeholder="Type the code" aria-label="Your answer" /><button class="btn primary">Check</button></form>
        <div id="fb"></div><div class="row" id="nx"></div>`);
      $("#tf").onsubmit = e => {
        e.preventDefault(); const v = $("#ti").value.trim(); if (!v) return;
        if (v.replace(/\s/g, "") !== c.a) { $("#ti").select(); return wrong(c.hint, $("#tf")); }
        $("#ti").disabled = true; beep(true); addXP(15); finish(c.f);
      };
      $("#ti").focus();
    } else if (c.kind === "order") {
      app.innerHTML = shell(1, `${head}<h2 class="dc-h2">${esc(c.title)}</h2><p class="muted">${esc(c.text)}</p><div id="ord"></div><div id="fb"></div><div class="row" id="nx"></div>`);
      orderWidget($("#ord"), c, () => { addXP(15); finish("That's the whole method: <b>" + c.items.map(esc).join(" → ") + "</b>."); }, () => { missed = true; });
    } else if (c.kind === "subnet") {
      subnetCase(c, head, finish, wrong, () => { missed = true; });
    }
  }

  function subnetCase(c, head, finish, wrong, markMiss) {
    const k = sub(c.n), net = Math.floor(c.h / k.blk) * k.blk, A = [k.mask, k.blk, net, net + k.blk - 1, k.hosts];
    const LBL = ["Mask octet", "Block size", "Network", "Broadcast", "Usable hosts"];
    const Qs = [`/${c.n} means what in the last mask octet?`, "What's the block size?", `Which network is .${c.h} in? (last octet)`, "What's the broadcast address? (last octet)", "How many usable hosts?"];
    const bits = "1".repeat(k.ones) + "0".repeat(8 - k.ones);
    const sumOnes = [128, 64, 32, 16, 8, 4, 2, 1].slice(0, k.ones);
    const starts = []; for (let x = 0; x < 256; x += k.blk) starts.push(x);
    const near = starts.filter(x => x <= c.h).slice(-2).concat(starts.filter(x => x > c.h).slice(0, 1));
    const HINT = [
      `/${c.n} − 24 = <b>${k.ones} ones</b> in the last octet: <code>${bits}</code>. Add the place values of those 1s.`,
      `Block size = <b>256 − ${k.mask}</b>.`,
      `Count up by ${k.blk}: ${near.join(", ")}... Which one is at or just below <b>.${c.h}</b>?`,
      `Broadcast = <b>next network minus 1</b>. The next network after .${net} is .${net + k.blk}.`,
      `Hosts = <b>block − 2</b>, because the network and broadcast addresses can't go to devices.`
    ];
    const METHOD = ["Slash minus 24 tells you how many 1s are in the last octet. Add their place values.", "256 minus the mask.", "Count up from 0 by the block size and stop at or below the host number.", "Take the next network and subtract 1.", "Block size minus 2."];
    const WHY = [
      `${k.ones} ones = ${sumOnes.join(" + ")} = <b>${k.mask}</b>.`,
      `256 − ${k.mask} = <b>${k.blk}</b>.`,
      `${near.join(", ")}: .${c.h} falls in the block that starts at <b>.${net}</b>.`,
      `Next network .${net + k.blk} − 1 = <b>.${net + k.blk - 1}</b>.`,
      `${k.blk} − 2 = <b>${k.hosts}</b> usable hosts.`
    ];
    let si = 0, misses = 0, showHint = c.lv === "GUIDED";
    function draw() {
      const cnt = 256 / k.blk;
      const segs = si >= 2 ? Array.from({ length: cnt }, (_, i) => `<div class="seg${si >= 3 && i * k.blk === net ? " net" : ""}" style="width:${100 / cnt}%"></div>`).join("") : `<div class="seg" style="width:100%"></div>`;
      app.innerHTML = shell(1, `${head}
        <div class="dc-ev"><span class="dc-evl">DEVICE LOG #${ci + 1} · FIND ITS SUBNET</span><p>${esc(c.story)} Address: <code>${c.ip}/${c.n}</code></p></div>
        <div class="dc-track">${LBL.map((l, i) => `<div class="${i < si ? "dn" : i === si ? "cur" : ""}"><span>${l}</span><b>${i < si ? (i === 2 || i === 3 ? "." : "") + A[i] : "?"}</b></div>`).join("")}</div>
        <div class="dc-street"><div class="bar">${segs}</div><div class="mk" style="left:${(c.h + 0.5) / 256 * 100}%">.${c.h}</div><div class="ends"><span>.0</span><span>last octet</span><span>.255</span></div></div>
        ${si < 5 ? `<h2 class="dc-q">Step ${si + 1} of 5 · ${esc(Qs[si])}</h2>
        <div id="hint">${showHint ? `<div class="dc-hint">${HINT[si]}</div>` : c.lv === "HINT ON TAP" ? `<button class="btn ghost sm" id="hb">Hint</button>` : ""}</div>
        <form class="type-row" id="tf"><input id="ti" inputmode="numeric" autocomplete="off" placeholder="Type a number" aria-label="${LBL[si]}" /><button class="btn primary">Check</button></form>` : ""}
        <div id="fb"></div><div class="row" id="nx"></div>`);
      if (si >= 5) return finish(`<b>${c.ip}/${c.n}</b> is in network <b>.${net}</b>, broadcast <b>.${net + k.blk - 1}</b>, with <b>${k.hosts}</b> usable hosts.${c.lv === "BOSS" ? " You found the phantom." : ""}`);
      if ($("#hb")) $("#hb").onclick = () => { showHint = true; $("#hint").innerHTML = `<div class="dc-hint">${HINT[si]}</div>`; $("#ti").focus(); };
      $("#tf").onsubmit = e => {
        e.preventDefault(); const raw = $("#ti").value.trim(); if (!raw) return;
        const v = +raw.split(".").pop();
        if (v !== A[si]) {
          misses++; markMiss(); $("#ti").select();
          if (c.lv === "BOSS") {
            const msg = misses === 1 ? `Method: ${METHOD[si]}` : HINT[si];
            return wrong(msg, $("#tf"));
          }
          showHint = true; $("#hint").innerHTML = `<div class="dc-hint">${HINT[si]}</div>`;
          return wrong("Use the hint above and try again.", $("#tf"));
        }
        beep(true); addXP(5);
        $("#ti").disabled = true;
        $("#fb").innerHTML = `<div class="feedback good"><h3>Step ${si + 1} done.</h3><p>Why: ${WHY[si]}</p></div>`;
        $("#nx").innerHTML = `<button class="btn primary" id="ns">${si < 4 ? "Next step" : "Trace it"}</button>`;
        $("#ns").onclick = () => { si++; misses = 0; showHint = c.lv === "GUIDED"; draw(); };
        $("#ns").focus();
      };
      $("#ti").focus();
    }
    draw();
  }

  function closed() {
    stage = 2;
    app.innerHTML = shell(2, `<div class="dc-stamp">CASE CLOSED</div>
      <p>${C.closed}</p>
      <div class="dc-how"><div><b>FIRST-TRY CLUES</b><span class="dc-score">${firstRight}/${clueTotal}</span></div><div><b>REMEMBER</b>${C.recap.map(esc).join("<br>")}</div></div>
      <h2 class="dc-h2">Last step: the 3-round quiz</h2>
      <p class="muted">Missed questions keep coming back until you get them right. ${dayDone(n) ? "" : `Finish it to unlock Day ${n + 1}.`}</p>
      <div class="row"><button class="btn primary" id="goQuiz">Start the quiz</button><button class="btn ghost" data-go="daily">Stop for now</button></div>`);
    $("#goQuiz").onclick = quiz; $("#goQuiz").focus();
    scheduleSave();
  }
  function quiz() { playRound(CHAPTERS.find(x => x.id === C.quiz), { day: n }); }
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

// days without a case file yet: practice the matching chapters
function dayPractice(n) {
  const [t] = DAY_LIST[n - 1];
  const chs = dayChapters(n);
  app.innerHTML = `
  <article class="story">
    <button class="btn ghost sm back" data-go="daily">Back to Daily Cases</button>
    <span class="kicker">Day ${n} · Unlocked</span>
    <h1>${esc(t)}</h1>
    <div class="scene">${PIP.replace("CLS", "avatar")}<p>This day's case file is still being written. Until it's ready, practice the chapters that cover today's topic. Finishing any of their 3-round quizzes closes Day ${n} and unlocks Day ${n + 1}.</p></div>
    <div class="side-grid" style="margin-top:16px">
      ${chs.length ? chs.map(c => `<button class="side" data-dayq="${c.id}"><h3>${esc(c.title)}</h3><span class="sub">${esc(c.place)}</span><span class="meta"><span>3-round quiz</span><span class="stars">${stars(state.stars[c.id] || 0)}</span></span></button>`).join("")
        : `<p class="muted">No chapter matches this day yet. Use a Lightning Round or the Brain Dump Sprint for now.</p>`}
    </div>
  </article>`;
  app.querySelectorAll("[data-dayq]").forEach(b => b.onclick = () => playRound(CHAPTERS.find(c => c.id === b.dataset.dayq), { day: n }));
}
