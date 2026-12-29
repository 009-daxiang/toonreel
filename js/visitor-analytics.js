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
  function send(event, channel) {
    fetch("/_site/event", {method:"POST", credentials:"omit", referrerPolicy:"origin",
      keepalive:true, headers:{"Content-Type":"application/json"},
      body:JSON.stringify({event, page:currentPage(), source:channel, visitor:id})})
      .then(response => { if (!response.ok) throw Error("HTTP " + response.status); })
      .catch(error => console.warn("[site-statistics] Event delivery failed", error.message));
  }
  window.YTVisitorAnalytics = {track(event) {
    if (["play","complete"].includes(event)) send(event);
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
