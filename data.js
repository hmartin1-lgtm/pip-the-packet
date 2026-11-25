// All facts come from the project's Network+ N10-009 Brain Dump Sheet.
// Fact format: {ask, a, pool, type}  a may hold alternatives with "|" (first is shown).

function pairs(pool, rows, askTpl, revTpl, typeFwd, typeRev) {
  const out = [];
  rows.forEach(([k, v]) => {
    const key = pool + "|" + k;
    out.push({ ask: askTpl.replace("{k}", k), a: v, pool: pool + ":v", type: !!typeFwd, key, item: k });
    if (revTpl) out.push({ ask: revTpl.replace("{v}", v.split("|")[0]), a: k, pool: pool + ":k", type: !!typeRev, key, item: k });
  });
  return out;
}

const OSI = [["7", "Application", "Data", "HTTP, DNS, SMTP, FTP", ["http", "dns", "smtp", "ftp", "app"]],
  ["6", "Presentation", "Data", "TLS/SSL, encryption, format", ["tls", "ssl", "encrypt", "format"]],
  ["5", "Session", "Data", "Start/stop sessions", ["session", "start", "stop"]],
  ["4", "Transport", "Segment", "TCP, UDP, ports", ["tcp", "udp", "port"]],
  ["3", "Network", "Packet", "Router, IP, ICMP", ["router", "ip", "icmp"]],
  ["2", "Data Link", "Frame", "Switch, MAC, ARP", ["switch", "mac", "arp"]],
  ["1", "Physical", "Bits", "Cable, hub, radio", ["cable", "hub", "radio", "wire"]]];

const PORTS = [["FTP", "20/21|20 21|2021"], ["SFTP / SSH", "22"], ["Telnet", "23"], ["SMTP", "25"], ["DNS", "53"],
  ["DHCP", "67/68|67 68"], ["TFTP", "69"], ["HTTP", "80"], ["NTP", "123"], ["SNMP", "161/162|161 162"],
  ["LDAP", "389"], ["HTTPS", "443"], ["SMB", "445"], ["Syslog", "514"], ["SMTPS", "587"],
  ["LDAPS", "636"], ["SQL Server", "1433"], ["RDP", "3389"], ["SIP", "5060/5061|5060 5061"]];

const SUBNET = [["/25", "128", "128", "126"], ["/26", "192", "64", "62"], ["/27", "224", "32", "30"], ["/28", "240", "16", "14"],
  ["/29", "248", "8", "6"], ["/30", "252", "4", "2"], ["/31", "254", "2", "2"], ["/32", "255", "1", "1"]];

const TSHOOT = ["Identify the problem", "Establish a theory of probable cause", "Test the theory",
  "Establish a plan of action", "Implement the solution or escalate", "Verify full system functionality", "Document findings and lessons learned"];
const TSHOOT_KW = [["identify", "problem"], ["theory", "cause"], ["test"], ["plan"], ["implement", "escalate"], ["verify", "functional"], ["document"]];

const AD = [["Directly connected", "0"], ["Static", "1"], ["BGP (external)", "20"], ["EIGRP", "90"], ["OSPF", "110"], ["RIP", "120"], ["Unknown", "255"]];
const SYSLOG = ["Emergency", "Alert", "Critical", "Error", "Warning", "Notice", "Informational", "Debug"];

const WIFI = [["802.11a", "-", "5", "54 Mbps"], ["802.11b", "-", "2.4", "11 Mbps"], ["802.11g", "-", "2.4", "54 Mbps"],
  ["802.11n", "Wi-Fi 4", "2.4 / 5", "600 Mbps"], ["802.11ac", "Wi-Fi 5", "5", "6.9 Gbps"], ["802.11ax", "Wi-Fi 6/6E|Wi-Fi 6|6|6e", "2.4/5/6", "9.6 Gbps"]];

const COPPER = [["Cat 5", "100BASE-TX", "100 m"], ["Cat 5e", "1000BASE-T", "100 m"], ["Cat 6", "1000BASE-T / 10GBASE-T|10GBASE-T|1000BASE-T", "100 m / 55 m|55 m / 100 m"],
  ["Cat 6A", "10GBASE-T", "100 m"], ["Cat 7", "10GBASE-T", "100 m"], ["Cat 8", "40GBASE-T", "30 m"]];

const FIBER = [["100BASE-FX", "MMF|multimode", "1300 nm", "4 km"], ["1000BASE-SX", "MMF|multimode", "850 nm", "275-550 m|550 m|275 m"],
  ["1000BASE-LX", "MMF / SMF|SMF / MMF|both", "1300/1310|1310|1300", "550 m / 5 km|5 km"], ["10GBASE-SR", "MMF|multimode", "850 nm", "33-400 m|400 m"],
  ["10GBASE-LR", "SMF|single mode|singlemode", "1310 nm", "10 km"]];

const POE = [["PoE", "802.3af", "15.4 W"], ["PoE+", "802.3at", "30 W"], ["PoE++ Type 3", "802.3bt", "60 W"], ["PoE++ Type 4", "802.3bt", "100 W"]];

// ---------- Story chapters ----------
const CHAPTERS = [
  {
    id: "osi", region: "main", day: "Day 1", title: "The OSI Tower", place: "Floor 7 to Floor 1",
    story: [
      "It's your first night shift at the Rockmont Network Operations Center. The coffee is terrible, the monitors hum, and a tiny data packet named Pip waddles up to your desk. Pip has a message to deliver to a server across town, but first Pip has to climb down the OSI Tower, one floor at a time.",
      "At each floor a guard stamps Pip with a new costume. Up top, Pip is just Data. On floor 4 Pip gets chopped into Segments. Floor 3 turns Pip into a Packet with an IP address. Floor 2 wraps Pip in a Frame with a MAC address. Floor 1 melts Pip down into raw Bits on a cable.",
      "The guards only let Pip through if you can recite the floors in order."
    ],
    hook: "7 to 1: All People Seem To Need Data Processing. Application, Presentation, Session, Transport, Network, Data Link, Physical.",
    outro: "Pip hits the cable as a stream of bits and zooms off. One floor plan memorized.",
    facts: [
      ...pairs("osi-name", OSI.map(r => [r[0], r[1]]), "Floor (layer) {k} of the OSI Tower is called...", "Which layer number is the {v} layer?", true, true),
      ...pairs("osi-pdu", [["Transport (4)", "Segment"], ["Network (3)", "Packet"], ["Data Link (2)", "Frame"], ["Physical (1)", "Bits"], ["Application (7)", "Data"]],
        "At the {k} layer, Pip's costume (PDU) is a...", null, true),
      { ask: "A switch reading MAC addresses works at layer...", a: "2", pool: "osi-name:k", type: true },
      { ask: "A router reading IP addresses works at layer...", a: "3", pool: "osi-name:k", type: true },
      { ask: "TCP and UDP ports live at layer...", a: "4", pool: "osi-name:k", type: true },
      { ask: "A hub, a cable, and a radio signal all live at layer...", a: "1", pool: "osi-name:k", type: true },
      { ask: "TLS/SSL encryption and data formatting happen at layer...", a: "6", pool: "osi-name:k", type: true },
    ],
    orders: [{ prompt: "Rebuild the OSI Tower from the top (7) down to the bottom (1).", items: OSI.map(r => r[1]) }],
    sprint: "osi"
  },
  {
    id: "ports", region: "main", day: "Day 5 + 15", title: "Port Harbor", place: "The docks",
    story: [
      "Pip arrives at Port Harbor, where every ship docks at a numbered pier. Ship captains are protocols, and they are picky: DNS only ever docks at pier 53, HTTP at 80, HTTPS at 443.",
      "The harbor master hands you the docking log. If a ship parks at the wrong pier, the cargo gets lost, so you need to know every pier by heart.",
      "Tricks from the dockworkers: SSH is 22 (two S's, two 2's). Telnet is its insecure little brother next door at 23. SMTP mail ships at 25. Secure versions usually sit at bigger numbers: LDAP 389 becomes LDAPS 636, HTTP 80 becomes HTTPS 443."
    ],
    hook: "Every port has its own trick. Start with the big four out loud: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS. Miss one and Pip will show you that port's trick.",
    outro: "Every ship is docked at the right pier. The harbor master tips their hat.",
    facts: pairs("port", PORTS.concat([["RADIUS", "1812/1813|1812 1813"], ["TACACS+", "49"]]), "{k} docks at port...", "Which protocol docks at port {v}?", true, false),
    drillLabel: "every port",
    sprint: "ports"
  },
  {
    id: "subnet", region: "main", day: "Day 3 + 4", title: "Subnet Canyon", place: "The canyon bridges",
    story: [
      "Past the harbor lies Subnet Canyon, crossed by eight rope bridges labeled /25 through /32. Each bridge has a mask number painted on the post, a block size that tells you how far apart the bridges are, and a weight limit: how many hosts can cross.",
      "Start with the bit values carved into the canyon wall: 128 64 32 16 8 4 2 1. Add them up from the left and you get the masks: 128, 192, 224, 240, 248, 252, 254, 255. The block size is just 256 minus the mask.",
      "Hosts are the block size minus 2, because the network address and the broadcast address can't carry anyone. The two weird bridges: /31 is a point-to-point link (2), and /32 is a single host (1)."
    ],
    hook: "Mask climbs 128-192-224-240-248-252-254-255. Block halves 128-64-32-16-8-4-2-1. Hosts = block minus 2.",
    outro: "You cross all eight bridges without looking down.",
    facts: [
      ...pairs("sub-mask", SUBNET.map(r => [r[0], r[1]]), "The {k} bridge has a 4th-octet mask of...", "Which CIDR has a mask octet of {v}?", true, true),
      ...pairs("sub-block", SUBNET.map(r => [r[0], r[2]]), "The {k} bridges are spaced every ... addresses (block size)", null, true),
      ...pairs("sub-host", SUBNET.slice(0, 6).map(r => [r[0], r[3]]), "How many usable hosts can cross the {k} bridge?", null, true),
      { ask: "The usable hosts formula is...", a: "2^(32 - prefix) - 2", pool: "sub-formula", type: false },
      { ask: "/24 = 255.255.255.0 holds how many hosts?", a: "254", pool: "sub-host:v", type: true },
      { ask: "Block size = 256 minus...", a: "the mask octet", pool: "sub-formula", type: false },
      { ask: "A /31 is used for...", a: "a point-to-point link", pool: "sub-formula", type: false },
      { ask: "The broadcast address of a subnet is...", a: "the next network minus 1", pool: "sub-formula", type: false },
    ],
    orders: [{ prompt: "Carve the bit values into the canyon wall, left to right.", items: ["128", "64", "32", "16", "8", "4", "2", "1"] }],
    sprint: "subnet"
  },
  {
    id: "tshoot", region: "main", day: "Day 7", title: "The Seven-Step Detective", place: "The help desk",
    story: [
      "A frantic ticket lands on your desk: the whole accounting floor lost internet. You put on your detective hat. Real detectives never skip steps, and CompTIA detectives have exactly seven.",
      "First you Identify the problem (ask users: what changed?). Then you form a Theory of probable cause, and Test it. If it holds, make a Plan, Implement it (or escalate), Verify everything works, and Document what you learned.",
      "Someone unplugged the switch to charge a phone. Case closed, but only after step 7."
    ],
    hook: "I Think Twice, Plan It, Verify, Document: Identify, Theory, Test, Plan, Implement, Verify, Document.",
    outro: "Ticket resolved and documented. Your manager is impressed you didn't skip straight to step 5.",
    facts: TSHOOT.flatMap((s, i) => [
      { ask: `Detective step ${i + 1} is...`, a: s, pool: "ts:v", type: false },
      { ask: `"${s}" is step number...`, a: String(i + 1), pool: "ts:k", type: true }
    ]).concat([
      { ask: "Asking users 'what changed?' happens during step...", a: "1", pool: "ts:k", type: true },
      { ask: "Adding preventive measures happens during step...", a: "6", pool: "ts:k", type: true },
      { ask: "If your theory is NOT confirmed, you...", a: "Form a new theory or escalate", pool: "ts-x", type: false },
      { ask: "Recording lessons learned and outcomes happens in step...", a: "7", pool: "ts:k", type: true },
    ]),
    extraPools: { "ts-x": ["Form a new theory or escalate", "Implement the fix anyway", "Document and close the ticket", "Reboot everything"] },
    orders: [{ prompt: "Put the detective's seven steps in order.", items: TSHOOT }],
    sprint: "tshoot"
  },
  {
    id: "ad", region: "main", day: "Day 12", title: "The Route Council", place: "The router throne room",
    story: [
      "Pip reaches a router with six roads out, and six advisors all shouting directions. The router king trusts advisors by their Administrative Distance: the lower the number, the more trusted.",
      "Directly connected roads are trusted completely (0). Static routes that you typed in yourself come next (1). Then the outsiders: external BGP at 20, EIGRP at 90, OSPF at 110, RIP at 120. Anyone unknown gets 255 and is ignored.",
      "Secret: BGP, EIGRP, OSPF, RIP are in alphabetical order as the numbers climb. B, E, O, R."
    ],
    hook: "0 connected, 1 static, then alphabetical: BGP 20, EIGRP 90, OSPF 110, RIP 120. 255 = nobody trusts it. Lower wins.",
    outro: "The king picks the most trusted road. Pip waves goodbye from the fast lane.",
    facts: [
      ...pairs("ad", AD, "{k} routes have an administrative distance of...", "Which route source has AD {v}?", true, false),
      { ask: "When comparing AD, which wins?", a: "The lower number", pool: "ad-x", type: false },
      { ask: "Route selection checks, in order...", a: "Longest prefix, lowest AD, lowest metric", pool: "ad-y", type: false },
    ],
    extraPools: { "ad-x": ["The lower number", "The higher number", "The newest route", "The longest name"],
      "ad-y": ["Longest prefix, lowest AD, lowest metric", "Lowest AD, longest prefix, lowest metric", "Lowest metric, lowest AD, longest prefix", "Shortest prefix, highest AD, lowest metric"] },
    orders: [{ prompt: "Line up the advisors from most trusted to least trusted.", items: AD.map(r => r[0]) }],
    sprint: "ad"
  },
  {
    id: "syslog", region: "main", day: "Day 16", title: "The Alarm Bell Tower", place: "The syslog server",
    story: [
      "At 3am the syslog server starts ringing bells. There are eight bells, numbered 0 to 7. Bell 0 is a full-blown Emergency. Bell 7 is just Debug chatter that nobody needs at 3am.",
      "Your coworker taught you the trick: Every Awesome Cat Eats Whipped Nachos In Delaware. Emergency, Alert, Critical, Error, Warning, Notice, Informational, Debug.",
      "Remember: smaller number, scarier problem."
    ],
    hook: "0-7: Every Awesome Cat Eats Whipped Nachos In Delaware. Lower number = worse.",
    outro: "You silence the debug bells and fix the one real error. Back to bad coffee.",
    facts: pairs("sys", SYSLOG.map((n, i) => [String(i), n]), "Syslog level {k} is...", "What number is the {v} syslog level?", true, true),
    orders: [{ prompt: "Ring the bells from 0 (scariest) to 7.", items: SYSLOG }],
    sprint: "syslog"
  },
  {
    id: "wifi", region: "main", day: "Day 22", title: "The Airwaves", place: "The coffee shop",
    story: [
      "Pip has to cross a crowded coffee shop by radio. Six generations of Wi-Fi are hanging out at the tables, in the order they were born: a, b, g, n, ac, ax.",
      "The b and g twins only speak 2.4 GHz, while their older sibling a lives alone on 5 GHz. a and g both top out at 54 Mbps; b is the slowpoke at 11. Then the modern kids got real names: n is Wi-Fi 4 (600 Mbps, both bands), ac is Wi-Fi 5 (5 GHz, about 6.9 Gbps), and ax is Wi-Fi 6/6E (adds 6 GHz, about 9.6 Gbps).",
      "On 2.4 GHz only channels 1, 6, and 11 don't step on each other's toes."
    ],
    hook: "a b g n ac ax. n=4, ac=5, ax=6. 2.4 GHz channels 1, 6, 11.",
    outro: "Pip surfs the 5 GHz band straight past the crowd.",
    facts: [
      ...pairs("wifi-ghz", WIFI.map(r => [r[0], r[2]]), "{k} uses which frequency band (GHz)?", null, true),
      ...pairs("wifi-speed", WIFI.map(r => [r[0], r[3]]), "{k} max speed is about...", null, true),
      ...pairs("wifi-name", WIFI.slice(3).map(r => [r[0], r[1]]), "{k} is also called...", "Which standard is {v}?", true, false),
      { ask: "The non-overlapping 2.4 GHz channels are...", a: "1, 6, 11|1 6 11", pool: "wifi-ch", type: true },
      { ask: "802.11h adds...", a: "DFS/TPC (5 GHz regulatory)", pool: "wifi-h", type: false },
    ],
    extraPools: { "wifi-ch": ["1, 6, 11", "1, 5, 9", "2, 7, 12", "1, 4, 8"], "wifi-h": ["DFS/TPC (5 GHz regulatory)", "6 GHz support", "WPA3 encryption", "MU-MIMO"] },
    orders: [{ prompt: "Seat the Wi-Fi standards in birth order.", items: WIFI.map(r => r[0]) }],
    sprint: "wifi"
  },
  {
    id: "copper", region: "main", day: "Day 8", title: "The Copper Mines", place: "Under the server room",
    story: [
      "Down in the copper mines, cables are sorted by Category. The miners have one golden rule: almost every Cat cable runs 100 meters. Just two exceptions to remember.",
      "Cat 6 can push 10 gigabits, but only for 55 meters. Cat 8 is the speed demon at 40GBASE-T, but it gets tired after 30 meters.",
      "The rest: Cat 5 = 100BASE-TX, Cat 5e = 1000BASE-T (gigabit), Cat 6A and Cat 7 = 10GBASE-T at the full 100 meters."
    ],
    hook: "Everything is 100 m, except Cat 6 at 10G (55 m) and Cat 8 (40G, 30 m).",
    outro: "You pull a Cat 6A run the full 100 meters. Perfect signal.",
    facts: [
      ...pairs("cu-std", COPPER.map(r => [r[0], r[1]]), "{k} supports...", null, true),
      ...pairs("cu-dist", COPPER.map(r => [r[0], r[2]]), "{k} max distance is...", null, true),
      { ask: "Which category reaches 40GBASE-T?", a: "Cat 8", pool: "cu-k", type: true },
      { ask: "Cat 6 running 10GBASE-T can only go...", a: "55 m", pool: "cu-dist:v", type: true },
    ],
    extraPools: { "cu-k": ["Cat 5e", "Cat 6", "Cat 6A", "Cat 8"] },
    sprint: "copper"
  },
  {
    id: "fiber", region: "main", day: "Day 10", title: "The Glass Road", place: "The fiber backbone",
    story: [
      "Pip turns into a beam of light on the Glass Road. There are two lanes. Single-mode fiber (SMF) wears a yellow jacket and uses a laser to go long: kilometers. Multimode fiber (MMF) wears orange or aqua and goes short: meters.",
      "Read the letters: S means Short (SX, SR) and uses 850 nm on multimode. L means Long (LX, LR) and uses 1310 nm. LR on single mode goes 10 km.",
      "The old-timer 100BASE-FX runs multimode at 1300 nm for 4 km."
    ],
    hook: "Yellow = single mode = long. S = short = 850 nm. L = long = 1310 nm.",
    outro: "Pip flashes across 10 kilometers of glass in a blink.",
    facts: [
      ...pairs("fi-type", FIBER.map(r => [r[0], r[1]]), "{k} runs on which fiber?", null, true),
      ...pairs("fi-nm", FIBER.map(r => [r[0], r[2]]), "{k} uses which wavelength?", null, true),
      ...pairs("fi-dist", FIBER.map(r => [r[0], r[3]]), "{k} reaches about...", null, true),
      { ask: "A yellow fiber jacket usually means...", a: "Single mode (SMF)", pool: "fi-x", type: false },
      { ask: "Single mode fiber is best for...", a: "Long distance (km) with a laser", pool: "fi-y", type: false },
    ],
    extraPools: { "fi-x": ["Single mode (SMF)", "Multimode (MMF)", "Coax", "Cat 6A"],
      "fi-y": ["Long distance (km) with a laser", "Short runs (meters) with LEDs", "Phone lines", "Wireless backhaul"] },
    sprint: "fiber"
  },
  {
    id: "poe", region: "main", day: "Day 17", title: "The Power Plant", place: "The PoE switch",
    story: [
      "Last stop on the trail: the PoE switch, which sends electricity down the same Ethernet cable as Pip. Cameras, phones, and access points sip power right from the port.",
      "The standards climb the alphabet and the watts climb with them: 802.3af (PoE) gives 15.4 W, 802.3at (PoE+) gives 30 W, and 802.3bt (PoE++) gives 60 W as Type 3 or 100 W as Type 4.",
    ],
    hook: "af, at, bt: 15.4, 30, 60, 100. More pluses, more power.",
    outro: "The security cameras blink on. The whole trail is lit up behind you.",
    facts: [
      ...pairs("poe-std", POE.map(r => [r[0], r[1]]), "{k} is IEEE standard...", null, true),
      ...pairs("poe-w", POE.map(r => [r[0], r[2]]), "{k} delivers up to...", "Which PoE level delivers {v}?", true, false),
    ],
    orders: [{ prompt: "Order from least to most power.", items: POE.map(r => r[0]) }],
    sprint: "poe"
  },

  // ---------- Side quests (the "Also Memorize" pages) ----------
  {
    id: "ipv4", region: "side", day: "Day 6", title: "Address Island", place: "IPv4 special addresses",
    story: ["On Address Island, some neighborhoods are private: 10.x, 172.16-31.x, and 192.168.x never leave home. If a device shows up with 169.254, it means DHCP failed and it gave itself an APIPA address. 127.0.0.1 is the house you're standing in (loopback).",
      "The island's districts are classes by first octet: A 1-126, B 128-191, C 192-223, D 224-239 for multicast, E 240-255 experimental."],
    hook: "169.254 = DHCP failed. Private: 10, 172.16-31, 192.168. Classes: A1 B128 C192 D224 E240.",
    outro: "You can now spot a failed DHCP lease from across the room.",
    facts: [
      ...pairs("v4", [["10.0.0.0/8", "Private Class A"], ["172.16.0.0/12", "Private Class B"], ["192.168.0.0/16", "Private Class C"], ["169.254.0.0/16", "APIPA: DHCP failed"],
        ["127.0.0.1", "Loopback"], ["224-239.x.x.x", "Class D multicast"], ["240-255.x.x.x", "Class E experimental"]], "{k} means...", "Which range means: {v}?"),
      ...pairs("cls", [["A", "1-126"], ["B", "128-191"], ["C", "192-223"], ["D", "224-239"], ["E", "240-255"]], "Class {k} first-octet range is...", "First octet {v} is class...", false, true),
      ...pairs("clsm", [["A", "/8 255.0.0.0"], ["B", "/16 255.255.0.0"], ["C", "/24 255.255.255.0"]], "Class {k} default mask is...", null),
    ]
  },
  {
    id: "ipv6", region: "side", day: "Day 14", title: "The IPv6 Frontier", place: "128 bits of wilderness",
    story: ["IPv6 addresses are 128 bits written in hex, and there's no broadcast out here. ::1 is home (loopback). fe80 addresses are link-local: auto-made, never routed. fc00/fd addresses are like private ones. 2000::/3 is the public global unicast space, and ff00 is multicast.",
      "Devices can build their own address with SLAAC and EUI-64, and IPv4 and IPv6 get along through dual stack, tunneling, or NAT64."],
    hook: "::1 home, fe80 link-local, fd private, 2000 public, ff multicast.",
    outro: "You plant a flag at ::1 and call it home.",
    facts: [
      ...pairs("v6", [["::1", "Loopback"], ["fe80::/10", "Link-local (never routed)"], ["fc00::/7 (fd..)", "Unique local (like private)"], ["2000::/3", "Global unicast (public)"], ["ff00::/8", "Multicast"],
        ["SLAAC / EUI-64", "Self-assigned address"], ["Dual stack / tunneling / NAT64", "IPv4-IPv6 coexistence"]], "{k} is...", "Which IPv6 item is: {v}?"),
      { ask: "An IPv6 address is how many bits?", a: "128", pool: "v6bits", type: true },
      { ask: "Which does IPv6 NOT have?", a: "Broadcast", pool: "v6no", type: true },
    ],
    extraPools: { v6bits: ["128", "32", "64", "256"], v6no: ["Broadcast", "Multicast", "Unicast", "Anycast"] }
  },
  {
    id: "t568", region: "side", day: "Day 9", title: "The Rainbow Pins", place: "T568A/B wiring",
    story: ["An RJ45 plug has 8 pins, and T568B lines them up like this: white/orange, orange, white/green, blue, white/blue, green, white/brown, brown.",
      "T568A is the same thing with orange and green swapped. Same standard on both ends = straight-through. A on one end, B on the other = crossover. Pins fully reversed = rollover/console cable."],
    hook: "B starts with Orange. A just swaps orange and green. Blue and brown never move.",
    outro: "Your crimp is clean on the first try.",
    facts: [
      ...pairs("pin", [["1", "White/Orange"], ["2", "Orange"], ["3", "White/Green"], ["4", "Blue"], ["5", "White/Blue"], ["6", "Green"], ["7", "White/Brown"], ["8", "Brown"]], "T568B pin {k} is...", null),
      ...pairs("cab", [["Same standard on both ends", "Straight-through"], ["T568A on one end, T568B on the other", "Crossover"], ["Pins fully reversed", "Rollover / console"]], "{k} makes a...", null),
      { ask: "T568A swaps which two pairs compared to T568B?", a: "Orange and green", pool: "swap", type: false },
    ],
    extraPools: { swap: ["Orange and green", "Blue and brown", "Orange and blue", "Green and brown"] },
    orders: [{ prompt: "Wire T568B, pin 1 to pin 8.", items: ["White/Orange", "Orange", "White/Green", "Blue", "White/Blue", "Green", "White/Brown", "Brown"] }]
  },
  {
    id: "conn", region: "side", day: "Day 9 + 10", title: "The Connector Bazaar", place: "Plugs and transceivers",
    story: ["The bazaar sells every plug imaginable. RJ45 for Ethernet, the smaller RJ11 for phones. F-type screws into your cable modem; BNC is the old twist-lock coax.",
      "Fiber stalls: SC is Square (push-pull), LC is Little (latch, used in SFPs), ST is Stick-and-twist (round bayonet), MPO crams many fibers into one ferrule. Transceivers: SFP 1G, SFP+ 10G, QSFP 40G, QSFP28 100G, and DAC/twinax for short copper switch-to-server hops."],
    hook: "SC = Square, LC = Little, ST = Stick-and-twist.",
    outro: "You leave with a bag of SFP+ modules and zero regrets.",
    facts: pairs("conn", [["RJ45", "Twisted pair Ethernet (8 pins)"], ["RJ11", "Phone / DSL"], ["F-type", "Coax: cable modem / TV"], ["BNC", "Coax: twist-lock, legacy"],
      ["SC", "Fiber: square, push-pull"], ["LC", "Fiber: small, latch (SFP)"], ["ST", "Fiber: round, twist bayonet"], ["MPO", "Fiber: many fibers, one ferrule"],
      ["SFP / SFP+", "Transceiver 1 G / 10 G"], ["QSFP / QSFP28", "Transceiver 40 G / 100 G"], ["DAC / twinax", "Short copper switch-to-server link"]], "{k} is used for...", "Which connector is: {v}?")
  },
  {
    id: "ieee", region: "side", day: "Day 11", title: "The IEEE Library", place: "Standards stacks",
    story: ["The librarian shelves every standard by number. 802.3 is Ethernet and 802.11 is Wi-Fi. 802.1Q tags VLANs on trunks (Q for Queue of VLANs). 802.1X is the bouncer: port-based access control with EAP and RADIUS.",
      "802.1D is STP and 802.1w is the rapid version (RSTP). 802.3ad (now 802.1AX) is LACP link aggregation, and 802.3af/at/bt are PoE."],
    hook: "1Q = VLAN tags. 1X = bouncer at the port. 1D/1w = spanning tree.",
    outro: "Every standard is shelved in the right place.",
    facts: pairs("ieee", [["802.3", "Ethernet"], ["802.11", "Wi-Fi"], ["802.1Q", "VLAN tagging (trunks)"], ["802.1X", "Port-based NAC (EAP + RADIUS)"], ["802.1D / 802.1w", "STP / RSTP"],
      ["802.3ad (802.1AX)", "LACP link aggregation"], ["802.3af/at/bt", "PoE / PoE+ / PoE++"]], "{k} is...", "Which standard covers {v}?")
  },
  {
    id: "routing", region: "side", day: "Day 12", title: "The Map Makers", place: "Routing protocols",
    story: ["Four map makers draw the routes. RIP counts hops and gives up after 15. OSPF is link state: it measures cost, splits the world into areas, and is an open standard. EIGRP is an advanced distance vector from Cisco. BGP is path vector and runs the internet between autonomous systems.",
      "When they disagree, the router picks: 1) longest prefix, 2) lowest AD, 3) lowest metric."],
    hook: "RIP hops (max 15), OSPF areas, EIGRP Cisco, BGP the internet.",
    outro: "The map makers finally agree on a route.",
    facts: pairs("rp", [["RIP", "Distance vector, hop count, max 15"], ["OSPF", "Link state, cost, areas, open standard"], ["EIGRP", "Advanced distance vector (Cisco origin)"], ["BGP", "Path vector, between ASes (the internet)"]], "{k} is...", "Which protocol is: {v}?", false, true)
  },
  {
    id: "switching", region: "side", day: "Day 11", title: "Switchyard", place: "VLANs and STP",
    story: ["In the switchyard, access ports carry one untagged VLAN to an end device, while trunk ports carry many VLANs tagged with 802.1Q. The untagged VLAN on a trunk is the native VLAN (default 1). An SVI is a virtual layer 3 interface for a VLAN.",
      "Spanning Tree keeps loops away by electing a root bridge (lowest bridge ID). Ports wake up slowly: Blocking, Listening, Learning, Forwarding. Frames under 64 bytes are runts; over 1518 are giants; jumbo frames go up to about 9000 MTU."],
    hook: "STP wakes up: Blocking, Listening, Learning, Forwarding (Big Lazy Lions Fight).",
    outro: "No loops tonight. The switchyard runs smooth.",
    facts: pairs("sw", [["Root bridge", "Lowest bridge ID (priority + MAC)"], ["Access port", "One VLAN, untagged (end device)"], ["Trunk port", "Many VLANs, 802.1Q tagged"],
      ["Native VLAN", "Untagged VLAN on a trunk (default 1)"], ["SVI", "Virtual L3 interface for a VLAN"], ["Jumbo frame", "MTU above 1500 (up to ~9000)"], ["Runt", "Frame under 64 bytes"], ["Giant", "Frame over 1518 bytes"]], "{k} means...", "Which term means: {v}?"),
    orders: [{ prompt: "Wake an STP port up, in order.", items: ["Blocking", "Listening", "Learning", "Forwarding"] }]
  },
  {
    id: "dns", region: "side", day: "Day 13", title: "Dora's Directory", place: "DHCP and DNS",
    story: ["Dora the Explorer hands out IP addresses: Discover, Offer, Request, Acknowledge. If Dora is on another subnet, a DHCP relay (IP helper) forwards the request across the router.",
      "Then the phone book: A records point a name to IPv4, AAAA to IPv6 (four A's for the bigger address). CNAME is an alias, MX is the mail server, NS is the name server, PTR goes backwards from IP to name, and TXT holds text like SPF."],
    hook: "DORA: Discover, Offer, Request, Acknowledge. AAAA = bigger address = IPv6.",
    outro: "Pip has an address and a name. Dora is proud.",
    facts: [
      ...pairs("dnsr", [["A", "Name to IPv4"], ["AAAA", "Name to IPv6"], ["CNAME", "Alias to another name"], ["MX", "Mail server"], ["NS", "Name server for zone"], ["PTR", "IP to name (reverse)"], ["TXT", "Text (SPF, verification)"]], "A {k} record is...", "Which record type is: {v}?", false, true),
      { ask: "What forwards DHCP requests across a router?", a: "DHCP relay / IP helper", pool: "relay", type: false },
    ],
    extraPools: { relay: ["DHCP relay / IP helper", "NAT", "DNS forwarder", "Proxy ARP"] },
    orders: [{ prompt: "Follow Dora's four steps.", items: ["Discover", "Offer", "Request", "Acknowledge"] }]
  },
  {
    id: "dr", region: "side", day: "Day 17", title: "Storm Shelter", place: "Disaster recovery",
    story: ["A storm knocks out the data center. Two questions decide how bad it is: how much data can we lose (RPO, Recovery Point Objective: how old is the last backup) and how long can we be down (RTO, Recovery Time Objective).",
      "MTTR is the average time to repair; MTBF is the average time between failures. Backup sites come in three temperatures: hot (ready now), warm (partly ready), cold (empty room)."],
    hook: "RPO = data (Point in time). RTO = Time. Hot, warm, cold = ready, partly, empty.",
    outro: "You fail over to the hot site before anyone notices.",
    facts: pairs("dr", [["RPO", "Max data loss (age of last backup)"], ["RTO", "Max downtime to restore"], ["MTTR", "Average time to repair"], ["MTBF", "Average time between failures"],
      ["Hot site", "Ready now"], ["Warm site", "Partly ready"], ["Cold site", "Empty space"]], "{k} means...", "Which term means: {v}?", false, true)
  },
  {
    id: "secp", region: "side", day: "Day 18", title: "The Vault", place: "Security protocols",
    story: ["At the vault, two guards check IDs. RADIUS (UDP 1812/1813) only hides your password. TACACS+ (TCP 49, Cisco) encrypts the whole conversation. SAML handles web single sign-on with XML.",
      "SNMPv3 adds authentication and encryption that v2c's community strings never had. WPA2 uses AES-CCMP; WPA3 uses the stronger SAE. IPSec: AH checks integrity, ESP encrypts, IKE handles keys."],
    hook: "TACACS+ = Total encryption, TCP 49. RADIUS = only the password, UDP.",
    outro: "The vault door clicks shut. Everything is encrypted.",
    facts: pairs("sec", [["RADIUS", "UDP 1812/1813, encrypts password only"], ["TACACS+", "TCP 49, Cisco, encrypts whole payload"], ["SAML", "Web SSO with XML"],
      ["SNMPv3", "Adds auth + encryption"], ["WPA3", "SAE (stronger than WPA2)"], ["WPA2", "AES-CCMP"], ["IPSec AH", "Integrity"], ["IPSec ESP", "Encryption"], ["IKE", "Key exchange"]], "{k} is...", "Which protocol is: {v}?")
  },
  {
    id: "cloud", region: "side", day: "Day 24", title: "Cloud City", place: "SaaS, PaaS, IaaS",
    story: ["Cloud City rents you different amounts of a house. SaaS is a hotel: you just bring your data (Gmail). PaaS is a furnished apartment: you bring your app or code. IaaS is an empty lot with utilities: you manage the OS and everything up."],
    hook: "SaaS = hotel, PaaS = apartment, IaaS = empty lot.",
    outro: "You check into Cloud City and check out with the cloud models memorized.",
    facts: pairs("cl", [["SaaS", "Nothing but data (e.g., Gmail)"], ["PaaS", "Your app/code (platform provided)"], ["IaaS", "OS and up (VMs, networks)"]], "With {k}, you manage...", "Which model has you manage: {v}?", false, true)
  },
  {
    id: "cmds", region: "side", day: "Day 26", title: "The Command Line Cave", place: "Troubleshooting tools",
    story: ["Deep in the cave, a blinking cursor waits. ping asks 'are you there?'; traceroute shows which hop fails. nslookup and dig ask DNS. ipconfig, ifconfig, and ip show your IP setup. arp -a shows the IP-to-MAC cache. netstat lists open connections, tcpdump captures packets, nmap scans hosts and ports."],
    hook: "Physical first, then: ipconfig, ping, traceroute, nslookup.",
    outro: "You type exit and walk out of the cave into daylight.",
    facts: pairs("cmd", [["ping", "Is the host reachable?"], ["traceroute", "Which hop fails"], ["nslookup / dig", "DNS lookups"], ["ipconfig / ifconfig / ip", "Show IP config"],
      ["arp -a", "IP-to-MAC cache"], ["netstat", "Open connections / ports"], ["tcpdump", "Capture packets (CLI)"], ["nmap", "Scan hosts / ports"]], "{k} is used for...", "Which command is used for: {v}?", false, true)
  },
];

// ---------- Brain Dump Sprint sections (page 1 of the sheet) ----------
// cell: string (exact w/ "|" alternatives), {kw:[...], show:"..."} keyword-graded, or {given:"..."} shown.
const SPRINT = {
  osi: { title: "OSI model", cols: ["#", "Layer", "PDU", "Devices / protocols"],
    rows: OSI.map(r => [{ given: r[0] }, r[1], r[2], { kw: r[4], show: r[3] }]) },
  ports: { title: "Ports", cols: ["Protocol", "Port"], rows: PORTS.map(r => [{ given: r[0] }, r[1]]) },
  subnet: { title: "Subnet chart (4th octet)", cols: ["CIDR", "Mask", "Block", "Hosts"],
    rows: SUBNET.map(r => [{ given: r[0] }, r[1], r[2], r[3]]).concat([[{ given: "Bit values" }, "128 64 32 16 8 4 2 1", { given: "" }, { given: "" }]]) },
  tshoot: { title: "Troubleshooting methodology", cols: ["#", "Step"], rows: TSHOOT.map((s, i) => [{ given: String(i + 1) }, { kw: TSHOOT_KW[i], show: s }]) },
  ad: { title: "Administrative distance (lower wins)", cols: ["Route source", "AD"], rows: AD.map(r => [{ given: r[0] }, r[1]]) },
  syslog: { title: "Syslog levels", cols: ["Level", "Name"], rows: SYSLOG.map((n, i) => [{ given: String(i) }, n]) },
  wifi: { title: "Wi-Fi standards", cols: ["Standard", "Name", "GHz", "Max speed"],
    rows: WIFI.map(r => [{ given: r[0] }, r[1] === "-" ? { given: "-" } : r[1], r[2], r[3]]).concat([[{ given: "2.4 GHz channels" }, "1, 6, 11|1 6 11", { given: "" }, { given: "" }]]) },
  copper: { title: "Copper twisted pair", cols: ["Cat", "Ethernet standard", "Max distance"], rows: COPPER.map(r => [{ given: r[0] }, r[1], r[2]]) },
  fiber: { title: "Fiber Ethernet", cols: ["Standard", "Fiber", "nm", "Distance"], rows: FIBER.map(r => [{ given: r[0] }, r[1], r[2], r[3]]) },
  poe: { title: "PoE", cols: ["Name", "Standard", "Power"], rows: POE.map(r => [{ given: r[0] }, r[1], r[2]]) },
};
// ---------- Per-item memory hooks (shown when you miss that exact item) ----------
const ITEM_HOOKS = {
  port: {
    "FTP": "FTP needs two lanes: 20 carries the data, 21 is the control channel. 'Twenty-twenty-one, the file transfer's done.'",
    "SFTP / SSH": "SSH has two S's, so it gets two 2's: 22. SFTP rides inside SSH, so it docks at 22 too.",
    "Telnet": "Telnet is SSH's insecure little brother living right next door: 23. Same job, no encryption.",
    "SMTP": "SMTP sends mail at 25. Picture mail delivered on Christmas, the 25th.",
    "DNS": "DNS is the phone book of the internet, and the phone book is on page 53. Say 'D-N-S, fifty-three' three times.",
    "DHCP": "DHCP 67 is the server and 68 is the client. The server talks first, so it gets the lower number.",
    "TFTP": "Trivial FTP is the no-login, no-frills cousin of FTP. It sits just past DHCP: 67, 68, 69.",
    "HTTP": "HTTP is plain web at 80. Picture an '80s website: no lock, no security.",
    "NTP": "Network Time Protocol counts time: 1-2-3. NTP = 123.",
    "SNMP": "SNMP 161 is the manager asking 'how are you?' 162 is the trap, when the device yells first.",
    "LDAP": "LDAP is the directory at 389. Its locked version, LDAPS, is 636.",
    "HTTPS": "HTTPS is the padlock web: 443. Plain HTTP is 80, the S jumps it to 443.",
    "SMB": "SMB is Windows file sharing at 445, right next door to HTTPS 443.",
    "Syslog": "Syslog writes the logbook on May 14th: 5/14 = 514.",
    "SMTPS": "SMTP 25 grew up and got secure: mail submission moved to 587. '5-8-7, secure mail to heaven.'",
    "LDAPS": "LDAPS 636 reads the same forwards and backwards, locked from both sides. Plain LDAP is 389.",
    "SQL Server": "Microsoft SQL Server is 1433. Picture one database holding 4 tables with 33 rows each: 1-4-33.",
    "RDP": "RDP 3389: 'three-three-eight-nine, take over the screen.'",
    "SIP": "SIP sets up VoIP calls: 5060 plain, 5061 encrypted. 'Sip your coffee at 50-60.'",
    "RADIUS": "RADIUS uses UDP 1812 for login and 1813 for accounting. Think of the War of 1812.",
    "TACACS+": "TACACS+ is Cisco's TCP 49. 'TAC-forty-nine': it encrypts the whole payload."
  },
  conn: {
    "RJ45": "RJ45 is the bigger 8-pin Ethernet plug, the one in your laptop's network jack.",
    "RJ11": "RJ11 is the smaller phone plug. Phones are 'one-one' calls.",
    "F-type": "F-type screws onto coax for your cable modem or TV. F for 'Front of the TV'.",
    "BNC": "BNC is the old twist-lock coax plug. 'Bayonet: Now Connected', twist and click.",
    "SC": "SC = Square Connector, push-pull.",
    "LC": "LC = Little Connector with a latch, the one that fits SFP modules.",
    "ST": "ST = Stick-and-Twist, round bayonet.",
    "MPO": "MPO = Multi-fiber Push On: many fibers in one ferrule.",
    "SFP / SFP+": "SFP is 1 G; add the plus and it's 10 G.",
    "QSFP / QSFP28": "Q = Quad (four lanes): QSFP is 40 G, QSFP28 is 100 G.",
    "DAC / twinax": "DAC is Direct Attach Copper: a short copper cable between a switch and a server."
  },
  dnsr: {
    "A": "One A = the original, IPv4.",
    "AAAA": "Four A's for the four-times-bigger address: IPv6.",
    "CNAME": "CNAME = Canonical NAME, a nickname that points to the real name.",
    "MX": "MX = Mail eXchanger: where the email goes.",
    "NS": "NS = Name Server: who is in charge of this zone.",
    "PTR": "PTR = PoinTeR backwards: from IP back to a name (reverse lookup).",
    "TXT": "TXT is free text, like SPF records that prove who can send your mail."
  },
  cmd: {
    "ping": "ping is like sonar: 'are you there?'",
    "traceroute": "traceroute traces the route hop by hop and shows where it stops.",
    "nslookup / dig": "nslookup = name server lookup. dig digs into DNS.",
    "ipconfig / ifconfig / ip": "ipconfig on Windows, ifconfig/ip on Linux: show my IP settings.",
    "arp -a": "ARP maps IP to MAC; arp -a shows All the cache.",
    "netstat": "netstat = network statistics: open connections and listening ports.",
    "tcpdump": "tcpdump dumps TCP traffic: command-line packet capture.",
    "nmap": "nmap = network mapper: scans hosts and open ports."
  },
  sec: {
    "RADIUS": "RADIUS (UDP 1812/1813) only hides the password. Think 'Radius = just the center'.",
    "TACACS+": "TACACS+ (TCP 49, Cisco) encrypts the Total payload.",
    "SAML": "SAML = web single sign-on written in XML.",
    "SNMPv3": "v3 is the version that finally added a lock and a password.",
    "WPA3": "WPA3 uses SAE, the newer, stronger handshake.",
    "WPA2": "WPA2 uses AES-CCMP.",
    "IPSec AH": "AH = Authentication Header: proves integrity, does not encrypt.",
    "IPSec ESP": "ESP = Encapsulating Security Payload: this is the one that encrypts.",
    "IKE": "IKE handles the Key Exchange."
  },
  ieee: {
    "802.3": "802.3 = Ethernet, the wired one.",
    "802.11": "802.11 = Wi-Fi. Two antennas: 1 1.",
    "802.1Q": "1Q = the Queue of VLAN tags on a trunk.",
    "802.1X": "1X = the bouncer at the port: EAP + RADIUS.",
    "802.1D / 802.1w": "1D is the original spanning tree; 1w is the rapid (w for 'whoosh') version.",
    "802.3ad (802.1AX)": "ad = 'add' links together: LACP aggregation.",
    "802.3af/at/bt": "af, at, bt: PoE 15.4 W, PoE+ 30 W, PoE++ 60/100 W."
  }
};
CHAPTERS.forEach(c => c.facts.forEach(f => {
  if (!f.key) return;
  const [pool, item] = [f.key.split("|")[0], f.item];
  if (ITEM_HOOKS[pool] && ITEM_HOOKS[pool][item]) f.hook = ITEM_HOOKS[pool][item];
}));

const SPRINT_ORDER = ["osi", "ports", "subnet", "tshoot", "ad", "syslog", "wifi", "copper", "fiber", "poe"];
