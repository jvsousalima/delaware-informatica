import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

const pages = [
  {
    route: 'sites',
    url: 'https://delawareinformatica.com.br/sites',
    title: 'Criação de Sites e Automações em João Pessoa - PB | Delaware Informática',
    description:
      'Criação de sites profissionais, landing pages rápidas com domínio .com.br, SEO local para Google e automações de WhatsApp para empresas em João Pessoa - PB.',
    keywords:
      'criação de sites João Pessoa, landing page João Pessoa, automação WhatsApp João Pessoa, site profissional para empresas JP, Delaware Informática',
    noscript: `
      <main style="max-width:860px;margin:0 auto;padding:32px 20px;font-family:Inter,sans-serif;line-height:1.6;">
        <h1>Criação de Sites e Automações em João Pessoa - PB | Delaware Informática</h1>
        <p>Sites rápidos, com identidade própria, domínio .com.br, HTTPS, SEO para Google e conversão direta no WhatsApp para empresas de João Pessoa e de todo o Brasil.</p>
        <h2>Formatos de Entrega</h2>
        <ul>
          <li>Página Express Local — design exclusivo, micro-triagem para WhatsApp e mobile-first</li>
          <li>Site Profissional + Google Local — domínio .com.br, SEO técnico, Search Console e Google Meu Negócio</li>
          <li>Automações e Atendimento 24h — triagem automática no WhatsApp e integrações sob medida</li>
        </ul>
        <p>WhatsApp: <a href="https://wa.me/5583987865353">(83) 98786-5353</a> · Instagram: <a href="https://www.instagram.com/delaware_informatica/">@delaware_informatica</a></p>
      </main>
    `,
  },
  {
    route: 'empresas',
    url: 'https://delawareinformatica.com.br/empresas',
    title: 'Contrato de Manutenção de Computadores para Empresas em João Pessoa | Delaware Informática',
    description:
      'Informática por assinatura em João Pessoa - PB: manutenção preventiva e corretiva presencial para parques de 5 a 20+ computadores. R$ 60 a R$ 90/máquina (piso R$ 500/mês).',
    keywords:
      'contrato manutenção computadores João Pessoa, informática por assinatura João Pessoa, manutenção preventiva empresas Miramar, suporte presencial TI João Pessoa, Delaware Informática',
    noscript: `
      <main style="max-width:860px;margin:0 auto;padding:32px 20px;font-family:Inter,sans-serif;line-height:1.6;">
        <h1>Contrato Mensal de Manutenção de Computadores para Empresas em João Pessoa - PB</h1>
        <p>Visitas preventivas programadas, atendimento corretivo presencial prioritário, inventário técnico e garantia real de 3 a 6 meses para escritórios, clínicas e lojas em João Pessoa.</p>
        <h2>Planos por Assinatura</h2>
        <ul>
          <li>Essencial — R$ 60/máquina (manutenção preventiva presencial agendada)</li>
          <li>Padrão — R$ 75/máquina (preventiva + corretiva presencial prioritária)</li>
          <li>Prioritário — R$ 90/máquina (SLA ágil + gestão completa do parque)</li>
          <li>Piso mensal mínimo: R$ 500/mês · Visita diagnóstica gratuita em João Pessoa</li>
        </ul>
        <p>WhatsApp: <a href="https://wa.me/5583987865353">(83) 98786-5353</a> · Instagram: <a href="https://www.instagram.com/delaware_informatica/">@delaware_informatica</a></p>
      </main>
    `,
  },
];

for (const page of pages) {
  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${page.title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="description" content="${page.description}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="keywords" content="${page.keywords}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${page.url}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:title" content="${page.title}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:description" content="${page.description}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${page.url}" />`
  );
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/i, `<noscript>${page.noscript.trim()}</noscript>`);

  const targetDir = path.join(distDir, page.route);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  console.log(`Generated ${page.route}/index.html -> canonical ${page.url}`);
}
