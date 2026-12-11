// Trimmed real response, used by the "View sample report" button (no API key needed).
const I = (id, title, category, severity, description, fix, ev = []) => ({
  id, title, category, severity, description, fix, evidence_samples: ev, affected_urls: ["https://gramosoft.tech"], affected_pages_count: 1,
});
const issues = [
  I("broken_internal_links", "Broken internal links", "seo", "critical", "1 broken internal link(s) detected", "Fix or remove broken internal links so users and crawlers don't hit 4xx/5xx pages.", ["https://gramosoft.tech/data-analytics/"]),
  I("duplicate_meta_description", "Duplicate meta description tags on page", "seo", "warning", "2 meta description tags found (duplicate meta descriptions)", 'Keep exactly one <meta name="description"> tag on the page.'),
  I("img_dimensions", "Images missing width/height dimensions", "technical", "warning", "43 of 168 images lack width/height (causes layout shift / poor CLS)", "Set width and height attributes (or CSS aspect-ratio) on all images."),
  I("render_blocking_scripts", "Render-blocking scripts in <head>", "technical", "warning", "1 render-blocking script(s) in <head>", "Add defer (or async) to scripts in <head>, or move them to the end of <body>.", ["/assets/fonts-loader.js"]),
  I("uncached_resources", "Uncached JavaScript and CSS", "technical", "warning", "Uncached JavaScript and CSS / missing browser cache policy", "Configure Cache-Control max-age headers for HTML/static CSS & JS assets.", ["no-cache, no-store, must-revalidate"]),
  I("img_lazy", "Below-the-fold images missing lazy loading", "technical", "info", "109 below-the-fold images aren't lazy-loaded", 'Add loading="lazy" to images that aren\'t visible on first paint.'),
  I("duplicate_ids", "Duplicate HTML id attributes", "technical", "info", "3 duplicate id value(s) (e.g. 'homeHeader')", "Make every id attribute unique on the page."),
  I("dom_size", "Large DOM size", "technical", "info", "Large DOM (1709 elements)", "Simplify markup and paginate/virtualize long lists (aim for < 1,500 elements)."),
  I("anchor_text_descriptive", "Links using generic anchor text", "seo", "info", '2 links use generic anchor text ("click here", "read more")', "Replace generic anchors with keyword-relevant descriptive text."),
  I("date_signal", "Missing publish/modified date signal", "ai_readiness", "info", "No publish/modified date found", "Add a visible <time datetime> and datePublished/dateModified in schema."),
  I("heading_hierarchy", "Skipped heading levels", "seo", "info", "Heading hierarchy skips levels (1 time(s), e.g. H2 -> H5)", "Don't skip heading levels; go H1 -> H2 -> H3 in order."),
];
const bots = { CCBot: true, GPTBot: true, ClaudeBot: true, "ChatGPT-User": true, "anthropic-ai": true, "OAI-SearchBot": true, PerplexityBot: true, "Google-Extended": true };
const L = (path, status = 200) => ({ url: `https://gramosoft.tech/${path}`, type: "internal", broken: status >= 400, status_code: status, redirects: 0, final_url: `https://gramosoft.tech/${path}` });
const outline = [[1, "Custom Software Development Company in Chennai"], [2, "AI Development Company in Chennai"], [2, "RPA Consulting Services in Chennai"], [2, "Mobile App Development Services in Chennai"], [2, "What Is Gramosoft?"], [3, "GcrawlAI"], [3, "GsearchAI"], [3, "GdoczAI"], [2, "Custom Software Development Services We Offer"], [3, "AI Development Services"], [3, "Web Scraping Services"], [2, "Why Businesses Trust Gramosoft"], [2, "Frequently Asked Questions"], [5, "Gramosoft YouTube Video"]].map(([level, text]) => ({ level, text }));

export default {
  status: "completed", crawl_id: "128d358fc6654733aa18b7444d113f8c", start_url: "https://gramosoft.tech", urls: ["https://gramosoft.tech"],
  time_taken: "19.23s",
  campaign: { device: "Desktop", domain: "gramosoft.tech", time_taken: "19.23s", total_urls: 1, pages_crawled: 1, js_rendering: true, updated_at: "2026-12-11T15:11:13.628627+05:30" },
  overview: {
    site_health: { delta: -6, grade: "B", score: 75, overall_score: 82, benchmark_top_10: 92 },
    crawled_pages: { total: 1, broken: 0, audited: 1, blocked: 0, healthy: 0, redirects: 0, have_issues: 1 },
    issues_summary: { total: 11, errors: 1, notices: 6, warnings: 4 },
    ai_search_health: { delta: -2, label: "Good", score: 98, blocked_bots: [], issues_count: 1, crawler_access: bots, no_pages_blocked: true, blocked_pages_count: 0 },
  },
  js_impact: { js_shell_urls: [], total_scripts: 29, external_scripts: 23, avg_inline_script_kb: 6.0, js_shell_pages_count: 0, render_blocking_scripts: 1 },
  all_issues: issues,
  comparison: { has_previous: true, has_changes: true, previous_updated_at: "2026-12-11T11:42:02+05:30", deltas: { errors: 0, notices: 4, warnings: 1, site_health: -6, ai_search_health: -2 }, new_issues: issues.filter((i) => ["render_blocking_scripts", "dom_size", "anchor_text_descriptive", "date_signal", "heading_hierarchy"].includes(i.id)), fixed_issues: [] },
  statistics: { averages: { ttfb_ms: 369, word_count: 2575, dom_elements: 1709, html_size_kb: 234.3 }, https_pages: 1, indexable_pages: 1, noindex_pages: 0, status_codes: { "2xx": 1, "3xx": 0, "4xx": 0, "5xx": 0 } },
  issue_trend: [["12-08 14:29", 83], ["12-08 14:32", 85], ["12-08 14:55", 84], ["12-11 11:39", 75], ["12-11 11:42", 81], ["12-11 15:11", 75]].map(([t, s], i) => ({ timestamp: `2026-${t.slice(0, 5)}T${t.slice(6)}:00+05:30`, site_health: s, ai_search_health: 98, total_issues: 10, crawl_id: String(i) })),
  crawled_pages: [{ url: "https://gramosoft.tech", grade: "B", title: "Custom Software Development Company in Chennai | Gramosoft", scores: { seo: 75, overall: 82, technical: 76, ai_readiness: 98 }, ttfb_ms: 369, word_count: 2575, status_code: 200 }],
  thematic_reports: {
    https: { score: 100 }, markup: { score: 98 }, crawlability: { score: 100 }, core_web_vitals: { score: 84 },
    internal_linking: { score: 83 }, site_performance: { score: 86 }, international_seo: { score: 0, message: "International SEO is not implemented on this site." },
  },
  pages: [{
    url: "https://gramosoft.tech",
    seo_audit: {
      top_fixes: issues.slice(0, 5).map((i) => ({ issue: i.description, fix: i.fix, severity: i.severity })),
      metrics: { images: 168, h1_count: 1, h2_count: 18, h3_count: 46, word_count: 2575, dom_elements: 1709, html_size_kb: 234.3, title_length: 58, meta_description_length: 146, internal_links: 104, external_links: 93, images_missing_alt: 0, jsonld_blocks: 7, avg_sentence_words: 22.4 },
      details: {
        title: "Custom Software Development Company in Chennai | Gramosoft",
        meta_description: "Discover AI-powered software and custom digital solutions with Gramosoft. Transform ideas into intelligent technology that drives business growth.",
        meta_description_count: 2, canonical_url: "https://gramosoft.tech/", robots_meta: "index, follow", has_viewport: true, has_author: true, has_date: false,
        open_graph: { "og:title": "Software & Technology Solutions | Gramosoft", "og:type": "website", "og:image": "https://d2q4gipm2ebkzp.cloudfront.net/img/og-image/og-image.png", "og:site_name": "Gramosoft" },
        schema_types: ["FAQPage", "ItemList", "OfferCatalog", "Organization", "ProfessionalService", "WebPage", "WebSite"],
        question_headings: ["What Is Gramosoft?", "Why Businesses Trust Gramosoft", "Every Great Business Starts with the Right Technology?"],
        headings: { h1: ["Custom Software Development Company in Chennai"], h2_count: 18, h3_count: 46, outline },
        cwv_proxies: { dom_elements: 1709, html_size_kb: 234.3, render_blocking_scripts: 1, below_fold_unlazy_images: 109, images_without_dimensions: 43 },
        external_links: Array.from({ length: 12 }, (_, i) => `https://example-partner-${i + 1}.com/`),
      },
      site_health: {
        http: { status_code: 200, final_url: "https://gramosoft.tech/", content_type: "text/html", ttfb_ms: 369, cache_control: "no-cache, no-store, must-revalidate", https_enforced: true, redirect_count: 0 },
        sitemap: { url: "https://gramosoft.tech/sitemap_index.xml", found: true, url_count: 29, valid_xml: true, is_sitemap_index: true, status_code: 200 },
        llms_txt: { url: "https://gramosoft.tech/llms.txt", found: true, status_code: 200, preview: "# Gramosoft - AI & LLM Information File\n\nLast Updated: September 2026\n\n> Gramosoft is an ISO 9001:2015 certified IT services and software development company headquartered in Chennai..." },
        robots_txt: { url: "https://gramosoft.tech/robots.txt", found: true, status_code: 200, root_blocked_for_all: false, sitemaps: ["https://gramosoft.tech/sitemap_index.xml"], raw_preview: "User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /tmp/\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nSitemap: https://gramosoft.tech/sitemap_index.xml" },
        link_checks: [L("about/"), L("contact/"), L("ai-development-services/"), L("cloud-services/"), L("cyber-security/"), L("data-analytics-services/"), L("data-analytics/", 404), L("gramoerp/"), L("home", 200)],
      },
    },
  }],
};
