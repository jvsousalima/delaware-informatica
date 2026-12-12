import { useState } from 'react';
import { Building2, CheckCircle2, Shield, ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BlurFade, BorderBeam, NumberTicker } from './ui/MotionPrimitives';
import { UiverseShimmerLink } from './ui/UiverseElements';

const TIERS = [
  { id: 'essencial', label: 'Essencial', rate: 60, note: 'Manutenção preventiva + suporte remoto' },
  { id: 'padrao', label: 'Padrão', rate: 75, note: 'Preventiva + corretiva presencial prioritária' },
  { id: 'prioritario', label: 'Prioritário', rate: 90, note: 'SLA ágil + gestão completa do parque' },
];

export function BusinessPlanSection() {
  const [machines, setMachines] = useState(8);
  const [tier, setTier] = useState(TIERS[1]);

  const rawTotal = machines * tier.rate;
  const finalMonthly = Math.max(500, rawTotal);
  const floorApplied = rawTotal < 500;

  const waUrl = buildWhatsAppUrl(
    `Olá! Tenho interesse no Plano Mensal Empresarial da Delaware Informática (${tier.label} - ${machines} máquinas, estimado em R$ ${finalMonthly}/mês).`
  );

  return (
    <section
      id="empresas"
      className="border-b border-white/10 bg-[#0D1117] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <BlurFade className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
              <Building2 className="h-3.5 w-3.5" />
              <span>PARA EMPRESAS EM JOÃO PESSOA</span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
              Plano Mensal: suporte preventivo e corretivo ilimitado
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Evite paradas na operação do seu escritório, clínica ou loja. Cuidamos de parques de{' '}
              <strong className="font-semibold text-white">5 a 20 computadores</strong> com visitas preventivas, atendimento corretivo ilimitado e garantia de{' '}
              <strong className="font-semibold text-white">3 a 6 meses</strong> em peças e serviços.
            </p>

            {/* Magic UI AnimatedBeam-inspired SLA flow */}
            <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#090B0E] p-3.5 text-xs font-mono text-slate-200">
              <span className="rounded-md bg-white/5 px-2.5 py-1">Seu Parque (5–20 PCs)</span>
              <ArrowRight className="h-3.5 w-3.5 text-emerald-400" />
              <span className="rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-emerald-300">
                Delaware SLA
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-emerald-400" />
              <span className="rounded-md bg-white/5 px-2.5 py-1">Zero Paradas Operacionais</span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                'De R$ 60 a R$ 90 por computador/mês',
                'Piso contratual a partir de R$ 500/mês',
                'Preventiva periódica contra superaquecimento',
                'Garantia de 3 a 6 meses em peças e serviços',
              ].map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#11151B] p-3.5 text-sm text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </BlurFade>

          <BlurFade delay={0.12} className="min-w-0 lg:col-span-6">
            <div className="relative rounded-2xl border border-emerald-500/35 bg-[#11151B] p-6 sm:p-8 shadow-2xl">
              <BorderBeam />

              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-display text-lg font-semibold text-white">
                  Simulador de Contrato Mensal
                </h3>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  5 A 20 MÁQUINAS
                </span>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <label htmlFor="machines-range" className="text-sm font-medium text-slate-200">
                    Quantidade de computadores
                  </label>
                  <span className="font-mono text-lg font-bold text-white tabular-nums">
                    {machines} {machines === 1 ? 'máquina' : 'máquinas'}
                  </span>
                </div>
                <input
                  id="machines-range"
                  type="range"
                  min={5}
                  max={20}
                  value={machines}
                  onChange={(e) => setMachines(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-emerald-500"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-400">
                  <span>5 máquinas</span>
                  <span>12 máquinas</span>
                  <span>20 máquinas</span>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-sm font-medium text-slate-200">Nível de cobertura</p>
                <div className="mt-2.5 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Nível de cobertura">
                  {TIERS.map((item) => {
                    const selected = tier.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setTier(item)}
                        className={`rounded-xl border p-2.5 text-left transition-colors ${
                          selected
                            ? 'border-emerald-500 bg-emerald-500/15 text-white'
                            : 'border-white/10 bg-[#090B0E] text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <span className="block text-xs font-semibold">{item.label}</span>
                        <span className="mt-0.5 block font-mono text-xs text-emerald-400">
                          R$ {item.rate}/máq
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-slate-400">{tier.note}</p>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-[#090B0E] p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm text-slate-300">Investimento mensal estimado</span>
                  <span className="font-mono text-3xl font-bold text-emerald-400">
                    <NumberTicker value={finalMonthly} prefix="R$ " />
                    <span className="text-sm font-normal text-slate-400">/mês</span>
                  </span>
                </div>
                {floorApplied && (
                  <p className="mt-1.5 font-mono text-[11px] text-amber-300">
                    * Piso mínimo contratual aplicado (a partir de R$ 500/mês).
                  </p>
                )}
              </div>

              <UiverseShimmerLink href={waUrl} className="mt-6 flex w-full py-3.5">
                <WhatsAppIcon className="h-4 w-4" />
                <span>Solicitar proposta para {machines} máquinas</span>
              </UiverseShimmerLink>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-400">
                <Shield className="h-3.5 w-3.5 text-emerald-400" />
                <span>Atendimento corporativo sem fidelidade abusiva</span>
              </div>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
