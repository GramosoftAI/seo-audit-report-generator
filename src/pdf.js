import { jsPDF } from "jspdf";
import * as AT from "jspdf-autotable";
import { pick, fmtDate, SEVERITY, CATEGORY } from "./data.js";

// Works whether the bundler resolves the ESM or the CommonJS build of jspdf-autotable.
const autoTable = typeof AT.default === "function" ? AT.default : AT.default?.default;

const C = {
  brand: [30, 27, 75], accent: [124, 92, 255], ink: [20, 28, 40], muted: [100, 112, 124],
  critical: [198, 40, 40], warning: [178, 106, 0], info: [53, 99, 168], good: [27, 127, 75],
};

// jsPDF's built-in fonts only cover Latin-1, so normalise other characters.
const clean = (v) =>
  String(v ?? "-")
    .replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/[\u2013\u2014]/g, "-")
    .replace(/[^\x20-\x7E\u00A0-\u00FF\n]/g, "").replace(/\s+\n/g, "\n").trim() || "-";

export function buildPdf(data) {
  const p = pick(data);
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 40;
  let y = 0;

  // Cover band
  doc.setFillColor(...C.brand).rect(0, 0, W, 112, "F");
  doc.setFillColor(...C.accent).rect(0, 112, W, 4, "F");
  doc.setTextColor(255).setFont("helvetica", "bold").setFontSize(15).text("GcrawlAI", M, 40);
  doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(200, 196, 240).text("SEO & AI search audit", M + 78, 40);
  doc.setTextColor(255).setFont("helvetica", "bold").setFontSize(22).text("SEO Audit Report", M, 76);
  doc.setFont("helvetica", "normal").setFontSize(10).setTextColor(215, 212, 245)
    .text(clean(`${data.start_url || ""}   |   ${fmtDate(data.campaign?.updated_at)}   |   ${data.campaign?.device || "Desktop"}`), M, 96);
  y = 140;

  const section = (title) => {
    y += 22;
    if (y > H - 120) { doc.addPage(); y = 56; }
    doc.setTextColor(...C.ink).setFont("helvetica", "bold").setFontSize(13).text(title, M, y);
    doc.setFillColor(...C.accent).rect(M, y + 5, 28, 2, "F");
    y += 16;
  };
  const table = (opts) => {
    autoTable(doc, {
      startY: y, margin: { left: M, right: M, bottom: 40 }, theme: "grid",
      headStyles: { fillColor: C.brand, fontSize: 9 },
      styles: { fontSize: 9, cellPadding: 4, overflow: "linebreak", valign: "top", lineColor: [221, 227, 233] },
      alternateRowStyles: { fillColor: [247, 248, 252] },
      ...opts,
    });
    y = doc.lastAutoTable.finalY;
  };
  const kv = (rows) => table({
    body: rows.map(([k, v]) => [k, clean(v)]), theme: "plain",
    styles: { fontSize: 9, cellPadding: 3, overflow: "linebreak", lineColor: [221, 227, 233], lineWidth: { bottom: 0.4 } },
    columnStyles: { 0: { cellWidth: 150, textColor: C.muted }, 1: { textColor: C.ink } },
    alternateRowStyles: {},
  });

  // Summary
  doc.setTextColor(...C.ink).setFont("helvetica", "bold").setFontSize(12).text(clean(p.page.title), M, y, { maxWidth: W - 2 * M });
  y += 10;
  table({
    head: [["Site health", "Grade", "SEO", "Technical", "AI readiness", "Overall"]],
    body: [[p.health.score ?? "-", p.health.grade ?? "-", p.page.scores?.seo ?? "-", p.page.scores?.technical ?? "-", p.page.scores?.ai_readiness ?? "-", p.page.scores?.overall ?? "-"]],
    styles: { fontSize: 14, halign: "center", cellPadding: 8, fontStyle: "bold" },
    headStyles: { fillColor: C.brand, fontSize: 9, halign: "center" },
  });
  y += 10;
  table({
    head: [["Total issues", "Errors", "Warnings", "Notices", "Pages crawled", "Crawl time"]],
    body: [[p.summary.total ?? 0, p.summary.errors ?? 0, p.summary.warnings ?? 0, p.summary.notices ?? 0, data.campaign?.pages_crawled ?? 1, data.time_taken ?? "-"]],
    styles: { fontSize: 10, halign: "center" }, headStyles: { fillColor: C.brand, fontSize: 9, halign: "center" },
  });

  // Fix first
  section("Fix these first");
  table({
    head: [["Priority", "Problem", "What to do"]],
    body: (p.topFixes.length ? p.topFixes : p.issues.slice(0, 5).map((i) => ({ severity: i.severity, issue: i.description, fix: i.fix })))
      .map((f) => [SEVERITY[f.severity]?.label || f.severity, clean(f.issue), clean(f.fix)]),
    columnStyles: { 0: { cellWidth: 60, fontStyle: "bold" }, 1: { cellWidth: 170 } },
    didParseCell: (h) => { if (h.section === "body" && h.column.index === 0) h.cell.styles.textColor = C[Object.keys(SEVERITY).find((k) => SEVERITY[k].label === h.cell.raw)] || C.ink; },
  });

  // Change
  if (p.cmp.has_previous) {
    section("Change since previous audit");
    const d = p.cmp.deltas || {};
    table({
      head: [["Site health", "AI search health", "Errors", "Warnings", "Notices"]],
      body: [[d.site_health ?? 0, d.ai_search_health ?? 0, d.errors ?? 0, d.warnings ?? 0, d.notices ?? 0].map((n) => (n > 0 ? `+${n}` : String(n)))],
      styles: { fontSize: 10, halign: "center" }, headStyles: { fillColor: C.brand, fontSize: 9, halign: "center" },
    });
    if (p.cmp.new_issues?.length) {
      y += 8;
      table({ head: [["New issues since " + fmtDate(p.cmp.previous_updated_at)]], body: p.cmp.new_issues.map((i) => [clean(i.title)]) });
    }
  }

  // Key metrics
  const avg = p.stats.averages || {};
  section("Key metrics");
  kv([
    ["Server response (TTFB)", `${Math.round(avg.ttfb_ms ?? p.page.ttfb_ms ?? 0)} ms`],
    ["Words on page", (avg.word_count ?? p.metrics.word_count ?? 0).toLocaleString()],
    ["DOM elements", (avg.dom_elements ?? p.metrics.dom_elements ?? 0).toLocaleString()],
    ["HTML size", `${avg.html_size_kb ?? p.metrics.html_size_kb ?? 0} KB`],
    ["Images", p.metrics.images], ["Scripts (external)", `${p.js.total_scripts ?? "-"} (${p.js.external_scripts ?? 0})`],
    ["Internal / external links", `${p.metrics.internal_links ?? "-"} / ${p.metrics.external_links ?? "-"}`],
  ]);

  // Area scores
  if (p.themes.length) {
    section("Area scores");
    table({ head: [["Area", "Score"]], body: p.themes.map((t) => [t.label, t.score]), columnStyles: { 1: { halign: "right", cellWidth: 70 } } });
  }

  // On-page
  const d = p.details, m = p.metrics;
  section("On-page SEO");
  kv([
    ["Title", `${d.title} (${m.title_length} chars)`],
    ["Meta description", `${d.meta_description} (${m.meta_description_length} chars, ${d.meta_description_count} tag${d.meta_description_count === 1 ? "" : "s"})`],
    ["Canonical", d.canonical_url], ["Robots meta", d.robots_meta],
    ["H1", d.headings?.h1?.[0]], ["H1 / H2 / H3 count", `${m.h1_count ?? 0} / ${m.h2_count ?? 0} / ${m.h3_count ?? 0}`],
    ["Images missing alt", m.images_missing_alt ?? 0],
    ["Structured data", (d.schema_types || []).join(", ")],
    ["Open Graph title", d.open_graph?.["og:title"]],
  ]);
  const outline = (d.headings?.outline || []).filter((h) => h.level <= 3).slice(0, 45);
  if (outline.length) {
    y += 8;
    table({ head: [["Heading outline (H1 to H3, first 45)"]], body: outline.map((h) => [clean(`${"    ".repeat(h.level - 1)}H${h.level}  ${h.text}`)]), styles: { fontSize: 8, cellPadding: 2 } });
  }

  // Technical
  const hx = p.site.http || {}, sm = p.site.sitemap || {}, rb = p.site.robots_txt || {};
  section("Technical");
  kv([
    ["HTTP status", hx.status_code], ["Time to first byte", `${hx.ttfb_ms ?? "-"} ms`],
    ["HTTPS enforced", hx.https_enforced ? "Yes" : "No"], ["Cache-Control", hx.cache_control || "none"],
    ["Sitemap", sm.found ? `Found, ${sm.url_count ?? "?"} URLs (${sm.url})` : "Missing"],
    ["robots.txt", rb.found ? (rb.root_blocked_for_all ? "Found, blocks all crawlers" : "Found, crawling allowed") : "Missing"],
    ["Render-blocking scripts", p.js.render_blocking_scripts ?? 0],
    ["Images without dimensions", d.cwv_proxies?.images_without_dimensions ?? 0],
    ["Below-fold images not lazy", d.cwv_proxies?.below_fold_unlazy_images ?? 0],
  ]);

  // AI
  section("AI search readiness");
  kv([
    ["AI search health", `${p.ai.score ?? "-"} (${p.ai.label || "-"})`],
    ["llms.txt", p.site.llms_txt?.found ? "Found" : "Missing"],
    ["Author signal", d.has_author ? "Present" : "Missing"], ["Publish / modified date", d.has_date ? "Present" : "Missing"],
  ]);
  const bots = Object.entries(p.ai.crawler_access || {});
  if (bots.length) {
    y += 8;
    table({
      head: [["AI crawler", "Access"]], body: bots.map(([n, ok]) => [n, ok ? "Allowed" : "Blocked"]),
      columnStyles: { 1: { cellWidth: 90 } },
      didParseCell: (h) => { if (h.section === "body" && h.column.index === 1) h.cell.styles.textColor = h.cell.raw === "Allowed" ? C.good : C.critical; },
    });
  }

  // Issues
  const order = { critical: 0, warning: 1, info: 2 };
  const issues = [...p.issues].sort((a, b) => (order[a.severity] ?? 3) - (order[b.severity] ?? 3));
  section("All issues and fixes");
  table({
    head: [["Severity", "Issue", "Category", "Details", "How to fix"]],
    body: issues.map((i) => [i.severity, clean(i.title), CATEGORY[i.category] || i.category, clean(i.description + (i.evidence_samples?.length ? `\nExample: ${i.evidence_samples[0]}` : "")), clean(i.fix)]),
    styles: { fontSize: 8, cellPadding: 4, overflow: "linebreak", valign: "top", lineColor: [221, 227, 233] },
    columnStyles: { 0: { cellWidth: 48, fontStyle: "bold" }, 1: { cellWidth: 95 }, 2: { cellWidth: 55 }, 3: { cellWidth: 140 } },
    didParseCell: (h) => { if (h.section === "body" && h.column.index === 0) { h.cell.styles.textColor = C[h.cell.raw] || C.ink; h.cell.text = [SEVERITY[h.cell.raw]?.label || h.cell.raw]; } },
  });

  // Links
  if (p.links.length) {
    section("Internal link check");
    table({
      head: [["Status", "URL", "Redirects"]],
      body: [...p.links].sort((a, b) => Number(b.broken) - Number(a.broken)).map((l) => [l.status_code || "ERR", clean(l.url), l.redirects]),
      columnStyles: { 0: { cellWidth: 50, fontStyle: "bold" }, 2: { cellWidth: 60, halign: "right" } },
      didParseCell: (h) => { if (h.section === "body" && h.column.index === 0) h.cell.styles.textColor = Number(h.cell.raw) >= 400 || h.cell.raw === "ERR" ? C.critical : C.good; },
    });
  }

  // Footer
  const n = doc.getNumberOfPages();
  for (let i = 1; i <= n; i++) {
    doc.setPage(i);
    doc.setDrawColor(221, 227, 233).line(M, H - 32, W - M, H - 32);
    doc.setFont("helvetica", "normal").setFontSize(8).setTextColor(...C.muted);
    doc.text("Generated with GcrawlAI", M, H - 18);
    doc.text(`Page ${i} of ${n}`, W - M, H - 18, { align: "right" });
  }
  return doc;
}

export function downloadPdf(data) {
  const host = (data.campaign?.domain || "site").replace(/[^a-z0-9.-]/gi, "_");
  buildPdf(data).save(`gcrawlai-seo-audit-${host}-${new Date().toISOString().slice(0, 10)}.pdf`);
}
