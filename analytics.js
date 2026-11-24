window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
gtag("js", new Date());
gtag("config", "G-8MG2YZHDR5");

document.addEventListener("click", function (event) {
  const link = event.target.closest("a[href]");
  if (!link) return;
  const host = link.hostname.replace(/^www\./, "");
  if (host === "maps.app.goo.gl" || host === "maps.google.com" ||
      (host === "google.com" && link.pathname.startsWith("/maps"))) {
    gtag("event", "google_maps_click", { map_location: link.href.split("?")[0] });
    return;
  }
  const channels = new Map([["wa.me", "whatsapp"], ["instagram.com", "instagram"], ["facebook.com", "facebook"]]);
  const channel = channels.get(host);
  if (channel) gtag("event", channel + "_click", { social_platform: channel });
}, true);
