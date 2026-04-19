(async () => {
  const url = window.location.href;

  let data;
  try {
    const res = await fetch("http://localhost:3000/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: url }),
    });
    data = await res.json();
  } catch {
    return;
  }

  const risk = data.risk || "LOW";
  const score = data.score || 0;

  const COLORS = {
    HIGH:   { bg: "#fdf0ef", border: "#f5c4c1", text: "#c0392b", dot: "#c0392b" },
    MEDIUM: { bg: "#fdf6ed", border: "#f0d5a0", text: "#c87a1a", dot: "#c87a1a" },
    LOW:    { bg: "#edf7f1", border: "#a8d9bc", text: "#2e7d52", dot: "#2e7d52" },
  };
  const ICONS = { HIGH: "🚨", MEDIUM: "⚠️", LOW: "✅" };

  const c = COLORS[risk] || COLORS.LOW;

  const banner = document.createElement("div");
  banner.setAttribute("id", "phishguard-banner");
  banner.style.cssText = `
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 2147483647;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 18px;
    background: ${c.bg};
    border-bottom: 1.5px solid ${c.border};
    font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif;
    font-size: 13px;
    color: ${c.text};
    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
    transform: translateY(-100%);
    transition: transform 0.4s cubic-bezier(0.22,1,0.36,1);
  `;

  const pill = document.createElement("span");
  pill.style.cssText = `
    display: inline-flex;
    align-items: center;
    gap: 5px;
    background: ${c.text}18;
    border: 1px solid ${c.border};
    border-radius: 20px;
    padding: 2px 10px 2px 6px;
    font-weight: 700;
    font-size: 11px;
    letter-spacing: 0.3px;
  `;
  pill.innerHTML = `${ICONS[risk]} ${risk} RISK`;

  const scoreSpan = document.createElement("span");
  scoreSpan.style.cssText = `font-weight: 500; opacity: 0.75; font-size: 12px;`;
  scoreSpan.textContent = `${score}% threat score`;

  const flex = document.createElement("span");
  flex.style.cssText = "flex:1;";

  const closeBtn = document.createElement("button");
  closeBtn.style.cssText = `
    background: none;
    border: none;
    cursor: pointer;
    font-size: 16px;
    color: ${c.text};
    opacity: 0.5;
    padding: 0;
    line-height: 1;
    transition: opacity 0.15s;
  `;
  closeBtn.textContent = "×";
  closeBtn.onmouseenter = () => (closeBtn.style.opacity = "1");
  closeBtn.onmouseleave = () => (closeBtn.style.opacity = "0.5");
  closeBtn.onclick = () => {
    banner.style.transform = "translateY(-100%)";
    setTimeout(() => banner.remove(), 400);
  };

  banner.appendChild(pill);
  banner.appendChild(scoreSpan);
  banner.appendChild(flex);
  banner.appendChild(closeBtn);
  document.documentElement.insertBefore(banner, document.documentElement.firstChild);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      banner.style.transform = "translateY(0)";
    });
  });
})();
