/**
 * Country-Specific Prayer Time Calculation Methods
 * * This file maps each country to its preferred calculation method
 * for maximum accuracy and compliance with local Islamic authorities.
 * * Based on global Islamic scholarly consensus and regional preferences.
 */

// Calculation method IDs (Adhan JS library)
export const CALCULATION_METHODS = {
  ISNA: 2,                    // North America: 15°/15°
  MWL: 3,                     // Muslim World League: 18°/17°
  MAKKAH: 4,                  // Umm Al-Qura (Makkah): 18.5°/90min
  EGYPTIAN: 5,                // Egyptian General Authority: 19.5°/17.5°
  KARACHI: 7,                 // University of Islamic Sciences: 18°/18°
  TEHRAN: 14,                 // Institute of Geophysics, Tehran: 17.7°/14°
  SINGAPORE: 13,              // Singapore/Malaysia: 20°/18°
} as const;

// NEW: Countries that predominantly follow Hanafi Madhab (Later Asr)
const HANAFI_COUNTRIES = new Set([
  'PK', 'IN', 'BD', 'AF', // South Asia
  'TR', 'UZ', 'KZ', 'TJ', 'KG', 'TM', 'AZ', // Turkey & Central Asia
  'CN', 'RU', 'XK', 'AL', 'MK', 'BA' // Russia, China, Balkans
]);

/**
 * Country code to calculation method mapping
 * Maps ISO country codes to calculation method IDs
 */
export const COUNTRY_METHODS: Record<string, number> = {
  // ============================================
  // MIDDLE EAST & GULF REGION
  // ============================================
  // FIX: Gulf states use fixed Isha intervals (like Makkah), not angles (MWL)
  'SA': CALCULATION_METHODS.MAKKAH,      // Saudi Arabia
  'AE': CALCULATION_METHODS.MAKKAH,      // UAE (Fixed)
  'QA': CALCULATION_METHODS.MAKKAH,      // Qatar (Fixed)
  'BH': CALCULATION_METHODS.MAKKAH,      // Bahrain (Fixed)
  'KW': CALCULATION_METHODS.MAKKAH,      // Kuwait (Fixed)
  'OM': CALCULATION_METHODS.MAKKAH,      // Oman (Fixed)
  'YE': CALCULATION_METHODS.MAKKAH,      // Yemen (Fixed)

  'IQ': CALCULATION_METHODS.MWL,         // Iraq
  'SY': CALCULATION_METHODS.EGYPTIAN,    // Syria
  'LB': CALCULATION_METHODS.EGYPTIAN,    // Lebanon
  'IL': CALCULATION_METHODS.MWL,         // Israel
  'PS': CALCULATION_METHODS.MWL,         // Palestine
  'JO': CALCULATION_METHODS.MWL,         // Jordan

  // ============================================
  // NORTH AFRICA
  // ============================================
  'EG': CALCULATION_METHODS.EGYPTIAN,    // Egypt
  'MA': CALCULATION_METHODS.EGYPTIAN,    // Morocco
  'DZ': CALCULATION_METHODS.EGYPTIAN,    // Algeria
  'TN': CALCULATION_METHODS.EGYPTIAN,    // Tunisia
  'LY': CALCULATION_METHODS.EGYPTIAN,    // Libya
  'SD': CALCULATION_METHODS.EGYPTIAN,    // Sudan
  'SS': CALCULATION_METHODS.EGYPTIAN,    // South Sudan
  'DJ': CALCULATION_METHODS.EGYPTIAN,    // Djibouti
  'SO': CALCULATION_METHODS.EGYPTIAN,    // Somalia

  // ============================================
  // SOUTH ASIA & INDIAN SUBCONTINENT
  // ============================================
  'PK': CALCULATION_METHODS.KARACHI,     // Pakistan
  'IN': CALCULATION_METHODS.KARACHI,     // India
  'BD': CALCULATION_METHODS.KARACHI,     // Bangladesh
  'AF': CALCULATION_METHODS.KARACHI,     // Afghanistan
  'NP': CALCULATION_METHODS.KARACHI,     // Nepal
  'LK': CALCULATION_METHODS.KARACHI,     // Sri Lanka

  // ============================================
  // IRAN & SHIA REGIONS
  // ============================================
  'IR': CALCULATION_METHODS.TEHRAN,      // Iran

  // ============================================
  // SOUTHEAST ASIA
  // ============================================
  // FIX: Indonesia/Brunei use 20° Fajr, matching Singapore method
  'SG': CALCULATION_METHODS.SINGAPORE,   // Singapore
  'MY': CALCULATION_METHODS.SINGAPORE,   // Malaysia
  'ID': CALCULATION_METHODS.SINGAPORE,   // Indonesia (Fixed)
  'BN': CALCULATION_METHODS.SINGAPORE,   // Brunei (Fixed)

  'TH': CALCULATION_METHODS.MWL,         // Thailand
  'PH': CALCULATION_METHODS.MWL,         // Philippines
  'KH': CALCULATION_METHODS.MWL,         // Cambodia
  'LA': CALCULATION_METHODS.MWL,         // Laos
  'VN': CALCULATION_METHODS.MWL,         // Vietnam
  'MM': CALCULATION_METHODS.MWL,         // Myanmar

  // ============================================
  // NORTH AMERICA
  // ============================================
  'US': CALCULATION_METHODS.ISNA,        // United States
  'CA': CALCULATION_METHODS.ISNA,        // Canada
  'MX': CALCULATION_METHODS.ISNA,        // Mexico

  // ============================================
  // EUROPE
  // ============================================
  'FR': CALCULATION_METHODS.MWL,         // France
  'GB': CALCULATION_METHODS.MWL,         // United Kingdom
  'DE': CALCULATION_METHODS.MWL,         // Germany
  'ES': CALCULATION_METHODS.MWL,         // Spain
  'IT': CALCULATION_METHODS.MWL,         // Italy
  'BE': CALCULATION_METHODS.MWL,         // Belgium
  'NL': CALCULATION_METHODS.MWL,         // Netherlands
  'CH': CALCULATION_METHODS.MWL,         // Switzerland
  'AT': CALCULATION_METHODS.MWL,         // Austria
  'CZ': CALCULATION_METHODS.MWL,         // Czech Republic
  'PL': CALCULATION_METHODS.MWL,         // Poland
  'GR': CALCULATION_METHODS.MWL,         // Greece
  'PT': CALCULATION_METHODS.MWL,         // Portugal
  'IE': CALCULATION_METHODS.MWL,         // Ireland
  'SE': CALCULATION_METHODS.MWL,         // Sweden
  'NO': CALCULATION_METHODS.MWL,         // Norway
  'DK': CALCULATION_METHODS.MWL,         // Denmark
  'FI': CALCULATION_METHODS.MWL,         // Finland
  'IS': CALCULATION_METHODS.MWL,         // Iceland
  'RO': CALCULATION_METHODS.MWL,         // Romania
  'BG': CALCULATION_METHODS.MWL,         // Bulgaria
  'RS': CALCULATION_METHODS.MWL,         // Serbia
  'HR': CALCULATION_METHODS.MWL,         // Croatia
  'BA': CALCULATION_METHODS.MWL,         // Bosnia and Herzegovina
  'AL': CALCULATION_METHODS.MWL,         // Albania
  'XK': CALCULATION_METHODS.MWL,         // Kosovo
  'HU': CALCULATION_METHODS.MWL,         // Hungary
  'SK': CALCULATION_METHODS.MWL,         // Slovakia
  'SI': CALCULATION_METHODS.MWL,         // Slovenia
  'LT': CALCULATION_METHODS.MWL,         // Lithuania
  'LV': CALCULATION_METHODS.MWL,         // Latvia
  'EE': CALCULATION_METHODS.MWL,         // Estonia
  'UA': CALCULATION_METHODS.MWL,         // Ukraine
  'MD': CALCULATION_METHODS.MWL,         // Moldova
  'BY': CALCULATION_METHODS.MWL,         // Belarus

  // ============================================
  // RUSSIA & CAUCASUS
  // ============================================
  'RU': CALCULATION_METHODS.MWL,         // Russia
  'AZ': CALCULATION_METHODS.MWL,         // Azerbaijan
  'GE': CALCULATION_METHODS.MWL,         // Georgia
  'AM': CALCULATION_METHODS.MWL,         // Armenia

  // ============================================
  // TURKEY & CENTRAL ASIA
  // ============================================
  'TR': CALCULATION_METHODS.MWL,         // Turkey (Will be handled as Hanafi via code)
  'KZ': CALCULATION_METHODS.MWL,         // Kazakhstan
  'UZ': CALCULATION_METHODS.MWL,         // Uzbekistan
  'TJ': CALCULATION_METHODS.MWL,         // Tajikistan
  'KG': CALCULATION_METHODS.MWL,         // Kyrgyzstan
  'TM': CALCULATION_METHODS.MWL,         // Turkmenistan

  // ============================================
  // CENTRAL AMERICA & CARIBBEAN
  // ============================================
  'PA': CALCULATION_METHODS.ISNA,        // Panama
  'TT': CALCULATION_METHODS.ISNA,        // Trinidad and Tobago
  'JM': CALCULATION_METHODS.ISNA,        // Jamaica
  'BZ': CALCULATION_METHODS.ISNA,        // Belize
  'CR': CALCULATION_METHODS.ISNA,        // Costa Rica
  'SV': CALCULATION_METHODS.ISNA,        // El Salvador
  'GT': CALCULATION_METHODS.ISNA,        // Guatemala
  'HN': CALCULATION_METHODS.ISNA,        // Honduras
  'NI': CALCULATION_METHODS.ISNA,        // Nicaragua
  'DO': CALCULATION_METHODS.ISNA,        // Dominican Republic
  'HT': CALCULATION_METHODS.ISNA,        // Haiti
  'BS': CALCULATION_METHODS.ISNA,        // Bahamas
  'BB': CALCULATION_METHODS.ISNA,        // Barbados
  'CU': CALCULATION_METHODS.ISNA,        // Cuba

  // ============================================
  // SOUTH AMERICA
  // ============================================
  'BR': CALCULATION_METHODS.ISNA,        // Brazil
  'CO': CALCULATION_METHODS.ISNA,        // Colombia
  'VE': CALCULATION_METHODS.ISNA,        // Venezuela
  'GY': CALCULATION_METHODS.ISNA,        // Guyana
  'SR': CALCULATION_METHODS.ISNA,        // Suriname
  'EC': CALCULATION_METHODS.ISNA,        // Ecuador
  'PE': CALCULATION_METHODS.ISNA,        // Peru
  'CL': CALCULATION_METHODS.ISNA,        // Chile
  'AR': CALCULATION_METHODS.ISNA,        // Argentina
  'UY': CALCULATION_METHODS.ISNA,        // Uruguay
  'PY': CALCULATION_METHODS.ISNA,        // Paraguay
  'BO': CALCULATION_METHODS.ISNA,        // Bolivia

  // ============================================
  // ASIA-PACIFIC & OCEANIA
  // ============================================
  'AU': CALCULATION_METHODS.MWL,         // Australia
  'NZ': CALCULATION_METHODS.MWL,         // New Zealand
  'PG': CALCULATION_METHODS.MWL,         // Papua New Guinea
  'FJ': CALCULATION_METHODS.MWL,         // Fiji
  'WS': CALCULATION_METHODS.MWL,         // Samoa
  'VU': CALCULATION_METHODS.MWL,         // Vanuatu

  // ============================================
  // SUB-SAHARAN AFRICA
  // ============================================
  'ZA': CALCULATION_METHODS.MWL,         // South Africa
  'NG': CALCULATION_METHODS.EGYPTIAN,    // Nigeria
  'KE': CALCULATION_METHODS.EGYPTIAN,    // Kenya
  'TZ': CALCULATION_METHODS.EGYPTIAN,    // Tanzania
  'UG': CALCULATION_METHODS.EGYPTIAN,    // Uganda
  'ET': CALCULATION_METHODS.EGYPTIAN,    // Ethiopia
  'ER': CALCULATION_METHODS.EGYPTIAN,    // Eritrea
  'GH': CALCULATION_METHODS.EGYPTIAN,    // Ghana
  'SN': CALCULATION_METHODS.EGYPTIAN,    // Senegal
  'ML': CALCULATION_METHODS.EGYPTIAN,    // Mali
  'MR': CALCULATION_METHODS.EGYPTIAN,    // Mauritania
  'CI': CALCULATION_METHODS.EGYPTIAN,    // Ivory Coast
  'CM': CALCULATION_METHODS.EGYPTIAN,    // Cameroon
  'CD': CALCULATION_METHODS.EGYPTIAN,    // DR Congo
  'CG': CALCULATION_METHODS.EGYPTIAN,    // Republic of Congo
  'AO': CALCULATION_METHODS.EGYPTIAN,    // Angola
  'MZ': CALCULATION_METHODS.EGYPTIAN,    // Mozambique
  'ZW': CALCULATION_METHODS.EGYPTIAN,    // Zimbabwe
  'ZM': CALCULATION_METHODS.EGYPTIAN,    // Zambia
  'BW': CALCULATION_METHODS.EGYPTIAN,    // Botswana
  'MW': CALCULATION_METHODS.EGYPTIAN,    // Malawi
  'GN': CALCULATION_METHODS.EGYPTIAN,    // Guinea
  'GW': CALCULATION_METHODS.EGYPTIAN,    // Guinea-Bissau
  'SL': CALCULATION_METHODS.EGYPTIAN,    // Sierra Leone
  'LR': CALCULATION_METHODS.EGYPTIAN,    // Liberia
  'BF': CALCULATION_METHODS.EGYPTIAN,    // Burkina Faso
  'NE': CALCULATION_METHODS.EGYPTIAN,    // Niger
  'TD': CALCULATION_METHODS.EGYPTIAN,    // Chad
  'CF': CALCULATION_METHODS.EGYPTIAN,    // Central African Republic
  'BJ': CALCULATION_METHODS.EGYPTIAN,    // Benin
  'TG': CALCULATION_METHODS.EGYPTIAN,    // Togo
  'GA': CALCULATION_METHODS.EGYPTIAN,    // Gabon
  'GQ': CALCULATION_METHODS.EGYPTIAN,    // Equatorial Guinea
  'MU': CALCULATION_METHODS.MWL,         // Mauritius
  'SC': CALCULATION_METHODS.MWL,         // Seychelles
  'MG': CALCULATION_METHODS.MWL,         // Madagascar
  'RW': CALCULATION_METHODS.EGYPTIAN,    // Rwanda
  'BI': CALCULATION_METHODS.EGYPTIAN,    // Burundi
  'LS': CALCULATION_METHODS.EGYPTIAN,    // Lesotho
  'SZ': CALCULATION_METHODS.EGYPTIAN,    // Eswatini
  'NA': CALCULATION_METHODS.EGYPTIAN,    // Namibia

  // ============================================
  // EAST ASIA
  // ============================================
  'CN': CALCULATION_METHODS.MWL,         // China
  'JP': CALCULATION_METHODS.MWL,         // Japan
  'KR': CALCULATION_METHODS.MWL,         // South Korea
  'KP': CALCULATION_METHODS.MWL,         // North Korea
  'MN': CALCULATION_METHODS.MWL,         // Mongolia
  'TW': CALCULATION_METHODS.MWL,         // Taiwan

  // ============================================
  // SMALL ISLAND NATIONS & OTHERS
  // ============================================
  'MV': CALCULATION_METHODS.MWL,         // Maldives
  'TL': CALCULATION_METHODS.MWL,         // Timor-Leste
  'KM': CALCULATION_METHODS.EGYPTIAN,    // Comoros
  'CY': CALCULATION_METHODS.MWL,         // Cyprus
  'MT': CALCULATION_METHODS.MWL,         // Malta
  'HK': CALCULATION_METHODS.MWL,         // Hong Kong
  'MO': CALCULATION_METHODS.MWL,         // Macau
};

/**
 * Get the appropriate calculation method for a country
 * * @param countryCode - ISO 3166-1 alpha-2 country code
 * @returns Calculation method ID (defaults to MWL if country not found)
 */
export function getCalculationMethodForCountry(countryCode: string): number {
  const method = COUNTRY_METHODS[countryCode.toUpperCase()];
  return method || CALCULATION_METHODS.MWL;
}

/**
 * NEW: Check if a country uses the Hanafi Madhab for Asr calculation
 * Used to fix Asr times in Pakistan, Turkey, India, etc.
 */
export function getMadhabForCountry(countryCode: string): 'hanafi' | 'shafi' {
  return HANAFI_COUNTRIES.has(countryCode.toUpperCase()) ? 'hanafi' : 'shafi';
}

/**
 * Get the method name for display purposes
 */
export function getMethodName(methodId: number): string {
  const names: Record<number, string> = {
    2: 'ISNA',
    3: 'Muslim World League',
    4: 'Umm Al-Qura (Makkah)',
    5: 'Egyptian General Authority',
    7: 'University of Islamic Sciences, Karachi',
    13: 'Singapore',
    14: 'Institute of Geophysics, Tehran',
  };

  return names[methodId] || 'Muslim World League';
}