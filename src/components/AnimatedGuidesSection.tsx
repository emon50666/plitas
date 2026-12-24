import {
  Check,
  CheckCircle2,
  Globe,
  ImagePlus,
  MousePointerClick,
  Plus,
  Rocket,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { TRANSLATIONS, type Lang } from '../data/translations';

interface AnimatedGuidesSectionProps {
  lang: Lang;
}

/**
 * Pure-CSS, GPU-composited continuous motion explainer for:
 * "How to Create Your Store"
 * Zero JS timers, zero runtime clock, zero bottom progress line.
 */
function CreateStoreAnimation({ lang }: { lang: Lang }) {
  const isBn = lang === 'bn';

  return (
    <div className="relative h-[220px] w-full overflow-hidden bg-gradient-to-br from-[#EEF4FF] via-[#F9FBFF] to-[#E6EFFF] sm:h-[240px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(#BFD4FA 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Slide 1: Click Create Store */}
      <div className="css-slide-1 flex flex-col items-center justify-center px-5">
        <div className="relative w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#D4E2FA] bg-white shadow-[0_14px_30px_-18px_rgba(10,25,49,0.22)]">
          <div className="flex items-center justify-between border-b border-[#EDF2FC] bg-[#F4F8FF] px-3 py-1.5">
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#F87171]" />
              <span className="h-2 w-2 rounded-full bg-[#FBBF24]" />
              <span className="h-2 w-2 rounded-full bg-[#34D399]" />
            </div>
            <span className="text-[9.5px] font-semibold text-[#526582]">plitas.shop</span>
            <span className="rounded bg-[#E11D48] px-1.5 py-0.5 text-[8px] font-bold text-white">
              {isBn ? 'সাইন আপ' : 'Sign Up'}
            </span>
          </div>
          <div className="px-4 py-5 text-center">
            <p className="text-[10px] font-bold text-[#1764E8]">
              {isBn ? 'ধাপ ১ · ফ্রি শুরু করুন' : 'Step 1 · Start Free'}
            </p>
            <p className="mt-1 font-display text-[15px] font-bold text-[#0A1931]">
              {isBn ? 'আপনার ব্র্যান্ড শুরু করুন' : 'Launch Your Brand'}
            </p>
            <div className="relative mt-3.5 inline-flex">
              <span className="rounded-xl bg-[#1764E8] px-4 py-2 text-[11.5px] font-bold text-white shadow-sm">
                {isBn ? 'স্টোর তৈরি করুন →' : 'Create Store →'}
              </span>
              <span
                aria-hidden="true"
                className="css-tap-pulse absolute -right-2.5 -bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#0A1931] text-white shadow"
              >
                <MousePointerClick className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Slide 2: Domain & Template */}
      <div className="css-slide-2 flex flex-col items-center justify-center px-5">
        <div className="w-full max-w-[310px] space-y-2.5">
          <div className="flex items-center gap-2 rounded-xl border-2 border-[#1764E8]/40 bg-white px-3 py-2 shadow-sm">
            <Globe className="h-4 w-4 text-[#1764E8] shrink-0" aria-hidden="true" />
            <span className="font-display text-[12.5px] font-bold text-[#0A1931]">
              mybrand.com
            </span>
            <span className="ml-auto inline-flex items-center gap-0.5 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[9.5px] font-bold text-[#15803D]">
              <Check className="h-3 w-3" aria-hidden="true" />
              {isBn ? 'প্রস্তুত' : 'Ready'}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { name: isBn ? 'ফ্যাশন' : 'Fashion', bg: '#0F172A', active: true },
              { name: isBn ? 'জুয়েলারি' : 'Jewelry', bg: '#92400E', active: false },
              { name: isBn ? 'গ্রোসারি' : 'Grocery', bg: '#15803D', active: false },
            ].map((item) => (
              <div
                key={item.name}
                className={`relative rounded-xl border bg-white p-2 text-center shadow-sm ${
                  item.active
                    ? 'border-2 border-[#1764E8] ring-2 ring-[#1764E8]/15'
                    : 'border-[#DCE6F8]'
                }`}
              >
                <div className="h-10 rounded-lg" style={{ backgroundColor: item.bg }} />
                <p className="mt-1.5 text-[10.5px] font-bold text-[#0A1931]">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide 3: Brand Color & BD Payments */}
      <div className="css-slide-3 flex flex-col items-center justify-center px-5">
        <div className="w-full max-w-[305px] rounded-2xl border border-[#DCE6F8] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#EDF2FC] pb-2">
            <span className="text-[11px] font-bold text-[#0A1931]">
              {isBn ? 'ধাপ ৩ · পেমেন্ট ও ডেলিভারি' : 'Step 3 · Payments & Delivery'}
            </span>
            <div className="flex items-center gap-1">
              <span className="h-3.5 w-3.5 rounded-full bg-[#1764E8] ring-2 ring-offset-1 ring-[#1764E8]" />
              <span className="h-3.5 w-3.5 rounded-full bg-[#E11D48] opacity-75" />
              <span className="h-3.5 w-3.5 rounded-full bg-[#15803D] opacity-75" />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[10px] font-bold">
            <span className="rounded-lg border border-[#E2136E]/35 bg-[#FDF2F8] py-1.5 text-[#E2136E]">
              bKash ✓
            </span>
            <span className="rounded-lg border border-[#F26522]/35 bg-[#FFF7ED] py-1.5 text-[#EA580C]">
              Nagad ✓
            </span>
            <span className="rounded-lg border border-[#0F766E]/35 bg-[#F0FDFA] py-1.5 text-[#0F766E]">
              COD ✓
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-lg bg-[#F4F8FF] px-3 py-1.5 text-[10.5px]">
            <span className="text-[#526582]">
              {isBn ? 'ডেলিভারি চার্জ (ঢাকা)' : 'Delivery (Dhaka)'}
            </span>
            <span className="font-display font-bold text-[#0A1931] tabular-nums">৳60</span>
          </div>
        </div>
      </div>

      {/* Slide 4: Live Storefront */}
      <div className="css-slide-4 flex flex-col items-center justify-center px-5 text-center">
        <div className="css-float-y w-full max-w-[295px] overflow-hidden rounded-2xl border-2 border-[#16A34A]/45 bg-white shadow-[0_16px_34px_-18px_rgba(22,163,74,0.3)]">
          <div className="flex items-center justify-between bg-[#DCFCE7] px-3.5 py-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#15803D]">
              <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
              {isBn ? 'স্টোর লাইভ হয়েছে!' : 'Store Is Live!'}
            </span>
            <span className="font-display text-[10px] font-bold text-[#15803D]">mybrand.com</span>
          </div>
          <div className="p-3.5">
            <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-[#0F172A] to-[#1764E8] px-3 py-2.5 text-white">
              <div className="text-left">
                <p className="font-display text-[12.5px] font-extrabold">MyBrand</p>
                <p className="text-[9.5px] text-white/80">
                  {isBn ? 'অর্ডার নেওয়ার জন্য প্রস্তুত' : 'Ready for orders'}
                </p>
              </div>
              <Sparkles className="h-4.5 w-4.5 text-[#FDE047]" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Pure-CSS, GPU-composited continuous motion explainer for:
 * "How to Upload Products Easily"
 */
function UploadProductAnimation({ lang }: { lang: Lang }) {
  const isBn = lang === 'bn';

  return (
    <div className="relative h-[220px] w-full overflow-hidden bg-gradient-to-br from-[#EEF4FF] via-[#F9FBFF] to-[#E6EFFF] sm:h-[240px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(#BFD4FA 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Slide 1: Tap Add Product */}
      <div className="css-slide-1 flex items-center justify-center px-5">
        <div className="w-full max-w-[295px] rounded-2xl border border-[#D4E2FA] bg-white p-4 shadow-[0_14px_30px_-18px_rgba(10,25,49,0.22)]">
          <div className="flex items-center justify-between border-b border-[#EDF2FC] pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#0A1931]">
              <ShoppingBag className="h-4 w-4 text-[#1764E8]" aria-hidden="true" />
              {isBn ? 'ড্যাশবোর্ড' : 'Dashboard'}
            </span>
            <span className="font-display text-[10px] font-bold text-[#15803D] tabular-nums">
              {isBn ? '২৪ অর্ডার' : '24 orders'}
            </span>
          </div>
          <div className="mt-4 flex justify-center">
            <div className="relative inline-flex">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#1764E8] px-4 py-2 text-[11.5px] font-bold text-white shadow-sm">
                <Plus className="h-4 w-4" aria-hidden="true" />
                {isBn ? 'নতুন প্রোডাক্ট যোগ করুন' : 'Add New Product'}
              </span>
              <span
                aria-hidden="true"
                className="css-tap-pulse absolute -right-2.5 -bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#0A1931] text-white shadow"
              >
                <MousePointerClick className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Slide 2: Upload Photo & Name */}
      <div className="css-slide-2 flex items-center justify-center px-5">
        <div className="w-full max-w-[310px] rounded-2xl border border-[#DCE6F8] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#1764E8]/45 bg-[#F4F8FF] text-[#1764E8]">
              <ImagePlus className="h-6 w-6" aria-hidden="true" />
              <span className="mt-0.5 text-[8.5px] font-bold">WebP</span>
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <div className="truncate rounded-lg border border-[#1764E8]/35 bg-[#F8FAFF] px-2.5 py-1.5 text-[11.5px] font-bold text-[#0A1931]">
                {isBn ? 'প্রিমিয়াম কটন পাঞ্জাবি' : 'Premium Cotton Panjabi'}
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E6EEFC]">
                <div className="css-upload-fill h-full w-full rounded-full bg-[#16A34A]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide 3: BDT Price & Stock */}
      <div className="css-slide-3 flex items-center justify-center px-5">
        <div className="w-full max-w-[295px] rounded-2xl border border-[#DCE6F8] bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold text-[#0A1931]">
            {isBn ? 'ধাপ ৩ · দাম ও স্টক (৳)' : 'Step 3 · Price & Stock (৳)'}
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border-2 border-[#1764E8]/40 bg-[#F4F8FF] px-3 py-2">
              <span className="block text-[9.5px] text-[#526582]">
                {isBn ? 'বিক্রয়মূল্য' : 'Price'}
              </span>
              <span className="font-display text-[15px] font-extrabold text-[#1764E8] tabular-nums">
                ৳1,450
              </span>
            </div>
            <div className="rounded-xl border border-[#DCE6F8] bg-[#F8FAFF] px-3 py-2">
              <span className="block text-[9.5px] text-[#526582]">
                {isBn ? 'স্টক' : 'Stock'}
              </span>
              <span className="font-display text-[15px] font-extrabold text-[#0A1931] tabular-nums">
                45 pcs
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Slide 4: Published Live Product */}
      <div className="css-slide-4 flex items-center justify-center px-5">
        <div className="css-float-y flex w-full max-w-[305px] items-center gap-3 rounded-2xl border-2 border-[#16A34A]/45 bg-white p-3.5 shadow-[0_16px_34px_-18px_rgba(22,163,74,0.3)]">
          <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#0F4EC4] to-[#2563EB] text-white">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
            <span className="mt-0.5 text-[8px] font-bold">LIVE</span>
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#15803D]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {isBn ? 'পাবলিশ সম্পন্ন!' : 'Published!'}
            </span>
            <p className="truncate font-display text-[13px] font-bold text-[#0A1931]">
              {isBn ? 'প্রিমিয়াম কটন পাঞ্জাবি' : 'Premium Cotton Panjabi'}
            </p>
            <div className="mt-0.5 flex items-center gap-2">
              <span className="font-display text-[13.5px] font-extrabold text-[#1764E8] tabular-nums">
                ৳1,450
              </span>
              <span className="inline-flex items-center gap-0.5 font-display text-[10px] font-bold text-[#475569] tabular-nums">
                <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
                4.9
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Clean, zero-lag pure-CSS animated guide cards right below Analytics.
 * No runtime clocks, no bottom progress line, no JS animation loops.
 */
export function AnimatedGuidesSection({ lang }: AnimatedGuidesSectionProps) {
  const t = TRANSLATIONS[lang].guides;

  return (
    <section
      id="guides"
      className="scroll-mt-20 border-t border-[#E6EEFC] bg-[#F7FAFF] py-8 sm:py-11 lg:py-14"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mx-auto max-w-[600px] text-center">
          <p className="text-[13px] font-semibold text-[#1764E8]">{t.kicker}</p>
          <h2 className="font-display mt-1.5 text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.18] font-bold tracking-[-0.025em] text-[#0A1931]">
            {t.title}
          </h2>
          <p className="mt-2 text-[14.5px] leading-[1.58] text-[#4C6080]">{t.subtitle}</p>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <article className="overflow-hidden rounded-2xl border border-[#D4E2FA] bg-white shadow-[0_14px_34px_-22px_rgba(10,25,49,0.2)]">
            <CreateStoreAnimation lang={lang} />
            <div className="px-4 py-3.5 sm:px-5">
              <h3 className="font-display text-[16.5px] font-bold text-[#0A1931]">
                {t.createStore.title}
              </h3>
            </div>
          </article>

          <article className="overflow-hidden rounded-2xl border border-[#D4E2FA] bg-white shadow-[0_14px_34px_-22px_rgba(10,25,49,0.2)]">
            <UploadProductAnimation lang={lang} />
            <div className="px-4 py-3.5 sm:px-5">
              <h3 className="font-display text-[16.5px] font-bold text-[#0A1931]">
                {t.uploadProduct.title}
              </h3>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
