// Module 6: Implementing Network Services (CertMaster Perform)
// cards: [term, definition/explanation]   q: [question, answer, [wrong answers], why]
CM[6] = { t: "Implementing Network Services", lessons: [
{ id: "6A", t: "Transport and Application Layer Protocols", obj: "1.4, 5.5", topics: [
  { t: "Transport layer ports and sockets", c: [
    ["Transport layer (layer 4)", "Handles delivery of multiplexed application data. Its headers tell the host what to do with the data and, optionally, how to verify it is complete. They do not describe how to forward a packet."],
    ["Port", "A unique identification number assigned to each application protocol so incoming packets reach the right service. A host can operate many ports at once."],
    ["Well-known ports", "Ports 0 through 1,023, preassigned by IANA to well-known server applications."],
    ["Registered ports", "Ports 1,024 through 49,151, registered for other server applications."],
    ["Dynamic / private ports", "The remaining ports, 49,152 up to 65,535, set aside for private or dynamic use."],
    ["IANA", "Internet Assigned Numbers Authority. Preassigns the well-known port numbers and documents service names and port numbers."],
    ["Ephemeral port", "The port number a client application assigns to track its own requests. Also called a client port or source port. Modern Linux kernels often use 32,768 to 60,999."],
    ["Socket", "A port number combined with an IP address. Each socket is bound to one software process, and only one process can operate a socket at a time."],
    ["Connection (transport layer)", "Formed when a client socket requests a service from a server socket. Uniquely identified by server IP plus port and client IP plus port, so one server socket can support many client connections."]
  ], q: [
    ["Which port range does IANA preassign to well-known server applications?", "0 to 1,023", ["1,024 to 49,151", "49,152 to 65,535", "32,768 to 60,999"], "Well-known is 0 to 1,023. Registered is 1,024 to 49,151. Dynamic or private is the rest up to 65,535."],
    ["A web server on 10.0.0.5:443 has 300 browsers connected at once. What makes each connection unique?", "The combination of server IP and port plus client IP and port", ["The server's MAC address", "A different server port for every client", "The TTL value in each packet"], "Every client socket (IP plus ephemeral port) is different, so one server socket can carry many connections."]
  ]},
  { t: "Transmission Control Protocol (TCP)", c: [
    ["TCP", "Transmission Control Protocol. A connection-oriented, guaranteed delivery protocol at layer 4 that uses acknowledgments and retransmits missing packets. Unicast only."],
    ["Segment", "A piece of the application byte stream that TCP cuts up and gives a header. Segments become the payload of IP datagrams."],
    ["Source port (TCP header)", "The TCP port of the sending host."],
    ["Destination port (TCP header)", "The TCP port of the destination host."],
    ["Sequence number", "The ID number of the current segment (the sequence number of its last byte). Lets the receiver rebuild the message and deal with out-of-order packets."],
    ["Acknowledgment (ACK) number", "The sequence number of the next segment expected from the other host (last segment received plus 1). A missing acknowledgment causes retransmission."],
    ["NAK / NACK", "Negative Acknowledgment. Sent when a segment arrives damaged, forcing retransmission."],
    ["Data length (TCP header)", "The length of the TCP segment."],
    ["Flags (TCP header)", "Show the type of content in the segment, such as ACK, SYN and FIN."],
    ["Window", "The amount of data a host will receive before sending another acknowledgment. This is TCP's flow control: an overwhelmed side can tell the other to slow down."],
    ["Checksum (TCP header)", "Checks the validity of the segment. Calculated over the TCP header, the payload and part of the IP header (source and destination addresses), so it differs for IPv4 and IPv6."],
    ["Urgent Pointer", "If urgent data is being sent, marks where that data ends in the segment."],
    ["Options and maximum segment size (MSS)", "The Options field sets further connection parameters. The most important is MSS, which tells the other host how large segments should be to minimize fragmentation."]
  ], q: [
    ["Which TCP header field provides flow control by telling the sender how much data can arrive before another acknowledgment?", "Window", ["Urgent Pointer", "Sequence number", "Checksum"], "Window is the flow control field. A busy host shrinks it to slow the sender."],
    ["Which TCP option lets a host say how large the segments it receives should be?", "Maximum segment size", ["Window scale", "Time to live", "Urgent Pointer"], "MSS sizes segments to fit the data link frames so they don't need fragmenting."]
  ]},
  { t: "TCP handshake and teardown", c: [
    ["Three-way handshake", "How TCP opens a connection: client sends SYN, server replies SYN/ACK, client replies ACK."],
    ["SYN", "The first handshake segment. The client sends it with a random sequence number and enters the SYN-SENT state."],
    ["SYN/ACK", "The server's reply in the handshake, carrying its own random sequence number. The server moves from LISTEN to SYN-RECEIVED."],
    ["ACK (handshake)", "The client's final handshake segment. The client then treats the connection as ESTABLISHED, and the server becomes ESTABLISHED when it receives it."],
    ["LISTEN state", "The state of a server waiting for connection requests on a port."],
    ["Connection teardown", "Closing a TCP connection: the client sends FIN (FIN-WAIT1), the server ACKs (CLOSE-WAIT), the client waits (FIN-WAIT2), the server sends FIN (LAST-ACK), the client ACKs (TIME-WAIT) and then closes."],
    ["FIN", "The flag used to start closing a TCP connection gracefully."],
    ["TIME-WAIT", "The state the client enters after acknowledging the server's FIN. After a defined period, the client closes the connection."],
    ["RST (reset)", "A segment that ends a session abruptly. Not typical. It might mean a server or security appliance refused the connection, a faulty application, or suspicious scanning."],
    ["Connection-oriented transmission", "Expects regular acknowledgments and resends anything not acknowledged. Slower because of the overhead, but suitable when reliability and data integrity matter."]
  ], q: [
    ["Put the TCP three-way handshake in order.", "SYN, SYN/ACK, ACK", ["SYN, ACK, FIN", "ACK, SYN, SYN/ACK", "FIN, ACK, FIN"], "Client SYN, server SYN/ACK, client ACK."],
    ["A packet capture shows many connections ending in RST segments instead of FIN. What should you suspect?", "Refused connections, a faulty application, or scanning activity", ["Normal graceful teardown", "A DHCP lease renewal", "A successful three-way handshake"], "RST is an abrupt reset. It is not typical and is worth investigating."]
  ]},
  { t: "User Datagram Protocol (UDP)", c: [
    ["UDP", "User Datagram Protocol. A connectionless, nonguaranteed layer 4 protocol with no acknowledgments, flow control, or retransmission. Any reliability must be built into the application."],
    ["UDP use cases", "Small data per packet with no acknowledgment needed, multicast or broadcast traffic, and time-sensitive data such as voice and video, where a few lost packets are only minor glitches."],
    ["UDP header fields", "Source port, destination port, message length and checksum."],
    ["UDP header size", "8 bytes, compared with 20 bytes or more for TCP. Less overhead means faster delivery."]
  ], q: [
    ["A VoIP call needs low delay and can tolerate a few lost packets. Which transport protocol fits?", "UDP", ["TCP", "ICMP", "ARP"], "UDP has no acknowledgments or retransmission, so it is faster. A few lost voice packets are just small glitches."],
    ["Which protocol must be used by an application that sends broadcast or multicast traffic?", "UDP", ["TCP", "TLS", "SSH"], "TCP is unicast only. Multicast and broadcast applications use UDP."]
  ]},
  { t: "netstat", c: [
    ["netstat", "Command that checks the state of ports on the local host. Finds unauthorized services (such as a user-installed web or FTP server) and suspicious remote connections."],
    ["netstat (Windows, no switches)", "Shows active TCP connections with local and foreign addresses and ports."],
    ["netstat -a", "Shows all open ports, including listening ports and active TCP and UDP connections."],
    ["netstat -t / -u / -w / -x (Linux)", "Filter Linux output by TCP (-t), UDP (-u), raw (-w), or UNIX sockets/local server ports (-x)."],
    ["netstat -l (Linux)", "Shows only ports in the listening state, leaving out established connections."],
    ["netstat -tua", "Linux example that shows listening and established Internet connections, TCP and UDP only."],
    ["netstat -n", "Shows ports and addresses as numbers, skipping name resolution so each query is faster."],
    ["netstat -4 / -6 (Linux) and -p protocol (Windows)", "Filter sockets by IPv4 or IPv6 on Linux. On Windows, -p with TCP, TCPv6, UDP, or UDPv6 filters by protocol."],
    ["netstat -o and -b (Windows)", "-o shows the process ID (PID) that opened a port. -b shows the process name."],
    ["netstat -p (Linux)", "Shows the PID and process name bound to each socket."],
    ["netstat -s", "Per-protocol statistics: packets received, errors, discards, unknown requests, failed connections and more."],
    ["netstat -e (Windows) / -i (Linux)", "Report Ethernet or interface statistics."],
    ["netstat -r", "Displays the routing table."],
    ["Continuous netstat", "Windows: netstat nn, where nn is the refresh interval in seconds (Ctrl+C to stop). Linux: netstat -c."],
    ["ss and nstat", "Replacements in the iproute2 package for the deprecated Linux net-tools netstat. ss does port scanning functions, and nstat reports interface statistics."]
  ], q: [
    ["On a Windows PC, which netstat switch shows the name of the process that opened each port?", "-b", ["-r", "-n", "-e"], "-b shows the process name and -o shows the PID."],
    ["You suspect a user installed an unauthorized web server on their Linux PC. Which command lists only listening ports?", "netstat -l", ["netstat -r", "netstat -s", "netstat -c"], "-l shows only listening ports. A web server would show listening on 80 or 443."],
    ["Which tool replaces netstat's port scanning functions on modern Linux?", "ss", ["nstat", "dig", "ipconfig"], "In iproute2, ss replaces the socket listing and nstat replaces interface stats."]
  ]},
  { t: "Common TCP and UDP ports", c: [
    ["Port 20 (TCP)", "FTP data (File Transfer Protocol data channel)."],
    ["Port 21 (TCP)", "FTP control."],
    ["Port 22 (TCP)", "SSH (Secure Shell) and SFTP (FTP over SSH)."],
    ["Port 23 (TCP)", "Telnet."],
    ["Port 25 (TCP)", "SMTP (Simple Mail Transfer Protocol)."],
    ["Port 53 (TCP/UDP)", "DNS (Domain Name System)."],
    ["Port 67 (UDP)", "BOOTP/DHCP server."],
    ["Port 68 (UDP)", "BOOTP/DHCP client."],
    ["Port 69 (UDP)", "TFTP (Trivial File Transfer Protocol)."],
    ["Port 80 (TCP)", "HTTP."],
    ["Port 110 (TCP)", "POP3 (Post Office Protocol)."],
    ["Port 123 (UDP)", "NTP / SNTP (Network Time Protocol / Simple NTP)."],
    ["Port 143 (TCP)", "IMAP (Internet Message Access Protocol)."],
    ["Port 161 (UDP)", "SNMP (Simple Network Management Protocol) agent queries."],
    ["Port 162 (UDP)", "SNMP trap."],
    ["Port 389 (TCP/UDP)", "LDAP (Lightweight Directory Access Protocol)."],
    ["Port 443 (TCP)", "HTTPS (HTTP Secure, using SSL/TLS)."],
    ["Port 445 (TCP)", "SMB (Server Message Block over TCP/IP)."],
    ["Port 514 (UDP)", "Syslog."],
    ["Port 546 (UDP)", "DHCPv6 client."],
    ["Port 547", "DHCPv6 server."],
    ["Port 587 (TCP)", "SMTP Secure (SMTPS / mail submission)."],
    ["Port 636 (TCP)", "LDAPS (LDAP Secure)."],
    ["Port 993 (TCP)", "IMAPS (IMAP Secure)."],
    ["Port 995 (TCP)", "POP3S (POP3 Secure)."],
    ["Port 1433 (TCP)", "Microsoft SQL Server."],
    ["Port 1521 (TCP)", "Oracle SQL*Net."],
    ["Port 3306 (TCP)", "MySQL / MariaDB."],
    ["Port 3389 (TCP)", "RDP (Remote Desktop Protocol)."],
    ["Port 5004 (UDP)", "RTP (Real-time Transport Protocol)."],
    ["Port 5005 (UDP)", "RTCP (Real-time Control Protocol)."],
    ["Port 5060 (TCP/UDP)", "SIP (Session Initiation Protocol)."],
    ["Port 5061 (TCP/UDP)", "SIPS (SIP Secure)."]
  ], q: [
    ["A firewall must allow SSH and SFTP. Which port?", "22", ["21", "23", "443"], "SSH and SFTP share TCP 22. FTP uses 20 and 21, and Telnet uses 23."],
    ["Which two UDP ports does DHCPv4 use?", "67 and 68", ["546 and 547", "161 and 162", "20 and 21"], "Server 67, client 68. DHCPv6 uses 546 (client) and 547 (server)."],
    ["Which port does secure LDAP use?", "636", ["389", "993", "587"], "LDAP is 389. LDAPS is 636."]
  ]}
]},
{ id: "6B", t: "Dynamic Host Configuration Protocol", obj: "1.4, 3.4", topics: [
  { t: "DHCP process (DORA)", c: [
    ["DHCP", "Dynamic Host Configuration Protocol. Automatically allocates an IP address, subnet mask and optional settings such as default gateway and DNS server addresses when a host joins the network."],
    ["DHCPDISCOVER", "Step 1. A starting client broadcasts this to find a DHCP server."],
    ["DHCPOFFER", "Step 2. The server replies with an available address and other configuration information."],
    ["DHCPREQUEST", "Step 3. The client accepts the offer with this packet, which is also broadcast."],
    ["DHCPACK", "Step 4. The server confirms the lease if the offer is still available."],
    ["DORA", "Short name for the DHCP lease process: Discover, Offer, Request, Ack(nowledge)."],
    ["ARP check after DHCPACK", "The client broadcasts an ARP message to make sure the address is unused. If it is in use, the client declines it and asks for a new one."],
    ["DHCP lease", "The server leases an address for a limited time. The client can renew or rebind before it expires. If it can't, it releases the address and starts discovery again."],
    ["DHCP ports", "All DHCP messages use UDP. The server listens on port 67 and the client on port 68."]
  ], q: [
    ["Put the DHCP lease steps in order.", "Discover, Offer, Request, Ack", ["Request, Offer, Discover, Ack", "Discover, Request, Offer, Ack", "Offer, Discover, Ack, Request"], "DORA: Discover, Offer, Request, Ack."],
    ["After receiving DHCPACK, what does the client do before using the address?", "Broadcasts an ARP message to check the address is unused", ["Pings the DNS server", "Sends a router solicitation", "Requests a DUID"], "If another host answers the ARP, the client declines the address."]
  ]},
  { t: "DHCP server configuration and scopes", c: [
    ["DHCP server requirements", "Must have a static IP address and be configured with a range (pool) of addresses, subnet masks, and option values."],
    ["Scope", "A range of addresses and options configured for one subnet. Defined by a start and end IP address and a subnet mask."],
    ["Scope-to-subnet rule", "One-to-one mapping: no scope can cover more than one subnet, and no subnet can contain more than one scope."],
    ["Multiple scopes", "Advanced DHCP servers can manage several scopes. They choose the pool based on the subnet the request came from."],
    ["Split scope / failover", "Clients can't choose between DHCP servers, so multiple servers for fault tolerance must use non-overlapping split scopes or a failover mechanism."]
  ], q: [
    ["You add a second DHCP server for fault tolerance. What must you do so the two don't hand out the same addresses?", "Configure non-overlapping split scopes or a failover mechanism", ["Give both servers the same scope", "Turn off DHCPACK on one server", "Use APIPA on the second server"], "Clients take whichever offer they get, so the scopes must not overlap unless failover is used."]
  ]},
  { t: "Lease time and DHCP options", c: [
    ["T1 timer", "At 50 percent of the lease period, the client tries to renew the lease with the original server so it keeps the same addressing."],
    ["T2 timer", "At 87.5 percent of the lease period, if the original server hasn't answered, the client tries to rebind with any available DHCP server."],
    ["Long lease time", "The client renews less often, but the server's available pool is replenished less often."],
    ["Short lease time", "Lets the server reuse addresses from hosts that are no longer active. Useful when addresses are scarce."],
    ["Releasing a lease", "Windows: ipconfig (for example ipconfig /release). Linux: dhclient, or NetworkManager or systemd-networkd on modern distributions."],
    ["DHCP options", "Extra IP settings a server offers beyond the required address and mask. Each has a tag value from 1 to 254 (0 and 255 can't be used)."],
    ["Common DHCP options", "Default gateway, DNS server addresses, DNS suffix (domain name), and other servers such as NTP, TFTP, or VoIP proxy."],
    ["Global vs scope options", "Default (global) options apply server-wide. Scope-specific options override them."]
  ], q: [
    ["A client's original DHCP server does not answer at the T1 renewal. When does the client try to rebind with any DHCP server?", "At 87.5% of the lease (T2)", ["At 25% of the lease", "At 50% of the lease", "Only after the lease expires"], "T1 at 50% renews with the original server. T2 at 87.5% rebinds with any server."],
    ["Guest Wi-Fi gets hundreds of new devices a day and runs out of addresses. What lease change helps?", "Shorten the lease period", ["Lengthen the lease period", "Remove the default gateway option", "Turn off the T2 timer"], "Short leases return unused addresses to the pool quickly."],
    ["At a minimum, what must a DHCP server supply to a client?", "An IP address and subnet mask", ["A default gateway and DNS server", "An NTP server and TFTP server", "A DNS suffix only"], "Address and mask are required. Gateway, DNS and others are options."]
  ]},
  { t: "Reservations and exclusions", c: [
    ["Static assignment outside the scope", "Giving devices like printers or access points fixed addresses outside the DHCP range. Works, but loses centralized management."],
    ["Exclusion range", "A configured range inside the pool that the DHCP server will not lease, used for statically assigned addresses."],
    ["Reservation", "A mapping of a MAC address or interface ID to a specific IP address in the pool. The server always gives that interface the same address. Also called static or fixed address assignment."],
    ["Automatically allocated reservation", "An address leased permanently to a client, where the administrator doesn't choose which specific address."]
  ], q: [
    ["A network printer must keep the same IP but still be managed centrally by DHCP. What do you configure?", "A DHCP reservation for its MAC address", ["An exclusion range", "A shorter lease", "APIPA"], "A reservation maps the MAC to one IP, so it always gets the same address from DHCP."]
  ]}
]},
{ id: "6C", t: "APIPA and SLAAC", obj: "1.7, 3.4", topics: [
  { t: "Automatic Private IP Addressing (APIPA)", c: [
    ["APIPA", "Automatic Private IP Addressing. Developed by Microsoft so a Windows client that gets no DHCP response can still talk on the local network. It picks a random address from 169.254.1.1 to 169.254.254.254."],
    ["169.254.0.0/16", "The reserved range for APIPA. The first and last subnets are supposed to be unused. Called link local in RFC 3927."],
    ["APIPA limits", "No default gateway or DNS server addresses, so the host can only communicate on the local network."]
  ], q: [
    ["A user's PC shows 169.254.33.10 and can't reach the Internet. What happened?", "It failed to get a DHCP lease and used APIPA", ["It received a DHCP reservation", "It has a static public address", "Its DNS suffix is wrong"], "169.254.x.x means APIPA. There is no gateway or DNS, so only the local link works."],
    ["Which settings does APIPA NOT give a host?", "Default gateway and DNS server", ["IP address and subnet mask", "MAC address", "Link local address"], "APIPA only gives an address and mask, so it can't reach other networks."]
  ]},
  { t: "Neighbor Discovery and router advertisements", c: [
    ["IPv6 link local address", "Every IPv6 interface must always have one. Routable addresses can be added alongside it, statically or automatically."],
    ["Static IPv6 addressing", "Generally reserved for routers and possibly some types of servers."],
    ["Neighbor Discovery (ND) Protocol", "Does on IPv6 what ARP and ICMP do on IPv4: address autoconfiguration, prefix discovery, local address resolution and redirection."],
    ["Address autoconfiguration (ND)", "Lets a host configure its own IPv6 addresses and check they aren't already in use, using neighbor solicitation and advertisement."],
    ["Prefix discovery", "Lets a host learn the network prefixes for its segment, to decide whether to send to a local host or a router. Uses router solicitation and advertisement."],
    ["Router advertisement (RA)", "Message with the router's network prefix(es), autoconfiguration options and link parameters such as MTU and hop limit. Sent periodically and in answer to a router solicitation."],
    ["Router solicitation (RS)", "A message a host sends to ask routers for a router advertisement."],
    ["Neighbor solicitation (NS) / neighbor advertisement (NA)", "ND messages used to detect duplicate addresses and to resolve local addresses of neighbors."],
    ["Local address resolution (ND)", "Discovering other nodes and routers (neighbors) on the local link using NS and NA. Replaces ARP."],
    ["Redirection (ND)", "A router tells a host about a better route to a particular destination."]
  ], q: [
    ["Which IPv6 message tells hosts the network prefix, MTU and hop limit for a link?", "Router advertisement", ["Neighbor solicitation", "DHCPDISCOVER", "ICMP echo"], "RAs carry prefix, autoconfiguration flags and link parameters."],
    ["Which IPv6 protocol replaces ARP?", "Neighbor Discovery", ["DHCPv6", "ICMPv4", "SLAAC"], "ND's NS and NA messages perform local address resolution."]
  ]},
  { t: "SLAAC and ICMPv6", c: [
    ["SLAAC", "Stateless address autoconfiguration. The IPv6 host makes a link local address, tests it is unique with ND, then listens for an RA or sends an RS to get a prefix or be told to use DHCPv6."],
    ["Why IPv4 depends on DHCP", "IPv4 link local addresses aren't routable, so IPv4 relies on DHCP for autoconfiguration. IPv6 has the more flexible SLAAC."],
    ["ICMPv6", "The updated ICMP for IPv6. Supports destination unreachable and time exceeded, plus echo and redirect, and new messages for ND and MLD."],
    ["Packet Too Big", "A new ICMPv6 error. IPv6 routers don't fragment packets, so the host must make packets fit the MTU of every link."]
  ], q: [
    ["An IPv6 router drops an oversized packet. Which ICMPv6 message tells the sender?", "Packet Too Big", ["Time Exceeded", "Redirect", "Router Advertisement"], "IPv6 routers don't fragment. They send Packet Too Big so the host makes packets smaller."]
  ]},
  { t: "DHCPv6", c: [
    ["DHCPv6 role", "Often used just to provide extra options rather than address leases, because SLAAC already finds the gateway and builds an address."],
    ["ff02::1:2", "The multicast address IPv6 clients use to discover a DHCPv6 server, since IPv6 has no broadcast."],
    ["DHCPv6 ports", "Port 546 for clients and 547 for servers, instead of 68 and 67 in DHCPv4."],
    ["Stateless DHCPv6", "The client gets its prefix from an RA and uses its own interface ID, then asks a DHCPv6 server only for extra options if RA flags say one is available."],
    ["Stateful DHCPv6", "The host also gets a routable IP address from a DHCPv6 scope."],
    ["DHCPv6 options", "In either mode: DNS server addresses, DNS suffix/domain lists, time servers and so on."],
    ["DHCPv6 scope", "Defined by a network prefix plus excluded addresses. Everything not excluded can be offered."],
    ["DHCPv6 and the default gateway", "DHCPv6 has no way to set the default route. The host must still listen for a router advertisement to get the prefix and gateway."],
    ["DUID and IAID", "DHCPv6 reservations use a DHCP Unique Identifier (DUID) for the host plus an Identity Association Identifier (IAID) for each interface instead of a MAC address."]
  ], q: [
    ["An IPv6 host uses stateful DHCPv6. Where does it get its default gateway?", "From a router advertisement", ["From DHCPv6 option 3", "From APIPA", "From the DUID"], "DHCPv6 can't set the default route. The RA supplies it."],
    ["What identifies a host for a DHCPv6 reservation?", "DUID plus IAID", ["MAC address", "IPv4 address", "Hostname"], "DHCPv6 reservations use DUID and IAID rather than MAC."]
  ]}
]},
{ id: "6D", t: "DHCP Relay and Troubleshooting", obj: "3.4, 5.3", topics: [
  { t: "DHCP relay and IP helper", c: [
    ["Why DHCP needs relaying", "Routers don't normally forward broadcasts, so without relaying every broadcast domain would need its own DHCP server."],
    ["DHCP relay agent", "Intercepts DHCP broadcasts, readdresses them as unicast to the DHCP server, and forwards them toward the server's subnet. It also returns server replies to the right client subnet."],
    ["RFC 1542 compliant", "Describes routers that can forward DHCP (BOOTP) traffic between subnets."],
    ["IP helper", "Router feature that forwards set types of broadcast traffic, including DHCP, to an interface. Configured with commands like ip helper-address 10.1.0.200 on each client-facing interface."],
    ["UDP forwarding", "A more general use of the same idea, forwarding broadcasts for DHCP, NTP and other broadcast-based applications."],
    ["How the server picks a scope via relay", "The DHCP server reads the original subnet from the relayed packet and offers a lease from the matching scope."]
  ], q: [
    ["Clients in VLAN 20 can't get addresses from a DHCP server in VLAN 10. What router command fixes this?", "ip helper-address with the DHCP server IP on the VLAN 20 interface", ["ip route 0.0.0.0 0.0.0.0", "ip nat inside", "switchport mode trunk"], "The IP helper relays the broadcast DHCPDISCOVER as unicast to the server."]
  ]},
  { t: "DHCP issues", c: [
    ["Failed lease on Windows", "Falls back to APIPA, 169.254.0.0/16."],
    ["Failed lease on Linux", "Might use link local addressing, set the address to 0.0.0.0, or leave the interface unconfigured."],
    ["DHCP server offline", "Users keep working for a while, then lose contact with services as they try to renew their leases."],
    ["DHCP scope exhaustion", "No addresses left. Fix by creating a bigger or new scope or shortening the lease period. Could also be a sign of a malicious attack."],
    ["IPAM", "IP Address Management software that tracks address usage across a complex DHCP infrastructure."],
    ["Router does not forward BOOTP", "Install RFC 1542-compliant routers or add a DHCP relay agent to each subnet or VLAN."],
    ["Reconfiguring DHCP scopes", "Clients may keep an expired IP, gateway or DNS server. Plan by lowering lease times in advance, forcing renewal, or running parallel settings for a while."]
  ], q: [
    ["Several users on guest Wi-Fi get 169.254 addresses while others are fine. The server is online. What is the likely cause?", "DHCP scope exhaustion", ["A wrong DNS suffix", "A missing PTR record", "An expired TLS certificate"], "If the pool is used up, new clients get nothing and fall back to APIPA. Shorten the lease or enlarge the scope."],
    ["You plan to change the DNS server option in a scope next week. What should you do ahead of time?", "Lower the lease duration in advance", ["Raise the lease duration", "Delete the scope", "Turn off DHCP relay"], "Short leases mean clients renew soon and pick up the new settings."]
  ]}
]},
{ id: "6E", t: "Domain Name System", obj: "1.4, 3.4", topics: [
  { t: "Host names, FQDNs and domains", c: [
    ["Host name", "A name the administrator gives a computer, usually at OS install. Must be unique on the local network."],
    ["FQDN", "Fully qualified domain name. The host name plus a domain suffix, unique on the Internet, such as nut.widget.example."],
    ["Domain suffix", "The part of an FQDN after the host name. It holds the domain name within a top-level domain, and possibly subdomains."],
    ["Trailing dot", "The final period in an FQDN, representing the root. Required when configuring name records, but usually optional elsewhere."],
    ["Registrar", "Where a domain name is registered so it is unique in its TLD. The same name can exist in different TLDs."],
    ["FQDN rules", "Host name unique in the domain. Total length up to 253 characters, each label up to 63. Letters, digits and hyphens only, no leading hyphen. Not case-sensitive."],
    ["Label", "Each part of a DNS name between periods."]
  ], q: [
    ["In the FQDN nut.widget.example., which part is the host name?", "nut", ["widget", "example", "widget.example"], "Host name on the left, domain suffix (widget.example) after it, and the trailing dot is the root."],
    ["What is the maximum length of a single DNS label?", "63 characters", ["253 characters", "15 characters", "255 characters"], "Labels are up to 63 characters. The whole FQDN can be up to 253."]
  ]},
  { t: "DNS hierarchy", c: [
    ["DNS", "Domain Name System. A global hierarchy of distributed name server databases with information about domains and hosts."],
    ["Root", "The top of the DNS hierarchy, shown as a single period (the null label). There are 13 root level servers, A to M."],
    ["Top-level domain (TLD)", "Directly below the root. Types include generic (.com, .org, .net, .info, .biz), sponsored (.gov, .edu) and country code (.uk, .ca, .de)."],
    ["ICANN", "Operates DNS and manages the generic TLDs. Country codes are usually run by a government-appointed organization."],
    ["Authoritative name server", "A server that holds the records for a namespace. Records point to it when another server doesn't have the information."],
    ["FQDN order", "Most specific on the left (the host) to least specific on the right (the TLD, then root), like pc.corp.515support.com."]
  ], q: [
    ["How many root level DNS servers are there?", "13 (A to M)", ["7", "26", "255"], "13 root servers, lettered A through M."],
    [".edu and .gov are which kind of TLD?", "Sponsored", ["Generic", "Country code", "Root"], "Generic is .com and .org. Sponsored is .gov and .edu. Country code is .uk and .ca."]
  ]},
  { t: "Name resolution: iterative and recursive", c: [
    ["Stub resolver", "The client application that starts name resolution. It checks its local cache, then forwards the query to its configured name server."],
    ["Iterative lookup", "A name server answers with either the record or the address of a lower-level authoritative server. It makes no extra queries itself. Most queries between name servers work this way."],
    ["Recursive lookup", "If the queried server isn't authoritative, it does the work of querying other servers until it finds the record or times out. The servers in a client's TCP/IP settings accept recursive queries."],
    ["Resolver", "A DNS server that performs recursive queries for clients. Usually only reachable by authorized clients, such as an ISP's subscribers or a private LAN."],
    ["Recursion on Internet servers", "Most Internet-accessible DNS servers disable recursive queries. Resolver and zone roles are usually split."]
  ], q: [
    ["The .net server replies to your resolver with only the address of the authoritative server for 515web.net. What kind of lookup is that?", "Iterative", ["Recursive", "Reverse", "Zone transfer"], "Iterative means pointing to the next server instead of doing the lookup yourself."]
  ]},
  { t: "Resource records", c: [
    ["Zone", "How name servers organize the namespace. One zone can host records for several domains, and subdomains can be split into several zones."],
    ["Resource record", "An entry in a zone that resolves names and services. Created statically or generated dynamically."],
    ["SOA record", "Start of Authority. Identifies the primary authoritative name server for the zone, with contact information and a serial number for version control."],
    ["NS record", "Name Server. Identifies the authoritative name servers for the zone, primary and secondary."],
    ["A record", "Resolves a host name to an IPv4 address."],
    ["AAAA record", "Resolves a host name to an IPv6 address. Can exceed 512-byte UDP packets and be fragmented, which firewalls might block."],
    ["CNAME record", "Canonical name, or alias, for an existing A or AAAA record, such as www for host lamp. Useful to redirect an alias during maintenance."],
    ["Round robin DNS", "Several A or AAAA records with the same host name but different IP addresses, as basic load balancing."],
    ["Dynamic DNS (DDNS)", "Lets clients or a DHCP server create, update and delete host records automatically. ipconfig /registerdns triggers it on Windows."],
    ["MX record", "Mail Exchange. Identifies an email server for the domain. Lowest preference value is preferred. Must point to a host with an A or AAAA record, never a CNAME."],
    ["SRV record", "Service record. Holds the service name and port where an application is hosted, with a priority. Used to locate VoIP or media servers and Active Directory domain controllers."],
    ["TXT record", "Free-form text that supports other services. Most often used for SPF and DKIM."],
    ["SPF", "Sender Policy Framework. A TXT record listing the servers allowed to send email for a domain, to combat spam."],
    ["DKIM", "DomainKeys Identified Mail. Uses encrypted signatures to prove an email came from the domain it claims, preventing spam and spoofing."]
  ], q: [
    ["You want mail2 to receive email only if mail1 is down. How do you set the MX records?", "Give mail1 a lower preference value than mail2", ["Give mail1 a higher preference value", "Point the MX record to a CNAME", "Use a single TXT record"], "The lowest MX preference number is used first."],
    ["Which record lets Windows clients find Active Directory domain controllers?", "SRV", ["MX", "PTR", "CNAME"], "SRV records hold service name and port, and AD clients use them to locate DCs."],
    ["Which record lists the servers allowed to send email for your domain?", "TXT record holding SPF", ["MX", "SOA", "AAAA"], "SPF lives in a TXT record and lists authorized senders."]
  ]},
  { t: "Reverse lookups and PTR records", c: [
    ["Forward lookup zone", "Holds records that turn a name into an address or mail host, such as A, AAAA and MX."],
    ["Reverse lookup zone", "Holds PTR records that return the host name for a given IP address."],
    ["PTR record", "Pointer record. Maps an IP address back to a host name in a reverse lookup zone."],
    ["in-addr.arpa", "The IPv4 reverse lookup domain. Octets go in reverse order, so 198.51.100.1 becomes 1.100.51.198.in-addr.arpa."],
    ["ip6.arpa", "The IPv6 reverse lookup domain. Each of the 32 hex digits is written in reverse order as a subdomain."]
  ], q: [
    ["What is the reverse lookup name for 198.51.100.1?", "1.100.51.198.in-addr.arpa", ["198.51.100.1.in-addr.arpa", "1.100.51.198.ip6.arpa", "arpa.in-addr.198.51.100.1"], "Reverse the octets and add in-addr.arpa."]
  ]},
  { t: "DNS server types, caching and TTL", c: [
    ["DNS port", "DNS listens on UDP 53. TCP 53 is also used for larger transfers over 512 bytes, such as with IPv6 or DNSSEC."],
    ["Primary zone", "Zone records that are editable on the server. Several primaries can host a zone, but changes must be replicated carefully and the serial number updated each time."],
    ["Secondary zone", "A read-only copy of the zone, kept up to date by a zone transfer from a primary. Usually on two or more servers for fault tolerance and load balancing."],
    ["Zone transfer", "Replication of zone records from a primary to a secondary name server."],
    ["Authoritative (server)", "A server holding complete records for a domain. Both primary and secondary servers are authoritative."],
    ["Cache-only server", "A DNS server that doesn't host any primary or secondary zone."],
    ["Non-authoritative answer", "An answer from a cached record instead of the zone records."],
    ["TTL (DNS)", "Time to live, in seconds, telling resolvers how long to cache a record. Low TTL updates faster but adds server load and latency. Common values: 300, 3,600, 86,400, 604,800."],
    ["DNS caching", "Done by servers, client computers and even individual apps such as web browsers. Changes to records can be slow to spread."],
    ["Planning a record change", "Lower the TTL before the change, wait for it to propagate, update the record, then restore the original TTL."]
  ], q: [
    ["You're moving a website to a new IP next Tuesday. What should you do a few days before?", "Lower the record's TTL", ["Raise the record's TTL", "Delete the A record", "Turn off the secondary servers"], "A short TTL means caches expire quickly, so the new address spreads fast."],
    ["nslookup says Non-authoritative answer. What does that mean?", "The answer came from a cached record", ["The record is fake", "The zone is secondary", "DNSSEC failed"], "Non-authoritative means it came from cache, not the zone records."]
  ]},
  { t: "Internal vs external DNS, forwarders", c: [
    ["DNS spoofing", "An attacker supplies false name resolutions to clients."],
    ["Internal DNS zone", "Domains used only on the private network, such as corp.515support.com. These name servers must not be reachable from the Internet."],
    ["External DNS zone", "Records Internet clients must reach, such as www and mail for 515support.com. Hosted on a name server accessible over the Internet."],
    ["Root hints file", "Configured on a recursive resolver so it can query the whole hierarchy starting at the root servers."],
    ["Recursion best practice", "Allow recursive queries only from authorized internal clients, and separate zone-hosting servers from resolvers."],
    ["Forwarder", "A DNS server that sends a client query to another DNS server and passes the reply back to the client."],
    ["Conditional forwarder", "A forwarder used only for certain domains, such as forwarding Internet queries to the ISP's resolver while answering internal names locally."]
  ], q: [
    ["Your internal DNS server should answer corp.515support.com itself but send queries for partner.example to the partner's DNS. What do you configure?", "A conditional forwarder", ["A secondary zone", "A PTR record", "A root hints file only"], "Conditional forwarders send queries for specific domains to a chosen server."]
  ]},
  { t: "DNS security", c: [
    ["DNS poisoning", "An attacker changes the record returned by a DNS query so the victim is sent to a malicious IP."],
    ["DNSSEC", "DNS Security Extensions. The authoritative server signs record sets with a private key, and others verify with the public key. Protects against spoofing and poisoning."],
    ["RRset", "A package of resource records that DNSSEC signs."],
    ["Zone Signing Key (ZSK)", "The private key that signs RRsets. Its public key is sent so others can verify the signature."],
    ["Key Signing Key (KSK)", "Signs the public Zone Signing Key, so a compromised ZSK can be revoked and replaced. Validated by the parent domain or ISP."],
    ["DNSSEC chain of trust", "The parent validates each KSK, TLDs are validated by Regional Internet Registries, and root servers self-validate with M-of-N key signing."],
    ["DoT", "DNS over TLS. Validates the resolver's certificate and encrypts DNS traffic over TCP port 853."],
    ["DoH", "DNS over HTTPS. Encrypts DNS inside HTTPS on TCP 443, which hides that DNS queries are happening. Extra HTTP headers add overhead."],
    ["DNS client security vs DNSSEC", "DNSSEC validates the records a server holds. DoT and DoH encrypt the client's queries in transit to stop on-path tampering and snooping."]
  ], q: [
    ["Which DNS security method uses TCP port 853?", "DNS over TLS (DoT)", ["DNS over HTTPS (DoH)", "DNSSEC", "SPF"], "DoT uses 853. DoH uses 443."],
    ["Which technology signs DNS records so other servers can verify they weren't forged?", "DNSSEC", ["DoH", "DDNS", "Round robin DNS"], "DNSSEC signs RRsets with zone keys. DoT and DoH only encrypt the query path."]
  ]}
]},
{ id: "6F", t: "DNS Troubleshooting", obj: "3.4, 5.5", topics: [
  { t: "Client DNS issues", c: [
    ["Classic DNS symptom", "The host can ping a server by IP address but not by name."],
    ["Primary and secondary resolvers", "Most hosts are given two DNS resolvers for redundancy, usually through DHCP."],
    ["ipconfig /all", "On Windows, shows the configured DNS servers and the local host's FQDN."],
    ["/etc/resolv.conf", "The Linux file that holds DNS server addresses. Usually written by NetworkManager or systemd-networkd, and direct edits are overwritten at reboot."],
    ["Single client can't resolve", "The issue is likely that client's configuration. Check the name server addresses and that you can ping them."],
    ["Many clients can't resolve", "The issue is likely the DNS server or how the subnet reaches it. Also check DHCP server or scope options for wrong DNS settings."],
    ["LLMNR and mDNS", "Link Local Multicast Name Resolution and Multicast DNS. Modified forms of DNS that resolve names on the local link without a server."],
    ["App-level name servers", "Apps such as browsers might use separately configured name servers instead of the system settings."]
  ], q: [
    ["A user can ping 8.8.8.8 but not www.comptia.org. What is the most likely problem?", "Name resolution (DNS)", ["The default gateway", "The cable", "The subnet mask"], "Working by IP but failing by name points to DNS."],
    ["Every user on one subnet suddenly can't resolve names. Where do you look first?", "The DNS server and the DHCP options handing it out", ["Each user's HOSTS file", "Each user's browser cache", "The PTR records"], "Many clients affected points to the server or how the subnet reaches it."]
  ]},
  { t: "Name resolution methods and HOSTS", c: [
    ["Name resolution order", "1. Check local caches. 2. Check the HOSTS file. 3. Query DNS, and verify records with nslookup or dig."],
    ["ipconfig /displaydns and /flushdns", "Windows commands to view and clear the system DNS cache."],
    ["HOSTS file", "A static list of host name to IP mappings, usually tried first. Normally holds only the loopback entry, so extra entries can cause resolution problems."],
    ["HOSTS file location", "Windows: %SystemRoot%\\system32\\drivers\\etc\\. Linux: /etc."],
    ["# in HOSTS", "Marks a comment that isn't processed."],
    ["HOSTS troubleshooting test", "Add the correct name and IP to HOSTS and ping the name. If it works, the name resolution service is the problem."],
    ["Comparing resolvers", "Compare records from your resolver with a public resolver such as 8.8.8.8, and consider whether clients cached a recently changed record."]
  ], q: [
    ["One PC keeps going to an old IP for intranet.corp even after DNS was updated. Other PCs are fine. What should you check?", "The PC's HOSTS file and DNS cache", ["The SOA serial number", "The root hints file", "The MX record"], "A static HOSTS entry or stale cache affects just that PC. Flush with ipconfig /flushdns."]
  ]},
  { t: "nslookup, Resolve-DnsName and dig", c: [
    ["hostname --fqdn", "Linux command that shows the local host's FQDN."],
    ["DNS suffix (client)", "Each LAN host is normally given a suffix, such as ad.example.local. A wrong suffix makes some name queries fail."],
    ["nslookup", "Command for troubleshooting DNS: nslookup -Option Host DNSServer. Without a server it uses the default resolver."],
    ["nslookup -type=mx 515support.com 8.8.8.8", "Queries Google's public DNS for the domain's mail (MX) records."],
    ["nslookup interactive mode", "Started by running nslookup with no arguments or only a server. Lets you run specific query types and save output."],
    ["Resolve-DnsName", "PowerShell cmdlet that tests name resolution more flexibly than nslookup, including HOSTS, DNS cache and DNS server methods."],
    ["dig", "Domain Information Groper. A DNS query tool that ships with BIND from ISC. dig host looks up the A record, or the PTR record for an IP."],
    ["dig @server", "Sends the query to a specific DNS server, named by FQDN or IP, such as dig @ns1.isp.example host."],
    ["dig host all / dig host MX", "Shows all resource records for a domain, or just a specific type such as MX."],
    ["+nocomments and +nostats", "dig parameters that cut down its long output."],
    ["dig on Windows", "Install the BIND DNS server package with the tools-only option."]
  ], q: [
    ["Which command asks the server ns1.isp.example for the MX records of a domain?", "dig @ns1.isp.example host MX", ["nslookup -flushdns", "ipconfig /registerdns", "netstat -r"], "dig @server name type targets a specific server and record type."],
    ["Which tool can test HOSTS, DNS cache and DNS server resolution separately on Windows?", "Resolve-DnsName", ["nslookup", "tracert", "arp"], "Resolve-DnsName is a PowerShell cmdlet that can test each resolution method."]
  ]}
]}
]};
