import { PackagePlus, Repeat2 } from 'lucide-react';
import { TRANSLATIONS, type Lang } from '../data/translations';

interface SellingModesSectionProps {
  lang: Lang;
}

/**
 * Compact 2-option section directly above FAQ with step-by-step instructions
 * for both selling own inventory and reselling Plitas supplier products.
 */
export function SellingModesSection({ lang }: SellingModesSectionProps) {
  const t = TRANSLATIONS[lang].selling;

  return (
    <section
      id="selling-options"
      className="scroll-mt-20 border-t border-[#E6EEFC] bg-white py-8 sm:py-11 lg:py-14"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mx-auto max-w-[600px] text-center">
          <p className="text-[13px] font-semibold text-[#1764E8]">{t.kicker}</p>
          <h2 className="font-display mt-1.5 text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.18] font-bold tracking-[-0.025em] text-[#0A1931]">
            {t.title}
          </h2>
          <p className="mt-2 text-[14.5px] leading-[1.58] text-[#4C6080]">{t.subtitle}</p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:gap-5">
          {/* Option 1: Own Products */}
          <article className="rounded-2xl border border-[#E4ECFB] bg-[#F8FAFF] p-5 transition-colors hover:border-[#BFD4FA] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1764E8] ring-1 ring-[#DCE6F8]">
                <PackagePlus className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[12.5px] font-semibold text-[#526582]">{t.ownBadge}</span>
            </div>

            <h3 className="font-display mt-3.5 text-[18px] font-bold text-[#0A1931]">
              {t.ownTitle}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#4C6080]">{t.ownDesc}</p>

            <ol className="mt-4 space-y-2.5 border-t border-[#E4ECFB] pt-4 text-[13.5px] leading-[1.55] text-[#334155]">
              {t.ownSteps.map((step, idx) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white font-display text-[11px] font-bold text-[#1764E8] ring-1 ring-[#DCE6F8] tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </article>

          {/* Option 2: Resell Our Products */}
          <article className="rounded-2xl border border-[#1764E8]/35 bg-[#F4F8FF] p-5 transition-colors hover:border-[#1764E8]/60 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1764E8] text-white">
                <Repeat2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[12.5px] font-semibold text-[#1764E8]">{t.resellBadge}</span>
            </div>

            <h3 className="font-display mt-3.5 text-[18px] font-bold text-[#0A1931]">
              {t.resellTitle}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#4C6080]">{t.resellDesc}</p>

            <ol className="mt-4 space-y-2.5 border-t border-[#D6E4FB] pt-4 text-[13.5px] leading-[1.55] text-[#334155]">
              {t.resellSteps.map((step, idx) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1764E8] font-display text-[11px] font-bold text-white tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
