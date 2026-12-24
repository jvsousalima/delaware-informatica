import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Globe,
  MapPin,
  Search,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CONTACT, buildWhatsAppUrl } from '../data/services';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  BlurFade,
  InteractiveSpotlight,
  MagnetWrapper,
  SplitHeadline,
  TiltedCard,
} from '../components/ui/MotionPrimitives';
import { UiverseShimmerLink, UiverseStatusPill } from '../components/ui/UiverseElements';

const PROJECT_TYPES = [
  {
    id: 'landing',
    label: 'Landing Page para WhatsApp',
    tag: 'Mais procurado',
    summary: 'Página rápida feita para transformar visitas do Google e Instagram em mensagens no WhatsApp.',
  },
  {
    id: 'institucional',
    label: 'Site Profissional + Google',
    tag: 'Autoridade local',
    summary: 'Site completo com domínio .com.br, SEO local para João Pessoa e integração com Google Meu Negócio.',
  },
  {
    id: 'automacao',
    label: 'Automação de WhatsApp e Fluxos',
    tag: 'Ganho de tempo',
    summary: 'Triagem automática, respostas inteligentes, agendamento organizado e captação de contatos 24h.',
  },
];

const NICHES = [
  'Clínica / Saúde',
  'Oficina / Serviços',
  'Estética / Salão',
  'Comércio / Restaurante',
  'Empresa / Escritório',
  'Outro negócio',
];

const DEMO_SHOWCASE = [
  {
    id: 'pet-vet',
    niche: 'Pet Shop & Veterinária',
    title: 'Clínica Veterinária & Pet Shop',
    styleTag: 'Paleta acolhedora + Agendamento por setor',
    href: '/demos/vitrine-pet-vet.html',
    accent: 'from-amber-500/15 to-emerald-500/5 border-amber-500/25',
    span: 'md:col-span-7',
  },
  {
    id: 'oficina',
    niche: 'Automotivo',
    title: 'Centro Automotivo & Oficina',
    styleTag: 'Industrial técnico + Check-in WhatsApp',
    href: '/demos/vitrine-oficina-bessa.html',
    accent: 'from-orange-500/15 to-slate-900/40 border-orange-500/25',
    span: 'md:col-span-5',
  },
  {
    id: 'odonto',
    niche: 'Saúde & Odontologia',
    title: 'Clínica Odontológica',
    styleTag: 'Editorial limpo + Triagem de consulta',
    href: '/demos/vitrine-odonto-miramar.html',
    accent: 'from-cyan-500/15 to-slate-900/40 border-cyan-500/25',
    span: 'md:col-span-5',
  },
  {
    id: 'barbearia',
    niche: 'Barbearia & Estética',
    title: 'Barbearia & Estética',
    styleTag: 'Vitrine de serviços + Clube VIP',
    href: '/demos/vitrine-barbearia-miramar.html',
    accent: 'from-emerald-500/15 to-slate-900/40 border-emerald-500/25',
    span: 'md:col-span-7',
  },
];

const PACKAGES = [
  {
    id: 'express',
    code: '01',
    name: 'Página Express Local',
    idealFor: 'Profissionais autônomos e negócios de bairro que hoje só têm Instagram ou Linktree.',
    turnaround: 'Entrega ágil',
    highlights: [
      'Design exclusivo para a sua marca (sem cara de template)',
      'Micro-triagem interativa que já monta a mensagem pro WhatsApp',
      '100% otimizada para celular e carregamento instantâneo',
      'Botão flutuante de WhatsApp + horário dinâmico de funcionamento',
    ],
    ctaLabel: 'Orçar Página Express',
  },
  {
    id: 'pro-seo',
    code: '02',
    name: 'Site Profissional + Google Local',
    idealFor: 'Empresas de João Pessoa que querem aparecer nas buscas do Google e passar confiança imediata.',
    turnaround: 'Completo + SEO',
    featured: true,
    highlights: [
      'Configuração de domínio próprio (.com.br) com cadeado HTTPS',
      'SEO técnico completo (Schema local, sitemap e Google Search Console)',
      'Estrutura pronta para rodar Google Ads com alta conversão',
      'Otimização da ficha do Google Meu Negócio conectada ao site',
    ],
    ctaLabel: 'Orçar Site + Google',
  },
  {
    id: 'automacoes',
    code: '03',
    name: 'Automações & Atendimento 24h',
    idealFor: 'Quem perde cliente por demorar a responder no WhatsApp ou quer automatizar tarefas repetitivas.',
    turnaround: 'Sob medida',
    highlights: [
      'Triagem e qualificação automática de clientes no WhatsApp',
      'Coleta automática de dados (serviço, bairro, horário) antes do atendente entrar',
      'Integração entre site, formulários, planilhas e notificações',
      'Fluxos sob medida para reduzir trabalho manual no dia a dia',
    ],
    ctaLabel: 'Orçar Automação',
  },
];

export function SitesPage({ onNavigate }) {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [selectedNiche, setSelectedNiche] = useState(NICHES[0]);

  const triageWaUrl = buildWhatsAppUrl(
    `Olá! Vim pela aba Sites & Automações da Delaware Informática. Tenho interesse em: ${selectedType.label} para meu negócio (${selectedNiche}). Podemos conversar sobre um orçamento?`
  );

  return (
    <div className="relative z-10">
      {/* HERO ASSIMÉTRICA */}
      <section className="relative overflow-hidden border-b border-white/10">
        <InteractiveSpotlight />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-[#11151B]/90 px-3 py-1.5 text-xs font-medium text-slate-300 backdrop-blur">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>João Pessoa - PB · Projetos para todo o Brasil</span>
                </div>
                <UiverseStatusPill>SITES & AUTOMAÇÕES</UiverseStatusPill>
              </div>

              <SplitHeadline
                text="Sites rápidos que colocam sua empresa no Google e trazem clientes no WhatsApp."
                className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
              />

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Chega de perder cliente porque seu negócio só tem um Linktree ou não aparece na busca. Criamos páginas sob medida, com visual exclusivo da sua marca, domínio próprio e automações para você atender mais rápido.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <MagnetWrapper strength={0.16}>
                  <UiverseShimmerLink href={triageWaUrl} className="w-full sm:w-auto">
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Pedir orçamento no WhatsApp</span>
                  </UiverseShimmerLink>
                </MagnetWrapper>

                <a
                  href="#formatos-sites"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#11151B] px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-emerald-400/40 hover:bg-[#171C24]"
                >
                  <span>Ver formatos e entregas</span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </a>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div className="rounded-lg border border-white/5 bg-[#11151B]/60 p-3.5">
                  <p className="font-mono text-[11px] text-slate-400">IDENTIDADE PRÓPRIA</p>
                  <p className="mt-1 text-sm font-semibold text-slate-100">
                    Zero template repetido
                  </p>
                </div>
                <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] p-3.5">
                  <p className="font-mono text-[11px] text-slate-400">FOCO EM CELULAR</p>
                  <p className="mt-1 text-sm font-semibold text-emerald-400">
                    Conversão direto no WhatsApp
                  </p>
                </div>
                <div className="rounded-lg border border-white/5 bg-[#11151B]/60 p-3.5">
                  <p className="font-mono text-[11px] text-slate-400">PRONTO PRO GOOGLE</p>
                  <p className="mt-1 text-sm font-semibold text-slate-100">
                    Domínio .com.br + HTTPS + SEO
                  </p>
                </div>
              </div>
            </div>

            {/* MICRO-TRIAGEM INTERATIVA */}
            <div className="min-w-0 lg:col-span-5">
              <TiltedCard>
                <div className="relative rounded-2xl border border-white/12 bg-[#11151B]/95 p-5 shadow-2xl backdrop-blur sm:p-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                        <Code2 className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-mono text-xs font-medium text-slate-200">
                        MONTE SEU PROJETO EM 2 CLIQUES
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-emerald-400">ORÇAMENTO GRÁTIS</span>
                  </div>

                  <p className="mt-4 text-xs font-mono uppercase tracking-wider text-slate-400">
                    1. O que você precisa agora?
                  </p>
                  <div className="mt-2.5 flex flex-col gap-2" role="radiogroup" aria-label="Tipo de projeto">
                    {PROJECT_TYPES.map((item) => {
                      const active = selectedType.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setSelectedType(item)}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
                            active
                              ? 'border-emerald-500/70 bg-emerald-500/12 text-white shadow-[0_0_0_1px_rgba(16,185,129,0.2)]'
                              : 'border-white/10 bg-[#0D1015] text-slate-300 hover:border-white/25'
                          }`}
                        >
                          <span className="font-medium">{item.label}</span>
                          <span className="shrink-0 font-mono text-[11px] text-emerald-400">
                            {item.tag}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-5 text-xs font-mono uppercase tracking-wider text-slate-400">
                    2. Qual o ramo do seu negócio?
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {NICHES.map((niche) => {
                      const active = selectedNiche === niche;
                      return (
                        <button
                          key={niche}
                          type="button"
                          onClick={() => setSelectedNiche(niche)}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? 'border-emerald-500/70 bg-emerald-500/15 text-emerald-300'
                              : 'border-white/10 bg-[#0D1015] text-slate-300 hover:border-white/25'
                          }`}
                        >
                          {niche}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 rounded-xl border border-white/10 bg-[#090B0E] p-3.5">
                    <p className="text-xs leading-relaxed text-slate-300">{selectedType.summary}</p>
                  </div>

                  <a
                    href={triageWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Enviar briefing no WhatsApp</span>
                  </a>
                </div>
              </TiltedCard>
            </div>
          </div>
        </div>
      </section>

      {/* BENTO ASSIMÉTRICO DE DIFERENCIAIS */}
      <section className="border-b border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BlurFade>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
              Por que fazer com a Delaware
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Estrutura pensada pra virar cliente, não só cartão de visita
            </h2>
          </BlurFade>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
            <BlurFade className="md:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-[#121921] to-[#0D1117] p-6 sm:p-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                    <Smartphone className="h-3.5 w-3.5" />
                    MOBILE-FIRST REAL
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Feito para quem abre pelo celular no Instagram ou Google Maps
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    A maioria dos acessos vem do celular. Cada página nasce com leitura limpa, carregamento quase instantâneo e botões de WhatsApp com mensagem pré-preenchida no alcance do polegar — sem formulários longos que fazem o cliente desistir.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4 font-mono text-xs text-slate-300">
                  <span className="rounded-md bg-white/5 px-2.5 py-1">Micro-triagem interativa</span>
                  <span className="rounded-md bg-white/5 px-2.5 py-1">Status aberto/fechado real</span>
                  <span className="rounded-md bg-white/5 px-2.5 py-1">Velocidade otimizada</span>
                </div>
              </div>
            </BlurFade>

            <BlurFade delay={0.05} className="md:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#11151B] p-6 sm:p-7">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#090B0E] text-emerald-400">
                    <Search className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    Pronto para aparecer no Google
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Configuramos domínio próprio (`.com.br`), certificado HTTPS, sitemap, dados estruturados (Schema local) e verificação no Google Search Console — além de alinhar com o seu Perfil da Empresa no Google.
                  </p>
                </div>
              </div>
            </BlurFade>

            <BlurFade delay={0.08} className="md:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#11151B] p-6 sm:p-7">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#090B0E] text-emerald-400">
                    <Bot className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    Automações sob medida
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Automatize o primeiro atendimento, organize pedidos que chegam fora do horário e elimine retrabalho manual integrando seu site, WhatsApp e planilhas.
                  </p>
                </div>
              </div>
            </BlurFade>

            <BlurFade delay={0.1} className="md:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#11151B] p-6 sm:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                      <Zap className="h-3.5 w-3.5" />
                      HOSPEDAGEM MODERNA E LEVE
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      Sem ficar preso em mensalidade cara de hospedagem
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      Publicamos seu projeto em infraestrutura moderna de altíssima disponibilidade (Vercel / Cloudflare) com HTTPS automático e painel de visitas para você acompanhar os resultados.
                    </p>
                  </div>
                </div>
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* VITRINE AO VIVO */}
      <section className="border-b border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BlurFade>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
              Vitrine ao vivo · Clique e teste
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Projetos demonstrativos com identidade própria
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              Cada nicho recebe paleta, tipografia e fluxo de WhatsApp diferentes — nada de sites iguais. Abra qualquer demonstração abaixo e teste no celular.
            </p>
          </BlurFade>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
            {DEMO_SHOWCASE.map((demo, idx) => (
              <BlurFade key={demo.id} delay={idx * 0.05} className={demo.span}>
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border bg-gradient-to-br p-6 sm:p-7 ${demo.accent}`}
                >
                  <div>
                    <span className="inline-flex rounded-full border border-white/15 bg-[#090B0E]/70 px-3 py-1 font-mono text-[11px] text-slate-200">
                      {demo.niche}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      {demo.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300">{demo.styleTag}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                    <a
                      href={demo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-300"
                    >
                      <span>Testar site ao vivo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        `Olá! Testei o modelo "${demo.title}" no site da Delaware Informática e quero um parecido para o meu ramo.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#090B0E]/60 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>Quero um igual pro meu ramo</span>
                    </a>
                  </div>
                </article>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* FORMATOS DE PROJETO */}
      <section id="formatos-sites" className="border-b border-white/10 bg-[#0D1117]/60 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BlurFade>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
              Formatos de entrega
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Escolha o formato ideal para o momento do seu negócio
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              Cada projeto é orçado conforme o escopo real da sua empresa — sem pacote engessado.
            </p>
          </BlurFade>

          <div className="mt-10 flex flex-col gap-5">
            {PACKAGES.map((pkg, idx) => {
              const pkgWaUrl = buildWhatsAppUrl(
                `Olá! Vim pelo site da Delaware Informática e quero um orçamento para: ${pkg.name}.`
              );
              return (
                <BlurFade key={pkg.id} delay={idx * 0.05}>
                  <article
                    className={`rounded-2xl border p-6 sm:p-8 ${
                      pkg.featured
                        ? 'border-emerald-500/45 bg-gradient-to-r from-[#121A22] to-[#0E1319]'
                        : 'border-white/10 bg-[#11151B]'
                    }`}
                  >
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                      <div className="lg:col-span-5">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-bold text-emerald-400">
                            {pkg.code}
                          </span>
                          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                            {pkg.turnaround}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-bold text-white">
                          {pkg.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">
                          {pkg.idealFor}
                        </p>
                      </div>

                      <ul className="grid gap-2.5 text-sm text-slate-200 lg:col-span-4">
                        {pkg.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-col gap-2 lg:col-span-3 lg:items-end">
                        <a
                          href={pkgWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors lg:w-auto ${
                            pkg.featured
                              ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                              : 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500 hover:text-slate-950'
                          }`}
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          <span>{pkg.ctaLabel}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </BlurFade>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#11151B] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs text-emerald-400">PRECISA TAMBÉM DE TI NA EMPRESA?</p>
              <p className="mt-1 text-base font-semibold text-white">
                Conheça nossos planos mensais de manutenção de computadores para escritórios e clínicas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/empresas')}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-[#090B0E] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
            >
              <span>Ver planos para empresas</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* RODAPÉ SIMPLES DA PÁGINA */}
      <footer className="bg-[#090B0E]/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-emerald-400" />
            <span>
              {CONTACT.brand} · Criação de Sites & Automações · João Pessoa - PB
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="transition-colors hover:text-white"
            >
              Manutenção de PCs
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/empresas')}
              className="transition-colors hover:text-white"
            >
              Planos para Empresas
            </button>
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
