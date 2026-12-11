export const titleCase = (s = "") =>
  s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\bSeo\b/g, "SEO").replace(/\bHttps\b/g, "HTTPS");

export const SEVERITY = {
  critical: { label: "Critical", plural: "Critical" },
  warning: { label: "Warning", plural: "Warnings" },
  info: { label: "Notice", plural: "Notices" },
};
export const CATEGORY = { seo: "SEO", technical: "Technical", ai_readiness: "AI readiness" };

export const fmtDate = (s) => {
  if (!s) return "-";
  const d = new Date(s);
  return isNaN(d) ? s : d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
};

// Flattens the API response into the pieces the UI and the PDF need.
export function pick(d) {
  const sa = d.pages?.[0]?.seo_audit || {};
  const page = d.crawled_pages?.[0] || {};
  return {
    d, sa, page,
    health: d.overview?.site_health || {},
    summary: d.overview?.issues_summary || {},
    ai: d.overview?.ai_search_health || {},
    crawled: d.overview?.crawled_pages || {},
    issues: d.all_issues || [],
    details: sa.details || {},
    metrics: sa.metrics || {},
    site: sa.site_health || {},
    stats: d.statistics || {},
    js: d.js_impact || {},
    trend: d.issue_trend || [],
    cmp: d.comparison || {},
    topFixes: sa.top_fixes || [],
    links: sa.site_health?.link_checks || [],
    themes: Object.entries(d.thematic_reports || {})
      .filter(([, v]) => typeof v?.score === "number")
      .map(([key, v]) => ({ key, label: titleCase(key), score: v.score, note: v.message })),
  };
}
