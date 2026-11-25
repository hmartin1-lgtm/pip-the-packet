// Module 9: Explaining Network Security Concepts (CertMaster Perform)
CM[9] = { t: "Explaining Network Security Concepts", lessons: [
{ id: "9A", t: "Security Concepts", obj: "4.1", topics: [
  { t: "CIA triad, vulnerability, threat and risk", c: [
    ["Network security", "Processes and controls that protect data assets and ensure business continuity by making systems and hosts resilient to attack."],
    ["CIA triad", "The three properties secure systems must show: confidentiality, integrity and availability."],
    ["Confidentiality", "Certain information should only be known to certain people."],
    ["Integrity", "Data is stored and transferred as intended, and any modification is authorized."],
    ["Availability", "Information is accessible to those authorized to view or modify it."],
    ["Vulnerability", "A weakness that could be accidentally triggered or intentionally exploited to cause a security breach."],
    ["Threat", "The potential for someone or something to exploit a vulnerability and breach security. Can be intentional or unintentional."],
    ["Threat actor / threat agent", "The person or thing that poses a threat."],
    ["Attack vector", "The path or tool a malicious threat actor uses."],
    ["Risk", "The likelihood and impact of a threat actor exercising a vulnerability. Helps decide which vulnerabilities to patch first and what controls to add."]
  ], q: [
    ["A ransomware attack locks all file servers so nobody can open documents. Which CIA property is hit hardest?", "Availability", ["Confidentiality", "Integrity", "Non-repudiation"], "Authorized users can't access the data, so availability is lost."],
    ["An unpatched web server has a known flaw. What is the flaw itself called?", "Vulnerability", ["Threat", "Risk", "Exploit"], "The weakness is the vulnerability. A threat is the potential to exploit it, and risk is likelihood times impact."],
    ["Which term combines the likelihood and impact of a threat exploiting a vulnerability?", "Risk", ["Threat", "Attack vector", "Exploit"], "Risk is likelihood and impact."]
  ]},
  { t: "Audits, assessments and risk management", c: [
    ["Security policies", "Show the organization has evaluated its risks and put controls in place, covering everything from procurement and change control to acceptable use."],
    ["Hardening", "Making a system more secure."],
    ["Risk management", "Identifying, assessing and mitigating vulnerabilities and threats to the essential functions a business must perform."],
    ["ERM", "Enterprise risk management. Policies and procedures based on published frameworks."],
    ["Risk assessment", "A subset of risk management where systems and procedures are audited for risk factors, both initially and ongoing."],
    ["Security control", "Something designed to give a system or data asset confidentiality, integrity, availability and non-repudiation. Also called a countermeasure."],
    ["Balancing control cost", "Controls are expensive, so balance their cost against the risk. Risk can't be eliminated, only reduced to an affordable level."],
    ["Risk posture", "The overall status of risk management, showing which risk responses can be identified and prioritized."],
    ["Posture assessment", "Assessing security against an IT or security framework, often to measure the organization's maturity level."],
    ["Cybersecurity audit", "A comprehensive review that checks security posture against standards and best practices."],
    ["Compliance audit", "Assesses adherence to regulations."],
    ["Risk-based audit", "Identifies potential threats and vulnerabilities in systems and processes."],
    ["Technical audit", "Examines IT infrastructure specifics such as network security, access controls and data protection."],
    ["MEF", "Mission essential function. A function that can't be deferred, must run as close to continually as possible, and is restored first after a disruption."],
    ["BIA (security)", "Business impact analysis. Quantifies losses for threat scenarios, like a 5-hour DoS on an e-commerce site, to decide whether a control is worth the cost."]
  ], q: [
    ["Which audit type checks whether an organization follows PCI DSS or GDPR?", "Compliance audit", ["Technical audit", "Risk-based audit", "Posture assessment"], "Compliance audits measure adherence to regulations."],
    ["Which function must be restored first after a disruption?", "Mission essential function", ["Primary business function", "Backup function", "Shadow IT"], "MEFs can't be deferred."]
  ]},
  { t: "Regulatory compliance and privacy", c: [
    ["Regulatory compliance", "Externally set requirements for certain industries or data types, which may dictate the controls and the type and frequency of audits, sometimes by external auditors."],
    ["PII", "Personally identifiable information. Data that can identify, contact, locate or describe someone, such as SSN, name, date of birth, email, phone, address or biometrics."],
    ["Privacy", "The idea that collecting and processing personal information must be both secure and fair."],
    ["GDPR", "EU General Data Protection Regulation. Personal data can't be collected, processed or kept without informed consent unless there's an overriding reason. Big fines for failure."],
    ["Informed consent", "Data is collected and processed only for a stated purpose, described in plain language. GDPR subjects can withdraw consent and inspect, amend or erase their data."],
    ["Data sovereignty", "A jurisdiction preventing or restricting processing and storage on systems outside its borders. GDPR covers EU citizens within the EU or EEA."],
    ["Data locality", "Policies and tools that set storage and processing boundaries by national or state borders, such as keeping a healthcare database in US datacenters only."],
    ["Horizontal vs vertical regulation", "Horizontal privacy law applies across industries. Vertical standards apply to specific industries, like healthcare or payments."],
    ["PCI DSS", "Payment Card Industry Data Security Standard. Required for organizations that process card transactions, to safeguard the cardholder data environment (CDE)."],
    ["Payment card data", "Card number, expiry date and three-digit CVV, plus possibly the holder's name and address. The PIN should never be handled by the merchant."]
  ], q: [
    ["A cloud admin is blocked from replicating patient records to a European datacenter. Which concept is enforced?", "Data locality", ["Data remnant", "Non-repudiation", "Data in use"], "Data locality keeps storage and processing within chosen borders."],
    ["Which standard must a store that processes credit cards follow?", "PCI DSS", ["GDPR", "HIPAA", "ISO 9001"], "PCI DSS protects the cardholder data environment."]
  ]},
  { t: "Encryption and data states", c: [
    ["Access control", "Governs how subjects may interact with objects."],
    ["Subject", "A person, device, software process or system that can request and be granted access to a resource."],
    ["Object", "The resource, such as a network, server, database, app or file. Subjects get rights or permissions on objects."],
    ["Logical security", "Security based on software components, such as encryption, rather than physical locks and alarms."],
    ["Encryption algorithm", "Converts plaintext into ciphertext, which must be decrypted with a linked key. Provides confidentiality."],
    ["Cryptographic hash", "Converts a variable-length string into a fixed-length hash that can't be turned back into plaintext. Proves integrity and is used for password storage."],
    ["Data at rest", "Data in persistent storage. Protected by self-encrypting drives, file system encryption or database encryption."],
    ["Data in transit / in motion", "Data being transmitted over a network. Protected by TLS, for example."],
    ["Data in use / in processing", "Data in volatile memory such as RAM, CPU registers and cache."]
  ], q: [
    ["Which cryptographic technique proves a file hasn't been modified?", "Hashing", ["Symmetric encryption", "Base64 encoding", "Tokenization"], "A hash changes if the data changes, proving integrity."],
    ["A database on a self-encrypting drive protects data in which state?", "Data at rest", ["Data in transit", "Data in use", "Data in motion"], "Stored data is at rest."]
  ]},
  { t: "Vulnerabilities, exploits and deception", c: [
    ["Software vulnerability", "A design flaw that lets the application's security be bypassed or makes it crash. The worst allow arbitrary code execution. Web servers, browsers, plug-ins, email clients and databases are common targets."],
    ["Exploit", "The specific code or method of using a vulnerability to gain control of or damage a system."],
    ["Zero-day", "A vulnerability exploited before the developer knows about it or can release a patch. Can also mean an attack or malware using it."],
    ["Unpatched system", "One whose owner hasn't applied OS and application updates."],
    ["Legacy system", "One whose vendor no longer provides support or fixes. Unpatched and legacy systems are a bigger threat than zero-days."],
    ["Vulnerability assessment", "Evaluates security and compliance by checking whether the current configuration matches the baseline, usually with automated scanners."],
    ["TTPs", "Tactics, techniques and procedures used by threat actors."],
    ["Deception technologies", "Tools that raise an attacker's workload by forcing them to keep adapting their TTPs."],
    ["Honeypot", "A decoy computer system designed to attract attackers, giving early warning and insight into their tools and strategies."],
    ["Honeynet", "An entire decoy network, real or simulated with an emulator."],
    ["Honeypot placement", "In a protected but untrusted area between the Internet and private network, or a monitored, filtered internal segment."]
  ], q: [
    ["Attackers exploit a flaw the vendor has never heard of. What is this called?", "Zero-day", ["Legacy exploit", "Unpatched system", "Honeypot"], "Zero-day means no patch exists because the vendor didn't know."],
    ["You set up a fake server full of bait data to watch attacker techniques. What is it?", "Honeypot", ["Bastion host", "Jump box", "Proxy"], "A honeypot is a decoy system."]
  ]}
]},
{ id: "9B", t: "Network Threats and Attacks", obj: "4.2", topics: [
  { t: "Threat types and research", c: [
    ["Attack surface", "All the points and vulnerabilities a threat actor could potentially exploit."],
    ["Threat assessment", "Identifying threat sources and profiling the types and capabilities of threat actors."],
    ["External threat actor", "Has no account or authorized access and must infiltrate using malware or social engineering. Can attack remotely or on-premises."],
    ["Internal (insider) threat actor", "Has been granted permissions on the system, such as an employee, contractor or business partner."],
    ["Threat research", "Counterintelligence by security companies and researchers to discover threat actors' TTPs."],
    ["Behavioral threat research", "Narrative commentary describing attack examples and TTPs."],
    ["Reputational threat intelligence", "Lists of IP addresses and domains tied to malicious behavior, plus signatures of known malware."],
    ["Threat data", "Computer data that correlates events on your own networks and logs with known TTP and threat actor indicators."]
  ], q: [
    ["A disgruntled contractor with a valid account deletes files. What kind of threat actor?", "Internal (insider)", ["External", "Zero-day", "Honeynet"], "Insiders have been granted permissions, including contractors and partners."],
    ["A list of known malicious IP addresses and domains is which kind of threat research?", "Reputational threat intelligence", ["Behavioral threat research", "Threat data", "Posture assessment"], "Reputational intel lists bad IPs, domains and malware signatures."]
  ]},
  { t: "Attack goals, footprinting and spoofing", c: [
    ["Attacker goals", "Steal (exfiltrate) information, misuse network services (such as fraud), or compromise network availability."],
    ["Footprinting", "An information gathering attack to discover the network topology and security configuration, sometimes through social engineering or trash."],
    ["Port scanning (attack)", "Enumerates the TCP or UDP ports a host accepts connections on."],
    ["Fingerprinting (attack)", "Identifies device and OS types and versions from scan responses, headers and banners, to probe for known vulnerabilities."],
    ["Spoofing", "Any attack where the actor disguises their identity or forges the source of network information. ARP and DNS are common vectors."],
    ["Pharming", "Setting up a false website imitating a real one."]
  ], q: [
    ["An attacker reads a web server's banner to learn its exact software version. What is this?", "Fingerprinting", ["Footprinting", "Tailgating", "Pharming"], "Fingerprinting identifies OS and software versions."]
  ]},
  { t: "DoS, DDoS and botnets", c: [
    ["DoS", "Denial of service. Makes a service fail or become unavailable to legitimate users."],
    ["Resource exhaustion DoS", "Overloads a service by using up CPU, RAM, disk space or bandwidth."],
    ["Physical DoS", "Cutting phone lines or network cables, or switching off a server's power."],
    ["Blinding attack", "Overloads a logging or alerting system with events, diverting attention from the real attack."],
    ["Accidental DoS", "Non-malicious, like a user creating a switching loop by connecting two wall ports."],
    ["Shadow IT", "Devices or apps used at work without authorization, which can be vectors that controls don't cover."],
    ["DDoS", "Distributed DoS launched simultaneously by many hosts, consuming bandwidth or exhausting host resources."],
    ["SYN flood", "The attacker sends SYNs with spoofed IPs and never sends the final ACK, filling the server's limited queue of pending connections so genuine requests fail."],
    ["DRDoS / amplification", "Distributed reflection DoS. The attacker spoofs the victim's IP so many servers send their responses to the victim, flooding its bandwidth."],
    ["DNS and NTP amplification", "Small bogus queries produce large responses directed at the victim, overwhelming it with little attacker bandwidth."],
    ["Botnet", "A group of compromised hosts used to launch DDoS and DRDoS attacks."],
    ["Handlers / herders", "The first compromised machines, used to compromise and control many zombies."],
    ["Zombie / bot", "A compromised host running DDoS tools, triggered by the attacker through a backdoor."],
    ["C2 / C&C", "Command and control network between the handlers and the bots."],
    ["IoT botnet", "A botnet made of Internet-enabled devices like web cameras, SOHO routers and smart TVs."]
  ], q: [
    ["A server has thousands of half-open connections from spoofed IPs and can't accept new users. Which attack?", "SYN flood", ["ARP poisoning", "VLAN hopping", "Dumpster diving"], "SYN floods withhold the final ACK to fill the pending connection queue."],
    ["Attackers send small DNS queries with the victim's IP as the source, and huge replies hit the victim. Which attack?", "DRDoS / amplification", ["MAC flooding", "Shoulder surfing", "Rogue DHCP"], "Reflection uses other servers, and amplification makes the replies bigger."],
    ["What do we call the network that lets an attacker control bots?", "Command and control (C2)", ["Honeynet", "DMZ", "Screened subnet"], "C2 links handlers and bots."]
  ]},
  { t: "Malware", c: [
    ["Malware", "Software that does something bad from the system owner's perspective. Classifications overlap."],
    ["Malware vector", "How malware executes on a computer and spreads to other hosts."],
    ["Virus", "Spreads without user authorization, concealed in another program's code. Infects files."],
    ["Worm", "Spreads without user authorization and can infect processes running in system memory."],
    ["Trojan", "Malware hidden in an installer for software that appears legitimate. Seeks no consent and runs secretly."],
    ["PUP / PUA", "Potentially unwanted program or application, installed alongside chosen software or bundled with a new PC. Not automatically malicious, sometimes called grayware."],
    ["Payload", "An action malware performs beyond replicating or persisting, such as spyware, rootkit, RAT/backdoor or ransomware."],
    ["Fileless malware", "Doesn't write code to disk. Runs in memory within a process, DLL or scripting host, though it may change the registry for persistence."],
    ["Shellcode", "Lightweight code that gives fileless malware a backdoor, easily recompiled in obfuscated form to evade scanners."],
    ["Live off the land", "Using legitimate system tools like PowerShell and WMI to run payloads instead of compiled executables."],
    ["APT / AVT", "Advanced persistent threat and advanced volatile threat. Terms for modern fileless, live-off-the-land malware."],
    ["LOC attack", "Low-observable characteristics attack, another name for this class of hard-to-detect intrusion."]
  ], q: [
    ["Malware runs entirely in memory using PowerShell and never writes an executable to disk. What is it?", "Fileless malware", ["Trojan", "PUP", "Virus"], "Fileless malware lives in memory and lives off the land."],
    ["A free game installer secretly includes a backdoor. Which malware type?", "Trojan", ["Worm", "PUP", "Honeypot"], "Trojans hide in seemingly legitimate software."]
  ]}
]},
{ id: "9C", t: "Spoofing Attacks", obj: "4.2", topics: [
  { t: "On-path, MAC and IP spoofing", c: [
    ["On-path attack", "The actor compromises the connection between two hosts and transparently intercepts and relays all traffic, possibly modifying it. Formerly called man-in-the-middle."],
    ["Adversary in the Middle (AitM)", "A replacement term for on-path attack, along with manipulator or machine in the middle."],
    ["MAC spoofing", "Changing the burned-in MAC to any value with packet crafting software, to get around ACLs or impersonate a server. The real host usually has to be disabled."],
    ["IP spoofing", "Using a fake source IP. Used in most DoS attacks to hide the origin. Unlike on-path, the attacker doesn't need replies."]
  ], q: [
    ["How can an attacker spoof a MAC address if it is burned into the NIC?", "Packet crafting software can set an arbitrary MAC", ["They can't, MACs are permanent", "By changing the subnet mask", "By flashing the switch firmware"], "Software can override the burned-in address."]
  ]},
  { t: "ARP spoofing and poisoning", c: [
    ["ARP spoofing", "Broadcasting unsolicited (gratuitous) ARP replies with a source address that spoofs a legitimate host or router."],
    ["ARP poisoning", "Injecting spoofed MAC:IP mappings into a victim's ARP cache. ARP has no security, so hosts trust the replies."],
    ["ARP poisoning target", "Usually the default gateway, so all traffic to remote networks goes to the attacker, who can monitor, modify or drop it."],
    ["Detecting ARP spoofing", "Sporadic problems like an unreachable gateway. Captures show the poison packets, and ARP caches show several IPs mapped to the same MAC."],
    ["RA spoofing", "IPv6 has no ARP but unencrypted Neighbor Discovery can be abused to spoof router advertisements."]
  ], q: [
    ["Several PCs' ARP caches show the gateway IP and another host IP both mapped to the same MAC. What is happening?", "ARP poisoning", ["DHCP starvation", "DNS amplification", "STP manipulation"], "Multiple IPs on one MAC is a sign of ARP poisoning."]
  ]},
  { t: "Switch attacks", c: [
    ["MAC flooding", "Exhausts a switch's MAC address table so it floods unicast out of all ports like a hub, making sniffing easier."],
    ["VLAN hopping (double tagging)", "An attacker in the default VLAN sends frames with two 802.1Q tags. The first trunk switch strips one and forwards the frame to the target VLAN. One-way only."],
    ["VLAN hopping (switch spoofing)", "The attacker's device pretends to be a switch and negotiates a trunk port, receiving all inter-VLAN traffic."],
    ["STP manipulation", "The attacker inserts their own switch and makes it the root bridge so they can sniff frames they normally wouldn't see."]
  ], q: [
    ["A switch starts sending every frame out every port after an attacker floods it with fake source MACs. Which attack?", "MAC flooding", ["ARP poisoning", "Double tagging", "SYN flood"], "Filling the MAC table makes the switch act like a hub."],
    ["An attacker crafts frames with two VLAN tags. What is this?", "VLAN hopping by double tagging", ["MAC flooding", "STP manipulation", "RA spoofing"], "The outer tag is stripped and the inner tag delivers the frame to another VLAN."]
  ]}
]},
{ id: "9D", t: "Rogue System Attacks", obj: "4.2", topics: [
  { t: "Rogue devices and DHCP", c: [
    ["Rogue system", "Hardware or software not under network staff's control that spoofs legitimate services such as DNS or DHCP, often to steal credentials or card numbers."],
    ["Common rogues", "Wireless access points, DHCP servers, DNS servers, or PCs and laptops configured to run malicious services or packet crafting."],
    ["Shadow IT (rogue)", "Hardware or software users bring in without IT approval, an unintentional insider threat that creates an unmonitored attack surface."],
    ["IPv4LL and Zeroconf", "IPv4 link local is the standards name for APIPA. Zeroconf lets hosts self-configure and discover services without DHCP or DNS."],
    ["Linux without DHCP", "Uses 169.254.0.0/16 with Zeroconf support, leaves the address 0.0.0.0, or disables IPv4."],
    ["Rogue DHCP server", "Clients can't prefer a server, so a rogue can hand out bad configurations. Attackers set their own gateway or DNS to create an on-path attack. Can also be accidental, like a forgotten router DHCP service."],
    ["DHCP starvation", "Bogus requests use up all leases in the real server's pool. Causes DoS or forces clients to a rogue DHCP server."]
  ], q: [
    ["Users get the wrong default gateway after someone plugs a home router into the office network. What's the cause?", "A rogue DHCP server", ["DHCP starvation", "ARP poisoning", "MAC flooding"], "The home router's DHCP service hands out its own settings."],
    ["Why would an attacker launch DHCP starvation before setting up a rogue DHCP server?", "So clients can only get leases from the rogue server", ["To speed up the real server", "To flush DNS caches", "To create a VLAN trunk"], "With the real pool exhausted, the rogue answers instead."]
  ]},
  { t: "DNS attacks", c: [
    ["Typosquatting", "Using lookalike domain names so victims confuse malicious sites with legitimate ones."],
    ["DNS spoofing", "Using false DNS requests or replies or running a rogue DNS service."],
    ["DNS poisoning", "Manipulating cached DNS records."],
    ["DNS-based on-path attack", "On the local network, the attacker uses ARP poisoning to answer DNS queries with spoofed replies, or a rogue DHCP server points clients to their resolver."],
    ["DNS client cache poisoning", "Placing a false name:IP mapping in the HOSTS file, which is checked before DNS. Needs admin access. Suspect HOSTS entries mean the machine is compromised."],
    ["HOSTS file paths", "/etc/hosts on UNIX/Linux and %SystemRoot%\\System32\\Drivers\\etc\\hosts on Windows."],
    ["DNS server cache poisoning", "The attacker gets the victim server to make a recursive query, then their fake authoritative server replies with extra false mappings the victim caches. Check with nslookup or dig."]
  ], q: [
    ["A PC goes to a fake bank site, and its HOSTS file has an odd entry for the bank's domain. What attack?", "DNS client cache poisoning", ["DNS server cache poisoning", "DRDoS", "Pharming via DHCP"], "Changing HOSTS poisons the client's name resolution."],
    ["Which tools can check whether a DNS server's cache has false records?", "nslookup or dig", ["tcpdump or ngrep", "netstat or ss", "iperf or BWPing"], "Query the server's records with nslookup or dig."]
  ]}
]},
{ id: "9E", t: "Social Engineering", obj: "4.2", topics: [
  { t: "Social engineering attacks", c: [
    ["Social engineering", "Hacking the human. Techniques and tricks to gain unauthorized access to premises or data."],
    ["Passive social engineering", "Takes advantage of others' unintentional actions to gather information or get into a facility."],
    ["Active social engineering", "Directly interacts with users, asking them to disclose information or take actions."],
    ["Impersonation", "Pretending to be someone else, like calling as IT support to get a password. Must be persuasive and build trust. May use intimidation or hoaxes."],
    ["Phishing", "Social engineering plus spoofing that tricks the target into using a malicious resource disguised as trusted, usually by email, often a spoofed site that captures credentials."],
    ["Shoulder surfing", "Learning a password or PIN by watching someone type it, possibly from far away with binoculars or CCTV."],
    ["Tailgating", "Entering a secure area without authorization by following closely behind someone who opened the door."],
    ["Piggybacking", "Entering a secure area with an employee's permission, such as pretending to be cleaning crew or claiming a forgotten badge."],
    ["Dumpster diving", "Searching an organization's garbage for useful documents or discarded media."],
    ["Staged attacks", "Low-level information and accounts are used over time to attack more sensitive data and admin accounts."]
  ], q: [
    ["Someone follows an employee through a badge door without the employee noticing. What is this?", "Tailgating", ["Piggybacking", "Shoulder surfing", "Phishing"], "Tailgating is without permission. Piggybacking is with permission."],
    ["A caller claims to be IT support and asks for your password. Which technique?", "Impersonation", ["Dumpster diving", "Fingerprinting", "MAC spoofing"], "Pretending to be someone trusted is impersonation."]
  ]},
  { t: "Password attacks", c: [
    ["Credential harvesting", "Once inside, attackers try to escalate privileges by collecting admin credentials."],
    ["Cleartext credentials", "Protocols like unencrypted IMAP send passwords in plain text, so sniffing reveals them."],
    ["Base64", "An ASCII encoding of binary data. Not encryption, so a Base64 password is easy to recover."],
    ["Password hashing", "Passwords are stored and sent as cryptographic hashes (SHA, MD5) so the plaintext isn't recoverable, in theory not even by admins."],
    ["Dictionary attack", "Matches the hash against hashes of dictionary words and personal data like user, company and pet names."],
    ["Brute force attack", "Tries every possible combination. Short, simple passwords fall in minutes. Longer, complex ones take much longer."],
    ["End-to-end encryption", "IPSec or TLS encrypts all payload data so sniffers can't even capture password hashes, for example from unencrypted SMB."]
  ], q: [
    ["Cracking software tries every combination of characters until a hash matches. Which attack?", "Brute force", ["Dictionary", "Phishing", "Rainbow ACL"], "Brute force tries all combinations. Dictionary uses word lists."],
    ["A password is sent as Base64 over HTTP. Is it protected?", "No, Base64 is encoding, not encryption", ["Yes, Base64 is a strong cipher", "Yes, if the port is 80", "Only if SNMP is enabled"], "Base64 is trivially decoded."]
  ]}
]}
]};
