import { useEffect, useState } from 'react';
import { AboutAndFooter, type LegalPageType } from './components/AboutAndFooter';
import { AnalyticsSection } from './components/AnalyticsSection';
import { AnimatedGuidesSection } from './components/AnimatedGuidesSection';
import { DisplayTemplatesSection } from './components/DisplayTemplatesSection';
import { FaqSection } from './components/FaqSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoFullPage } from './components/InfoFullPage';
import { PartnersMarquee } from './components/PartnersMarquee';
import { PricingSection } from './components/PricingSection';
import { SellingModesSection } from './components/SellingModesSection';
import { DEFAULT_SITE_CONFIG } from './data/siteConfig';
import type { Lang } from './data/translations';

export default function App() {
  const config = DEFAULT_SITE_CONFIG;
  const [lang, setLang] = useState<Lang>('bn');
  const [activePage, setActivePage] = useState<LegalPageType | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'));

  // Dedicated full-page views for About Us, Contact, Privacy, Terms, and Refund
  if (activePage) {
    return (
      <InfoFullPage
        page={activePage}
        lang={lang}
        onToggleLang={toggleLang}
        onSelectPage={setActivePage}
        onBackHome={() => {
          setActivePage(null);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        contactEmail={config.contactEmail}
        officeAddressEn={config.officeAddress}
        signUpUrl={config.signUpUrl}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#0A1931]">
      {/* 1. Header: Top-left Language Switch (বাংলা / English) + Plitas logo + Red Sign Up button */}
      <Header
        lang={lang}
        onToggleLang={toggleLang}
        signUpLabel={config.signUpLabel}
        signUpUrl={config.signUpUrl}
      />

      <main>
        {/* 2. Hero: Small kicker, title, short description, small CTA, Explore Plans */}
        <Hero
          lang={lang}
          kicker={config.heroKicker}
          title={config.heroTitle}
          description={config.heroDescription}
          ctaLabel={config.createStoreLabel}
          ctaUrl={config.createStoreUrl}
          explorePlansLabel={config.explorePlansLabel}
        />

        {/* 3. Basic Analytics: 4 boxes (1200 / 3070 / 200-300 / 85) + Graph Analysis */}
        <AnalyticsSection lang={lang} analytics={config.analytics} />

        {/* 4. Two Animated Video Guides right below Analytics */}
        <AnimatedGuidesSection lang={lang} />

        {/* 5. Sell Own Products / Resell Our Products */}
        <SellingModesSection lang={lang} />

        {/* 6. Clean FAQ + centered CTA button */}
        <FaqSection
          lang={lang}
          ctaLabel={config.createStoreLabel}
          ctaUrl={config.createStoreUrl}
        />

        {/* 7. Templates: 8 non-clickable showcase categories */}
        <DisplayTemplatesSection lang={lang} />

        {/* 8. Pricing: Start Free, Basic 199৳/m, Starter 499৳/m, Advance 999৳/m */}
        <PricingSection
          lang={lang}
          plans={config.plans}
          createStoreUrl={config.createStoreUrl}
        />

        {/* 9. Our Partners: All-in-One Hub + continuous smooth ribbon */}
        <PartnersMarquee lang={lang} />
      </main>

      {/* 10. About Us, Social Links, Dhaka Address & Full-Page Links Footer */}
      <AboutAndFooter
        lang={lang}
        config={config}
        onOpenPage={setActivePage}
      />
    </div>
  );
}
