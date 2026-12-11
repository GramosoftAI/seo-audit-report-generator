# SEO Audit (React + GcrawlAI)

Simple React app that runs an SEO audit through the GcrawlAI API, shows the results and exports a PDF.

## Setup

```bash
npm install
cp .env.example .env     # then put your key in GCRAWL_API_KEY
npm run dev
```

Open http://localhost:5173

## How the key is handled

`GCRAWL_API_KEY` is read in `vite.config.js` and added to requests by the dev-server proxy
(`/gc/*` -> `GCRAWL_API_URL`). It has no `VITE_` prefix, so it is never bundled into browser code.

For production, do the same thing on your server (nginx, Express, Cloudflare Worker, etc.):
forward `/gc/*` to the API and add the `X-API-Key` header there. Do not ship the key in frontend code.

## Flow

1. `POST /gc/api/v1/seo-audit` with the URL -> returns a `crawl_id`
2. Poll `GET /gc/api/v1/seo-audit/{crawl_id}` every 3s until `status === "completed"`
3. Render scores and issues; **Download PDF** builds the report in the browser with jsPDF.

## Files

- `src/api.js`  start + poll
- `src/pdf.js`  PDF report
- `src/App.jsx` UI
