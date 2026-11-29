declare global {
  interface Window {
    historizonConfig?: {
      umamiScriptUrl?: string;
      umamiWebsiteId?: string;
      umamiDomains?: string;
    };
  }
}

export function initAnalytics() {
  const config = window.historizonConfig;
  const scriptUrl = (config?.umamiScriptUrl ?? import.meta.env.VITE_UMAMI_SCRIPT_URL ?? "").trim();
  const websiteId = (config?.umamiWebsiteId ?? import.meta.env.VITE_UMAMI_WEBSITE_ID ?? "").trim();
  const domains = (config?.umamiDomains ?? import.meta.env.VITE_UMAMI_DOMAINS ?? "").trim();
  if (!scriptUrl || !websiteId || document.getElementById("umami-tracker")) return;

  try {
    const url = new URL(scriptUrl, window.location.origin);
    if (url.protocol !== "https:" && url.protocol !== "http:") return;
    const script = document.createElement("script");
    script.id = "umami-tracker";
    script.async = true;
    script.src = url.href;
    script.dataset.websiteId = websiteId;
    if (domains) script.dataset.domains = domains;
    document.head.appendChild(script);
  } catch {
    // Invalid optional analytics configuration must not prevent the app starting.
  }
}
