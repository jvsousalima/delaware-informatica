// Google Ads: preencha com os dados de Metas > Conversões > Configuração da tag.
// Enquanto estiverem vazios, nada do Google é carregado.
const ADS_ID = ''; // ex.: 'AW-123456789'
const WHATSAPP_LABEL = ''; // ex.: 'AbCdEfGh'

export function initAds() {
  if (!ADS_ID || window.location.pathname.startsWith('/prospeccao')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', ADS_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`;
  document.head.appendChild(script);

  if (!WHATSAPP_LABEL) return;
  // Um único ouvinte cobre todos os botões de WhatsApp do site.
  document.addEventListener(
    'click',
    (event) => {
      if (event.target.closest?.('a[href*="wa.me/"]')) {
        window.gtag('event', 'conversion', { send_to: `${ADS_ID}/${WHATSAPP_LABEL}` });
      }
    },
    true
  );
}
