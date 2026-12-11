import { useEffect, useRef, useState } from "react";
import { runAudit } from "./api.js";
import { downloadPdf } from "./pdf.js";
import sample from "./sample.js";
import Loader from "./components/Loader.jsx";
import Results from "./components/Results.jsx";
import { Logo } from "./components/Parts.jsx";

export default function App() {
  const [url, setUrl] = useState("https://");
  const [status, setStatus] = useState("idle"); // idle | running | done | error
  const [apiStatus, setApiStatus] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);
  const [isSample, setIsSample] = useState(false);
  const timer = useRef();

  useEffect(() => {
    if (status !== "running") return;
    setElapsed(0);
    timer.current = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(timer.current);
  }, [status]);

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("running"); setError(""); setData(null); setIsSample(false); setApiStatus("");
    try {
      const result = await runAudit(url.trim(), { onStatus: setApiStatus });
      setData(result); setStatus("done");
    } catch (err) {
      setError(err.message); setStatus("error");
    }
  }

  const reset = () => { setData(null); setStatus("idle"); setIsSample(false); };
  const showSample = () => { setData(sample); setIsSample(true); setStatus("done"); };
  const hero = status !== "done";

  return (
    <>
      <header className={`hero ${hero ? "" : "compact"}`}>
        <div className="hero-inner">
          <nav className="brand-row"><Logo /><span className="brand-tag">SEO &amp; AI search audit</span></nav>
          {hero && (
            <>
              <h1>Find what is holding your page back in search</h1>
              <p className="lede">GcrawlAI opens your page in a real browser, checks links, crawl files and structured data, then scores SEO, technical health and AI-search readiness.</p>
            </>
          )}
          {status !== "running" && (
            <form className="search" onSubmit={onSubmit}>
              <label htmlFor="url" className="sr">Page URL</label>
              <input id="url" type="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" />
              <button className="primary" type="submit">Run audit</button>
            </form>
          )}
          {hero && status !== "running" && (
            <p className="sample-link">No key yet? <button type="button" className="linklike" onClick={showSample}>View a sample report</button></p>
          )}
        </div>
      </header>

      <main className="wrap">
        {status === "running" && <Loader url={url.trim()} elapsed={elapsed} status={apiStatus} />}
        {status === "error" && (
          <div className="error" role="alert">
            <b>The audit could not finish.</b>
            <p>{error}</p>
            <p className="muted">Check that GCRAWL_API_KEY is set in .env and restart `npm run dev`.</p>
          </div>
        )}
        {status === "idle" && (
          <ul className="features">
            <li><b>SEO and on-page</b><span>Titles, meta tags, headings, canonical, Open Graph and structured data.</span></li>
            <li><b>Technical health</b><span>Server speed, caching, render-blocking scripts, images and DOM size.</span></li>
            <li><b>AI search readiness</b><span>AI crawler access, llms.txt, author and date signals, FAQ markup.</span></li>
            <li><b>Link checks</b><span>Every internal link tested for 404s and redirect chains.</span></li>
          </ul>
        )}
        {status === "done" && data && <Results data={data} isSample={isSample} onPdf={() => downloadPdf(data)} onReset={reset} />}
      </main>
      <footer className="foot">Powered by <Logo size={16} /></footer>
    </>
  );
}
