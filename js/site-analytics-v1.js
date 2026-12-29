(() => {
  "use strict";
  if (window.YTVisitorAnalytics || location.protocol !== "https:" ||
      !["yt688.app","www.yt688.app"].includes(location.hostname) ||
      /\/admin\.html$/.test(location.pathname) || navigator.globalPrivacyControl ||
      navigator.doNotTrack === "1") return;

  const homeViews = new Set(["rank", "genres", "mylist"]);
  const path = location.pathname.replace(/\/index\.html$/, "/");
  const home = ["/", "/drama/toonreel/"].includes(path);
  function currentPage() {
    const view = location.hash.replace(/^#\/?/, "");
    return home && homeViews.has(view) ? path + "#/" + view : path;
  }
  function source() {
    const utm = new URLSearchParams(location.search).get("utm_source")?.toLowerCase();
    const channels = {youtube:"youtube.com",telegram:"telegram.org",google:"google.com",facebook:"facebook.com",tiktok:"tiktok.com",instagram:"instagram.com"};
    if (utm && Object.hasOwn(channels,utm)) return channels[utm];
    if (!document.referrer) return "direct";
    const host = new URL(document.referrer).hostname;
    return ["yt688.app", "www.yt688.app"].includes(host) ? "internal" : host || "unknown";
  }

  function visitor() {
    const key = "yt688:statistics-v1";
    try {
      const parts = (localStorage.getItem(key) || "").split(".");
      if (/^[a-f0-9]{32}$/.test(parts[0]) && Number(parts[1]) > Date.now()) return parts[0];
      const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, "0")).join("");
      localStorage.setItem(key, id + "." + (Date.now() + 90 * 86400000));
      return id;
    } catch (error) {
      console.warn("[site-statistics] Browser storage unavailable; recording views only.", error.name);
      return null;
    }
  }
  const id = visitor();
  function send(event, channel, data) {
    const payload = {event, page:currentPage(), source:channel, visitor:id};
    const show = data && typeof data.show === "string" ? data.show : "";
    if (/^[a-z0-9]{2,6}$/.test(show)) payload.show = show;
    if (data && Number.isFinite(data.ep)) payload.ep = data.ep;
    fetch("/_site/event", {method:"POST", credentials:"omit", referrerPolicy:"origin",
      keepalive:true, headers:{"Content-Type":"application/json"},
      body:JSON.stringify(payload)})
      .then(response => { if (!response.ok) throw Error("HTTP " + response.status); })
      .catch(error => console.warn("[site-statistics] Event delivery failed", error.message));
  }
  window.YTVisitorAnalytics = {track(event, data) {
    send(event, undefined, data);
  }};
  let previous = currentPage();
  send("view", source());
  addEventListener("hashchange", () => {
    const next = currentPage();
    if (next === previous) return;
    previous = next;
    send("view", "internal");
  });
  addEventListener("pageshow", e => { if (e.persisted) send("view","internal"); });
})();

/* ==== Meta Pixel (FB ads) — appended 2026-12-03. ID: deploy-time placeholder ==== */
(() => {
  "use strict";
  if (location.protocol !== "https:" ||
      !["yt688.app", "www.yt688.app"].includes(location.hostname) ||
      /\/admin\.html$/.test(location.pathname)) return;
  const FB_PIXEL_ID = "FB_PIXEL_ID_HERE";
  if (!/^\d{15,16}$/.test(FB_PIXEL_ID)) return; /* inert until real ID deployed */
  window.dataLayer = window.dataLayer || [];
  if (!window.fbq) {
    const n = window.fbq = function (...a) {
      n.callMethod ? n.callMethod.apply(n, a) : n.queue.push(a);
    };
    if (!window._fbq) window._fbq = n;
    n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.append(s);
  }
  window.fbq("init", FB_PIXEL_ID);
  window.fbq("track", "PageView");
})();
