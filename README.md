# 🔍 SEO Audit Report Generator — Free Website SEO Checker with PDF Export

<p align="center">
  <strong>Audit any URL for on-page SEO, technical health, broken links and AI-search readiness, then download a client-ready PDF report. React dashboard + GcrawlAI SEO Audit API.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-61dafb?style=flat-square&logo=react" alt="React 18">
  <img src="https://img.shields.io/badge/Vite-5-646cff?style=flat-square&logo=vite" alt="Vite 5">
  <img src="https://img.shields.io/badge/PDF-jsPDF-e11d48?style=flat-square" alt="PDF export with jsPDF">
  <img src="https://img.shields.io/badge/Engine-GcrawlAI%20SEO%20Audit%20API-10b981?style=flat-square" alt="GcrawlAI Engine">
  <img src="https://img.shields.io/badge/AI%20Search-llms.txt%20%2B%20AI%20Crawler%20Checks-7c5cff?style=flat-square" alt="AI search readiness">
  <img src="https://img.shields.io/badge/License-MIT-teal?style=flat-square" alt="MIT License">
</p>

<div align="center">
  <a href="https://gcrawlai.com" target="_blank">
    <img src="https://img.shields.io/badge/GcrawlAI-Official_Platform-008080?style=for-the-badge&logo=googlechrome&logoColor=white" alt="GcrawlAI Website">
  </a>
  <a href="https://gcrawlai.com/playground" target="_blank">
    <img src="https://img.shields.io/badge/Playground-Try_Free-blue?style=for-the-badge&logo=googlecloud&logoColor=white" alt="Interactive Playground">
  </a>
  <a href="https://gcrawlai.com/docs" target="_blank">
    <img src="https://img.shields.io/badge/API_Docs-SEO_Audit-darkgreen?style=for-the-badge&logo=swagger&logoColor=white" alt="API Documentation">
  </a>
  <a href="https://gcrawlai.com/guide/documentation" target="_blank">
    <img src="https://img.shields.io/badge/Help_Center-User_Guides-teal?style=for-the-badge&logo=bookstack&logoColor=white" alt="User Guides">
  </a>
  <a href="https://github.com/GramosoftAI/seo-audit-report-generator/stargazers">
    <img src="https://img.shields.io/github/stars/GramosoftAI/seo-audit-report-generator?style=for-the-badge&logo=github&color=gold" alt="GitHub Stars">
  </a>
</div>

<br/>

> **What is this?**
> A free, open-source **SEO audit report generator** built by **Gramosoft Private Limited**. It sends a URL to the **GcrawlAI SEO Audit API** (`POST /gc/api/v1/seo-audit`), which opens the page in a real browser, runs 60+ checks and returns scores and prioritised fixes. The dashboard turns that into a tabbed report you can read on screen or download as a PDF.
> * **Site owners and developers** see what is hurting rankings, with the exact fix for each issue.
> * **SEO freelancers and agencies** export a branded PDF to send to clients.
> * **Teams preparing for AI search** check `llms.txt`, AI-crawler access (GPTBot, ClaudeBot, PerplexityBot) and structured data.
>
> Built with **React 18 and Vite 5**. No database, no backend to run in development.

---

## ⚡ Quick Navigation

- [Who Is It For?](#-who-is-it-for)
- [What It Checks](#-what-it-checks)
- [The Report, Tab by Tab](#-the-report-tab-by-tab)
- [PDF Report](#-pdf-report)
- [How to Run an SEO Audit via API (Step by Step)](#-how-to-run-an-seo-audit-via-api-step-by-step)
- [Why Use an API Instead of DIY Auditing?](#-why-use-an-api-instead-of-diy-auditing)
- [API Specification](#-api-specification)
- [AI Agent Integration (MCP & Python)](#-ai-agent-integration-mcp--python)
- [Quickstart & Installation](#-quickstart--installation)
- [Project Structure](#-project-structure)
- [Responsible Use](#-responsible-use)
- [FAQ](#-frequently-asked-questions-faq)
- [Contributing & Community](#-contributing--community)

---

## 👥 Who Is It For?

| You are... | You want to... | What the tool gives you |
| :--- | :--- | :--- |
| **A website owner** | Know why a page is not ranking | Scores, a "fix these first" list and a plain-language fix for every issue |
| **A developer** | Catch SEO bugs before launch | Broken links, duplicate meta tags, render-blocking scripts, missing image dimensions and more |
| **An SEO freelancer or agency** | Deliver audits to clients quickly | A branded multi-page PDF with scores, issues and fixes |
| **A content or growth team** | Show up in ChatGPT, Claude and Perplexity | `llms.txt` check, AI-crawler access table, author and date signals, FAQ markup check |
| **A developer building tools** | Get audit data as JSON | One API call, structured response, ready for dashboards, CI checks and alerts |

---

## ✅ What It Checks

The API runs more than 60 checks and groups them into three scores plus seven area scores.

| Category | Examples of what is checked |
| :--- | :--- |
| **SEO** | Title and meta description length, duplicate meta tags, H1 count, heading hierarchy, canonical tag, robots meta, image alt text, generic anchor text, broken internal links |
| **Technical** | HTTP status, server response time (TTFB), HTTPS, caching headers, render-blocking scripts, image dimensions and lazy loading, DOM size, duplicate IDs, sitemap, robots.txt |
| **AI readiness** | `llms.txt`, AI-crawler access in robots.txt, JSON-LD structured data, FAQ schema, author and publish-date signals, question-style headings |

**Area scores:** HTTPS, Markup, Crawlability, Core Web Vitals signals, Internal linking, Site performance, International SEO.

Each issue is rated **Critical**, **Warning** or **Notice** and comes with a "how to fix" line.

---

## 🧭 The Report, Tab by Tab

| Tab | What you see |
| :--- | :--- |
| **Overview** | Site health ring and grade, SEO / Technical / AI readiness / Overall bars, issue counts, key metrics, health trend across recent audits, change since the previous audit, and a "fix these first" list |
| **Issues** | Every issue, filterable by category and severity, with expandable fixes and examples |
| **On-page** | Google-style search listing preview, title and meta checks, canonical, Open Graph tags, structured data types, heading outline |
| **Technical** | Area scores, server response, speed signals, sitemap and robots.txt details |
| **AI search** | AI search health score, allowed and blocked AI crawlers, `llms.txt` preview, AI-readiness issues |
| **Links** | Every internal link checked, with a "broken only" filter and redirect counts |

While an audit runs, a live **radar loader** shows staged progress (open browser, render JavaScript, check links, score) with an elapsed timer.

Not ready to use an API key yet? Click **View a sample report** on the home screen to explore the full UI.

---

## 📄 PDF Report

Click **Download PDF** on any report. The PDF is generated in the browser with jsPDF, so nothing is uploaded anywhere.

It includes:

* GcrawlAI-branded cover with the URL, date and device
* Site health, grade and all three scores
* "Fix these first" priority table
* Change since the previous audit, with new issues
* Key metrics and area scores
* On-page SEO details and heading outline
* Technical checks, AI-search readiness and AI-crawler access table
* Full list of issues with severity, details and fixes
* Internal link check, broken links listed first

File name format: `gcrawlai-seo-audit-<domain>-<date>.pdf`

---

## 🧭 How to Run an SEO Audit via API (Step by Step)

**1. Get an API key.** Create an account at [gcrawlai.com](https://gcrawlai.com) and copy your key. Check your plan for request limits.

**2. Start an audit.**

```bash
curl -X POST "https://gcrawlai.com/gc/api/v1/seo-audit" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: YOUR_GCRAWLAI_API_KEY" \
  -d '{
    "urls": ["https://example.com"],
    "check_links": true,
    "auto_scroll": true,
    "geo": "IN",
    "max_links": 25,
    "timeout": 45
  }'
```

**3. Poll for the result.** The API returns a `crawl_id`. Fetch it until `status` is `completed` (usually 15 to 30 seconds).

```bash
curl "https://gcrawlai.com/gc/api/v1/seo-audit/CRAWL_ID" \
  -H "X-API-Key: YOUR_GCRAWLAI_API_KEY"
```

**4. Read the response.** You get `overview` (site health, issue counts, AI search health), `all_issues`, `crawled_pages` with scores, `thematic_reports`, `issue_trend`, `comparison` with the previous audit, and a detailed `pages[].seo_audit` block.

**5. Report and automate.** Open the dashboard to read and export the report, or call the same endpoints from Python, Node, CI or an AI agent.

---

## ⚖️ Why Use an API Instead of DIY Auditing?

Modern pages are script-heavy. A reliable audit needs a real browser to render JavaScript, scroll for lazy-loaded content, follow links and read crawl files. Building and maintaining that yourself takes time. One API request handles it and returns clean JSON.

| Approach | Setup | Maintenance | Output |
| :--- | :--- | :--- | :--- |
| **GcrawlAI SEO Audit API** | Minutes (API key + one request) | Handled by the API | Structured JSON, scores and fixes |
| **DIY Puppeteer / Playwright** | Days (browsers, parsers, checks) | Ongoing | Raw data you score yourself |
| **Manual checklist** | None | Repeated by hand | Spreadsheet notes |

---

## 🔑 API Specification

### Endpoints
```http
POST https://gcrawlai.com/gc/api/v1/seo-audit
GET  https://gcrawlai.com/gc/api/v1/seo-audit/{crawl_id}
Content-Type: application/json
X-API-Key: your_gcrawlai_api_key
```

### Request payload (TypeScript)

```typescript
export interface SeoAuditPayload {
  urls: string[];              // Pages to audit, e.g. ["https://example.com"]
  check_links?: boolean;       // Test internal links for 404s and redirects
  max_links?: number;          // Max links to check (this app uses 25)
  auto_scroll?: boolean;       // Scroll the page to trigger lazy-loaded content
  scroll_delay?: number;       // Milliseconds between scroll steps (e.g. 200)
  wait_for_timeout?: number;   // Extra wait after load, in seconds
  timeout?: number;            // Page timeout in seconds (e.g. 45)
  geo?: string;                // Country code to crawl from, e.g. "IN", "US"
}
```

### Example response (trimmed)

```json
{
  "status": "completed",
  "crawl_id": "128d358fc6654733aa18b7444d113f8c",
  "start_url": "https://example.com",
  "time_taken": "19.23s",
  "overview": {
    "site_health": { "score": 75, "grade": "B", "delta": -6 },
    "issues_summary": { "total": 11, "errors": 1, "warnings": 4, "notices": 6 },
    "ai_search_health": { "score": 98, "label": "Good", "blocked_bots": [] }
  },
  "all_issues": [
    {
      "id": "broken_internal_links",
      "title": "Broken internal links",
      "category": "seo",
      "severity": "critical",
      "description": "1 broken internal link(s) detected",
      "fix": "Fix or remove broken internal links so users and crawlers don't hit 4xx/5xx pages.",
      "evidence_samples": ["https://example.com/old-page/"]
    }
  ],
  "crawled_pages": [
    { "url": "https://example.com", "grade": "B",
      "scores": { "seo": 75, "technical": 76, "ai_readiness": 98, "overall": 82 } }
  ],
  "thematic_reports": { "https": { "score": 100 }, "core_web_vitals": { "score": 84 } }
}
```

---

## 🤖 AI Agent Integration (MCP & Python)

### A. Claude Desktop / Cursor (MCP server)

```json
{
  "mcpServers": {
    "gcrawlai": {
      "command": "npx",
      "args": ["-y", "@gcrawlai/mcp-server"],
      "env": {
        "GCRAWLAI_API_KEY": "YOUR_GCRAWLAI_API_KEY"
      }
    }
  }
}
```

### B. Python: audit a URL and print the top fixes

```python
import os
import time
import requests

BASE = "https://gcrawlai.com/gc/api/v1/seo-audit"
HEADERS = {"X-API-Key": os.environ["GCRAWLAI_API_KEY"], "Content-Type": "application/json"}

def run_audit(url: str, timeout_s: int = 180) -> dict:
    """Starts an SEO audit and polls until it completes."""
    start = requests.post(BASE, headers=HEADERS, timeout=30,
                          json={"urls": [url], "check_links": True, "auto_scroll": True, "max_links": 25})
    start.raise_for_status()
    crawl_id = start.json()["crawl_id"]

    deadline = time.time() + timeout_s
    while time.time() < deadline:
        time.sleep(3)
        res = requests.get(f"{BASE}/{crawl_id}", headers=HEADERS, timeout=30)
        res.raise_for_status()
        data = res.json()
        if data.get("status") == "completed":
            return data
        if data.get("status") in ("failed", "error"):
            raise RuntimeError(data.get("message", "Audit failed"))
    raise TimeoutError("Audit did not finish in time")

if __name__ == "__main__":
    report = run_audit("https://example.com")
    health = report["overview"]["site_health"]
    print(f"Site health: {health['score']} (grade {health['grade']})")
    order = {"critical": 0, "warning": 1, "info": 2}
    for issue in sorted(report["all_issues"], key=lambda i: order.get(i["severity"], 3))[:5]:
        print(f"[{issue['severity']}] {issue['title']}: {issue['fix']}")
```

---

## ⚡ Quickstart & Installation

### Prerequisites
* **Node.js** `v18+`
* **Package manager**: `npm`, `pnpm` or `yarn`
* **GcrawlAI account**: API key from [gcrawlai.com](https://gcrawlai.com)

### 1. Clone the repository
```bash
git clone https://github.com/GramosoftAI/seo-audit-report-generator.git
cd seo-audit-report-generator
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```
Edit `.env`:
```env
GCRAWL_API_URL=https://gcrawlai.com/gc/api/v1
GCRAWL_API_KEY=your_gcrawlai_api_key_here
```

### 4. Run the dev server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173), paste a URL and click **Run audit**.

### 5. Build for production
```bash
npm run build
npm run preview
```

> **How the API key stays private:** `GCRAWL_API_KEY` has no `VITE_` prefix, so it is never bundled into browser code. In development, the Vite proxy (`/gc/*` → `GCRAWL_API_URL`) adds the `X-API-Key` header. **The proxy only runs in `npm run dev`.** For a public deployment, forward `/gc/*` through your own backend (Cloudflare Workers, Vercel Functions, FastAPI, Nginx) that adds the header server-side. Never commit your key or `.env`.

---

## 🗂️ Project Structure

```text
seo-audit-report-generator/
├── src/
│   ├── api.js                 # Start audit + poll until completed
│   ├── data.js                # Response helpers (scores, issues, labels)
│   ├── pdf.js                 # PDF report builder (jsPDF + autoTable)
│   ├── sample.js              # Trimmed sample response for the demo report
│   ├── App.jsx                # Home screen, loader and results switching
│   ├── components/
│   │   ├── Loader.jsx         # Radar loader with staged progress
│   │   ├── Results.jsx        # Tabs: Overview, Issues, On-page, Technical, AI, Links
│   │   └── Parts.jsx          # Logo, score ring, bars, trend chart, tables
│   └── styles.css             # Light and dark theme
├── vite.config.js             # Dev proxy that injects the API key
├── .env.example
└── LICENSE
```

---

## ⚖️ Responsible Use

* Audit sites you own or have permission to audit, and follow each site's terms of service and robots.txt.
* Keep request volumes reasonable.
* Scores are guidance from automated checks. Confirm important changes with your own testing before and after you ship them.

This section is general information, not legal advice.

---

## ❓ Frequently Asked Questions (FAQ)

<details>
<summary><strong>1. How do I run a free SEO audit with this tool?</strong></summary>
<br>
Add your GcrawlAI API key to <code>.env</code>, run <code>npm run dev</code>, paste a URL and click <strong>Run audit</strong>. You get scores, prioritised fixes and a PDF export in about 15 to 30 seconds.
</details>

<details>
<summary><strong>2. Can I try it without an API key?</strong></summary>
<br>
Yes. Click <strong>View a sample report</strong> on the home screen to explore every tab with example data.
</details>

<details>
<summary><strong>3. How do I export an SEO audit to PDF?</strong></summary>
<br>
Open any finished report and click <strong>Download PDF</strong>. The file is built in your browser and includes scores, fixes, on-page and technical details, AI-search checks and the link report.
</details>

<details>
<summary><strong>4. What is AI search readiness?</strong></summary>
<br>
It measures how easily AI assistants and AI search engines can read and cite your page. The tool checks whether AI crawlers such as GPTBot, ClaudeBot and PerplexityBot are allowed, whether you publish an <code>llms.txt</code> file, and whether you have structured data, author and date signals and FAQ markup.
</details>

<details>
<summary><strong>5. How do I check if ChatGPT or Claude can crawl my site?</strong></summary>
<br>
Open the <strong>AI search</strong> tab. It lists each AI crawler as Allowed or Blocked based on your robots.txt, and shows a preview of your <code>llms.txt</code> if you have one.
</details>

<details>
<summary><strong>6. Does it audit my whole site or one page?</strong></summary>
<br>
It audits the URLs you submit and checks up to <code>max_links</code> internal links from each page. Pass several URLs in the <code>urls</code> array through the API to audit more pages.
</details>

<details>
<summary><strong>7. Can I deploy the dashboard on Vercel, Netlify or Docker?</strong></summary>
<br>
Yes, it is a standard Vite + React single-page app. Because the dev proxy does not run in production, deploy it together with a small server-side proxy that forwards <code>/gc/*</code> to GcrawlAI and adds your API key.
</details>

<details>
<summary><strong>8. Does it work in dark mode?</strong></summary>
<br>
Yes. The interface follows your system light or dark setting.
</details>

---

## 👥 Contributing & Community

Contributions are welcome.
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/scheduled-audits`).
3. Commit your changes (`git commit -m "feat: add scheduled audits"`).
4. Push the branch (`git push origin feature/scheduled-audits`).
5. Open a Pull Request.

### Links
* **Main Platform**: [gcrawlai.com](https://gcrawlai.com)
* **Interactive Playground**: [gcrawlai.com/playground](https://gcrawlai.com/playground)
* **API Documentation**: [gcrawlai.com/docs](https://gcrawlai.com/docs)
* **User Guides & Help Center**: [gcrawlai.com/guide/documentation](https://gcrawlai.com/guide/documentation)
* **Contact Support**: [gcrawlai.com/contact-us](https://gcrawlai.com/contact-us)
* **Core Open-Source Engine**: [GramosoftAI/GcrawlAI](https://github.com/GramosoftAI/GcrawlAI)
* **Parent Organization**: [Gramosoft Private Limited](https://gramosoft.tech)

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

<p align="center">
  Built with ❤️ by <a href="https://gramosoft.tech">Gramosoft Private Limited</a>
  <br>
  <strong>Find the SEO fixes that matter. Get ready for AI search. Powered by GcrawlAI.</strong>
</p>
