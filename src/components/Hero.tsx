import { ArrowRight } from 'lucide-react';
import { TRANSLATIONS, type Lang } from '../data/translations';
import { isExternalUrl, sanitizeSafeUrl } from '../utils/sanitize';

interface HeroProps {
  lang: Lang;
  kicker?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaUrl: string;
  explorePlansLabel?: string;
}

export function Hero({
  lang,
  kicker,
  title,
  description,
  ctaLabel,
  ctaUrl,
  explorePlansLabel,
}: HeroProps) {
  const t = TRANSLATIONS[lang].hero;
  const safeCtaUrl = sanitizeSafeUrl(ctaUrl, 'https://plitass.ai.studio/');
  const isExternal = isExternalUrl(safeCtaUrl);

  const displayKicker = lang === 'en' && kicker ? kicker : t.kicker;
  const displayTitle = lang === 'en' && title ? title : t.title;
  const displayDesc = lang === 'en' && description ? description : t.description;
  const displayCta = lang === 'en' && ctaLabel ? ctaLabel : t.createStoreLabel;
  const displayExplore = lang === 'en' && explorePlansLabel ? explorePlansLabel : t.explorePlansLabel;

  return (
    <section
      id="top"
      className="hero-bg border-b border-[#E8EFFB] pt-8 pb-8 sm:pt-12 sm:pb-11 lg:pt-15 lg:pb-13"
    >
      <div className="mx-auto max-w-[760px] px-4 text-center sm:px-6">
        <p className="text-[13.5px] font-semibold text-[#1764E8]">{displayKicker}</p>

        <h1
          className="font-display mt-2.5 text-[clamp(1.9rem,4.3vw,3.15rem)] leading-[1.16] font-bold tracking-[-0.025em] text-[#0A1931]"
          style={{ textWrap: 'balance' }}
        >
          {displayTitle}
        </h1>

        <p className="mx-auto mt-3 max-w-[56ch] text-[15px] leading-[1.65] text-[#4C6080] sm:text-[16px]">
          {displayDesc}
        </p>

        <div className="mt-5 flex flex-col items-center justify-center gap-2">
          <a
            href={safeCtaUrl}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className="btn-royal inline-flex items-center justify-center gap-1.5 rounded-xl px-5.5 py-2.5 text-[14.5px] font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1764E8] focus-visible:ring-offset-2"
          >
            <span>{displayCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#pricing"
            onClick={(e) => {
              const target = document.getElementById('pricing');
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="text-[14px] font-semibold text-[#1764E8] underline-offset-4 transition-colors hover:text-[#0F4EC4] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1764E8] rounded px-2 py-1"
          >
            {displayExplore}
          </a>
        </div>
      </div>
    </section>
  );
}
