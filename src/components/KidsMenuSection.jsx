import React from 'react';
import { Check, ShieldCheck, ZoomIn, Sparkles, Info, Phone } from 'lucide-react';
import WhatsAppIcon, { PHONE_DISPLAY, PHONE_HREF, getWhatsAppUrl } from './WhatsAppIcon';

export default function KidsMenuSection({ data, lang, onPreview, onOpenAllergens }) {
  return (
    <section
      id="ninos"
      className="relative py-20 border-t border-stone-800/80 overflow-hidden bg-gradient-to-b from-stone-950 via-[#17110d] to-stone-950"
    >
      {/* Crisp Geometric Mexican Papel-Picado Scallop Trim along top border */}
      <div className="w-full overflow-hidden opacity-75 mb-8" aria-hidden="true">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2">
            <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-transparent via-amber-500/40 to-rose-500/40" />
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rotate-45 bg-amber-400 rounded-[2px]" />
              <span className="w-2.5 h-2.5 rotate-45 bg-rose-400 rounded-[2px]" />
              <span className="w-2.5 h-2.5 rotate-45 bg-teal-400 rounded-[2px]" />
              <span className="w-2.5 h-2.5 rotate-45 bg-amber-400 rounded-[2px]" />
            </div>
            <span className="h-1 flex-1 rounded-full bg-gradient-to-l from-transparent via-amber-500/40 to-teal-500/40" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading & Zero-Spice Family Trust Badge */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                {data.noSpicePromise}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold font-serif text-white tracking-tight">
              {data.heading}
            </h2>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              {data.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAllergens}
            className="self-start lg:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-700/80 text-amber-300 hover:text-amber-200 text-xs font-bold transition-colors cursor-pointer"
          >
            <Info className="w-4 h-4 text-amber-400" />
            <span>{data.allergenAction}</span>
          </button>
        </div>

        {/* 4 Large Point-and-Pick Visual Kids Cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {data.items.map((item, index) => {
            // Subtle festive Mexican accent rotation per card (Marigold, Coral-Rose, Talavera-Teal)
            const accents = [
              {
                border: 'border-amber-500/30 hover:border-amber-400/70',
                pill: 'bg-amber-500/15 text-amber-200 border-amber-500/30',
                check: 'text-amber-400',
                tag: 'bg-amber-400 text-stone-950',
              },
              {
                border: 'border-rose-500/30 hover:border-rose-400/70',
                pill: 'bg-rose-500/15 text-rose-200 border-rose-500/30',
                check: 'text-rose-400',
                tag: 'bg-rose-400 text-stone-950',
              },
              {
                border: 'border-teal-500/30 hover:border-teal-400/70',
                pill: 'bg-teal-500/15 text-teal-200 border-teal-500/30',
                check: 'text-teal-400',
                tag: 'bg-teal-400 text-stone-950',
              },
            ];
            const accent = accents[index % accents.length];

            return (
              <article
                key={item.id}
                className={`rounded-2xl bg-stone-900/90 border ${accent.border} transition-all duration-300 flex flex-col overflow-hidden group hover:-translate-y-1`}
              >
                {/* Big Appetizing Plate Stage for Kids to Point & Pick */}
                <div
                  onClick={() =>
                    onPreview({
                      src: item.image,
                      title: `${data.heading} • ${item.name}`,
                      desc: item.description,
                    })
                  }
                  className="relative aspect-[16/11] w-full bg-stone-950/80 p-5 flex items-center justify-center overflow-hidden cursor-pointer"
                >
                  <div className="absolute inset-0 bg-kids-glow opacity-80 group-hover:opacity-100 transition-opacity" />
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="relative z-10 w-full h-full object-contain drop-shadow-[0_18px_20px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-300"
                  />
                  <span
                    className={`absolute top-3 left-3 z-20 px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${accent.tag}`}
                  >
                    {item.subtitle}
                  </span>
                  <div className="absolute top-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity bg-stone-900/90 p-1.5 rounded-full text-amber-300 border border-stone-700">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                {/* Kid & Parent Friendly Info */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-white leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Clear "What's on the plate" pills for parents */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {item.includes.map((inc, idx) => (
                        <span
                          key={idx}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold ${accent.pill}`}
                        >
                          <Check className={`w-3.5 h-3.5 ${accent.check}`} />
                          {inc}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-stone-800 flex items-center justify-between gap-2 text-[11px] text-stone-400">
                      <span className="truncate">{item.dietaryNote}</span>
                      <a
                        href={getWhatsAppUrl(lang, item.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-bold shrink-0"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>{lang === 'es' ? 'Pedir' : 'Order'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Parent Customization Callout Bar */}
        <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-stone-900/80 border border-amber-500/25 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
              {data.swapNote}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full sm:w-auto">
            <a
              href={getWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold text-xs uppercase tracking-wider transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            <a
              href={PHONE_HREF}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs uppercase tracking-wider transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
