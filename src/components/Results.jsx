import { useState } from "react";
import { pick, fmtDate, SEVERITY, CATEGORY } from "../data.js";
import { Ring, Bar, Stat, Pill, Delta, KV, Trend, IssueRow } from "./Parts.jsx";

const TABS = [
  ["overview", "Overview"], ["issues", "Issues"], ["onpage", "On-page"],
  ["technical", "Technical"], ["ai", "AI search"], ["links", "Links"],
];

function Overview({ p }) {
  const { health, page, summary, stats, metrics, js, trend, cmp, topFixes, issues } = p;
  const avg = stats.averages || {};
  const fixes = topFixes.length ? topFixes : issues.slice(0, 5).map((i) => ({ issue: i.description, fix: i.fix, severity: i.severity }));
  return (
    <>
      <div className="panel scores">
        <div className="score-main">
          <Ring value={health.score ?? 0} sub={`Grade ${health.grade || page.grade || "-"}`} label="Site health" />
          <div>
            <h3>Site health</h3>
            <Delta value={health.delta} />
            {health.benchmark_top_10 != null && <p className="muted">Top 10 sites in this category score about {health.benchmark_top_10}.</p>}
          </div>
        </div>
        <div className="bars">
          <Bar label="SEO" value={page.scores?.seo} />
          <Bar label="Technical" value={page.scores?.technical} />
          <Bar label="AI readiness" value={page.scores?.ai_readiness} />
          <Bar label="Overall" value={page.scores?.overall} />
        </div>
      </div>

      <div className="counts">
        <div className="count critical"><b>{summary.errors ?? 0}</b>Errors</div>
        <div className="count warning"><b>{summary.warnings ?? 0}</b>Warnings</div>
        <div className="count info"><b>{summary.notices ?? 0}</b>Notices</div>
        <div className="count total"><b>{summary.total ?? issues.length}</b>Total issues</div>
      </div>

      <div className="stats">
        <Stat label="Server response" value={Math.round(avg.ttfb_ms ?? page.ttfb_ms ?? 0)} unit="ms" hint={(avg.ttfb_ms ?? 0) < 600 ? "Fast" : "Slow"} />
        <Stat label="Words on page" value={(avg.word_count ?? metrics.word_count ?? 0).toLocaleString()} />
        <Stat label="DOM elements" value={(avg.dom_elements ?? metrics.dom_elements ?? 0).toLocaleString()} hint={(avg.dom_elements ?? 0) > 1500 ? "Large" : "OK"} />
        <Stat label="HTML size" value={avg.html_size_kb ?? metrics.html_size_kb ?? 0} unit="KB" />
        <Stat label="Images" value={metrics.images ?? "-"} />
        <Stat label="Scripts" value={js.total_scripts ?? "-"} hint={`${js.external_scripts ?? 0} external`} />
        <Stat label="Internal links" value={metrics.internal_links ?? "-"} />
        <Stat label="External links" value={metrics.external_links ?? "-"} />
      </div>

      {trend.length > 1 && (
        <div className="panel">
          <h3>Site health over recent audits</h3>
          <Trend points={trend} />
        </div>
      )}

      {cmp.has_previous && (
        <div className="panel">
          <h3>Since the previous audit</h3>
          <p className="muted">Compared with {fmtDate(cmp.previous_updated_at)}</p>
          <div className="deltas">
            {[["Site health", cmp.deltas?.site_health], ["AI search health", cmp.deltas?.ai_search_health], ["Errors", cmp.deltas?.errors, true], ["Warnings", cmp.deltas?.warnings, true], ["Notices", cmp.deltas?.notices, true]].map(([l, v, inv]) => (
              <div key={l} className="delta-box">
                <span>{l}</span>
                <b className={v === 0 || v == null ? "flat" : (inv ? v < 0 : v > 0) ? "good" : "bad"}>{v > 0 ? "+" : ""}{v ?? 0}</b>
              </div>
            ))}
          </div>
          <div className="two">
            <div>
              <h4>New issues ({cmp.new_issues?.length || 0})</h4>
              {cmp.new_issues?.length ? <ul className="plain">{cmp.new_issues.map((i) => <li key={i.id}><i className={`sev ${i.severity}`} />{i.title}</li>)}</ul> : <p className="muted">None.</p>}
            </div>
            <div>
              <h4>Fixed ({cmp.fixed_issues?.length || 0})</h4>
              {cmp.fixed_issues?.length ? <ul className="plain">{cmp.fixed_issues.map((i) => <li key={i.id}>{i.title}</li>)}</ul> : <p className="muted">Nothing fixed since then.</p>}
            </div>
          </div>
        </div>
      )}

      <div className="panel">
        <h3>Fix these first</h3>
        <ol className="fixes">
          {fixes.map((f, i) => (
            <li key={i}><i className={`sev ${f.severity}`} /><div><b>{f.issue}</b><p>{f.fix}</p></div></li>
          ))}
        </ol>
      </div>
    </>
  );
}

function Issues({ p }) {
  const [cat, setCat] = useState("all");
  const [sev, setSev] = useState("all");
  const list = p.issues.filter((i) => (cat === "all" || i.category === cat) && (sev === "all" || i.severity === sev));
  const cats = ["all", ...new Set(p.issues.map((i) => i.category))];
  return (
    <>
      <div className="filters">
        <div className="chips" role="group" aria-label="Filter by category">
          {cats.map((c) => <button key={c} className={`chip ${cat === c ? "on" : ""}`} onClick={() => setCat(c)}>{c === "all" ? "All categories" : CATEGORY[c] || c}</button>)}
        </div>
        <div className="chips" role="group" aria-label="Filter by severity">
          {["all", "critical", "warning", "info"].map((s) => <button key={s} className={`chip ${sev === s ? "on" : ""}`} onClick={() => setSev(s)}>{s === "all" ? "Any severity" : SEVERITY[s].label}</button>)}
        </div>
      </div>
      {["critical", "warning", "info"].map((s) => {
        const g = list.filter((i) => i.severity === s);
        return g.length ? (
          <div key={s} className="group">
            <h3>{SEVERITY[s].plural} ({g.length})</h3>
            {g.map((i) => <IssueRow key={i.id} issue={i} showCategory />)}
          </div>
        ) : null;
      })}
      {!list.length && <p className="empty">No issues match these filters.</p>}
    </>
  );
}

function OnPage({ p }) {
  const { details: d, metrics: m } = p;
  const og = d.open_graph || {};
  const outline = d.headings?.outline || [];
  const titleOk = m.title_length >= 30 && m.title_length <= 60;
  const descOk = m.meta_description_length >= 70 && m.meta_description_length <= 160 && d.meta_description_count === 1;
  return (
    <>
      <div className="panel">
        <h3>Search listing</h3>
        <div className="serp">
          <small>{p.d.start_url}</small>
          <b>{d.title}</b>
          <p>{d.meta_description}</p>
        </div>
        <KV rows={[
          ["Title length", `${m.title_length ?? "-"} characters (ideal 30 to 60)`, titleOk],
          ["Meta description length", `${m.meta_description_length ?? "-"} characters (ideal 70 to 160)`, m.meta_description_length >= 70 && m.meta_description_length <= 160],
          ["Meta description tags", d.meta_description_count, d.meta_description_count === 1],
          ["Canonical URL", d.canonical_url, !!d.canonical_url],
          ["Robots meta", d.robots_meta, !/noindex/.test(d.robots_meta || "")],
          ["Mobile viewport tag", d.has_viewport ? "Present" : "Missing", !!d.has_viewport],
          ["H1 tags", `${m.h1_count ?? 0}${d.headings?.h1?.[0] ? `: ${d.headings.h1[0]}` : ""}`, m.h1_count === 1],
          ["Images missing alt text", m.images_missing_alt ?? 0, (m.images_missing_alt ?? 0) === 0],
        ]} />
        {!descOk && <p className="hint">Keep exactly one meta description between 70 and 160 characters.</p>}
      </div>

      <div className="panel">
        <h3>Social sharing (Open Graph)</h3>
        <KV rows={Object.entries(og).slice(0, 6).map(([k, v]) => [k, String(v)])} />
      </div>

      <div className="panel">
        <h3>Structured data</h3>
        <div className="chips static">{(d.schema_types || []).map((t) => <span key={t} className="tag">{t}</span>)}</div>
        <p className="muted">{m.jsonld_blocks ?? 0} JSON-LD blocks found.</p>
        {d.question_headings?.length > 0 && (<><h4>Question-style headings</h4><ul className="plain">{d.question_headings.map((q) => <li key={q}>{q}</li>)}</ul></>)}
      </div>

      <div className="panel">
        <h3>Heading structure</h3>
        <p className="muted">{m.h1_count ?? 0} H1, {m.h2_count ?? d.headings?.h2_count ?? 0} H2, {m.h3_count ?? d.headings?.h3_count ?? 0} H3</p>
        <details className="outline">
          <summary>Show heading outline ({outline.length})</summary>
          <ul>{outline.map((h, i) => <li key={i} style={{ paddingLeft: (h.level - 1) * 16 }}><em>H{h.level}</em> {h.text}</li>)}</ul>
        </details>
      </div>
    </>
  );
}

function Technical({ p }) {
  const { site, details: d, js, themes } = p;
  const h = site.http || {}, s = site.sitemap || {}, r = site.robots_txt || {};
  const cwv = d.cwv_proxies || {};
  return (
    <>
      <div className="panel">
        <h3>Area scores</h3>
        <div className="grid2">{themes.map((t) => <Bar key={t.key} label={t.label} value={t.score} note={t.note} />)}</div>
      </div>
      <div className="two">
        <div className="panel">
          <h3>Server response</h3>
          <KV rows={[
            ["Status", h.status_code, h.status_code === 200],
            ["Final URL", h.final_url], ["Content type", h.content_type],
            ["Time to first byte", `${h.ttfb_ms ?? "-"} ms`, (h.ttfb_ms ?? 0) < 600],
            ["HTTPS enforced", h.https_enforced ? "Yes" : "No", !!h.https_enforced],
            ["Redirects", h.redirect_count ?? 0, (h.redirect_count ?? 0) === 0],
            ["Cache-Control", h.cache_control || "none", !!h.cache_control && !/no-store|no-cache/.test(h.cache_control)],
          ]} />
        </div>
        <div className="panel">
          <h3>Speed signals</h3>
          <KV rows={[
            ["Render-blocking scripts", cwv.render_blocking_scripts ?? js.render_blocking_scripts, (cwv.render_blocking_scripts ?? 0) === 0],
            ["Images without dimensions", cwv.images_without_dimensions, (cwv.images_without_dimensions ?? 0) === 0],
            ["Below-fold images not lazy", cwv.below_fold_unlazy_images, (cwv.below_fold_unlazy_images ?? 0) === 0],
            ["DOM elements", cwv.dom_elements, (cwv.dom_elements ?? 0) <= 1500],
            ["HTML size", `${cwv.html_size_kb ?? "-"} KB`],
            ["Total scripts", js.total_scripts], ["Inline JS", `${js.avg_inline_script_kb ?? 0} KB`],
            ["JS-only page shell", js.js_shell_pages_count ? "Yes" : "No", !js.js_shell_pages_count],
          ]} />
        </div>
      </div>
      <div className="two">
        <div className="panel">
          <h3>Sitemap</h3>
          <KV rows={[["Found", s.found ? "Yes" : "No", !!s.found], ["URL", s.url], ["Valid XML", s.valid_xml ? "Yes" : "No", !!s.valid_xml], ["Sitemap index", s.is_sitemap_index ? "Yes" : "No"], ["URLs listed", s.url_count]]} />
        </div>
        <div className="panel">
          <h3>robots.txt</h3>
          <KV rows={[["Found", r.found ? "Yes" : "No", !!r.found], ["Blocks everything", r.root_blocked_for_all ? "Yes" : "No", !r.root_blocked_for_all], ["Sitemaps declared", (r.sitemaps || []).length]]} />
          {r.raw_preview && <details className="outline"><summary>View file</summary><pre>{r.raw_preview}</pre></details>}
        </div>
      </div>
    </>
  );
}

function AI({ p }) {
  const { ai, site, details: d, issues } = p;
  const bots = Object.entries(ai.crawler_access || {});
  const llms = site.llms_txt || {};
  const aiIssues = issues.filter((i) => i.category === "ai_readiness" || i.is_ai_search);
  return (
    <>
      <div className="panel scores">
        <div className="score-main">
          <Ring value={ai.score ?? 0} sub={ai.label} label="AI search health" />
          <div>
            <h3>AI search health</h3>
            <Delta value={ai.delta} />
            <p className="muted">How easily ChatGPT, Claude, Perplexity and Google AI can read and cite this page.</p>
          </div>
        </div>
        <KV rows={[
          ["Pages blocked to AI bots", ai.blocked_pages_count ?? 0, (ai.blocked_pages_count ?? 0) === 0],
          ["Blocked bots", (ai.blocked_bots || []).join(", ") || "None", !(ai.blocked_bots || []).length],
          ["llms.txt", llms.found ? "Found" : "Missing", !!llms.found],
          ["Author signal", d.has_author ? "Present" : "Missing", !!d.has_author],
          ["Publish or modified date", d.has_date ? "Present" : "Missing", !!d.has_date],
        ]} />
      </div>

      <div className="panel">
        <h3>AI crawler access</h3>
        <div className="bots">
          {bots.map(([n, ok]) => <div key={n} className="bot"><span>{n}</span><Pill ok={ok}>{ok ? "Allowed" : "Blocked"}</Pill></div>)}
        </div>
      </div>

      {llms.found && (
        <div className="panel">
          <h3>llms.txt preview</h3>
          <pre className="pre">{llms.preview}</pre>
        </div>
      )}

      {aiIssues.length > 0 && (
        <div className="group"><h3>AI readiness issues ({aiIssues.length})</h3>{aiIssues.map((i) => <IssueRow key={i.id} issue={i} />)}</div>
      )}
    </>
  );
}

function Links({ p }) {
  const { links, details: d } = p;
  const broken = links.filter((l) => l.broken);
  const redirected = links.filter((l) => !l.broken && l.redirects > 0);
  const [show, setShow] = useState("all");
  const rows = show === "broken" ? broken : links;
  return (
    <>
      <div className="stats">
        <Stat label="Links checked" value={links.length} />
        <Stat label="Working" value={links.length - broken.length} />
        <Stat label="Broken" value={broken.length} hint={broken.length ? "Fix first" : "None"} />
        <Stat label="Redirected" value={redirected.length} />
      </div>
      <div className="panel">
        <div className="panel-head">
          <h3>Internal link check</h3>
          <div className="chips">
            <button className={`chip ${show === "all" ? "on" : ""}`} onClick={() => setShow("all")}>All</button>
            <button className={`chip ${show === "broken" ? "on" : ""}`} onClick={() => setShow("broken")}>Broken only</button>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Status</th><th>URL</th><th>Redirects</th></tr></thead>
            <tbody>
              {rows.map((l) => (
                <tr key={l.url} className={l.broken ? "row-bad" : ""}>
                  <td><Pill ok={!l.broken}>{l.status_code || "ERR"}</Pill></td>
                  <td><code>{l.url}</code></td>
                  <td>{l.redirects}</td>
                </tr>
              ))}
              {!rows.length && <tr><td colSpan="3" className="empty">No broken links found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
      <div className="panel">
        <h3>External links ({p.metrics.external_links ?? (d.external_links || []).length})</h3>
        <details className="outline">
          <summary>Show first 40</summary>
          <ul>{(d.external_links || []).slice(0, 40).map((u) => <li key={u}><code>{u}</code></li>)}</ul>
        </details>
      </div>
    </>
  );
}

export default function Results({ data, onPdf, onReset, isSample }) {
  const [tab, setTab] = useState("overview");
  const p = pick(data);
  const C = { overview: Overview, issues: Issues, onpage: OnPage, technical: Technical, ai: AI, links: Links }[tab];
  return (
    <section className="results">
      {isSample && <p className="sample-banner">You are viewing a sample report. Run an audit to see your own site.</p>}
      <div className="top">
        <div>
          <h2>{data.campaign?.domain || data.start_url}</h2>
          <p className="page-title">{p.page.title}</p>
          <p className="muted">
            {fmtDate(data.campaign?.updated_at)} · {data.campaign?.device || "Desktop"} · {data.campaign?.js_rendering ? "JavaScript rendered" : "Raw HTML"} · crawled in {data.time_taken}
          </p>
        </div>
        <div className="actions">
          <button className="primary" onClick={onPdf}>Download PDF</button>
          <button className="ghost" onClick={onReset}>New audit</button>
        </div>
      </div>

      <nav className="tabs" role="tablist">
        {TABS.map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
            {l}{k === "issues" && <span className="badge">{p.issues.length}</span>}
            {k === "links" && p.links.some((x) => x.broken) && <span className="badge bad">{p.links.filter((x) => x.broken).length}</span>}
          </button>
        ))}
      </nav>
      <div className="tab-body" role="tabpanel"><C p={p} /></div>
    </section>
  );
}
