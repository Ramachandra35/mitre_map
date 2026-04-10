export interface Procedure {
  title: string;
  description: string;
}

export interface Technique {
  id: string;
  name: string;
  code: string;
  procedures: Procedure[];
}

export interface Tactic {
  id: string;
  name: string;
  code: string;
  description: string;
  techniques: Technique[];
  color: string;
}

export const attackData: Tactic[] = [
  {
    id: "reconnaissance",
    name: "Reconnaissance",
    code: "TA0043",
    description: "Techniques used to gather information about targets",
    color: "#6366f1",
    techniques: [
      {
        id: "active-scanning",
        name: "Active Scanning",
        code: "T1595",
        procedures: [
          {
            title: "Scan web endpoints",
            description: "Identify exposed services and endpoints"
          },
          {
            title: "Identify /login/upgradeaction",
            description: "Discover weak security rules in API endpoints"
          },
          {
            title: "Observe response behavior",
            description: "Analyze server responses for vulnerabilities"
          }
        ]
      }
    ]
  },
  {
    id: "initial-access",
    name: "Initial Access",
    code: "TA0001",
    description: "Techniques used to gain initial entry into target systems",
    color: "#ec4899",
    techniques: [
      {
        id: "exploit-public-app",
        name: "Exploit Public-Facing Application",
        code: "T1190",
        procedures: [
          {
            title: "Identify exposed TinyURL service",
            description: "Locate publicly accessible services"
          },
          {
            title: "Discover weak security rule",
            description: "Find misconfigurations in access controls"
          },
          {
            title: "Target exposed API endpoint",
            description: "Exploit vulnerable endpoints for entry"
          }
        ]
      }
    ]
  },
  {
    id: "defense-evasion",
    name: "Defense Evasion",
    code: "TA0005",
    description: "Techniques used to avoid or defeat defensive measures",
    color: "#f59e0b",
    techniques: [
      {
        id: "masquerading",
        name: "Masquerading (Path Manipulation)",
        code: "T1036",
        procedures: [
          {
            title: "Use //login//upgradeaction",
            description: "Manipulate path to bypass exact match rules"
          },
          {
            title: "Avoid exact match security rule",
            description: "Exploit regex and pattern matching gaps"
          },
          {
            title: "Bypass role-based access control",
            description: "Circumvent RBAC protections through obfuscation"
          }
        ]
      },
      {
        id: "obfuscation",
        name: "Obfuscated/Encoded Payload",
        code: "T1027",
        procedures: [
          {
            title: "Use URL encoding (%0A, %2F)",
            description: "Encode payloads to evade detection"
          },
          {
            title: "Hide command injection payload",
            description: "Obfuscate malicious commands"
          }
        ]
      }
    ]
  },
  {
    id: "execution",
    name: "Execution",
    code: "TA0002",
    description: "Techniques used to execute code or commands",
    color: "#f97316",
    techniques: [
      {
        id: "command-injection",
        name: "Command and Scripting Interpreter",
        code: "T1059",
        procedures: [
          {
            title: "Inject payload via clusterIP parameter",
            description: "Execute through vulnerable parameters"
          },
          {
            title: "Trigger SASshUtil.java execute()",
            description: "Invoke vulnerable Java methods"
          },
          {
            title: "Execute system-level commands",
            description: "Run arbitrary commands with inherited privileges"
          }
        ]
      }
    ]
  },
  {
    id: "privilege-escalation",
    name: "Privilege Escalation",
    code: "TA0004",
    description: "Techniques to gain higher-level permissions",
    color: "#ef4444",
    techniques: [
      {
        id: "valid-accounts",
        name: "Valid Accounts / Privileged Context",
        code: "T1078",
        procedures: [
          {
            title: "Access admin endpoint (/login/upgradeaction)",
            description: "Access administrative interfaces"
          },
          {
            title: "Inherit elevated privileges",
            description: "Obtain higher permissions through context exploitation"
          },
          {
            title: "Execute high-privileged operations",
            description: "Perform actions requiring elevated access"
          }
        ]
      }
    ]
  },
  {
    id: "command-control",
    name: "Command & Control",
    code: "TA0011",
    description: "Techniques to maintain persistent communication",
    color: "#06b6d4",
    techniques: [
      {
        id: "app-layer-protocol",
        name: "Application Layer Protocol (HTTP)",
        code: "T1071",
        procedures: [
          {
            title: "Use curl to attacker domain",
            description: "Establish outbound communication channel"
          },
          {
            title: "Send request over HTTP/HTTPS",
            description: "Leverage standard protocols for evasion"
          },
          {
            title: "Maintain communication channel",
            description: "Keep persistent connection with C2 server"
          }
        ]
      }
    ]
  },
  {
    id: "exfiltration",
    name: "Exfiltration",
    code: "TA0010",
    description: "Techniques to extract data from target systems",
    color: "#8b5cf6",
    techniques: [
      {
        id: "exfil-c2",
        name: "Exfiltration Over C2 Channel",
        code: "T1041",
        procedures: [
          {
            title: "Extract command output (whoami)",
            description: "Collect sensitive data from executed commands"
          },
          {
            title: "Send via HTTP request body",
            description: "Transmit data through standard HTTP requests"
          },
          {
            title: "Deliver data to attacker server",
            description: "Exfiltrate data to external infrastructure"
          }
        ]
      }
    ]
  },
  {
    id: "impact",
    name: "Impact",
    code: "TA0040",
    description: "Techniques to degrade or disrupt systems",
    color: "#dc2626",
    techniques: [
      {
        id: "system-impact",
        name: "System Compromise & Resource Abuse",
        code: "T1496/T1489",
        procedures: [
          {
            title: "Potential system compromise",
            description: "Full system takeover and control"
          },
          {
            title: "Database access",
            description: "Unauthorized access to sensitive data stores"
          },
          {
            title: "Service abuse or disruption",
            description: "Disable or degrade critical services"
          },
          {
            title: "Full environment takeover risk",
            description: "Complete infrastructure compromise"
          }
        ]
      }
    ]
  }
];
