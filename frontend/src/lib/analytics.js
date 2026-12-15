// Only enable a configured production property. Never send form fields,
// the message, phone, full WhatsApp URL or an admin path to Analytics.
const id = process.env.REACT_APP_GA4_ID;
let lastPath;

function initialize() {
  if (process.env.NODE_ENV !== "production" || !/^G-[A-Z0-9]+$/.test(id || "") ||
      window.location.hostname.endsWith(".preview.emergentagent.com")) return false;
  if (lastPath) return true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id, { send_page_view: false });
  const load = () => {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(script);
  };
  if (document.readyState === "complete") load();
  else window.addEventListener("load", load, { once: true });
  return true;
}

export function pageView(path, title) {
  if (path === lastPath || !initialize()) return;
  window.gtag("event", "page_view", {
    page_title: title,
    page_location: window.location.origin + path,
    send_to: id,
  });
  lastPath = path;
}

export function whatsappLead() {
  if (lastPath) window.gtag("event", "generate_lead", { method: "WhatsApp", send_to: id });
}
