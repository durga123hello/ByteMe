/************ Role-based guides (content) ************/
const ROLE_GUIDES = {
  students: {
    title: "Students",
    tips: [
      "Verify sender address: real companies don’t use @gmail for HR.",
      "Hover links: internship portals use official domains (careers.company.com).",
      "Don’t pay deposits, ‘verification fees’, or buy gift cards for jobs.",
      "Attachments: avoid .zip/.exe; ask for PDF or view in Drive.",
      "Check urgency/red flags: “today only”, “account closure”, “final warning”."
    ]
  },
  professionals: {
    title: "Working Professionals",
    tips: [
      "CEO/Invoice fraud: always confirm payment changes via a second channel.",
      "Look-alike domains: rnicrosoft.com ≠ microsoft.com (swap of ‘m’/‘rn’).",
      "Enable 2FA on mail + payroll + expense tools.",
      "Never approve MFA/2FA prompts you didn’t initiate.",
      "Report suspicious emails to IT instead of forwarding externally."
    ]
  },
  homemakers: {
    title: "Homemakers",
    tips: [
      "Ultra-cheap offers on new sites? Prefer known marketplaces & COD.",
      "Never share OTP/CVV; support reps never ask for them.",
      "Don’t install remote apps (AnyDesk/TeamViewer) for shopping refunds.",
      "WhatsApp ‘lucky draw/prize’ links → ignore/block.",
      "Use return policies; read seller ratings before ordering."
    ]
  },
  seniors: {
    title: "Senior Citizens",
    tips: [
      "Banks/government NEVER ask OTP, PIN, or to ‘share screen’.",
      "Block unknown callers asking for KYC/UPI updates.",
      "Reject UPI ‘Collect’ requests you didn’t start.",
      "Keep phone locked; don’t share unlock code.",
      "When unsure, call a family member or bank official you trust."
    ]
  },
  rural: {
    title: "Rural Users",
    tips: [
      "KYC/ SIM update calls → visit official store or bank; don’t do on call.",
      "Avoid “loan in 5 minutes” apps; check RBI/official sites first.",
      "Do mobile recharges/payments only on known apps (UPI/bank).",
      "Ignore links promising subsidies/prizes via random forms.",
      "Keep your number private at shops; don’t reveal OTP to anyone."
    ]
  }
};

/************ Render role guides ************/
function renderRoleGuides(mountId = "role-guides") {
  const root = document.getElementById(mountId);
  if (!root) return;
  root.innerHTML = `
    <h2>Role-based Safety Guides</h2>
    <div class="role-tabs">
      ${Object.keys(ROLE_GUIDES).map(k => `<button class="role-tab" data-role="${k}">${ROLE_GUIDES[k].title}</button>`).join("")}
    </div>
    <div id="role-content" class="role-content"></div>
  `;
  const content = document.getElementById("role-content");
  const setRole = (key) => {
    const g = ROLE_GUIDES[key];
    content.innerHTML = `
      <h3>${g.title}</h3>
      <ul>${g.tips.map(t => `<li>${t}</li>`).join("")}</ul>
    `;
  };
  // default
  setRole("students");
  root.querySelectorAll(".role-tab").forEach(btn => {
    btn.addEventListener("click", () => setRole(btn.dataset.role));
  });
}

/************ Digital Safety Checklist ************/
const CHECKLIST_ITEMS = [
  "Enable 2-Factor Authentication (2FA) on email & UPI apps",
  "Never share OTP, PIN, CVV, or card images",
  "Use strong, unique passwords (use a password manager if possible)",
  "Check sender email/domain before clicking links",
  "Keep device OS & apps updated (auto-update ON)",
  "Review app permissions; uninstall unknown apps",
  "Lock SIM with a SIM PIN; disable call/SMS forwarding"
];

function renderChecklist(mountId = "safety-checklist") {
  const root = document.getElementById(mountId);
  if (!root) return;
  const KEY = "digital-safety-checklist";
  const saved = JSON.parse(localStorage.getItem(KEY) || "{}");

  root.innerHTML = `
    <h2>My Digital Safety Checklist</h2>
    <div id="checklist"></div>
    <button id="resetChecklist" type="button">Reset</button>
  `;

  const list = document.getElementById("checklist");
  list.innerHTML = CHECKLIST_ITEMS.map((item, idx) => {
    const checked = saved[idx] ? "checked" : "";
    return `
      <label style="display:block;margin:.5rem 0;">
        <input type="checkbox" data-idx="${idx}" ${checked}/> ${item}
      </label>
    `;
  }).join("");

  list.addEventListener("change", (e) => {
    if (e.target.matches("input[type=checkbox][data-idx]")) {
      const idx = e.target.getAttribute("data-idx");
      saved[idx] = e.target.checked;
      localStorage.setItem(KEY, JSON.stringify(saved));
    }
  });

  document.getElementById("resetChecklist").onclick = () => {
    localStorage.removeItem(KEY);
    renderChecklist(mountId);
  };
}

/************ Website safety tools ************/
function bindSiteCheckers() {
  const urlInput = document.getElementById("urlToCheck");
  const sbBtn = document.getElementById("checkSafeBrowsing");
  const vtBtn = document.getElementById("checkVirusTotal");
  if (!urlInput || !sbBtn || !vtBtn) return;

  sbBtn.onclick = () => {
    const url = urlInput.value.trim();
    if (!url) return alert("Enter a URL first.");
    window.open(
      `https://transparencyreport.google.com/safe-browsing/search?url=${encodeURIComponent(url)}`,
      "_blank"
    );
  };

  vtBtn.onclick = () => {
    const url = urlInput.value.trim();
    if (!url) return alert("Enter a URL first.");
    window.open(
      `https://www.virustotal.com/gui/search/${encodeURIComponent(url)}`,
      "_blank"
    );
  };
}

/************ HIBP (demo simulation) ************/
const DEMO_BREACH_DB = {
  "demo@demo.com": ["LinkedIn", "Canva", "Zomato"],
  "test@example.com": ["Adobe"]
};

function setupHibpDemo() {
  const form = document.getElementById("hibpForm");
  const input = document.getElementById("hibpEmail");
  const result = document.getElementById("hibpResult");
  if (!form || !input || !result) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = input.value.trim().toLowerCase();
    const breaches = DEMO_BREACH_DB[email] || [];
    if (breaches.length) {
      result.innerHTML = `<p>⚠️ Found in breaches: ${breaches.join(", ")}. Change passwords & enable 2FA.</p>`;
    } else {
      result.innerHTML = `<p>✅ No known breaches for this demo. Still rotate passwords & enable 2FA.</p>`;
    }
  });
}

/************ Boot ************/
document.addEventListener("DOMContentLoaded", () => {
  renderRoleGuides();
  renderChecklist();
  bindSiteCheckers();
  setupHibpDemo(); // using demo mode
});
