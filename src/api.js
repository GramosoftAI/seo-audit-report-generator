// All calls go through the Vite proxy (/gc -> GCRAWL_API_URL) which adds the API key.
const BASE = "/gc/api/v1/seo-audit";

async function request(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { Accept: "application/json", "Content-Type": "application/json" },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.detail || data?.message || data?.error || `Request failed (HTTP ${res.status})`;
    throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
  }
  return data;
}

export function startAudit(url) {
  return request(BASE, {
    method: "POST",
    body: JSON.stringify({
      auto_scroll: true,
      check_links: true,
      geo: "IN",
      max_links: 25,
      scroll_delay: 200,
      timeout: 45,
      urls: [url],
      wait_for_timeout: 1,
    }),
  });
}

export function getAudit(crawlId) {
  return request(`${BASE}/${crawlId}`);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Starts an audit, then polls until status === "completed".
export async function runAudit(url, { onStatus, intervalMs = 3000, maxWaitMs = 180000 } = {}) {
  const started = await startAudit(url);
  if (started?.status === "completed" && started?.overview) return started;

  const id = started?.crawl_id || started?.id || started?.data?.crawl_id;
  if (!id) throw new Error("The API did not return a crawl_id.");

  const t0 = Date.now();
  while (Date.now() - t0 < maxWaitMs) {
    await sleep(intervalMs);
    const res = await getAudit(id);
    onStatus?.(res?.status || "running");
    if (res?.status === "completed") return res;
    if (res?.status === "failed" || res?.status === "error") {
      throw new Error(res?.message || "The audit failed.");
    }
  }
  throw new Error("Timed out waiting for the audit to finish.");
}
