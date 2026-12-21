// All site copy lives here so it can be updated without touching components.
// Public site: never add internal IPs, hostnames, realm/domain names, switch
// port maps, usernames or firmware versions.

export const profile = {
  name: 'Keegan Hinton',
  title: 'IT Specialist · Linux Systems Administrator',
  location: 'Central Florida',
  email: 'Khinton386@gmail.com',
  github: 'https://github.com/soibun-sol',
  summary:
    'I troubleshoot systems for a living. I spent four years as a lead field service technician, as the person called in when a job went sideways, and I now build and run a multi-VLAN homelab with virtualization, monitoring, centralized identity (FreeIPA and a Windows Active Directory domain) and configuration management. I document all of it the way a team would expect: changes reviewed, incidents written up, root causes found.',
  lookingFor:
    'I’m looking for IT Specialist, Linux sysadmin or NOC roles. Longer term, I want to move into DevOps and DevSecOps.',
};

export const skills = [
  {
    group: 'Linux & Virtualization',
    items: ['Ubuntu', 'Debian', 'Rocky Linux / RHEL', 'Fedora', 'systemd', 'Bash', 'Proxmox VE', 'KVM / LXC', 'Docker & Compose'],
  },
  {
    group: 'Networking',
    items: ['VLANs / 802.1Q', 'Router-on-a-stick', 'Cisco IOS', 'EdgeOS', 'Stateful firewalls', 'DHCP & DNS', 'tcpdump', 'Out-of-band console'],
  },
  {
    group: 'Monitoring',
    items: ['Prometheus', 'Grafana', 'Alertmanager', 'node_exporter', 'Alert rule design', 'ntfy push alerts'],
  },
  {
    group: 'Identity & Security',
    items: ['FreeIPA', 'LDAP', 'Kerberos', 'Internal PKI / CA', 'fail2ban / nftables', 'SSH key auth', 'Least-privilege RBAC', 'LUKS encryption'],
  },
  {
    group: 'Windows & Active Directory',
    items: ['Windows Server 2025', 'Active Directory', 'Group Policy', 'NTFS / SMB file shares', 'Windows 11', 'RSAT', 'PowerShell'],
  },
  {
    group: 'Automation & Tooling',
    items: ['Ansible', 'Jinja2 templates', 'Git / GitHub', 'Markdown documentation', 'JavaScript', 'SQL'],
  },
];

export const labStats = [
  { value: '3', label: 'VLANs, isolated by stateful firewall rules' },
  { value: '2', label: 'node Proxmox VE cluster' },
  { value: '11', label: 'Prometheus alert rules, routed by severity' },
  { value: '57', label: 'issues logged, 22 with full root-cause write-ups' },
];

export const labProjects = [
  {
    title: 'Segmented network and firewalls',
    tags: ['Cisco IOS', 'EdgeOS', '802.1Q', 'Stateful firewall'],
    body:
      'Router-on-a-stick design: an Ubiquiti EdgeRouter X routes three VLANs (management, home WiFi, lab) trunked to a Cisco Catalyst 2960X. I wrote separate rulesets for forwarded and router-bound traffic so the lab and WiFi networks cannot reach management, while DHCP and DNS keep working.',
    points: [
      'Isolation verified with a written test matrix, re-run after every change',
      'Every commit reviewed as a config diff, with an automatic rollback timer',
      'Out-of-band serial console to the switch from a dedicated admin workstation',
    ],
  },
  {
    title: 'Proxmox virtualization cluster',
    tags: ['Proxmox VE', 'KVM', 'LXC', 'Quorum'],
    body:
      'A two-node Proxmox VE cluster hosting Linux VMs and containers. Maintenance is planned around two-node quorum: when I repurposed one node, I rebuilt its guests without reinstalling it, so the cluster stayed healthy the whole time.',
    points: [
      'QEMU guest agent for clean shutdowns and accurate guest reporting',
      'Read-only, least-privilege API token for monitoring',
      'Shut down services that weren’t worth the resources they used',
    ],
  },
  {
    title: 'Monitoring and alerting stack',
    tags: ['Prometheus', 'Grafana', 'Alertmanager', 'Docker Compose'],
    body:
      'Prometheus, Grafana and Alertmanager in Docker Compose, scraping node_exporter on the Linux hosts, windows_exporter on the Windows servers, and the Proxmox API. Eleven alert rules cover Linux and Windows hosts going down, memory, disk, thin-pool capacity, CPU, load, NIC errors and unexpected reboots, and they route by severity to push notifications on my phone.',
    points: [
      'Rebuilt memory panels on OS-level metrics after finding the hypervisor view counted cache as used',
      'Each alert has a deliberate "for:" duration, so brief spikes don’t page',
      'Rules validated with promtool before every hot reload',
      'Fixed a false memory alarm on the Windows VMs by measuring inside the guest instead of trusting the hypervisor',
      'Tested end to end: stopped an exporter on purpose and watched the alert reach my phone',
    ],
    image: true,
  },
  {
    title: 'Centralized identity with FreeIPA',
    tags: ['FreeIPA', 'LDAP', 'Kerberos', 'AD trust', 'HBAC'],
    body:
      'FreeIPA on Rocky Linux 9 provides an LDAP directory, a Kerberos KDC, integrated DNS and an internal certificate authority. It’s the Linux counterpart to Active Directory, and it now trusts my AD domain, so AD users can sign in to Linux servers that FreeIPA manages.',
    points: [
      'Separate day-to-day admin account; the built-in admin is reserved',
      'Offline backup of the CA key',
      'First client enrolled; logins controlled by host-based access rules and sudo rules, with the default allow-all rule switched off',
      'Forest trust with Active Directory: an AD group mapped into FreeIPA rules, tested before going live',
      'Fixed directory logins in an unprivileged container by mapping its user ID ranges',
    ],
  },
  {
    title: 'Windows Active Directory domain',
    tags: ['Windows Server 2025', 'Active Directory', 'Group Policy', 'PowerShell'],
    body:
      'A Windows Server 2025 domain controller and a domain-joined Windows 11 workstation, run the way a help desk would: OUs with admin accounts kept apart from staff, Group Policy for workstation security, department file shares, and the everyday tickets worked end to end.',
    points: [
      'Help desk group delegated password-reset and unlock rights only, tested both ways',
      'Group Policy baseline, RDP access by preference, a department-only policy via security filtering',
      'File shares built on AGDLP groups with access-based enumeration and drive maps by group',
      'Drills: lockouts traced to the source PC, onboarding, offboarding, a broken domain trust repaired',
      'Admin tasks automated in PowerShell, published on GitHub',
      'A Rocky Linux server joined to the domain with realmd and SSSD, with SSH and sudo limited to one AD group',
      'Domain controller backed up and proven with an isolated test restore',
    ],
    links: [{ label: 'PowerShell scripts', href: 'https://github.com/soibun-sol/windows-admin' }],
  },
  {
    title: 'Host hardening and configuration as code',
    tags: ['Ansible', 'fail2ban', 'nftables', 'SSH'],
    body:
      'An Ansible control node manages the lab hosts from a Git-tracked repo. The first playbook deploys fail2ban to the Proxmox nodes from one Jinja2 template, protecting SSH and the Proxmox web UI. Bans go through nftables, and I tested enforcement with a manual ban against a documentation-only address.',
    points: [
      'Changes previewed with --check --diff before they’re applied',
      'Key-based SSH, with root keys restricted to the control node',
      'Per-host differences kept in inventory variables, not hand edits',
    ],
  },
];

export const stories = [
  {
    title: 'Three firewall bugs stacked on top of each other',
    tag: 'NETWORK',
    status: 'RESOLVED',
    skill: 'Network troubleshooting',
    problem:
      'After a rebuild, the lab VLAN that was supposed to be isolated could still reach the management network.',
    diagnosis:
      'The switch was doing pure Layer 2, so enforcement had to be on the router. The rulesets were attached in the wrong direction. Fixing that blocked my own return traffic, which revealed a missing established/related rule. Then lab hosts could still reach the router itself, because traffic addressed to the router bypasses the forwarding rules entirely.',
    fix:
      'I corrected the hook direction, added the stateful rule, and built a separate router-bound ruleset that still allows DHCP and DNS. Reviewing the diff, I also caught a syntax slip that would have accepted everything.',
    lesson:
      'All six isolation tests passed. Now I write the test plan first and run it after every change, not just at the end.',
  },
  {
    title: 'Monitoring was down for 33 days and nothing alerted',
    tag: 'MONITORING',
    status: 'RESOLVED',
    skill: 'Layered diagnosis · owning a mistake',
    problem:
      'My monitoring VM stopped answering ping, but the hypervisor said it was running.',
    diagnosis:
      'The router reported "host unreachable", and the hypervisor’s ARP table had no entry for the VM, so this wasn’t a firewall drop. tcpdump on the VM’s virtual interface showed traffic arriving and nothing leaving: the guest OS wasn’t running. The console showed it waiting at a disk-encryption passphrase prompt after a reboot 33 days earlier.',
    fix:
      'Unlocking it took a minute. What bothered me more was that nothing alerted me, because the system that sends alerts was the one that was down.',
    lesson:
      'It was my mistake: I enabled encryption without planning for unattended reboots. My plan is start-on-boot, a remote unlock method, and an external dead man’s switch that alerts when monitoring goes quiet.',
  },
  {
    title: 'A one-character typo that would have filtered nothing',
    tag: 'CHANGE MGMT',
    status: 'PREVENTED',
    skill: 'Change management',
    problem:
      'I was adding a firewall ruleset to the home WiFi VLAN, which also carries our security cameras, so I treat it like production.',
    diagnosis:
      'The pre-commit diff showed the interface referencing "VLAN-20LOCAL" while the ruleset was named "VLAN20-LOCAL". The router doesn’t validate that reference, so it would have committed cleanly and silently filtered nothing.',
    fix:
      'I fixed the reference and committed with a 10-minute automatic rollback in case I lost access.',
    lesson:
      'My first test, from a phone, was misleading because the browser blocked the request before it left the device. I re-tested with ping from a laptop and confirmed it on the rule counters: 100% loss and 108 drops logged.',
  },
  {
    title: 'The dashboard said 85% memory. It was 33%.',
    tag: 'MONITORING',
    status: 'RESOLVED',
    skill: 'Checking the data before acting',
    problem:
      'Grafana showed the monitoring VM near 85% memory, which made it look like it needed more RAM.',
    diagnosis:
      'Inside the VM, free -h showed 33% actually used. The rest was page cache, there was no swap activity and there were no OOM events. Tracing the metric path, I found the exporter read a hypervisor API view that counts cache as used.',
    fix:
      'I deployed node_exporter on every host and rebuilt the dashboards on OS-level metrics that match the guest.',
    lesson:
      'I didn’t add RAM the VM never needed, and my host alerts now run on accurate data. Now I check where a number comes from before I act on it.',
  },
];

export const experience = [
  {
    role: 'Lead Service Technician',
    org: 'Gulfstream Glass of Volusia County',
    dates: 'May 2026 – Dec 2026',
    points: [
      'Led on-site service and installation jobs, including shower enclosures and mirrors.',
      'Diagnosed and resolved customer issues on site as the lead technician.',
    ],
  },
  {
    role: 'Lead Service Technician',
    org: 'Dovi Windows & Doors',
    dates: 'Aug 2022 – May 2026',
    points: [
      'Led field crews: one technician on a typical day, up to three on larger projects.',
      'Completed 3–7 on-site service appointments a day, diagnosing and resolving problems in front of the customer.',
      'Trained 4 technicians through hands-on onboarding and knowledge transfer.',
      'Served as the on-site escalation point, owning problems as they grew and giving my manager direct updates while incidents were in progress.',
    ],
  },
];

export const translation = [
  ['On-site escalation point', 'Tier 2 / escalation support'],
  ['Live updates to my manager during incidents', 'Incident communication to stakeholders'],
  ['Trained 4 technicians', 'Onboarding, knowledge transfer, documentation'],
  ['3–7 jobs a day of varying difficulty', 'Working a ticket queue, prioritizing by impact'],
  ['Diagnosing in front of the customer', 'End-user support under time pressure'],
];

export const education = [
  {
    name: 'UCF Coding Bootcamp: Software Development',
    dates: 'Completed early 2025',
    note: 'JavaScript, Node.js, Express, React, PostgreSQL, MongoDB, REST and GraphQL APIs, Git workflows.',
  },
  {
    name: 'Cisco CCNA 200-301',
    dates: 'In progress',
    note: 'Studying alongside the lab: subnetting, OSPF, STP/EtherChannel, ACLs, port security.',
  },
];

export const devProjects = [
  {
    title: 'SQL Employee Tracker',
    body:
      'A command-line app for viewing and managing a company’s departments, roles and employees, backed by PostgreSQL.',
    tags: ['Node.js', 'PostgreSQL', 'CLI'],
    links: [
      { label: 'Code', href: 'https://github.com/soibun-sol/psotgreSQL-Employee-Tracker' },
      { label: 'Demo video', href: 'https://drive.google.com/file/d/1OQKY8MuDjJTFmVkrisVwvN3ogvwqmNUe/view?usp=sharing' },
    ],
  },
  {
    title: 'TrailTrekker.io',
    body:
      'A full-stack app for finding hiking trails by location and difficulty, built with a small team.',
    tags: ['React', 'Node.js', 'Team project'],
    links: [{ label: 'Code', href: 'https://github.com/abbylemieux/trailTrekker.io' }],
  },
];

export const ticker = [
  ['network', 'ok', 'good'],
  ['proxmox quorum', 'ok', 'good'],
  ['prometheus', 'up', 'good'],
  ['freeipa', 'up', 'good'],
  ['active directory', 'up', 'good'],
  ['alert rules', '11 loaded', 'warn'],
  ['status', 'open to work', 'warn'],
];

export const terminal = [
  { cmd: 'whoami' },
  { out: 'keegan-hinton', bright: true },
  { cmd: 'systemctl status homelab' },
  { status: 'homelab.service:', state: 'active (running)' },
  { out: '  incidents  57 logged, 22 root-caused' },
  { out: '  changes    diff-reviewed, auto-rollback' },
];

export const panels = [
  { label: 'VLANS ISOLATED', value: '3', sub: 'management · wifi · lab' },
  { label: 'PROXMOX NODES', value: '2', sub: 'clustered, quorate' },
  { label: 'ALERT RULES', spark: true, sub: '8 rules, routed by severity' },
  { label: 'IDENTITY', word: 'FreeIPA', sub: 'LDAP · Kerberos · DNS · CA' },
];
