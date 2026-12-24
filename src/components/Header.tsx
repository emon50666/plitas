import { useEffect, useState } from 'react';
import { Languages } from 'lucide-react';
import { TRANSLATIONS, type Lang } from '../data/translations';
import { isExternalUrl, sanitizeSafeUrl } from '../utils/sanitize';
import { PlitasLogo } from './PlitasLogo';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  signUpLabel?: string;
  signUpUrl: string;
}

export function Header({ lang, onToggleLang, signUpLabel, signUpUrl }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const safeHref = sanitizeSafeUrl(signUpUrl, 'https://plitass.ai.studio/');
  const external = isExternalUrl(safeHref);
  const resolvedSignUp = lang === 'en' && signUpLabel ? signUpLabel : t.signUpLabel;

  return (
    <header className="sticky top-0 z-50 px-2.5 pt-2.5 sm:px-6">
      <div
        className={`mx-auto flex h-14 max-w-[1140px] items-center justify-between gap-2 rounded-2xl px-3 transition-colors duration-200 sm:h-15 sm:gap-4 sm:px-5 ${
          scrolled ? 'surface-glass' : 'border border-[#E4ECFB] bg-white/94'
        }`}
      >
        {/* Top-left: Single-button Language Switch (বাংলা / English) + Plitas logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={t.switchAria}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#D4E2FA] bg-[#F4F8FF] px-2.5 text-[12px] font-semibold text-[#1764E8] transition-colors hover:border-[#1764E8] hover:bg-[#1764E8] hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1764E8] focus-visible:ring-offset-1"
          >
            <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.switchButton}</span>
          </button>

          <a
            href="#top"
            aria-label="Plitas Home"
            onClick={(e) => {
              const target = document.getElementById('top');
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1764E8] focus-visible:ring-offset-2"
          >
            <PlitasLogo size="sm" />
          </a>
        </div>

        <nav
          aria-label="Quick links"
          className="hidden items-center gap-5 text-[14px] font-medium text-[#475D82] lg:flex"
        >
          {[
            { label: t.nav.overview, id: 'analytics' },
            { label: t.nav.guides, id: 'guides' },
            { label: t.nav.faq, id: 'faq' },
            { label: t.nav.templates, id: 'templates' },
            { label: t.nav.pricing, id: 'pricing' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                const target = document.getElementById(item.id);
                if (target) {
                  e.preventDefault();
                  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="transition-colors hover:text-[#1764E8] whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={safeHref}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          onClick={(e) => {
            if (!external && safeHref.startsWith('#')) {
              const target = document.getElementById(safeHref.slice(1));
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }
          }}
          className="btn-red inline-flex items-center justify-center rounded-xl px-4 py-2 text-[13.5px] font-semibold text-white whitespace-nowrap shrink-0 sm:px-5 sm:text-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2"
        >
          {resolvedSignUp}
        </a>
      </div>
    </header>
  );
}
