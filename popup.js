const scanBtn      = document.getElementById("scanBtn");
const urlEl        = document.getElementById("url");
const idleState    = document.getElementById("idleState");
const scanningState = document.getElementById("scanningState");
const resultState  = document.getElementById("resultState");
const riskBadgeWrap = document.getElementById("riskBadgeWrap");
const riskIcon     = document.getElementById("riskIcon");
const riskLevel    = document.getElementById("riskLevel");
const scoreArc     = document.getElementById("scoreArc");
const scoreNum     = document.getElementById("scoreNum");
const reasonsList  = document.getElementById("reasonsList");
const reasonsWrap  = document.querySelector(".reasons-wrap");

const ICONS = { HIGH: "🚨", MEDIUM: "⚠️", LOW: "✅" };
const LABELS = { HIGH: "High Risk", MEDIUM: "Medium Risk", LOW: "Low Risk" };
const ARC_CIRC = 138.2;

function show(el)  { el.classList.remove("hidden"); }
function hide(el)  { el.classList.add("hidden"); }

function setRisk(risk, score) {
  const cls = risk.toLowerCase();

  [riskBadgeWrap, reasonsWrap].forEach(el => {
    el.classList.remove("high", "medium", "low");
    el.classList.add(cls);
  });

  riskIcon.textContent  = ICONS[risk] || "?";
  riskLevel.textContent = LABELS[risk] || risk;

  const offset = ARC_CIRC - (score / 100) * ARC_CIRC;
  scoreArc.style.transition = "stroke-dashoffset 1s cubic-bezier(0.22, 1, 0.36, 1)";
  scoreArc.style.strokeDashoffset = ARC_CIRC;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      scoreArc.style.strokeDashoffset = offset;
    });
  });

  let current = 0;
  const target = score;
  const step = () => {
    current = Math.min(current + Math.ceil(target / 40), target);
    scoreNum.textContent = current + "%";
    if (current < target) requestAnimationFrame(step);
  };
  setTimeout(step, 100);
}

const TAG_MAP = [
  { pattern: /https?/i,            label: "HTTPS",          type: "safe"    },
  { pattern: /ssl|tls|certif/i,    label: "SSL/TLS",        type: "safe"    },
  { pattern: /legit|known|trusted/i, label: "Trusted",      type: "safe"    },
  { pattern: /domain|broker|financ/i, label: "Known Domain", type: "safe"   },
  { pattern: /utm|tracking|param|marketing/i, label: "Tracking Params", type: "neutral" },
  { pattern: /typosquat|obfuscat|character/i, label: "No Typosquatting", type: "safe" },
  { pattern: /redirect/i,          label: "Redirect",       type: "warn"    },
  { pattern: /suspicious|phish|malicious/i, label: "Suspicious", type: "danger" },
  { pattern: /form|login|credential/i, label: "Login Form", type: "warn"    },
  { pattern: /ip address|raw ip/i, label: "Raw IP",         type: "danger"  },
  { pattern: /short|bit\.ly|tinyurl/i, label: "Shortener",  type: "warn"    },
  { pattern: /homoglyph|unicode/i, label: "Homoglyph",      type: "danger"  },
  { pattern: /free|prize|winner/i, label: "Bait Language",  type: "danger"  },
  { pattern: /punycode|xn--/i,     label: "Punycode",       type: "danger"  },
  { pattern: /subdomain/i,         label: "Subdomain",      type: "neutral" },
  { pattern: /port \d+|:\d{4}/i,   label: "Non-std Port",   type: "warn"    },
];

function extractTag(text) {
  for (const { pattern, label, type } of TAG_MAP) {
    if (pattern.test(text)) return { label, type };
  }
  return null;
}

function renderReasons(reasons) {
  reasonsList.innerHTML = "";
  reasons.forEach((r, i) => {
    const li = document.createElement("li");
    li.className = "reason-item";
    li.style.animationDelay = `${i * 80}ms`;

    const tag = extractTag(r);
    const tagHtml = tag
      ? `<span class="reason-tag tag-${tag.type}" style="animation-delay:${i * 80 + 120}ms">${tag.label}</span>`
      : "";

    li.innerHTML = `
      <span class="reason-dot"></span>
      <span class="reason-body">
        <span class="reason-text">${r}</span>
        ${tagHtml}
      </span>
    `;
    reasonsList.appendChild(li);
  });
}

scanBtn.addEventListener("click", async () => {
  scanBtn.disabled = true;

  hide(idleState);
  hide(resultState);
  show(scanningState);

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const url = tab.url;
  urlEl.textContent = url;

  try {
    const res = await fetch("http://localhost:3000/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: url }),
    });

    const data = await res.json();

    hide(scanningState);
    show(resultState);

    setRisk(data.risk, data.score);
    renderReasons(data.ai?.reasons || []);
  } catch (err) {
    hide(scanningState);
    show(idleState);
    urlEl.textContent = "Connection error — is the backend running?";
  } finally {
    scanBtn.disabled = false;
  }
});
