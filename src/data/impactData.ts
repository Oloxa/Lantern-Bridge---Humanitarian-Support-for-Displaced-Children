import type {
  CountryFilter,
  CurrencyCode,
  FinancialSlice,
  Lang,
  OfficeLocation,
  ProgramDefinition,
  ProgramMetrics2025,
  ValidationResult,
} from '../types/ngo';

export const PROGRAMS_2025: ProgramDefinition[] = [
  {
    id: 'warm-winters',
    countries: ['cz', 'il'],
    tileColor: '#123842',
    tileTextColor: '#FFFFFF',
    accentHex: '#FFC857',
    metricsByCountry: {
      cz: {
        children: 1180,
        families: 590,
        volunteerHours: 4200,
        hotMeals: 28400,
        schoolKits: 1180,
        counsellorSessions: 0,
      },
      il: {
        children: 940,
        families: 460,
        volunteerHours: 3100,
        hotMeals: 21600,
        schoolKits: 940,
        counsellorSessions: 0,
      },
    },
  },
  {
    id: 'learning-lanterns',
    countries: ['cz', 'il'],
    tileColor: '#F26B2B',
    tileTextColor: '#1A1A1A',
    accentHex: '#2B0F06',
    metricsByCountry: {
      cz: {
        children: 740,
        families: 410,
        volunteerHours: 6800,
        hotMeals: 9200,
        schoolKits: 620,
        counsellorSessions: 0,
      },
      il: {
        children: 580,
        families: 320,
        volunteerHours: 5100,
        hotMeals: 7400,
        schoolKits: 480,
        counsellorSessions: 0,
      },
    },
  },
  {
    id: 'safe-corners',
    countries: ['il', 'cz'],
    pilotInCz: true,
    tileColor: '#FFC857',
    tileTextColor: '#1A1A1A',
    accentHex: '#123842',
    metricsByCountry: {
      cz: {
        children: 190,
        families: 120,
        volunteerHours: 1150,
        hotMeals: 0,
        schoolKits: 0,
        counsellorSessions: 960,
      },
      il: {
        children: 860,
        families: 490,
        volunteerHours: 3450,
        hotMeals: 0,
        schoolKits: 0,
        counsellorSessions: 4340,
      },
    },
  },
  {
    id: 'family-pathways',
    countries: ['cz', 'il'],
    tileColor: '#2B0F06',
    tileTextColor: '#FFFFFF',
    accentHex: '#F26B2B',
    metricsByCountry: {
      cz: {
        children: 480,
        families: 310,
        volunteerHours: 3900,
        hotMeals: 0,
        schoolKits: 180,
        counsellorSessions: 420,
      },
      il: {
        children: 410,
        families: 270,
        volunteerHours: 3200,
        hotMeals: 0,
        schoolKits: 140,
        counsellorSessions: 380,
      },
    },
  },
  {
    id: 'holiday-of-hope',
    countries: ['cz', 'il'],
    tileColor: '#255763',
    tileTextColor: '#FFFFFF',
    accentHex: '#FFC857',
    metricsByCountry: {
      cz: {
        children: 650,
        families: 330,
        volunteerHours: 2050,
        hotMeals: 14800,
        schoolKits: 240,
        counsellorSessions: 0,
      },
      il: {
        children: 590,
        families: 300,
        volunteerHours: 1950,
        hotMeals: 13600,
        schoolKits: 220,
        counsellorSessions: 0,
      },
    },
  },
];

export const FINANCIAL_BREAKDOWN_2025: FinancialSlice[] = [
  {
    id: 'programmes',
    percentage: 84,
    amountEur: 1386000,
    color: '#123842',
  },
  {
    id: 'administration',
    percentage: 9,
    amountEur: 148500,
    color: '#FFC857',
  },
  {
    id: 'fundraising',
    percentage: 7,
    amountEur: 115500,
    color: '#F26B2B',
  },
];

export const TOTAL_OPERATING_BUDGET_EUR = 1650000;

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: 'prague',
    country: 'cz',
    cityKey: 'Prague',
    districtKey: 'Prague 7 — Holešovice Community Hub',
    email: 'prague@lanternbridge.example.org',
    hoursKey: 'Mon–Fri, 09:00–17:30 CET',
  },
  {
    id: 'brno',
    country: 'cz',
    cityKey: 'Brno',
    districtKey: 'Brno-střed — Family & Study Room',
    email: 'brno@lanternbridge.example.org',
    hoursKey: 'Mon–Fri, 10:00–18:00 CET',
  },
  {
    id: 'ostrava',
    country: 'cz',
    cityKey: 'Ostrava',
    districtKey: 'Moravská Ostrava — Winter Depot & Club',
    email: 'ostrava@lanternbridge.example.org',
    hoursKey: 'Tue–Sat, 09:30–17:00 CET',
  },
  {
    id: 'tel-aviv',
    country: 'il',
    cityKey: 'Tel Aviv',
    districtKey: 'Florentin / South Tel Aviv — Coordinating Hub',
    email: 'telaviv@lanternbridge.example.org',
    hoursKey: 'Sun–Thu, 09:00–17:30 IST',
  },
  {
    id: 'beersheba',
    country: 'il',
    cityKey: 'Beersheba',
    districtKey: 'Old City District — Safe Corners Space',
    email: 'beersheba@lanternbridge.example.org',
    hoursKey: 'Sun–Thu, 10:00–18:00 IST',
  },
  {
    id: 'haifa',
    country: 'il',
    cityKey: 'Haifa',
    districtKey: 'Hadar HaCarmel — Family Pathways Centre',
    email: 'haifa@lanternbridge.example.org',
    hoursKey: 'Sun–Thu, 09:30–17:30 IST',
  },
];

export function sumMetrics(a: ProgramMetrics2025, b: ProgramMetrics2025): ProgramMetrics2025 {
  return {
    children: a.children + b.children,
    families: a.families + b.families,
    volunteerHours: a.volunteerHours + b.volunteerHours,
    hotMeals: a.hotMeals + b.hotMeals,
    schoolKits: a.schoolKits + b.schoolKits,
    counsellorSessions: a.counsellorSessions + b.counsellorSessions,
  };
}

const ZERO_METRICS: ProgramMetrics2025 = {
  children: 0,
  families: 0,
  volunteerHours: 0,
  hotMeals: 0,
  schoolKits: 0,
  counsellorSessions: 0,
};

export function getProgramTotals(program: ProgramDefinition, filter: CountryFilter = 'all'): ProgramMetrics2025 {
  if (filter === 'cz') {
    return program.metricsByCountry.cz;
  }
  if (filter === 'il') {
    return program.metricsByCountry.il;
  }
  return sumMetrics(program.metricsByCountry.cz, program.metricsByCountry.il);
}

export function computeImpactTotals(
  filter: CountryFilter = 'all',
  programs: ProgramDefinition[] = PROGRAMS_2025
): ProgramMetrics2025 {
  return programs.reduce((acc, program) => sumMetrics(acc, getProgramTotals(program, filter)), ZERO_METRICS);
}

export function filterProgramsByCountry(
  filter: CountryFilter,
  programs: ProgramDefinition[] = PROGRAMS_2025
): ProgramDefinition[] {
  if (filter === 'all') {
    return programs;
  }
  return programs.filter((p) => p.countries.includes(filter));
}

export function validateFinancialSplit(
  slices: FinancialSlice[] = FINANCIAL_BREAKDOWN_2025,
  expectedTotalEur: number = TOTAL_OPERATING_BUDGET_EUR
): { percentSum: number; amountSum: number; isValid: boolean } {
  const percentSum = slices.reduce((sum, s) => sum + s.percentage, 0);
  const amountSum = slices.reduce((sum, s) => sum + s.amountEur, 0);
  return {
    percentSum,
    amountSum,
    isValid: percentSum === 100 && amountSum === expectedTotalEur,
  };
}

export const CURRENCY_RATES_FROM_EUR: Record<CurrencyCode, number> = {
  EUR: 1,
  CZK: 25,
  ILS: 4,
};

export const DEFAULT_CURRENCY_BY_LANG: Record<Lang, CurrencyCode> = {
  en: 'EUR',
  cs: 'CZK',
  he: 'ILS',
};

export const GIFT_TIER_BASE_EUR = [25, 45, 75, 140] as const;

export function convertEurToCurrency(amountEur: number, currency: CurrencyCode): number {
  const rate = CURRENCY_RATES_FROM_EUR[currency];
  return Math.round(amountEur * rate);
}

export function getLocaleForLang(lang: Lang): string {
  if (lang === 'cs') return 'cs-CZ';
  if (lang === 'he') return 'he-IL';
  return 'en-GB';
}

export function formatNumberLocale(value: number, lang: Lang): string {
  return new Intl.NumberFormat(getLocaleForLang(lang)).format(value);
}

export function formatCurrencyLocale(amount: number, currency: CurrencyCode, lang: Lang): string {
  return new Intl.NumberFormat(getLocaleForLang(lang), {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function validateDonationForm(input: {
  amount: number;
  fullName: string;
  email: string;
  agreedHonestyNote: boolean;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (!Number.isFinite(input.amount) || input.amount < 5) {
    errors.amount = 'invalid_amount';
  }
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'required_name';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'invalid_email';
  }
  if (!input.agreedHonestyNote) {
    errors.agreedHonestyNote = 'required_ack';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validatePartnerForm(input: {
  companyName: string;
  contactName: string;
  email: string;
  partnershipType: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.companyName.trim().length < 2) {
    errors.companyName = 'required_company';
  }
  if (input.contactName.trim().length < 2) {
    errors.contactName = 'required_name';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'invalid_email';
  }
  if (!input.partnershipType) {
    errors.partnershipType = 'required_type';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateVolunteerForm(input: {
  fullName: string;
  email: string;
  country: string;
  role: string;
  safeguardingConsent: boolean;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'required_name';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'invalid_email';
  }
  if (input.country !== 'cz' && input.country !== 'il') {
    errors.country = 'required_country';
  }
  if (!input.role) {
    errors.role = 'required_role';
  }
  if (!input.safeguardingConsent) {
    errors.safeguardingConsent = 'required_safeguarding';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
