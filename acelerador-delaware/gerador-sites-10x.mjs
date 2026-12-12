#!/usr/bin/env node
/**
 * Gerador Automático de Sites 10x Standalone — Delaware Informática
 * Gera arquivos .html finais sem barra de demonstração e com SEO/configuração pré-gravados.
 *
 * Uso:
 *   node gerador-sites-10x.mjs --nome "Clínica Domo" --nicho odonto --bairro Miramar --tel "(83) 99658-6759" --tema safira --layout editorial
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = path.join(__dirname, "templates-revenda-b2b");
const OUTPUT_DIR = path.join(__dirname, "sites-gerados");

const NICHE_MAP = {
  odonto: { file: "vitrine-odonto-miramar.html", defaultTema: "esmeralda" },
  oficina: { file: "vitrine-oficina-bessa.html", defaultTema: "ambar" },
  barbearia: { file: "vitrine-barbearia-miramar.html", defaultTema: "ouro" },
  pet: { file: "vitrine-pet-vet.html", defaultTema: "esmeralda" },
  vet: { file: "vitrine-pet-vet.html", defaultTema: "esmeralda" },
  estetica: { file: "vitrine-estetica-beleza.html", defaultTema: "champagne" },
  beleza: { file: "vitrine-estetica-beleza.html", defaultTema: "rose" },
  pilates: { file: "vitrine-estetica-beleza.html", defaultTema: "esmeralda" },
  fisio: { file: "vitrine-estetica-beleza.html", defaultTema: "esmeralda" },
  clinica: { file: "template-clinica-saude.html", defaultTema: "" },
  b2b: { file: "template-escritorio-b2b.html", defaultTema: "" },
  loja: { file: "template-comercio-local.html", defaultTema: "" },
  gastronomia: { file: "template-comercio-local.html", defaultTema: "" }
};

function parseArgs(argv) {
  const out = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith("--") && i + 1 < argv.length) {
      out[argv[i].slice(2)] = argv[i + 1];
      i++;
    }
  }
  return out;
}

function slugify(str) {
  return String(str || "site-cliente")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "site-cliente";
}

function main() {
  const args = parseArgs(process.argv);
  const nome = args.nome || "Empresa Modelo João Pessoa";
  const nicho = (args.nicho || "odonto").toLowerCase();
  const bairro = args.bairro || "Miramar";
  const tel = args.tel || "(83) 98786-5353";
  let wa = (args.wa || tel).replace(/\D/g, "");
  if (wa && !wa.startsWith("55")) wa = "55" + wa;

  const entry = NICHE_MAP[nicho] || NICHE_MAP.loja;
  const tema = args.tema || entry.defaultTema;
  const layout = args.layout === "editorial" ? "editorial" : "split";
  const subnicho = args.subnicho || "";
  const foto = args.foto || "";
  const headline = args.headline || "";
  const subtitulo = args.subtitulo || "";
  const targetDir = args.out ? path.resolve(args.out) : OUTPUT_DIR;

  const tplPath = path.join(TEMPLATES_DIR, entry.file);
  if (!fs.existsSync(tplPath)) {
    console.error("Template não encontrado:", tplPath);
    process.exit(1);
  }

  let html = fs.readFileSync(tplPath, "utf8");

  // Substitui foto hero padrão por foto exclusiva do cliente
  const HERO_PHOTO_DEFAULTS = {
    "vitrine-odonto-miramar.html": "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    "vitrine-barbearia-miramar.html": "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=80",
    "vitrine-estetica-beleza.html": "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
    "vitrine-oficina-bessa.html": "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80",
    "vitrine-pet-vet.html": "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1200&q=80",
    "template-clinica-saude.html": "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    "template-comercio-local.html": "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80"
  };
  if (foto) {
    const defUrl = HERO_PHOTO_DEFAULTS[entry.file];
    if (defUrl) {
      html = html.split(defUrl).join(foto);
      html = html.split(defUrl.replace("w=1200", "w=800")).join(foto);
    }
  }
  if (headline) {
    html = html.replace(/<h1([^>]*)>[\s\S]*?<\/h1>/, `<h1$1>\n            ${headline}\n          </h1>`);
  }
  if (subtitulo) {
    html = html.replace(/(<\/h1>\s*<p[^>]*>)[\s\S]*?(<\/p>)/, `$1\n            ${subtitulo}\n          $2`);
  }

  // Remove a barra de editor/preview para entrega final limpa
  html = html.replace(/<!-- Barra[\s\S]*?<div id="customizerBar"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/i, "");
  html = html.replace(/document\.getElementById\("customizerBar"\)\.style\.display\s*=\s*"none";/g, 'var _cb=document.getElementById("customizerBar");if(_cb)_cb.style.display="none";');
  html = html.replace(/document\.getElementById\("(ed[^"]+)"\)\.value\s*=/g, 'if(document.getElementById("$1"))document.getElementById("$1").value=');

  // Atualiza <title> estático para SEO e preview de link
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${nome} — ${bairro}, João Pessoa - PB</title>`);

  // Injeta parâmetros iniciais diretamente no objeto URLSearchParams fallback
  const paramsObj = { nome, bairro, tel, wa, tema, layout, preview: "1" };
  if (subnicho) paramsObj.subnicho = subnicho;
  if (foto) paramsObj.foto = foto;
  if (headline) paramsObj.headline = headline;
  if (subtitulo) paramsObj.subtitulo = subtitulo;
  const initPatch = `<script>
    (function(){
      if (!window.location.search) {
        var qs = new URLSearchParams(${JSON.stringify(paramsObj)}).toString();
        try { window.history.replaceState(null, "", "?" + qs); } catch(e) {}
      }
    })();
  </script>`;
  html = html.replace(/<script>\s*\n/, initPatch + "\n  <script>\n");

  fs.mkdirSync(targetDir, { recursive: true });
  const outName = `${slugify(nome)}.html`;
  const outPath = path.join(targetDir, outName);
  fs.writeFileSync(outPath, html, "utf8");

  console.log("Site gerado com sucesso:", outPath);
  console.log(`Config: nome="${nome}" | nicho=${nicho} | tema=${tema || "padrao"} | layout=${layout}`);
}

main();
