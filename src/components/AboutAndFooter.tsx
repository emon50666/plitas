import { Mail, MapPin, ShieldCheck } from 'lucide-react';
import type { SiteConfig } from '../data/siteConfig';
import { TRANSLATIONS, type Lang } from '../data/translations';
import { sanitizeSafeUrl } from '../utils/sanitize';
import { PlitasLogo } from './PlitasLogo';

export type LegalPageType = 'about' | 'contact' | 'privacy' | 'terms' | 'refund';

interface AboutAndFooterProps {
  lang: Lang;
  config: SiteConfig;
  onOpenPage: (page: LegalPageType) => void;
}

/**
 * Full-color authentic official-style vector social media icons (CSP-safe, never 404).
 */
function RealSocialIcon({
  brand,
}: {
  brand: 'facebook' | 'instagram' | 'youtube' | 'linkedin' | 'email';
}) {
  if (brand === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="#1877F2" />
        <path
          d="M15.6 12.6l.5-3.1h-3V7.5c0-.9.4-1.7 1.8-1.7h1.4V3.1s-1.3-.2-2.5-.2c-2.5 0-4.1 1.5-4.1 4.2v2.4H7v3.1h2.7V21a11 11 0 0 0 3.4 0v-8.4h2.5z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }
  if (brand === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <defs>
          <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#FDF497" />
            <stop offset="10%" stopColor="#FDF497" />
            <stop offset="45%" stopColor="#FD5949" />
            <stop offset="60%" stopColor="#D6249F" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#igGrad)" />
        <rect
          x="5.5"
          y="5.5"
          width="13"
          height="13"
          rx="3.8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.9"
        />
        <circle cx="12" cy="12" r="3.1" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
        <circle cx="16.2" cy="7.8" r="1.1" fill="#FFFFFF" />
      </svg>
    );
  }
  if (brand === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <rect x="1.5" y="4.5" width="21" height="15" rx="4.2" fill="#FF0000" />
        <path d="M10 8.8l5.8 3.2L10 15.2V8.8z" fill="#FFFFFF" />
      </svg>
    );
  }
  if (brand === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#0A66C2" />
        <circle cx="7.4" cy="7.6" r="1.45" fill="#FFFFFF" />
        <rect x="6.1" y="10.2" width="2.6" height="7.6" rx="0.4" fill="#FFFFFF" />
        <path
          d="M11 10.2h2.5v1.1c.5-.8 1.5-1.4 2.8-1.4 2.4 0 3.7 1.5 3.7 4.2v3.7h-2.6v-3.4c0-1.4-.6-2.1-1.7-2.1-1.1 0-2 .8-2 2.2v3.3H11v-7.6z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <rect x="1.5" y="4" width="21" height="16" rx="3.2" fill="#EA4335" />
      <path
        d="M2.5 6.2L12 13.4l9.5-7.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AboutAndFooter({
  lang,
  config,
  onOpenPage,
}: AboutAndFooterProps) {
  const tAbout = TRANSLATIONS[lang].about;
  const tFooter = TRANSLATIONS[lang].footer;
  const resolvedAddress = lang === 'en' ? config.officeAddress : tAbout.officeAddress;

  const socialItems = [
    {
      label: 'Facebook',
      brand: 'facebook' as const,
      href: sanitizeSafeUrl(config.facebookUrl, 'https://facebook.com'),
    },
    {
      label: 'Instagram',
      brand: 'instagram' as const,
      href: sanitizeSafeUrl(config.instagramUrl, 'https://instagram.com'),
    },
    {
      label: 'YouTube',
      brand: 'youtube' as const,
      href: sanitizeSafeUrl(config.youtubeUrl, 'https://youtube.com'),
    },
    {
      label: 'LinkedIn',
      brand: 'linkedin' as const,
      href: sanitizeSafeUrl(config.linkedinUrl, 'https://linkedin.com'),
    },
  ];

  return (
    <>
      {/* About Us */}
      <section
        id="about"
        className="scroll-mt-20 border-t border-[#E6EEFC] bg-[#F7FAFF] py-8 sm:py-11"
      >
        <div className="mx-auto max-w-[760px] px-4 text-center sm:px-6">
          <p className="text-[13px] font-semibold text-[#1764E8]">
            {lang === 'en' ? config.aboutTitle : tAbout.kicker}
          </p>
          <h2 className="font-display mt-1.5 text-[clamp(1.55rem,2.8vw,2.1rem)] leading-[1.18] font-bold tracking-[-0.025em] text-[#0A1931]">
            {tAbout.title}
          </h2>
          <p className="mx-auto mt-2.5 max-w-[60ch] text-[14.5px] leading-[1.65] text-[#4C6080]">
            {lang === 'en' ? config.aboutDescription : tAbout.description}
          </p>

          {/* Full-color real brand social icons */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {socialItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Plitas on ${item.label}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE6F8] bg-white shadow-[0_6px_16px_-10px_rgba(10,25,49,0.2)] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1764E8]"
              >
                <RealSocialIcon brand={item.brand} />
              </a>
            ))}
            <a
              href={`mailto:${config.contactEmail}`}
              aria-label="Email Plitas"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE6F8] bg-white shadow-[0_6px_16px_-10px_rgba(10,25,49,0.2)] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1764E8]"
            >
              <RealSocialIcon brand="email" />
            </a>
          </div>
        </div>
      </section>

      {/* Upgraded Professional Deep-Navy Footer with Dhaka Street Address */}
      <footer className="bg-[#0A1931] pt-11 pb-8 text-[#CBD8EE]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <a href="#top" className="inline-flex items-center">
                <PlitasLogo inverted />
              </a>
              <p className="mt-3.5 max-w-[40ch] text-[14px] leading-[1.65] text-[#A8BCD9]">
                {tFooter.tagline}
              </p>

              <div className="mt-4 flex flex-col gap-2 text-[13px] text-[#CBD8EE]">
                <span className="inline-flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span>{resolvedAddress}</span>
                </span>
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span>{config.contactEmail}</span>
                </a>
              </div>
            </div>

            {/* Links Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 text-[13.5px]">
              <div>
                <h3 className="font-display text-[13px] font-semibold text-white">
                  {tFooter.platformTitle}
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-[#A8BCD9]">
                  <li>
                    <a href="#analytics" className="transition-colors hover:text-white">
                      {tFooter.overview}
                    </a>
                  </li>
                  <li>
                    <a href="#selling-options" className="transition-colors hover:text-white">
                      {tFooter.ownResell}
                    </a>
                  </li>
                  <li>
                    <a href="#templates" className="transition-colors hover:text-white">
                      {tFooter.templates}
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="transition-colors hover:text-white">
                      {tFooter.pricing}
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-[13px] font-semibold text-white">
                  {tFooter.companyTitle}
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-[#A8BCD9]">
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenPage('about')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      {tFooter.aboutUs}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenPage('contact')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      {tFooter.contactSupport}
                    </button>
                  </li>
                  <li>
                    <a href="#faq" className="transition-colors hover:text-white">
                      {tFooter.faq}
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-[13px] font-semibold text-white">
                  {tFooter.legalTitle}
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-[#A8BCD9]">
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenPage('privacy')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      {tFooter.privacy}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenPage('terms')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      {tFooter.terms}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenPage('refund')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      {tFooter.refund}
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-9 flex flex-col justify-between gap-4 border-t border-white/12 pt-6 text-[13px] text-[#9FB3D1] sm:flex-row sm:items-center">
            <p>{tFooter.copyright}</p>

            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-[12.5px] text-[#CBD8EE]">
                <ShieldCheck className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>{tFooter.securityBadge}</span>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
