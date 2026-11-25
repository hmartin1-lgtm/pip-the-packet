// Module 5: Configuring Routing and Advanced Switching (CertMaster Perform, pages 164-209)
// cards: [term, definition/explanation]   q: [question, answer, [wrong answers], why]
CM[5] = { t: "Configuring Routing and Advanced Switching", lessons: [
{ id: "5A", t: "Routing Technologies", obj: "1.2, 2.1, 5.5", topics: [
  { t: "Routing tables and path selection", c: [
    ["Router", "A multihomed intermediate system with links and topology information that forwards packets between subnets or around an internetwork. Works at layer 3."],
    ["Routing table", "Where a router stores the location of other IP networks and hosts. Each entry is an available path to a destination network or host."],
    ["Protocol (routing entry)", "The source of a route: configured statically or learned from other routers via a dynamic routing protocol."],
    ["Destination (routing entry)", "The network ID or host a route leads to. If more than one entry matches, the most specific (longest) prefix is used."],
    ["Interface (routing entry)", "The local interface used to forward a packet along the chosen route."],
    ["Gateway / next hop", "The IP address of the next router along the path to the destination."],
    ["Host route", "A route to one specific IP address: /32 in IPv4 or /128 in IPv6. Anycast addresses are also entered as host routes."]
  ], q: [
    ["Which four parameters define a routing table entry?", "Protocol, destination, interface, gateway/next hop", ["Source MAC, destination MAC, VLAN, port", "TTL, hop count, MTU, checksum", "SSID, channel, band, power"], "Every routing entry lists where it came from (protocol), where it goes (destination), which interface to use, and the next hop."]
  ]},
  { t: "Static and default routes", c: [
    ["Directly connected route", "A route to a subnet the router has a local interface on. Added to the routing table automatically for each active interface."],
    ["Remote route", "A route to a subnet or IP network that is not directly attached to the router."],
    ["Static route", "A route manually added by an administrator. It only changes if edited, so it is a problem when the topology changes often."],
    ["Non-persistent static route", "A static route removed from the routing table when the router reboots. Often added as a troubleshooting action."],
    ["Default route", "A special static route used when no other entry matches. Written 0.0.0.0/0 (IPv4) or ::/0 (IPv6)."],
    ["Gateway of last resort", "Another name for the default route."]
  ], q: [
    ["What destination represents the IPv4 default route?", "0.0.0.0/0", ["255.255.255.255/32", "127.0.0.1/8", "169.254.0.0/16"], "0.0.0.0/0 matches everything, so it catches traffic no other route matches. IPv6 uses ::/0."],
    ["Router C knows only its two connected networks plus 0.0.0.0/0. A packet arrives for 10.0.1.5, which it has no specific route for. What happens?", "It forwards the packet using the default route", ["It drops the packet silently", "It broadcasts the packet on every interface", "It sends an ARP request to the Internet"], "With a default route, unknown destinations are sent to the gateway of last resort instead of being dropped."]
  ]},
  { t: "Packet forwarding, hops, TTL and fragmentation", c: [
    ["Packet forwarding", "The router reads the destination IP, finds the matching prefix in its routing table, then re-encapsulates the packet in a new frame out the chosen interface."],
    ["Next-hop frame addressing", "When forwarding via a gateway over Ethernet, the router puts the next-hop router's MAC as the destination and its outgoing interface MAC as the source."],
    ["No matching route", "If no entry matches, the packet goes out the default route, or is dropped and the source is told it was undeliverable."],
    ["Hop", "Each router along a path counts as one hop. Switches do not count as hops."],
    ["Time to Live (TTL)", "IP header field lowered by at least 1 at each router. Works as a maximum hop count; at 0 the packet is discarded, so misaddressed packets don't circulate forever."],
    ["Hop Limit", "The IPv6 name for TTL, making clear it is a counter, not a timer."],
    ["Best-effort delivery", "IP is unreliable and connectionless: a packet might be lost, out of order, duplicated, or delayed."],
    ["Fragmentation", "Splitting an IP datagram into smaller pieces to fit the MTU of the Data Link frame. IPv4 uses the ID, Flags, and Fragment Offset fields to track it."],
    ["Ethernet MTU", "Usually 1,500 bytes. A larger IP datagram must be fragmented across more than one frame."],
    ["Path MTU discovery", "Used in IPv6 because routers may not fragment. The host works out the smallest MTU on the path and sizes its datagrams to fit."]
  ], q: [
    ["What happens to a packet when its TTL reaches 0?", "It is discarded", ["It is sent to the default route", "It is fragmented", "Its TTL resets to 255"], "TTL stops packets circulating forever. The router drops it and usually sends ICMP Time Exceeded."],
    ["Which IP version does NOT allow routers to fragment packets?", "IPv6", ["IPv4", "Both", "Neither"], "IPv6 hosts use path MTU discovery instead."]
  ]},
  { t: "Router configuration", c: [
    ["Router placement rule", "Hosts in the same subnet must not be separated by a router; hosts in different subnets must be separated by a router."],
    ["Edge router", "Router at the network perimeter that provides Internet access, often combined with a firewall."],
    ["Internal router", "Router that controls traffic between local subnets."],
    ["Console port", "A serial connection used to configure a router locally, since routers have no screen or keyboard."],
    ["Loopback interface (router)", "A virtual interface given an IP address for remote management, so management doesn't rely on any one physical link being up."],
    ["Principal router configuration tasks", "Apply an IP configuration to each interface, then configure routing protocols and/or static routes."]
  ], q: [
    ["Why give a router a loopback interface for management?", "It doesn't depend on any one physical link being up", ["It encrypts SSH sessions", "It speeds up routing lookups", "It is required for NAT"], "Any physical interface can fail; the loopback stays reachable as long as some path to the router exists."]
  ]},
  { t: "Routing table tools", c: [
    ["show route / show ip route", "Router command that outputs the active routing table: destination, gateway, AD/metric, interface, and route source code."],
    ["Route source codes", "C = connected, S = static, R = RIP, B = BGP, D = EIGRP, O = OSPF."],
    ["show arp / show ip arp", "Router command that shows the ARP cache. Useful for finding duplicate IPs and IP or routing misconfigurations."],
    ["Incomplete ARP entry", "The router sent an ARP request but got no reply: it expects a host with that IP on the network, but the host isn't there."],
    ["route print", "Windows command that shows the host's routing table."],
    ["ip route show / ip route add", "Linux commands that replace the deprecated route command for viewing and changing the routing table."],
    ["traceroute", "Linux/Cisco IOS tool that tests the whole path to a node. Sends UDP probes (port 33434 and up) with TTL 1, 2, 3..., collecting ICMP Time Exceeded from each hop."],
    ["traceroute -I", "Makes traceroute use ICMP Echo Request probes instead of UDP. traceroute -6 or traceroute6 is for IPv6."],
    ["tracert", "Windows path-tracing tool. Uses ICMP Echo Request probes by default, raising the TTL by 1 each time."],
    ["Asterisk in trace output", "No reply within the timeout. The hop may be down, or the router may be set to silently drop expired packets."],
    ["tracert switches", "-d suppresses name resolution, -h sets max hops (default 30), -w sets timeout in ms (default 4,000), -6 forces IPv6."],
    ["ICMP Port Unreachable (traceroute)", "The reply from the final destination that tells traceroute the end node has been reached."]
  ], q: [
    ["Which protocol does Windows tracert use for its probes by default?", "ICMP Echo Request", ["UDP port 33434", "TCP port 80", "ARP"], "Linux traceroute uses UDP by default; Windows tracert uses ICMP Echo."],
    ["Which command shows the routing table on a Windows PC?", "route print", ["show ip route", "ip route show", "netstat -a"], "show ip route is for routers; ip route show is Linux."],
    ["In show ip route output, what does the letter O mean?", "OSPF", ["Other", "Outbound", "Offline"], "C connected, S static, R RIP, B BGP, D EIGRP, O OSPF."]
  ]}
]},
{ id: "5B", t: "Dynamic Routing Technologies", obj: "2.1", topics: [
  { t: "Dynamic routing protocols", c: [
    ["Dynamic routing protocol", "Uses an algorithm and metrics to build and maintain a routing information base, and shares it with neighbor routers."],
    ["Learned route", "A route communicated to a router by another router."],
    ["Routing information base", "Per-protocol database of routes. Separate from the IP routing table and may hold several routes to the same prefix."],
    ["Metric", "A cost value a protocol uses to pick between paths to the same prefix. Lowest cost wins."],
    ["Distance vector", "Algorithm type that relies on neighbors to report paths to remote networks. Classic metric is hop count."],
    ["Link state", "Algorithm type where each router stores the complete topology and calculates least-cost paths itself."],
    ["Convergence", "The process of routers agreeing on the network topology after changes."],
    ["Steady state", "When all routers share the same topology. Time to reach it measures convergence performance."],
    ["Sinkhole", "A packet discarded without any notification back to the source."],
    ["Routing loop (convergence)", "A packet forwarded around the network until its TTL expires."],
    ["Flapping interface", "An interface that frequently goes online and offline."],
    ["Route flapping", "A router changing the properties of an advertised route quickly and often. Causes serious convergence problems."],
    ["Autonomous system (AS)", "A network under the administrative control of a single owner."],
    ["Interior Gateway Protocol (IGP)", "Routing protocol that identifies routes within an AS. Examples: RIP, EIGRP, OSPF."],
    ["Exterior Gateway Protocol (EGP)", "Routing protocol that advertises routes between autonomous systems and carries the AS ID. Example: BGP."]
  ], q: [
    ["Two routers keep using each other as the path to a network until the packet's TTL expires. What is this?", "A routing loop", ["A sinkhole", "Route flapping", "Convergence"], "A sinkhole drops packets silently; a loop circles them until TTL runs out."]
  ]},
  { t: "RIP", c: [
    ["Routing Information Protocol (RIP)", "Distance vector protocol that uses one metric: the lowest hop count. No longer widely deployed."],
    ["RIP updates", "Sends its entire routing database to neighbors about every 30 seconds, plus triggered updates when changes occur."],
    ["Routing by rumor", "The distance vector process where a router learns about distant networks only from what its neighbors tell it."],
    ["RIP maximum hop count", "15. A network 16 or more hops away is unreachable, which limits the size of a RIP network."]
  ], q: [
    ["What hop count makes a network unreachable in RIP?", "16", ["15", "255", "30"], "15 is the maximum allowed; 16 means unreachable."]
  ]},
  { t: "EIGRP", c: [
    ["Enhanced Interior Gateway Routing Protocol (EIGRP)", "Cisco-developed distance vector protocol (successor to IGRP) with IPv4 and IPv6 versions and classless addressing support."],
    ["EIGRP metric", "Built from administrator-weighted elements. Defaults are bandwidth (lowest link in the path) and delay (cumulative time across the links)."],
    ["EIGRP updates", "Full update when it first meets a neighbor, then only when the topology changes. Gives it the best convergence in many scenarios."],
    ["EIGRP topology table", "Kept alongside the routing information base to prevent loops and allow up to 255 hops."],
    ["EIGRP protocol number", "88. EIGRP is carried directly in IP (not TCP or UDP), uses hello messages, and sends updates by multicast."]
  ], q: [
    ["What are EIGRP's two default metric elements?", "Bandwidth and delay", ["Hop count and TTL", "Cost and area", "Weight and local preference"], "EIGRP combines the lowest bandwidth in the path with the cumulative delay."]
  ]},
  { t: "OSPF", c: [
    ["Open Shortest Path First (OSPF)", "Link state, hierarchical routing protocol suited to large organizations with multiple redundant paths."],
    ["OSPF area", "A group of networks, hosts and routers in an AS that share the same topology database."],
    ["Area border router", "An OSPF router that connects to multiple areas."],
    ["Area 0 (backbone)", "The OSPF backbone created by the collection of border routers. Only visible to border routers."],
    ["OSPF hello", "Messages used as keep-alives and to find neighbors to exchange routing information with."],
    ["Link State Advertisement (LSA)", "Updates OSPF neighbors share to build the link state database."],
    ["Link state database (LSDB)", "OSPF's consistent picture of the network topology of the area."],
    ["Shortest path first (SPF)", "The algorithm OSPF runs on the LSDB to add least-cost, loop-free routes to the routing table."],
    ["OSPF trade-off", "Fast convergence and good support for large networks, but needs more CPU and memory."],
    ["OSPF protocol number", "89. Uses its own datagram format sent as multicasts, and supports plaintext or cryptographic authentication."]
  ], q: [
    ["What is the OSPF backbone area always numbered?", "Area 0", ["Area 1", "Area 255", "Area 89"], "Area 0 is the backbone that connects all other areas."],
    ["What is the key difference between link state and distance vector?", "Link state routers use a topology table of the whole network", ["Link state only counts hops", "Distance vector stores the full topology", "Link state never sends updates"], "Distance vector trusts neighbors' reports; link state builds the full map."]
  ]},
  { t: "BGP", c: [
    ["Border Gateway Protocol (BGP)", "Routing protocol used between autonomous systems, mainly between ISPs. It is the routing protocol of the Internet."],
    ["AS path", "The reachability information edge routers exchange so they can reach other autonomous systems, without sharing every internal network."],
    ["BGP convergence", "BGP prioritizes stability and can be slow to converge."],
    ["Autonomous system number (ASN)", "Allocated to ISPs by IANA through the regional registries."],
    ["Network Layer Reachability Information (NLRI)", "The classless network prefixes BGP works with."],
    ["BGP path metrics", "Multiple metrics including hop count, weight, local preference, origin, and community."],
    ["BGP port", "TCP 179."]
  ], q: [
    ["Which routing protocol runs over TCP port 179?", "BGP", ["OSPF", "EIGRP", "RIP"], "BGP uses TCP 179. OSPF is IP protocol 89 and EIGRP is 88."]
  ]},
  { t: "Route selection", c: [
    ["Longest prefix match", "First route selection rule: a longer, more specific prefix is preferred over a shorter one."],
    ["Administrative distance (AD)", "Value expressing how trustworthy a route's source is. Used to compare routes with equal prefix length from different protocols. Lower wins."],
    ["AD values", "Directly connected 0, static 1, BGP 20, EIGRP 90, OSPF 110, RIP 120, unknown 255."],
    ["AD 255", "Unknown route source. These routes are never used."],
    ["Floating static route", "A static route given a high AD so it only works as a backup if the learned route fails."]
  ], q: [
    ["Routes 198.51.100.0/24 via g0 and 198.51.100.0/28 via g1 both exist. A packet for 198.51.100.1 arrives. Which interface is used?", "g1", ["g0", "Both, load balanced", "Neither, it is dropped"], "/28 is the longer prefix, and longest prefix match wins first."],
    ["Same prefix learned from EIGRP and OSPF. Which is used?", "EIGRP (AD 90)", ["OSPF (AD 110)", "Whichever has fewer hops", "Both equally"], "Lower administrative distance wins: EIGRP 90 beats OSPF 110."],
    ["What is the AD of a static route?", "1", ["0", "20", "90"], "Directly connected is 0, static 1."]
  ]}
]},
{ id: "5C", t: "Network Address Translation", obj: "2.1", topics: [
  { t: "Edge routers", c: [
    ["Edge router", "Router at the network perimeter with external (Internet-facing) and internal interfaces. Can reframe LAN data into the WAN frame format."],
    ["Customer edge (CE)", "The customer's edge router."],
    ["Provider edge (PE)", "The service provider's edge router."],
    ["Integrated services router", "A 'one box' device combining DSL Internet access, Ethernet switch, Wi-Fi, and VoIP for branch offices."],
    ["Enterprise router features", "Specialized processors and buffer memory, plug-in WAN interface cards, and support for site-to-site VPNs."]
  ]},
  { t: "NAT types", c: [
    ["Network Address Translation (NAT)", "Translates between a private (local) addressing scheme on the LAN and a public (global) one. Runs on a border device like a router, proxy, or firewall."],
    ["NAT and security", "NAT is not a security mechanism. Security comes from the router/firewall's ACL."],
    ["Static NAT", "A 1:1 mapping between a private (inside local) address and a public (inside global) address. Lets inbound connections reach a host such as a web server."],
    ["Inside local / inside global", "Inside local is the private address of the internal host; inside global is the public address it is translated to."],
    ["Outside global / outside local", "The addressing terms used when the destination network is also using NAT."],
    ["Port forwarding", "When the NAT device forwards only selected ports to an internal host."],
    ["Dynamic NAT", "The NAT device uses a pool of public addresses, creating a public-private binding per session and releasing it when the session ends."]
  ], q: [
    ["A web server behind a firewall needs inbound connections from the Internet. Which NAT type fits?", "Static NAT", ["Dynamic NAT", "PAT only", "No NAT needed"], "Static NAT gives the server a fixed 1:1 public mapping."]
  ]},
  { t: "Port Address Translation", c: [
    ["Port Address Translation (PAT)", "Maps many private IP addresses onto a single public address by giving each connection its own ephemeral port."],
    ["Other names for PAT", "Network Address Port Translation (NAPT), NAT overloading, one-to-many NAT, many-to-one NAT, NAT masquerade."],
    ["PAT state table", "Holds private IP:port to public port mappings so return traffic can be reverse-mapped to the right internal host."]
  ], q: [
    ["A small office has one public IP and 30 PCs that all need Internet access. What provides this?", "PAT", ["Static NAT", "Dynamic NAT with one address", "Port mirroring"], "PAT (NAT overloading) shares one public IP by tracking ports."],
    ["Which is another name for PAT?", "NAT overloading", ["Static NAT", "Port mirroring", "Split horizon"], "Also NAPT, many-to-one NAT, and NAT masquerade."]
  ]}
]},
{ id: "5D", t: "Firewalls", obj: "1.2", topics: [
  { t: "Firewall uses and types", c: [
    ["Firewall", "Device or software that filters traffic by rules, allowing, denying, and/or logging connection requests. Traffic that doesn't match a rule is blocked."],
    ["Network vs host firewall", "A network firewall sits inline and inspects all traffic passing through; a host firewall is installed on one host and inspects only its traffic."],
    ["Packet filtering firewall", "Earliest firewall type. Uses an ACL of rules on IP header info and works at layer 3."],
    ["IP filtering", "Accepting or denying traffic by source and/or destination IP address."],
    ["Port filtering / security", "Accepting or denying a packet by source and destination port number. A packet filter can read ports but no other layer 4 info."],
    ["Protocol ID filtering", "Accepting or denying traffic by protocol type such as TCP, UDP, ICMP, or routing protocols."],
    ["Deny vs accept", "Deny blocks or drops the packet and can log it; accept lets the packet pass through."],
    ["Ingress / egress filtering", "Filtering inbound / outbound traffic, using separate ACLs. Egress filtering can block unauthorized apps and malware such as backdoors."],
    ["Stateless firewall", "Keeps no information about connections; each packet is analyzed alone. Least processing, but vulnerable to attacks spread over a sequence of packets."],
    ["Stateful inspection firewall", "Circuit-level firewall that tracks sessions in a state table and works at layer 5. New packets not in an existing connection are checked against the filter rules."],
    ["State table", "The dynamically updated table where a stateful firewall stores information about each session."]
  ], q: [
    ["Why is a packet filtering firewall described as stateless?", "It analyzes each packet independently with no record of earlier packets", ["It has no ACL", "It only works on wireless", "It blocks all traffic by default"], "Stateful firewalls keep a state table; packet filters don't."],
    ["At what OSI layer does a stateful inspection firewall operate?", "Layer 5 (Session)", ["Layer 3 (Network)", "Layer 2 (Data Link)", "Layer 7 (Application)"], "Packet filters are layer 3; circuit-level stateful firewalls are layer 5."]
  ]},
  { t: "Firewall selection and placement", c: [
    ["Firewall as bottleneck", "A firewall that can't handle the traffic volume slows the network. Model choice depends mostly on the traffic it must process."],
    ["Appliance firewall", "Stand-alone hardware that only performs firewall functions in firmware. A network-based firewall for a whole segment."],
    ["Transparent firewall", "An appliance firewall deployed as a layer 2 'virtual wire' instead of with routed interfaces."],
    ["Router firewall", "Firewall built into router firmware. Common on SOHO routers, which usually support one subnet; enterprise versions support far more sessions."]
  ]}
]},
{ id: "5E", t: "Enterprise Network Topologies", obj: "1.6", topics: [
  { t: "Hybrid topology", c: [
    ["Point to point", "A one-to-one link between two hosts only."],
    ["Star", "One-to-many links where each node relies on a central forwarding device."],
    ["Mesh", "Many-to-many links where each node has multiple interfaces and cable paths to others."],
    ["Hybrid topology", "Any mix of point-to-point, star, and mesh physical and/or logical topologies. Used for redundancy and to connect sites and campuses."],
    ["Hierarchical star (tree)", "A corporate hierarchy where each node is a star. Links between nodes are called backbones or trunks."],
    ["Hierarchical star-mesh", "Top-of-hierarchy nodes in a partial or full mesh for redundancy, with stars lower down connecting end systems."],
    ["Star of stars (snowflake)", "A WAN in hub and spoke between a central office and branches, each branch running its own star."]
  ]},
  { t: "Three-tiered hierarchy", c: [
    ["Three-tiered hierarchy", "Cisco's design model of access, distribution, and core layers."],
    ["Access / edge layer", "Where end user devices connect, through wall ports and access points to workgroup (LAN/data) switches in a star. No direct links between access switches."],
    ["Distribution / aggregation layer", "Fault-tolerant links between access blocks and the core. Each access switch has full or partial mesh links up to it. Used for routing boundaries, filtering, and QoS."],
    ["Aggregation switch ports", "Typically 10 Gbps basic interfaces and 40 or 100 Gbps uplinks, compared with 1 Gbps access and 10 Gbps uplinks on a workgroup switch."],
    ["Route once, switch many", "Layer 3 switch principle: after a route is found it is cached with the destination MAC, and later traffic is switched without a routing lookup."],
    ["ASIC", "Application-specific integrated circuit. What layer 3 switches use instead of a router's generic processor, making them faster but less flexible."],
    ["Layer 3 switch limits", "Usually can't do WAN routing, works only with interior routing protocols, and often supports Ethernet only."],
    ["Core layer", "Highly available network backbone giving redundant paths. No clients or servers attach here. Core routers/switches form a full mesh with distribution blocks."],
    ["Collapsed core (two-tier)", "Medium-sized network design with combined core and distribution layers in a full mesh. Less scalable with many core switches."]
  ], q: [
    ["Which layer of the three-tier model do end user PCs and access points connect to?", "Access / edge", ["Distribution", "Core", "Aggregation"], "Access is for end devices; core should never have clients attached."],
    ["Which layer usually applies routing boundaries, filtering and QoS?", "Distribution / aggregation", ["Access", "Core", "Physical"], "The core stays simple: fast redundant forwarding only."]
  ]}
]},
{ id: "5F", t: "Virtual LANs", obj: "2.1, 2.2, 5.5", topics: [
  { t: "VLANs and subnets", c: [
    ["Broadcast domain", "By default every port on a switch is in the same broadcast domain, identified at layer 3 as one IP network or subnet."],
    ["Virtual LAN (VLAN)", "Layer 2 feature that makes groups of ports on the same switches act as separate LAN segments. Each VLAN is its own broadcast domain."],
    ["Subnetting and VLANs", "Each VLAN is usually given its own subnet so the VLAN design shows in the layer 3 topology."],
    ["VLAN benefits", "Less broadcast traffic, separate security zones easily filtered at the router, and grouping hosts with similar performance needs (QoS)."],
    ["Default VLAN", "VLAN ID 1. All ports are in it unless configured otherwise, and it can't be changed. Don't use it for user data."],
    ["VLAN ID range", "Ports can be assigned VLAN 2 to 4094. Normal range is 2-1001, 1002-1005 are reserved, and extended IDs are 1006-4094."],
    ["Inter-VLAN communication", "Hosts in different VLANs can't talk directly, even on the same switch. Traffic must go through a router or layer 3 switch."],
    ["VLAN database", "The list of VLANs configured on a switch."],
    ["vlan 16 / name VLAN16", "Cisco commands (global config) that create VLAN 16 and name it."],
    ["switchport access vlan 16", "Cisco interface command that puts an access port into VLAN 16."],
    ["show vlan", "Reports VLAN IDs on the switch and the ports assigned to each. no vlan deletes a VLAN."]
  ], q: [
    ["Host A is on port 2 (VLAN 10) and Host B is on port 12 (VLAN 20) of the same switch. Can they talk directly?", "No, traffic must be routed", ["Yes, same switch", "Only with a crossover cable", "Only over Wi-Fi"], "Each VLAN is a separate broadcast domain."]
  ]},
  { t: "Trunking and 802.1Q", c: [
    ["Trunk", "A link between switches (or a switch and router) that carries traffic for multiple VLANs."],
    ["IEEE 802.1Q", "Standard that tags frames with a VLAN ID inserted between the Source Address and EtherType fields. The tag holds the VID (1-4094) and a priority value for QoS."],
    ["VLAN ID (VID)", "The VLAN number carried in the 802.1Q tag so the receiving switch can forward the frame correctly."],
    ["Untagged / access port", "A port in a single VLAN. Frames stay untagged locally and the switch adds a tag only when sending over a trunk."],
    ["Tagged port", "A port operating as a trunk, carrying multiple VLANs using 802.1Q frames. Also used for hosts like virtualization servers that need several VLANs."]
  ], q: [
    ["Which standard adds VLAN tags to Ethernet frames on a trunk?", "IEEE 802.1Q", ["IEEE 802.1X", "IEEE 802.3af", "IEEE 802.11ac"], "802.1Q = VLAN tagging. 802.1X = port authentication."]
  ]},
  { t: "Voice VLANs", c: [
    ["Voice over IP (VoIP)", "Sends voice traffic as data packets instead of over circuit-based lines. Needs priority because of bandwidth and latency requirements."],
    ["Voice VLAN", "A dedicated VLAN for VoIP traffic so it can be prioritized over data."],
    ["VoIP handset embedded switch", "Handset with two ports: uplink to the wall port and one for the PC. PC data goes untagged; voice goes 802.1Q tagged."],
    ["Voice / auxiliary VLAN", "Switch feature that separates PC and phone traffic on one access port without configuring a trunk."],
    ["switchport voice vlan 101", "Cisco command that assigns the phone's tagged traffic to VLAN 101 while switchport access vlan 100 handles the PC."],
    ["CDP and voice VLANs", "Cisco Discovery Protocol can tell the handset its voice VLAN ID so it doesn't have to be set manually."]
  ], q: [
    ["A PC plugs into a VoIP phone, which plugs into the single wall port. How does the switch keep voice and data apart without a trunk?", "A voice (auxiliary) VLAN", ["A native VLAN", "Port mirroring", "A second default VLAN"], "Data goes untagged into the access VLAN and voice goes tagged into the voice VLAN."]
  ]},
  { t: "Default VLAN and native VLAN", c: [
    ["Default VLAN best practice", "Keep VLAN 1 unused or only for inter-switch protocol traffic like spanning tree, and don't leave unused ports in VLAN 1."],
    ["Native VLAN", "The VLAN that untagged frames received on a trunk are placed into. Starts as VLAN 1 but should be changed to an ID not used for any other data."],
    ["Native VLAN matching", "The same native VID should be configured on the trunk port at both ends."]
  ], q: [
    ["An untagged frame arrives on a trunk port. Which VLAN does it go into?", "The native VLAN", ["The default VLAN, always", "The voice VLAN", "It is dropped"], "Untagged trunk traffic goes into the native VLAN, which starts as VLAN 1 but should be changed."]
  ]},
  { t: "VLAN routing", c: [
    ["Router on a stick (one-armed router)", "A router with one interface connected to a switch trunk port that routes traffic between VLANs."],
    ["Subinterface", "A virtual interface on a physical router port, given a VLAN ID and IP. Acts as that VLAN's default gateway. Example: interface G0.16 with encapsulation dot1Q 16."],
    ["Layer 3 switch", "A switch optimized for routing between VLANs, using static and dynamic routing. Used in core and distribution layers."],
    ["Switch Virtual Interface (SVI)", "A virtual interface bound to a VLAN on a layer 3 switch that acts as its default gateway. Example: interface VLAN16."],
    ["SVI vs subinterface", "An SVI is bound to a VLAN and needs no physical port; a subinterface is bound to a physical interface and then given a VLAN ID."],
    ["no switchport", "Command that makes a layer 3 switch port routed instead of switched."],
    ["Default gateway convention", "Use the first or last usable host address for gateways, but apply the same choice across the network."]
  ], q: [
    ["Which is bound to a VLAN rather than to a physical interface?", "Switch Virtual Interface (SVI)", ["Subinterface", "Trunk port", "Access port"], "A subinterface lives on a physical port; an SVI is a virtual router for the VLAN."],
    ["What does interface G0.16 with encapsulation dot1Q 16 configure?", "A router subinterface for VLAN 16", ["An SVI for VLAN 16", "A trunk on switch port 16", "Port security on port 16"], "The .16 after G0 marks a subinterface; dot1Q 16 tags it for VLAN 16."]
  ]}
]},
{ id: "5G", t: "Routing and VLAN Troubleshooting", obj: "5.3", topics: [
  { t: "Routing table issues", c: [
    ["Routing issue symptom", "You can ping the default gateway but not some or all remote hosts."],
    ["First routing checks", "Router powered on, cabling correct, each interface up with the correct IP. Then investigate the routing topology."],
    ["show ip route w.x.y.z", "Checks whether a route to a specific network is present."],
    ["Missing route causes", "A static entry not entered or entered wrong, or the router can't talk to neighbors so it gets no routing updates (perhaps authentication or a wrong parameter)."],
    ["Route selection order", "1. Most specific (longest) prefix. 2. Lowest administrative distance. 3. Lowest metric."],
    ["Overlapping routes", "Paths with overlapping ranges, like /24 and /28 for the same network, likely show an error such as a static route conflicting with a learned route."]
  ], q: [
    ["You can ping your default gateway but not a server on a remote network. What should you suspect first?", "A routing issue", ["A bad NIC on your PC", "A DNS issue", "A wrong subnet mask on the server's switch"], "Reaching the gateway proves the local link is fine; the problem is further along the path."],
    ["Two routes have the same prefix length and the same AD. What decides between them?", "Lowest metric", ["Lowest TTL", "Highest AD", "Newest route"], "Prefix first, then AD, then metric."]
  ]},
  { t: "Default route and routing loop issues", c: [
    ["Missing 0.0.0.0/0 on a host", "Check that the host's default gateway is configured, then ping it."],
    ["Many hosts can't reach remote networks", "Likely the default gateway router's configuration is faulty or the router or an interface is down."],
    ["Routing loop", "Two routers use each other as the path to a network, so packets circle until TTL expires. Can be caused by misconfigured or propagated default routes."],
    ["Routing loop symptom", "Routers generating ICMP Time Exceeded messages. In traceroute, the same IP addresses appear multiple times."],
    ["Poison route", "A route advertised with hop count 16 (RIP), giving other routers an explicit failure notice."],
    ["Holddown timer", "After a network is declared unreachable, neighbors ignore other updates about that route for a time so all nodes converge."],
    ["Split horizon", "Prevents a routing update from being sent back to the router it came from."],
    ["Loops in link state", "A loop in a link state domain usually means updates aren't being propagated correctly."]
  ], q: [
    ["traceroute output shows the same two router IPs repeating over and over. What is the likely problem?", "A routing loop", ["A duplicate MAC address", "DNS failure", "A bad patch cable"], "Repeating hops in traceroute is the classic sign of a routing loop."],
    ["Which loop-prevention method stops a router from sending an update back to the router it learned it from?", "Split horizon", ["Holddown timer", "Poison route", "Longest prefix match"], "Split horizon blocks updates going back to their source."]
  ]},
  { t: "VLAN assignment issues", c: [
    ["VLAN host configuration", "A device in a VLAN needs an IP address, subnet mask, default gateway, and DNS servers that fit the VLAN's subnet."],
    ["VLAN gateway types", "A subinterface (like G0.16) if a router has one trunk to the switch, or an SVI (like interface VLAN16) on a layer 3 switch."],
    ["Wrong VLAN but correct port config", "Suspect a cabling problem: check the patch panel cable goes to the right switch port and that patch panel labels match the wall jack."],
    ["VLAN ping test order", "1. Ping loopback, then your own IP. 2. Ping the default gateway (and optionally a local host). 3. Ping a remote host."],
    ["Some remote hosts reachable, others not", "Use traceroute to find where the path fails."],
    ["DHCP relay for VLANs", "When DHCP servers are in a separate server VLAN, client VLANs reach them through the default gateway and need a DHCP relay configured."]
  ], q: [
    ["The switch port is set to the right VLAN, but the PC still lands in the wrong VLAN. What should you check?", "The patch cable and patch panel labeling", ["The DNS server", "The PC's MAC address", "The router's AD values"], "If config is right, the PC is probably plugged into a different switch port than you think."],
    ["Client VLANs get no DHCP address, and the DHCP server is in a separate server VLAN. What is likely missing?", "A DHCP relay (IP helper)", ["A voice VLAN", "A native VLAN", "Split horizon"], "DHCP Discover is a broadcast, so it needs a relay to cross into another VLAN."]
  ]}
]}
]};
