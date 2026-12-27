// A fresh random key for each tool, tab and Istanbul calendar day.
// Reusing it makes retries, reloads and repeated clicks idempotent.
const fallback = new Map<string, string>();
export function recordToolEvent(slug: string, event: 'visit' | 'click') {
  if (/bot\b|crawler|spider|lighthouse/i.test(navigator.userAgent)) return;
  try {
    const day = new Date().toLocaleDateString('sv-SE', {timeZone: 'Europe/Istanbul'});
    const key = 'agens-visit-' + slug;
    let id = fallback.get(key + day);
    try {
      const cached = sessionStorage.getItem(key);
      if (cached?.startsWith(day + '/')) id = cached.slice(day.length + 1);
    } catch { /* Fall back to this document only. */ }
    if (!id) {
      id = crypto.randomUUID();
      fallback.set(key + day, id);
      try { sessionStorage.setItem(key, day + '/' + id); } catch { /* Storage disabled. */ }
    }
    void fetch('/.netlify/functions/tool-event', {
      method: 'POST', keepalive: true, credentials: 'omit',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, event, id })
    }).catch(() => {});
  } catch { /* Measurement must never block the quote flow. */ }
}
