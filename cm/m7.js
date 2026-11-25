// Module 7: Explaining Application Services (CertMaster Perform)
CM[7] = { t: "Explaining Application Services", lessons: [
{ id: "7A", t: "Application Security and Time Synchronization", obj: "1.4, 3.4", topics: [
  { t: "Transport Layer Security (TLS)", c: [
    ["Why TLS exists", "Original TCP/IP application protocols had no security: no server or client authentication and plaintext data, leaving them open to spoofing, eavesdropping and modification."],
    ["TLS", "Transport Layer Security. An IETF standard that authenticates and encrypts TCP connections. Sits between the Application and Transport layers (OSI Session or Presentation layer)."],
    ["TLS at the Session layer", "Used to establish and manage sessions and ensure secure communication."],
    ["TLS at the Presentation layer", "Used to handle encryption and data formatting."],
    ["Protocols secured with TLS", "HTTP (as HTTPS) plus DNS, NTP, FTP, POP3/IMAP, SMTP and LDAP. The secure version usually uses a different port."],
    ["DTLS", "Datagram Transport Layer Security. TLS used with UDP, most often in VPN solutions."],
    ["Digital certificate (TLS)", "Installed on the server and issued by a trusted certificate authority (CA). Proves the server's identity and holds the public key of its key pair."],
    ["TLS handshake", "When a client connects, the server presents its certificate. If authentication succeeds, client and server use the key pair and an agreed cipher suite to set up an encrypted tunnel."],
    ["Private key (TLS)", "Kept secret by the server. Without it, someone who records traffic can't decrypt or change the tunnel."],
    ["Perfect Forward Secrecy (PFS)", "A mechanism in the latest TLS versions where even obtaining the server's private key does not allow captured packets to be decrypted."],
    ["TLS versions", "TLSv1.3 is current. Client and server must agree on a version and cipher suite, and many servers only allow TLSv1.3 or 1.2 because older versions have serious weaknesses."],
    ["SSL", "Secure Sockets Layer. The older protocol TLS was developed from. Now completely obsolete."]
  ], q: [
    ["Which version of TLS is used with UDP, often for VPNs?", "DTLS", ["SSL", "STARTTLS", "PFS"], "Datagram TLS is TLS for UDP."],
    ["An attacker steals a server's private key and replays old captured traffic, but can't decrypt it. Which feature prevented this?", "Perfect Forward Secrecy", ["SSL 3.0", "Cipher block chaining", "Certificate pinning"], "With PFS, even the private key doesn't decrypt previously captured sessions."]
  ]},
  { t: "Network Time Protocol (NTP)", c: [
    ["Why time sync matters", "Authentication, auditing and logging, scheduling and backup software all need hosts on the same time."],
    ["NTP", "Network Time Protocol. Synchronizes time-dependent applications. Works over UDP port 123."],
    ["Stratum 1", "Top-level NTP servers that get UTC from a direct physical link to an accurate clock source, such as an atomic clock via GPS."],
    ["Stratum 2", "An NTP server that syncs with a stratum 1 server over a network. Each stratum level is one network step further from the accurate source."],
    ["NTP best practice", "Switches, routers and directory servers can be time servers. Give each at least three reference time sources as peers so NTP can detect drifting or incorrect values."],
    ["SNTP", "Simple NTP. Used by client hosts (application servers and workstations) on the same port as NTP. An SNTP-only host can't be a time source for others."],
    ["w32tm", "Windows command for configuring the Time Service."],
    ["/etc/ntp.conf", "Linux configuration file for the ntp package."],
    ["Time drift", "When a system's clock starts deviating from the source clock."],
    ["Slew method", "If time is off by only a few seconds, NTP adjusts a few milliseconds at a time. Slower but low risk."],
    ["Slam method", "If time is off by more than a few seconds, NTP hard resets the clock. Fast, but can make some programs malfunction."],
    ["Wrong time symptoms", "Authentication and security mechanisms fail, often with generic failure or invalid token messages. Rule out time sync early when troubleshooting."],
    ["Public NTP pools", "Used when there's no local stratum 1 server: time.google.com, time.windows.com, time.apple.com, time.nist.gov, pool.ntp.org."],
    ["NTS", "Network Time Security. Protects NTP using TLS over TCP port 4460. Some servers also support ports 3443 and 4443 from early drafts."]
  ], q: [
    ["A user gets an 'invalid token' error logging in, and other users are fine. What should you rule out early?", "Time synchronization", ["DNS suffix", "Duplex mismatch", "VLAN tagging"], "Authentication fails when clocks don't match. Check time early."],
    ["A server's clock is 4 seconds fast. How does NTP fix it with the least risk?", "Slew, adjusting a few milliseconds at a time", ["Slam, hard resetting the clock", "Rebooting the server", "Switching to SNTP"], "Slewing is gradual and safe for small offsets. Slamming is for big offsets."],
    ["Which port does Network Time Security use?", "TCP 4460", ["UDP 123", "TCP 853", "UDP 161"], "NTP is UDP 123. NTS, NTP secured with TLS, is TCP 4460."]
  ]},
  { t: "Precision Time Protocol (PTP)", c: [
    ["PTP", "Precision Time Protocol (IEEE 1588). Gives nanosecond precision, compared with NTP's millisecond precision. Can also be a general replacement for NTP."],
    ["PTP use cases", "Industrial processes, 5G cellular data, medical devices, market trading and financial services, and broadcasting."],
    ["How PTP gets accuracy", "Uses layer 2 messaging and hardware clocks in compatible adapters and switches, and measures and accounts for delay."],
    ["Grandmaster clock", "The authoritative time source in a PTP domain. Its interfaces are always timeTransmitter."],
    ["Boundary clock", "A clock with interfaces in multiple PTP segments. timeReceiver toward the grandmaster and timeTransmitter on its other interfaces."],
    ["Ordinary clock", "A clock with a single PTP interface, usually in the timeReceiver role."],
    ["timeTransmitter / timeReceiver", "The two roles when two PTP clocks connect: one interface sends time and the other receives it."],
    ["Transparent clock", "Measures path delay and adjusts PTP messages to compensate."],
    ["PTP over layer 3", "PTP can run over IP, but it isn't as accurate as layer 2 PTP with hardware-timestamping adapters and switches."]
  ], q: [
    ["A stock trading network needs nanosecond time accuracy. Which protocol?", "PTP", ["NTP", "SNTP", "NTS"], "NTP gives milliseconds. PTP (IEEE 1588) gives nanoseconds."],
    ["Which PTP clock is the authoritative time source for the domain?", "Grandmaster clock", ["Boundary clock", "Ordinary clock", "Transparent clock"], "The grandmaster is the top source, and its interfaces are always timeTransmitter."]
  ]}
]},
{ id: "7B", t: "Web, File, Print, and Database Services", obj: "1.2, 1.4", topics: [
  { t: "HTTP and web servers", c: [
    ["Client-server application", "Built around a centralized server that stores information and waits for requests from clients. Most TCP/IP services work this way."],
    ["HTTP", "HyperText Transfer Protocol. Lets clients, usually browsers, request resources from an HTTP server over TCP port 80 using a URL. The server replies with the data or an error."],
    ["URL", "Uniform resource locator. The address a client uses to request a resource."],
    ["HTTP header", "Defines the request and response formats."],
    ["HTML", "HyperText Markup Language. Plain text files with coded tags describing page formatting, usually served in the HTTP payload."],
    ["POST", "The HTTP forms mechanism that lets users submit data from the client to the server."],
    ["Stateless protocol", "The server isn't required to keep information about the client during a session. HTTP is nominally stateless, though HTTP/2 adds state-preserving features."],
    ["Cookies", "Text files a server sets to preserve session information."],
    ["Web applications and attack surface", "Scripting, programmable features and databases add flexibility but increase the attack surface and expose more vulnerabilities."],
    ["Dedicated server hosting", "The ISP gives you your own private server computer. Usually unmanaged, or management costs extra."],
    ["Virtual private server (VPS)", "The ISP gives you a VM on a physical server, isolated from other customers by the hypervisor."],
    ["Cloud hosting", "Your website runs across several hardware computers in a cloud, allowing more scalability."],
    ["Shared hosting", "Your site is in a private directory on a shared server. Other sites competing for the same resources can badly affect performance."],
    ["Web server platforms", "The main ones are Apache, Microsoft IIS and NGINX."],
    ["HTTPS", "HTTP protected by TLS. Uses TCP port 443, URLs start with https://, and the browser shows a padlock that lets you inspect the certificate and CA."]
  ], q: [
    ["A small business wants its own isolated VM from an ISP but not a whole physical server. Which hosting type?", "Virtual private server", ["Dedicated server", "Shared hosting", "Colocation"], "A VPS is a VM on the ISP's hardware, isolated by the hypervisor."],
    ["Which HTTP method submits form data from the client to the server?", "POST", ["GET", "PORT", "PASV"], "POST is the forms mechanism."]
  ]},
  { t: "FTP, TFTP, SFTP and FTPS", c: [
    ["FTP", "File Transfer Protocol. Still used for administrative upload and download of files to servers and appliances. The client connects to TCP port 21 for control."],
    ["FTP control port", "TCP 21. Carries commands and status information, not data."],
    ["Active FTP", "The client sends PORT with its data port (usually n+1), and the server opens the data connection from TCP port 20 to that client port."],
    ["Passive FTP", "The client sends PASV. The server opens a random high port and tells the client with PORT, and the client starts the data connection."],
    ["Active FTP firewall problem", "The server initiates the inbound connection on an unpredictable port. If passive mode isn't possible, the firewall must support stateful inspection (SPI)."],
    ["FTP idle timeout problem", "The control connection can sit idle while data transfers, so a firewall might time it out."],
    ["TFTP", "Trivial File Transfer Protocol. Connectionless, over UDP port 69. Only GET and PUT, no browsing or deleting, no security. Used by legacy appliances to download or back up config files."],
    ["SFTP", "Secure FTP. Encrypts authentication and data by running FTP over an SSH link on TCP port 22. Needs an SSH server that supports SFTP and SFTP client software."],
    ["FTPES (explicit TLS)", "Uses the AUTH TLS command to upgrade a connection on TCP 21 to secure, protecting credentials. PROT can encrypt the data connection too. Usually preferred."],
    ["FTPS (implicit TLS)", "Negotiates an SSL/TLS tunnel before any FTP commands, using TCP port 990 for control. Tricky with firewalls."]
  ], q: [
    ["A firewall blocks active FTP data transfers. Which mode lets the client start both connections?", "Passive FTP", ["Active FTP", "TFTP", "Implicit FTPS"], "In passive mode the client opens the data connection, so the firewall sees outbound traffic."],
    ["A switch needs to download its config at boot from a simple server over UDP 69. Which protocol?", "TFTP", ["SFTP", "FTPS", "SMB"], "TFTP is UDP 69 with simple GET and PUT, common for legacy appliance configs."],
    ["Which secure FTP option runs over SSH on port 22?", "SFTP", ["FTPS", "FTPES", "TFTP"], "SFTP uses SSH. FTPS and FTPES use TLS."]
  ]},
  { t: "SMB and network attached storage", c: [
    ["SMB", "Server Message Block. Provides Windows file and print sharing so hosts can share directories, files and printers."],
    ["Samba", "Software suite that adds SMB support to UNIX/Linux machines and NAS appliances, so Windows and Linux can use each other's shares."],
    ["SMB over NetBIOS", "On legacy networks, SMB ran as part of NetBIOS on TCP port 139."],
    ["SMB direct over TCP", "Without legacy clients, SMB runs directly over TCP port 445."],
    ["SMB perimeter rule", "Keep SMB on local networks. Block NetBIOS ports 137 to 139 and port 445 at the perimeter firewall."],
    ["SMB3 encryption", "SMB version 3 supports message encryption for a whole file server or per share. Encrypted shares can only be used by SMB 3.0 or higher clients."],
    ["SMB1", "Has very serious security vulnerabilities and is disabled by default on current Windows versions."],
    ["NAS", "Network attached storage. A dedicated file server appliance with a Linux-based OS, managed by web app, accessed by IP or domain name. Copies and backups work at file level using SMB or FTP."],
    ["RAID (in NAS)", "Redundant Array of Independent Disks. Spreads data across disks so the volume stays available if one fails."],
    ["NAS drawback", "It shares bandwidth with other network applications, so adding one to a busy network can cause unacceptable delays."]
  ], q: [
    ["Which ports should a perimeter firewall block to keep SMB off the Internet?", "137-139 and 445", ["20-21 and 990", "161-162", "80 and 443"], "NetBIOS is 137 to 139 and direct SMB is 445."],
    ["A Linux NAS needs to serve shares to Windows clients. Which software suite does that?", "Samba", ["Apache", "BIND", "Asterisk"], "Samba implements SMB on Linux."]
  ]},
  { t: "Database services", c: [
    ["Database", "Provides information in a format that can be read and updated through a query language."],
    ["Relational database", "Stores information in tables with rows (records) and columns (fields). Key fields that uniquely identify each record create relationships between tables."],
    ["SQL", "Structured Query Language. Operates relational databases with commands like SELECT to retrieve and UPDATE to change information."],
    ["RDBMS", "Relational database management system. A vendor's implementation of SQL plus management tools and often a GUI."],
    ["Replication (database)", "Synchronizing the data held on each database server, carried by the remote access protocol."],
    ["Oracle SQL*Net port", "TCP 1521."],
    ["Microsoft SQL Server port", "TCP 1433."],
    ["MySQL / MariaDB port", "TCP 3306. MariaDB forked from MySQL and uses the same port."],
    ["PostgreSQL port", "TCP 5432."],
    ["Database TLS", "These ports are insecure by default. The RDBMS can use a certificate and TLS on the same port, and can require client certificates."],
    ["NoSQL", "\"Not only SQL\" databases using formats like key-value pairs or wide columns, usually accessed by an API over HTTPS. Examples: MongoDB, Amazon DynamoDB, CouchDB."],
    ["Wide columns", "A NoSQL format where rows don't have to have the same set of fields."]
  ], q: [
    ["Which port should be opened for a PostgreSQL server?", "5432", ["1433", "3306", "1521"], "PostgreSQL 5432, SQL Server 1433, MySQL 3306, Oracle 1521."],
    ["You enable TLS on a Microsoft SQL Server. Which port do clients now use?", "Still TCP 1433", ["TCP 1434", "TCP 443", "TCP 993"], "Database TLS runs over the same port."]
  ]}
]},
{ id: "7C", t: "Email and Voice Services", obj: "1.4", topics: [
  { t: "SMTP", c: [
    ["Mail transfer vs mailbox access", "Email uses separate protocols: transfer (SMTP) delivers between systems, and mailbox access (IMAP, POP3) lets clients read the mailbox."],
    ["SMTP", "Simple Mail Transfer Protocol. Delivers email from one system to another. The sender's server finds the recipient's server from MX and A/AAAA records."],
    ["NDR", "Non-delivery report. Sent back to the sender with an error code after SMTP retries at intervals and times out. SMTP doesn't store messages permanently."],
    ["STARTTLS", "Command that upgrades an existing insecure connection to TLS. Also called explicit or opportunistic TLS. Deprecated but widely used."],
    ["Implicit TLS (SMTP)", "Sets up the secure connection before any SMTP commands such as HELO. Now the preferred method."],
    ["SMTP port 25", "Message relay between SMTP servers (message transfer agents, MTAs). Can use STARTTLS. Using it for client submission is not best practice."],
    ["SMTP port 465", "SMTP Submission with implicit TLS."],
    ["SMTP port 587", "SMTP Submission with explicit TLS. Should use STARTTLS and require authentication before submission."],
    ["MTA", "Message transfer agent. An SMTP server that relays messages to other servers."],
    ["MSA", "Message submission agent. The part of a mail client that submits messages to a server for delivery."]
  ], q: [
    ["A mail client should submit outgoing mail using implicit TLS. Which port?", "465", ["25", "587", "993"], "465 is submission with implicit TLS. 587 is submission with STARTTLS. 25 is server relay."],
    ["An email couldn't be delivered after repeated retries. What does the sender receive?", "A non-delivery report (NDR)", ["A DHCPNAK", "An ICMP redirect", "A PTR record"], "SMTP retries, times out, and returns an NDR with an error code."]
  ]},
  { t: "IMAP, POP3 and MAPI", c: [
    ["Mailbox server", "Where an SMTP server delivers a received message. Can be a separate machine or a process on the same server."],
    ["IMAP", "Internet Message Access Protocol. The most widely used retrieval protocol. Supports permanent connections, multiple clients on one mailbox, server-side folders and deletion control, and multiple mailboxes."],
    ["IMAP port", "TCP 143, which is insecure."],
    ["IMAPS port", "TCP 993, IMAP secured with TLS."],
    ["MAPI", "Messaging Application Programming Interface. Proprietary Microsoft protocol for Exchange mailboxes. Uses HTTPS as secure transport."]
  ], q: [
    ["A user checks the same mailbox from a laptop and a phone and wants folders kept on the server. Which protocol?", "IMAP", ["SMTP", "TFTP", "SNMP"], "IMAP supports multiple clients and server-side mailbox management."]
  ]},
  { t: "PSTN and PBX", c: [
    ["PSTN", "Public switched telephone network. Used by legacy voice services."],
    ["POTS", "Plain old telephone service. The analog one- or two-line interface to the local exchange. Each line carries one call."],
    ["TDM circuit", "Time division multiplexing digital trunk line. Multiplexes separate voice and data channels over one cable for businesses needing many lines."],
    ["PBX", "Private branch exchange. An automated switchboard giving one connection point for an organization's voice lines, routing calls to extensions with call waiting, music on hold and voicemail."],
    ["VoIP PBX", "Connects local VoIP endpoints over Ethernet and routes external calls. Can be software on Windows or Linux (3CX, Asterisk) or run on a router (Cisco Unified Communications Manager)."],
    ["VoIP PBX placement", "At the network edge behind a firewall. Uses the Internet link to reach a VoIP service provider for dialing to voice telephone networks."]
  ], q: [
    ["Asterisk and 3CX are examples of what?", "Software VoIP PBX", ["SIP phones", "Session border controllers", "TDM trunks"], "Both are software VoIP PBXes for Windows or Linux."]
  ]},
  { t: "VoIP protocols and phones", c: [
    ["Real-time service requirement", "Voice and video need response times in milliseconds. Delay causes poor call or video quality. Can be one-way (streaming) or two-way (VoIP, VTC)."],
    ["VTC", "Video teleconferencing."],
    ["Session control", "Real-time function that sets up, manages and ends sessions: user discovery, availability advertising, negotiating parameters, and termination."],
    ["Data transport (real-time)", "The function that delivers the actual voice or video."],
    ["QoS (real-time)", "Gives connection information to a QoS system so voice and video are free from dropped packets, delay and jitter."],
    ["SIP", "Session Initiation Protocol. A widely used session control protocol. Runs over UDP or TCP 5060 (insecure) and 5061 (SIP-TLS)."],
    ["User agent (SIP endpoint)", "An end user device such as an IP handset or web conference software."],
    ["SIP URI", "The unique SIP address for each device, conference or user, such as sip:jaime@515support.com."],
    ["tel: URI", "Lets SIP endpoints dial a landline or cell phone, in global E.164 format (tel:+1-866-8358020) or local format for extensions."],
    ["SIP and UDP", "SIP has its own reliability and retransmission, so it benefits from UDP's lower overhead, latency and jitter. Some enterprise products use TCP anyway."],
    ["RTP", "Real-time Transport Protocol. Delivers a stream of media data over UDP while adding some TCP-like reliability features."],
    ["RTCP", "RTP Control Protocol. Each RTP stream has an RTCP session that monitors connection quality and reports to endpoints, so apps can change codecs or tune QoS."],
    ["Hard vs soft VoIP phone", "A VoIP endpoint can be a dedicated hardware handset (hard phone) or software on a computer or smartphone (soft phone)."],
    ["Voice VLAN", "The handset's LAN port goes to the wall and the PC plugs into the handset. They share one link, but separate VLAN IDs keep voice and data traffic apart."],
    ["PoE handsets", "VoIP handsets can use Power over Ethernet to avoid separate power cables or batteries. Wi-Fi handsets also exist."],
    ["SIPS", "Secure SIP. Uses certificates to authenticate endpoints and set up a TLS tunnel, and can generate a master key for secure transport and control protocols."],
    ["Echo test call", "A provider test number that replays your recording so you can check voice quality on a new handset."]
  ], q: [
    ["Which protocol actually carries the voice audio in a VoIP call?", "RTP", ["SIP", "RTCP", "SMTP"], "SIP sets up the call. RTP carries the media. RTCP reports on quality."],
    ["How does a voice VLAN keep phone traffic separate when the PC plugs into the phone?", "Different VLAN IDs for voice and data on the same link", ["Separate cables for each", "Different IP versions", "A different SSID"], "The handset tags voice traffic with its own VLAN ID."],
    ["Which port does SIP over TLS use?", "5061", ["5060", "5004", "5005"], "SIP 5060, SIPS 5061, RTP 5004, RTCP 5005."]
  ]}
]},
{ id: "7D", t: "Disaster Recovery and High Availability", obj: "1.2, 2.1, 3.3", topics: [
  { t: "Disaster recovery and continuity", c: [
    ["Business continuity", "Plans to minimize the risk of site-wide problems."],
    ["Disaster recovery", "Plans to mitigate site-wide problems if they do happen."],
    ["DRP", "Disaster recovery plan. Covers large-scale outages: identifies disaster scenarios and protections, assigns tasks, resources and responsibilities, and trains staff."],
    ["Disaster recovery tasks", "Switching services to failover systems or sites and restoring systems and data from backups."],
    ["Tabletop exercise", "Teams talk through a hypothetical scenario, such as an earthquake destroying the primary site, to find gaps in knowledge, communication and coordination."],
    ["Validation test", "Simulates failovers to confirm services can be restored from backups, measures recovery time, and reveals problems such as unmet dependencies."],
    ["BCP / COOP", "Business continuity plan, or continuity of operations plan. Processes and resources to keep normal business operations going during an adverse event."],
    ["BIA", "Business impact analysis. Identifies mission essential and primary business functions and the risks if they can't be performed."],
    ["ITCP / ITSCP", "IT contingency planning or IT service continuity planning. Makes sure business functions are supported by resilient IT, removing single points of failure."]
  ], q: [
    ["Your team sits in a room and talks through how you'd respond to a ransomware outbreak. What kind of test is this?", "Tabletop exercise", ["Validation test", "Penetration test", "Failover test"], "Tabletop exercises are discussion-based walkthroughs."],
    ["Which activity identifies which business functions are mission essential and what happens if they fail?", "Business impact analysis", ["Tabletop exercise", "Site survey", "Vulnerability scan"], "The BIA identifies essential functions and the risks of losing them."]
  ]},
  { t: "Availability and recovery metrics", c: [
    ["Availability", "The percentage of time a system is online over a period, usually one year."],
    ["Downtime", "The percentage or amount of time a system is unavailable."],
    ["High availability", "A system that can guarantee a certain level of availability, such as 24x7 or 24x365. Critical systems range from two nines (99%) to five or six nines."],
    ["Six nines (99.9999%)", "About 32 seconds of downtime a year."],
    ["Five nines (99.999%)", "About 5 minutes 15 seconds of downtime a year."],
    ["Four nines (99.99%)", "About 52 minutes 34 seconds of downtime a year."],
    ["Three nines (99.9%)", "About 8 hours 45 minutes of downtime a year."],
    ["Two nines (99%)", "About 87 hours 36 minutes of downtime a year."],
    ["Continuous availability", "Almost no scheduled downtime and extremely rare outages. Needed where failure risks injury or death, like medical devices and air traffic control."],
    ["MTD", "Maximum Tolerable Downtime. The requirement for a business function and the upper limit on recovery time."],
    ["RTO", "Recovery time objective. The longest an IT system can stay offline after a disaster, including identifying the problem and recovering."],
    ["WRT", "Work recovery time. Extra work after systems recovery: reintegrating systems, restoring data, testing, and briefing users."],
    ["RTO + WRT rule", "RTO plus WRT must not exceed MTD."],
    ["RPO", "Recovery point objective. The amount of data loss a system can sustain, in time. An RPO of 24 hours means restoring to no more than 24 hours before the incident."]
  ], q: [
    ["Backups run every 4 hours, so at most 4 hours of data could be lost. Which metric does this define?", "RPO", ["RTO", "MTD", "MTTR"], "RPO is how much data, measured in time, you can afford to lose."],
    ["MTD is 8 hours and WRT is 3 hours. What is the longest the RTO can be?", "5 hours", ["8 hours", "11 hours", "3 hours"], "RTO plus WRT must not exceed MTD, so 8 minus 3 is 5."],
    ["About how much downtime a year does five nines allow?", "About 5 minutes", ["About 32 seconds", "About 52 minutes", "About 8.75 hours"], "99.999% allows about 5 minutes 15 seconds a year."]
  ]},
  { t: "Disaster recovery sites", c: [
    ["Spare site", "Another location that can provide the same or similar service. A disaster at one site causes failover to the alternate processing site."],
    ["Hot site", "Can fail over almost immediately. Already owned and ready, with working equipment kept updated with a live dataset."],
    ["Warm site", "Like a hot site, but the latest dataset needs to be loaded."],
    ["Cold site", "Takes longest to set up. Could be an empty building with a lease to install equipment when needed."],
    ["Reciprocal arrangement", "Businesses agree to support each other with sites. Cost-effective but complex to plan."],
    ["Cloud site", "Often the most cost-effective DR option. The cloud operator keeps hot site redundancy across regions."]
  ], q: [
    ["A company has a leased empty building where it would install equipment after a disaster. What kind of site?", "Cold site", ["Hot site", "Warm site", "Cloud site"], "Cold sites have space but no ready equipment or data."],
    ["A DR site has equipment running but you'd need to load the latest backups. Which type?", "Warm site", ["Hot site", "Cold site", "Reciprocal site"], "Warm means equipment ready, data needs loading."]
  ]},
  { t: "Fault tolerance and reliability KPIs", c: [
    ["Fault", "An event that makes a service unavailable."],
    ["KPIs (reliability)", "Key performance indicators that measure each asset's reliability to check whether MTD, RTO and RPO goals can be met."],
    ["MTBF", "Mean time between failures. Expected lifetime of a repairable product: total operational time divided by number of failures. 10 units x 50 hours with 2 failures = 250 hours."],
    ["MTTF", "Mean time to failure. For non-repairable components: total operational time divided by number of devices. Drives failing at 10 and 14 years = 12 years."],
    ["MTTR", "Mean time to repair (or replace or recover). Total unplanned maintenance hours divided by number of failures. Used to check whether the RTO is achievable."],
    ["Fault tolerant", "A system that keeps providing the same or nearly the same service when individual components fail, usually through redundancy."],
    ["Redundant / failover component", "Not needed for normal function, but lets the system recover when another component fails."],
    ["Redundant spares", "Extra power supplies, network cards, drives (RAID) and fans. A fully redundant server has multiple components for power, networking and storage."],
    ["Redundant network links", "Multiple paths between switches and routers so they fail over if a cable or port is damaged."],
    ["UPS and standby power", "Protect against blackouts and other building power problems."],
    ["Cluster services", "Make sure the total failure of one server doesn't disrupt services."]
  ], q: [
    ["20 switches run 100 hours each and 4 fail. What is the MTBF?", "500 hours", ["25 hours", "2,000 hours", "80 hours"], "Total time 2,000 hours divided by 4 failures is 500."],
    ["Which metric describes a hard drive that is replaced, not repaired, when it fails?", "MTTF", ["MTBF", "MTTR", "RPO"], "MTTF is for non-repairable components. MTBF is for repairable ones."]
  ]},
  { t: "Load balancers and clusters", c: [
    ["Load balancer", "A hardware or software appliance that spreads client requests across servers in a farm or pool. Gives scaling, fault tolerance and DDoS mitigation."],
    ["Virtual server (load balancing)", "The service address the load balancer advertises to clients."],
    ["Layer 4 switch (load balancer)", "A basic load balancer that decides using IP addresses and TCP/UDP header values."],
    ["Layer 7 switch / content switch", "A load balancer that decides using application data, such as the requested URL or data type like video streaming."],
    ["Multilayer switch", "An appliance that does switch-like forwarding at layer 3, 4 or 7."],
    ["High availability cluster", "Redundant nodes that share data and accept connections. If one fails, connections fail over. Clients see a single server."],
    ["Virtual IP", "A shared or floating address used by two clustered instances. The active node owns it and answers connections."],
    ["CARP", "Common Address Redundancy Protocol. Lets the active node own the virtual IP and uses a heartbeat to fail over to the passive node."],
    ["Heartbeat", "A redundancy protocol mechanism that detects when the active node fails so the passive node takes over."],
    ["Active-passive clustering", "One node active, one passive. No performance drop during failover, but unused capacity costs more."],
    ["Active-active clustering", "All nodes process connections at once for maximum capacity. On failover the remaining nodes carry more load and performance degrades."],
    ["N+1 and N+M", "Cluster configurations with fewer passive nodes than active nodes, to reduce cost."]
  ], q: [
    ["A load balancer must send /video requests to streaming servers and /shop to web servers. What type do you need?", "Layer 7 content switch", ["Layer 4 switch", "Layer 2 switch", "Hub"], "Deciding on URL needs application-level data, which is layer 7."],
    ["Which cluster type has no performance drop during failover but leaves capacity unused?", "Active-passive", ["Active-active", "N+M", "Round robin DNS"], "The passive node sits idle until needed."]
  ]},
  { t: "First hop redundancy", c: [
    ["Why FHRP is needed", "Hosts usually have one default gateway, and multiple gateways don't work well on end systems."],
    ["FHRP", "First hop redundancy protocol. Lets several routers act as one default gateway."],
    ["HSRP", "Hot Standby Router Protocol (Cisco proprietary). Routers share a virtual IP and virtual MAC as a standby group. The highest-priority router is active and the next highest is standby."],
    ["HSRP standby group", "The routers sharing the virtual IP and MAC. They talk with IP multicasts and choose the active router by administrator-set priority."],
    ["HSRP standby router", "Monitors the active router and takes over if it fails, which triggers choosing a new standby router."],
    ["GLBP", "Gateway Load Balancing Protocol. Cisco protocol that allows an active/active load-balanced gateway configuration."],
    ["VRRP", "Virtual Router Redundancy Protocol. Open standard similar to HSRP. The active router is the master and all others are backups that watch it."],
    ["VRRP advantage", "Router interfaces don't each need a unique IP address. VRRP can use only the virtual IP, which helps on subnets short of addresses."]
  ], q: [
    ["You need gateway redundancy with routers from different vendors. Which protocol?", "VRRP", ["HSRP", "GLBP", "CARP"], "VRRP is the open standard. HSRP and GLBP are Cisco proprietary."],
    ["In VRRP, what is the active router called?", "Master", ["Standby", "Designated router", "Grandmaster"], "VRRP uses master and backup. HSRP uses active and standby."],
    ["Which Cisco protocol lets several gateway routers forward traffic at the same time?", "GLBP", ["HSRP", "VRRP", "STP"], "GLBP gives active/active load balancing."]
  ]}
]}
]};
