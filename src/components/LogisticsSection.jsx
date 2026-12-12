import { MapPin, Truck } from 'lucide-react';
import { CONTACT, NEIGHBORHOODS, buildWhatsAppUrl } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BlurFade, BorderBeam, MarqueeStrip, TiltedCard } from './ui/MotionPrimitives';

export function LogisticsSection() {
  return (
    <section id="atendimento" className="border-b border-white/10 bg-[#090B0E] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <BlurFade className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
            Logística e cobertura local
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Base no Miramar ou atendimento no seu endereço
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Escolha entre trazer seu equipamento com horário marcado sem taxa ou solicitar visita técnica em qualquer bairro de João Pessoa.
          </p>
        </BlurFade>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <BlurFade>
            <TiltedCard className="h-full">
              <div className="relative h-full rounded-2xl border border-emerald-500/35 bg-[#11151B] p-6 sm:p-7">
                <BorderBeam />
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span className="rounded-md bg-emerald-500/15 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                    TAXA R$ 0,00
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  Entrega e retirada agendada no Miramar
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Você agenda o melhor horário pelo WhatsApp, deixa o computador ou notebook na nossa base no bairro Miramar e retira pronto, sem custo de deslocamento.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    'Olá! Quero agendar a entrega do meu equipamento na base do Miramar (sem taxa).'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Agendar horário no Miramar</span>
                </a>
              </div>
            </TiltedCard>
          </BlurFade>

          <BlurFade delay={0.08}>
            <TiltedCard className="h-full">
              <div className="h-full rounded-2xl border border-white/10 bg-[#11151B] p-6 sm:p-7 hover:border-white/25 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-slate-200">
                    <Truck className="h-5 w-5" />
                  </span>
                  <span className="rounded-md border border-white/15 bg-[#090B0E] px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                    TAXA ÚNICA R$ {CONTACT.homeFee},00
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  Atendimento a domicílio em toda João Pessoa
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Prefere comodidade? Nossa equipe vai até sua residência ou empresa em qualquer bairro de João Pessoa com taxa fixa de deslocamento de R$ {CONTACT.homeFee},00.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    'Olá! Gostaria de solicitar atendimento a domicílio em João Pessoa (taxa de R$ 60,00).'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-100 hover:text-emerald-300"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Solicitar visita técnica</span>
                </a>
              </div>
            </TiltedCard>
          </BlurFade>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#11151B] p-5">
          <MarqueeStrip
            items={[...NEIGHBORHOODS, 'Cabo Branco', 'Expedicionários', 'Tambiá', 'Jardim Oceania']}
            label="Principais zonas atendidas diariamente em João Pessoa"
          />
        </div>
      </div>
    </section>
  );
}
