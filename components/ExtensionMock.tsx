"use client";

const RISK_CONFIG = {
  HIGH: {
    bg: "bg-red-50",
    border: "border-red-200",
    badge: "bg-red-100 text-red-700 border border-red-200",
    icon: "bg-red-500",
    bar: "bg-red-500",
    label: "HIGH RISK",
    dot: "bg-red-500",
    glow: "shadow-red-100",
  },
  MEDIUM: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    badge: "bg-amber-100 text-amber-700 border border-amber-200",
    icon: "bg-amber-500",
    bar: "bg-amber-500",
    label: "MEDIUM RISK",
    dot: "bg-amber-500",
    glow: "shadow-amber-100",
  },
  LOW: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    badge: "bg-emerald-100 text-emerald-700 border border-emerald-200",
    icon: "bg-emerald-500",
    bar: "bg-emerald-500",
    label: "LOW RISK",
    dot: "bg-emerald-500",
    glow: "shadow-emerald-100",
  },
};

function ScoreBar({ score, risk }: { score: number; risk: string }) {
  const cfg = RISK_CONFIG[risk as keyof typeof RISK_CONFIG] ?? RISK_CONFIG.LOW;
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Threat Score</span>
        <span className="text-[11px] font-bold text-gray-700">{score}%</span>
      </div>
      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${cfg.bar}`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

function StatusDot({ risk }: { risk: string }) {
  const cfg = RISK_CONFIG[risk as keyof typeof RISK_CONFIG] ?? RISK_CONFIG.LOW;
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-50 ${cfg.dot}`} />
      <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${cfg.dot}`} />
    </span>
  );
}

export default function ExtensionMock({ result }: any) {
  const risk: keyof typeof RISK_CONFIG = result?.finalRisk ?? result?.risk ?? "LOW";
  const score = result?.finalScore ?? result?.score ?? 0;
  const reasons: string[] = result?.ai?.reasons ?? [];
  const isPhishing = result?.ai?.isPhishing ?? false;
  const cfg = RISK_CONFIG[risk] ?? RISK_CONFIG.LOW;

  return (
    <div
      className={`w-75 rounded-2xl border shadow-xl overflow-hidden font-sans ${cfg.glow} ${result ? cfg.border : "border-gray-200"}`}
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-linear-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-sm">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="text-sm font-bold text-gray-800 tracking-tight">PhishGuard</span>
        </div>
        <div className="flex items-center gap-1.5">
          {result && <StatusDot risk={risk} />}
          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
            {result ? "Active" : "Ready"}
          </span>
        </div>
      </div>

      {/* Scanned URL */}
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center gap-2">
        <svg className="w-3 h-3 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
        <span className="text-[11px] text-gray-500 truncate font-mono">amazon-deals-free.click</span>
      </div>

      {/* Body */}
      <div className={`px-4 py-4 flex flex-col gap-3 ${result ? cfg.bg : "bg-white"}`}>
        {result ? (
          <>
            {/* Risk badge */}
            <div className="flex items-center justify-between">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide ${cfg.badge}`}>
                {risk === "HIGH" && (
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                )}
                {risk === "MEDIUM" && (
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                )}
                {risk === "LOW" && (
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
                {cfg.label}
              </span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${isPhishing ? "bg-red-100 text-red-600" : "bg-gray-100 text-gray-500"}`}>
                {isPhishing ? "Phishing Detected" : "Clean"}
              </span>
            </div>

            {/* Score bar */}
            <ScoreBar score={score} risk={risk} />

            {/* Divider */}
            <div className="border-t border-gray-200/60" />

            {/* AI Insights */}
            {reasons.length > 0 && (
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <svg className="w-3 h-3 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">AI Insights</span>
                </div>
                <ul className="space-y-1.5">
                  {reasons.slice(0, 3).map((r: string, i: number) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                      <span className="text-[11px] text-gray-600 leading-snug">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-6 gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-xs font-semibold text-gray-700">Ready to Protect</p>
              <p className="text-[11px] text-gray-400 mt-0.5">Analyze any page for phishing threats</p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white px-4 py-2.5 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-[10px] text-gray-400 font-medium">AI + Cybersecurity</span>
        </div>
        <span className="text-[10px] text-gray-300 font-medium">v1.0</span>
      </div>
    </div>
  );
}
