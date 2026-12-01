export type Lang = 'en' | 'cs' | 'he';

export type PageRoute = 'home' | 'programs' | 'get-involved';

export type CountryFilter = 'all' | 'cz' | 'il';

export type CurrencyCode = 'EUR' | 'CZK' | 'ILS';

export type TextSizeMode = 'normal' | 'large' | 'xlarge';

export interface AccessibilityPreferences {
  textSize: TextSizeMode;
  highContrast: boolean;
  readableFont: boolean;
  reduceMotion: boolean;
}

export interface ProgramMetrics2025 {
  children: number;
  families: number;
  volunteerHours: number;
  hotMeals: number;
  schoolKits: number;
  counsellorSessions: number;
}

export type ProgramId =
  | 'warm-winters'
  | 'learning-lanterns'
  | 'safe-corners'
  | 'family-pathways'
  | 'holiday-of-hope';

export interface ProgramDefinition {
  id: ProgramId;
  countries: ('cz' | 'il')[];
  pilotInCz?: boolean;
  tileColor: string;
  tileTextColor: string;
  accentHex: string;
  metricsByCountry: {
    cz: ProgramMetrics2025;
    il: ProgramMetrics2025;
  };
}

export interface FinancialSlice {
  id: 'programmes' | 'administration' | 'fundraising';
  percentage: number;
  amountEur: number;
  color: string;
}

export interface OfficeLocation {
  id: string;
  country: 'cz' | 'il';
  cityKey: string;
  districtKey: string;
  email: string;
  hoursKey: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}
