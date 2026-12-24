import { CreditCard, Truck } from 'lucide-react';
import { TRANSLATIONS, type Lang } from '../data/translations';
import { PlitasLogo } from './PlitasLogo';

interface PartnersMarqueeProps {
  lang: Lang;
}

/**
 * Accurate brand-colored vector logo marks using verified official hex colors
 * for Bangladesh delivery couriers and payment gateways.
 * Inline SVG ensures 100% CSP compliance and razor-sharp rendering with zero broken links.
 */
function DeliveryMark({
  name,
  compact = false,
}: {
  name: 'pathao' | 'steadfast' | 'redx' | 'paperfly';
  compact?: boolean;
}) {
  const tileClass = compact
    ? 'flex h-[58px] w-full items-center justify-center rounded-xl border bg-white px-3 select-none'
    : 'flex h-[66px] w-[196px] shrink-0 items-center justify-center rounded-xl border bg-white px-4 select-none';

  if (name === 'pathao') {
    return (
      <div className={`${tileClass} border-[#F2CECE]`}>
        <svg viewBox="0 0 160 40" className="h-7.5 w-auto" aria-label="Pathao Courier">
          <rect x="2" y="4" width="32" height="32" rx="8" fill="#E83330" />
          <path
            d="M12.5 30V11h6.8c3.6 0 6.2 2.4 6.2 5.9s-2.6 5.9-6.2 5.9H16.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="42"
            y="25.5"
            fill="#182229"
            fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            fontSize="21"
            fontWeight="800"
            letterSpacing="-0.03em"
          >
            pathao
          </text>
          <text
            x="43"
            y="34.5"
            fill="#E83330"
            fontFamily="DM Sans, system-ui, sans-serif"
            fontSize="7.5"
            fontWeight="700"
            letterSpacing="0.16em"
          >
            COURIER
          </text>
        </svg>
      </div>
    );
  }

  if (name === 'steadfast') {
    return (
      <div className={`${tileClass} border-[#BCEBD7]`}>
        <svg viewBox="0 0 172 40" className="h-7.5 w-auto" aria-label="Steadfast Courier">
          <path
            d="M4 11.5L17 5l13 6.5v10.2c0 6.8-5.1 11.6-13 13.8-7.9-2.2-13-7-13-13.8V11.5z"
            fill="#00BF6F"
          />
          <path
            d="M11 20l4 4 8-8.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="38"
            y="24.5"
            fill="#2A292B"
            fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            fontSize="19.5"
            fontWeight="800"
            letterSpacing="-0.025em"
          >
            Steadfast
          </text>
          <text
            x="39"
            y="34"
            fill="#00BF6F"
            fontFamily="DM Sans, system-ui, sans-serif"
            fontSize="7.5"
            fontWeight="700"
            letterSpacing="0.16em"
          >
            COURIER
          </text>
        </svg>
      </div>
    );
  }

  if (name === 'redx') {
    return (
      <div className={`${tileClass} border-[#F5C6C0]`}>
        <svg viewBox="0 0 148 40" className="h-7.5 w-auto" aria-label="REDX Delivery">
          <rect x="4" y="6" width="28" height="28" rx="6" fill="#CA1600" />
          <path
            d="M11.5 13.5L24.5 26.5M24.5 13.5L11.5 26.5"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <text
            x="40"
            y="28"
            fill="#2D2D2D"
            fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            fontSize="24.5"
            fontWeight="900"
            letterSpacing="0.01em"
          >
            RED
          </text>
          <text
            x="94"
            y="28"
            fill="#CA1600"
            fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            fontSize="24.5"
            fontWeight="900"
          >
            X
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className={`${tileClass} border-[#BDE2F6]`}>
      <svg viewBox="0 0 166 40" className="h-7.5 w-auto" aria-label="Paperfly">
        <path d="M4 21.5L29 7l-6.8 25.5-6.8-7.4L4 21.5z" fill="#0095DA" />
        <path d="M15.4 25.1L29 7 11.4 23.6l4 1.5z" fill="#026AA2" />
        <text
          x="37"
          y="27"
          fill="#026AA2"
          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
          fontSize="21"
          fontWeight="800"
          letterSpacing="-0.025em"
        >
          Paperfly
        </text>
      </svg>
    </div>
  );
}

function PaymentMark({
  name,
  compact = false,
}: {
  name: 'bkash' | 'nagad' | 'rocket' | 'sslcommerz' | 'shurjopay';
  compact?: boolean;
}) {
  const tileClass = compact
    ? 'flex h-[58px] w-full items-center justify-center rounded-xl border bg-white px-3 select-none'
    : 'flex h-[66px] w-[196px] shrink-0 items-center justify-center rounded-xl border bg-white px-4 select-none';

  if (name === 'bkash') {
    return (
      <div className={`${tileClass} border-[#F5C1DA]`}>
        <svg viewBox="0 0 156 40" className="h-7.5 w-auto" aria-label="bKash">
          <path d="M20 4L8.5 16.8l10.8 3.6L30.5 10.6z" fill="#E2136E" />
          <path d="M19.3 20.4L13.6 35.5l13-16-7.3 0.9z" fill="#C20F5E" />
          <path d="M8.5 16.8L3.8 21l9.2 3.5 6.3-4.1z" fill="#F03D8C" />
          <path d="M30.5 10.6l5.5 2-5.8 6z" fill="#9E0B4B" />
          <text
            x="43"
            y="27.5"
            fill="#E2136E"
            fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            fontSize="24"
            fontWeight="800"
            letterSpacing="-0.03em"
          >
            bKash
          </text>
        </svg>
      </div>
    );
  }

  if (name === 'nagad') {
    return (
      <div className={`${tileClass} border-[#F9D0B5]`}>
        <svg viewBox="0 0 150 40" className="h-7.5 w-auto" aria-label="Nagad">
          <circle cx="20" cy="20" r="15" fill="#F26522" />
          <path
            d="M12.5 25c2-6.2 7.8-10.2 13.5-8.5-3.2 1.6-5.2 4.2-6 7.4 2.2-.7 4.4-.3 6 .9-4.3 2.9-9.5 3-13.5.2z"
            fill="#FFFFFF"
          />
          <text
            x="42"
            y="27.5"
            fill="#592121"
            fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            fontSize="22.5"
            fontWeight="800"
            letterSpacing="-0.025em"
          >
            Nagad
          </text>
        </svg>
      </div>
    );
  }

  if (name === 'rocket') {
    return (
      <div className={`${tileClass} border-[#C6D0F9]`}>
        <svg viewBox="0 0 160 40" className="h-7.5 w-auto" aria-label="Rocket by Dutch-Bangla Bank">
          <circle cx="20" cy="20" r="15" fill="#8C3494" />
          <path
            d="M20 8.5c4.2 3.8 5.6 9.5 4.2 14.8l-4.2-2.5-4.2 2.5c-1.4-5.3 0-11 4.2-14.8z"
            fill="#FFFFFF"
          />
          <circle cx="20" cy="16" r="2.2" fill="#1032CF" />
          <path d="M17 25.5h6L20 31z" fill="#FFE6A9" />
          <text
            x="42"
            y="25.5"
            fill="#8C3494"
            fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            fontSize="21.5"
            fontWeight="800"
            letterSpacing="-0.02em"
          >
            Rocket
          </text>
          <text
            x="43"
            y="34.5"
            fill="#151E3E"
            fontFamily="DM Sans, system-ui, sans-serif"
            fontSize="7"
            fontWeight="700"
            letterSpacing="0.12em"
          >
            DUTCH-BANGLA
          </text>
        </svg>
      </div>
    );
  }

  if (name === 'sslcommerz') {
    return (
      <div className={`${tileClass} border-[#CBD9F7]`}>
        <svg viewBox="0 0 192 40" className="h-6.5 w-auto" aria-label="SSLCOMMERZ">
          <rect x="3" y="6" width="28" height="28" rx="7" fill="#0F3D91" />
          <path
            d="M11.5 20l3.8 3.8L23 15"
            stroke="#60A5FA"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="39"
            y="26.5"
            fill="#0F3D91"
            fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            fontSize="18"
            fontWeight="800"
            letterSpacing="-0.015em"
          >
            SSL
          </text>
          <text
            x="72"
            y="26.5"
            fill="#1764E8"
            fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            fontSize="18"
            fontWeight="800"
            letterSpacing="-0.015em"
          >
            COMMERZ
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className={`${tileClass} border-[#BCEBD7]`}>
      <svg viewBox="0 0 166 40" className="h-7.5 w-auto" aria-label="shurjoPay">
        <circle cx="20" cy="20" r="14.5" fill="#0F766E" />
        <circle cx="20" cy="20" r="6.5" fill="#FACC15" />
        <path
          d="M20 7.5v3.2M20 29.3v3.2M7.5 20h3.2M29.3 20h3.2"
          stroke="#FFE6A9"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <text
          x="42"
          y="26.5"
          fill="#0F766E"
          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
          fontSize="20"
          fontWeight="800"
          letterSpacing="-0.025em"
        >
          shurjo
        </text>
        <text
          x="104"
          y="26.5"
          fill="#F26522"
          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
          fontSize="20"
          fontWeight="800"
          letterSpacing="-0.025em"
        >
          Pay
        </text>
      </svg>
    </div>
  );
}

const DELIVERY_PARTNERS = ['pathao', 'steadfast', 'redx', 'paperfly'] as const;
const PAYMENT_PARTNERS = ['bkash', 'nagad', 'rocket', 'sslcommerz', 'shurjopay'] as const;

/**
 * Unique "All-in-One Commerce Hub" showcasing Plitas connected directly to
 * Bangladesh's top 4 delivery couriers and 5 payment gateways in one unified place,
 * accompanied by a subtle continuous auto-scrolling strip below.
 */
export function PartnersMarquee({ lang }: PartnersMarqueeProps) {
  const t = TRANSLATIONS[lang].partners;

  return (
    <section
      id="partners"
      className="scroll-mt-20 overflow-hidden bg-white py-9 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="text-[13px] font-semibold text-[#1764E8]">{t.kicker}</p>
          <h2 className="font-display mt-1.5 text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.18] font-bold tracking-[-0.025em] text-[#0A1931]">
            {t.title}
          </h2>
          <p className="mx-auto mt-2 max-w-[56ch] text-[14.5px] leading-[1.58] text-[#5B6E8C]">
            {t.subtitle}
          </p>
        </div>

        {/* Unified All-in-One Hub Card */}
        <div className="mt-7 overflow-hidden rounded-3xl border border-[#DCE6F8] bg-gradient-to-br from-[#F6F9FF] via-white to-[#F2F7FF] p-5 shadow-[0_20px_48px_-28px_rgba(10,25,49,0.22)] sm:p-7">
          <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-4">
            {/* Left Hub Panel: Delivery Couriers */}
            <div className="rounded-2xl border border-[#E4ECFB] bg-white/90 p-4 sm:p-5 lg:col-span-5">
              <div className="flex items-center gap-2.5 border-b border-[#EDF2FC] pb-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF5FF] text-[#1764E8]">
                  <Truck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-[14.5px] font-bold text-[#0A1931]">
                    {t.deliveryTitle}
                  </h3>
                  <p className="text-[12px] text-[#64748B]">{t.deliverySub}</p>
                </div>
              </div>
              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                {DELIVERY_PARTNERS.map((partner) => (
                  <DeliveryMark key={`hub-del-${partner}`} name={partner} compact />
                ))}
              </div>
            </div>

            {/* Center Connector + Plitas Core Hub */}
            <div className="flex flex-col items-center justify-center gap-2 py-2 lg:col-span-2">
              <div className="hidden h-px w-full bg-gradient-to-r from-[#BFD4FA] via-[#1764E8] to-[#BFD4FA] lg:hidden" />
              <div className="relative flex flex-col items-center">
                {/* Horizontal connector dots visible on desktop */}
                <span
                  aria-hidden="true"
                  className="hub-pulse-line hidden h-0.5 w-6 bg-[#1764E8]/60 lg:absolute lg:top-1/2 lg:-left-7 lg:block"
                />
                <span
                  aria-hidden="true"
                  className="hub-pulse-line hidden h-0.5 w-6 bg-[#1764E8]/60 lg:absolute lg:top-1/2 lg:-right-7 lg:block"
                />
                <div className="flex flex-col items-center rounded-2xl border-2 border-[#1764E8]/30 bg-[#0A1931] px-4 py-4 text-center shadow-[0_14px_30px_-14px_rgba(23,100,232,0.5)]">
                  <PlitasLogo size="sm" inverted />
                  <p className="mt-2 text-[11px] font-semibold text-[#93C5FD]">
                    {t.hubCenterLabel}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-tight text-[#CBD8EE]">
                    {t.hubCenterSub}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Hub Panel: Payment Gateways */}
            <div className="rounded-2xl border border-[#E4ECFB] bg-white/90 p-4 sm:p-5 lg:col-span-5">
              <div className="flex items-center gap-2.5 border-b border-[#EDF2FC] pb-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF5FF] text-[#1764E8]">
                  <CreditCard className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-[14.5px] font-bold text-[#0A1931]">
                    {t.paymentTitle}
                  </h3>
                  <p className="text-[12px] text-[#64748B]">{t.paymentSub}</p>
                </div>
              </div>
              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                {PAYMENT_PARTNERS.map((partner, i) => (
                  <div
                    key={`hub-pay-${partner}`}
                    className={i === PAYMENT_PARTNERS.length - 1 ? 'col-span-2' : ''}
                  >
                    <PaymentMark name={partner} compact />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-5 border-t border-[#E4ECFB] pt-4 text-center font-display text-[13px] font-semibold text-[#1764E8]">
            {t.summaryLine}
          </p>
        </div>
      </div>

      {/* Subtle continuous auto-sliding ribbon showing all partners smoothly */}
      <div
        className="mt-6 overflow-hidden marquee-mask"
        aria-label="All Bangladesh delivery and payment partners"
      >
        <div className="marquee-track gap-3.5">
          {[
            ...DELIVERY_PARTNERS.map((n) => ({ kind: 'del' as const, name: n })),
            ...PAYMENT_PARTNERS.map((n) => ({ kind: 'pay' as const, name: n })),
            ...DELIVERY_PARTNERS.map((n) => ({ kind: 'del' as const, name: n })),
            ...PAYMENT_PARTNERS.map((n) => ({ kind: 'pay' as const, name: n })),
          ].map((item, idx) =>
            item.kind === 'del' ? (
              <DeliveryMark key={`ribbon-del-${item.name}-${idx}`} name={item.name} />
            ) : (
              <PaymentMark key={`ribbon-pay-${item.name}-${idx}`} name={item.name} />
            ),
          )}
        </div>
      </div>
    </section>
  );
}
