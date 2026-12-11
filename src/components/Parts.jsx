import { fmtDate } from "../data.js";

export function Logo({ size = 28 }) {
  return (
    <span className="logo" aria-label="GcrawlAI">
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="currentColor" opacity=".14" />
        <g stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round">
          <path d="M16 16 6 8M16 16l10-8M16 16 6 24M16 16l10 8M16 16V5M16 16v11" />
          <circle cx="16" cy="16" r="5.5" />
        </g>
        <circle cx="16" cy="16" r="2.2" fill="currentColor" />
      </svg>
      <span className="logo-word">Gcrawl<b>AI</b></span>
    </span>
  );
}

export function Ring({ value = 0, label, sub, size = 150 }) {
  const r = 52, c = 2 * Math.PI * r;
  const tone = value >= 85 ? "good" : value >= 65 ? "mid" : "bad";
  return (
    <div className={`ring ${tone}`} style={{ width: size, height: size }} role="img" aria-label={`${label || "Score"} ${value} out of 100`}>
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={r} className="ring-track" />
        <circle cx="60" cy="60" r={r} className="ring-fill" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(value, 100) / 100)} />
      </svg>
      <div className="ring-text"><strong>{value}</strong>{sub && <span>{sub}</span>}</div>
    </div>
  );
}

export function Bar({ label, value, note }) {
  const ok = typeof value === "number";
  const tone = !ok ? "" : value >= 85 ? "good" : value >= 65 ? "mid" : "bad";
  return (
    <div className="bar">
      <div className="bar-row"><span>{label}</span><b>{ok ? value : "-"}</b></div>
      <div className="bar-track"><div className={`bar-fill ${tone}`} style={{ width: `${ok ? value : 0}%` }} /></div>
      {note && <small className="muted">{note}</small>}
    </div>
  );
}

export function Stat({ label, value, unit, hint }) {
  return (
    <div className="stat">
      <div className="stat-v">{value}{unit && <small>{unit}</small>}</div>
      <div className="stat-l">{label}</div>
      {hint && <div className="stat-h">{hint}</div>}
    </div>
  );
}

export function Pill({ ok, children }) {
  return <span className={`pill ${ok ? "ok" : "no"}`}>{children}</span>;
}

export function Delta({ value }) {
  if (typeof value !== "number" || value === 0) return <span className="delta flat">no change</span>;
  return <span className={`delta ${value > 0 ? "up" : "down"}`}>{value > 0 ? "+" : ""}{value} since last audit</span>;
}

export function KV({ rows }) {
  return (
    <dl className="kv">
      {rows.filter(Boolean).map(([k, v, status]) => (
        <div key={k} className="kv-row">
          <dt>{k}</dt>
          <dd>{status !== undefined && <i className={`dot ${status ? "ok" : "no"}`} aria-label={status ? "ok" : "needs attention"} />}{v ?? "-"}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Trend({ points }) {
  if (!points?.length) return null;
  const W = 640, H = 170, P = { l: 34, r: 14, t: 14, b: 26 };
  const vals = points.map((p) => p.site_health ?? 0);
  const min = Math.max(0, Math.min(...vals) - 8), max = Math.min(100, Math.max(...vals) + 5);
  const x = (i) => P.l + (points.length === 1 ? (W - P.l - P.r) / 2 : (i * (W - P.l - P.r)) / (points.length - 1));
  const y = (v) => P.t + (1 - (v - min) / (max - min || 1)) * (H - P.t - P.b);
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i)} ${y(p.site_health)}`).join(" ");
  const area = `${line} L${x(points.length - 1)} ${H - P.b} L${x(0)} ${H - P.b} Z`;
  const ticks = [min, Math.round((min + max) / 2), max].map(Math.round);
  return (
    <svg className="trend" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Site health over recent audits">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} className="grid" />
          <text x={P.l - 8} y={y(t) + 4} textAnchor="end" className="axis">{t}</text>
        </g>
      ))}
      <path d={area} className="trend-area" />
      <path d={line} className="trend-line" />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(p.site_health)} r={i === points.length - 1 ? 5.5 : 3.5} className={i === points.length - 1 ? "trend-dot last" : "trend-dot"}>
            <title>{`${fmtDate(p.timestamp)}: health ${p.site_health}, ${p.total_issues} issues`}</title>
          </circle>
        </g>
      ))}
      <text x={x(0)} y={H - 6} className="axis" textAnchor="start">{fmtDate(points[0].timestamp)}</text>
      <text x={x(points.length - 1)} y={H - 6} className="axis" textAnchor="end">{fmtDate(points[points.length - 1].timestamp)}</text>
    </svg>
  );
}

export function IssueRow({ issue, showCategory }) {
  return (
    <details className={`issue ${issue.severity}`}>
      <summary>
        <span className="issue-title">{issue.title}</span>
        <span className="issue-desc">{issue.description}{showCategory ? ` · ${issue.category}` : ""}</span>
      </summary>
      <div className="issue-body">
        <p><b>How to fix:</b> {issue.fix}</p>
        {issue.evidence_samples?.length > 0 && <p><b>Found at:</b> <code>{issue.evidence_samples.join(", ")}</code></p>}
      </div>
    </details>
  );
}
