// Mesure du poids des pages (données de /ce-site, cf. src/data/sustainability.ts).
//
// Usage (Git Bash) :
//   1. Lancer Chrome en mode débogage :
//      "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --remote-debugging-port=9334 --user-data-dir="$TEMP/chrome-measure" about:blank &
//   2. MSYS_NO_PATHCONV=1 node scripts/measure-weight.mjs https://chefdossier-portfolio.vercel.app / /projects /projects/yutys /expertise /about /contact
//   3. Pour chaque page, CO2e : https://api.websitecarbon.com/data?bytes=<ko×1024>&green=0
//   4. Reporter les valeurs et la date dans src/data/sustainability.ts
//
// Aucune dépendance : Node 22+ (fetch et WebSocket natifs) et Chrome.
// Poids d'une page au premier chargement (cache vide), hors préchargement des autres pages (requêtes ?_rsc=).
// Attend 2 s sans activité réseau (max 25 s). 3 passages par page, médiane.
const [base, ...paths] = process.argv.slice(2);
const PORT = 9334, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const median = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
async function once(url) {
  const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: "PUT" })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener("open", r));
  let id = 0; const pend = new Map(); const reqs = new Map(); let last = Date.now(); let inflight = 0;
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
    if (m.method === "Network.requestWillBeSent") { inflight++; last = Date.now(); reqs.set(m.params.requestId, { url: m.params.request.url, type: m.params.type, bytes: 0 }); }
    if (m.method === "Network.loadingFinished" || m.method === "Network.loadingFailed") { inflight--; last = Date.now(); const r = reqs.get(m.params.requestId); if (r && m.params.encodedDataLength) r.bytes = m.params.encodedDataLength; }
  });
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  await send("Network.enable"); await send("Network.setCacheDisabled", { cacheDisabled: true });
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  const start = Date.now(); await send("Page.navigate", { url });
  while (Date.now() - start < 25000 && !(Date.now() - last > 2000 && inflight <= 0)) await sleep(200);
  const all = [...reqs.values()];
  const prefetch = all.filter((r) => r.url.includes("_rsc="));
  const page = all.filter((r) => !r.url.includes("_rsc="));
  const sum = (a, ty) => a.filter((r) => !ty || r.type === ty).reduce((s, r) => s + r.bytes, 0) / 1024;
  ws.close(); await fetch(`http://127.0.0.1:${PORT}/json/close/${t.id}`);
  return { ko: sum(page), req: page.length, js: sum(page, "Script"), css: sum(page, "Stylesheet"), img: sum(page, "Image"), font: sum(page, "Font"), html: sum(page, "Document"), preKo: sum(prefetch), preReq: prefetch.length };
}
const out = [];
for (const p of paths) {
  const runs = []; for (let i = 0; i < 3; i++) runs.push(await once(base + p));
  const m = (k) => Math.round(median(runs.map((r) => r[k])) * 10) / 10;
  out.push({ page: p, ko: m("ko"), requetes: m("req"), js: m("js"), css: m("css"), images: m("img"), polices: m("font"), html: m("html"), prefetch_ko: m("preKo"), prefetch_req: m("preReq") });
}
console.table(out); console.log(JSON.stringify(out));
