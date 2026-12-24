import { ArrowRight, Check } from 'lucide-react';
import type { PricingPlan } from '../data/siteConfig';
import { TRANSLATIONS, type Lang } from '../data/translations';
import { isExternalUrl, sanitizeSafeUrl } from '../utils/sanitize';

interface PricingSectionProps {
  lang: Lang;
  plans: PricingPlan[];
  createStoreUrl: string;
}

const PLAN_ACCENT_BAR: Record<string, string> = {
  free: 'bg-[#16A34A]',
  basic: 'bg-[#2563EB]',
  starter: 'bg-gradient-to-r from-[#1764E8] via-[#2473F5] to-[#0F4EC4]',
  advance: 'bg-[#0A1931]',
};

const PLAN_CARD_HIGHLIGHT: Record<string, string> = {
  free: 'border-[#BBE5C8] ring-2 ring-[#16A34A]/10 shadow-[0_14px_32px_-16px_rgba(22,163,74,0.22)] hover:border-[#16A34A]',
  basic: 'border-[#B9D3FC] ring-2 ring-[#2563EB]/10 shadow-[0_14px_32px_-16px_rgba(37,99,235,0.24)] hover:border-[#2563EB]',
  starter: 'border-2 border-[#1764E8] ring-4 ring-[#1764E8]/15 shadow-[0_24px_54px_-18px_rgba(23,100,232,0.45)]',
  advance: 'border-[#B8C7DE] ring-2 ring-[#0A1931]/10 shadow-[0_16px_36px_-16px_rgba(10,25,49,0.26)] hover:border-[#0A1931]',
};

export function PricingSection({ lang, plans, createStoreUrl }: PricingSectionProps) {
  const t = TRANSLATIONS[lang].pricing;
  const safeHref = sanitizeSafeUrl(createStoreUrl, 'https://plitass.ai.studio/');
  const isExternal = isExternalUrl(safeHref);

  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-y border-[#DCE6F8] bg-gradient-to-b from-[#F0F6FF] via-[#F6F9FF] to-[#F0F6FF] py-8 sm:py-11 lg:py-14"
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="mx-auto max-w-[580px] text-center">
          <p className="text-[13px] font-semibold text-[#1764E8]">{t.kicker}</p>
          <h2 className="font-display mt-1.5 text-[clamp(1.65rem,3vw,2.3rem)] leading-[1.18] font-bold tracking-[-0.025em] text-[#0A1931]">
            {t.title}
          </h2>
          <p className="mt-2 text-[14.5px] leading-[1.58] text-[#4C6080]">{t.subtitle}</p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
          {plans.map((plan) => {
            const loc = t.plans[plan.id];
            const displayName = lang === 'en' ? plan.name : loc?.name || plan.name;
            const displayCadence = loc?.cadence || plan.cadence;
            const displaySummary = loc?.summary || plan.summary;
            const displayFeatures = loc?.features || plan.features;
            const badge = t.planBadges[plan.id];

            return (
              <article
                key={plan.id}
                className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-200 hover:-translate-y-1 ${
                  PLAN_CARD_HIGHLIGHT[plan.id] || 'border-[#CFE0FB]'
                }`}
              >
                {/* Top accent bar highlights every plan without changing layout */}
                {plan.highlighted ? (
                  <div
                    className={`absolute inset-x-0 top-0 py-1.5 text-center text-[11px] font-semibold tracking-wide text-white ${PLAN_ACCENT_BAR.starter}`}
                  >
                    {t.popularBadge}
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 ${
                      PLAN_ACCENT_BAR[plan.id] || 'bg-[#1764E8]'
                    }`}
                  />
                )}

                <div className={plan.highlighted ? 'pt-6' : 'pt-2'}>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-[19px] font-bold text-[#0A1931]">
                      {displayName}
                    </h3>
                    {plan.id === 'free' && badge && (
                      <span className="text-[11.5px] font-semibold text-[#15803D]">{badge}</span>
                    )}
                    {plan.id === 'basic' && badge && (
                      <span className="text-[11.5px] font-semibold text-[#2563EB]">{badge}</span>
                    )}
                    {plan.id === 'advance' && badge && (
                      <span className="text-[11.5px] font-semibold text-[#0A1931]">{badge}</span>
                    )}
                  </div>

                  <div
                    className={`mt-4 rounded-xl px-4 py-3.5 ${
                      plan.highlighted
                        ? 'bg-[#EFF5FF] ring-1 ring-[#1764E8]/15'
                        : plan.id === 'free'
                          ? 'bg-[#F0FDF4]'
                          : plan.id === 'advance'
                            ? 'bg-[#F1F5F9]'
                            : 'bg-[#F4F8FF]'
                    }`}
                  >
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`font-display text-[36px] leading-none font-extrabold tracking-[-0.03em] tabular-nums ${
                          plan.highlighted ? 'text-[#1764E8]' : 'text-[#0A1931]'
                        }`}
                      >
                        {plan.priceLabel}
                      </span>
                      <span className="text-[14px] font-semibold text-[#526582]">
                        {displayCadence}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-[13.5px] leading-[1.6] text-[#4C6080]">
                    {displaySummary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#E6EEFC] pt-4 text-[13.5px] text-[#334155]">
                    {displayFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 text-[#1764E8] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={safeHref}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className={`mt-7 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-[14px] font-semibold transition-all whitespace-nowrap ${
                    plan.highlighted
                      ? 'btn-royal text-white'
                      : 'border border-[#1764E8]/35 bg-[#F4F8FF] text-[#1764E8] hover:bg-[#1764E8] hover:text-white'
                  }`}
                >
                  <span>{plan.id === 'free' ? t.startFreeBtn : t.choosePlanBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
