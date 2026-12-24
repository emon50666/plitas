import type { LegalPageType } from '../components/AboutAndFooter';

export type Lang = 'bn' | 'en';

export interface GuideStepCopy {
  label: string;
  caption: string;
}

export interface FullPageSectionCopy {
  heading: string;
  body: string;
  points?: string[];
}

export interface FullPageCopy {
  kicker: string;
  title: string;
  subtitle: string;
  updated?: string;
  sections: FullPageSectionCopy[];
}

export interface TranslationBundle {
  switchButton: string;
  switchAria: string;
  nav: {
    overview: string;
    guides: string;
    faq: string;
    templates: string;
    pricing: string;
  };
  signUpLabel: string;
  hero: {
    kicker: string;
    title: string;
    description: string;
    createStoreLabel: string;
    explorePlansLabel: string;
  };
  analytics: {
    kicker: string;
    title: string;
    monthlyUsers: string;
    monthlyHint: string;
    activeActivities: string;
    activeHint: string;
    dailyJoining: string;
    dailyHint: string;
    today: string;
    todayHint: string;
    graphTitle: string;
    selected: string;
    joinedWord: string;
    activeWord: string;
    toggleJoining: string;
    toggleActive: string;
    days: Record<string, string>;
  };
  guides: {
    kicker: string;
    title: string;
    subtitle: string;
    play: string;
    pause: string;
    watchLabel: string;
    createStore: {
      badge: string;
      title: string;
      duration: string;
      steps: GuideStepCopy[];
    };
    uploadProduct: {
      badge: string;
      title: string;
      duration: string;
      steps: GuideStepCopy[];
    };
  };
  selling: {
    kicker: string;
    title: string;
    subtitle: string;
    ownBadge: string;
    ownTitle: string;
    ownDesc: string;
    ownSteps: string[];
    resellBadge: string;
    resellTitle: string;
    resellDesc: string;
    resellSteps: string[];
  };
  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    items: { id: string; question: string; answer: string }[];
  };
  templates: {
    kicker: string;
    title: string;
    subtitle: string;
    categories: Record<string, string>;
  };
  pricing: {
    kicker: string;
    title: string;
    subtitle: string;
    popularBadge: string;
    startFreeBtn: string;
    choosePlanBtn: string;
    planBadges: Record<string, string>;
    plans: Record<
      string,
      {
        name: string;
        cadence: string;
        summary: string;
        features: string[];
      }
    >;
  };
  partners: {
    kicker: string;
    title: string;
    subtitle: string;
    hubCenterLabel: string;
    hubCenterSub: string;
    deliveryTitle: string;
    deliverySub: string;
    paymentTitle: string;
    paymentSub: string;
    summaryLine: string;
  };
  about: {
    kicker: string;
    title: string;
    description: string;
    officeAddress: string;
  };
  footer: {
    tagline: string;
    platformTitle: string;
    companyTitle: string;
    legalTitle: string;
    overview: string;
    ownResell: string;
    templates: string;
    pricing: string;
    aboutUs: string;
    contactSupport: string;
    faq: string;
    privacy: string;
    terms: string;
    refund: string;
    copyright: string;
    securityBadge: string;
  };
  fullPageUi: {
    backHome: string;
    officeLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    quickLinksTitle: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      errInvalid: string;
      errTooFast: string;
      successTitle: string;
      successDesc: string;
      sendAnother: string;
      spamNote: string;
    };
  };
  pages: Record<LegalPageType, FullPageCopy>;
}

export const TRANSLATIONS: Record<Lang, TranslationBundle> = {
  bn: {
    switchButton: 'English',
    switchAria: 'ভাষা ইংরেজিতে পরিবর্তন করুন',
    nav: {
      overview: 'ওভারভিউ',
      guides: 'ভিডিও গাইড',
      faq: 'প্রশ্নোত্তর',
      templates: 'টেমপ্লেট',
      pricing: 'প্যাকেজ',
    },
    signUpLabel: 'সাইন আপ',
    hero: {
      kicker: 'মিনিটেই তৈরি করুন আপনার অনলাইন স্টোর',
      title: 'ব্যবসা বাড়ানোর জন্য সহজ ই-কমার্স স্টোর বিল্ডার',
      description:
        'কোনো কোডিং ছাড়াই রেডি টেমপ্লেট, বাংলাদেশের পেমেন্ট গেটওয়ে ও কুরিয়ার সাপোর্টসহ নিজের অনলাইন শপ চালু করুন — মোবাইল বা কম্পিউটার থেকেই সহজে পরিচালনা করুন।',
      createStoreLabel: 'স্টোর তৈরি করুন',
      explorePlansLabel: 'প্যাকেজ দেখুন',
    },
    analytics: {
      kicker: 'বেসিক অ্যানালিটিক্স',
      title: 'প্ল্যাটফর্মের লাইভ চিত্র',
      monthlyUsers: 'মাসিক ইউজার',
      monthlyHint: 'গত ৩০ দিন',
      activeActivities: 'অ্যাক্টিভ অ্যাক্টিভিটি',
      activeHint: 'মোট সক্রিয় সেশন',
      dailyJoining: 'দৈনিক জয়েনিং',
      dailyHint: 'গড় নতুন সাইন-আপ',
      today: 'আজকে',
      todayHint: 'আজ যুক্ত হয়েছেন',
      graphTitle: 'সাপ্তাহিক গ্রোথ গ্রাফ',
      selected: 'নির্বাচিত:',
      joinedWord: 'জন যুক্ত',
      activeWord: 'টি সক্রিয়',
      toggleJoining: 'দৈনিক জয়েনিং',
      toggleActive: 'অ্যাক্টিভ অ্যাক্টিভিটি',
      days: {
        Sat: 'শনি',
        Sun: 'রবি',
        Mon: 'সোম',
        Tue: 'মঙ্গল',
        Wed: 'বুধ',
        Thu: 'বৃহস্পতি',
        Fri: 'শুক্র',
      },
    },
    guides: {
      kicker: 'অ্যানিমেটেড ভিডিও গাইড',
      title: '২টি সহজ ধাপে সব কিছু বুঝে নিন',
      subtitle: 'কোনো ঝামেলা ছাড়াই স্টোর তৈরি এবং প্রোডাক্ট আপলোডের পুরো প্রক্রিয়া দেখে নিন।',
      play: 'চালু করুন',
      pause: 'থামান',
      watchLabel: 'অ্যানিমেটেড ডেমো',
      createStore: {
        badge: 'টিউটোরিয়াল ০১',
        title: 'কীভাবে সহজে স্টোর তৈরি করবেন',
        duration: '৪টি সহজ ধাপ',
        steps: [
          {
            label: 'সাইন আপ ক্লিক',
            caption: 'উপরের “সাইন আপ” বা “স্টোর তৈরি করুন” বাটনে ক্লিক করে অ্যাকাউন্ট খুলুন।',
          },
          {
            label: 'টেমপ্লেট ও ডোমেইন',
            caption: 'আপনার ব্যবসার ধরন অনুযায়ী টেমপ্লেট বেছে নিন ও দোকানের নাম সেট করুন।',
          },
          {
            label: 'লোগো ও কালার',
            caption: 'নিজের লোগো, ব্র্যান্ড কালার এবং ডেলিভারি চার্জ যুক্ত করুন।',
          },
          {
            label: 'স্টোর লাইভ!',
            caption: 'এক ক্লিকে পাবলিশ করুন — আপনার স্টোর কাস্টমারের জন্য সাথে সাথে প্রস্তুত।',
          },
        ],
      },
      uploadProduct: {
        badge: 'টিউটোরিয়াল ০২',
        title: 'কীভাবে সহজে প্রোডাক্ট আপলোড করবেন',
        duration: '৪টি সহজ ধাপ',
        steps: [
          {
            label: 'নতুন প্রোডাক্ট',
            caption: 'ড্যাশবোর্ড থেকে “Add Product” বাটনে ট্যাপ করুন।',
          },
          {
            label: 'ছবি ও নাম',
            caption: 'ফোন থেকেই প্রোডাক্টের পরিষ্কার ছবি ও আকর্ষণীয় নাম যুক্ত করুন।',
          },
          {
            label: 'দাম ও স্টক (৳)',
            caption: 'টাকায় দাম, ডিসকাউন্ট ও স্টক সংখ্যা সহজ ফর্মে বসিয়ে দিন।',
          },
          {
            label: 'পাবলিশ সম্পন্ন!',
            caption: 'Save চাপলেই আপনার স্টোরে প্রোডাক্ট লাইভ হয়ে অর্ডার নেওয়া শুরু করবে।',
          },
        ],
      },
    },
    selling: {
      kicker: 'দুইভাবে বিক্রি করুন',
      title: 'নিজের প্রোডাক্ট বিক্রি অথবা আমাদের প্রোডাক্ট রিসেল',
      subtitle: 'চাইলে নিজের স্টকের পণ্য বিক্রি করুন, অথবা স্টক ছাড়াই আমাদের পণ্য রিসেল করে আয় করুন।',
      ownBadge: 'সব প্যাকেজে',
      ownTitle: 'নিজের প্রোডাক্ট বিক্রি করুন',
      ownDesc:
        'আপনার নিজস্ব স্টক, হ্যান্ডমেড পণ্য বা পাইকারি আইটেম থাকলে নিজের ব্র্যান্ড নামে সহজে বিক্রি করুন।',
      ownSteps: [
        'প্রোডাক্টের ছবি, বিবরণ, সাইজ ও দাম টাকায় (৳) যুক্ত করুন।',
        'কাস্টমার সরাসরি আপনার স্টোর লিংক থেকে বিকাশ, নগদ বা COD-এ অর্ডার করবে।',
        'ড্যাশবোর্ডে অর্ডার কনফার্ম করে পাঠাও, স্টেডফাস্ট বা রেডএক্স-এ পার্সেল পাঠান।',
        'বিক্রির ১০০% লাভ আপনার নিজের ব্র্যান্ডেই জমা থাকবে।',
      ],
      resellBadge: 'স্টার্টার (499৳/মাস) থেকে',
      resellTitle: 'আমাদের প্রোডাক্ট রিসেল করুন',
      resellDesc:
        'কোনো ইনভেস্টমেন্ট বা স্টক না রেখেই সাথে সাথে অনলাইন ব্যবসা শুরু করতে চাইলে রিসেলিং বেছে নিন।',
      resellSteps: [
        'Plitas সাপ্লায়ার ক্যাটালগ থেকে ভেরিফাইড রেডি-স্টক প্রোডাক্ট বেছে নিন।',
        'এক ক্লিকে যেকোনো প্রোডাক্ট আপনার স্টোরে ইমপোর্ট করুন — কোনো স্টক কিনতে হবে না।',
        'পাইকারি দামের উপরে নিজের পছন্দমতো বিক্রয়মূল্য ও লাভ সেট করুন।',
        'অর্ডার এলেই আমাদের সাপ্লায়ার প্যাক ও ডেলিভারি করবে — লাভের অংশ আপনি পাবেন।',
      ],
    },
    faq: {
      kicker: 'সাধারণ প্রশ্নোত্তর',
      title: 'প্রায়শই জিজ্ঞাসিত প্রশ্ন',
      subtitle: 'Plitas সম্পর্কে জরুরি তথ্যগুলো দ্রুত ও পরিষ্কারভাবে জেনে নিন।',
      items: [
        {
          id: 'faq-1',
          question: 'কোডিং না জেনেও কি আমি নিজের স্টোর তৈরি করতে পারব?',
          answer:
            'হ্যাঁ। পছন্দের ক্যাটাগরি ডিজাইন বেছে নিন, প্রোডাক্টের ছবি ও দাম টাকায় যুক্ত করুন, ডেলিভারি চার্জ সেট করুন এবং কোনো কোডিং ছাড়াই সরাসরি পাবলিশ করুন।',
        },
        {
          id: 'faq-2',
          question: 'বাংলাদেশের কোন পেমেন্ট গেটওয়েগুলো সাপোর্ট করে?',
          answer:
            'বিকাশ (bKash), নগদ (Nagad), রকেট (Rocket), SSLCOMMERZ, shurjoPay এবং ক্যাশ অন ডেলিভারি (COD) সাপোর্ট করে।',
        },
        {
          id: 'faq-3',
          question: 'কোন কোন ডেলিভারি ও কুরিয়ার সার্ভিস যুক্ত করা যাবে?',
          answer:
            'পাঠাও কুরিয়ার (Pathao), স্টেডফাস্ট (Steadfast), রেডএক্স (REDX) এবং পেপারফ্লাই (Paperfly) সহ দেশের জনপ্রিয় কুরিয়ার দিয়ে পার্সেল পাঠাতে পারবেন।',
        },
        {
          id: 'faq-4',
          question: 'ফ্রি শুরু করে পরে কি 199৳, 499৳ বা 999৳ প্যাকেজে যাওয়া যাবে?',
          answer:
            'অবশ্যই। প্রথমে Start Free (0৳) দিয়ে স্টোর সাজিয়ে নিন, এরপর অর্ডার বাড়লে যেকোনো সময় Basic (199৳/মাস), Starter (499৳/মাস) বা Advance (999৳/মাস) প্যাকেজে আপগ্রেড করতে পারবেন।',
        },
        {
          id: 'faq-5',
          question: 'সাধারণ অ্যান্ড্রয়েড ফোনে কি আমার স্টোর দ্রুত লোড হবে?',
          answer:
            'হ্যাঁ। প্রতিটি স্টোরফ্রন্টে হালকা কোড, অপটিমাইজড ছবি এবং লেজি-লোডিং ব্যবহার করা হয় যাতে কম গতির ইন্টারনেট ও বাজেট ফোনেও দ্রুত চলে।',
        },
        {
          id: 'faq-6',
          question: 'নিজের স্টক না থাকলে কি আপনাদের প্রোডাক্ট রিসেল করতে পারব?',
          answer:
            'হ্যাঁ। যেকোনো প্যাকেজে নিজের পণ্য বিক্রি করা যায়, আর আমাদের রেডি-স্টক পণ্য রিসেলিং সুবিধা Starter (499৳/মাস) ও Advance (999৳/মাস) প্যাকেজে চালু থাকে।',
        },
        {
          id: 'faq-7',
          question: 'কোন প্যাকেজে AI চ্যাটবট ও AI-ম্যানেজড ওয়েবসাইট থাকবে?',
          answer:
            'Advance (999৳/মাস) প্যাকেজে AI চ্যাটবট এবং AI-ম্যানেজড ওয়েবসাইট সুবিধা রয়েছে, যা কাস্টমারের প্রশ্নের উত্তর ও স্টোর পরিচালনা সহজ করে।',
        },
      ],
    },
    templates: {
      kicker: 'স্টোর টেমপ্লেট',
      title: 'আধুনিক ই-কমার্স স্টোরফ্রন্ট ডিজাইন',
      subtitle:
        'কাস্টম ডোমেইন, অ্যানাউন্সমেন্ট বার, প্রোডাক্ট গ্রিড, রেটিং ও চেকআউট ফুটারসহ বাস্তবসম্মত ওয়েবসাইট প্রিভিউ।',
      categories: {
        'tpl-ecommerce': 'ই-কমার্স',
        'tpl-fashion': 'ফ্যাশন',
        'tpl-jewelry': 'জুয়েলারি',
        'tpl-perfume': 'পারফিউম',
        'tpl-grocery': 'গ্রোসারি',
        'tpl-watch': 'ঘড়ি (Watch)',
        'tpl-electronics': 'ইলেকট্রনিক্স',
        'tpl-lifestyle': 'লাইফস্টাইল',
      },
    },
    pricing: {
      kicker: 'প্যাকেজ ও মূল্য',
      title: 'টাকায় (BDT) সহজ মাসিক প্যাকেজ',
      subtitle: 'আজই ফ্রি শুরু করুন এবং আপনার দৈনিক অর্ডার বাড়ার সাথে সাথে আপগ্রেড করুন।',
      popularBadge: 'সবচেয়ে জনপ্রিয়',
      startFreeBtn: 'ফ্রি শুরু করুন',
      choosePlanBtn: 'প্যাকেজ নিন',
      planBadges: {
        free: 'কার্ড লাগবে না',
        basic: 'ছোট ব্যবসার জন্য',
        advance: 'AI সহ',
      },
      plans: {
        free: {
          name: 'Start Free',
          cadence: '/মাস',
          summary: 'কোনো খরচ ছাড়াই স্টোরের ডিজাইন দেখুন এবং প্রাথমিক প্রোডাক্ট যুক্ত করুন।',
          features: [
            'ফ্রি Plitas সাবডোমেইন',
            'সর্বোচ্চ ১৫টি প্রোডাক্ট',
            'মোবাইল-ফ্রেন্ডলি চেকআউট',
            'অর্ডার নোটিফিকেশন',
          ],
        },
        basic: {
          name: 'Basic',
          cadence: '/মাস',
          summary: 'ফেসবুক ও হোয়াটসঅ্যাপ সেলারদের নিজস্ব ওয়েবসাইট চালুর জন্য সেরা।',
          features: [
            'সর্বোচ্চ ১৫০টি প্রোডাক্ট',
            'কাস্টম ডোমেইন সাপোর্ট',
            'বিকাশ ও নগদ প্রস্তুত',
            'কুরিয়ার অর্ডার এক্সপোর্ট',
          ],
        },
        starter: {
          name: 'Starter',
          cadence: '/মাস',
          summary: 'দৈনিক অর্ডার পাওয়া ব্র্যান্ডের জন্য — রিসেলিং ও সেলস অ্যানালিটিক্সসহ।',
          features: [
            'সর্বোচ্চ ১,০০০টি প্রোডাক্ট',
            'আমাদের প্রোডাক্ট রিসেল সাপোর্ট',
            'ফ্রি SSL ও কাস্টম ডোমেইন',
            'সেলস ও ভিজিটর অ্যানালিটিক্স',
          ],
        },
        advance: {
          name: 'Advance',
          cadence: '/মাস',
          summary: 'বড় ব্যবসার জন্য AI চ্যাটবট ও AI-ম্যানেজড ওয়েবসাইট টুলসহ।',
          features: [
            'আনলিমিটেড প্রোডাক্ট ও রিসেলিং',
            'AI চ্যাটবট ও AI-ম্যানেজড ওয়েবসাইট',
            'সকল ডেলিভারি ইন্টিগ্রেশন',
            'অগ্রাধিকারমূলক সাপোর্ট',
          ],
        },
      },
    },
    partners: {
      kicker: 'আমাদের পার্টনার হাব',
      title: 'এক জায়গায় বাংলাদেশের সব ডেলিভারি ও পেমেন্ট গেটওয়ে',
      subtitle:
        'আলাদা আলাদা সেটআপের ঝামেলা নেই — আপনার Plitas স্টোর থেকেই দেশের শীর্ষ কুরিয়ার ও ডিজিটাল পেমেন্ট একসাথে পরিচালনা করুন।',
      hubCenterLabel: 'Plitas হাব',
      hubCenterSub: 'একটি ড্যাশবোর্ডে সব যুক্ত',
      deliveryTitle: 'ডেলিভারি কুরিয়ার',
      deliverySub: 'সারা বাংলাদেশে ক্যাশ অন ডেলিভারি ও পার্সেল ট্র্যাকিং',
      paymentTitle: 'পেমেন্ট গেটওয়ে',
      paymentSub: 'তাৎক্ষণিক মোবাইল ব্যাংকিং ও কার্ড পেমেন্ট',
      summaryLine: '৪টি কুরিয়ার · ৫টি পেমেন্ট গেটওয়ে · ১টি সহজ ড্যাশবোর্ড',
    },
    about: {
      kicker: 'আমাদের সম্পর্কে',
      title: 'স্থানীয় ব্যবসায়ীদের অনলাইনে সহজ যাত্রা',
      description:
        'Plitas হলো বাংলাদেশের উদ্যোক্তা ও রিটেইল ব্র্যান্ডগুলোর জন্য তৈরি একটি হালকা ও দ্রুত ই-কমার্স ওয়েবসাইট বিল্ডার। বড় ডেভেলপমেন্ট খরচ বা জটিল প্লাগইন ছাড়াই পরিষ্কার ও মোবাইল-ফ্রেন্ডলি অনলাইন স্টোর তৈরি করাই আমাদের লক্ষ্য।',
      officeAddress: 'বাড়ি ৪২, রোড ১১, বনানী, ঢাকা ১২১৩, বাংলাদেশ',
    },
    footer: {
      tagline:
        'মিনিটেই তৈরি করুন আপনার অনলাইন স্টোর। বাংলাদেশের পেমেন্ট গেটওয়ে ও কুরিয়ার সাপোর্টসহ নিজের পণ্য বিক্রি বা রিসেল করুন।',
      platformTitle: 'প্ল্যাটফর্ম',
      companyTitle: 'কোম্পানি',
      legalTitle: 'নীতিমালা',
      overview: 'ওভারভিউ',
      ownResell: 'নিজের ও রিসেল',
      templates: 'টেমপ্লেট',
      pricing: 'প্যাকেজ',
      aboutUs: 'আমাদের সম্পর্কে',
      contactSupport: 'যোগাযোগ করুন',
      faq: 'প্রশ্নোত্তর',
      privacy: 'প্রাইভেসি পলিসি',
      terms: 'শর্তাবলী',
      refund: 'রিফান্ড পলিসি',
      copyright: 'কপিরাইট © ২০২৬ Plitas। সর্বস্বত্ব সংরক্ষিত।',
      securityBadge: 'HTTPS সুরক্ষিত · প্রাইভেসি-ফার্স্ট',
    },
    fullPageUi: {
      backHome: 'হোম পেজে ফিরে যান',
      officeLabel: 'অফিসের ঠিকানা',
      emailLabel: 'ইমেইল সাপোর্ট',
      hoursLabel: 'সাপোর্ট সময়',
      hoursValue: 'শনি – বৃহস্পতি, সকাল ১০টা – রাত ৮টা',
      quickLinksTitle: 'অন্যান্য জরুরি পেজ',
      form: {
        nameLabel: 'আপনার নাম',
        namePlaceholder: 'যেমন: রাফি আহমেদ',
        emailLabel: 'ইমেইল ঠিকানা',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'বিষয় (ঐচ্ছিক)',
        subjectPlaceholder: 'যেমন: স্টোর সেটআপ বা প্যাকেজ সহায়তা',
        messageLabel: 'আপনার বার্তা',
        messagePlaceholder: 'কীভাবে আপনাকে সাহায্য করতে পারি বিস্তারিত লিখুন...',
        submit: 'বার্তা পাঠান',
        errInvalid: 'অনুগ্রহ করে সঠিক নাম, বৈধ ইমেইল এবং কমপক্ষে ১০ অক্ষরের বার্তা লিখুন।',
        errTooFast: 'অনুগ্রহ করে একটু অপেক্ষা করে আবার চেষ্টা করুন।',
        successTitle: 'বার্তাটি যাচাই হয়েছে!',
        successDesc:
          'সুরক্ষার কারণে এই ডেমো সাইটটি কোনো সার্ভারে তথ্য সেভ করে না। দ্রুত যোগাযোগের জন্য সরাসরি ইমেইল করুন:',
        sendAnother: 'আরেকটি বার্তা লিখুন',
        spamNote: 'স্প্যাম ও XSS সুরক্ষিত ফর্ম — কোনো ব্যক্তিগত তথ্য ব্রাউজারে সংরক্ষিত হয় না।',
      },
    },
    pages: {
      about: {
        kicker: 'আমাদের সম্পর্কে',
        title: 'Plitas সম্পর্কে জানুন',
        subtitle:
          'বাংলাদেশের ছোট ও মাঝারি উদ্যোক্তাদের জন্য তৈরি দ্রুত, নিরাপদ ও সাশ্রয়ী ই-কমার্স প্ল্যাটফর্ম।',
        updated: 'ঢাকা, বাংলাদেশ থেকে পরিচালিত',
        sections: [
          {
            heading: 'আমাদের লক্ষ্য',
            body: 'অনেক ভালো ব্যবসায়ী কেবল কারিগরি জটিলতা ও বেশি খরচের কারণে নিজস্ব ওয়েবসাইট চালু করতে পারেন না। Plitas সেই বাধা দূর করে — যাতে যে কেউ মোবাইল থেকেই কয়েক মিনিটে নিজের পেশাদার অনলাইন স্টোর তৈরি করতে পারেন।',
          },
          {
            heading: 'কেন Plitas আলাদা',
            body: 'আমরা ভারী থিম বা জটিল প্লাগইনের পরিবর্তে পরিষ্কার ডিজাইন, দ্রুত লোডিং এবং বাংলাদেশের স্থানীয় ব্যবসার উপযোগী ফিচারে গুরুত্ব দিই।',
            points: [
              'বিকাশ, নগদ, রকেট, SSLCOMMERZ ও shurjoPay প্রস্তুত পেমেন্ট ব্যবস্থা',
              'পাঠাও, স্টেডফাস্ট, রেডএক্স ও পেপারফ্লাই কুরিয়ার সহায়তা',
              'নিজের প্রোডাক্ট বিক্রির পাশাপাশি স্টার্টার প্ল্যানে রিসেলিং সুবিধা',
              'অ্যাডভান্স প্যাকেজে AI চ্যাটবট এবং AI-ম্যানেজড ওয়েবসাইট',
            ],
          },
          {
            heading: 'আমাদের অফিস',
            body: 'আমাদের টিম ঢাকার বনানী থেকে পণ্য উন্নয়ন ও মার্চেন্ট সাপোর্ট পরিচালনা করে। যেকোনো প্রশ্ন বা সহযোগিতার জন্য আমাদের যোগাযোগ পেজে বার্তা পাঠাতে পারেন।',
          },
        ],
      },
      contact: {
        kicker: 'যোগাযোগ ও সাপোর্ট',
        title: 'আমাদের সাথে যোগাযোগ করুন',
        subtitle:
          'স্টোর তৈরি, প্যাকেজ নির্বাচন, রিসেলিং অথবা পার্টনারশিপ বিষয়ে কোনো প্রশ্ন থাকলে নির্দ্বিধায় আমাদের জানান।',
        sections: [
          {
            heading: 'সরাসরি সহায়তা',
            body: 'আমাদের সাপোর্ট টিম সাধারণত ২৪ কর্মঘণ্টার মধ্যে প্রতিটি ইমেইলের উত্তর দেয়। জরুরি সহায়তার জন্য আপনার স্টোরের নাম ও যোগাযোগের নম্বর উল্লেখ করুন।',
          },
        ],
      },
      privacy: {
        kicker: 'আইনগত তথ্য',
        title: 'প্রাইভেসি পলিসি',
        subtitle:
          'আপনার তথ্যের নিরাপত্তা ও গোপনীয়তা আমাদের কাছে সর্বোচ্চ গুরুত্বপূর্ণ।',
        updated: 'সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬',
        sections: [
          {
            heading: 'তথ্য সংগ্রহের সীমা',
            body: 'এই পাবলিক মার্কেটিং ওয়েবসাইটটি কোনো অপ্রয়োজনীয় অ্যাকাউন্ট, ট্র্যাকিং স্ক্রিপ্ট বা বিজ্ঞাপনী কুকি ব্যবহার করে না। আপনার ব্রাউজারের লোকাল স্টোরেজে কোনো সংবেদনশীল ব্যক্তিগত তথ্য সংরক্ষণ করা হয় না।',
          },
          {
            heading: 'যোগাযোগ ফর্মের নিরাপত্তা',
            body: 'আমাদের কন্টাক্ট ফর্মে সব ইনপুট XSS প্রতিরোধী ফিল্টার দিয়ে পরিষ্কার করা হয় এবং স্বয়ংক্রিয় বট/স্প্যাম ঠেকাতে সুরক্ষা স্তর যুক্ত রয়েছে।',
          },
          {
            heading: 'বাহ্যিক লিংক ও SSL সুরক্ষা',
            body: 'Plitas-এর সব সংযোগ HTTPS দ্বারা সুরক্ষিত। বাহ্যিক সাইটে (যেমন সোশ্যাল মিডিয়া বা সাইন-আপ পোর্টাল) নিরাপদ rel="noopener noreferrer" অ্যাট্রিবিউট ব্যবহার করা হয়।',
          },
          {
            heading: 'নীতিমালা সংক্রান্ত যোগাযোগ',
            body: 'প্রাইভেসি সংক্রান্ত যেকোনো প্রশ্ন থাকলে সরাসরি mdakramhosen905@gmail.com ঠিকানায় ইমেইল করুন।',
          },
        ],
      },
      terms: {
        kicker: 'আইনগত তথ্য',
        title: 'ব্যবহারের শর্তাবলী',
        subtitle:
          'Plitas প্ল্যাটফর্ম ও এই ওয়েবসাইট ব্যবহারের সাধারণ নিয়মাবলী।',
        updated: 'সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬',
        sections: [
          {
            heading: 'বৈধ ব্যবহারের শর্ত',
            body: 'ব্যবহারকারীরা শুধুমাত্র বৈধ পণ্য ও সেবার জন্য Plitas ব্যবহার করতে সম্মত হন। প্রতারণামূলক, অবৈধ বা কপিরাইট লঙ্ঘনকারী কনটেন্ট সম্পূর্ণ নিষিদ্ধ।',
          },
          {
            heading: 'প্যাকেজ ও বিলিং',
            body: 'সব মাসিক প্যাকেজ বাংলাদেশি টাকায় (BDT) প্রদর্শিত। বর্তমান মূল্য: Start Free (0৳), Basic (199৳/মাস), Starter (499৳/মাস) এবং Advance (999৳/মাস)।',
          },
          {
            heading: 'রিসেলিং ও সাপ্লায়ার শর্ত',
            body: 'Starter ও Advance প্যাকেজে রিসেলিং ফিচারের মাধ্যমে ভেরিফাইড সাপ্লায়ার পণ্য যুক্ত করা যায়। পণ্যের প্রাপ্যতা, ডেলিভারি সময় ও লাভের হিসাব অর্ডার কনফার্মেশনের সময় স্পষ্টভাবে প্রদর্শিত হয়।',
          },
          {
            heading: 'সেবার পরিবর্তন',
            body: 'ব্যবহারকারীর অভিজ্ঞতা ও নিরাপত্তা উন্নত করতে Plitas যেকোনো সময় প্ল্যাটফর্মের ফিচার বা শর্তাবলী হালনাগাদ করার অধিকার সংরক্ষণ করে।',
          },
        ],
      },
      refund: {
        kicker: 'আইনগত তথ্য',
        title: 'রিফান্ড ও বাতিল নীতিমালা',
        subtitle:
          'স্বচ্ছ ও সহজ সাবস্ক্রিপশন বাতিল এবং রিফান্ড প্রক্রিয়া।',
        updated: 'সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬',
        sections: [
          {
            heading: 'যেকোনো সময় বাতিল করুন',
            body: 'আমাদের মাসিক প্যাকেজে কোনো দীর্ঘমেয়াদি চুক্তি নেই। পরবর্তী বিলিং তারিখের আগে যেকোনো সময় আপনার সাবস্ক্রিপশন বাতিল করতে পারবেন।',
          },
          {
            heading: 'রিফান্ডের যোগ্যতা',
            body: 'প্রযুক্তিগত ত্রুটি বা ভুলবশত ডাবল পেমেন্ট হলে লেনদেনের ৭ দিনের মধ্যে আমাদের সাপোর্টে যোগাযোগ করলে যাচাই শেষে রিফান্ড প্রক্রিয়া করা হয়।',
          },
          {
            heading: 'রিফান্ড প্রসেসিং সময়',
            body: 'অনুমোদিত রিফান্ড সাধারণত ৫–৭ কর্মদিবসের মধ্যে আপনার ব্যবহৃত বিকাশ, নগদ বা ব্যাংক অ্যাকাউন্টে ফেরত পাঠানো হয়।',
          },
          {
            heading: 'রিফান্ডের আবেদন পদ্ধতি',
            body: 'mdakramhosen905@gmail.com ঠিকানায় আপনার স্টোরের নাম, লেনদেন আইডি এবং সমস্যার সংক্ষিপ্ত বিবরণসহ ইমেইল করুন।',
          },
        ],
      },
    },
  },
  en: {
    switchButton: 'বাংলা',
    switchAria: 'Switch language to Bengali',
    nav: {
      overview: 'Overview',
      guides: 'Video Guides',
      faq: 'FAQ',
      templates: 'Templates',
      pricing: 'Pricing',
    },
    signUpLabel: 'Sign Up',
    hero: {
      kicker: 'Build Your Online Store in Minutes',
      title: 'Simple eCommerce Store Builder for Growing Brands',
      description:
        'Launch your online shop with ready-made layouts, local Bangladesh payment gateways, and courier support — all managed cleanly from your phone or computer.',
      createStoreLabel: 'Create Store Now',
      explorePlansLabel: 'Explore Plans',
    },
    analytics: {
      kicker: 'Basic Analytics',
      title: 'Live Platform Snapshot',
      monthlyUsers: 'Monthly Users',
      monthlyHint: 'Last 30 days',
      activeActivities: 'Active Activities',
      activeHint: 'Total active sessions',
      dailyJoining: 'Daily Joining',
      dailyHint: 'Average new signups',
      today: 'Today',
      todayHint: 'Joined today',
      graphTitle: 'Weekly Growth Graph',
      selected: 'Selected:',
      joinedWord: 'joined',
      activeWord: 'active',
      toggleJoining: 'Daily Joining',
      toggleActive: 'Active Activities',
      days: {
        Sat: 'Sat',
        Sun: 'Sun',
        Mon: 'Mon',
        Tue: 'Tue',
        Wed: 'Wed',
        Thu: 'Thu',
        Fri: 'Fri',
      },
    },
    guides: {
      kicker: 'Animated Video Guides',
      title: 'Learn Everything in 2 Quick Visual Steps',
      subtitle: 'Watch animated walkthroughs on launching your store and uploading products effortlessly.',
      play: 'Play',
      pause: 'Pause',
      watchLabel: 'Animated Demo',
      createStore: {
        badge: 'Tutorial 01',
        title: 'How to Create Your Store',
        duration: '4 quick steps',
        steps: [
          {
            label: 'Click Sign Up',
            caption: 'Tap “Sign Up” or “Create Store Now” to open your Plitas account.',
          },
          {
            label: 'Template & Domain',
            caption: 'Pick a layout that matches your niche and set your store name.',
          },
          {
            label: 'Logo & Colors',
            caption: 'Upload your brand logo, choose theme colors, and set delivery charges.',
          },
          {
            label: 'Store is Live!',
            caption: 'Publish in one click — your mobile-ready shop starts taking orders right away.',
          },
        ],
      },
      uploadProduct: {
        badge: 'Tutorial 02',
        title: 'How to Upload Products Easily',
        duration: '4 quick steps',
        steps: [
          {
            label: 'Add Product',
            caption: 'Open your dashboard and tap the “Add Product” button.',
          },
          {
            label: 'Photo & Title',
            caption: 'Upload a clear photo straight from your phone and type the product name.',
          },
          {
            label: 'Price & Stock (৳)',
            caption: 'Enter your price in BDT, optional discount, and available stock.',
          },
          {
            label: 'Published!',
            caption: 'Hit Save and your product appears live on your storefront immediately.',
          },
        ],
      },
    },
    selling: {
      kicker: 'Flexible Selling',
      title: 'Sell Your Own Products or Resell Ours',
      subtitle: 'Run your own inventory, resell ready-stock items, or combine both in one store.',
      ownBadge: 'All Plans',
      ownTitle: 'Sell Own Products',
      ownDesc:
        'Best if you already have stock, handmade goods, or wholesale items to sell under your own brand.',
      ownSteps: [
        'Add your product photos, description, variants, and price in ৳.',
        'Customer orders directly from your store link using bKash, Nagad, or COD.',
        'Confirm order in your dashboard, pack the parcel, and send via Pathao, Steadfast, or REDX.',
        'Keep 100% of your sales revenue under your own brand name.',
      ],
      resellBadge: 'Starter (499৳/m) & Up',
      resellTitle: 'Resell Our Products',
      resellDesc:
        'Best if you want to start selling online immediately without buying or storing inventory first.',
      resellSteps: [
        'Browse verified ready-stock products inside the Plitas supplier catalog.',
        'Import any item into your store in one click with zero stock purchase required.',
        'Set your own selling price above the wholesale cost to choose your profit margin.',
        'When a buyer orders, our supplier packs and ships it — you keep the profit difference.',
      ],
    },
    faq: {
      kicker: 'FAQ',
      title: 'Frequently Asked Questions',
      subtitle: 'Clear, direct answers about launching and growing with Plitas.',
      items: [
        {
          id: 'faq-1',
          question: 'Can I create a store without knowing how to code?',
          answer:
            'Yes. Choose a category style, add your product photos and prices in BDT, set your delivery charge, and publish directly without writing any code.',
        },
        {
          id: 'faq-2',
          question: 'Which payment gateways work in Bangladesh?',
          answer:
            'Plitas supports stores accepting bKash, Nagad, Rocket, SSLCOMMERZ, shurjoPay, and Cash on Delivery so customers can pay the way they trust.',
        },
        {
          id: 'faq-3',
          question: 'Which delivery and courier services are supported?',
          answer:
            'Sellers across Bangladesh ship orders via Pathao Courier, Steadfast, REDX, and Paperfly with clean customer order slips.',
        },
        {
          id: 'faq-4',
          question: 'Can I start free and upgrade to 199৳, 499৳, or 999৳ later?',
          answer:
            'Yes. Begin on Start Free (0৳) to explore your storefront layout, then upgrade to Basic (199৳/m), Starter (499৳/m), or Advance (999৳/m) whenever your order volume grows.',
        },
        {
          id: 'faq-5',
          question: 'Will my store load fast on budget Android phones?',
          answer:
            'Every storefront uses compressed responsive images, lazy loading below the fold, and minimal CSS so buyers on 3G/4G or entry-level Android devices browse smoothly.',
        },
        {
          id: 'faq-6',
          question: 'Can I resell your products instead of holding my own stock?',
          answer:
            'Yes. You can sell your own products on any plan, and reselling our ready-stock products is supported starting on the Starter (499৳/m) and Advance (999৳/m) plans.',
        },
        {
          id: 'faq-7',
          question: 'Which plan includes AI chatbot and AI-managed website features?',
          answer:
            'The Advance (999৳/m) plan includes the AI chatbot and AI-managed website features to help answer buyers and keep your storefront organized automatically.',
        },
      ],
    },
    templates: {
      kicker: 'Templates',
      title: 'Full eCommerce Storefront Designs',
      subtitle:
        'Realistic website layouts with custom domains, announcement bars, product grids, star ratings, and checkout footers.',
      categories: {
        'tpl-ecommerce': 'E-commerce',
        'tpl-fashion': 'Fashion',
        'tpl-jewelry': 'Jewelry',
        'tpl-perfume': 'Perfume',
        'tpl-grocery': 'Grocery',
        'tpl-watch': 'Watch',
        'tpl-electronics': 'Electronics',
        'tpl-lifestyle': 'Lifestyle',
      },
    },
    pricing: {
      kicker: 'Pricing Plans',
      title: 'Simple Monthly Plans in BDT',
      subtitle: 'Start free today and upgrade anytime as your daily orders grow.',
      popularBadge: 'Most Popular Choice',
      startFreeBtn: 'Start Free',
      choosePlanBtn: 'Choose Plan',
      planBadges: {
        free: 'No card',
        basic: 'Starter Biz',
        advance: 'AI Included',
      },
      plans: {
        free: {
          name: 'Start Free',
          cadence: '/month',
          summary: 'Test your store layout and list starter products with zero upfront cost.',
          features: [
            'Free Plitas subdomain',
            'Up to 15 products',
            'Mobile-ready checkout',
            'Order notifications',
          ],
        },
        basic: {
          name: 'Basic',
          cadence: '/m',
          summary: 'Best for small Facebook & WhatsApp sellers launching a dedicated site.',
          features: [
            'Up to 150 products',
            'Custom domain support',
            'bKash & Nagad ready',
            'Courier order export',
          ],
        },
        starter: {
          name: 'Starter',
          cadence: '/m',
          summary: 'Ideal for daily-order brands — includes product reselling and sales analytics.',
          features: [
            'Up to 1,000 products',
            'Resell our products supported',
            'Free SSL & custom domain',
            'Sales & visitor analytics',
          ],
        },
        advance: {
          name: 'Advance',
          cadence: '/m',
          summary: 'Built for high-volume stores with AI chatbot and AI-managed website tools.',
          features: [
            'Unlimited products & reselling',
            'AI chatbot & AI-managed website',
            'All delivery integrations',
            'Priority support access',
          ],
        },
      },
    },
    partners: {
      kicker: 'All-in-One Partner Hub',
      title: 'Every Delivery & Payment Partner in One Place',
      subtitle:
        'Connect your Plitas store directly to Bangladesh’s top couriers and digital payment gateways — no scattered setup.',
      hubCenterLabel: 'Plitas Hub',
      hubCenterSub: 'Unified in one dashboard',
      deliveryTitle: 'Delivery Couriers',
      deliverySub: 'Nationwide COD & parcel tracking',
      paymentTitle: 'Payment Gateways',
      paymentSub: 'Instant mobile wallets & cards',
      summaryLine: '4 Couriers · 5 Payment Gateways · 1 Simple Dashboard',
    },
    about: {
      kicker: 'About Plitas',
      title: 'Helping Local Businesses Sell Online Clearly',
      description:
        'Plitas is a lightweight eCommerce website builder designed for independent entrepreneurs and local retail brands in Bangladesh. Our goal is to make launching a clean, fast, mobile-first online store simple — without expensive development or complex plugins.',
      officeAddress: 'House 42, Road 11, Banani, Dhaka 1213, Bangladesh',
    },
    footer: {
      tagline:
        'Build your online store in minutes. Sell your own products or resell verified stock with Bangladesh payment gateways and nationwide courier support.',
      platformTitle: 'Platform',
      companyTitle: 'Company',
      legalTitle: 'Legal',
      overview: 'Overview',
      ownResell: 'Own & Resell',
      templates: 'Templates',
      pricing: 'Pricing',
      aboutUs: 'About Us',
      contactSupport: 'Contact Support',
      faq: 'FAQ',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      refund: 'Refund Policy',
      copyright: 'Copyright © 2026 Plitas. All rights reserved.',
      securityBadge: 'HTTPS Secured · Privacy-First',
    },
    fullPageUi: {
      backHome: 'Back to Home',
      officeLabel: 'Office Address',
      emailLabel: 'Email Support',
      hoursLabel: 'Support Hours',
      hoursValue: 'Sat – Thu, 10:00 AM – 8:00 PM BST',
      quickLinksTitle: 'Other Essential Pages',
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'e.g., Rafi Ahmed',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject (Optional)',
        subjectPlaceholder: 'e.g., Store setup or plan help',
        messageLabel: 'Message',
        messagePlaceholder: 'Tell us how we can help...',
        submit: 'Send Message',
        errInvalid: 'Please enter a valid name, email address, and message (10+ characters).',
        errTooFast: 'Please wait a moment before submitting.',
        successTitle: 'Message validated successfully.',
        successDesc:
          'This public preview site does not send data to a backend server. Reach our team directly via:',
        sendAnother: 'Send another message',
        spamNote: 'Protected with XSS sanitization & anti-spam guard — nothing saved in browser storage.',
      },
    },
    pages: {
      about: {
        kicker: 'About Us',
        title: 'About Plitas',
        subtitle:
          'A lightweight, secure, and affordable eCommerce platform built for independent businesses in Bangladesh.',
        updated: 'Operating from Dhaka, Bangladesh',
        sections: [
          {
            heading: 'Our Mission',
            body: 'Many promising sellers hold back from launching their own website due to high development costs and technical hurdles. Plitas removes that friction so anyone can build a clean, mobile-ready online shop right from their phone.',
          },
          {
            heading: 'Why Merchants Choose Plitas',
            body: 'Instead of bloated themes or fragile plugins, we focus on clarity, fast Android performance, and local commerce workflows.',
            points: [
              'Ready for bKash, Nagad, Rocket, SSLCOMMERZ, and shurjoPay payments',
              'Courier workflows for Pathao, Steadfast, REDX, and Paperfly',
              'Sell your own products or resell verified stock on Starter & Advance plans',
              'AI chatbot and AI-managed website tools included on Advance',
            ],
          },
          {
            heading: 'Our Dhaka Office',
            body: 'Our product and merchant support team operates from Banani, Dhaka. Visit our Contact page anytime for assistance or partnership inquiries.',
          },
        ],
      },
      contact: {
        kicker: 'Contact & Support',
        title: 'Get in Touch with Plitas',
        subtitle:
          'Have questions about creating your store, choosing a plan, reselling, or integrations? Send us a message.',
        sections: [
          {
            heading: 'Direct Assistance',
            body: 'Our support team typically responds within 24 business hours. Please include your store name and preferred contact method for faster assistance.',
          },
        ],
      },
      privacy: {
        kicker: 'Legal',
        title: 'Privacy Policy',
        subtitle: 'Clear, privacy-first standards for protecting visitors and sellers.',
        updated: 'Last updated: December 2026',
        sections: [
          {
            heading: 'Minimal Data Collection',
            body: 'This public marketing site does not run unnecessary tracking scripts, ad pixels, or database profiling. We do not store sensitive user information in browser local storage.',
          },
          {
            heading: 'Form Input Security',
            body: 'All contact form fields are sanitized against XSS attacks and protected with lightweight anti-bot checks before acceptance.',
          },
          {
            heading: 'External Links & HTTPS',
            body: 'All connections use HTTPS. External destinations such as social channels and the sign-up portal include safe rel="noopener noreferrer" attributes.',
          },
          {
            heading: 'Privacy Questions',
            body: 'Email mdakramhosen905@gmail.com anytime for questions regarding this privacy policy.',
          },
        ],
      },
      terms: {
        kicker: 'Legal',
        title: 'Terms & Conditions',
        subtitle: 'Simple terms governing your use of the Plitas website and services.',
        updated: 'Last updated: December 2026',
        sections: [
          {
            heading: 'Permitted Use',
            body: 'Merchants agree to use Plitas solely for lawful goods and services. Fraudulent, counterfeit, or prohibited listings are strictly disallowed.',
          },
          {
            heading: 'Plans & Pricing',
            body: 'All monthly plans are billed in Bangladeshi Taka (BDT): Start Free (0৳), Basic (199৳/m), Starter (499৳/m), and Advance (999৳/m).',
          },
          {
            heading: 'Reselling Terms',
            body: 'Verified supplier product reselling is supported starting on Starter and Advance plans. Stock availability, shipping timelines, and profit margins are displayed transparently during fulfillment.',
          },
          {
            heading: 'Updates to Terms',
            body: 'Plitas may update platform capabilities or these terms periodically to improve reliability, clarity, and security.',
          },
        ],
      },
      refund: {
        kicker: 'Legal',
        title: 'Refund Policy',
        subtitle: 'Transparent cancellation and refund terms with no hidden lock-ins.',
        updated: 'Last updated: December 2026',
        sections: [
          {
            heading: 'Cancel Anytime',
            body: 'Monthly plans have no long-term lock-in contracts. You may cancel your subscription anytime before the next billing cycle.',
          },
          {
            heading: 'Refund Eligibility',
            body: 'If you experience a billing error or unresolved technical issue within 7 days of charge, reach out to our support team for a fair review and refund.',
          },
          {
            heading: 'Processing Timeline',
            body: 'Approved refunds are typically returned within 5–7 business days to your original bKash, Nagad, or bank payment method.',
          },
          {
            heading: 'How to Request',
            body: 'Send an email to mdakramhosen905@gmail.com with your store name, transaction reference, and a brief note explaining the issue.',
          },
        ],
      },
    },
  },
};
