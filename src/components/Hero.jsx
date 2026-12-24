import { useState } from 'react';
import { MapPin, ShieldCheck, Wrench, ArrowDownRight, Cpu } from 'lucide-react';
import { CONTACT, buildWhatsAppUrl } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  InteractiveSpotlight,
  MagnetWrapper,
  SplitHeadline,
  TiltedCard,
} from './ui/MotionPrimitives';
import { UiverseShimmerLink, UiverseStatusPill } from './ui/UiverseElements';

const QUICK_PROFILES = [
  {
    id: 'notebook',
    label: 'Notebook lento / aquecendo',
    recommended: 'Combo Limpeza + Formatação Notebook',
    price: 'A partir de R$ 270,00',
    detail: 'Desmontagem, troca de pasta térmica, limpeza de cooler e sistema novo com drivers oficiais.',
  },
  {
    id: 'pc',
    label: 'PC desktop / gamer',
    recommended: 'Combo Limpeza + Formatação PC',
    price: 'A partir de R$ 200,00',
    detail: 'Higienização interna completa, pasta térmica renovada e sistema otimizado no mesmo dia.',
  },
  {
    id: 'urgencia',
    label: 'Urgência 24h (não liga / travou)',
    recommended: 'Atendimento Técnico 24h (Urgência)',
    price: 'Orçamento grátis',
    detail: 'Atendimento prioritário 24h em João Pessoa para PCs, notebooks e empresas que não podem parar.',
  },
  {
    id: 'impressora',
    label: 'Impressora / Wi-Fi com falha',
    recommended: 'Impressoras, Wi-Fi e Periféricos',
    price: 'A partir de R$ 90,00',
    detail: 'Configuração presencial e correção de falhas em impressoras USB/Wi-Fi e rede local.',
  },
  {
    id: 'empresa',
    label: 'Empresa (5 a 20 máquinas)',
    recommended: 'Plano Mensal Preventivo + Corretivo',
    price: 'A partir de R$ 500/mês',
    detail: 'Manutenção presencial de R$ 60 a R$ 90 por computador/mês com garantia de 3 a 6 meses.',
  },
];

const DELIVERY_MODES = [
  { id: 'miramar', label: 'Levar no Miramar (Taxa R$ 0)' },
  { id: 'domicilio', label: 'Visita em JP (Taxa R$ 60)' },
  { id: 'orcamento', label: 'Só orçamento rápido' },
];

export function Hero() {
  const [selectedProfile, setSelectedProfile] = useState(QUICK_PROFILES[0]);
  const [deliveryMode, setDeliveryMode] = useState(DELIVERY_MODES[0]);

  const heroWaUrl = buildWhatsAppUrl(
    `Olá! Preciso de atendimento na Delaware Informática para: ${selectedProfile.recommended} (${selectedProfile.price}). Preferência: ${deliveryMode.label}.`
  );

  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-white/10 tech-grid-bg"
    >
      <InteractiveSpotlight />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-[#11151B]/90 px-3 py-1.5 text-xs font-medium text-slate-300 backdrop-blur">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>Base no Miramar · Toda João Pessoa - PB</span>
              </div>
              <UiverseStatusPill>TÉCNICO 24H PARA URGÊNCIAS</UiverseStatusPill>
            </div>

            <SplitHeadline
              text="Manutenção técnica de precisão para PCs, notebooks e empresas."
              className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
            />

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Limpeza profunda com troca de pasta térmica, formatação limpa, upgrades de SSD/RAM, montagem sob medida e contratos mensais para escritórios em João Pessoa. Garantia real de {CONTACT.warrantyRange}.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <MagnetWrapper strength={0.16}>
                <UiverseShimmerLink
                  href={buildWhatsAppUrl(
                    'Olá! Vim pelo site da Delaware Informática e quero agendar um atendimento.'
                  )}
                  className="w-full sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Agendar pelo WhatsApp</span>
                </UiverseShimmerLink>
              </MagnetWrapper>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#11151B] px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-emerald-400/40 hover:bg-[#171C24]"
              >
                <span>Ver tabela de preços</span>
                <ArrowDownRight className="h-4 w-4 text-slate-400" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div className="rounded-lg border border-white/5 bg-[#11151B]/60 p-3.5">
                <p className="font-mono text-[11px] text-slate-400">GARANTIA REAL</p>
                <p className="mt-1 text-sm font-semibold text-slate-100">
                  {CONTACT.warrantyRange}
                </p>
              </div>
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] p-3.5">
                <p className="font-mono text-[11px] text-slate-400">RETIRADA NO MIRAMAR</p>
                <p className="mt-1 text-sm font-semibold text-emerald-400">
                  Taxa R$ 0,00 (agendado)
                </p>
              </div>
              <div className="rounded-lg border border-white/5 bg-[#11151B]/60 p-3.5">
                <p className="font-mono text-[11px] text-slate-400">DOMICÍLIO JOÃO PESSOA</p>
                <p className="mt-1 text-sm font-semibold text-slate-100">
                  Taxa única R$ {CONTACT.homeFee},00
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <TiltedCard>
              <div className="relative rounded-2xl border border-white/12 bg-[#11151B]/95 p-5 sm:p-6 shadow-2xl backdrop-blur">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                      <Wrench className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-200">
                      TRIAGEM RÁPIDA DE SERVIÇO
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                    <Cpu className="h-3.5 w-3.5" />
                    SLA ÁGIL
                  </span>
                </div>

                <p className="mt-4 text-sm text-slate-300">
                  Selecione o cenário mais próximo do seu equipamento:
                </p>

                <div className="mt-3 flex flex-col gap-2" role="radiogroup" aria-label="Cenário do equipamento">
                  {QUICK_PROFILES.map((profile) => {
                    const active = selectedProfile.id === profile.id;
                    return (
                      <button
                        key={profile.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedProfile(profile)}
                        className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
                          active
                            ? 'border-emerald-500/70 bg-emerald-500/12 text-white shadow-[0_0_0_1px_rgba(16,185,129,0.2)]'
                            : 'border-white/10 bg-[#0D1015] text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <span className="font-medium">{profile.label}</span>
                        <span className="font-mono text-xs font-semibold text-emerald-400">
                          {profile.price}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  2. Como prefere o atendimento?
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Preferência de atendimento">
                  {DELIVERY_MODES.map((mode) => {
                    const active = deliveryMode.id === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setDeliveryMode(mode)}
                        className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                          active
                            ? 'border-emerald-500/70 bg-emerald-500/15 text-emerald-300'
                            : 'border-white/10 bg-[#0D1015] text-slate-300 hover:border-white/25'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-xl border border-white/10 bg-[#090B0E] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] text-slate-400">
                        SERVIÇO RECOMENDADO
                      </p>
                      <p className="mt-1 font-display text-base font-semibold text-white">
                        {selectedProfile.recommended}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-300">
                      {selectedProfile.price}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {selectedProfile.detail}
                  </p>
                </div>

                <UiverseShimmerLink href={heroWaUrl} className="mt-5 flex w-full py-3">
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Solicitar este atendimento</span>
                </UiverseShimmerLink>

                <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Atendimento direto com técnico · {CONTACT.phoneDisplay}</span>
                </div>
              </div>
            </TiltedCard>
          </div>
        </div>
      </div>
    </section>
  );
}
