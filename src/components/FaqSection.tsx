import { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { TRANSLATIONS, type Lang } from '../data/translations';
import { isExternalUrl, sanitizeSafeUrl } from '../utils/sanitize';

interface FaqSectionProps {
  lang: Lang;
  ctaLabel?: string;
  ctaUrl: string;
}

/**
 * Clean, calm editorial FAQ accordion with hairline dividers, generous spacing,
 * crisp Plus/Minus indicators, and a centered CTA directly below.
 */
export function FaqSection({ lang, ctaLabel, ctaUrl }: FaqSectionProps) {
  const t = TRANSLATIONS[lang].faq;
  const heroT = TRANSLATIONS[lang].hero;
  const [openId, setOpenId] = useState<string>('faq-1');
  const safeHref = sanitizeSafeUrl(ctaUrl, 'https://plitass.ai.studio/');
  const isExternal = isExternalUrl(safeHref);
  const displayCta = lang === 'en' && ctaLabel ? ctaLabel : heroT.createStoreLabel;

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-y border-[#E6EEFC] bg-white py-9 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[780px] px-4 sm:px-6">
        <div className="text-center">
          <p className="text-[13px] font-semibold text-[#1764E8]">{t.kicker}</p>
          <h2 className="font-display mt-1.5 text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.18] font-bold tracking-[-0.025em] text-[#0A1931]">
            {t.title}
          </h2>
          <p className="mx-auto mt-2 max-w-[52ch] text-[14.5px] leading-[1.58] text-[#526582]">
            {t.subtitle}
          </p>
        </div>

        {/* Clean borderless editorial hairline list */}
        <div className="mt-7 divide-y divide-[#E4ECFB] border-y border-[#E4ECFB]">
          {t.items.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="transition-colors">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="group flex w-full items-center justify-between gap-4 py-4.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1764E8] rounded-lg"
                >
                  <span className="flex items-baseline gap-3.5">
                    <span className="font-display text-[12px] font-bold text-[#94A3B8] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-[15.5px] font-semibold leading-[1.45] transition-colors ${
                        isOpen
                          ? 'text-[#1764E8]'
                          : 'text-[#0A1931] group-hover:text-[#1764E8]'
                      }`}
                    >
                      {item.question}
                    </span>
                  </span>

                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? 'border-[#1764E8] bg-[#1764E8] text-white'
                        : 'border-[#DCE6F8] bg-[#F8FAFF] text-[#1764E8] group-hover:border-[#1764E8]'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <p className="pb-5 pl-8 pr-6 text-[14.5px] leading-[1.7] text-[#4C6080]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Centered CTA Button directly after FAQ */}
        <div className="mt-9 flex justify-center">
          <a
            href={safeHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className="btn-royal inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-[14.5px] font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1764E8] focus-visible:ring-offset-2"
          >
            <span>{displayCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
