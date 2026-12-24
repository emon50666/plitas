import { type FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Languages,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { TRANSLATIONS, type Lang } from '../data/translations';
import {
  isExternalUrl,
  isLikelyHumanSubmission,
  isValidEmail,
  sanitizeLiveInput,
  sanitizeSafeUrl,
  sanitizeText,
} from '../utils/sanitize';
import type { LegalPageType } from './AboutAndFooter';
import { PlitasLogo } from './PlitasLogo';

interface InfoFullPageProps {
  page: LegalPageType;
  lang: Lang;
  onToggleLang: () => void;
  onSelectPage: (page: LegalPageType) => void;
  onBackHome: () => void;
  contactEmail: string;
  officeAddressEn: string;
  signUpUrl: string;
}

const ALL_PAGES: LegalPageType[] = ['about', 'contact', 'privacy', 'terms', 'refund'];

/**
 * Full-page view replacing popup modals for all essential public pages:
 * About Us, Contact & Support, Privacy Policy, Terms & Conditions, and Refund Policy.
 */
export function InfoFullPage({
  page,
  lang,
  onToggleLang,
  onSelectPage,
  onBackHome,
  contactEmail,
  officeAddressEn,
  signUpUrl,
}: InfoFullPageProps) {
  const t = TRANSLATIONS[lang];
  const copy = t.pages[page];
  const ui = t.fullPageUi;
  const resolvedAddress = lang === 'en' ? officeAddressEn : t.about.officeAddress;

  const safeSignUpHref = sanitizeSafeUrl(signUpUrl, 'https://plitass.ai.studio/');
  const isSignUpExternal = isExternalUrl(safeSignUpHref);

  // Contact form state with XSS sanitization + spam honeypot + elapsed-time check
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [openedAt, setOpenedAt] = useState(() => Date.now());
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setOpenedAt(Date.now());
    setError('');
    setSubmitted(false);
  }, [page]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isLikelyHumanSubmission(honeypot, openedAt, 900)) {
      setError(ui.form.errTooFast);
      return;
    }

    const cleanName = sanitizeText(name, 80);
    const cleanEmail = sanitizeText(email, 120);
    const cleanMsg = sanitizeText(message, 800);

    if (cleanName.length < 2 || !isValidEmail(cleanEmail) || cleanMsg.length < 10) {
      setError(ui.form.errInvalid);
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const pageLabelMap: Record<LegalPageType, string> = {
    about: t.footer.aboutUs,
    contact: t.footer.contactSupport,
    privacy: t.footer.privacy,
    terms: t.footer.terms,
    refund: t.footer.refund,
  };

  return (
    <div className="min-h-screen bg-[#F7FAFF] text-[#0A1931]">
      {/* Sticky Full-Page Header with top-left Language Toggle + Back Button */}
      <header className="sticky top-0 z-50 px-2.5 pt-2.5 sm:px-6">
        <div className="surface-glass mx-auto flex h-14 max-w-[1140px] items-center justify-between gap-2 rounded-2xl px-3 sm:h-15 sm:px-5">
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={t.switchAria}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#D4E2FA] bg-[#F4F8FF] px-2.5 text-[12px] font-semibold text-[#1764E8] transition-colors hover:border-[#1764E8] hover:bg-[#1764E8] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.switchButton}</span>
            </button>

            <button
              type="button"
              onClick={onBackHome}
              aria-label={ui.backHome}
              className="inline-flex items-center gap-2 rounded-lg text-[13.5px] font-semibold text-[#0A1931] transition-colors hover:text-[#1764E8] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-[#1764E8]" aria-hidden="true" />
              <span className="hidden sm:inline">{ui.backHome}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            aria-label="Plitas Home"
            className="hidden md:inline-flex items-center cursor-pointer"
          >
            <PlitasLogo size="sm" />
          </button>

          <a
            href={safeSignUpHref}
            target={isSignUpExternal ? '_blank' : undefined}
            rel={isSignUpExternal ? 'noopener noreferrer' : undefined}
            className="btn-red inline-flex items-center justify-center rounded-xl px-4 py-2 text-[13.5px] font-semibold text-white whitespace-nowrap shrink-0 sm:px-5"
          >
            {t.signUpLabel}
          </a>
        </div>
      </header>

      {/* Main Full-Page Content */}
      <main className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-6 sm:mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1764E8] hover:underline sm:hidden cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.backHome}</span>
          </button>

          <p className="mt-2 text-[13px] font-semibold text-[#1764E8] sm:mt-0">{copy.kicker}</p>
          <h1 className="font-display mt-1.5 text-[clamp(1.85rem,3.8vw,2.75rem)] leading-[1.15] font-bold tracking-[-0.025em] text-[#0A1931]">
            {copy.title}
          </h1>
          <p className="mt-2.5 max-w-[64ch] text-[15.5px] leading-[1.65] text-[#4C6080]">
            {copy.subtitle}
          </p>
          {copy.updated && (
            <p className="mt-2 text-[12.5px] font-medium text-[#64748B]">{copy.updated}</p>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Primary Content Column */}
          <div className="space-y-5 lg:col-span-8">
            <div className="rounded-3xl border border-[#DCE6F8] bg-white p-6 shadow-[0_14px_34px_-22px_rgba(10,25,49,0.16)] sm:p-8">
              <div className="divide-y divide-[#EDF2FC]">
                {copy.sections.map((section, idx) => (
                  <section
                    key={section.heading}
                    className={idx === 0 ? 'pb-6' : idx === copy.sections.length - 1 ? 'pt-6' : 'py-6'}
                  >
                    <h2 className="font-display text-[19px] font-bold text-[#0A1931]">
                      {section.heading}
                    </h2>
                    <p className="mt-2 text-[15px] leading-[1.72] text-[#334155]">
                      {section.body}
                    </p>
                    {section.points && section.points.length > 0 && (
                      <ul className="mt-3.5 space-y-2 text-[14.5px] leading-[1.6] text-[#334155]">
                        {section.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-1 h-4 w-4 text-[#1764E8] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            </div>

            {/* Full-Page Contact Form */}
            {page === 'contact' && (
              <div className="rounded-3xl border border-[#DCE6F8] bg-white p-6 shadow-[0_14px_34px_-22px_rgba(10,25,49,0.16)] sm:p-8">
                {submitted ? (
                  <div className="py-6 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#15803D]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-3 text-[20px] font-bold text-[#0A1931]">
                      {ui.form.successTitle}
                    </h3>
                    <p className="mx-auto mt-2 max-w-[46ch] text-[14.5px] leading-[1.6] text-[#4C6080]">
                      {ui.form.successDesc}{' '}
                      <a
                        href={`mailto:${contactEmail}`}
                        className="font-semibold text-[#1764E8] hover:underline"
                      >
                        {contactEmail}
                      </a>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setName('');
                        setEmail('');
                        setSubject('');
                        setMessage('');
                        setSubmitted(false);
                        setOpenedAt(Date.now());
                      }}
                      className="mt-5 inline-flex items-center rounded-xl border border-[#DCE6F8] bg-[#F8FAFF] px-4 py-2 text-[13.5px] font-semibold text-[#1764E8] hover:bg-[#EFF5FF] cursor-pointer"
                    >
                      {ui.form.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {/* Invisible anti-spam honeypot */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="plitas-company-field">Leave empty</label>
                      <input
                        id="plitas-company-field"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="full-contact-name"
                          className="block text-[13px] font-semibold text-[#0A1931]"
                        >
                          {ui.form.nameLabel}
                        </label>
                        <input
                          id="full-contact-name"
                          type="text"
                          required
                          maxLength={80}
                          value={name}
                          onChange={(e) => setName(sanitizeLiveInput(e.target.value, 80))}
                          placeholder={ui.form.namePlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-[#DCE6F8] bg-[#F8FAFF] px-3.5 py-2.5 text-[14px] text-[#0A1931] focus:border-[#1764E8] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="full-contact-email"
                          className="block text-[13px] font-semibold text-[#0A1931]"
                        >
                          {ui.form.emailLabel}
                        </label>
                        <input
                          id="full-contact-email"
                          type="email"
                          required
                          maxLength={120}
                          value={email}
                          onChange={(e) => setEmail(sanitizeLiveInput(e.target.value, 120))}
                          placeholder={ui.form.emailPlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-[#DCE6F8] bg-[#F8FAFF] px-3.5 py-2.5 text-[14px] text-[#0A1931] focus:border-[#1764E8] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="full-contact-subject"
                        className="block text-[13px] font-semibold text-[#0A1931]"
                      >
                        {ui.form.subjectLabel}
                      </label>
                      <input
                        id="full-contact-subject"
                        type="text"
                        maxLength={120}
                        value={subject}
                        onChange={(e) => setSubject(sanitizeLiveInput(e.target.value, 120))}
                        placeholder={ui.form.subjectPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[#DCE6F8] bg-[#F8FAFF] px-3.5 py-2.5 text-[14px] text-[#0A1931] focus:border-[#1764E8] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="full-contact-message"
                        className="block text-[13px] font-semibold text-[#0A1931]"
                      >
                        {ui.form.messageLabel}
                      </label>
                      <textarea
                        id="full-contact-message"
                        rows={5}
                        required
                        maxLength={800}
                        value={message}
                        onChange={(e) => setMessage(sanitizeLiveInput(e.target.value, 800))}
                        placeholder={ui.form.messagePlaceholder}
                        className="mt-1.5 w-full resize-y rounded-xl border border-[#DCE6F8] bg-[#F8FAFF] px-3.5 py-2.5 text-[14px] text-[#0A1931] focus:border-[#1764E8] focus:bg-white focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-[13.5px] font-medium text-[#DC2626]">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <span className="inline-flex items-center gap-1.5 text-[12px] text-[#64748B]">
                        <ShieldCheck className="h-4 w-4 text-[#1764E8] shrink-0" aria-hidden="true" />
                        <span>{ui.form.spamNote}</span>
                      </span>

                      <button
                        type="submit"
                        className="btn-royal inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-[14px] font-semibold text-white cursor-pointer"
                      >
                        <span>{ui.form.submit}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Right Sidebar: Office Info + All Essential Page Links */}
          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-[#DCE6F8] bg-white p-5 sm:p-6">
              <div className="space-y-4 text-[13.5px]">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF5FF] text-[#1764E8]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#0A1931]">{ui.officeLabel}</p>
                    <p className="mt-0.5 leading-[1.55] text-[#4C6080]">{resolvedAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#EDF2FC] pt-4">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF5FF] text-[#1764E8]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#0A1931]">{ui.emailLabel}</p>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="mt-0.5 block font-medium text-[#1764E8] hover:underline"
                    >
                      {contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#EDF2FC] pt-4">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF5FF] text-[#1764E8]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#0A1931]">{ui.hoursLabel}</p>
                    <p className="mt-0.5 text-[#4C6080]">{ui.hoursValue}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#DCE6F8] bg-white p-5 sm:p-6">
              <h3 className="font-display text-[14px] font-bold text-[#0A1931]">
                {ui.quickLinksTitle}
              </h3>
              <ul className="mt-3 space-y-1.5">
                {ALL_PAGES.map((pKey) => {
                  const active = pKey === page;
                  return (
                    <li key={pKey}>
                      <button
                        type="button"
                        onClick={() => onSelectPage(pKey)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13.5px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#EFF5FF] font-semibold text-[#1764E8]'
                            : 'text-[#475D82] hover:bg-[#F8FAFF] hover:text-[#0A1931]'
                        }`}
                      >
                        <span>{pageLabelMap[pKey]}</span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
