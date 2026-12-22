export interface Review {
  name: string;
  rating: number;
  text: string;
}

export interface ServiceTranslation {
  name: string;
  description: string;
  price: number;
  duration: string;
}

export interface SafetyPoint {
  title: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Translations {
  nav: {
    about: string;
    gallery: string;
    safety: string;
    preparation: string;
    training: string;
    pricing: string;
    faq: string;
    reviews: string;
    booking: string;
  };
  common: {
    bookNow: string;
    learnMore: string;
    address: string;
    instagram: string;
    rating: string;
    fullBody: string;
    minutes: string;
  };
  hero: {
    title: string;
    subtitle: string;
    imageAlt: string;
    features: {
      duration: string;
      professional: string;
      natural: string;
    };
  };
  gallery: {
    title: string;
    subtitle: string;
    beforeAfter: string;
    empty: string;
    imageAlt: string;
  };
  pricing: {
    title: string;
    subtitle: string;
    services: {
      fullBody: ServiceTranslation;
      halfBody: ServiceTranslation;
      contouring: ServiceTranslation;
      bioPeeling: ServiceTranslation;
    };
    popular: string;
    homeService: string;
  };
  reviews: {
    title: string;
    subtitle: string;
    /** Real Treatwell reviews: Lithuanian word for word, other languages translated. */
    reviewsList: Review[];
    /** Shown where the reviews are translations; empty in Lithuanian. */
    translationNote: string;
    viewAll: string;
  };
  booking: {
    title: string;
    subtitle: string;
    note: string;
    openInNewTab: string;
    dmNote: string;
  };
  faq: {
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  footer: {
    brand: string;
    tagline: string;
    contact: string;
    followUs: string;
    rights: string;
    workingHours: string;
    byAppointment: string;
    privacy: string;
  };
  about: {
    title: string;
    subtitle: string;
    description: string;
    procedureDescription: string;
    experience: string;
    experienceYears: string;
    clients: string;
    clientsCount: string;
    certifications: string;
    certificationsCount: string;
    qualities: {
      professional: string;
      individual: string;
      quality: string;
    };
  };
  safety: {
    title: string;
    intro: string;
    points: SafetyPoint[];
  };
  preparation: {
    title: string;
    timeline: { when: string; what: string }[];
    beforeTitle: string;
    beforeItems: string[];
    afterTitle: string;
    afterItems: string[];
  };
  training: {
    title: string;
    intro: string;
    courseDescription: string;
    courseItems: string[];
    outro: string;
    closingNote: string;
    cta: string;
  };
  /** Labels read by screen readers; not visible on the page. */
  a11y: {
    skipToContent: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
    starRating: string;
    cookieConsent: string;
  };
  cookieConsent: {
    message: string;
    accept: string;
    decline: string;
    privacyLink: string;
  };
  privacyPolicy: {
    title: string;
    lastUpdated: string;
    sections: {
      title: string;
      content: string;
    }[];
  };
}
