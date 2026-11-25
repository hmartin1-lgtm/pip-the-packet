// Packet Quest: Daily modules. Each study day is a module with several activities.
// Activity types: case (story clues), sort (tap the right bucket), quiz (3-round chapter quiz).
const LN = { 7: "Application", 6: "Presentation", 5: "Session", 4: "Transport", 3: "Network", 2: "Data Link", 1: "Physical" };
const mc = (ev, q, a, wrong, f) => ({ kind: "mcq", ev, q, a, o: [a, ...wrong], f });
const ty = (ev, q, a, hint, f) => ({ kind: "type", ev, q, a, hint, f });

const DAYS = {
  1: { title: "OSI model + IP basics", acts: [
    { id: "case", type: "case", title: "The Case of the Vanishing Webpage", file: "CASE FILE 001",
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
      closed: "<b>Layer 1 (Physical) did it.</b> The cable under the desk was unplugged, so no bits ever left the laptop. Exam tip: troubleshoot bottom up. Check the cable and link light first.",
      recap: ["Layer 7 Application is the top, Layer 1 Physical is the bottom.", "Going down, the PDU changes: Data, Segment, Packet, Frame, Bits.", "Switch = Layer 2 (MAC). Router = Layer 3 (IP). Ports and TCP/UDP = Layer 4."] },
    { id: "sort", type: "sort", title: "The Floor Sorter", intro: "Pip's mail room is a mess. Send each protocol, device and PDU to the OSI floor where it works.",
      buckets: [7, 6, 5, 4, 3, 2, 1].map(n => `L${n} ${LN[n]}`),
      items: [["HTTP", 0], ["DNS", 0], ["SMTP", 0], ["TLS/SSL encryption", 1], ["Data formatting", 1], ["Session setup and teardown", 2], ["TCP", 3], ["UDP", 3], ["Port numbers", 3], ["Segment (PDU)", 3],
        ["Router", 4], ["IP address", 4], ["ICMP (ping)", 4], ["Packet (PDU)", 4], ["Switch", 5], ["MAC address", 5], ["Frame (PDU)", 5], ["Cable", 6], ["Hub", 6], ["Bits (PDU)", 6]],
      why: "Top to bottom: All People Seem To Need Data Processing. Switch 2, router 3, ports 4." },
    { id: "quiz", type: "quiz", chapter: "osi" }
  ] },

  2: { title: "Binary and powers of 2", acts: [
    { id: "case", type: "case", title: "The Case of the Locked Server Room", file: "CASE FILE 002",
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
        ty("The final lock shows an <b>IP address in binary</b>: <code>11000000.10101000.00000001.00001010</code>. You've already cracked every one of these octets.", "Type the door code in dotted decimal.", "192.168.1.10", "Each octet is one byte you already decoded: 192, 168, 1, 10.", "It's <b>192.168.1.10</b>, the same laptop from Case 001. Each octet is just one byte.")
      ],
      closed: "<b>Door code: 192.168.1.10.</b> The keypad clicks and the server room opens.",
      recap: ["128 64 32 16 8 4 2 1 are the place values in a byte.", "Binary to decimal: add the lit bits. Decimal to binary: take the biggest value that fits, then move right.", "255 = all bits on, the highest value an IP octet can hold."] },
    { id: "sort", type: "sort", title: "Mask Octet Match", intro: "Subnet masks are just 1s filling in from the left. Match each binary octet to its decimal value.",
      buckets: ["128", "192", "224", "240", "248", "252", "255"],
      items: [["10000000", 0], ["11000000", 1], ["11100000", 2], ["11110000", 3], ["11111000", 4], ["11111100", 5], ["11111111", 6], ["128 + 64", 1], ["128 + 64 + 32", 2], ["128 + 64 + 32 + 16", 3], ["Half of 256 (1 bit on)", 0], ["All 8 bits on", 6]],
      why: "Add from the left: 128, +64 = 192, +32 = 224, +16 = 240, +8 = 248, +4 = 252, +2 = 254, +1 = 255." },
    { id: "quiz", type: "quiz", chapter: "bin" }
  ] },

  3: { title: "Subnet masks: the phantom device", acts: [
    { id: "case", type: "case", title: "The Case of the Phantom Device", file: "CASE FILE 003",
      brief: "You got into the server room. Now the logs show a device nobody recognizes, hiding somewhere on the network. Work out which subnet each suspect lives in. You type every answer, and each step shows you why it's right, so you can explain the method back.",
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
      recap: ["Mask octet from the slash: /26 = 2 ones = 192.", "Block size = 256 minus the mask.", "Count up by the block size to find the network. Broadcast = next network minus 1. Hosts = block minus 2."] },
    { id: "sort", type: "sort", title: "Block Size Sprint", intro: "Every prefix has a block size. Send each prefix or mask to its block size.",
      buckets: ["128", "64", "32", "16", "8", "4"],
      items: [["/25", 0], ["/26", 1], ["/27", 2], ["/28", 3], ["/29", 4], ["/30", 5], ["Mask .128", 0], ["Mask .192", 1], ["Mask .224", 2], ["Mask .240", 3], ["Mask .248", 4], ["Mask .252", 5]],
      why: "Block size = 256 minus the mask. Each extra bit in the slash halves it: /25 128, /26 64, /27 32, /28 16, /29 8, /30 4." },
    { id: "quiz", type: "quiz", chapter: "subnet" }
  ] },

  4: { title: "Subnetting: network, broadcast, range", acts: [
    { id: "case", type: "case", title: "The Case of the Double-Booked Address", file: "CASE FILE 004",
      brief: "Two offices at Summit Coffee both swear they own the same printer address. Each office got its own subnet, but nobody wrote down the ranges. Work out the network, broadcast and usable range for each suspect so you can prove who owns what.",
      start: { kind: "order", title: "Line up a subnet", text: "Every subnet runs in the same order from lowest address to highest. Put these four in order.", items: ["Network address", "First usable host", "Last usable host", "Broadcast address"], hint: "The network comes first and the broadcast comes last. Hosts live in between." },
      clues: [
        { kind: "subnet", range: true, ip: "192.168.10.70", n: 26, h: 70, lv: "GUIDED", story: "The front office printer. Hints are on." },
        { kind: "subnet", range: true, ip: "10.1.1.200", n: 27, h: 200, lv: "HINT ON TAP", story: "The back office register. /27 means blocks of 32." },
        mc("The front office says <code>192.168.10.62/26</code> and <code>192.168.10.66/26</code> are on the same subnet.", "Are they?", "No. .62 is in the .0 block and .66 is in the .64 block", ["Yes. Both are in 192.168.10.0/26", "Yes. Any two addresses in a /26 match", "No. .66 is a broadcast address"], "Count by 64: 0, 64, 128, 192. <b>.62</b> sits in .0–.63 and <b>.66</b> sits in .64–.127. Different subnets, so they need a router to talk."),
        { kind: "subnet", range: true, ip: "172.16.0.14", n: 30, h: 14, lv: "HINT ON TAP", story: "The link between the two office routers is a /30. Only 2 hosts fit." },
        { kind: "subnet", range: true, ip: "192.168.20.100", n: 28, h: 100, lv: "BOSS", story: "The double-booked printer itself. No hint button." }
      ],
      closed: "<b>Case closed.</b> The printer lives in 192.168.20.96/28, usable .97 to .110. The back office was using an address outside its range.",
      recap: ["First usable = network + 1. Last usable = broadcast − 1.", "Count up by the block size to find which subnet a host is in.", "A /30 has 4 addresses and 2 usable hosts, perfect for a router-to-router link."] },
    { id: "sort", type: "sort", title: "Block Party", intro: "The office uses 192.168.1.0 split into /26 blocks. Send each address to the block it lives in.",
      buckets: [".0 – .63", ".64 – .127", ".128 – .191", ".192 – .255"],
      items: [["192.168.1.5", 0], ["192.168.1.63", 0], ["192.168.1.64", 1], ["192.168.1.77", 1], ["192.168.1.127", 1], ["192.168.1.128", 2], ["192.168.1.130", 2], ["192.168.1.191", 2], ["192.168.1.192", 3], ["192.168.1.200", 3], ["192.168.1.254", 3], ["192.168.1.40", 0]],
      why: "A /26 has a block size of 64. Count by 64: 0, 64, 128, 192. Find the start at or just below the host." },
    { id: "sort2", type: "sort", title: "Network, Broadcast or Host?", intro: "Now it's 10.0.0.0/27 (blocks of 32). Is each address a network address, a broadcast address, or a usable host?",
      buckets: ["Network address", "Broadcast address", "Usable host"],
      items: [["10.0.0.0", 0], ["10.0.0.32", 0], ["10.0.0.64", 0], ["10.0.0.96", 0], ["10.0.0.31", 1], ["10.0.0.63", 1], ["10.0.0.95", 1], ["10.0.0.127", 1], ["10.0.0.1", 2], ["10.0.0.45", 2], ["10.0.0.62", 2], ["10.0.0.100", 2]],
      why: "Networks are multiples of 32 (0, 32, 64, 96). Broadcasts are one less than the next network (31, 63, 95, 127). Everything else is a host." },
    { id: "quiz", type: "quiz", chapter: "subnet" }
  ] },

  5: { title: "Ports and protocols + TCP vs UDP", acts: [
    { id: "case", type: "case", title: "The Case of the Closed Harbor", file: "CASE FILE 005",
      brief: "Overnight someone replaced the firewall rules with a blank list. Every service at Summit Coffee is broken. Each ticket tells you what stopped working. Type the port to reopen it.",
      clues: [
        ty("Ticket: admins can't log in to the Linux server with an <b>encrypted remote terminal</b>.", "Which port reopens it?", "22", "SSH is the secure terminal. Telnet is 23 and SSH lives right below it.", "<b>SSH = 22.</b> SFTP rides on SSH too, so it's also 22."),
        ty("Ticket: the <b>padlock website</b> won't load.", "Which port?", "443", "Plain HTTP is 80. The S (secure) version jumps to 4-4-3.", "<b>HTTPS = 443.</b>"),
        ty("Ticket: nobody can <b>turn names into IP addresses</b>.", "Which port?", "53", "The phone book of the internet. D-N-S, fifty-three.", "<b>DNS = 53</b>, UDP for normal lookups and TCP for zone transfers."),
        ty("Ticket: outgoing email is stuck. <b>Mail servers can't send to each other</b>.", "Which port?", "25", "Mail delivered on Christmas, the 25th.", "<b>SMTP = 25.</b> Secure submission (SMTPS) is 587."),
        ty("Ticket: the help desk can't use <b>Windows Remote Desktop</b>.", "Which port?", "3389", "It's a 4-digit port: 33-89.", "<b>RDP = 3389.</b>"),
        mc("Ticket: laptops show 169.254 addresses. They <b>can't get an IP address</b>.", "Which ports does DHCP need?", "67/68", ["53", "161/162", "20/21"], "<b>DHCP = UDP 67 (server) and 68 (client).</b> A 169.254 address means DHCP failed."),
        mc("Ticket: the monitoring server <b>stopped polling the switches</b>, and traps aren't arriving.", "Which ports?", "161/162", ["67/68", "514", "389/636"], "<b>SNMP = 161 for polling, 162 for traps.</b>"),
        mc("Ticket: the log server receives <b>nothing from the firewall</b>.", "Which port and transport?", "UDP 514", ["TCP 443", "UDP 123", "TCP 49"], "<b>Syslog = UDP 514.</b> NTP is UDP 123, TACACS+ is TCP 49.")
      ],
      closed: "<b>All services restored.</b> The new firewall list has every port written down this time.",
      recap: ["SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, HTTP 80, HTTPS 443, RDP 3389.", "SNMP 161/162, Syslog 514, NTP 123, LDAP 389, LDAPS 636, SMB 445.", "UDP = fast with no handshake. TCP = reliable with a handshake. DNS uses both."] },
    { id: "sort", type: "sort", title: "TCP, UDP or Both?", intro: "Send each protocol down the right lane. TCP is the reliable truck with a handshake. UDP is the fast scooter.",
      buckets: ["TCP", "UDP", "Both"],
      items: [["HTTP", 0], ["HTTPS", 0], ["SSH", 0], ["Telnet", 0], ["SMTP", 0], ["FTP", 0], ["SMB", 0], ["TACACS+", 0], ["DHCP", 1], ["TFTP", 1], ["SNMP", 1], ["NTP", 1], ["Syslog", 1], ["RADIUS", 1], ["DNS", 2]],
      why: "UDP: DHCP, TFTP, NTP, SNMP, Syslog, RADIUS. DNS uses both (UDP queries, TCP zone transfers). Logins, web, mail and file shares use TCP." },
    { id: "sort2", type: "sort", title: "Secure or Not?", intro: "Every insecure protocol has a secure twin. Is each one encrypted?",
      buckets: ["Encrypted", "Not encrypted"],
      items: [["Telnet", 1], ["SSH", 0], ["HTTP", 1], ["HTTPS", 0], ["FTP", 1], ["SFTP", 0], ["LDAP", 1], ["LDAPS", 0], ["SNMPv2c", 1], ["SNMPv3", 0], ["TFTP", 1], ["SMTPS", 0]],
      why: "Secure twins: Telnet 23 to SSH 22, HTTP 80 to HTTPS 443, FTP 20/21 to SFTP 22, LDAP 389 to LDAPS 636, SNMPv2c to SNMPv3." },
    { id: "quiz", type: "quiz", chapter: "ports" }
  ] },

  6: { title: "IPv4 special addresses and classes", acts: [
    { id: "case", type: "case", title: "The Case of the Strange Addresses", file: "CASE FILE 006",
      brief: "A new hire handed you a list of addresses found on the network and asked which ones are trouble. Read each one and decide what it is.",
      clues: [
        mc("A laptop shows the address <code>169.254.33.10</code>.", "What does that tell you?", "APIPA: DHCP failed, so it gave itself an address", ["It's a private Class B address", "It's the loopback address", "It's a public address from the ISP"], "<b>169.254.x.x is APIPA.</b> The device couldn't reach a DHCP server."),
        mc("The tech pings <code>127.0.0.1</code> and gets replies.", "What did that test?", "Loopback: the device's own TCP/IP stack", ["The default gateway", "The DNS server", "The ISP connection"], "<b>127.0.0.1 is loopback.</b> It never leaves the device."),
        mc("The printer uses <code>172.20.5.9</code>.", "What kind of address is that?", "Private (172.16 to 172.31)", ["Public", "APIPA", "Multicast"], "<b>Private Class B range: 172.16.0.0 to 172.31.255.255.</b>"),
        mc("A device shows <code>172.32.1.1</code>.", "Private or public?", "Public. It's just outside 172.16 to 172.31", ["Private Class B", "APIPA", "Loopback"], "Trick question. <b>172.32 is outside the private range</b>, so it's public."),
        mc("Routers are sending traffic to <code>224.0.0.5</code>.", "What is it?", "Class D multicast", ["Class C private", "Class E experimental", "Broadcast"], "<b>224 to 239 is Class D, multicast.</b> OSPF uses 224.0.0.5."),
        mc("The core switch is <code>10.50.1.1</code>.", "Which class is it by first octet?", "Class A (private)", ["Class B", "Class C", "Class D"], "<b>Class A is 1 to 126.</b> 10.x is the private Class A range."),
        ty("The new hire asks about <code>192.168.1.50</code>.", "What's the default subnet mask for a Class C address?", "255.255.255.0", "Class C = /24, three octets of 255.", "<b>Class C default mask: 255.255.255.0 (/24).</b> Class A is /8 and Class B is /16."),
        mc("Boss question: the home router is handing out addresses with DHCP.", "Which one could it hand out?", "192.168.0.50", ["8.8.8.8", "169.254.1.1", "224.1.1.1"], "<b>192.168.x.x is private</b>, the usual home range. 8.8.8.8 is Google's public DNS.")
      ],
      closed: "<b>List cleared.</b> The only real problem was the 169.254 laptop. Its DHCP lease failed.",
      recap: ["Private: 10.x, 172.16–31.x, 192.168.x.", "169.254.x.x = APIPA (DHCP failed). 127.0.0.1 = loopback.", "Classes by first octet: A 1–126, B 128–191, C 192–223, D 224–239 multicast, E 240–255."] },
    { id: "sort", type: "sort", title: "Address Island Customs", intro: "Every address must show its passport. Is it private, public, APIPA or loopback?",
      buckets: ["Private", "Public", "APIPA", "Loopback"],
      items: [["10.0.0.5", 0], ["192.168.1.1", 0], ["172.16.0.1", 0], ["172.31.255.1", 0], ["172.32.0.1", 1], ["8.8.8.8", 1], ["1.1.1.1", 1], ["11.0.0.1", 1], ["192.169.1.1", 1], ["169.254.10.10", 2], ["169.254.200.1", 2], ["127.0.0.1", 3], ["127.5.5.5", 3]],
      why: "Private: 10.x, 172.16 to 172.31, 192.168.x. APIPA: 169.254.x. Loopback: anything in 127.x. Everything else here is public." },
    { id: "sort2", type: "sort", title: "First Octet Classes", intro: "Look only at the first number. Which class is it?",
      buckets: ["Class A", "Class B", "Class C", "Class D", "Class E"],
      items: [["10.1.1.1", 0], ["126.0.0.1", 0], ["44.2.3.4", 0], ["128.0.0.1", 1], ["172.16.4.4", 1], ["191.255.0.1", 1], ["192.0.2.1", 2], ["223.1.1.1", 2], ["200.10.10.10", 2], ["224.0.0.5", 3], ["239.1.1.1", 3], ["240.0.0.1", 4], ["250.1.1.1", 4]],
      why: "A 1–126, B 128–191, C 192–223, D 224–239 (multicast), E 240–255 (experimental). 127 is skipped because it's loopback." },
    { id: "quiz", type: "quiz", chapter: "ipv4" }
  ] },

  7: { title: "Troubleshooting methodology + Week 1 boss", acts: [
    { id: "case", type: "case", title: "The Case of the Silent Accounting Floor", file: "CASE FILE 007",
      brief: "The whole accounting floor lost the network at 9am. Real detectives never skip steps, and CompTIA detectives have exactly seven. Name the step for each thing you do.",
      clues: [
        mc("You ask users <b>what changed</b> and check whether anyone else is affected.", "Which step is this?", TSHOOT[0], [TSHOOT[1], TSHOOT[2], TSHOOT[6]], "<b>Step 1: Identify the problem.</b> Gather info, question users, check what changed."),
        mc("You think: <b>maybe the floor switch lost power</b>.", "Which step?", TSHOOT[1], [TSHOOT[0], TSHOOT[2], TSHOOT[3]], "<b>Step 2: Establish a theory of probable cause.</b> Question the obvious."),
        mc("You walk to the closet and <b>see the switch has no lights</b>. Theory confirmed.", "Which step?", TSHOOT[2], [TSHOOT[1], TSHOOT[4], TSHOOT[5]], "<b>Step 3: Test the theory.</b> If it's wrong, form a new theory or escalate."),
        mc("You decide to <b>plug it into the UPS at noon</b> and warn the floor it will blink for a minute.", "Which step?", TSHOOT[3], [TSHOOT[4], TSHOOT[2], TSHOOT[5]], "<b>Step 4: Establish a plan of action</b> and identify potential effects."),
        mc("You <b>plug it in</b>. If the outlet were dead, you'd call facilities.", "Which step?", TSHOOT[4], [TSHOOT[3], TSHOOT[5], TSHOOT[6]], "<b>Step 5: Implement the solution or escalate.</b>"),
        mc("Everyone can reach the network again, and you <b>label the plug DO NOT UNPLUG</b>.", "Which step?", TSHOOT[5], [TSHOOT[4], TSHOOT[6], TSHOOT[0]], "<b>Step 6: Verify full system functionality</b> and add preventive measures."),
        mc("You <b>write up the ticket</b>: cause, fix and lesson learned.", "Which step?", TSHOOT[6], [TSHOOT[5], TSHOOT[0], TSHOOT[3]], "<b>Step 7: Document findings, actions, outcomes and lessons learned.</b>"),
        { kind: "order", title: "The full method", text: "Put all seven steps in order.", items: TSHOOT, hint: "I Think Twice, Plan It, Verify, Document." }
      ],
      closed: "<b>Ticket closed.</b> Someone unplugged the switch to charge a phone. You followed all seven steps and documented it.",
      recap: ["Identify, Theory, Test, Plan, Implement (or escalate), Verify, Document.", "If the theory is wrong, form a new one or escalate.", "Preventive measures belong in step 6."] },
    { id: "boss", type: "case", title: "Week 1 Boss: The Network Audit", file: "BOSS FILE W1",
      brief: "Your manager is auditing what you learned in week one. One question from every day: OSI, binary, subnetting, ports, addresses and troubleshooting. No hints until you miss.",
      clues: [
        mc("A device forwards frames using <b>MAC addresses</b>.", "Which device and layer?", "Switch, Layer 2", ["Router, Layer 3", "Hub, Layer 1", "Firewall, Layer 7"], "<b>Switch = Layer 2 (Data Link).</b> Routers use IP at Layer 3."),
        mc("Data gets a port number stamped on it.", "What's the PDU called now?", "Segment", ["Packet", "Frame", "Bits"], "<b>Layer 4 PDU = segment.</b> Data, Segment, Packet, Frame, Bits."),
        ty("A note reads <code>11100000</code>.", "What is it in decimal?", "224", "128 + 64 + 32.", "<b>128 + 64 + 32 = 224.</b> That's also the /27 mask octet."),
        { kind: "subnet", ip: "192.168.5.100", n: 27, h: 100, lv: "BOSS", story: "A server at 192.168.5.100/27." },
        ty("The secure website is down.", "Which port does HTTPS use?", "443", "HTTP is 80. The S jumps to 443.", "<b>HTTPS = 443.</b>"),
        mc("A PC has <code>169.254.7.7</code>.", "What failed?", "DHCP", ["DNS", "The cable", "NTP"], "<b>APIPA means DHCP failed.</b>"),
        mc("A ticket comes in.", "What's the first troubleshooting step?", "Identify the problem", ["Establish a theory of probable cause", "Implement the solution or escalate", "Document findings and lessons learned"], "<b>Always start by identifying the problem.</b>")
      ],
      closed: "<b>Week 1 audit passed.</b> Foundations are locked in.",
      recap: ["Switch L2, router L3, ports L4.", "Binary: add the lit bits. Subnets: 256 − mask, count up.", "HTTPS 443, APIPA = DHCP failed, troubleshooting starts with Identify."] },
    { id: "quiz", type: "quiz", chapter: "tshoot" }
  ] },

  8: { title: "Copper cabling and Ethernet standards", acts: [
    { id: "case", type: "case", title: "The Case of the Flaky Upgrade", file: "CASE FILE 008",
      brief: "Summit Coffee is rewiring its office, and the last contractor picked the wrong cables. Pick the right cable for each job.",
      clues: [
        mc("Desks need <b>gigabit</b> on a 90 m run. Use the cheapest cable that does it.", "Which cable?", "Cat 5e", ["Cat 5", "Cat 8", "Cat 6A"], "<b>Cat 5e = 1000BASE-T at 100 m.</b> Plain Cat 5 only does 100BASE-TX."),
        mc("The server room needs <b>10GBASE-T at the full 100 m</b>.", "Which cable?", "Cat 6A", ["Cat 6", "Cat 5e", "Cat 8"], "<b>Cat 6A does 10G at 100 m.</b> Cat 7 does too."),
        mc("The last contractor ran <b>Cat 6 at 10G over 80 m</b>. It keeps dropping.", "Why?", "Cat 6 only carries 10G up to 55 m", ["Cat 6 can't do 10G at all", "Cat 6 is limited to 30 m", "It needs fiber for anything over 1G"], "<b>Cat 6 does 10GBASE-T only to 55 m.</b> One of the two exceptions to the 100 m rule."),
        mc("Top-of-rack switches need <b>40GBASE-T</b> between racks 20 m apart.", "Which cable?", "Cat 8", ["Cat 6A", "Cat 7", "Cat 5e"], "<b>Cat 8 = 40GBASE-T, max 30 m.</b> The other exception."),
        ty("The new hire asks for the rule of thumb.", "What's the max distance for almost every twisted pair category?", "100 m|100|100m|100 meters", "Everything is the same distance, except Cat 6 at 10G and Cat 8.", "<b>100 meters.</b> Except Cat 6 at 10G (55 m) and Cat 8 (30 m)."),
        mc("A run goes through the <b>ceiling air space</b> that circulates air.", "Which jacket is required?", "Plenum-rated (low smoke)", ["PVC", "Direct burial", "Any jacket works"], "<b>Plenum-rated cable</b> gives off less toxic smoke in a fire."),
        mc("A run passes right next to a <b>factory motor</b> with lots of interference.", "What helps?", "Shielded twisted pair (STP)", ["Unshielded twisted pair (UTP)", "Cat 5", "A longer cable"], "<b>STP</b> has shielding that blocks EMI.")
      ],
      closed: "<b>Office rewired.</b> Every run is the right category for its speed and distance.",
      recap: ["Cat 5 100BASE-TX, Cat 5e 1000BASE-T, Cat 6A/7 10GBASE-T, Cat 8 40GBASE-T.", "Everything is 100 m except Cat 6 at 10G (55 m) and Cat 8 (30 m).", "Plenum jacket in air spaces. STP near interference."] },
    { id: "sort", type: "sort", title: "The Copper Mine Sorter", intro: "Send each spec to the cable category it describes.",
      buckets: ["Cat 5", "Cat 5e", "Cat 6", "Cat 6A", "Cat 8"],
      items: [["100BASE-TX", 0], ["Fast Ethernet only", 0], ["1000BASE-T, the classic office cable", 1], ["Cheapest cable for gigabit", 1], ["10GBASE-T but only to 55 m", 2], ["10GBASE-T at 100 m (augmented)", 3], ["40GBASE-T", 4], ["Max 30 m", 4], ["Data center, very short runs", 4]],
      why: "Cat 5 = 100 Mbps, Cat 5e = 1 Gbps, Cat 6 = 10G to 55 m, Cat 6A = 10G to 100 m, Cat 8 = 40G to 30 m." },
    { id: "quiz", type: "quiz", chapter: "copper" }
  ] },

  9: { title: "T568A/B wiring, straight-through vs crossover, connectors", acts: [
    { id: "case", type: "case", title: "The Case of the Miswired Patch Cable", file: "CASE FILE 009",
      brief: "A box of hand-made patch cables showed up and half of them don't work. Inspect each cable and figure out what it is and where it belongs.",
      start: { kind: "order", title: "Wire T568B", text: "Crimp a T568B end, pin 1 to pin 8. B starts with orange.", items: ["White/Orange", "Orange", "White/Green", "Blue", "White/Blue", "Green", "White/Brown", "Brown"], labels: ["1", "2", "3", "4", "5", "6", "7", "8"], hint: "B starts with orange. Blue and brown never move." },
      clues: [
        mc("Cable 1 has <b>T568B on both ends</b>.", "What kind of cable is it?", "Straight-through", ["Crossover", "Rollover / console", "Coax"], "<b>Same standard on both ends = straight-through.</b>"),
        mc("Cable 2 has <b>T568A on one end and T568B on the other</b>.", "What is it?", "Crossover", ["Straight-through", "Rollover / console", "Loopback"], "<b>A on one end, B on the other = crossover.</b>"),
        mc("You need to connect a <b>PC to a switch</b> on old gear with no auto-MDIX.", "Which cable?", "Straight-through", ["Crossover", "Rollover / console", "Fiber"], "<b>Unlike devices (PC to switch) use straight-through.</b>"),
        mc("Now connect a <b>switch to another switch</b>, no auto-MDIX.", "Which cable?", "Crossover", ["Straight-through", "Rollover / console", "F-type"], "<b>Like devices (switch to switch, PC to PC) use crossover.</b> Modern auto-MDIX ports fix this for you."),
        mc("Cable 3 has its <b>pins fully reversed</b> (1 to 8, 2 to 7...). It goes from a laptop to a router's console port.", "What is it?", "Rollover / console", ["Crossover", "Straight-through", "Patch"], "<b>Fully reversed pins = rollover (console) cable.</b>"),
        mc("The new hire asks how T568A is different.", "T568A swaps which two pairs compared to T568B?", "Orange and green", ["Blue and brown", "Orange and blue", "Green and brown"], "<b>A just swaps orange and green.</b> Blue and brown never move."),
        mc("The cable modem has a <b>screw-on coax</b> connector.", "Which connector is it?", "F-type", ["BNC", "RJ45", "RJ11"], "<b>F-type screws on</b> (cable modem and TV). BNC is the old twist-lock coax."),
        mc("A phone line plug is <b>smaller than Ethernet</b>.", "Which connector?", "RJ11", ["RJ45", "LC", "F-type"], "<b>RJ11 = phone/DSL.</b> RJ45 = 8-pin Ethernet.")
      ],
      closed: "<b>Box sorted.</b> The bad cables were crossovers labeled as straight-through.",
      recap: ["T568B: W/O, O, W/G, Bl, W/Bl, G, W/Br, Br. A swaps orange and green.", "Same standard both ends = straight-through. A to B = crossover. Reversed = rollover.", "Unlike devices: straight-through. Like devices: crossover."] },
    { id: "sort", type: "sort", title: "Straight or Crossover?", intro: "No auto-MDIX in this old building. Which cable connects each pair of devices?",
      buckets: ["Straight-through", "Crossover"],
      items: [["PC to switch", 0], ["Router to switch", 0], ["PC to hub", 0], ["Server to switch", 0], ["Switch to switch", 1], ["PC to PC", 1], ["Router to router", 1], ["Hub to switch", 1], ["Router to PC", 1]],
      why: "Unlike devices (PC or router to a switch or hub) use straight-through. Like devices (switch to switch, PC to PC, router to router) use crossover. A router and a PC count as alike." },
    { id: "quiz", type: "quiz", chapter: "t568" }
  ] },

  10: { title: "Fiber, connectors, and transceivers", acts: [
    { id: "case", type: "case", title: "The Case of the Dark Fiber", file: "CASE FILE 010",
      brief: "Summit Coffee is linking its office to a new roastery across town with fiber. Pick the right fiber, optic and connector for every link.",
      clues: [
        mc("The roastery is <b>8 km away</b>.", "Which fiber?", "Single mode fiber (SMF)", ["Multimode fiber (MMF)", "Cat 6A", "Coax"], "<b>Single mode goes long, kilometers, with a laser.</b>"),
        mc("Inside the server room, a <b>100 m run</b> with the cheapest optics.", "Which fiber?", "Multimode fiber (MMF)", ["Single mode fiber (SMF)", "Cat 8", "Twinax"], "<b>Multimode is for short runs</b> and uses cheaper optics."),
        mc("A spool of fiber has a <b>yellow jacket</b>.", "What is it usually?", "Single mode (SMF)", ["Multimode (MMF)", "Cat 6A", "Plenum copper"], "<b>Yellow = single mode.</b> Orange or aqua = multimode."),
        mc("An optic is labeled <b>10GBASE-SR</b>.", "What does that tell you?", "Multimode, 850 nm, short reach", ["Single mode, 1310 nm, 10 km", "Copper, 100 m", "Single mode, 850 nm, 40 km"], "<b>S = short = 850 nm on multimode.</b>"),
        mc("The roastery link uses <b>10GBASE-LR</b>.", "About how far can it reach?", "10 km", ["400 m", "55 m", "100 km"], "<b>L = long = 1310 nm.</b> LR on single mode reaches about 10 km."),
        mc("A switch port needs a <b>hot-swappable 10 Gbps optic</b>.", "Which transceiver?", "SFP+", ["SFP", "QSFP28", "RJ45"], "<b>SFP = 1G, SFP+ = 10G, QSFP = 40G, QSFP28 = 100G.</b>"),
        mc("The SFP+ takes a <b>small connector with a latch</b>.", "Which connector?", "LC", ["SC", "ST", "F-type"], "<b>LC = Little, with a latch.</b> It's the SFP connector."),
        mc("The old patch panel uses a <b>square push-pull</b> connector.", "Which one?", "SC", ["LC", "ST", "MPO"], "<b>SC = Square.</b> ST = stick-and-twist (round bayonet). MPO = many fibers.")
      ],
      closed: "<b>The roastery is online</b> over 10 km of single mode with LR optics.",
      recap: ["Yellow = single mode = long (laser). Orange/aqua = multimode = short.", "S = short = 850 nm. L = long = 1310 nm. LR on SMF ≈ 10 km.", "SFP 1G, SFP+ 10G, QSFP 40G, QSFP28 100G. LC Little, SC Square, ST Stick-and-twist."] },
    { id: "sort", type: "sort", title: "Single Mode or Multimode?", intro: "Two lanes on the Glass Road. Which lane does each clue belong to?",
      buckets: ["Single mode (SMF)", "Multimode (MMF)"],
      items: [["Yellow jacket", 0], ["Kilometers between buildings", 0], ["Laser light source", 0], ["10GBASE-LR", 0], ["Tiny 9-micron core", 0], ["Orange or aqua jacket", 1], ["Short runs inside a building", 1], ["10GBASE-SR", 1], ["1000BASE-SX", 1], ["850 nm", 1], ["Cheaper optics", 1]],
      why: "Single mode: yellow, laser, long distance, LR. Multimode: orange/aqua, short distance, SR/SX, 850 nm." },
    { id: "sort2", type: "sort", title: "Connector Bazaar", intro: "Match each description to its connector or transceiver.",
      buckets: ["LC", "SC", "ST", "MPO", "SFP+", "QSFP28"],
      items: [["Small fiber connector with a latch", 0], ["The connector an SFP uses", 0], ["Square, push-pull fiber", 1], ["Round, twist bayonet fiber", 2], ["Stick-and-twist", 2], ["Many fibers in one ferrule", 3], ["10 Gbps transceiver", 4], ["100 Gbps transceiver", 5]],
      why: "LC Little (latch), SC Square, ST Stick-and-twist, MPO many fibers. SFP 1G, SFP+ 10G, QSFP 40G, QSFP28 100G." },
    { id: "quiz", type: "quiz", chapter: "fiber" },
    { id: "quiz2", type: "quiz", chapter: "conn" }
  ] },

  11: { title: "Switching: MAC tables, VLANs, 802.1Q, STP", acts: [
    { id: "case", type: "case", title: "The Case of the Broadcast Storm", file: "CASE FILE 011",
      brief: "At 2pm every switch light at Summit Coffee started blinking like crazy and the network froze. Work through the switch's logic to find the cause and keep it from happening again.",
      clues: [
        mc("A frame arrives on port 3.", "Which address does the switch learn from it?", "The source MAC address", ["The destination MAC address", "The source IP address", "The port number"], "<b>Switches learn source MACs</b> and add them to the MAC address table."),
        mc("A frame arrives for a MAC the switch has <b>never seen</b>.", "What does the switch do?", "Floods it out every port except the one it came in on", ["Drops it", "Sends it back to the sender", "Sends it to the router"], "<b>Unknown unicast gets flooded.</b> Once the reply comes back, the switch learns that MAC."),
        mc("Accounting and the guest Wi-Fi <b>must not share broadcasts</b>, but they're on the same switch.", "What's the fix?", "Put them in separate VLANs", ["Use a hub", "Use a longer cable", "Turn off STP"], "<b>Each VLAN is its own broadcast domain.</b>"),
        mc("The link between two switches has to carry <b>VLANs 10, 20 and 30</b>.", "How do you set up that link?", "As a trunk port with 802.1Q tags", ["As an access port", "As a crossover with no tags", "As three separate access ports"], "<b>Trunks carry many VLANs tagged with 802.1Q.</b> Access ports carry one untagged VLAN."),
        mc("Some frames cross the trunk <b>with no tag</b>.", "Which VLAN do they belong to?", "The native VLAN (default 1)", ["VLAN 0", "No VLAN, they're dropped", "The highest VLAN number"], "<b>Untagged frames on a trunk = native VLAN</b>, default VLAN 1."),
        mc("The cause: someone plugged a cable <b>between two switch ports</b>, making a loop.", "Which protocol stops loops?", "STP (802.1D)", ["802.1Q", "802.1X", "LACP"], "<b>Spanning Tree Protocol (802.1D)</b> blocks redundant paths. RSTP is 802.1w."),
        { kind: "order", title: "Wake the port up", text: "An STP port goes through four states before it forwards. Put them in order.", items: ["Blocking", "Listening", "Learning", "Forwarding"], hint: "Big Lazy Lions Fight." },
        mc("Boss: SW-A has priority 32768, SW-B has <b>priority 4096</b>, SW-C has 32768.", "Which becomes root bridge?", "SW-B, the lowest bridge ID", ["SW-A, the first one powered on", "SW-C, the highest MAC", "All three share it"], "<b>Lowest bridge ID wins</b> (priority first, then MAC).")
      ],
      closed: "<b>Storm stopped.</b> STP is on, the loop is blocked, and guests have their own VLAN.",
      recap: ["Switches learn source MACs and flood unknown destinations.", "VLAN = broadcast domain. Trunk = many VLANs with 802.1Q tags. Native VLAN = untagged.", "STP 802.1D prevents loops: Blocking, Listening, Learning, Forwarding. Lowest bridge ID = root."] },
    { id: "sort", type: "sort", title: "Access or Trunk?", intro: "Is each port an access port or a trunk port?",
      buckets: ["Access port", "Trunk port"],
      items: [["Connects one PC", 0], ["Printer port", 0], ["Carries one untagged VLAN", 0], ["End device plugs in here", 0], ["Switch-to-switch uplink with many VLANs", 1], ["Uses 802.1Q tags", 1], ["Has a native VLAN", 1], ["Link to a router-on-a-stick", 1]],
      why: "Access = one VLAN, untagged, end devices. Trunk = many VLANs, 802.1Q tagged, between switches or to a router." },
    { id: "quiz", type: "quiz", chapter: "switching" },
    { id: "quiz2", type: "quiz", chapter: "ieee" }
  ] },

  12: { title: "Routing: static vs dynamic, AD, route selection", acts: [
    { id: "case", type: "case", title: "The Case of the Six Advisors", file: "CASE FILE 012",
      brief: "The Summit Coffee router has several routes to the same places and keeps picking the wrong one. Decide which route wins each time, and why.",
      clues: [
        mc("Two routes to <code>10.1.0.0/16</code>: one from <b>OSPF</b>, one from <b>RIP</b>.", "Which one wins?", "OSPF, because AD 110 is lower than 120", ["RIP, because AD 120 is higher", "Whichever arrived first", "Both, load balanced"], "<b>Lower AD wins.</b> OSPF 110 beats RIP 120."),
        mc("A <b>static route</b> and an <b>OSPF route</b> for the same prefix.", "Which wins?", "Static (AD 1)", ["OSPF (AD 110)", "Neither", "The one with more hops"], "<b>Static = AD 1.</b> Only directly connected (0) beats it."),
        mc("The table has <code>10.1.0.0/16</code> (static) and <code>10.1.5.0/24</code> (RIP). A packet heads to <code>10.1.5.9</code>.", "Which route does it use?", "The RIP /24, because longest prefix wins first", ["The static /16, because AD 1 is lower", "Neither, it's dropped", "The default route"], "<b>Longest prefix match comes first</b>, before AD is even checked."),
        ty("The new hire asks about Cisco's protocol.", "What's the administrative distance of EIGRP?", "90", "Alphabetical as the numbers climb: BGP 20, EIGRP ?, OSPF 110, RIP 120.", "<b>EIGRP = 90.</b>"),
        mc("Your manager wants the full rule.", "Route selection checks, in order...", "Longest prefix, lowest AD, lowest metric", ["Lowest AD, longest prefix, lowest metric", "Lowest metric, lowest AD, longest prefix", "Shortest prefix, highest AD, lowest metric"], "<b>Prefix, then AD, then metric.</b>"),
        mc("One protocol <b>counts hops and gives up after 15</b>.", "Which one?", "RIP", ["OSPF", "EIGRP", "BGP"], "<b>RIP = distance vector, hop count, max 15.</b>"),
        mc("One protocol is <b>link state, uses cost and areas</b>, and is an open standard.", "Which one?", "OSPF", ["RIP", "EIGRP", "BGP"], "<b>OSPF = link state, areas, cost.</b>"),
        mc("One protocol <b>runs the internet between autonomous systems</b>.", "Which one?", "BGP", ["OSPF", "RIP", "EIGRP"], "<b>BGP = path vector, between ASes.</b>")
      ],
      closed: "<b>The router picks the right road every time now.</b> Longest prefix first, then lowest AD, then lowest metric.",
      recap: ["AD: connected 0, static 1, BGP 20, EIGRP 90, OSPF 110, RIP 120, unknown 255. Lower wins.", "Route selection: longest prefix, lowest AD, lowest metric.", "RIP hops (max 15), OSPF link state, EIGRP Cisco, BGP the internet."] },
    { id: "sort", type: "sort", title: "Static or Dynamic?", intro: "Is each statement about static routes or dynamic routing?",
      buckets: ["Static", "Dynamic"],
      items: [["Typed in by an admin", 0], ["Default route to the ISP, set once", 0], ["Administrative distance of 1", 0], ["Best for a tiny network with one exit", 0], ["Doesn't adapt if a link fails", 0], ["Adapts automatically when a link fails", 1], ["OSPF, EIGRP, RIP, BGP", 1], ["Uses some bandwidth and CPU to share routes", 1], ["Scales to large networks", 1]],
      why: "Static routes are typed by hand, AD 1, and never change on their own. Dynamic protocols learn and adapt, and cost some overhead." },
    { id: "sort2", type: "sort", title: "The Trust Ladder", intro: "Send each route source to its administrative distance.",
      buckets: ["0", "1", "20", "90", "110", "120", "255"],
      items: [["Directly connected", 0], ["Static route", 1], ["External BGP", 2], ["EIGRP", 3], ["OSPF", 4], ["RIP", 5], ["Unknown / untrusted", 6]],
      why: "0 connected, 1 static, then alphabetical: BGP 20, EIGRP 90, OSPF 110, RIP 120. 255 = never used." },
    { id: "quiz", type: "quiz", chapter: "ad" },
    { id: "quiz2", type: "quiz", chapter: "routing" }
  ] }
};
