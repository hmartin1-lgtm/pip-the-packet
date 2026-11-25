// Module 11: Supporting Network Security Design (CertMaster Perform)
CM[11] = { t: "Supporting Network Security Design", lessons: [
{ id: "11A", t: "Zone-based Security", obj: "4.3", topics: [
  { t: "Security zones", c: [
    ["Zone-based security model", "Groups hosts with the same trust level into separate segments, with traffic between them controlled by firewalls, proxies and IDS/IPS."],
    ["Segmentation enforcement", "At layers 2 and 3, VLANs and subnets make each segment its own broadcast domain, so traffic between them must be routed."],
    ["Zone", "An area where all hosts share the same security configuration and level of trust."],
    ["Trust level", "Depends on how well devices, accounts, services and traffic are managed and monitored. High trust means a minimal attack surface."],
    ["Private server admin network", "Strict hardening and configuration management with continual monitoring. Highly trusted."],
    ["Private client network", "Policies and monitoring, but diverse tech and public access make it less than fully trusted."],
    ["Guest zone", "Unmanaged devices with some restrictions and monitoring. Untrusted, no access to trusted networks."],
    ["Public server network", "Fully managed devices that accept connections from unmanaged public clients. Partially trusted."],
    ["Public zone", "Unmanaged and untrusted."],
    ["Zones by asset group", "Separate VLANs for groups like financial and marketing servers so a RAT in one can't spread without passing a firewall."]
  ], q: [
    ["Visitors' laptops join a Wi-Fi segment with no access to internal resources. What is the trust level of that zone?", "Untrusted", ["Fully trusted", "Partially trusted", "Highly trusted"], "Guest zones are untrusted."],
    ["A web server is fully managed but accepts connections from anyone online. What is its zone's trust level?", "Partially trusted", ["Fully trusted", "Untrusted", "Zero trust"], "Public server networks are partially trusted."]
  ]},
  { t: "Perimeter networks and screened subnets", c: [
    ["Internet-facing host", "Accepts or initiates connections from or to hosts on the public Internet. Goes in a perimeter network."],
    ["Perimeter network", "A zone that traffic can't pass through directly. Lets external clients reach services without compromising the internal network."],
    ["Proxy in the perimeter", "Takes and checks requests and retransmits them, so external hosts never connect directly to LAN clients."],
    ["Perimeter hosts", "Web, mail and communications servers, proxy servers and remote access servers. Not fully trusted by the LAN."],
    ["Screened subnet", "Two firewalls on either side of the perimeter zone."],
    ["Screening firewall", "The external firewall that restricts public traffic and allows permitted traffic to perimeter hosts."],
    ["Choke firewall", "The internal firewall that filters traffic between perimeter hosts and the LAN."],
    ["Choke point", "A deliberately narrow gateway for better access control and easier monitoring."],
    ["Triple-homed firewall", "One appliance with three interfaces (public, perimeter and LAN) that creates a screened subnet with routing and filtering rules."],
    ["DMZ", "Demilitarized zone. Vague marketing term for Internet-facing zones. Hosts are still fully managed, nothing is neutral."]
  ], q: [
    ["In a two-firewall screened subnet, which firewall filters traffic between the perimeter and the LAN?", "The internal (choke) firewall", ["The screening firewall", "The host firewall", "The proxy cache"], "The screening firewall faces the Internet, the choke firewall faces the LAN."],
    ["Where should a public mail server be placed?", "In the perimeter network (screened subnet)", ["In the private server admin network", "In the guest zone", "On the LAN client VLAN"], "Internet-facing servers go in the perimeter."]
  ]},
  { t: "IDS and IPS", c: [
    ["IDS", "Intrusion detection system. Real-time analysis of traffic or logs that raises alerts. Needs updated signatures."],
    ["Signature-based detection", "Patterns that each represent a known type of malicious activity."],
    ["Anomaly-based detection", "Defines a baseline of normal traffic and flags anything outside it. Main drawback is many false positives."],
    ["False positive", "Legitimate traffic flagged as malicious."],
    ["IDS sensor placement", "Reads from a mirrored port or TAP, usually behind a firewall to catch what it missed. Passive, doesn't slow traffic, and has no IP so attackers can't see it."],
    ["Snort", "An IDS, shown with its configuration file in the course."],
    ["IPS", "Intrusion prevention system. Actively responds to matched threats."],
    ["IPS responses", "Send a TCP reset, shun the attacker's IP with a temporary firewall filter, throttle bandwidth, apply complex filters, modify packets, or run a script."],
    ["Shunning", "The IPS applies a temporary firewall filter to block the attacker's IP."],
    ["Inline IPS", "All traffic passes through it, so it must be fast and is a single point of failure without fault tolerance."],
    ["Host-based IDS/IPS", "Agents on end systems monitoring processes, data files and logs, which can be combined with network IDS/IPS."]
  ], q: [
    ["A sensor flags many normal backups as attacks after learning a baseline. Which detection type causes this?", "Anomaly-based", ["Signature-based", "Reputation-based", "Stateful"], "Anomaly detection is known for false positives."],
    ["Which device can block an attack by sending a TCP reset?", "IPS", ["IDS", "Passive sensor", "TAP"], "IPS responds actively. IDS only alerts."],
    ["Why can't an attacker detect a passive IDS sensor?", "It has no IP address on the monitored segment", ["It uses port 443", "It encrypts all traffic", "It is inline"], "Passive sensors only listen."]
  ]}
]},
{ id: "11B", t: "Internet of Things", obj: "4.1", topics: [
  { t: "Embedded systems and IoT", c: [
    ["Embedded system", "A complete computer designed for one dedicated function, from an IV drip meter to a water treatment plant's controls."],
    ["Static environment", "Doesn't allow or need frequent changes. Easier to defend, but often unknown to admins with little support for fixing issues."],
    ["Dynamic environment", "Like a PC, where users add programs, hardware and OS upgrades."],
    ["IoT", "Internet of things. A global network of embedded systems in devices, appliances, vehicles and more, with sensors, software and connectivity."],
    ["M2M", "Machine to machine communication between IoT objects and traditional systems."],
    ["Hub / control system", "Facilitates wireless networking for headless IoT devices, often a smart speaker or a phone app."],
    ["Headless", "Having no terminal interface."],
    ["Smart device", "An IoT endpoint like a bulb, fridge, thermostat or doorbell. Usually Linux or Android based and vulnerable to web and network attacks, and cameras or mics could be used for surveillance."],
    ["PACS", "Physical access control system. A network of monitored locks, intruder alarms and video cameras."],
    ["BAS / smart building", "Building automation system that can include PACS plus HVAC, fire control, power, lighting, elevators and escalators."],
    ["PLC", "Programmable logic controller. Implements building and industrial subsystems along with sensors."]
  ], q: [
    ["Why are embedded systems called static environments?", "They don't allow or require frequent changes", ["They never connect to a network", "They use static IP addresses only", "They have no firmware"], "Unlike a PC, they rarely change."]
  ]},
  { t: "Industrial systems", c: [
    ["IIoT", "Industrial internet of things, used in energy, mining, manufacturing and logistics. Safety is the overriding priority."],
    ["AIC triad", "Industrial processes prioritize availability and integrity over confidentiality, reversing the CIA triad."],
    ["ICS", "Industrial control system. Workflow and process automation for critical infrastructure like power, water, health and telecom."],
    ["DCS", "Distributed control system. An ICS that manages automation within a single site."],
    ["Actuators", "Operate valves, motors, circuit breakers and other mechanical parts, linked to PLCs."],
    ["Sensors (ICS)", "Monitor local state, such as temperature."],
    ["HMI", "Human-machine interface. A local control panel or software used to configure and view PLC output."],
    ["Control loop and server", "PLCs are connected in a control loop, which a control server can govern."],
    ["Data historian", "A database of all the information generated by the control loop."],
    ["SCADA", "Supervisory control and data acquisition. Replaces the control server in large multi-site ICSs, running on ordinary computers."],
    ["Field devices", "Plant equipment with embedded PLCs managed by SCADA, often linked over WAN links like cellular."]
  ], q: [
    ["A utility manages pumps at hundreds of remote sites over cellular links. Which system?", "SCADA", ["DCS", "PACS", "BAS"], "SCADA handles large multi-site ICSs over WANs."],
    ["Which database stores everything the control loop generates?", "Data historian", ["HMI", "Directory schema", "MIB"], "The historian logs control loop data."]
  ]},
  { t: "IoT networks and security", c: [
    ["IoT device ID", "Each device has a unique serial number or code and interoperates with Internet infrastructure directly or via an intermediary."],
    ["OT network", "Operational technology network. Cabled industrial network using serial protocols or industrial Ethernet."],
    ["Industrial Ethernet", "Optimized for real-time, deterministic transfers."],
    ["Baseband radio", "Cellular IoT, named after the baseband processor that acts as the cellular modem."],
    ["NB-IoT", "Narrowband IoT. Low-power LTE with 20 to 100 kbps, low latency and strong penetration into tunnels and deep buildings."],
    ["LTE-M", "LTE Machine Type Communication. Low-power with higher bandwidth, up to about 1 Mbps."],
    ["IoT security groups", "Consumer-grade devices, smart building technology and industrial systems."],
    ["Consumer IoT risks", "Poor documentation, weak vendor patching and weak defaults. In offices the main risk is shadow IT, and home networks put VPN users at risk."],
    ["Consumer IoT mitigation", "Regular audits, awareness training, secured admin interfaces, assigned roles, and including IoT in patch and vulnerability audits."],
    ["Smart building security", "Manage and monitor over isolated segments, with change control and tracking vendor advisories."],
    ["ICS/SCADA security", "Isolate OT from the corporate network where possible. If links must exist, closely monitor them and apply access controls."]
  ], q: [
    ["Sensors deep in a tunnel need low-power cellular with small data packets. Which technology fits best?", "NB-IoT", ["LTE-M", "5G mmWave", "Wi-Fi 6"], "NB-IoT penetrates well with low data rates."],
    ["What's the main risk of employees bringing smart devices into the office?", "Shadow IT", ["DHCP starvation", "Jitter", "Attenuation"], "Unapproved devices skip change and configuration management."]
  ]}
]},
{ id: "11C", t: "Physical Security", obj: "4.1", topics: [
  { t: "Locks", c: [
    ["Prevention controls", "Stop an intruder from gaining unauthorized access, such as walls, fences and locked entry points."],
    ["Badge reader", "Reads photo ID badges. A smart badge stores a key pair and certificate, and the user also enters a PIN."],
    ["Contact smart card", "Must be physically inserted into a reader. ISO 7816."],
    ["Contactless smart card", "Transfers data through a tiny embedded antenna. ISO 14443."],
    ["Biometric lock", "Activated by physical features like fingerprint, voice, retina or signature, compared to a stored template."],
    ["Rack locks", "Secure cabinets with key or electronic locks, plus lockable brackets and drawers, to mitigate insider attacks."],
    ["Colocation cages", "Cages around racks in shared datacenters so technicians only reach their own company's equipment."]
  ], q: [
    ["Which ISO standard covers contactless smart cards?", "ISO 14443", ["ISO 7816", "ISO 27001", "ISO 9001"], "7816 is contact, 14443 is contactless."]
  ]},
  { t: "Cameras and geofencing", c: [
    ["Detection controls", "An extra layer that detects attempts when prevention fails."],
    ["Surveillance", "Done by guards or video. Cameras are cheaper than a guard at each gateway."],
    ["Fixed camera", "A fixed, narrow focal length camera, fine for recording everyone entering a doorway or vestibule."],
    ["PTZ camera", "Pan-tilt-zoom. Needed to survey a large room and pick out faces."],
    ["CCTV", "Closed-circuit TV. Cameras connect to a multiplexer by coax to display, control and record."],
    ["IP camera", "Uses regular data cabling, and small ones use PoE so no separate power is needed."],
    ["Geolocation", "Using network attributes to identify or estimate a device's physical position."],
    ["GPS", "Determines latitude and longitude from satellite signals."],
    ["IPS (indoor positioning)", "Indoor Positioning System. Triangulates location from cell towers, Wi-Fi APs and Bluetooth or RFID beacons."],
    ["Geofencing", "A virtual boundary based on real geography, used to restrict cameras and mics or force reauthentication, enforced by MDM. A logical control."],
    ["MDM", "Mobile Device Management software that enforces geofencing policies, like Intune."]
  ], q: [
    ["Phones automatically have their cameras disabled when entering the office. What technology?", "Geofencing with MDM", ["Port security", "DHCP snooping", "Root guard"], "MDM enforces the virtual boundary."],
    ["Which camera do you need to pick out faces across a large room?", "PTZ camera", ["Fixed narrow focal camera", "Thermal sensor", "Badge reader"], "PTZ can pan, tilt and zoom."],
    ["Is geofencing a physical or logical control?", "Logical, because software manages it", ["Physical, because it uses location", "Neither", "Detection only"], "It uses physical location but is enforced by software."]
  ]}
]}
]};
