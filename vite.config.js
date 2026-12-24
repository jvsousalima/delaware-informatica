import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// SEO: injeta no HTML estático (dentro de #root) o conteúdo principal do site,
// gerado a partir de src/data/services.js. Crawlers e visitantes sem JS enxergam
// o texto; o React substitui tudo ao montar. Preços ficam sempre em sincronia.
function seoStaticContent() {
  return {
    name: 'seo-static-content',
    async transformIndexHtml(html) {
      const { CONTACT, SERVICES, NEIGHBORHOODS, FAQS } = await import('./src/data/services.js');
      const esc = (t) =>
        String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const items = SERVICES.map(
        (s) => `<li><strong>${esc(s.name)}</strong> — ${esc(s.priceLabel)}. ${esc(s.summary)}</li>`
      ).join('');
      const faqs = FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('');
      const content = `
      <main style="max-width:880px;margin:0 auto;padding:32px 20px;font-family:system-ui,sans-serif;color:#f4f6f8">
        <h1>Manutenção técnica de precisão para PCs, notebooks e empresas em João Pessoa - PB</h1>
        <p>${esc(CONTACT.brand)} — base no ${esc(CONTACT.baseNeighborhood)}, atendimento também a domicílio. Garantia de ${esc(CONTACT.warrantyRange)}.</p>
        <h2>Serviços e valores</h2>
        <ul>${items}</ul>
        <h2>Bairros atendidos</h2>
        <p>${NEIGHBORHOODS.map(esc).join(', ')}.</p>
        <h2>Dúvidas frequentes</h2>
        ${faqs}
        <p>WhatsApp: <a href="https://wa.me/${CONTACT.whatsappNumber}">${esc(CONTACT.phoneDisplay)}</a> · Instagram: <a href="${CONTACT.instagramUrl}">${esc(CONTACT.instagramHandle)}</a></p>
      </main>`;
      return html.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoStaticContent()],
});
