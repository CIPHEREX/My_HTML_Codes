from docx import Document
from docx.shared import Pt

doc = Document()

# Title
doc.add_heading('Week 5 — Privilege Escalation: Detailed Explanation', 0)
doc.add_paragraph('Phase 3 – Post-Exploitation').bold = True
doc.add_paragraph('Focus: Linux, Windows, and Active Directory privilege escalation concepts, tools, misconfigurations, and fixes.')
doc.add_paragraph('Use these techniques only in authorized labs, CTFs, or environments where you have explicit permission.')

# Section 1
doc.add_heading('1. What Is Privilege Escalation?', level=1)
doc.add_paragraph('Privilege escalation is the process of moving from a lower-privileged account to a higher-privileged one — for example:')
doc.add_paragraph('Normal Linux user → root', style='List Bullet')
doc.add_paragraph('Standard Windows user → Administrator or SYSTEM', style='List Bullet')
doc.add_paragraph('Domain user → Domain Admin', style='List Bullet')
doc.add_paragraph('Two main types:')
doc.add_paragraph('Vertical escalation — gain higher privileges on the same system (e.g., www-data → root).', style='List Bullet')
doc.add_paragraph('Horizontal escalation — access another user’s account at the same privilege level (e.g., User A → User B).', style='List Bullet')
doc.add_paragraph('The core idea: a system may be patched, but misconfigurations often allow a normal user to do more than intended. Week 5 is about finding those weaknesses and fixing them.')

# Section 2
doc.add_heading('2. Session 1 — Linux Privilege Escalation', level=1)
doc.add_heading('2.1 Users, Groups, and Root', level=2)
doc.add_paragraph('Linux uses numeric IDs:')
doc.add_paragraph('UID — user ID', style='List Bullet')
doc.add_paragraph('GID — group ID', style='List Bullet')
doc.add_paragraph('root usually has UID 0', style='List Bullet')
doc.add_paragraph('Useful commands: id, whoami, groups, cat /etc/passwd, sudo -l')
doc.add_paragraph('Key files: /etc/passwd, /etc/shadow, /etc/group, /etc/sudoers')

doc.add_heading('2.2 File Permissions', level=2)
doc.add_paragraph('Linux permissions are rwx for Owner, Group, and Others.')
doc.add_paragraph('Example: -rwsr-xr-x 1 root root 12345 /usr/bin/example')
doc.add_paragraph('Numeric permissions: 4=read, 2=write, 1=execute.')
doc.add_paragraph('Special bits: SUID (runs with file owner’s privileges), SGID (runs with file group’s privileges), Sticky bit (e.g., /tmp).')
doc.add_paragraph('Find SUID binaries: find / -perm -4000 -type f 2>/dev/null')
doc.add_paragraph('Find SGID binaries: find / -perm -2000 -type f 2>/dev/null')
doc.add_paragraph('Not every SUID binary is dangerous, but some can be abused. Tools like GTFOBins document known abuse cases for authorized testing.')

doc.add_heading('2.3 Sudo Misconfigurations', level=2)
doc.add_paragraph('sudo lets a user run commands as another user, often root. Check your sudo rights with: sudo -l')
doc.add_paragraph('Dangerous patterns: NOPASSWD on powerful commands, ability to run editors/shells/scripting languages as root, wildcards allowing command injection, writable scripts called by sudo rules.')
doc.add_paragraph('Example risk: if a user can run vim as root, they may be able to escape to a root shell. Sudo rules must be tightly scoped.')

doc.add_heading('2.4 Common Linux Misconfigurations', level=2)
doc.add_paragraph('Look for: weak file permissions, abusable SUID/SGID binaries, dangerous sudo rules, writable cron jobs running as root, PATH hijacking, writable service files, exposed credentials, kernel vulnerabilities, and misassigned Linux capabilities.')
doc.add_paragraph('Check cron: cat /etc/crontab; ls -la /etc/cron.*; crontab -l')
doc.add_paragraph('Check writable directories: find / -writable -type d 2>/dev/null')

doc.add_heading('2.5 Linux Tools', level=2)
doc.add_paragraph('LinPEAS — automated enumeration of common privilege-escalation paths.', style='List Bullet')
doc.add_paragraph('LinEnum — Linux enumeration script for users, permissions, services, cron, etc.', style='List Bullet')
doc.add_paragraph('pspy — monitors processes without root to spot cron jobs and scheduled commands.', style='List Bullet')
doc.add_paragraph('Lynis — security auditing and hardening tool.', style='List Bullet')

doc.add_heading('2.6 Linux Fix Checklist', level=2)
doc.add_paragraph('Remove unnecessary SUID/SGID bits', style='List Bullet')
doc.add_paragraph('Restrict sudo rules to exact commands and arguments', style='List Bullet')
doc.add_paragraph('Ensure cron scripts and service files are not writable by low-privileged users', style='List Bullet')
doc.add_paragraph('Use full paths in root-run scripts', style='List Bullet')
doc.add_paragraph('Patch the kernel and installed packages', style='List Bullet')
doc.add_paragraph('Remove credentials from world-readable files', style='List Bullet')
doc.add_paragraph('Audit capabilities with: getcap -r / 2>/dev/null', style='List Bullet')

# Section 3
doc.add_heading('3. Session 2 — Windows Privilege Escalation', level=1)
doc.add_heading('3.1 Windows Users, Groups, and Privileges', level=2)
doc.add_paragraph('Important accounts: Standard user, Administrator, SYSTEM (highest local account context), Service accounts.')
doc.add_paragraph('Useful commands: whoami, whoami /groups, whoami /priv, net user, net localgroup administrators')

doc.add_heading('3.2 Windows Services', level=2)
doc.add_paragraph('Windows services run in the background, often as SYSTEM or a privileged service account.')
doc.add_paragraph('Common weaknesses: unquoted service paths, weak service permissions, writable service binaries, weak folder permissions.')
doc.add_paragraph('Useful: sc qc <service>; accesschk.exe -uwcqv "Everyone" *')

doc.add_heading('3.3 UAC — User Account Control', level=2)
doc.add_paragraph('UAC prompts users before administrative actions. It is not a security boundary by itself, but it reduces accidental elevation.')
doc.add_paragraph('Defensively: keep UAC enabled, use standard user accounts for daily work, limit local administrator membership, monitor elevation events.')

doc.add_heading('3.4 Other Common Windows Misconfigurations', level=2)
doc.add_paragraph('AlwaysInstallElevated enabled — MSI packages may run with elevated privileges', style='List Bullet')
doc.add_paragraph('Weak permissions on scheduled tasks', style='List Bullet')
doc.add_paragraph('Writable registry autorun keys', style='List Bullet')
doc.add_paragraph('Credentials stored in files, scripts, or registry', style='List Bullet')
doc.add_paragraph('Token privileges such as SeImpersonate or SeAssignPrimaryToken', style='List Bullet')
doc.add_paragraph('Misconfigured folder permissions in Program Files or service directories', style='List Bullet')
doc.add_paragraph('Check token privileges: whoami /priv')

doc.add_heading('3.5 Windows Tools', level=2)
doc.add_paragraph('WinPEAS — automated Windows privilege-escalation enumeration.', style='List Bullet')
doc.add_paragraph('PowerUp — PowerShell script for common Windows misconfigurations.', style='List Bullet')
doc.add_paragraph('AccessChk — shows effective permissions on files, services, registry keys.', style='List Bullet')

doc.add_heading('3.6 Windows Fix Checklist', level=2)
doc.add_paragraph('Quote service paths correctly', style='List Bullet')
doc.add_paragraph('Restrict write access to service binaries and folders', style='List Bullet')
doc.add_paragraph('Remove unnecessary users from local Administrators', style='List Bullet')
doc.add_paragraph('Disable AlwaysInstallElevated', style='List Bullet')
doc.add_paragraph('Audit scheduled tasks and registry autoruns', style='List Bullet')
doc.add_paragraph('Apply least privilege to service accounts', style='List Bullet')
doc.add_paragraph('Keep UAC enabled and monitor elevation', style='List Bullet')

# Section 4
doc.add_heading('4. Session 3 — Active Directory', level=1)
doc.add_heading('4.1 What Is a Domain?', level=2)
doc.add_paragraph('An Active Directory domain is a centralized management boundary for users, computers, groups, and policies.')
doc.add_paragraph('Key components: Domain Controller (DC), LDAP, DNS, Organizational Units (OUs), Group Policy Objects (GPOs).')

doc.add_heading('4.2 Kerberos and NTLM', level=2)
doc.add_paragraph('Kerberos is the default AD authentication protocol: user authenticates to the KDC, receives a TGT, uses TGT to request TGS tickets for services.')
doc.add_paragraph('NTLM is an older challenge-response protocol still present in many environments. It is often targeted because captured hashes may be reused in some configurations.')
doc.add_paragraph('Security concepts: Kerberoasting, AS-REP roasting, Delegation.')

doc.add_heading('4.3 AD Permissions and Dangerous Relationships', level=2)
doc.add_paragraph('AD permissions are managed through ACLs and ACEs. Rights include: GenericAll, WriteDACL, WriteOwner, GenericWrite, ForceChangePassword, AddMember.')
doc.add_paragraph('Dangerous relationships occur when a low-privileged user can modify a privileged group, reset a privileged account’s password, or control a computer object.')
doc.add_paragraph('Group nesting matters: a user may not look privileged, but may be nested into a group that leads to Domain Admin.')

doc.add_heading('4.4 AD Tools', level=2)
doc.add_paragraph('BloodHound — maps AD relationships and attack paths.', style='List Bullet')
doc.add_paragraph('Impacket — Python toolkit for AD and network protocols.', style='List Bullet')
doc.add_paragraph('LDAPSearch — queries LDAP directory data.', style='List Bullet')
doc.add_paragraph('NetExec — network service enumeration and authentication testing.', style='List Bullet')

doc.add_heading('4.5 AD Fix Checklist', level=2)
doc.add_paragraph('Remove unnecessary privileged group memberships', style='List Bullet')
doc.add_paragraph('Audit ACLs on privileged users, groups, and OUs', style='List Bullet')
doc.add_paragraph('Protect Tier 0 assets — DCs, Domain Admins, Enterprise Admins', style='List Bullet')
doc.add_paragraph('Disable Kerberos pre-authentication weaknesses where possible', style='List Bullet')
doc.add_paragraph('Use strong service account passwords and managed service accounts', style='List Bullet')
doc.add_paragraph('Apply least privilege to delegation', style='List Bullet')
doc.add_paragraph('Monitor BloodHound-style paths and remediate them', style='List Bullet')
doc.add_paragraph('Enforce tiered administration', style='List Bullet')

# Section 5
doc.add_heading('5. What You Should Understand by the End of Week 5', level=1)
doc.add_paragraph('Normal user vs administrator — the difference is not just a label; it is a set of permissions, tokens, group memberships, and access rights.', style='List Number')
doc.add_paragraph('Linux permissions — UID/GID, rwx, SUID/SGID, sudo, cron, and common misconfigurations.', style='List Number')
doc.add_paragraph('Windows permissions — local groups, services, UAC, token privileges, and service misconfigurations.', style='List Number')
doc.add_paragraph('Active Directory — domains, DCs, Kerberos/NTLM, GPOs, ACLs, and dangerous permission relationships.', style='List Number')
doc.add_paragraph('Identification and fixing — enumeration is only half the job; the report must explain risk and remediation.', style='List Number')

# Section 6
doc.add_heading('6. Weekly Assignment Plan', level=1)
doc.add_paragraph('Your assignment:')
doc.add_paragraph('Two Linux privilege-escalation lab write-ups', style='List Number')
doc.add_paragraph('One Windows privilege-escalation lab write-up', style='List Number')
doc.add_paragraph('One BloodHound attack-path analysis with recommended fixes', style='List Number')
doc.add_paragraph('Use this write-up template for each lab:')
doc.add_paragraph('Lab Title\n1. Objective\n2. Environment\n3. Enumeration\n4. Vulnerability / Misconfiguration\n5. Exploitation / Validation\n6. Impact\n7. Remediation\n8. Lessons Learned')
doc.add_paragraph('For the BloodHound analysis, include: starting user, target privileged group/account, the path BloodHound found, why each edge matters, the exact AD permission or group membership to change, recommended remediation and verification step.')

# Section 7
doc.add_heading('7. How to Turn This Into a PDF or .docx', level=1)
doc.add_paragraph('To create a PDF: use File → Export/Download → PDF in Word or Google Docs, or print to PDF.')
doc.add_paragraph('To create a .docx: use File → Save As (or Download → Microsoft Word .docx) and choose Word Document (.docx).')

doc.save('Week5_Privilege_Escalation.docx')
print('Saved Week5_Privilege_Escalation.docx')