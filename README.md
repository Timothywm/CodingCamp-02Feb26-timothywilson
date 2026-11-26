# OWASP WSTG v4.2 Pentest & GRC Audit Checklist

An interactive, client-side web security assessment tracker built around the **OWASP Web Security Testing Guide (WSTG v4.2)** framework. Designed for Application Security (AppSec) testers and Governance, Risk, and Compliance (GRC) practitioners to standardize security testing, log proof-of-concept notes, and generate structured audit reports.

## Key Features
- **OWASP WSTG v4.2 Coverage:** Pre-loaded security controls across Information Gathering, Authentication, Session Management, Access Control (IDOR), Input Validation (SQLi/XSS), and Security Misconfiguration.
- **Live Progress & Risk Metrics:** Real-time calculation of completion percentage, passed controls, identified vulnerabilities, and Critical/High risk findings.
- **Custom Test Case Builder:** Dynamically add engagement-specific security test cases.
- **Client-Side Persistence:** Automatically saves engagement metadata, statuses, and auditor notes in browser `localStorage`.
- **One-Click Report Export:** Generates ready-to-use **Markdown (`.md`)** audit report tables and raw **JSON** backups for GRC documentation.

## Project Structure
```text
owasp-pentest-checklist/
├── index.html       # Main dashboard and checklist interface
├── css/
│   └── style.css    # Dark-mode responsive UI styling
└── js/
    └── script.js    # State management, filtering, and Markdown/JSON report generator 
```
## How to Use
1. Clone or download this repository and open `index.html` in any modern web browser.
2. Enter the **Target Application / Scope**, **Lead Assessor**, and **Assessment Date**.
3. Evaluate each WSTG control, update its status (`Pass`, `Fail`, `N/A`), set the severity level, and log PoC details in the notes field.
4. Click **Export Markdown Report** to download a formatted security assessment summary.
