import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  Check,
  ChevronDown,
  Cpu,
  FileCheck2,
  MapPin,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { CONTACT, buildWhatsAppUrl } from '../data/services';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { BusinessPlanSection } from '../components/BusinessPlanSection';
import {
  BlurFade,
  InteractiveSpotlight,
  MagnetWrapper,
  SplitHeadline,
} from '../components/ui/MotionPrimitives';
import { UiverseShimmerLink, UiverseStatusPill } from '../components/ui/UiverseElements';

const B2B_BENEFITS = [
  {
    code: '01',
    icon: CalendarCheck2,
    title: 'Visitas preventivas programadas',
    desc: 'Limpeza interna, troca de pasta térmica, checagem de SSD/HD e revisão física antes que a máquina pare no meio do expediente.',
  },
  {
    code: '02',
    icon: Wrench,
    title: 'Atendimento corretivo prioritário',
    desc: 'Computador travou, não liga ou deu falha de hardware? Empresas com contrato têm prioridade de agenda e atendimento no local em João Pessoa.',
  },
  {
    code: '03',
    icon: FileCheck2,
    title: 'Previsibilidade mensal sem sustos',
    desc: 'Valor fixo por máquina (de R$ 60 a R$ 90/mês, com piso de R$ 500/mês). Você controla o orçamento de TI do escritório sem pagar avulso toda semana.',
  },
  {
    code: '04',
    icon: ShieldCheck,
    title: 'Garantia real e inventário técnico',
    desc: 'Mapeamos cada computador da sua empresa (peças, saúde de armazenamento e histórico de manutenção) com garantia real de 3 a 6 meses.',
  },
];

const B2B_FAQS = [
  {
    q: 'Minha empresa tem menos de 5 ou mais de 20 computadores. Vocês atendem?',
    a: 'Sim. Para escritórios menores (1 a 4 máquinas), o plano entra no piso mínimo de R$ 500/mês ou atendemos avulso com prioridade. Acima de 20 máquinas, montamos uma proposta personalizada após visita técnica gratuita.',
  },
  {
    q: 'O contrato exige fidelidade longa?',
    a: 'Trabalhamos com contrato transparente e sem pegadinhas. Definimos o prazo e o nível de SLA juntos no fechamento, sempre focado em manter sua operação rodando.',
  },
  {
    q: 'As visitas presenciais em João Pessoa têm taxa extra no plano mensal?',
    a: 'Não. As visitas preventivas e corretivas previstas no plano já estão incluídas no valor mensal para empresas em João Pessoa (Miramar, Manaíra, Tambaú, Cabo Branco, Altiplano, Bancários, Bessa, Torre e região).',
  },
  {
    q: 'E se precisar trocar alguma peça (SSD, fonte, memória RAM)?',
    a: 'A mão de obra de diagnóstico e troca já entra no contrato. Você só aprova e paga o valor da peça nova com transparência total e garantia de 3 a 6 meses.',
  },
];

export function EmpresasPage({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);

  const b2bWaUrl = buildWhatsAppUrl(
    'Olá! Vim pela aba Para Empresas da Delaware Informática e quero uma proposta de contrato mensal de manutenção de computadores.'
  );

  return (
    <div className="relative z-10">
      {/* HERO B2B */}
      <section className="relative overflow-hidden border-b border-white/10">
        <InteractiveSpotlight />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-[#11151B]/90 px-3 py-1.5 text-xs font-medium text-slate-300 backdrop-blur">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>Atendimento presencial em toda João Pessoa - PB</span>
              </div>
              <UiverseStatusPill>INFORMÁTICA POR ASSINATURA</UiverseStatusPill>
            </div>

            <SplitHeadline
              text="Manutenção mensal de computadores para empresas que não podem parar."
              className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.3rem] lg:leading-[1.08]"
            />

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Tenha um técnico dedicado para o seu escritório, clínica, loja ou contabilidade em João Pessoa por um valor mensal previsível — com visitas preventivas, atendimento prioritário e garantia real de {CONTACT.warrantyRange}.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <MagnetWrapper strength={0.16}>
                <UiverseShimmerLink href={b2bWaUrl} className="w-full sm:w-auto">
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Solicitar visita técnica gratuita</span>
                </UiverseShimmerLink>
              </MagnetWrapper>

              <a
                href="#empresas"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#11151B] px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-emerald-400/40 hover:bg-[#171C24]"
              >
                <span>Simular valor mensal</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] p-3.5">
                <p className="font-mono text-[11px] text-slate-400">VALOR POR MÁQUINA</p>
                <p className="mt-1 text-sm font-semibold text-emerald-400">
                  R$ 60 a R$ 90/mês
                </p>
              </div>
              <div className="rounded-lg border border-white/5 bg-[#11151B]/60 p-3.5">
                <p className="font-mono text-[11px] text-slate-400">PARQUE IDEAL</p>
                <p className="mt-1 text-sm font-semibold text-slate-100">
                  5 a 20+ computadores
                </p>
              </div>
              <div className="rounded-lg border border-white/5 bg-[#11151B]/60 p-3.5">
                <p className="font-mono text-[11px] text-slate-400">VISITA DIAGNÓSTICA</p>
                <p className="mt-1 text-sm font-semibold text-slate-100">
                  Gratuita em João Pessoa
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIMULADOR INTERATIVO DE CONTRATO MENSAL */}
      <BusinessPlanSection />

      {/* O QUE ESTÁ INCLUÍDO NO CONTRATO (LISTA EDITORIAL ASSIMÉTRICA) */}
      <section className="border-b border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BlurFade>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
              Como funciona a assinatura
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              O que sua empresa ganha com contrato mensal
            </h2>
          </BlurFade>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {B2B_BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <BlurFade key={item.code} delay={idx * 0.05}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#11151B] p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs font-bold text-slate-500">
                          {item.code}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </BlurFade>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ B2B */}
      <section className="border-b border-white/10 bg-[#0D1117]/60 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <BlurFade>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
              Dúvidas frequentes B2B
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Perguntas sobre o contrato mensal
            </h2>
          </BlurFade>

          <div className="mt-8 flex flex-col gap-3">
            {B2B_FAQS.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-xl border border-white/10 bg-[#11151B]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white sm:text-base"
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-emerald-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-slate-300">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs text-emerald-400">TAMBÉM PRECISA DE SITE PROFISSIONAL?</p>
              <p className="mt-1 text-base font-semibold text-white">
                Criamos sites rápidos e automações de WhatsApp para empresas de João Pessoa.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/sites')}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              <span>Ver Sites & Automações</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* RODAPÉ SIMPLES */}
      <footer className="bg-[#090B0E]/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-emerald-400" />
            <span>
              {CONTACT.brand} · Contratos Mensais de TI · João Pessoa - PB
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="transition-colors hover:text-white"
            >
              Manutenção Avulsa
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/sites')}
              className="transition-colors hover:text-white"
            >
              Sites & Automações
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
