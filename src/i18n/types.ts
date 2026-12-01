import type { ProgramDefinition } from '../types/ngo';

export interface ProgramCopy {
  title: string;
  countriesLabel: string;
  summary: string;
  who: string;
  what: string;
  where: string;
  frequency: string;
  deliveredBy: string;
}

export interface StoryCopy {
  id: 'cz' | 'il';
  countryLabel: string;
  city: string;
  title: string;
  quote: string;
  narrative: string;
  attribution: string;
  anonymisedNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TimelineEntry {
  year: string;
  quarter: string;
  title: string;
  description: string;
}

export interface GiftTierCopy {
  tierIndex: number;
  title: string;
  provides: string;
  illustrationKey: 'kit' | 'counselling' | 'coat' | 'family-table';
}

export interface VolunteerRoleCopy {
  id: string;
  country: 'cz' | 'il';
  countryName: string;
  title: string;
  city: string;
  commitment: string;
  description: string;
}

export interface OfficeCopy {
  id: string;
  country: 'cz' | 'il';
  city: string;
  district: string;
  hours: string;
  email: string;
}

export interface TranslationBundle {
  brandName: string;
  langCodeLabel: string;
  skipToContent: string;
  seo: {
    homeTitle: string;
    homeDesc: string;
    programsTitle: string;
    programsDesc: string;
    involvedTitle: string;
    involvedDesc: string;
  };
  nav: {
    home: string;
    programs: string;
    getInvolved: string;
    donateCta: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
  };
  a11y: {
    buttonLabel: string;
    panelTitle: string;
    closePanel: string;
    textSizeLabel: string;
    sizeNormal: string;
    sizeLarge: string;
    sizeXLarge: string;
    highContrast: string;
    readableFont: string;
    pauseAnimations: string;
    reset: string;
    onLabel: string;
    offLabel: string;
  };
  home: {
    heroKicker: string;
    heroHeadline: string;
    heroSubhead: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    bridgePrague: string;
    bridgeTelAviv: string;
    bridgeCaption: string;
    heroClusterAlt: string;
    promiseEyebrow: string;
    promiseHeading: string;
    pillars: {
      title: string;
      body: string;
    }[];
    countriesEyebrow: string;
    countriesHeading: string;
    countriesIntro: string;
    countryCards: {
      id: 'cz' | 'il';
      name: string;
      cities: string;
      focus: string;
      metricsLine: string;
      cta: string;
    }[];
    programmesEyebrow: string;
    programmesHeading: string;
    programmesViewAll: string;
    posterEyebrow: string;
    posterHeadline: string;
    posterSubhead: string;
    posterCta: string;
    impactEyebrow: string;
    impactHeading: string;
    impactSubhead: string;
    storyEyebrow: string;
    storyHeading: string;
    storyReadMore: string;
    financeEyebrow: string;
    financeHeading: string;
    financeIntro: string;
    financeTotalLabel: string;
    trustEyebrow: string;
    trustHeading: string;
    trustItems: {
      title: string;
      code: string;
      body: string;
    }[];
    faqEyebrow: string;
    faqHeading: string;
    faqAllLink: string;
    finalCtaHeading: string;
    finalCtaBody: string;
    finalCtaPrimary: string;
    finalCtaSecondary: string;
  };
  metricsLabels: {
    children: string;
    families: string;
    volunteerHours: string;
    hotMeals: string;
    schoolKits: string;
    counsellorSessions: string;
  };
  financeLabels: {
    programmes: string;
    administration: string;
    fundraising: string;
    percentCol: string;
    categoryCol: string;
    amountCol: string;
  };
  programsPage: {
    eyebrow: string;
    heading: string;
    intro: string;
    openSummaryBtn: string;
    filterLabel: string;
    tabAll: string;
    tabCz: string;
    tabIl: string;
    pilotBadgeText: string;
    accordionShow: string;
    accordionHide: string;
    fieldLabels: {
      who: string;
      what: string;
      where: string;
      frequency: string;
      deliveredBy: string;
    };
    dashboardEyebrow: string;
    dashboardHeading: string;
    dashboardSubtitle: string;
    timelineEyebrow: string;
    timelineHeading: string;
    storiesEyebrow: string;
    storiesHeading: string;
    meEyebrow: string;
    meHeading: string;
    meBody: string;
    meSteps: {
      title: string;
      detail: string;
    }[];
    governanceEyebrow: string;
    governanceHeading: string;
    governanceCards: {
      title: string;
      summary: string;
      detail: string;
    }[];
    summaryModal: {
      title: string;
      subtitle: string;
      close: string;
      programmeCol: string;
      totalRow: string;
      czRow: string;
      ilRow: string;
      note: string;
    };
  };
  involvedPage: {
    eyebrow: string;
    heading: string;
    intro: string;
    donateSection: {
      eyebrow: string;
      heading: string;
      intro: string;
      frequencyLabel: string;
      oneTime: string;
      monthly: string;
      currencyLabel: string;
      chooseTierLabel: string;
      customAmountLabel: string;
      providesHeading: string;
      nameLabel: string;
      emailLabel: string;
      noteLabel: string;
      notePlaceholder: string;
      ackLabel: string;
      submitBtn: string;
      demoNotice: string;
      successTitle: string;
      successBody: string;
      resetBtn: string;
      errors: {
        amount: string;
        fullName: string;
        email: string;
        ack: string;
      };
    };
    partnerSection: {
      eyebrow: string;
      heading: string;
      intro: string;
      ways: {
        title: string;
        body: string;
      }[];
      formTitle: string;
      companyLabel: string;
      contactLabel: string;
      emailLabel: string;
      typeLabel: string;
      typeOptions: { value: string; label: string }[];
      messageLabel: string;
      submitBtn: string;
      successTitle: string;
      successBody: string;
      errors: {
        company: string;
        contact: string;
        email: string;
        type: string;
      };
    };
    volunteerSection: {
      eyebrow: string;
      heading: string;
      intro: string;
      safeguardingTitle: string;
      safeguardingBody: string;
      rolesHeading: string;
      formTitle: string;
      nameLabel: string;
      emailLabel: string;
      countryLabel: string;
      countryOptions: { value: '' | 'cz' | 'il'; label: string }[];
      roleLabel: string;
      consentLabel: string;
      submitBtn: string;
      successTitle: string;
      successBody: string;
      errors: {
        name: string;
        email: string;
        country: string;
        role: string;
        consent: string;
      };
    };
    officesSection: {
      eyebrow: string;
      heading: string;
      intro: string;
      czLabel: string;
      ilLabel: string;
    };
    faqSection: {
      eyebrow: string;
      heading: string;
    };
  };
  newsletter: {
    heading: string;
    body: string;
    emailLabel: string;
    emailPlaceholder: string;
    submitBtn: string;
    invalidEmail: string;
    successMessage: string;
  };
  footer: {
    mission: string;
    navHeading: string;
    officesHeading: string;
    governanceHeading: string;
    safeguardingLink: string;
    privacyLink: string;
    auditLink: string;
    honestyNote: string;
    copyright: string;
  };
  programs: Record<ProgramDefinition['id'], ProgramCopy>;
  stories: StoryCopy[];
  timeline: TimelineEntry[];
  giftTiers: GiftTierCopy[];
  volunteerRoles: VolunteerRoleCopy[];
  offices: OfficeCopy[];
  homeFaqs: FaqItem[];
  fullFaqs: FaqItem[];
}
