// Module 10: Applying Network Security Features (CertMaster Perform)
CM[10] = { t: "Applying Network Security Features", lessons: [
{ id: "10A", t: "Authentication", obj: "4.1, 4.3", topics: [
  { t: "IAM processes", c: [
    ["IAM", "Identity and access management. Modern access control made of identification, authentication, authorization and accounting."],
    ["Identification", "Creating an account or ID that uniquely represents a user, device or process. For e-commerce, checking customers are legitimate."],
    ["Authentication", "Proving a subject is who or what it claims to be when accessing a resource."],
    ["Authorization", "Determining and enforcing what rights subjects have on each resource."],
    ["Accounting", "Tracking authorized use of resources and alerting on unauthorized use, such as recording orders so a customer can't deny them."],
    ["Discretionary model (intro)", "The object owner can allocate rights."],
    ["Mandatory model", "Rights are set by system-enforced rules and can't be changed by any user."],
    ["Onboarding", "Policies for checking identity, issuing credentials securely and allocating appropriate permissions to new accounts."],
    ["Offboarding", "Adjusting permissions or disabling or deleting the account when an employee changes roles or leaves."]
  ], q: [
    ["A system logs every order a customer places so they can't later deny it. Which IAM process?", "Accounting", ["Identification", "Authentication", "Authorization"], "Accounting tracks usage."],
    ["A user proves their identity with a password. Which IAM process?", "Authentication", ["Identification", "Authorization", "Accounting"], "Proving who you are is authentication."]
  ]},
  { t: "Authentication factors and MFA", c: [
    ["Authentication factor", "The type of data used to create a credential."],
    ["Knowledge factor", "Something you know, such as a password or PIN."],
    ["Ownership factor", "Something you have, such as a smart card."],
    ["Biometric factor", "Something you are, such as a fingerprint."],
    ["Behavioral factor", "Something you do, such as making a signature."],
    ["Location factor", "Somewhere you are, such as geofencing to allow logins only from a specific place."],
    ["Time factor", "Somewhen you are, such as only during work hours or before a token expires."],
    ["Multifactor authentication", "Combines more than one factor type. Behavioral, location and time factors only supplement others."],
    ["Two-factor authentication", "Something like a smart card or biometric combined with a password or PIN."],
    ["Three-factor authentication", "Three technologies, such as a smart card with a fingerprint reader plus a PIN."],
    ["Not multifactor", "A PIN plus date of birth. Both are knowledge factors, so it's still single-factor."]
  ], q: [
    ["Which combination is true multifactor authentication?", "Password and smart card", ["Password and PIN", "PIN and date of birth", "Two passwords"], "MFA needs different factor types."],
    ["A login is only allowed from inside the office building. Which factor?", "Location", ["Time", "Ownership", "Behavioral"], "Geofencing uses location."]
  ]},
  { t: "Local authentication", c: [
    ["Local authentication provider", "The OS code that authenticates a user before starting a shell, called login on Linux and logon or sign-in on Windows."],
    ["Stored password hashes", "Passwords are stored as hashes. The authenticator hashes what's typed and the authority compares it to the stored hash."],
    ["hashcat", "A utility that tries to recover passwords by matching hashes with dictionary or brute force methods."],
    ["Windows local sign-in", "The LSA compares the credential to a hash in the SAM database, part of the registry. Also called interactive logon."],
    ["LSA", "Local Security Authority. The Windows component that checks credentials."],
    ["SAM", "Security Accounts Manager database that stores local Windows password hashes."],
    ["Windows network sign-in", "LSA passes credentials to a network service, preferably Kerberos, or NTLM for legacy apps."],
    ["Remote sign-in", "Authentication over a VPN or web portal when the device isn't on the local network."],
    ["/etc/passwd", "Where Linux stores local user account names."],
    ["/etc/shadow", "Where Linux stores password hashes."],
    ["SSH key authentication", "SSH lets users authenticate with cryptographic keys instead of a password."],
    ["PAM (Linux)", "Pluggable authentication module. Enables other authentication providers, like smart card login, and network server authentication."]
  ], q: [
    ["Which Linux file holds the password hashes?", "/etc/shadow", ["/etc/passwd", "/etc/hosts", "/etc/resolv.conf"], "passwd has names, shadow has hashes."]
  ]},
  { t: "SSO and Kerberos", c: [
    ["SSO", "Single sign-on. Authenticate once and access compatible app servers without entering credentials again."],
    ["Kerberos", "SSO framework for Active Directory, named for the three-headed dog. Parts: client, server and Key Distribution Center."],
    ["KDC", "Key Distribution Center. Vouches for identity, made of the Authentication Service and Ticket Granting Service, implemented as a domain controller."],
    ["Principals", "Users and services that can be authenticated."],
    ["Realm", "Kerberos term for what Microsoft calls a domain."],
    ["TGT", "Ticket Granting Ticket. Given to the user by the KDC after authenticating."],
    ["Service ticket", "A token granting access to a target application server, requested by giving the TGT to the Ticket Granting Service."]
  ], q: [
    ["In Kerberos, what does a client present to the Ticket Granting Service to get a service ticket?", "Its Ticket Granting Ticket", ["Its password in plaintext", "A SAML assertion", "A RADIUS shared secret"], "The TGT is exchanged for service tickets."]
  ]},
  { t: "Certificates, PKI and key management", c: [
    ["Smart card (PKI)", "Programmed with an encryption key pair and digital certificate issued by the authenticating domain."],
    ["Asymmetric encryption", "Public key cryptography using a key pair. The private key stays secret and can't be derived from the public key."],
    ["Encrypting to someone", "Encrypt with their public key. Only their private key can decrypt it."],
    ["Session key", "Public key encryption is slow, so it's used to exchange a symmetric key that encrypts the actual message."],
    ["Symmetric cipher", "The same key performs both encryption and decryption."],
    ["Digital signature", "Created with your private key and verified with your public key, proving only you created it."],
    ["PKI", "Public key infrastructure. Proves owners of public keys are who they say, using certificates guaranteed by a CA."],
    ["Digital certificate", "A wrapper for a subject's public key with subject and issuer information, digitally signed by the CA."],
    ["CA", "Certificate authority. Guarantees the validity of certificates."],
    ["Self-signed certificate", "Not issued by a CA. Used on SOHO router admin pages and test labs, marked untrusted, hard to validate, not for critical hosts."],
    ["Key management", "Operational handling of a key across its lifecycle."],
    ["Key generation", "Creating a key pair or secret key of the required strength with the chosen cipher."],
    ["Key storage", "Preventing unauthorized access to private or secret keys and protecting them from loss."],
    ["Key revocation", "Preventing use of a compromised key. Data encrypted with it should be re-encrypted."],
    ["Expiration and renewal", "Certificates have a shelf-life and can be renewed with the same or a new key pair."],
    ["Decentralized key management", "Keys generated and managed on the computer or account that uses them. Easy, but compromise is hard to detect."],
    ["KMIP", "Key Management Interoperability Protocol. Devices use it to talk to a centralized key management server."]
  ], q: [
    ["To send you a confidential message, which key does the sender use?", "Your public key", ["Your private key", "Their private key", "A shared RADIUS secret"], "Encrypt with the recipient's public key."],
    ["To sign a document, which key do you use?", "Your private key", ["Your public key", "The CA's public key", "A session key"], "Sign with private, verify with public."],
    ["A key is stolen. What lifecycle step stops it being used?", "Revocation", ["Generation", "Renewal", "Storage"], "Revocation, then re-encrypt the data."]
  ]},
  { t: "Federation and SAML", c: [
    ["Federation", "A company trusts accounts created and managed by a different network, such as logging into Facebook with Google credentials."],
    ["Claims-based identity", "The federation model used by interoperable protocols, similar to Kerberos SSO."],
    ["Federation steps", "The SP trusts an IdP. The principal goes to the SP, is redirected to the IdP, authenticates, gets a signed claim and presents it to the SP."],
    ["SP", "Service provider. Validates the claim because it trusts the IdP."],
    ["IdP", "Identity provider. Authenticates the principal and signs the claim."],
    ["SAML", "Security Assertion Markup Language. XML assertions sent over HTTP/HTTPS and SOAP, signed with XML signatures."],
    ["Relying party", "SAML's term for the service provider. AWS acts as a SAML relying party."],
    ["OAuth", "Another federated identity framework, which uses the service provider term."]
  ], q: [
    ["In SAML, what format are assertions written in?", "XML", ["JSON", "ASN.1", "YAML"], "SAML uses XML with XML signatures."]
  ]},
  { t: "Remote authentication and AAA", c: [
    ["Remote authentication", "A remote access or terminal server accepts logins from another host over a network, for VPNs, cloud providers or SSH and RDP admin sessions."],
    ["AAA architecture", "Authentication, authorization and accounting. Avoids storing credentials on edge access servers and syncing between them."],
    ["Supplicant", "The device requesting access, such as a user's laptop."],
    ["NAS / NAP", "Network access server or point. Edge devices like switches, APs and VPN gateways, also called AAA clients or authenticators."],
    ["AAA server", "The authentication server inside the network, holding accounts or using a directory. RADIUS or TACACS+."],
    ["RADIUS", "Remote Authentication Dial-In User Service. Widely used for client VPN access. UDP 1812 and 1813. Clients need the server IP and the same shared secret."],
    ["TACACS+", "Cisco AAA protocol for admin access to routers and switches. TCP 49. Separates AAA functions and supports per-command authorization."],
    ["sudo and UAC", "Let a user temporarily elevate permissions without signing out, on Linux and Windows."]
  ], q: [
    ["You need per-command authorization for admins logging into routers. Which AAA protocol?", "TACACS+", ["RADIUS", "LDAP", "SAML"], "TACACS+ separates AAA and supports per-command authorization, over TCP 49."],
    ["Which ports does RADIUS typically use?", "UDP 1812 and 1813", ["TCP 49", "TCP 389", "TCP 636"], "RADIUS is UDP 1812/1813."]
  ]}
]},
{ id: "10B", t: "Authorization and Account Management", obj: "1.4, 4.1", topics: [
  { t: "Access control models and PAM", c: [
    ["Access control model", "Principles governing how authorization gives users rights on systems and data."],
    ["DAC", "Discretionary access control. Every resource has an owner with full control who can modify its ACL."],
    ["RBAC", "Role-based access control. Permissions are grouped into roles for tasks. Nondiscretionary, and principals gain rights implicitly through roles."],
    ["Security group", "Users are added to groups that hold rights. Moves a DAC system toward RBAC but membership is still discretionary."],
    ["Privileged account", "Can make significant changes like installing software or disabling a firewall, and log on to appliances and servers."],
    ["PAM (privileged access management)", "Policies and controls to prevent abuse of privileged accounts and weak authorization control, by documenting accounts and managing credentials."],
    ["Least privilege", "Grant enough rights to do the job and no more."],
    ["Authorization creep", "A user gradually acquires more rights over time. Prevented by workflow analysis and regular account audits."],
    ["Separation of duties", "Divide responsibilities among individuals to create checks against insider threats and abuse of power."]
  ], q: [
    ["An employee who changed departments three times still has access from every old role. What is this?", "Authorization creep", ["Least privilege", "Separation of duties", "Federation"], "Accumulated rights is authorization creep."],
    ["Permissions are assigned to job functions, and users get rights by being placed in them. Which model?", "RBAC", ["DAC", "Mandatory", "Federated"], "Role-based access control."]
  ]},
  { t: "LDAP and directories", c: [
    ["Access key", "Generated at logon with the username and group memberships, then compared to access lists to calculate privileges."],
    ["Directory", "A database-like store where objects are like records and attributes are like fields."],
    ["X.500", "The main directory standard."],
    ["LDAP", "Lightweight Directory Access Protocol. Queries and updates X.500-like directories such as Active Directory. TCP and UDP 389."],
    ["Distinguished name", "An object's unique identifier, made of comma-separated attribute value pairs from most specific to broadest."],
    ["Relative distinguished name", "The first, most specific attribute, unique within its parent context."],
    ["Directory schema", "Describes attribute types, their contents and how object types are defined."],
    ["DN example", "CN=WIDGETWEB, OU=Marketing, O=Widget, L=London, ST=London, C=UK, DC=widget, DC=example"],
    ["Simple bind", "Client supplies its DN and password in plaintext."],
    ["SASL", "Simple Authentication and Security Layer. Negotiates authentication, like Kerberos, and encryption over port 389. STARTTLS adds sealing and signing."],
    ["LDAPS", "LDAP Secure. The server uses a certificate to set up TLS. Port 636. Sometimes called LDAP over SSL."],
    ["LDAP hardening", "Disable anonymous and simple bind, use read-only vs read/write access policies, and block 389 on the public interface."]
  ], q: [
    ["Which port does LDAPS use?", "636", ["389", "49", "1812"], "LDAPS is 636. Plain LDAP is 389."],
    ["In a distinguished name, which attribute comes first?", "The most specific, such as CN", ["The broadest, such as DC", "The country code", "The schema version"], "DNs go from most specific to broadest."]
  ]}
]},
{ id: "10C", t: "Network Hardening", obj: "4.3", topics: [
  { t: "Defense in depth and hardening", c: [
    ["Endpoint security", "Procedures and technologies that restrict network access at the device level and harden each endpoint."],
    ["Perimeter security model", "Focusing on the public-private boundary and trusting everything already connected inside."],
    ["Defense in depth", "Security controls placed throughout the network so all access is authenticated, authorized and audited."],
    ["Network edge (modern)", "As the perimeter model eroded, the edge now includes access switches and wireless access points."],
    ["Device hardening", "Deploying systems in a secure configuration."],
    ["Change default passwords", "Devices often ship with passwords like password, admin or the vendor name. Change them at install."],
    ["Password length", "No passwords under 8 characters. Network appliances should use 14 or more."],
    ["Password complexity", "Mixing character classes. Deprecated by NIST but still in many policies."],
    ["Avoid common passwords", "Breach dumps give attackers dictionaries. Any password matching a dictionary term is insecure."],
    ["Role-based access (devices)", "Limited permission sets for admin groups, like separating system configuration from logging and auditing."],
    ["Disable unneeded services", "Reduces attack surface, especially unused administration interfaces."],
    ["Disable insecure protocols", "Replace unencrypted protocols, such as using SNMPv3 or IPSec instead of older SNMP."]
  ], q: [
    ["What is the recommended minimum password length for network appliances?", "14 characters", ["6 characters", "8 characters", "10 characters"], "General minimum is 8, appliances 14+."],
    ["Which change secures SNMP?", "Use SNMPv3 or tunnel it with IPSec", ["Change the community to public", "Move it to port 80", "Enable SNMPv1 traps"], "Old SNMP versions are unencrypted."]
  ]}
]},
{ id: "10D", t: "Switch Security", obj: "4.3", topics: [
  { t: "NAC and port security", c: [
    ["NAC", "Network access control. Authenticates endpoints before they fully connect, mainly against rogue devices and services."],
    ["Disable unneeded ports", "Shut ports via management software, put them in a sinkhole VLAN, or unplug the patch cable. High overhead and incomplete."],
    ["Sinkhole VLAN", "A VLAN with no route to the network, used to isolate unused ports."],
    ["MAC filtering (switch)", "Defines which MACs may use a port, by a static list or a maximum number."],
    ["Sticky MAC", "The switch learns the first allowed MACs on a port and drops others. Unused entries age out."],
    ["Protect mode", "Drops frames from invalid MACs but keeps the port open. Only with sticky MACs."],
    ["Restrict mode", "Drops frames, logs and alerts, and keeps the port open."],
    ["Shutdown mode", "Default. Disables the port and alerts. Re-enable manually with no shutdown."]
  ], q: [
    ["Which port security violation mode is the default?", "Shutdown", ["Protect", "Restrict", "Sticky"], "Shutdown disables the port until no shutdown."],
    ["You want violations logged but the port kept up. Which mode?", "Restrict", ["Protect", "Shutdown", "Trunk"], "Restrict drops, logs and alerts while staying open."]
  ]},
  { t: "EAP and 802.1X", c: [
    ["EAP", "Extensible Authentication Protocol. A framework for many authentication methods before an endpoint joins a wireless, switched or VPN network."],
    ["EAP with certificates", "Certificates let machines build trust and a secure tunnel for credentials, or allow smart card login without a password."],
    ["802.1X", "IEEE Port-Based Network Access Control standard that uses an EAP method when a device connects to a switch port, AP or VPN gateway."],
    ["802.1X with RADIUS", "The switch is a RADIUS client with the server's IP and a shared secret. It forwards authentication data and stores no credentials."],
    ["Health policy", "Advanced NAC requiring an attestation report proving an authorized OS, current patches and scanner settings."]
  ], q: [
    ["In 802.1X, what role does the switch play?", "Authenticator that relays to the RADIUS server", ["Supplicant", "Authentication server", "Certificate authority"], "The switch is the NAS/authenticator and stores no credentials."]
  ]},
  { t: "Port guards and mirroring", c: [
    ["DAI", "Dynamic ARP inspection. Stops untrusted ports from flooding gratuitous ARP replies, using a trusted IP:ARP database and validating ARP packets."],
    ["DHCP snooping", "Inspects DHCP on access ports to stop MAC spoofing and rogue DHCP servers. Only offers from trusted ports are allowed."],
    ["ND Inspection and RA Guard", "IPv6 equivalents of DAI and DHCP snooping."],
    ["Default VLAN ID", "Use a different ID than any user VLAN to mitigate double tagging."],
    ["Predetermined trunks", "Prevent access ports from auto-configuring as trunks to mitigate VLAN hopping."],
    ["BPDU Guard", "Puts an interface into blocking state when it receives a BPDU trying to change the root bridge."],
    ["Root guard", "Enabled on non-trunk ports. If they receive a BPDU, an error is logged and the port is blocked."],
    ["Port mirroring", "Copies all packets from source ports to a mirror port for a sniffer, analyzer or IDS sensor. Ingress, egress or both, optionally filtered."],
    ["SPAN", "Switched port analyzer, Cisco's name for port mirroring. Heavy processing can overload the switch, so test first."]
  ], q: [
    ["Which feature blocks rogue DHCP servers by only allowing offers from trusted ports?", "DHCP snooping", ["DAI", "BPDU Guard", "Port mirroring"], "DHCP snooping filters DHCP offers by trusted port."],
    ["Which feature stops a host flooding gratuitous ARP replies?", "Dynamic ARP inspection", ["Root guard", "RA Guard", "SPAN"], "DAI defends against ARP poisoning."],
    ["You need to copy all traffic from a server port to an IDS. What do you configure?", "Port mirroring (SPAN)", ["DHCP snooping", "Sticky MAC", "Sinkhole VLAN"], "Mirroring copies traffic to a monitoring port."]
  ]}
]},
{ id: "10E", t: "Network Security Rules", obj: "1.2, 4.3, 5.3", topics: [
  { t: "Firewall ACLs", c: [
    ["Firewall placement", "Filters traffic routed between segments. Can also be a layer 2 bump in the wire, host firewall or virtual appliance."],
    ["Firewall ACL", "Security rules for what traffic is permitted or blocked."],
    ["Least access", "Only allow the minimum traffic needed for permitted services."],
    ["ACL processing", "Top to bottom. The first matching rule wins and processing stops, so the most specific rules go first."],
    ["Implicit deny", "Traffic matching no rule is blocked by default. Without it, add an explicit deny all at the end."],
    ["5-tuple", "Protocol, source address, source port, destination address and destination port."],
    ["Log-only rule", "Logs matches without allowing or blocking, often used to test new rules."],
    ["Stateful firewall", "Keeps a state table of connections so replies to allowed connections pass automatically."],
    ["Stateless firewall", "Needs an explicit rule for replies."]
  ], q: [
    ["A broad allow rule sits above a specific deny rule for the same traffic. What happens?", "The traffic is allowed because the first match wins", ["The deny wins because it's more specific", "Both apply and traffic is logged", "The firewall rejects the ACL"], "ACLs stop at the first match."],
    ["Which firewall automatically permits replies to allowed connections?", "Stateful", ["Stateless", "Bump in the wire only", "Implicit deny"], "Stateful firewalls track established connections."]
  ]},
  { t: "Proxy servers", c: [
    ["Proxy server", "Forwards requests and responses on behalf of clients, deconstructing and rebuilding each packet. A function, not a device class."],
    ["Forward proxy", "Handles protocol-specific outbound traffic, such as a web proxy for internal hosts. Must understand the application."],
    ["Multipurpose proxy", "Configured with filters for multiple protocols, such as HTTP, FTP and SMTP."],
    ["Proxy caching", "Keeps frequently requested pages and images to avoid refetching them."],
    ["Nontransparent proxy", "Clients must be configured with its address and port, often 8080."],
    ["Transparent proxy", "Forced or intercepting proxy that grabs traffic without client configuration."],
    ["Reverse proxy", "Handles inbound traffic, publishing internal applications to the Internet. Can do encryption, authentication, caching and load balancing."]
  ], q: [
    ["Internet users reach your web server through a device that publishes it and offloads TLS. What is it?", "Reverse proxy", ["Forward proxy", "Transparent proxy", "Honeypot"], "Reverse proxies handle inbound requests."],
    ["Which port is commonly used for a nontransparent proxy?", "8080", ["443", "636", "1812"], "Clients are pointed at the proxy, often 8080."]
  ]},
  { t: "Content filtering", c: [
    ["Content filtering", "Application layer filtering based on HTTP data and business rules like time of day, unlike basic Network or Transport layer ACLs."],
    ["URL filtering", "Scans the URL in an HTTP request and allows or blocks it by domain or regex patterns on keywords, path and query."],
    ["Reputation-based filtering", "Uses updated databases that score sites by behavior, blocking those known for malware, phishing or spam, and sorting sites into categories."],
    ["Category filtering", "Allowing or denying categories like social networking, gambling or webmail, simpler than individual URLs."],
    ["TLS inspection", "The proxy issues an enterprise CA certificate for each domain so it can decrypt, inspect and re-encrypt traffic."]
  ], q: [
    ["How can a proxy inspect HTTPS traffic?", "Use enterprise CA certificates for TLS inspection", ["Block port 443 entirely", "Read the encrypted payload directly", "Disable the client's firewall"], "It must terminate TLS with a trusted enterprise certificate."]
  ]},
  { t: "Misconfigured firewall troubleshooting", c: [
    ["Access denied issue", "Rules block services, ports or addresses that should be allowed, so apps fail. Easy to spot because users report it."],
    ["Confirming a firewall block", "Try connecting from inside and outside. If it works on one side only, the firewall is the cause."],
    ["Advanced firewall criteria", "May also filter on process or executable names and user or group authorizations."],
    ["Multiple firewall issues", "Network and host firewalls both in the path. Disable the host firewall to test, and check firewall logs."],
    ["Security violation issue", "Traffic allowed that should be blocked. More serious and hard to notice, so it needs regular audits and change control."]
  ], q: [
    ["A connection works when you disable the server's host firewall. What does that tell you?", "The network ACL allows it, but the host firewall blocks it", ["The network firewall is blocking it", "DNS is misconfigured", "The cable is bad"], "Isolate host versus network firewall."],
    ["Why are overly permissive rules dangerous?", "Nothing breaks, so they go unnoticed until exploited", ["Users report them immediately", "They crash the firewall", "They block DNS"], "Security violations need audits to catch."]
  ]}
]}
]};
