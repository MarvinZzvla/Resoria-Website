type DataLayerEvent = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

function trackWhatsAppIconClick(link: HTMLAnchorElement): void {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'whatsapp_click',
    event_category: 'whatsapp',
    event_label: 'icon',
    link_url: link.href,
    page_path: window.location.pathname,
    page_location: window.location.href,
  });
}

function initWhatsAppAnalytics(root: ParentNode = document): void {
  root.querySelectorAll<HTMLAnchorElement>('[data-whatsapp-icon]').forEach((link) => {
    if (link.dataset.whatsappTracked === 'true') return;
    link.dataset.whatsappTracked = 'true';
    link.addEventListener('click', () => {
      trackWhatsAppIconClick(link);
    });
  });
}

initWhatsAppAnalytics();
document.addEventListener('astro:page-load', () => initWhatsAppAnalytics());
