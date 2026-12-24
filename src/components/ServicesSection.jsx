import { useState } from 'react';
import { Check, Clock } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES, buildWhatsAppUrl } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BlurFade, NumberTicker, TiltedCard } from './ui/MotionPrimitives';

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState('todos');

  const filteredServices =
    activeCategory === 'todos'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="servicos" className="border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <BlurFade>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
                Tabela de Serviços · Valores transparentes
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Serviços avulsos e combos recomendados
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Valores iniciais conforme porte da máquina (PC corporativo, workstation ou gamer). Clique para abrir o WhatsApp com o serviço selecionado.
              </p>
            </div>

            <div
              className="flex flex-nowrap overflow-x-auto gap-2 pb-1"
              role="tablist"
              aria-label="Filtrar serviços por categoria"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`dlw-tab relative shrink-0 rounded-lg border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                      isActive
                        ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                        : 'border-white/10 bg-[#11151B] text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>
        </BlurFade>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, index) => {
            const waUrl = buildWhatsAppUrl(
              `Olá! Gostaria de agendar o serviço "${service.name}" (${service.priceLabel}) na Delaware Informática.`
            );
            const spanClass =
              service.featured && filteredServices.length > 3 ? 'lg:col-span-2' : '';

            return (
              <BlurFade key={service.id} delay={Math.min(index * 0.04, 0.2)} className={spanClass}>
                <TiltedCard className="h-full">
                  <article
                    className={`relative flex h-full flex-col justify-between rounded-2xl border p-6 transition-colors ${
                      service.featured
                        ? 'border-emerald-500/45 bg-gradient-to-br from-[#12181F] to-[#0E1319]'
                        : 'border-white/10 bg-[#11151B] hover:border-white/25'
                    }`}
                  >

                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          {service.turnaround}
                        </span>
                        {service.badge && (
                          <span className="rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                            {service.badge}
                          </span>
                        )}
                      </div>

                      <div className={service.featured ? 'mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between' : 'mt-4'}>
                        <div>
                          <h3 className="font-display text-xl font-semibold text-white">
                            {service.name}
                          </h3>
                          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                            {service.summary}
                          </p>
                        </div>

                        <div className={service.featured ? 'shrink-0 sm:text-right' : 'mt-3'}>
                          {service.price > 0 && (
                            <span className="block font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
                              A partir de
                            </span>
                          )}
                          <p className="font-mono text-2xl font-bold text-emerald-400">
                            {service.price > 0 ? (
                              <NumberTicker value={service.price} prefix="R$ " suffix=",00" />
                            ) : (
                              'Grátis'
                            )}
                          </p>
                        </div>
                      </div>

                      <ul className="mt-5 grid gap-2 border-t border-white/10 pt-4 text-xs text-slate-300 sm:grid-cols-1">
                        {service.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-6 inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                        service.featured
                          ? 'border-emerald-500 bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                          : 'border-white/15 bg-[#090B0E] text-slate-100 hover:border-emerald-400/50 hover:text-emerald-300'
                      }`}
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Agendar via WhatsApp</span>
                    </a>
                  </article>
                </TiltedCard>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
