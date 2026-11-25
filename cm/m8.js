// Module 8: Supporting Network Management (CertMaster Perform)
CM[8] = { t: "Supporting Network Management", lessons: [
{ id: "8A", t: "Organizational Policies and Documentation", obj: "3.1", topics: [
  { t: "Configuration management", c: [
    ["Configuration management", "Identifying and documenting all the infrastructure and devices at a site. A systematic approach to keeping an IT system in its desired state throughout its lifecycle."],
    ["Service asset", "A thing, process or person that contributes to delivering an IT service. Each must be identified by some sort of label."],
    ["Configuration item (CI)", "An asset that needs specific management procedures to deliver the service. Defined by its attributes."],
    ["CMS", "Configuration management system. The tools and databases that collect, store, manage, update and present information about CIs. Spreadsheets for small networks, dedicated apps for enterprises."],
    ["Baseline", "Documents the approved or authorized state of a CI so audits can detect unexpected or unauthorized change. Can be a configuration baseline (a firewall ACL) or a performance baseline (its throughput)."],
    ["Golden configuration", "Another name for a baseline configuration."],
    ["Production configuration", "The state of a CI as actually used in the working network."],
    ["Configuration drift", "When the production configuration deviates, temporarily or persistently, from the baseline."],
    ["Backup configuration", "A copy of the production configuration at a point in time. It might not match the golden configuration if drift happened."],
    ["Handling drift", "Compare production and backups to the baseline, then either revert to the golden configuration or update the baseline. Test to decide which."]
  ], q: [
    ["A switch's running config no longer matches the approved template after months of small edits. What is this called?", "Configuration drift", ["Golden configuration", "Change advisory", "Bare metal backup"], "Drift is production moving away from the baseline."],
    ["Which term means the approved, authorized state of a configuration item?", "Baseline", ["Production configuration", "Backup configuration", "Running configuration"], "The baseline, or golden configuration, is the approved state."]
  ]},
  { t: "Network device backups", c: [
    ["Network backup focus", "Network backup policies focus on swiftly restoring faulty switches, routers, firewalls and load balancers, more than server data."],
    ["Startup vs running configuration", "Startup (persistent) config loads at boot. Running config is what's live now. They should match, so audit for running configs that were never saved."],
    ["Version history", "Most devices keep previous configurations so a change can be rolled back."],
    ["State / bare metal backup", "A snapshot image of the whole system, which can be redeployed to any device of the same make and model."],
    ["Configuration file backup", "A copy of the config in a structured format like XML. Used in a two-stage restore: apply the OS or firmware image first, then import the config."],
    ["State information", "Live data not in a config file backup, such as switch MAC tables, a firewall's NAT table, or malware/intrusion signatures. Log it to a remote server (syslog) to preserve it."]
  ], q: [
    ["A router reboots after a power cut and loses a change made earlier that day. What most likely happened?", "The running config was never saved as the startup config", ["The startup config was corrupted by NAT", "The golden config was updated", "A bare metal backup ran"], "Changes in the running config disappear on reboot unless saved to startup."],
    ["Which backup type can restore an entire appliance image to another unit of the same model?", "State / bare metal", ["Configuration file", "Incremental", "Syslog"], "Bare metal is a full snapshot image of the system."]
  ]},
  { t: "Change management", c: [
    ["Change management", "A documented process that makes changes in a planned and controlled way to minimize configuration drift and unscheduled downtime."],
    ["Reactive vs proactive change", "Reactive change is forced on the organization. Proactive change is started internally."],
    ["Change categories", "Changes can be classed by impact and risk, such as major, significant, minor or normal."],
    ["RFC (change)", "Request for Change. Documents the need for a change and the procedure to implement it."],
    ["CAB", "Change Advisory Board. Approves major or significant changes, which may be run as separate projects."],
    ["Service request ticket", "Authorizes a configuration change. All network staff activity is recorded in job logs."],
    ["SOP", "Standard operating procedure. Sets the goals and considerations for a task (budget, security, customer contact), lines of responsibility and authorization, and possibly the detailed steps."],
    ["Work instructions", "Detailed steps for completing a task in an approved way, separate from the SOP."],
    ["Ticket system", "Tracks a change request: request and approval, stakeholders, change and rollback plans, and progress through implementation and testing."]
  ], q: [
    ["A major firewall overhaul needs approval from a group of stakeholders before it can go ahead. Which group?", "Change Advisory Board", ["Help desk", "SOC", "Registrar"], "The CAB reviews and approves major or significant changes."],
    ["Which document sets out lines of responsibility and the approved way to perform a routine task?", "Standard operating procedure", ["Memorandum of understanding", "Request for Change", "Service level agreement"], "An SOP governs how a task is performed."]
  ]},
  { t: "Asset inventory and licensing", c: [
    ["Hardware assets", "Network appliances (routers, switches, threat management devices, access points), servers, workstations, and passive infrastructure like cabling and patch panels."],
    ["Software assets", "Operating systems and applications."],
    ["Asset management database", "Stores data such as type, model, serial number, asset ID, location, users, value and service information."],
    ["Lansweeper", "An inventory tool that scans network hosts and automatically builds an asset database."],
    ["Warranty and support records", "Each asset record should link to its invoice, warranty or support contract, and troubleshooting guidance."],
    ["License tracking", "The software inventory should track license usage so installations comply with vendor agreements."],
    ["License failure symptoms", "On a switch or router: fewer ports, limited routing table size, missing routing protocols, or features that stop when a trial or grace period ends."],
    ["Troubleshooting licensing", "Start with the log for expired trials or exceeded seat counts. Verify licenses and activation keys, and that the device can reach its licensing server."]
  ], q: [
    ["A router suddenly stops running OSPF exactly 60 days after install. What should you check first?", "The log for an expired evaluation license", ["The PTR record", "The SNMP community string", "The cable map"], "Trial features often stop when the grace period ends. The log will show it."]
  ]},
  { t: "Lifecycle, patching and firmware", c: [
    ["System lifecycle", "The managed acquisition, deployment, use and decommissioning of assets."],
    ["EOL", "End of life. The vendor stops selling the product, and support, spares and updates become limited. Sometimes called End of Sale."],
    ["EOS (end of support)", "The product is no longer supported by its vendor and gets no security updates, which is a critical vulnerability if still in use. Sometimes called End of Service Life (EOSL)."],
    ["Patch management", "Procedures for managing the installation of updates for firmware and software."],
    ["Patch", "A publicly released collection of updates, including fixes and feature changes."],
    ["Hotfix", "A code change for a specific issue that can be applied without downtime."],
    ["Coldfix", "A fix that requires the software or host to be restarted."],
    ["Bugfix", "Usually means an issue caught during product development and testing."],
    ["Flashing the chip", "Updating firmware, usually with a vendor-supplied setup program. Back up the configuration first, especially on a firewall."],
    ["Appliance OS patching", "Appliance OSes like Cisco IOS are patched by applying a whole new software image of a specific version. Tools like IOS Software Checker find the first fix version."],
    ["Image upgrade process", "Check compatibility, back up the config, copy the new image to flash (via TFTP, remote copy or a flash card), then set it to load at startup."],
    ["Downgrade / rollback", "Reverting to a previous software or firmware version. May not be possible, and an old config backup may not work with an earlier version."]
  ], q: [
    ["A vendor says a switch model gets no more security updates. Which lifecycle stage is this?", "End of support", ["End of sale", "Hotfix", "Baseline"], "End of support means no more security updates, which is a critical risk."],
    ["Which kind of fix can be applied without any downtime?", "Hotfix", ["Coldfix", "Firmware flash", "Downgrade"], "Hotfixes don't need a restart. Coldfixes do."]
  ]},
  { t: "Decommissioning and data remnants", c: [
    ["Decommissioning risk", "Disposed devices could leak configuration information or allow software licenses to be misused. Run the factory reset routine first."],
    ["Data remnant", "Data left recoverable on media after deletion or a factory reset."],
    ["Data remnant removal", "Making sure no data can be recovered from HDDs, SSDs, flash, tape, and CD/DVD before disposal or reuse. Paper must also be disposed of securely."],
    ["Media destruction", "Incineration, pulverization, or degaussing (for magnetic media)."],
    ["Media sanitization", "Erasing data from HDD, SSD and tape while leaving the media intact for reuse."],
    ["Overwriting / zero filling", "The standard HDD sanitization. Zero filling sets every bit to 0, but one pass can leave readable patterns. Safer: zeros, then ones, then pseudorandom passes."],
    ["Secure Erase (SE)", "A SATA and SAS command since 2001, run with a drive utility or hdparm. On HDDs it does one zero-fill pass. On SSDs it marks all blocks empty for garbage collection."],
    ["Why overwriting fails on SSDs", "Wear-leveling in the drive controller decides which locations are used, so software overwriting isn't reliable."],
    ["Instant Secure Erase (ISE)", "Crypto erase on self-encrypting drives (SEDs) using the SANITIZE command. Erasing the media encryption key makes all data unrecoverable."]
  ], q: [
    ["You need to wipe a self-encrypting SSD instantly before reuse. Which method?", "Instant Secure Erase (crypto erase)", ["Single-pass zero fill", "Degaussing", "Factory reset only"], "ISE deletes the media encryption key, so the data can't be decrypted."],
    ["Why is overwriting unreliable on SSDs?", "Wear-leveling controls which blocks are written", ["SSDs can't store zeros", "SSDs are magnetic", "Overwriting voids the license"], "The controller remaps writes, so old blocks may survive."]
  ]},
  { t: "Physical network diagrams", c: [
    ["Physical vs logical diagrams", "A basic split in network documentation. Don't put too much in one diagram or it becomes too complex to use."],
    ["Cable map / floor plan", "Shows how wires run through conduit from telecom closets to work areas, including wall port locations."],
    ["Port location diagram", "Shows how work area wall ports connect to distribution frame or patch panel ports, then to switch ports."],
    ["Port naming convention", "Alphanumeric IDs for campus, building, telecom space and port, such as CB01-01A-D01. Label structured cable and patch cords at both ends."],
    ["Configuration photos", "Photos of current cabling give a visual reference for troubleshooting and spotting unauthorized changes."],
    ["Wiring diagram / pin-out", "Shows how twisted pairs terminate in an RJ45 jack or IDC, or how fiber strands terminate. Use T568A or T568B consistently."],
    ["Rack diagram", "Records each appliance's position in the rack, with service tags, port IDs and links, and which UPS outlets power which PSUs."]
  ], q: [
    ["Which diagram shows which UPS outlet powers each appliance's PSU in a rack?", "Rack diagram", ["Wiring diagram", "Logical diagram", "Cable map"], "Rack diagrams record positions, links and UPS-to-PSU power connections."],
    ["Which diagram documents T568B terminations in a jack?", "Wiring diagram (pin-out)", ["Rack diagram", "Floor plan", "Layer 3 schematic"], "The pin-out shows how each pair is terminated."]
  ]},
  { t: "Logical diagrams and IPAM", c: [
    ["Schematic", "A simplified, abstract diagram showing placement of equipment and rooms or the logical zones and subnets, without exact positions or sizes."],
    ["PHY layer diagram", "Asset IDs, cable links, and wall, patch panel and switch port IDs. Use colors or line styles for cable types, with a legend."],
    ["Data Link layer diagram", "Interconnections between switches and routers with asset IDs or management IPs, interface IDs, link-layer protocol and bandwidth."],
    ["Logical (layer 3) diagram", "Router interface and firewall IPs and other static IPs, network IDs and netmasks, VLAN IDs and DHCP scopes."],
    ["Application layer diagram", "Server instances and TCP/UDP ports in use, plus configuration and performance baselines."],
    ["Cisco icons", "Recognized standard icons for network schematics, freely available from Cisco."],
    ["IPAM", "IP address management software. Scans DHCP and DNS servers and logs IP usage to a database, detects static addresses, can fingerprint devices, and can manage DHCP and DNS remotely."]
  ], q: [
    ["Which diagram should show VLAN IDs, subnet masks and DHCP scopes?", "Logical (layer 3) diagram", ["PHY diagram", "Rack diagram", "Wiring diagram"], "IP networks, VLANs and scopes belong on the logical IP diagram."]
  ]},
  { t: "Common agreements", c: [
    ["SLA", "Service level agreement. A contract setting the detailed terms for an ongoing service: scope, performance characteristics and responsibilities. Can be formal or between internal departments."],
    ["NDA", "Nondisclosure agreement. The legal basis for protecting information: permitted uses, storage and distribution limits, and penalties for breaches. Common in employment contracts."],
    ["MOU", "Memorandum of understanding. A preliminary, usually non-binding agreement expressing intent to work together, almost always with confidentiality clauses."]
  ], q: [
    ["Your ISP guarantees 99.9% uptime and a 4-hour repair time. Which document sets this?", "SLA", ["NDA", "MOU", "SOP"], "SLAs set performance and responsibility terms for a service."],
    ["Two companies sign an informal agreement saying they intend to partner, with a confidentiality clause. What is it?", "MOU", ["SLA", "NDA", "RFC"], "An MOU is a preliminary statement of intent, usually not binding."]
  ]}
]},
{ id: "8B", t: "Host Discovery and Monitoring", obj: "3.2, 5.5", topics: [
  { t: "Network discovery and IP scanning", c: [
    ["Network discovery / visibility", "Verifying exactly what is connected to the network and what it communicates, to confirm correct VLANs and subnets and find rogue machines."],
    ["IP scanner", "Performs host discovery and maps the logical topology of subnets and routers. Examples: Nmap, Angry IP, PRTG."],
    ["DDI", "DHCP, DNS and IPAM. Suites that integrate IP scanning and inventory with DHCP and DNS servers."],
    ["Host discovery", "A basic IP scan that only checks whether an address is up. Basic methods use ping, arp and traceroute. Others use SNMP or crafted probes for hosts that ignore ping."],
    ["Ad hoc vs scheduled scans", "Scheduled scans let adversaries hide during the windows, so ad hoc scans can be better at catching unauthorized activity. Some scans can disrupt performance."]
  ], q: [
    ["Why might ad hoc scanning catch more rogue devices than scheduled scans?", "Attackers can't time their activity around unknown scan times", ["Ad hoc scans use more ports", "Scheduled scans skip ARP", "Ad hoc scans are passive"], "If scans follow a schedule, an adversary can avoid those windows."]
  ]},
  { t: "Nmap", c: [
    ["Nmap", "Open-source Nmap Security Scanner for auditing and penetration testing. Runs on Windows, Linux and macOS, from the command line or the Zenmap GUI."],
    ["Nmap default behavior", "Pings and sends TCP ACK to ports 80 and 443 to find hosts, does ARP and ND sweeps on the local segment, then port scans each host found."],
    ["nmap -sn", "Host discovery only, without the port scan."],
    ["nmap --traceroute", "Works out hop counts to hosts."],
    ["Port scanner", "Identifies which TCP and UDP ports are listening, and can detect services and OS versions from the responses."],
    ["nmap -sS (TCP SYN)", "Fast half-open scan. Sends SYN without completing the connection, and the reply shows the port state. Needs privileged access."],
    ["nmap -sT (TCP connect)", "Uses the OS to make a full TCP connection when privileged access isn't available. Less stealthy."],
    ["nmap -sU (UDP scan)", "Scans UDP ports. With no ACKs it must wait for replies or timeouts, so it can take a long time."],
    ["nmap -p and --top-ports", "Nmap scans 1,000 common ports by default. -p sets a range, and --top-ports n scans the n most common, based on the nmap-services file."],
    ["nmap -sV / -A", "Probes more intensively to find the software and version on each port."],
    ["Fingerprinting", "Identifying an OS or application from its responses to probes."]
  ], q: [
    ["You only want to know which hosts are up on 10.1.0.0/24, without port scanning. Which Nmap switch?", "-sn", ["-sS", "-sU", "-A"], "-sn turns off the port scan and does host discovery only."],
    ["Which Nmap scan is called half-open?", "-sS (TCP SYN)", ["-sT (TCP connect)", "-sU (UDP)", "-sn"], "A SYN scan never completes the handshake."],
    ["Which Nmap option finds the software version running on open ports?", "-sV", ["-sn", "--traceroute", "-p"], "-sV (or -A) does version detection."]
  ]},
  { t: "Discovery protocols: CDP and LLDP", c: [
    ["CDP", "Cisco Discovery Protocol. Runs by default on Cisco switches, routers and APs. Sends layer 2 multicast announcements every 60 seconds to 01:00:0c:cc:cc:cc."],
    ["show cdp neighbors", "Reports the CDP cache: device ID/host name, IOS version, interface addresses and stats, VLAN info and PoE usage."],
    ["LLDP", "Link Layer Discovery Protocol. The IEEE standards-based alternative to CDP. Multicast address 01:80:c2:00:00:0e, announcements every 30 seconds by default."]
  ], q: [
    ["You need neighbor discovery across switches from several vendors. Which protocol?", "LLDP", ["CDP", "STP", "VTP"], "CDP is Cisco proprietary. LLDP is the IEEE standard."],
    ["How often does CDP send announcements by default?", "Every 60 seconds", ["Every 30 seconds", "Every 2 seconds", "Every 10 minutes"], "CDP is 60 seconds. LLDP is 30 seconds."]
  ]},
  { t: "Performance, availability and configuration monitoring", c: [
    ["Monitoring inputs and outputs", "Inputs: traffic capture, interface and device metrics, log data. Outputs: alerts, baselines, traffic and congestion analysis, upgrade forecasts, reports."],
    ["Bandwidth (metric)", "The rated speed of the device's interfaces in Mbps or Gbps. Fixed for wired Ethernet, but WAN and wireless can vary."],
    ["Utilization", "The actual data transferred, expressed as a percentage of bandwidth."],
    ["Throughput", "The actual amount of data transferred per unit of time."],
    ["CPU and memory (metric)", "Consistently high utilization may mean an upgrade is needed. High CPU can also indicate a network traffic problem."],
    ["Storage (metric)", "Flash storage for configs and logs, in MB or GB. Running out causes serious errors. Servers also need fast I/O."],
    ["Baseline metrics", "Resource utilization at a point in time, such as installation, used to compare responsiveness later."],
    ["Reviewing baselines", "Checking whether a baseline is still fit for purpose. System changes usually need a new baseline."],
    ["Availability monitor", "Also called heartbeat or uptime monitor. Probes a service and alerts if it gets no good response, such as HTTP 200. Some also check certificate expiry."],
    ["Unresponsive service causes", "Crashed app or OS, overloaded server, network congestion, a broadcast storm, or a DoS attack."],
    ["Broadcast storm", "Switching loops make broadcast and unknown unicast frames circulate forever, eating bandwidth and crashing appliances. STP should prevent it."],
    ["Storm control", "A port setting that starts dropping broadcasts and unknown unicasts above a threshold."],
    ["isitdownrightnow.com", "A site to check whether an external service outage is local to your network or at the provider."],
    ["Configuration monitor", "Logs or alerts when a device's production configuration changes. Some show line-by-line differences from the baseline."]
  ], q: [
    ["Switch CPUs are at 100% and the network crawls right after someone patched two wall ports together. What's happening?", "A broadcast storm from a switching loop", ["DHCP scope exhaustion", "An expired certificate", "Jitter on VoIP"], "Loops flood frames endlessly. STP or storm control should stop it."],
    ["What does an availability monitor typically check on a web service?", "That it returns a non-error response such as HTTP 200", ["Its MAC address table", "Its CDP neighbors", "Its RAID level"], "Uptime monitors probe the service and alert on errors or no reply."]
  ]}
]},
{ id: "8C", t: "Simple Network Management Protocol", obj: "1.4, 3.2", topics: [
  { t: "SNMP agents and monitors", c: [
    ["SNMP", "Simple Network Management Protocol. A widely used framework for remote management and monitoring of servers and appliances, made of agents and a monitoring system."],
    ["SNMP agent", "Software or firmware on a switch, router, server or other device. A device running one is a managed device."],
    ["MIB", "Management information base. The agent's data store of variables about the device's activity, such as frames per second."],
    ["OID", "Object Identifier. The numeric ID for each MIB parameter, stored in a tree that is partly generic and partly vendor-defined."],
    ["Community string", "A rudimentary password shared by the agent and authorized management systems. Usually one for read-only and one for read-write."],
    ["SNMP monitor", "Management software that polls agents' MIBs at intervals, displays the data, and shows traps as alerts."],
    ["Get", "The monitor queries the agent for a single OID. Used for regular polling."],
    ["Trap", "The agent tells the monitor about a notable event, such as a port failure, when a threshold is crossed."],
    ["Set", "Command the monitor uses to change certain variables on the agent."],
    ["Walk", "Using repeated Get and Get Next commands to discover the full layout of a MIB subtree."],
    ["SNMP ports", "Queries use UDP 161. Traps use UDP 162."]
  ], q: [
    ["A switch port fails and the switch immediately alerts the monitoring server. Which SNMP message?", "Trap", ["Get", "Set", "Walk"], "Traps are agent-initiated alerts on UDP 162."],
    ["What is the numeric identifier for a value in the MIB?", "OID", ["PID", "DUID", "SSID"], "Each MIB variable has an Object Identifier in a tree."]
  ]},
  { t: "SNMP security", c: [
    ["SNMP v2c", "Widely used, but no robust authentication or encryption. Community strings are sent in plaintext."],
    ["v2c guidelines", "Don't send community strings where they could be intercepted, use hard-to-guess strings (never blank or default), and restrict management with ACLs to one or two hosts."],
    ["SNMP v3", "Supports encryption and strong user-based authentication with usernames and permissions instead of community strings. Messages are signed with a hash of the user's passphrase."],
    ["authNoPriv", "SNMPv3 mode with authentication but no encryption."],
    ["authPriv", "SNMPv3 mode with authentication and encryption, using the credential as a key."]
  ], q: [
    ["Why doesn't a community string really secure SNMP v2c?", "It is sent in plaintext", ["It is too long", "It changes every minute", "It is encrypted with a weak key"], "Anyone capturing traffic can read it."],
    ["Which SNMPv3 mode gives both authentication and encryption?", "authPriv", ["authNoPriv", "noAuthNoPriv", "v2c"], "Priv means privacy, which is encryption."]
  ]}
]},
{ id: "8D", t: "Event Management", obj: "1.4, 3.2", topics: [
  { t: "Network device logs", c: [
    ["Logged event", "Metadata such as date and time, category and event ID, plus a description and error or informational output."],
    ["System log", "Records startup events and later OS-level configuration changes, including kernel processes, drivers and core services."],
    ["Application log", "Records data for one specific service like DNS, HTTP or a database. Complex apps can write several logs, such as Apache error and access logs."],
    ["Audit log", "Records use of authentication and authorization privileges as success or fail events. Also called an access or security log."],
    ["Why not share logons", "Audit logs tie actions to a user, so shared or compromised accounts can't be traced to the actual person."],
    ["Performance / traffic log", "Records metrics for compute, storage and network resources over a defined period."]
  ], q: [
    ["Which log type shows failed login attempts on a firewall?", "Audit (security) log", ["Performance log", "Application log", "Traffic log"], "Audit logs record success and fail events for authentication."]
  ]},
  { t: "Log collectors and syslog", c: [
    ["Log collector", "Receives event messages forwarded from many devices to one storage location, and can run status and alerting dashboards."],
    ["Syslog", "A protocol and software for log collection, a de facto standard on Cisco devices and UNIX/Linux. A syslog collector usually listens on UDP 514."],
    ["Syslog message format", "A PRI code, a header with timestamp and host name, and a message with a tag for the source process plus content."],
    ["PRI code", "Calculated from the facility and the severity level."]
  ], q: [
    ["Which port does a syslog collector usually listen on?", "UDP 514", ["UDP 162", "TCP 443", "UDP 123"], "Syslog is UDP 514."]
  ]},
  { t: "Severity levels and alerting", c: [
    ["Windows event categories", "System and application events are Informational, Warning or Critical. Audit events are Success or Fail."],
    ["Syslog 0 Emergency", "The system is unusable, such as a kernel panic."],
    ["Syslog 1 Alert", "A fault needing immediate remediation has occurred."],
    ["Syslog 2 Critical", "A fault that will need immediate remediation is likely to develop."],
    ["Syslog 3 Error", "A nonurgent fault has developed."],
    ["Syslog 4 Warning", "A nonurgent fault is likely to develop."],
    ["Syslog 5 Notice", "A state that could lead to an error has developed."],
    ["Syslog 6 Informational", "A normal but reportable event occurred."],
    ["Syslog 7 Debug", "Verbose status used during development and testing."],
    ["Logging level", "The maximum level recorded or forwarded. Set to 4, levels 5, 6 and 7 are not forwarded."],
    ["Alert triggers", "Event types at a given severity, performance thresholds (packet loss, bandwidth drops, sessions, jitter), anomalies, or failed heartbeats."],
    ["Alert vs notification", "An alert means the system matched a pattern worth highlighting. A notification is a message sent to advertise the alert, like email, SMS or an alarm."],
    ["Alert handling", "Acknowledge and dismiss alerts, turn serious ones into incident tickets, dismiss false positives, and don't let old alerts clutter the dashboard."]
  ], q: [
    ["A router is set to forward logs at level 4. Which of these is NOT forwarded?", "Level 6 Informational", ["Level 2 Critical", "Level 0 Emergency", "Level 4 Warning"], "Lower numbers are more severe. At level 4, only 0 to 4 are sent."],
    ["Which syslog level is the most severe?", "0 Emergency", ["7 Debug", "1 Alert", "3 Error"], "0 Emergency means the system is unusable."]
  ]},
  { t: "SIEM and log reviews", c: [
    ["Log aggregation", "Normalizing data from different sources so it is consistent and searchable, and condensing repeated events into summary counts."],
    ["SIEM", "Security Information and Event Management. Integrates network and security monitoring by collecting, aggregating and analyzing logs from hosts, switches, routers, firewalls, IDS, scanners and databases."],
    ["SIEM parsing", "Connectors or plug-ins use regular expressions per log format to map data to standard fields, and normalize time zones to one timeline."],
    ["API (monitoring)", "Makes a product's functions available to scripts, so a SIEM can start a scan on another tool and get the results."],
    ["Monitoring vs log review", "Monitoring is real time. Reviewing or analysis is later inspection of captured data. Reviewing only after an incident misses early warnings."],
    ["Trend analysis", "Plotting data as graphs makes trends, spikes and troughs easier to see than raw events."]
  ], q: [
    ["Which tool collects logs from firewalls, servers and IDS sensors, normalizes them, and correlates them for security analysis?", "SIEM", ["Syslog only", "NetFlow exporter", "Protocol analyzer"], "A SIEM aggregates and analyzes logs from many sources."]
  ]}
]},
{ id: "8E", t: "Packet Capture and Analysis", obj: "3.2, 5.5", topics: [
  { t: "Packet capture methods", c: [
    ["Protocol analyzer", "Inspects traffic received by a host or passing over a link. Depends on a packet sniffer."],
    ["Packet sniffer", "Captures frames moving over the network medium. Software sniffers use a special driver to read frames from the adapter and save them, with filters."],
    ["SPAN / port mirroring", "Switched port analyzer. A switch port receives copies of frames from chosen ports. Not completely reliable: errored frames aren't mirrored and frames may drop under load."],
    ["Passive TAP", "Test access point that physically copies the signal (inductor or optical splitter) to a monitor port. Gets every frame, even corrupt ones, regardless of load."],
    ["Active TAP", "A powered TAP that regenerates the signal, needed for gigabit copper and some fiber. Becomes a point of failure if it loses power."],
    ["TAP output streams", "Usually two streams for a full-duplex link (upstream and downstream)."],
    ["Aggregation TAP", "Rebuilds both streams into one channel, but can drop frames under very heavy load."]
  ], q: [
    ["You need to capture every frame, including malformed ones, without being affected by switch load. Which method?", "Passive TAP", ["SPAN port", "Port security", "Aggregation TAP"], "A passive TAP physically copies the signal, so nothing is filtered or dropped."],
    ["What's a downside of an active TAP?", "It becomes a point of failure if it loses power", ["It can't capture fiber", "It only copies errored frames", "It requires SNMP"], "Active TAPs regenerate the signal, so power loss breaks the link."]
  ]},
  { t: "tcpdump and related tools", c: [
    ["tcpdump", "Linux command line packet capture utility using the libpcap library. tcpdump -i eth0 listens on eth0 (or any) until Ctrl+C."],
    ["tcpdump -w / -r", "-w writes captured output to a file. -r reads a capture file."],
    ["tcpdump -v / -vv / -vvv / -e", "-v options increase detail about each frame. -e shows the Ethernet header."],
    ["tcpdump filter types", "Type (host, net, port, portrange), direction (src, dst), and protocol (arp, icmp, ip, ip6, tcp, udp)."],
    ["tcpdump Boolean operators", "and (&&), or (two pipe characters), not (!). Group with parentheses and quote complex filters."],
    ["tcpdump filter example", "tcpdump -i eth0 \"src host 10.1.0.100 and (dst port 53 or dst port 80)\" captures traffic from 10.1.0.100 to DNS or HTTP."],
    ["ngrep", "Packet capture and analysis tool that also supports regular expressions to search and filter output."],
    ["netcat", "Tool that can copy network traffic from one host to another for analysis."]
  ], q: [
    ["Which tcpdump option saves the capture to a file for later analysis?", "-w", ["-r", "-e", "-v"], "-w writes and -r reads."],
    ["Which tcpdump filter captures only traffic from host 10.1.0.100?", "src host 10.1.0.100", ["dst host 10.1.0.100", "net 10.1.0.100", "port 10.1.0.100"], "src filters by source."]
  ]},
  { t: "Protocol analyzers and Wireshark", c: [
    ["Live vs saved analysis", "Analyze frames live as the sniffer reads them, or open a saved .pcap file."],
    ["Packet analysis", "Parsing each frame to show its header fields and payload in readable form, to find protocol or service misconfigurations."],
    ["Wireshark", "Open-source graphical capture and analysis tool. Three panes: frame list on top, selected frame's fields in the middle, raw hex and ASCII at the bottom."],
    ["Display filters", "Show only particular frames or sequences in a large capture."],
    ["Follow TCP Stream", "Wireshark command that rebuilds the contents of a TCP session."],
    ["Traffic analysis", "Monitoring statistics about flows rather than single frames: bandwidth per protocol or host, most active hosts, link utilization. In Wireshark, use the Statistics menu."],
    ["Protocol Hierarchy", "Wireshark statistics report showing the most active protocols on a link, useful for a baseline."],
    ["Conversations", "Wireshark statistics tool listing traffic between pairs of endpoints."]
  ], q: [
    ["Which Wireshark feature reassembles an entire HTTP session's contents?", "Follow TCP Stream", ["Protocol Hierarchy", "Display filter", "Conversations"], "Follow TCP Stream rebuilds the session data."],
    ["What's the difference between packet analysis and traffic analysis?", "Packet analysis reads individual frames; traffic analysis looks at flow statistics", ["They're the same thing", "Traffic analysis reads payloads only", "Packet analysis only works on UDP"], "Traffic analysis is about who talks to whom, how much, and over which protocols."]
  ]}
]},
{ id: "8F", t: "Traffic Monitoring", obj: "1.2, 3.2, 5.4, 5.5", topics: [
  { t: "Performance issues: bandwidth and bottlenecks", c: [
    ["Bursty traffic", "Ordinary data like file transfer, where packet order and arrival intervals don't materially affect the application."],
    ["Real-time traffic needs", "Voice and video are affected more by packet loss, latency and jitter than by bandwidth on modern networks."],
    ["Bandwidth", "The amount of information a link can transmit, in bits per second. Distinguish nominal bit rate, layer 3 throughput, and goodput available to the application."],
    ["Goodput", "The usable data rate actually available to an application."],
    ["64 Kbps voice channel", "Voice range is 4,000 Hz, sampled at twice the rate (8 KHz) with 8-bit samples: 8 KHz x 8 bits = 64 Kbps."],
    ["VoIP bandwidth per call", "Allowing 100 Kbps upstream and downstream per call is enough in most cases."],
    ["Video bandwidth", "Set by image resolution, color depth and frame rate (fps)."],
    ["Bottleneck", "A point of poor performance that reduces the whole network's productivity. Continual problems suggest a device. Problems at certain times suggest user or application behavior."]
  ], q: [
    ["Network slowness happens only every day at 9 a.m. What is the bottleneck more likely related to?", "User or application behavior", ["A faulty device", "A bad cable", "An expired license"], "Time-dependent problems point to usage. Constant problems point to a device."]
  ]},
  { t: "Packet loss, latency and jitter", c: [
    ["Packet loss", "Expected to a degree, more on large busy networks. High TCP retransmissions and duplicate ACKs in a capture strongly indicate it."],
    ["Packet loss causes", "Overloaded server, router or switch, power outage, a firewall blocking packets, a malicious actor, or faulty firmware."],
    ["Latency", "The time for a transmission to reach the recipient, in milliseconds."],
    ["Jitter", "Variation in delay, seen as an inconsistent packet delivery rate. Measured in milliseconds."],
    ["Effects on real-time apps", "Echo, delay and video slowdown. If buffers run out because of loss or delay, users see or hear artifacts."],
    ["Latency tools", "ping, pathping and mtr test latency. mtr can also calculate jitter."],
    ["RTT", "Round Trip Time. The measure to consider when assessing latency."],
    ["VoIP targets", "RTT under 300 ms, jitter 30 ms or less, and no more than 1% packet loss."],
    ["Wireshark sequence graph", "Plots TCP timing from the Statistics menu. A steady line with small gaps is good. Long gaps and a jagged line mean latency."]
  ], q: [
    ["Which measurement describes variation in packet delay?", "Jitter", ["Latency", "Throughput", "Goodput"], "Jitter is inconsistency in delay. Latency is the delay itself."],
    ["Which values meet typical VoIP requirements?", "RTT 150 ms, jitter 20 ms, loss 0.5%", ["RTT 450 ms, jitter 20 ms, loss 0.5%", "RTT 150 ms, jitter 60 ms, loss 0.5%", "RTT 150 ms, jitter 20 ms, loss 3%"], "VoIP wants RTT under 300 ms, jitter 30 ms or less, loss 1% or less."]
  ]},
  { t: "Interface statistics", c: [
    ["Utilization (interface)", "Data sent and received over a period, in bits or bytes per second or as a percentage of bandwidth."],
    ["Average vs peak utilization", "Average around 80% can look fine, but peaks often at 100% cause delay and loss and may mean the link needs upgrading. Watch queue length."],
    ["Per-protocol utilization", "Packet or byte counts per protocol. High packet counts load the CPU and memory even if packets are small."],
    ["Error rate", "Packets per second that cause errors, from interference or poor link quality. Should be under 1%. If media is fine, suspect a driver."],
    ["Discards / drops", "Frames an interface rejects or loses. Some vendors use discard for errors or policy and drop for high load."],
    ["Retransmissions", "Lost frames must be resent for integrity. High retransmission percentages mean you must find the underlying cause of loss."]
  ], q: [
    ["A link averages 70% utilization but regularly peaks at 100% and users report lag. What should you consider?", "Upgrading the link, since peaks cause delay and loss", ["Ignoring it since the average is under 80%", "Raising the DHCP lease", "Disabling SNMP"], "Peak utilization matters. Spikes to 100% queue and drop packets."]
  ]},
  { t: "Flow data: NetFlow and IPFIX", c: [
    ["Flow data", "Collecting packet metadata instead of whole payloads, which cuts the overhead of recording every frame."],
    ["NetFlow", "Cisco technology that gathers traffic flow data and reports it to a structured database, optionally with sampling. Common versions are v5 and v9."],
    ["IPFIX", "IP Flow Information Export. The IETF standard redeveloped from NetFlow."],
    ["5-tuple", "The five values that define a flow: source IP, destination IP, source port, destination port and protocol."],
    ["7-tuple", "A 5-tuple plus the input interface and IP type of service."],
    ["NetFlow exporter", "Configured on switches, routers and firewalls. Caches new flows and sends data to a collector when a flow expires or goes inactive."],
    ["NetFlow collector", "Aggregates flows from many exporters. Needs a high-bandwidth link and lots of storage, and must support compatible versions."],
    ["NetFlow analyzer", "Queries the collector to report and interpret flows, with alerts. Often in the same product as the collector."]
  ], q: [
    ["Which five values make up a flow's 5-tuple?", "Source IP, destination IP, source port, destination port, protocol", ["Source MAC, destination MAC, VLAN, port, TTL", "SSID, channel, band, power, BSSID", "Interface, ToS, TTL, MTU, checksum"], "The 5-tuple identifies packets in the same flow."],
    ["Which NetFlow component runs on the router and sends flow records?", "Exporter", ["Collector", "Analyzer", "Agent"], "Exporters cache flows and send them to the collector."]
  ]},
  { t: "Traffic testing tools", c: [
    ["Load testing caution", "Simulated traffic loads can hurt performance, so schedule them when the network is otherwise unused."],
    ["File transfer throughput test", "Divide file size by transfer time. A 1 GB file (8,589,934,592 bits) in 1,800 seconds is about 4.55 Mbps. Lower than nominal because of headers and retransmissions."],
    ["iperf, Ttcp, BWPing", "Utilities installed on two hosts that measure throughput between a sender and a listener. iperf3 reports bitrate, jitter and loss."],
    ["Top talkers", "Interfaces generating the most outgoing traffic."],
    ["Top listeners", "Interfaces receiving the most incoming traffic. Wireshark's Endpoints report can find top talkers and listeners."],
    ["Broadband speed checker", "Tests the local Internet link's download and upload speeds and ping latency, often compared with neighbors on the same ISP. Mostly for SOHO."],
    ["Website performance checker", "Tests how quickly a site's pages load, including from customers' perspective in other countries."]
  ], q: [
    ["Which tool measures throughput, jitter and loss between two hosts you control?", "iperf", ["nslookup", "netstat", "tcpdump"], "iperf runs as a sender and listener pair."]
  ]},
  { t: "Bandwidth management and QoS", c: [
    ["Congestion", "The infrastructure can't meet peak demand and starts queuing or dropping packets."],
    ["Contention", "The ratio between demand and capacity. 100 hosts x 10 Mbps on a 1 Gbps link is 1:1. 200 hosts is 2:1."],
    ["Best effort / FIFO", "Without QoS, devices forward packets first-in, first-out in the order they arrive."],
    ["QoS", "Identifies packets for a specific application like VoIP and prioritizes them over others like file transfer. Allows fine-grained control of traffic parameters."],
    ["DiffServ", "Differentiated Services. A layer 3 tagging mechanism that classifies packets using the IPv4 Type of Service field (Traffic Class in IPv6)."],
    ["DSCP", "DiffServ Code Point. The 6-bit value placed in the ToS field by the host or router."],
    ["Per Hop Behavior (PHB)", "The treatment each DiffServ router gives to a behavior aggregate (packets with the same DSCP and destination)."],
    ["DiffServ traffic classes", "Best Effort, Assured Forwarding (with sub-levels), and Expedited Forwarding (highest priority)."],
    ["IEEE 802.1p", "Layer 2 prioritization over switches and APs. A 3-bit priority field (0 to 7) in the 802.1Q VLAN tag, also called 802.1Q/p."],
    ["802.1p value mapping", "7 and 6 network control, 5 and 4 expedited forwarding for two-way communication, 3 and 2 assured forwarding for streaming, 1 and 0 best effort."],
    ["CoS", "Class of service. Mechanisms like DiffServ and 802.1p that group protocols into service levels and tag them. Unlike QoS, they can't fix a congested link."],
    ["MPLS with QoS", "Can reserve bandwidth and set acceptable packet loss, latency and jitter when setting up a link."],
    ["Control plane", "Decides how traffic should be prioritized and where it should be switched."],
    ["Data plane", "Handles the actual switching of traffic."],
    ["Management plane", "Monitors traffic conditions."],
    ["Traffic shaper", "Delays certain packet types based on content so others get priority, storing packets until bandwidth is free. Gives consistent usage and few lost packets."],
    ["Traffic policing", "Simply stops delivering packets once a threshold is reached (tail drop), causing loss at some times and underuse at others."],
    ["Tail drop", "Dropping packets once the configured traffic threshold or buffer is reached."],
    ["RED", "Random Early Detection. An algorithm that helps manage buffer overflow on a traffic shaper."]
  ], q: [
    ["Which 6-bit value in the IP header marks a packet's DiffServ class?", "DSCP", ["802.1p", "TTL", "OID"], "DSCP lives in the ToS or Traffic Class field."],
    ["Which DiffServ class has the highest priority, typically for voice?", "Expedited Forwarding", ["Assured Forwarding", "Best Effort", "Tail drop"], "EF is highest priority."],
    ["What's the difference between traffic shaping and policing?", "Shaping buffers excess packets; policing drops them at the threshold", ["Shaping drops packets; policing buffers them", "They are identical", "Policing works only at layer 7"], "Shapers hold packets until bandwidth frees up. Policers tail drop."],
    ["Which plane makes decisions about how traffic is prioritized?", "Control plane", ["Data plane", "Management plane", "User plane"], "Control decides, data forwards, management monitors."]
  ]}
]}
]};
