import { useState } from 'react';
import { Lock, Search, ShoppingBag, Star } from 'lucide-react';
import { DISPLAY_TEMPLATES } from '../data/siteConfig';
import { TRANSLATIONS, type Lang } from '../data/translations';

interface DisplayTemplatesSectionProps {
  lang: Lang;
}

interface MiniStoreSpec {
  id: string;
  brand: string;
  domain: string;
  announcement: string;
  themeColor: string;
  nav: string[];
  heroHeadline: string;
  heroSub: string;
  cta: string;
  products: { name: string; price: string; oldPrice: string; rating: string; swatch: string }[];
  trust: string;
}

const MINI_STORES: Record<string, MiniStoreSpec> = {
  'tpl-ecommerce': {
    id: 'tpl-ecommerce',
    brand: 'DorkarMart',
    domain: 'dorkarmart.com',
    announcement: 'Free delivery inside Dhaka on orders over 1,500৳',
    themeColor: '#1764E8',
    nav: ['Shop', 'Best Sellers', 'Track'],
    heroHeadline: 'Everyday Essentials Delivered Fast',
    heroSub: 'Verified quality · Cash on delivery available',
    cta: 'Shop Now',
    products: [
      { name: 'Steel Flask', price: '৳890', oldPrice: '৳1,150', rating: '4.9', swatch: '#1764E8' },
      { name: 'Desk Lamp', price: '৳1,450', oldPrice: '৳1,890', rating: '4.8', swatch: '#CBD5E1' },
      { name: 'Notebook', price: '৳420', oldPrice: '৳550', rating: '4.7', swatch: '#A8A29E' },
    ],
    trust: 'Same-day Dhaka · 7-day easy return',
  },
  'tpl-fashion': {
    id: 'tpl-fashion',
    brand: 'NokshiWear',
    domain: 'nokshiwear.com',
    announcement: 'Winter collection live · Free size exchange',
    themeColor: '#0F172A',
    nav: ['New In', 'Men', 'Women'],
    heroHeadline: 'Winter Tailoring Collection',
    heroSub: 'Premium wool coats & structured leather bags',
    cta: 'Shop Collection',
    products: [
      { name: 'Wool Coat', price: '৳4,850', oldPrice: '৳5,600', rating: '4.9', swatch: '#1E293B' },
      { name: 'Tote Bag', price: '৳3,200', oldPrice: '৳3,900', rating: '4.8', swatch: '#92400E' },
      { name: 'Ivory Trench', price: '৳4,200', oldPrice: '৳4,950', rating: '4.9', swatch: '#E7E5E4' },
    ],
    trust: 'Nationwide courier · Size exchange free',
  },
  'tpl-jewelry': {
    id: 'tpl-jewelry',
    brand: 'Aura Jewels',
    domain: 'aurajewels.com.bd',
    announcement: 'Complimentary velvet gift box on every order',
    themeColor: '#92400E',
    nav: ['Rings', 'Chains', 'Bridal'],
    heroHeadline: 'Fine Gold & Pearl Editions',
    heroSub: 'Hand-finished daily & occasion jewelry',
    cta: 'View Pieces',
    products: [
      { name: 'Gold Band', price: '৳2,450', oldPrice: '৳2,950', rating: '4.9', swatch: '#D97706' },
      { name: 'Pearl Studs', price: '৳1,680', oldPrice: '৳2,100', rating: '4.8', swatch: '#F1F5F9' },
      { name: 'Pendant', price: '৳3,100', oldPrice: '৳3,600', rating: '5.0', swatch: '#F59E0B' },
    ],
    trust: 'Purity guaranteed · Safe box delivery',
  },
  'tpl-perfume': {
    id: 'tpl-perfume',
    brand: 'Attar & Oud',
    domain: 'attaroud.com',
    announcement: '100% authentic oils · Buy 2 get free atomiser',
    themeColor: '#1E293B',
    nav: ['Men', 'Women', 'Oud'],
    heroHeadline: 'Signature Long-Lasting Scents',
    heroSub: 'Concentrated French oils & premium attar',
    cta: 'Shop Scents',
    products: [
      { name: 'Noir EDP', price: '৳2,890', oldPrice: '৳3,400', rating: '4.9', swatch: '#0F172A' },
      { name: 'Amber Mist', price: '৳1,950', oldPrice: '৳2,400', rating: '4.8', swatch: '#B45309' },
      { name: 'White Musk', price: '৳1,650', oldPrice: '৳1,990', rating: '4.7', swatch: '#CBD5E1' },
    ],
    trust: 'Sealed bottles · Express Dhaka delivery',
  },
  'tpl-grocery': {
    id: 'tpl-grocery',
    brand: 'ShobujBazar',
    domain: 'shobujbazar.com.bd',
    announcement: 'Morning harvest delivery within 2 hours in Dhaka',
    themeColor: '#15803D',
    nav: ['Fresh', 'Honey', 'Organic'],
    heroHeadline: 'Farm-Fresh Daily Grocery',
    heroSub: 'Chemical-free produce straight to your kitchen',
    cta: 'Order Fresh',
    products: [
      { name: 'Raw Honey', price: '৳780', oldPrice: '৳920', rating: '4.9', swatch: '#F59E0B' },
      { name: 'Avocados', price: '৳450', oldPrice: '৳560', rating: '4.8', swatch: '#15803D' },
      { name: 'Tomatoes', price: '৳160', oldPrice: '৳210', rating: '4.7', swatch: '#DC2626' },
    ],
    trust: '2-hour delivery · Freshness guaranteed',
  },
  'tpl-watch': {
    id: 'tpl-watch',
    brand: 'ChronoBD',
    domain: 'chronobd.com',
    announcement: '2-year official movement warranty on every watch',
    themeColor: '#0A1931',
    nav: ['Automatic', 'Steel', 'Straps'],
    heroHeadline: 'Precision Steel Timepieces',
    heroSub: 'Sapphire glass · Water-resistant builds',
    cta: 'Browse Watches',
    products: [
      { name: 'Navy Chrono', price: '৳8,900', oldPrice: '৳10,500', rating: '4.9', swatch: '#0A1931' },
      { name: 'Silver Diver', price: '৳7,400', oldPrice: '৳8,800', rating: '4.8', swatch: '#94A3B8' },
      { name: 'Leather Auto', price: '৳9,200', oldPrice: '৳11,000', rating: '4.9', swatch: '#78350F' },
    ],
    trust: 'Warranty card included · Insured shipping',
  },
  'tpl-electronics': {
    id: 'tpl-electronics',
    brand: 'GadgetCore',
    domain: 'gadgetcore.com.bd',
    announcement: 'Official warranty + EMI on cards via SSLCOMMERZ',
    themeColor: '#1D4ED8',
    nav: ['Audio', 'Smart', 'Offers'],
    heroHeadline: 'Modern Audio & Desk Gear',
    heroSub: 'Genuine tech · Fast nationwide shipping',
    cta: 'Shop Tech',
    products: [
      { name: 'Headphones', price: '৳6,500', oldPrice: '৳7,900', rating: '4.9', swatch: '#64748B' },
      { name: 'Smart Pod', price: '৳4,800', oldPrice: '৳5,600', rating: '4.8', swatch: '#334155' },
      { name: 'USB-C Hub', price: '৳1,950', oldPrice: '৳2,450', rating: '4.7', swatch: '#1E293B' },
    ],
    trust: 'Official warranty · Cash on delivery',
  },
  'tpl-lifestyle': {
    id: 'tpl-lifestyle',
    brand: 'Kora Home',
    domain: 'korahome.shop',
    announcement: 'Safe bubble-wrapped packaging across Bangladesh',
    themeColor: '#475569',
    nav: ['Decor', 'Linen', 'Candles'],
    heroHeadline: 'Calm Objects for Modern Homes',
    heroSub: 'Handcrafted ceramic vases & soft linen',
    cta: 'Shop Living',
    products: [
      { name: 'Clay Vase', price: '৳1,250', oldPrice: '৳1,550', rating: '4.9', swatch: '#D6D3D1' },
      { name: 'Soy Candle', price: '৳790', oldPrice: '৳990', rating: '4.8', swatch: '#F5F5F4' },
      { name: 'Linen Throw', price: '৳2,150', oldPrice: '৳2,600', rating: '4.9', swatch: '#A8A29E' },
    ],
    trust: 'Breakage protected · Ready to gift',
  },
};

/**
 * Display-only gallery of realistic full e-commerce storefronts with real custom domain names.
 */
export function DisplayTemplatesSection({ lang }: DisplayTemplatesSectionProps) {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const t = TRANSLATIONS[lang].templates;

  return (
    <section
      id="templates"
      className="scroll-mt-20 bg-white py-8 sm:py-11 lg:py-14"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="text-[13px] font-semibold text-[#1764E8]">{t.kicker}</p>
          <h2 className="font-display mt-1.5 text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.18] font-bold tracking-[-0.025em] text-[#0A1931]">
            {t.title}
          </h2>
          <p className="mt-2 text-[14.5px] leading-[1.58] text-[#4C6080]">{t.subtitle}</p>
        </div>

        {/* 8 Non-clickable realistic miniature websites */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {DISPLAY_TEMPLATES.map((tpl) => {
            const store = MINI_STORES[tpl.id];
            return (
              <figure key={tpl.id} className="select-none pointer-events-none flex flex-col">
                <div className="overflow-hidden rounded-2xl border border-[#CBD9F3] bg-white shadow-[0_14px_34px_-22px_rgba(10,25,49,0.22)]">
                  {/* Browser frame top bar with real domain */}
                  <div className="flex items-center justify-between border-b border-[#E6EEFC] bg-[#F1F5FD] px-3.5 py-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-[#F87171]" />
                      <span className="h-2 w-2 rounded-full bg-[#FBBF24]" />
                      <span className="h-2 w-2 rounded-full bg-[#34D399]" />
                    </div>
                    <div className="flex items-center gap-1 rounded-md bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#334155] ring-1 ring-[#DCE6F8]">
                      <Lock className="h-2.5 w-2.5 text-[#15803D]" aria-hidden="true" />
                      <span>{store.domain}</span>
                    </div>
                    <span className="text-[10px] font-medium text-[#64748B]">HTTPS</span>
                  </div>

                  {/* Store announcement bar */}
                  <div
                    className="truncate px-3 py-1 text-center text-[9.5px] font-medium text-white"
                    style={{ backgroundColor: store.themeColor }}
                  >
                    {store.announcement}
                  </div>

                  {/* Mini Store Navbar */}
                  <div className="flex items-center justify-between border-b border-[#F1F5FD] bg-white px-4 py-2">
                    <span
                      className="font-display text-[13px] font-extrabold tracking-tight"
                      style={{ color: store.themeColor }}
                    >
                      {store.brand}
                    </span>
                    <div className="hidden items-center gap-4 text-[10.5px] font-medium text-[#475569] sm:flex">
                      {store.nav.map((link) => (
                        <span key={link}>{link}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2.5 text-[#334155]">
                      <Search className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold">
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>2</span>
                      </span>
                    </div>
                  </div>

                  {/* Mini Store Hero Banner */}
                  <div className="relative aspect-[16/7.8] w-full overflow-hidden bg-[#EFF5FF]">
                    {!brokenImages[tpl.id] ? (
                      <img
                        src={tpl.image}
                        alt={`${tpl.category} full eCommerce website preview`}
                        width={800}
                        height={390}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [tpl.id]: true }))
                        }
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[13px] text-[#4C6080]">
                        {store.brand}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0A1931]/84 via-[#0A1931]/42 to-transparent" />
                    <div className="absolute inset-y-0 left-0 flex max-w-[68%] flex-col justify-center p-4 sm:p-5">
                      <p className="font-display text-[15px] leading-[1.14] font-bold text-white sm:text-[18px]">
                        {store.heroHeadline}
                      </p>
                      <p className="mt-1 text-[10.5px] text-white/85 sm:text-[11.5px]">
                        {store.heroSub}
                      </p>
                      <span
                        className="mt-2.5 inline-flex w-fit rounded-md px-2.5 py-1 text-[10px] font-semibold text-white"
                        style={{ backgroundColor: store.themeColor }}
                      >
                        {store.cta}
                      </span>
                    </div>
                  </div>

                  {/* Mini Product Row (3 realistic product cards with rating + old price) */}
                  <div className="grid grid-cols-3 gap-2.5 bg-[#F8FAFF] p-3 sm:gap-3">
                    {store.products.map((product) => (
                      <div
                        key={product.name}
                        className="rounded-lg border border-[#E4ECFB] bg-white p-2 sm:p-2.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className="h-2.5 w-2.5 rounded-full ring-1 ring-black/15 shrink-0"
                            style={{ backgroundColor: product.swatch }}
                            aria-hidden="true"
                          />
                          <span className="inline-flex items-center gap-0.5 font-display text-[9.5px] font-semibold text-[#475569] tabular-nums">
                            <Star className="h-2.5 w-2.5 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
                            {product.rating}
                          </span>
                        </div>
                        <p className="mt-1.5 truncate text-[10.5px] font-semibold text-[#0A1931] sm:text-[11px]">
                          {product.name}
                        </p>
                        <div className="mt-1 flex items-baseline gap-1.5">
                          <span className="font-display text-[11px] font-bold text-[#1764E8] tabular-nums">
                            {product.price}
                          </span>
                          <span className="font-display text-[9px] text-[#94A3B8] line-through tabular-nums">
                            {product.oldPrice}
                          </span>
                        </div>
                        <div
                          className="mt-2 rounded py-1 text-center text-[9px] font-semibold text-white sm:text-[9.5px]"
                          style={{ backgroundColor: store.themeColor }}
                        >
                          Add to Cart
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mini Trust / Footer Bar */}
                  <div className="flex items-center justify-between border-t border-[#E6EEFC] bg-white px-4 py-2 text-[10px] text-[#526582]">
                    <span className="truncate">{store.trust}</span>
                    <span className="font-semibold text-[#0A1931] shrink-0">bKash · Nagad · COD</span>
                  </div>
                </div>

                {/* Category Name Directly Underneath */}
                <figcaption className="mt-2.5 text-center font-display text-[15.5px] font-bold tracking-[-0.015em] text-[#0A1931]">
                  {t.categories[tpl.id] ?? tpl.category}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
