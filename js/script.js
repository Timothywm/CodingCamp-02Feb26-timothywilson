const DEFAULT_CHECKS = [
  {
    id: "WSTG-INFO-02",
    category: "Information Gathering",
    title: "Fingerprint Web Server & Tech Stack",
    desc: "Inspect HTTP response headers (Server, X-Powered-By), error pages, and Wappalyzer fingerprints for version disclosure.",
    status: "Pending",
    severity: "Low",
    notes: ""
  },
  {
    id: "WSTG-INFO-05",
    category: "Information Gathering",
    title: "Review Webpage Content & Sensitive Comments",
    desc: "Inspect HTML source, JS bundles, and source maps for hardcoded API keys, internal endpoints, or debug flags.",
    status: "Pending",
    severity: "Medium",
    notes: ""
  },
  {
    id: "WSTG-ATHN-01",
    category: "Authentication & Session",
    title: "Credentials Transported over Encrypted Channel",
    desc: "Verify login, registration, and password reset endpoints enforce HTTPS with HSTS enabled.",
    status: "Pending",
    severity: "High",
    notes: ""
  },
  {
    id: "WSTG-ATHN-03",
    category: "Authentication & Session",
    title: "Account Enumeration & Guessable User Accounts",
    desc: "Compare login and password recovery responses/timings for valid vs. invalid usernames or emails.",
    status: "Pending",
    severity: "Medium",
    notes: ""
  },
  {
    id: "WSTG-SESS-02",
    category: "Authentication & Session",
    title: "Cookie Attributes (HttpOnly, Secure, SameSite)",
    desc: "Verify session tokens cannot be accessed via document.cookie and are restricted to HTTPS.",
    status: "Pending",
    severity: "Medium",
    notes: ""
  },
  {
    id: "WSTG-ATHZ-04",
    category: "Access Control (IDOR)",
    title: "Insecure Direct Object References (IDOR)",
    desc: "Test horizontal/vertical privilege escalation by tampering with object IDs, UUIDs, or user parameters across two test accounts.",
    status: "Pending",
    severity: "Critical",
    notes: ""
  },
  {
    id: "WSTG-ATHZ-02",
    category: "Access Control (IDOR)",
    title: "Bypassing Authorization Schema & Forced Browsing",
    desc: "Attempt direct access to admin endpoints or API routes using low-privileged or unauthenticated sessions.",
    status: "Pending",
    severity: "High",
    notes: ""
  },
  {
    id: "WSTG-INPV-05",
    category: "Input Validation (SQLi/XSS)",
    title: "SQL Injection (Error, Union, & Boolean-Based)",
    desc: "Test query parameters, JSON bodies, and headers for SQL syntax errors, logic bypasses, and parameterized query enforcement.",
    status: "Pending",
    severity: "Critical",
    notes: ""
  },
  {
    id: "WSTG-INPV-01",
    category: "Input Validation (SQLi/XSS)",
    title: "Reflected & Stored Cross-Site Scripting (XSS)",
    desc: "Test input reflection and persistence contexts for unescaped HTML/JS execution and output encoding.",
    status: "Pending",
    severity: "High",
    notes: ""
  },
  {
    id: "WSTG-CONF-07",
    category: "Security Misconfiguration",
    title: "HTTP Security Headers (CSP, X-Frame-Options, CORS)",
    desc: "Audit Content-Security-Policy, X-Content-Type-Options, Clickjacking protection, and overly permissive Access-Control-Allow-Origin.",
    status: "Pending",
    severity: "Medium",
    notes: ""
  }
];

const STORAGE_KEY = "owasp_wstg_checklist_v1";

let state = loadState();

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return {
    meta: {
      target: "",
      assessor: "Timothy Wilson Marthen",
      date: new Date().toISOString().split("T")[0]
    },
    checks: structuredClone(DEFAULT_CHECKS)
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateStats();
}

// DOM Elements
const targetInput = document.getElementById("targetName");
const assessorInput = document.getElementById("assessorName");
const dateInput = document.getElementById("auditDate");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");
const checklistContainer = document.getElementById("checklistContainer");

function init() {
  targetInput.value = state.meta.target;
  assessorInput.value = state.meta.assessor;
  dateInput.value = state.meta.date;

  [targetInput, assessorInput, dateInput].forEach((el) => {
    el.addEventListener("input", () => {
      state.meta.target = targetInput.value;
      state.meta.assessor = assessorInput.value;
      state.meta.date = dateInput.value;
      saveState();
    });
  });

  populateCategoryFilter();
  renderChecklist();
  updateStats();
}

function populateCategoryFilter() {
  const categories = [...new Set(state.checks.map((c) => c.category))];
  categoryFilter.innerHTML = `<option value="ALL">All Categories</option>`;
  categories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categoryFilter.appendChild(opt);
  });
}

function renderChecklist() {
  const query = searchInput.value.toLowerCase();
  const catVal = categoryFilter.value;
  const statusVal = statusFilter.value;

  const filtered = state.checks.filter((item) => {
    const matchesSearch =
      item.id.toLowerCase().includes(query) ||
      item.title.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.notes.toLowerCase().includes(query);
    const matchesCat = catVal === "ALL" || item.category === catVal;
    const matchesStatus = statusVal === "ALL" || item.status === statusVal;
    return matchesSearch && matchesCat && matchesStatus;
  });

  checklistContainer.innerHTML = "";

  if (filtered.length === 0) {
    checklistContainer.innerHTML = `<div class="card"><p class="check-desc">No security checks match the current filter.</p></div>`;
    return;
  }

  filtered.forEach((item) => {
    const statusClass = item.status === "N/A" ? "status-NA" : `status-${item.status}`;
    const card = document.createElement("div");
    card.className = `check-item ${statusClass}`;

    card.innerHTML = `
      <div class="check-top">
        <div>
          <div class="check-meta">
            <span class="wstg-id">${item.id}</span>
            <span class="cat-tag">${item.category}</span>
          </div>
          <div class="check-title">${item.title}</div>
          <p class="check-desc">${item.desc}</p>
        </div>
        <div class="check-controls">
          <select data-id="${item.id}" class="severity-select" aria-label="Severity">
            <option value="Critical" ${item.severity === "Critical" ? "selected" : ""}>Critical</option>
            <option value="High" ${item.severity === "High" ? "selected" : ""}>High</option>
            <option value="Medium" ${item.severity === "Medium" ? "selected" : ""}>Medium</option>
            <option value="Low" ${item.severity === "Low" ? "selected" : ""}>Low</option>
            <option value="Info" ${item.severity === "Info" ? "selected" : ""}>Info</option>
          </select>
          <select data-id="${item.id}" class="status-select" aria-label="Status">
            <option value="Pending" ${item.status === "Pending" ? "selected" : ""}>Pending</option>
            <option value="Pass" ${item.status === "Pass" ? "selected" : ""}>Pass</option>
            <option value="Fail" ${item.status === "Fail" ? "selected" : ""}>Fail (Vulnerable)</option>
            <option value="N/A" ${item.status === "N/A" ? "selected" : ""}>N/A</option>
          </select>
        </div>
      </div>
      <textarea
        data-id="${item.id}"
        class="notes-input"
        placeholder="Auditor notes, affected endpoint, payload PoC, or remediation recommendation..."
      >${item.notes}</textarea>
    `;

    checklistContainer.appendChild(card);
  });

  // Bind dynamic listeners
  document.querySelectorAll(".status-select").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const check = state.checks.find((c) => c.id === e.target.dataset.id);
      if (check) {
        check.status = e.target.value;
        saveState();
        renderChecklist();
      }
    });
  });

  document.querySelectorAll(".severity-select").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const check = state.checks.find((c) => c.id === e.target.dataset.id);
      if (check) {
        check.severity = e.target.value;
        saveState();
      }
    });
  });

  document.querySelectorAll(".notes-input").forEach((txt) => {
    txt.addEventListener("input", (e) => {
      const check = state.checks.find((c) => c.id === e.target.dataset.id);
      if (check) {
        check.notes = e.target.value;
        saveState();
      }
    });
  });
}

function updateStats() {
  const total = state.checks.length;
  const completed = state.checks.filter((c) => c.status !== "Pending").length;
  const passed = state.checks.filter((c) => c.status === "Pass").length;
  const failed = state.checks.filter((c) => c.status === "Fail").length;
  const highRisk = state.checks.filter(
    (c) => c.status === "Fail" && (c.severity === "Critical" || c.severity === "High")
  ).length;

  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("progressStat").textContent = `${pct}% (${completed}/${total})`;
  document.getElementById("progressFill").style.width = `${pct}%`;
  document.getElementById("passStat").textContent = passed;
  document.getElementById("failStat").textContent = failed;
  document.getElementById("highRiskStat").textContent = highRisk;
}

// Filters
[searchInput, categoryFilter, statusFilter].forEach((el) => {
  el.addEventListener("input", renderChecklist);
  el.addEventListener("change", renderChecklist);
});

// Custom Check Form
const customFormCard = document.getElementById("customFormCard");
document.getElementById("toggleCustomFormBtn").addEventListener("click", () => {
  customFormCard.classList.toggle("hidden");
});

document.getElementById("customCheckForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("customId").value.trim().toUpperCase();
  const category = document.getElementById("customCategory").value;
  const title = document.getElementById("customTitle").value.trim();
  const desc = document.getElementById("customDesc").value.trim();

  if (!id || !title) return;

  state.checks.push({
    id,
    category,
    title,
    desc,
    status: "Pending",
    severity: "Medium",
    notes: ""
  });

  saveState();
  populateCategoryFilter();
  renderChecklist();
  e.target.reset();
  customFormCard.classList.add("hidden");
});

// Export Markdown Report
document.getElementById("exportMdBtn").addEventListener("click", () => {
  const target = state.meta.target || "Unspecified Target";
  const assessor = state.meta.assessor || "Timothy Wilson Marthen";
  const date = state.meta.date || new Date().toISOString().split("T")[0];

  const findings = state.checks.filter((c) => c.status === "Fail");

  let md = `# Web Application Security Assessment Report\n\n`;
  md += `- **Target Scope:** ${target}\n`;
  md += `- **Assessor:** ${assessor}\n`;
  md += `- **Date:** ${date}\n`;
  md += `- **Methodology:** OWASP Web Security Testing Guide (WSTG v4.2)\n\n`;
  md += `## Executive Summary\n`;
  md += `- **Total Controls Evaluated:** ${state.checks.filter((c) => c.status !== "Pending").length} / ${state.checks.length}\n`;
  md += `- **Total Vulnerabilities Identified:** ${findings.length}\n\n`;

  md += `## Detailed Checklist & Findings\n\n`;
  md += `| WSTG ID | Category | Test Case | Status | Severity | Auditor Notes |\n`;
  md += `| :--- | :--- | :--- | :--- | :--- | :--- |\n`;

  state.checks.forEach((c) => {
    const cleanNotes = (c.notes || "-").replace(/\n/g, " ");
    md += `| ${c.id} | ${c.category} | ${c.title} | **${c.status}** | ${c.severity} | ${cleanNotes} |\n`;
  });

  downloadFile(`owasp-audit-report-${date}.md`, md, "text/markdown");
});

// Export JSON
document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const date = state.meta.date || "report";
  downloadFile(
    `owasp-checklist-${date}.json`,
    JSON.stringify(state, null, 2),
    "application/json"
  );
});

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// Reset
document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm("Reset all checklist statuses, notes, and custom checks to default?")) {
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    init();
  }
});

init();
