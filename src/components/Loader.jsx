import { Logo } from "./Parts.jsx";

const STAGES = [
  { at: 0, title: "Queuing your audit", text: "Sending the URL to GcrawlAI." },
  { at: 4, title: "Opening the page in a real browser", text: "Loading it the way a visitor and Googlebot would." },
  { at: 9, title: "Rendering JavaScript and scrolling", text: "Triggering lazy-loaded images and content." },
  { at: 14, title: "Checking links and crawl files", text: "Testing internal links, robots.txt, sitemap and llms.txt." },
  { at: 19, title: "Scoring SEO, technical and AI readiness", text: "Building your report." },
];

const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export default function Loader({ url, elapsed, status }) {
  const active = STAGES.reduce((a, s, i) => (elapsed >= s.at ? i : a), 0);
  // Eases toward 94% so the bar never claims to be done before the API says so.
  const pct = Math.min(94, Math.round(94 * (1 - Math.exp(-elapsed / 14))));
  const slow = elapsed > 40;

  return (
    <section className="loader" role="status" aria-live="polite">
      <div className="radar" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <g className="radar-rings">
            <circle cx="100" cy="100" r="90" /><circle cx="100" cy="100" r="64" /><circle cx="100" cy="100" r="38" />
            <path d="M100 10v180M10 100h180M36 36l128 128M164 36 36 164" />
          </g>
          <g className="radar-sweep"><path d="M100 100 100 10A90 90 0 0 1 163.6 36.4Z" /></g>
          <circle className="blip b1" cx="140" cy="62" r="4" />
          <circle className="blip b2" cx="64" cy="124" r="4" />
          <circle className="blip b3" cx="118" cy="146" r="4" />
          <circle className="blip b4" cx="76" cy="52" r="4" />
          <circle cx="100" cy="100" r="5" className="radar-core" />
        </svg>
      </div>

      <div className="loader-main">
        <div className="loader-head">
          <Logo size={22} />
          <span className="timer">{mmss(elapsed)}</span>
        </div>
        <h2>Auditing <span className="loader-url">{url.replace(/^https?:\/\//, "")}</span></h2>

        <div className="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={pct}>
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>

        <ol className="steps">
          {STAGES.map((s, i) => (
            <li key={s.title} className={i < active ? "done" : i === active ? "active" : ""}>
              <span className="step-mark">{i < active ? "✓" : ""}</span>
              <span>
                <b>{s.title}</b>
                {i === active && <small>{s.text}</small>}
              </span>
            </li>
          ))}
        </ol>

        <p className="loader-foot">
          {slow ? "This page is taking longer than usual. Heavy pages can need up to a minute." : `Audits usually finish in 15 to 30 seconds.`}
          {status && status !== "running" ? ` API status: ${status}.` : ""}
        </p>
      </div>
    </section>
  );
}
