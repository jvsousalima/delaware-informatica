import { ChevronDown, Instagram, Phone, MapPin } from 'lucide-react';
import { CONTACT, FAQS, buildWhatsAppUrl } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BlurFade, MagnetWrapper } from './ui/MotionPrimitives';
import { UiverseShimmerLink } from './ui/UiverseElements';

export function FaqAndFooter() {
  return (
    <>
      <section
        id="duvidas"
        aria-labelledby="faq-heading"
        className="border-b border-white/10 bg-[#0D1117]/60 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <BlurFade className="text-center">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
              Perguntas frequentes
            </p>
            <h2 id="faq-heading" className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Dúvidas sobre atendimento, garantia e planos
            </h2>
          </BlurFade>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="dlw-faq-item rounded-xl border border-white/10 bg-[#11151B] overflow-hidden"
              >
                <summary className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-white hover:bg-white/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
                  <span>{item.q}</span>
                  <ChevronDown className="dlw-chevron h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </summary>
                <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-slate-300">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#090B0E]/60 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 border-b border-white/10 pb-10 md:flex-row md:items-center md:justify-between">
            <div>
              <img
                src="/logo-delaware.jpg"
                alt="Logotipo da Delaware Informática"
                width="72"
                height="72"
                loading="lazy"
                className="mb-4 h-[72px] w-[72px] rounded-xl border border-white/10 object-cover"
              />
              <h3 className="font-display text-2xl font-bold text-white">
                {CONTACT.brand}
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-400">
                Manutenção presencial especializada em computadores, notebooks, upgrades de SSD/RAM, montagem de PCs e contratos mensais para empresas em João Pessoa - PB.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagnetWrapper strength={0.14}>
                <UiverseShimmerLink
                  href={buildWhatsAppUrl(
                    'Olá! Vim pelo site da Delaware Informática e gostaria de falar com um técnico.'
                  )}
                  className="px-5 py-3"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp {CONTACT.phoneDisplay}</span>
                </UiverseShimmerLink>
              </MagnetWrapper>

              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#11151B] px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-white/30"
              >
                <Instagram className="h-4 w-4 text-emerald-400" />
                <span>{CONTACT.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-5">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                {CONTACT.baseNeighborhood}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                {CONTACT.phoneDisplay}
              </span>
            </div>
            <p>
              © {new Date().getFullYear()} {CONTACT.brand}. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
