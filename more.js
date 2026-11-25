// Extra question bank: scenario + reverse questions so every table on the brain dump gets tested.
// Q(key, ask, answer, distractors, hook, typeable?, basic?)
function Q(key, ask, a, opts, hook, type = true, basic = false) {
  return { ask, a, opts, hook, type, key, item: key, basic, pool: "custom:" + key };
}
const LNAME = { 7: "Application", 6: "Presentation", 5: "Session", 4: "Transport", 3: "Network", 2: "Data Link", 1: "Physical" };
const L = n => `Layer ${n} (${LNAME[n]})|${n}|${LNAME[n]}|layer ${n}|L${n}`;
const LALL = [7, 6, 5, 4, 3, 2, 1].map(n => `Layer ${n} (${LNAME[n]})`);
const lOpts = n => LALL.filter(x => !x.startsWith(`Layer ${n} `));
const PDUS = ["Data", "Segment", "Packet", "Frame", "Bits"];
const OSI_THINGS = { 7: ["HTTP", "DNS", "SMTP", "FTP"], 6: ["TLS/SSL", "Encryption", "Data formatting"], 5: ["Session setup / teardown"],
  4: ["TCP", "UDP", "Port numbers"], 3: ["Router", "IP address", "ICMP"], 2: ["Switch", "MAC address", "ARP"], 1: ["Cable", "Hub", "Radio signal"] };
const OSI_DEVICES = ["Router", "Switch", "Hub", "Cable", "Radio signal"];
const OSI_PHRASE = { "Router": "A router works", "Switch": "A switch works", "Hub": "A hub works", "Cable": "A network cable works", "Radio signal": "A Wi-Fi radio signal works",
  "Port numbers": "Port numbers work", "IP address": "An IP address works", "MAC address": "A MAC address works", "Encryption": "Encryption happens", "Data formatting": "Data formatting happens", "Session setup / teardown": "Setting up and tearing down sessions happens" };
const thingsNotOn = n => Object.entries(OSI_THINGS).filter(([k]) => +k !== n).flatMap(([, v]) => v);
const OSI_HOOK = {
  7: "Layer 7 Application is what the user's apps talk through: HTTP, DNS, SMTP, FTP. Top of the tower, closest to you.",
  6: "Layer 6 Presentation is the translator and the lockbox: it formats data and encrypts it (TLS/SSL).",
  5: "Layer 5 Session is the phone call: it starts, keeps, and hangs up the conversation.",
  4: "Layer 4 Transport carries Segments and decides TCP (reliable) vs UDP (fast). Port numbers live here.",
  3: "Layer 3 Network carries Packets with IP addresses. Routers and ICMP (ping) live here. Think 3 = Router's floor.",
  2: "Layer 2 Data Link carries Frames with MAC addresses. Switches and ARP live here.",
  1: "Layer 1 Physical is raw Bits on the wire: cables, hubs, and radio signals. If you can touch it, it's probably Layer 1."
};
const PDU_HOOK = "PDU = Protocol Data Unit, the name for a chunk of data at each layer. From Layer 7 down: Data, Data, Data, Segment, Packet, Frame, Bits. 'Don't Some People Fear Birthdays' = Data, Segment, Packet, Frame, Bits.";

const MORE = {
  osi: [
    ...[7, 6, 5, 4, 3, 2, 1].flatMap(n => [
      Q("osi-name|" + n, `Layer ${n} of the OSI model is called...`, LNAME[n], Object.values(LNAME).filter(x => x !== LNAME[n]), OSI_HOOK[n] + " Mnemonic from 7 down to 1: All People Seem To Need Data Processing.", true, true),
      Q("osi-name|" + n, `The ${LNAME[n]} layer is Layer number...`, String(n), ["1", "2", "3", "4", "5", "6", "7"].filter(x => x !== String(n)), OSI_HOOK[n] + " Mnemonic from 7 down to 1: All People Seem To Need Data Processing.", true, true),
    ]),
    Q("pdu-def", "What does PDU stand for?", "Protocol Data Unit", ["Packet Delivery Unit", "Port Data Unit", "Physical Data Unit", "Protocol Delivery Use", "Primary Data Unit"], PDU_HOOK, false),
    Q("pdu-def2", "A PDU is...", "What a chunk of data is called at a given OSI layer", ["A device that works at Layer 1", "A type of fiber connector", "A port number range", "An encryption standard", "A routing protocol"], PDU_HOOK, false),
    ...[[4, "Segment"], [3, "Packet"], [2, "Frame"], [1, "Bits"]].flatMap(([n, p]) => [
      Q("pdu|" + n, `What is the PDU at Layer ${n} (${LNAME[n]})?`, p + (p === "Bits" ? "|bit" : "|" + p + "s"), PDUS.filter(x => x !== p), PDU_HOOK),
      Q("pdu|" + n, `A ${p === "Bits" ? "stream of Bits" : p} is the PDU at which layer?`, L(n), lOpts(n), PDU_HOOK),
    ]),
    Q("pdu|upper", "What is the PDU at Layers 7, 6, and 5?", "Data", ["Segment", "Packet", "Frame", "Bits"], PDU_HOOK),
    Object.assign(Q("pdu|all", "Which list gives the PDUs from Layer 7 down to Layer 1?", "Data, Data, Data, Segment, Packet, Frame, Bits", ["Bits, Frame, Packet, Segment, Data, Data, Data", "Data, Segment, Frame, Packet, Bits, Bits, Bits", "Data, Data, Segment, Segment, Packet, Frame, Bits", "Frame, Packet, Segment, Data, Data, Data, Bits"], PDU_HOOK, false), { all: ["L7 Data", "L6 Data", "L5 Data", "L4 Segment", "L3 Packet", "L2 Frame", "L1 Bits"] }),
    Q("pdu|mac", "A Frame carries which kind of address?", "MAC address|mac", ["IP address", "Port number", "URL", "Hostname"], OSI_HOOK[2]),
    Q("pdu|ip", "A Packet carries which kind of address?", "IP address|ip", ["MAC address", "Port number", "Serial number", "Hostname"], OSI_HOOK[3]),
    Q("pdu|port", "A Segment carries which kind of address?", "Port number|port|ports|port numbers", ["MAC address", "IP address", "VLAN ID", "Hostname"], OSI_HOOK[4]),
    ...Object.entries(OSI_THINGS).flatMap(([n, things]) => things.map(t =>
      Q((OSI_DEVICES.includes(t) ? "osi-devl|" : "osi-thing|") + t, `${OSI_PHRASE[t] || t + " works"} at which OSI layer?`, L(+n), lOpts(+n), OSI_HOOK[n]))),
    // device picks (Layers 3, 2, 1) and protocol picks (Layers 7, 6, 4, 3, 2) are separate now
    ...[[3, ["Router"]], [2, ["Switch"]], [1, ["Hub", "Cable", "Radio signal"]]].map(([n, devs]) => Object.assign(
      Q("osi-devpick|" + n, `Which DEVICE works at Layer ${n} (${LNAME[n]})?`, devs.join("|"), OSI_DEVICES.filter(x => !devs.includes(x)), OSI_HOOK[n], true), { all: devs })),
    ...[[7, ["HTTP", "DNS", "SMTP", "FTP"]], [6, ["TLS/SSL"]], [4, ["TCP", "UDP"]], [3, ["IP", "ICMP"]], [2, ["ARP"]]].map(([n, ps]) => Object.assign(
      Q("osi-protopick|" + n, `Which PROTOCOL works at Layer ${n} (${LNAME[n]})?`, ps.join("|"), ["HTTP", "DNS", "TLS/SSL", "TCP", "UDP", "IP", "ICMP", "ARP", "SMTP", "FTP"].filter(x => !ps.includes(x)), OSI_HOOK[n], true), { all: ps })),
    Q("osi-dev|3", "Which DEVICE forwards traffic using IP addresses, and at which layer?", "Router, Layer 3", ["Switch, Layer 2", "Hub, Layer 1", "Router, Layer 2", "Switch, Layer 3", "Hub, Layer 2"], OSI_HOOK[3], false),
    Q("osi-dev|2", "Which DEVICE forwards frames using MAC addresses, and at which layer?", "Switch, Layer 2", ["Router, Layer 3", "Hub, Layer 1", "Switch, Layer 4", "Router, Layer 2", "Hub, Layer 2"], OSI_HOOK[2], false),
    Q("osi-dev|1", "Which DEVICE just repeats bits out every port, and at which layer?", "Hub, Layer 1", ["Switch, Layer 2", "Router, Layer 3", "Hub, Layer 2", "Switch, Layer 1", "Router, Layer 1"], OSI_HOOK[1], false),
    Q("osi-devpdu|router", "A router forwards which PDU?", "Packets|packet", ["Frames", "Bits", "Segments", "Data"], OSI_HOOK[3] + " Router = Layer 3 = Packets."),
    Q("osi-devpdu|switch", "A switch forwards which PDU?", "Frames|frame", ["Packets", "Bits", "Segments", "Data"], OSI_HOOK[2] + " Switch = Layer 2 = Frames."),
    Q("osi-devpdu|hub", "A hub repeats which PDU?", "Bits|bit", ["Frames", "Packets", "Segments", "Data"], OSI_HOOK[1] + " Hub = Layer 1 = Bits."),
    Q("osi-devjob|router", "Which device connects two different networks (subnets) together?", "Router", ["Switch", "Hub", "Cable"], OSI_HOOK[3]),
    Q("osi-devjob|switch", "Which device sends a frame ONLY out the port where the destination MAC lives?", "Switch", ["Hub", "Router", "Cable"], OSI_HOOK[2]),
    Q("osi-devjob|hub", "Which device blindly sends everything out every port?", "Hub", ["Switch", "Router", "Firewall"], OSI_HOOK[1]),
    Q("pdu|tcp", "TCP at Layer 4 chops data into which PDU?", "Segments|segment", ["Packets", "Frames", "Bits", "Data"], PDU_HOOK),
    Q("pdu|macL", "Which layer's PDU (the Frame) carries the MAC address?", L(2), lOpts(2), PDU_HOOK),
    Q("pdu|ipL", "Which layer's PDU (the Packet) carries the IP address?", L(3), lOpts(3), PDU_HOOK),
    Q("osi-proto|arp", "Which Layer 2 protocol finds the MAC address for an IP address?", "ARP", ["ICMP", "DNS", "TCP", "NTP", "DHCP"], OSI_HOOK[2]),
    Q("osi-proto|icmp", "ping uses which Layer 3 protocol?", "ICMP", ["ARP", "UDP", "TCP", "SMTP", "TLS"], OSI_HOOK[3]),
    Q("osi-proto|tcp", "Which Layer 4 protocol is connection-oriented and reliable?", "TCP", ["UDP", "ICMP", "ARP", "IP", "HTTP"], OSI_HOOK[4]),
    Q("osi-proto|udp", "Which Layer 4 protocol is connectionless and fast (no delivery check)?", "UDP", ["TCP", "ICMP", "ARP", "IP", "TLS"], OSI_HOOK[4]),
    Q("osi-scn|1", "'It's a Layer 1 problem.' What do you check first?", "The cable / physical connection", ["The IP address", "The DNS server", "The switch's MAC table", "The firewall port rules", "The web app"], OSI_HOOK[1], false),
    Q("osi-scn|2", "'It's a Layer 2 problem.' What are you looking at?", "Switch, MAC addresses, VLANs", ["Cables and hubs", "IP routing", "TCP/UDP ports", "The web browser", "Encryption"], OSI_HOOK[2], false),
    Q("osi-scn|3", "'It's a Layer 3 problem.' What are you looking at?", "IP addressing and routing", ["Cables and hubs", "MAC addresses", "TCP/UDP ports", "The app itself", "Session setup"], OSI_HOOK[3], false),
    Q("osi-scn|4", "A firewall rule blocks TCP port 443. Which layer is that rule working at?", L(4), lOpts(4), OSI_HOOK[4]),
    ...[["People", 6], ["Seem", 5], ["To", 4], ["Need", 3], ["Data", 2], ["Processing", 1]].map(([w, n]) =>
      Q("osi-mn|" + w, `In 'All People Seem To Need Data Processing' (7 down to 1), '${w}' stands for...`, L(n), lOpts(n), OSI_HOOK[n] + " All(7) People(6) Seem(5) To(4) Need(3) Data(2) Processing(1).")),
  ],

  ports: [
    ...[["Secure replacement for Telnet (23)?", "22", "SFTP / SSH"], ["Secure version of HTTP (80)?", "443", "HTTPS"], ["Secure version of LDAP (389)?", "636", "LDAPS"],
      ["Secure mail submission instead of SMTP 25?", "587", "SMTPS"], ["Remote desktop into a Windows server?", "3389", "RDP"], ["Sync every device's clock?", "123", "NTP"],
      ["Windows file sharing?", "445", "SMB"], ["Set up a VoIP phone call?", "5060/5061|5060 5061", "SIP"], ["Monitor devices and receive traps?", "161/162|161 162", "SNMP"],
      ["Directory lookups (Active Directory) in plain text?", "389", "LDAP"], ["Hand out IP address leases?", "67/68|67 68", "DHCP"], ["Turn names into IP addresses?", "53", "DNS"],
      ["Send email from server to server?", "25", "SMTP"], ["Collect log messages from routers?", "514", "Syslog"], ["Query a Microsoft SQL Server database?", "1433", "SQL Server"],
      ["Copy a config file with no login (trivial)?", "69", "TFTP"], ["Transfer files with a login, unencrypted?", "20/21|20 21", "FTP"], ["Cisco device admin login (AAA, TCP)?", "49", "TACACS+"],
      ["Wi-Fi 802.1X login checked by an AAA server (UDP)?", "1812/1813|1812 1813", "RADIUS"], ["Load an unencrypted web page?", "80", "HTTP"]]
      .map(([ask, a, proto]) => Q("portscn|" + proto, "Which port do you open to... " + ask, a, PORTS.map(r => r[1].split("|")[0]).concat(["49", "1812/1813"]).filter(x => !a.split("|").includes(x)), ITEM_HOOKS.port[proto])),
    ...[["TFTP", "UDP"], ["DHCP", "UDP"], ["NTP", "UDP"], ["SNMP", "UDP"], ["Syslog", "UDP"], ["RADIUS", "UDP"], ["SFTP / SSH", "TCP"], ["Telnet", "TCP"], ["HTTP", "TCP"],
      ["HTTPS", "TCP"], ["SMTP", "TCP"], ["FTP", "TCP"], ["SMB", "TCP"], ["TACACS+", "TCP"], ["DNS", "Both (UDP for queries, TCP for zone transfers)|both"]]
      .map(([p, a]) => Q("tcpudp|" + p, `${p} mainly rides on TCP or UDP?`, a, ["TCP", "UDP", "Both (UDP for queries, TCP for zone transfers)"].filter(x => x !== a.split("|")[0]),
        "TCP = reliable, connection-oriented (web, mail, logins, file shares). UDP = fast, no handshake (DHCP, TFTP, NTP, SNMP, Syslog, RADIUS). DNS uses both.", false)),
  ],

  subnet: [
    ...[["/25", "255.255.255.128"], ["/26", "255.255.255.192"], ["/27", "255.255.255.224"], ["/28", "255.255.255.240"], ["/29", "255.255.255.248"], ["/30", "255.255.255.252"], ["/24", "255.255.255.0"], ["/16", "255.255.0.0"], ["/8", "255.0.0.0"]]
      .flatMap(([c, m]) => [Q("dotted|" + c, `Write ${c} as a full dotted-decimal mask.`, m, ["255.255.255.128", "255.255.255.192", "255.255.255.224", "255.255.255.240", "255.255.255.248", "255.255.255.252", "255.255.255.0", "255.255.0.0", "255.0.0.0"].filter(x => x !== m),
        "Count the 1 bits: every full octet is 255, then the leftover bits use the chart 128, 192, 224, 240, 248, 252, 254, 255."),
        Q("dotted|" + c, `${m} is which CIDR prefix?`, c, ["/8", "/16", "/24", "/25", "/26", "/27", "/28", "/29", "/30"].filter(x => x !== c), "Each 255 is 8 bits. Then 128=+1, 192=+2, 224=+3, 240=+4, 248=+5, 252=+6.")]),
    ...[["at least 50 hosts", "/26", "/26 gives 62 usable. /27 only gives 30."], ["at least 100 hosts", "/25", "/25 gives 126. /26 only gives 62."], ["at least 20 hosts", "/27", "/27 gives 30. /28 only gives 14."],
      ["at least 10 hosts", "/28", "/28 gives 14. /29 only gives 6."], ["at least 5 hosts", "/29", "/29 gives 6. /30 only gives 2."], ["exactly 2 hosts on a classic router link", "/30", "/30 = 4 addresses - 2 = 2 usable."]]
      .map(([need, a, h]) => Q("fit|" + need, `Smallest subnet that fits ${need}?`, a, ["/24", "/25", "/26", "/27", "/28", "/29", "/30"].filter(x => x !== a), h + " Usable hosts = 2^(32 - prefix) - 2.")),
    ...[["192.168.1.77/26", "192.168.1.64", "192.168.1.127", 64], ["10.0.0.45/28", "10.0.0.32", "10.0.0.47", 16], ["172.16.5.130/25", "172.16.5.128", "172.16.5.255", 128],
      ["192.168.10.99/27", "192.168.10.96", "192.168.10.127", 32], ["10.1.1.13/29", "10.1.1.8", "10.1.1.15", 8], ["192.168.0.200/30", "192.168.0.200", "192.168.0.203", 4]]
      .flatMap(([ip, net, bc, blk]) => {
        const base = ip.split(".").slice(0, 3).join(".") + ".";
        const n = +net.split(".")[3], b = +bc.split(".")[3];
        const near = v => [v - blk, v + blk, v + 1, v - 1, v + blk / 2, v - blk / 2, v - 2].filter(x => x >= 0 && x <= 255 && x !== v).map(x => base + x);
        const h = `Block size ${blk}. Networks sit on multiples of ${blk}; broadcast is the next network minus 1.`;
        return [Q("calc|" + ip, `Network address of ${ip}?`, net, near(n), h), Q("calc|" + ip, `Broadcast address of ${ip}?`, bc, near(b), h),
          Q("calc|" + ip, `First usable host in ${ip}'s subnet?`, base + (n + 1), near(n + 1), h + " First host = network + 1.")];
      }),
    Q("sub-bits", "The 8 bit values of an octet, left to right, start with...", "128 64 32 16|128, 64, 32, 16", ["1 2 4 8", "256 128 64 32", "100 50 25 12", "64 32 16 8"], "Start at 128 and keep halving: 128 64 32 16 8 4 2 1.", false),
    Q("sub-23", "How many usable hosts does a /23 have?", "510", ["254", "512", "1022", "256", "126"], "2^(32-23) - 2 = 512 - 2 = 510."),
    Q("sub-22", "How many usable hosts does a /22 have?", "1022", ["510", "1024", "2046", "254", "4094"], "2^(32-22) - 2 = 1024 - 2 = 1022."),
    Q("sub-20", "/20 has what mask value in the 3rd octet?", "240", ["224", "248", "252", "192", "255"], "/17-/24 repeat the chart in the 3rd octet. /20 = 4 bits in = 240."),
    Q("sub-32", "A /32 is used for...", "A single host route|one host|single host", ["A point-to-point link", "A whole Class C", "Broadcast", "Multicast"], "/32 = 1 address: exactly one host.", false),
  ],

  tshoot: [
    ...[["You check the change log to see if anything was updated last night.", 1], ["You ask the user to show you exactly what error they see.", 1], ["You try to make the problem happen again yourself.", 1],
      ["You suspect a bad patch cable might be the cause.", 2], ["You 'question the obvious' and pick a top-down OSI approach.", 2], ["You swap in a known-good cable to see if the link comes up.", 3],
      ["The theory is confirmed, so you decide what to do next.", 3], ["You plan the fix for the maintenance window and list who it might affect.", 4], ["You replace the switch, or escalate to Tier 2 because it's beyond your access.", 5],
      ["You have the user confirm it works and add monitoring so it doesn't come back.", 6], ["You write up the cause, the fix, and lessons learned in the ticket.", 7]]
      .map(([s, n]) => Q("tsscn|" + s, "Which troubleshooting step is this? " + s, `Step ${n}: ${TSHOOT[n - 1]}|${n}|step ${n}`, TSHOOT.map((t, i) => `Step ${i + 1}: ${t}`).filter((_, i) => i !== n - 1),
        "Detective order: Identify, Theory, Test, Plan, Implement (or escalate), Verify (+ prevent), Document. 'I Think This Plan Is Very Durable.'")),
    Q("ts-dup", "Duplicating the problem belongs to which step?", "Step 1: Identify the problem|1", TSHOOT.slice(1).map((t, i) => `Step ${i + 2}: ${t}`), "Step 1 gathers info: question users, find symptoms, ask what changed, duplicate the problem.", true),
    Q("ts-effects", "'Identify potential effects' belongs to which step?", "Step 4: Establish a plan of action|4", TSHOOT.map((t, i) => `Step ${i + 1}: ${t}`).filter((_, i) => i !== 3), "Step 4 is the plan: before you change anything, think about what it could break.", true),
  ],

  ad: [
    Q("adscn|ospf-rip", "A router hears the same /24 from OSPF and RIP. Which does it use?", "OSPF", ["RIP", "Both, load balanced", "Neither"], "OSPF 110 beats RIP 120: lower AD wins.", true),
    Q("adscn|static-ospf", "Same route from a static route and OSPF. Which wins?", "Static", ["OSPF", "Both", "Neither"], "Static (1) is trusted more than any routing protocol.", true),
    Q("adscn|eigrp-ospf", "Same route from EIGRP and OSPF. Which wins?", "EIGRP", ["OSPF", "Both", "Neither"], "EIGRP 90 beats OSPF 110.", true),
    Q("adscn|bgp-eigrp", "Same route from external BGP and EIGRP. Which wins?", "BGP (external)|bgp|ebgp", ["EIGRP", "Both", "Neither"], "eBGP is 20, EIGRP is 90.", false),
    Q("adscn|255", "A route with AD 255 is...", "Never used (untrusted)", ["Always preferred", "A static route", "A directly connected route"], "255 = unknown = never installed in the routing table.", false),
    Q("adscn|prefix", "10.1.0.0/16 via OSPF and 10.1.1.0/24 via RIP. A packet to 10.1.1.5 takes...", "The RIP /24 route", ["The OSPF /16 route", "Both", "The default route"], "Longest prefix match is checked BEFORE admin distance. /24 is more specific than /16.", false),
    Q("adscn|order", "First tiebreaker when choosing a route?", "Longest prefix match", ["Lowest AD", "Lowest metric", "Highest bandwidth"], "1) Longest prefix 2) Lowest AD 3) Lowest metric.", false),
    Q("adscn|order3", "Last tiebreaker when choosing a route?", "Lowest metric", ["Longest prefix match", "Lowest AD", "Newest route"], "1) Longest prefix 2) Lowest AD 3) Lowest metric.", false),
  ],

  syslog: [
    Q("sl|most", "Which syslog level is the MOST severe?", "0 Emergency|0|emergency", ["7 Debug", "3 Error", "1 Alert"], "Lower number = scarier. 0 is the building on fire.", true),
    Q("sl|least", "Which syslog level is the LEAST severe (most chatty)?", "7 Debug|7|debug", ["0 Emergency", "6 Informational", "5 Notice"], "7 Debug is everything, including the chatter.", true),
    Q("sl|lower", "Lower syslog numbers mean...", "More severe", ["Less severe", "More verbose", "Older messages"], "0 = Emergency, 7 = Debug. Low number, big problem.", false),
    Q("sl|lvl4", "Logging set to level 4 sends which messages?", "Levels 0 through 4", ["Only level 4", "Levels 4 through 7", "Everything"], "A logging level includes itself and everything more severe (lower numbers).", false),
    Q("sl|mn", "Mnemonic for syslog 0 to 7?", "Every Awesome Cisco Engineer Will Need Ice cream Daily", ["All People Seem To Need Data Processing", "Do Our Requests Always", "I Think This Plan Is Very Durable"], "Emergency, Alert, Critical, Error, Warning, Notice, Informational, Debug.", false),
  ],

  wifi: [
    ...[["11 Mbps", "802.11b"], ["600 Mbps", "802.11n"], ["6.9 Gbps", "802.11ac"], ["9.6 Gbps", "802.11ax"]]
      .map(([s, std]) => Q("wfspd|" + s, `Which standard tops out around ${s}?`, std, WIFI.map(r => r[0]).filter(x => x !== std), "Speeds climb with each generation: b 11, a/g 54, n 600 Mbps, ac 6.9 Gbps, ax 9.6 Gbps.")),
    Q("wf|54-24", "54 Mbps on 2.4 GHz is which standard?", "802.11g", ["802.11a", "802.11b", "802.11n"], "g = 'good old 2.4' at 54. a = 54 on 5 GHz."),
    Q("wf|54-5", "54 Mbps on 5 GHz is which standard?", "802.11a", ["802.11g", "802.11b", "802.11ac"], "a came first on 5 GHz. g copied the 54 onto 2.4."),
    Q("wf|only24", "Which standards are 2.4 GHz ONLY?", "802.11b and 802.11g", ["802.11a and 802.11ac", "802.11n and 802.11ax", "802.11a and 802.11b"], "b and g are the 2.4-only pair. a and ac are 5-only.", false),
    Q("wf|only5", "Which standards are 5 GHz ONLY?", "802.11a and 802.11ac", ["802.11b and 802.11g", "802.11n and 802.11ax", "802.11g and 802.11n"], "a and ac are 5-only. ('a' for 'away from 2.4')", false),
    Q("wf|6ghz", "Which standard adds the 6 GHz band?", "802.11ax (Wi-Fi 6E)|802.11ax|wifi 6e|6e", ["802.11ac", "802.11n", "802.11a"], "Wi-Fi 6E = the E stands for Extended into 6 GHz."),
    Q("wf|why", "Why use channels 1, 6, and 11 on 2.4 GHz?", "They don't overlap", ["They're the fastest", "They're 5 GHz channels", "They avoid DFS"], "2.4 GHz channels are 5 MHz apart but 20 MHz wide, so only 1, 6, 11 don't step on each other.", false),
  ],

  copper: [
    Q("cu|10g100", "Minimum category for 10GBASE-T at the full 100 m?", "Cat 6A|6a", ["Cat 6", "Cat 5e", "Cat 8"], "Cat 6 only does 10G for 55 m. Cat 6A (Augmented) does the full 100 m."),
    Q("cu|1g", "Minimum category for 1000BASE-T (gigabit)?", "Cat 5e|5e", ["Cat 5", "Cat 6", "Cat 6A"], "5e = 'enhanced' to gigabit."),
    Q("cu|100", "Cat 5 tops out at which speed?", "100 Mbps (100BASE-TX)|100 mbps|100base-tx|100", ["1 Gbps", "10 Gbps", "40 Gbps"], "Cat 5 = 100BASE-TX = 100 Mbps."),
    Q("cu|dist", "Standard max distance for most twisted-pair Ethernet?", "100 m|100", ["55 m", "30 m", "185 m", "500 m"], "100 m is the magic number. Exceptions: Cat 6 at 10G = 55 m, Cat 8 = 30 m."),
    Q("cu|t", "In 1000BASE-T, what does the T mean?", "Twisted pair", ["Thick coax", "Terabit", "Transceiver"], "BASE-T = baseband over Twisted pair. F/S/L in fiber names = Fiber/Short/Long.", false),
    Q("cu|8", "Cat 8 is built for...", "Short 40G runs in the data center (30 m)", ["Long office runs (100 m)", "Phone lines", "PoE only"], "Cat 8 = 40GBASE-T but only 30 m, so think switch-to-server in a rack.", false),
  ],

  fiber: [
    Q("fb|lr", "Which standard reaches 10 km on single mode?", "10GBASE-LR", ["10GBASE-SR", "1000BASE-SX", "100BASE-FX"], "L = Long (single mode, km). S = Short (multimode, meters)."),
    Q("fb|sr", "Which 10G standard is short-range multimode at 850 nm?", "10GBASE-SR", ["10GBASE-LR", "1000BASE-LX", "100BASE-FX"], "S = Short = multimode = 850 nm."),
    Q("fb|sx", "Which gigabit standard is multimode at 850 nm?", "1000BASE-SX", ["1000BASE-LX", "10GBASE-LR", "100BASE-FX"], "SX = Short, multimode, 850 nm."),
    Q("fb|lx", "Which standard runs on BOTH multimode and single mode?", "1000BASE-LX", ["1000BASE-SX", "10GBASE-SR", "10GBASE-LR"], "LX = Long-ish: 550 m on MMF, 5 km on SMF."),
    Q("fb|fx", "Which is the 100 Mbps fiber standard?", "100BASE-FX", ["1000BASE-SX", "10GBASE-SR", "100BASE-TX"], "FX = Fast Ethernet over fiber, 1300 nm, ~4 km (TX is the copper one)."),
    Q("fb|s", "In SX and SR, the S means...", "Short (multimode)", ["Single mode", "Secure", "Standard"], "S = Short, L = Long. Don't confuse S with Single mode.", false),
    Q("fb|mmf", "Multimode fiber jackets are usually...", "Orange or aqua", ["Yellow", "Blue", "Black"], "Yellow = single mode (long, laser). Orange/aqua = multimode (short).", false),
    Q("fb|850", "850 nm is used by which fiber type?", "Multimode (MMF)|mmf|multimode", ["Single mode (SMF)", "Both equally", "Copper"], "Short wavelength (850) = short distance = multimode.", false),
  ],

  poe: [
    Q("pw|12", "A VoIP phone needs 12 W. Minimum standard?", "PoE (802.3af)|poe|802.3af", ["PoE+ (802.3at)", "PoE++ Type 3 (802.3bt)", "PoE++ Type 4 (802.3bt)"], "af = 15.4 W covers anything up to that."),
    Q("pw|25", "A PTZ camera needs 25 W. Minimum standard?", "PoE+ (802.3at)|poe+|802.3at", ["PoE (802.3af)", "PoE++ Type 3 (802.3bt)", "PoE++ Type 4 (802.3bt)"], "at = 30 W. 'PoE+ = 30, the plus adds double.'"),
    Q("pw|45", "A Wi-Fi 6 AP needs 45 W. Minimum standard?", "PoE++ Type 3 (802.3bt)|type 3|802.3bt", ["PoE+ (802.3at)", "PoE (802.3af)", "PoE++ Type 4 (802.3bt)"], "Type 3 = 60 W. Type 4 = 100 W."),
    Q("pw|90", "A small display needs 90 W. Minimum standard?", "PoE++ Type 4 (802.3bt)|type 4", ["PoE++ Type 3 (802.3bt)", "PoE+ (802.3at)", "PoE (802.3af)"], "Only Type 4 reaches 100 W."),
    Q("pw|std30", "Which IEEE standard delivers 30 W?", "802.3at", ["802.3af", "802.3bt", "802.3ad"], "a-F = Fifteen, a-T = Thirty, b-T = Big (60/100)."),
    Q("pw|std15", "802.3af delivers up to...", "15.4 W|15.4", ["30 W", "60 W", "100 W"], "a-F = Fifteen (15.4 W)."),
  ],

  ipv4: [
    Q("v4|172in", "Is 172.20.5.1 a private address?", "Yes, private Class B", ["No, it's public", "Yes, private Class A", "No, it's APIPA"], "Private Class B is 172.16 through 172.31. 20 is inside that range.", false),
    Q("v4|172out", "Is 172.32.0.1 a private address?", "No, it's public", ["Yes, private Class B", "Yes, private Class C", "No, it's loopback"], "Private 172 stops at 172.31. 172.32 is public.", false),
    Q("v4|apipa", "A PC shows 169.254.10.20. What happened?", "It couldn't reach a DHCP server", ["It has a static IP", "It's on a private Class B", "It's using IPv6"], "169.254 = APIPA = 'I asked DHCP and nobody answered.'", false),
    Q("v4|cls150", "150.10.1.1 is which class?", "B", ["A", "C", "D"], "B = 128-191."),
    Q("v4|cls200", "200.1.1.1 is which class?", "C", ["A", "B", "D"], "C = 192-223."),
    Q("v4|cls10", "10.200.3.4 is which class?", "A", ["B", "C", "E"], "A = 1-126. 10.x is also private."),
    Q("v4|cls230", "230.0.0.5 is which class?", "D", ["C", "E", "B"], "D = 224-239 = multicast."),
    Q("v4|127", "Pinging 127.0.0.1 tests...", "Your own computer's TCP/IP stack", ["The default gateway", "The DNS server", "The internet"], "127 = loopback = talking to yourself.", false),
    Q("v4|172rng", "The private Class B range runs from 172.16 to...", "172.31", ["172.32", "172.255", "172.20"], "172.16.0.0/12 = 172.16 through 172.31."),
  ],

  ipv6: [
    Q("v6|fe80", "An address starting with fe80 is...", "Link-local", ["Global unicast", "Unique local", "Multicast", "Loopback"], "fe80 = 'free 80' = link-local, auto-made, never routed."),
    Q("v6|fd", "An address starting with fd is...", "Unique local (like private)|unique local", ["Link-local", "Global unicast", "Multicast"], "fc00::/7, usually fd..., is IPv6's version of private."),
    Q("v6|2001", "An address starting with 2001 is...", "Global unicast (public)|global unicast", ["Link-local", "Unique local", "Multicast"], "2000::/3 = anything starting with 2 or 3 = public."),
    Q("v6|ff02", "An address starting with ff02 is...", "Multicast", ["Link-local", "Broadcast", "Loopback"], "ff = 'for friends' = multicast. IPv6 has no broadcast."),
    Q("v6|nobc", "IPv6 replaces broadcast with...", "Multicast", ["Anycast only", "Unicast", "APIPA"], "No broadcast in IPv6. Multicast does that job.", true),
    Q("v6|short", "Shorten 2001:0db8:0000:0000:0000:0000:0000:0001", "2001:db8::1", ["2001:db8:1", "2001::db8::1", "2001:0db8::0001", "2001:db8:0:1"], "Drop leading zeros in each group, then replace ONE run of all-zero groups with ::.", false),
    Q("v6|dc", ":: can appear how many times in one address?", "Once|1|one", ["Twice", "As many as needed", "Never"], "Only once, or you couldn't tell how many zeros each :: hides."),
    Q("v6|groups", "An IPv6 address has how many groups of 16 bits?", "8|eight", ["4", "6", "16"], "8 groups x 16 bits = 128 bits."),
    Q("v6|dual", "Running IPv4 and IPv6 side by side on the same devices is...", "Dual stack", ["Tunneling", "NAT64", "SLAAC"], "Dual stack = both stacks at once."),
    Q("v6|nat64", "Letting IPv6-only clients reach IPv4 servers is...", "NAT64", ["Dual stack", "SLAAC", "EUI-64"], "NAT64 translates 6 to 4."),
  ],

  t568: [
    ...["White/Green", "Green", "White/Orange", "Blue", "White/Blue", "Orange", "White/Brown", "Brown"].map((c, i) =>
      Q("t568a|" + (i + 1), `T568A pin ${i + 1} is...`, c, ["White/Orange", "Orange", "White/Green", "Blue", "White/Blue", "Green", "White/Brown", "Brown"].filter(x => x !== c),
        "T568A = T568B with orange and green swapped (pins 1-2 and 3-6). Blue and brown never move.")),
    Q("t568|same", "Which pins are the same in T568A and T568B?", "4, 5, 7, 8|4 5 7 8|4,5,7,8", ["1, 2, 3, 6", "1, 2, 7, 8", "3, 4, 5, 6"], "Blue (4, 5) and brown (7, 8) stay put. Only orange and green trade places.", false),
    Q("t568|pc", "PC to a switch normally uses which cable?", "Straight-through", ["Crossover", "Rollover / console"], "Different device types = straight-through (same standard both ends).", false),
    Q("t568|sw", "Old switch to switch without auto-MDIX uses which cable?", "Crossover", ["Straight-through", "Rollover / console"], "Like devices = crossover (A on one end, B on the other).", false),
    Q("t568|con", "Laptop to a router's console port uses which cable?", "Rollover / console", ["Straight-through", "Crossover"], "Console = rollover: pins fully reversed (1-8, 2-7...).", false),
  ],

  conn: [
    Q("cn|modem", "Connecting a cable modem to the wall's coax uses...", "F-type", ["BNC", "RJ45", "LC"], ITEM_HOOKS.conn["F-type"]),
    Q("cn|sfp", "Which small fiber connector fits SFP modules?", "LC", ["SC", "ST", "MPO"], ITEM_HOOKS.conn["LC"]),
    Q("cn|40", "A 40 Gbps transceiver is...", "QSFP", ["SFP", "SFP+", "QSFP28"], ITEM_HOOKS.conn["QSFP / QSFP28"]),
    Q("cn|100", "A 100 Gbps transceiver is...", "QSFP28", ["QSFP", "SFP+", "SFP"], ITEM_HOOKS.conn["QSFP / QSFP28"]),
    Q("cn|10", "A 10 Gbps transceiver is...", "SFP+", ["SFP", "QSFP", "QSFP28"], ITEM_HOOKS.conn["SFP / SFP+"]),
    Q("cn|pins", "How many pins does an RJ45 have?", "8|eight", ["4", "6", "2"], ITEM_HOOKS.conn["RJ45"]),
  ],

  ieee: [
    Q("ie|tag", "Which standard tags frames with a VLAN ID on a trunk?", "802.1Q", ["802.1X", "802.3ad", "802.1D"], "Q = Queue of VLAN tags on the trunk."),
    Q("ie|rstp", "Rapid STP (RSTP) is...", "802.1w", ["802.1D", "802.1Q", "802.1X"], "w = 'whoosh', the rapid one. D = the original Dinosaur STP."),
    Q("ie|stp", "The original Spanning Tree Protocol is...", "802.1D", ["802.1w", "802.1Q", "802.3ad"], "D = Dinosaur, the original STP."),
    Q("ie|lacp", "Bundling several links into one faster logical link is...", "802.3ad (802.1AX)|802.3ad|802.1ax|lacp", ["802.1Q", "802.1X", "802.3af"], "ad = 'add' links together (LACP)."),
    Q("ie|radius", "802.1X sends login checks to which AAA server?", "RADIUS", ["TACACS+", "LDAP", "DNS"], "802.1X = EAP from the client, checked by a RADIUS server."),
    Q("ie|eap", "802.1X uses which authentication framework?", "EAP", ["SAE", "IKE", "SAML"], "EAP over LAN (EAPoL) is how 802.1X carries the login."),
  ],

  routing: [
    Q("rt|hop", "Which routing protocol uses hop count?", "RIP", ["OSPF", "EIGRP", "BGP"], "RIP = Really Inefficient Protocol: just counts hops, max 15."),
    Q("rt|max", "RIP's maximum hop count is...", "15", ["16", "255", "100"], "15 is the max. 16 = unreachable."),
    Q("rt|areas", "Which protocol uses areas, with area 0 as the backbone?", "OSPF", ["RIP", "EIGRP", "BGP"], "OSPF = Open Shortest Path First: link state, cost, areas."),
    Q("rt|cost", "OSPF's metric is...", "Cost", ["Hop count", "Path attributes", "Delay only"], "OSPF picks the lowest cost (based on bandwidth)."),
    Q("rt|as", "Which protocol routes between autonomous systems on the internet?", "BGP", ["OSPF", "RIP", "EIGRP"], "BGP = the Border Gateway between ASes. Path vector."),
    Q("rt|ls", "OSPF is which type of routing protocol?", "Link state", ["Distance vector", "Path vector", "Advanced distance vector"], "Link state: every router knows the whole map."),
    Q("rt|pv", "BGP is which type of routing protocol?", "Path vector", ["Link state", "Distance vector", "Advanced distance vector"], "Path vector: picks routes by the list of ASes in the path."),
    Q("rt|adv", "EIGRP is which type of routing protocol?", "Advanced distance vector", ["Link state", "Path vector", "Distance vector"], "EIGRP = Cisco's advanced (hybrid) distance vector."),
  ],

  switching: [
    Q("sw|first", "First STP state when a port comes up?", "Blocking", ["Listening", "Learning", "Forwarding"], "Blocking, Listening, Learning, Forwarding: 'Big Lions Love Food'."),
    Q("sw|learn", "In which STP state does a port learn MACs but NOT forward yet?", "Learning", ["Listening", "Blocking", "Forwarding"], "Big Lions Love Food: Learning is step 3, right before Forwarding."),
    Q("sw|fwd", "In which STP state does a port finally send user traffic?", "Forwarding", ["Learning", "Listening", "Blocking"], "Big Lions Love Food: Forwarding is last."),
    Q("sw|dis", "The extra STP state for a shut-down port is...", "Disabled", ["Blocking", "Error", "Down"], "Disabled = admin shut it off."),
    Q("sw|nat", "Default native VLAN on a trunk is VLAN...", "1", ["0", "10", "4095"], "Native VLAN is untagged and defaults to 1."),
    Q("sw|mtu", "Standard Ethernet MTU is...", "1500", ["9000", "1518", "64"], "1500 bytes of payload. Jumbo frames go up to ~9000."),
    Q("sw|pc", "A PC plugs into which switch port type?", "Access port", ["Trunk port", "SVI", "Native VLAN"], "Access = one VLAN, untagged, end device."),
    Q("sw|trunk", "Two switches carrying many VLANs connect with a...", "Trunk port", ["Access port", "SVI", "Console port"], "Trunk = many VLANs, 802.1Q tagged."),
    Q("sw|svi", "A Layer 3 switch routes between VLANs using...", "SVI", ["Trunk port", "Native VLAN", "Access port"], "SVI = Switched Virtual Interface, the VLAN's virtual router port."),
  ],

  dns: [
    ...["Discover", "Offer", "Request", "Acknowledge"].map((s, i) => Q("dora|" + s, `DORA step ${i + 1} is...`, s, ["Discover", "Offer", "Request", "Acknowledge", "Assign", "Reply"].filter(x => x !== s), "Dora: Discover, Offer, Request, Acknowledge.")),
    Q("dora|offer", "Who sends the DHCP Offer?", "The DHCP server", ["The client", "The DNS server", "The router"], "Client Discovers, server Offers, client Requests, server Acknowledges.", false),
    Q("dnsx|www", "www.example.com is an alias for example.com. Which record?", "CNAME", ["A", "MX", "PTR"], ITEM_HOOKS.dnsr && ITEM_HOOKS.dnsr["CNAME"]),
    Q("dnsx|spf", "An SPF anti-spam entry lives in which record?", "TXT", ["MX", "A", "NS"], ITEM_HOOKS.dnsr && ITEM_HOOKS.dnsr["TXT"]),
    Q("dnsx|rev", "Looking up a name FROM an IP uses which record?", "PTR", ["A", "CNAME", "AAAA"], ITEM_HOOKS.dnsr && ITEM_HOOKS.dnsr["PTR"]),
    Q("dnsx|v6", "A hostname's IPv6 address is in which record?", "AAAA", ["A", "MX", "TXT"], ITEM_HOOKS.dnsr && ITEM_HOOKS.dnsr["AAAA"]),
    Q("dnsx|mail", "Where should email for example.com be delivered? Which record?", "MX", ["TXT", "NS", "A"], ITEM_HOOKS.dnsr && ITEM_HOOKS.dnsr["MX"]),
  ],

  dr: [
    Q("drx|rpo", "'We can lose at most 4 hours of data.' That's the...", "RPO", ["RTO", "MTTR", "MTBF"], "RPO = Recovery POINT: the point in time you roll back to (data loss)."),
    Q("drx|rto", "'We must be back online within 2 hours.' That's the...", "RTO", ["RPO", "MTBF", "MTTR"], "RTO = Recovery TIME: how long you can be down."),
    Q("drx|mtbf", "A higher MTBF means the device is...", "More reliable", ["Less reliable", "Faster to repair", "Cheaper"], "MTBF = Mean Time Between Failures. Bigger gap = fails less often.", false),
    Q("drx|mttr", "A lower MTTR means...", "Repairs are faster", ["Failures are rarer", "Backups are newer", "The site is colder"], "MTTR = Mean Time To Repair. Lower = back up faster.", false),
    Q("drx|hot", "A site with live hardware and current data, ready right away, is a...", "Hot site", ["Warm site", "Cold site"], "Hot = ready now. Warm = some gear. Cold = empty room."),
    Q("drx|cold", "The cheapest but slowest recovery site is a...", "Cold site", ["Hot site", "Warm site"], "Cold = just space and power. Cheap, slow."),
    Q("drx|warm", "A site with hardware but you still restore data first is a...", "Warm site", ["Hot site", "Cold site"], "Warm = partly ready."),
  ],

  secp: [
    Q("scx|udp", "Which AAA protocol uses UDP and encrypts only the password?", "RADIUS", ["TACACS+", "SAML", "LDAPS"], ITEM_HOOKS.port["RADIUS"]),
    Q("scx|tcp", "Which AAA protocol uses TCP 49 and encrypts the whole payload?", "TACACS+", ["RADIUS", "SNMPv3", "SAML"], ITEM_HOOKS.port["TACACS+"]),
    Q("scx|sso", "Web single sign-on using XML is...", "SAML", ["RADIUS", "IKE", "SAE"], "SAML = Security Assertion Markup Language: XML tickets for SSO."),
    Q("scx|v2c", "SNMPv2c secures access with...", "Community strings (plain text)|community strings", ["AES encryption", "Certificates", "SAE"], "v2c = Community strings in plain text. v3 adds auth + encryption.", false),
    Q("scx|sae", "WPA3 replaces the pre-shared key handshake with...", "SAE", ["AES-CCMP", "TKIP", "EAP"], "SAE = Simultaneous Authentication of Equals: WPA3's stronger handshake."),
    Q("scx|esp", "Which IPSec part actually encrypts the data?", "ESP", ["AH", "IKE", "SAE"], "ESP = Encapsulating Security Payload: Encrypts. AH = Authentication Header: integrity only."),
    Q("scx|ah", "Which IPSec part gives integrity but NO encryption?", "AH", ["ESP", "IKE", "TLS"], "AH = Authentication Header: proves it wasn't changed, but anyone can read it."),
  ],

  cloud: [
    Q("clx|gmail", "Using Gmail or Microsoft 365 is which model?", "SaaS", ["PaaS", "IaaS"], "SaaS = Software: you just use the app."),
    Q("clx|code", "You upload your code and the provider runs it. Which model?", "PaaS", ["SaaS", "IaaS"], "PaaS = Platform: you bring the code."),
    Q("clx|vm", "You rent VMs and manage the OS yourself. Which model?", "IaaS", ["SaaS", "PaaS"], "IaaS = Infrastructure: you get raw VMs, you manage OS and up."),
    Q("clx|most", "Which model gives YOU the most to manage?", "IaaS", ["SaaS", "PaaS"], "Pizza: IaaS = make at home, PaaS = take-and-bake, SaaS = delivery."),
    Q("clx|least", "Which model gives YOU the least to manage?", "SaaS", ["IaaS", "PaaS"], "SaaS = delivered pizza: just eat it."),
  ],

  cmds: [
    Q("cmx|hop", "Which hop on the path is dropping traffic? Run...", "traceroute|tracert|traceroute / tracert", ["ping", "netstat", "arp -a"], "traceroute shows every hop; ping only says yes/no."),
    Q("cmx|dns", "Does the name resolve to the right IP? Run...", "nslookup|dig|nslookup / dig", ["ping", "netstat", "tcpdump"], "nslookup / dig talk directly to DNS."),
    Q("cmx|ports", "What ports is this PC listening on right now? Run...", "netstat", ["nmap", "arp -a", "traceroute"], "netstat = network statistics for THIS machine. nmap scans OTHER hosts."),
    Q("cmx|scan", "Which hosts on the subnet have port 22 open? Run...", "nmap", ["netstat", "ping", "dig"], "nmap scans other hosts and their ports."),
    Q("cmx|mac", "What MAC address belongs to 192.168.1.1 on this PC? Run...", "arp -a|arp", ["ipconfig", "netstat", "nslookup"], "arp -a shows the IP-to-MAC cache."),
    Q("cmx|cap", "Capture packets from the command line? Run...", "tcpdump", ["nmap", "netstat", "dig"], "tcpdump = dump the TCP (and all) packets."),
    Q("cmx|ipwin", "Show your IP config on Windows? Run...", "ipconfig", ["ifconfig", "ip", "arp -a"], "Windows = ipconfig. Linux = ip (older: ifconfig)."),
    Q("cmx|iplinux", "Show your IP config on modern Linux? Run...", "ip|ip addr|ip a", ["ipconfig", "netstat", "arp -a"], "Linux = ip addr. Windows = ipconfig."),
  ],
};

// Merge: OSI replaces its old facts; every other chapter gains the extra questions.
CHAPTERS.forEach(c => {
  const extra = MORE[c.id];
  if (!extra) return;
  if (c.id === "osi") {
    c.facts = extra;
    c.story.splice(2, 0, "Every floor has its own workers. Layer 7 runs HTTP, DNS, SMTP and FTP. Layer 6 handles TLS/SSL encryption and formatting. Layer 5 opens and closes sessions. Layer 4 runs TCP and UDP and reads port numbers. Layer 3 is the router's floor, with IP addresses and ICMP. Layer 2 is the switch's floor, with MAC addresses and ARP. Layer 1 is the cables, hubs, and radio signals.");
    c.hook = "Layer 7 down to Layer 1: All People Seem To Need Data Processing. PDUs from Layer 4 down: Segment, Packet, Frame, Bits (Layers 7-5 are just Data).";
  } else c.facts = c.facts.concat(extra);
});
// OSI orders: slots labeled by real layer number so Layer 7 is never called "1".
(() => {
  const osi = CHAPTERS.find(c => c.id === "osi");
  osi.orders = [
    { prompt: "Rebuild the OSI Tower from the top (Layer 7) down to the bottom (Layer 1).", items: [7, 6, 5, 4, 3, 2, 1].map(n => LNAME[n]), labels: [7, 6, 5, 4, 3, 2, 1].map(n => "L" + n) },
    { prompt: "Build the OSI Tower from the ground floor (Layer 1) up to the top (Layer 7).", items: [1, 2, 3, 4, 5, 6, 7].map(n => LNAME[n]), labels: [1, 2, 3, 4, 5, 6, 7].map(n => "L" + n) },
    { prompt: "Put Pip's costumes (PDUs) in order from Layer 4 down to Layer 1.", items: ["Segment", "Packet", "Frame", "Bits"], labels: ["L4", "L3", "L2", "L1"] },
  ];
  const sl = CHAPTERS.find(c => c.id === "syslog");
  if (sl && sl.orders) sl.orders.forEach(o => o.labels = o.items.map((_, i) => String(i)));
  const t5 = CHAPTERS.find(c => c.id === "t568");
  if (t5) t5.orders.push({ prompt: "Wire T568A, pin 1 to pin 8.", items: ["White/Green", "Green", "White/Orange", "Blue", "White/Blue", "Orange", "White/Brown", "Brown"] });
})();

// Brain dump OSI table: devices and protocols in separate columns; checker reveals every accepted answer.
SPRINT.osi = { title: "OSI model", cols: ["#", "Layer", "PDU", "Devices", "Protocols / functions"], rows: [
  [{ given: "7" }, "Application", "Data", { given: "-" }, { kw: ["http", "dns", "smtp", "ftp"], show: "HTTP, DNS, SMTP, FTP" }],
  [{ given: "6" }, "Presentation", "Data", { given: "-" }, { kw: ["tls", "ssl", "encrypt", "format"], show: "TLS/SSL, encryption, data formatting" }],
  [{ given: "5" }, "Session", "Data", { given: "-" }, { kw: ["session", "start", "stop", "setup", "teardown"], show: "Start/stop sessions" }],
  [{ given: "4" }, "Transport", "Segment|segments", { given: "-" }, { kw: ["tcp", "udp", "port"], show: "TCP, UDP, port numbers" }],
  [{ given: "3" }, "Network", "Packet|packets", { kw: ["router"], show: "Router" }, { kw: ["ip", "icmp"], show: "IP addresses, ICMP" }],
  [{ given: "2" }, "Data Link", "Frame|frames", { kw: ["switch"], show: "Switch" }, { kw: ["mac", "arp"], show: "MAC addresses, ARP" }],
  [{ given: "1" }, "Physical", "Bits|bit", { kw: ["cable", "hub", "radio", "wire"], show: "Cable, hub, radio" }, { given: "-" }],
] };

// Round mix: each category gets a fixed share of every round so nothing gets crowded out.
(() => {
  const osi = CHAPTERS.find(c => c.id === "osi");
  const catOf = k => /^pdu/.test(k) ? "pdu" : /^osi-dev/.test(k) ? "device" : /^osi-(thing|proto|protopick)/.test(k) ? "protocol" : /^osi-name/.test(k) ? "name" : "other";
  osi.facts.forEach(f => f.cat = catOf(f.key));
  osi.mix = { pdu: 3, device: 3, protocol: 2, name: 1, other: 1 };
  osi.orders.forEach(o => o.cat = /PDU/.test(o.prompt) ? "pdu" : "name");
  const ports = CHAPTERS.find(c => c.id === "ports");
  ports.mix = { port: 5, portscn: 3, tcpudp: 2 };
})();
