/**
 * Hijri Date Service
 * 
 * Handles all Hijri (Islamic calendar) date conversions and formatting.
 * Uses the Umm al-Qura calendar (official Saudi Arabian calendar).
 * 
 * Features:
 * - Gregorian ↔ Hijri date conversion
 * - Accurate month names in English and Arabic
 * - Formatted date strings for display
 * - Current Hijri date calculation
 */

import { toHijri, toGregorian } from 'hijri-converter';

// ============================================
// TypeScript Interfaces
// ============================================

export interface HijriDate {
  year: number;      // 1446
  month: number;     // 1-12
  day: number;       // 1-30
  monthName: string; // "Muharram" or "محرم"
  formatted: string; // "1 Muharram 1446" or "١ محرم ١٤٤٦"
}

// ============================================
// Country-Level Hijri Date Adjustments
// ============================================
// Countries that follow local moon sighting may differ by ±1 day
// from the Umm al-Qura (Saudi) tabular calendar.
// Positive = ahead of Saudi, Negative = behind Saudi.
// UPDATE THIS MAP each time a new Islamic month begins if needed.
const HIJRI_COUNTRY_ADJUSTMENTS: Record<string, number> = {
  // North Africa (local moon sighting, often 1 day behind Saudi)
  'ma': -1, // Morocco
  'dz': -1, // Algeria
  'tn': -1, // Tunisia
  'ly': -1, // Libya
  // Add more countries here as needed
  // 'tr': -1, // Turkey (uncomment if Turkey differs)
  // 'id': -1, // Indonesia (uncomment if Indonesia differs)
};

// ============================================
// Constants
// ============================================

export const HIJRI_MONTHS_EN = [
  'Muharram',
  'Safar',
  'Rabi al-Awwal',
  'Rabi al-Thani',
  'Jumada al-Awwal',
  'Jumada al-Thani',
  'Rajab',
  'Shaban',
  'Ramadan',
  'Shawwal',
  'Dhul Qadah',
  'Dhul Hijjah',
];

export const HIJRI_MONTHS_AR = [
  'محرم',
  'صفر',
  'ربيع الأول',
  'ربيع الآخر',
  'جمادى الأولى',
  'جمادى الآخرة',
  'رجب',
  'شعبان',
  'رمضان',
  'شوال',
  'ذو القعدة',
  'ذو الحجة',
];

// Arabic-Indic numerals for Arabic formatting
const ARABIC_NUMERALS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

// ============================================
// Helper Functions
// ============================================

/**
 * Convert Western (Arabic) numerals to Arabic-Indic numerals
 */
function toArabicNumerals(num: number): string {
  return num
    .toString()
    .split('')
    .map((digit) => ARABIC_NUMERALS[parseInt(digit)])
    .join('');
}

// ============================================
// Core Functions
// ============================================

/**
 * Get the current Hijri date
 * 
 * @returns HijriDate object for today
 * 
 * @example
 * ```typescript
 * const today = getCurrentHijriDate();
 * console.log(today.formatted); // "15 Ramadan 1446"
 * ```
 */
export function getCurrentHijriDate(): HijriDate {
  return gregorianToHijriDate(new Date());
}

/**
 * Convert a Gregorian date to Hijri
 * 
 * @param date - Gregorian date to convert
 * @returns HijriDate object
 * 
 * @example
 * ```typescript
 * const hijri = gregorianToHijriDate(new Date('2024-10-28'));
 * console.log(hijri.formatted); // "15 Rabi al-Thani 1446"
 * ```
 */
export function gregorianToHijriDate(date: Date): HijriDate {
  try {
    // Convert using hijri-converter library
    const hijri = toHijri(
      date.getFullYear(),
      date.getMonth() + 1, // hijri-converter expects 1-based month
      date.getDate()
    );

    // Get month name (hijri.hm is 1-based)
    const monthName = HIJRI_MONTHS_EN[hijri.hm - 1];

    // Format the date
    const formatted = `${hijri.hd} ${monthName} ${hijri.hy}`;

    return {
      year: hijri.hy,
      month: hijri.hm,
      day: hijri.hd,
      monthName,
      formatted,
    };
  } catch (error) {
    console.error('Error converting Gregorian to Hijri:', error);
    // Return fallback
    return {
      year: 1446,
      month: 1,
      day: 1,
      monthName: 'Muharram',
      formatted: '1 Muharram 1446',
    };
  }
}

/**
 * Convert a Gregorian date to Hijri with country-specific adjustment
 * 
 * Countries that follow local moon sighting (e.g., Morocco) may be
 * ±1 day different from the Umm al-Qura calendar. This function
 * applies that adjustment automatically.
 * 
 * @param date - Gregorian date to convert
 * @param countryCode - ISO country code (e.g., 'ma', 'sa')
 * @returns HijriDate object adjusted for the country
 */
export function gregorianToHijriDateForCountry(date: Date, countryCode: string): HijriDate {
  const baseHijri = gregorianToHijriDate(date);
  const adjustment = HIJRI_COUNTRY_ADJUSTMENTS[countryCode.toLowerCase()] || 0;

  if (adjustment === 0) return baseHijri;

  // Apply the day adjustment
  let adjustedDay = baseHijri.day + adjustment;
  let adjustedMonth = baseHijri.month;
  let adjustedYear = baseHijri.year;

  // Handle underflow (day goes below 1)
  if (adjustedDay < 1) {
    adjustedMonth -= 1;
    if (adjustedMonth < 1) {
      adjustedMonth = 12;
      adjustedYear -= 1;
    }
    // Get days in the previous month
    adjustedDay = getDaysInHijriMonth(adjustedMonth, adjustedYear) + adjustedDay;
  }

  // Handle overflow (day exceeds month length)
  const daysInMonth = getDaysInHijriMonth(adjustedMonth, adjustedYear);
  if (adjustedDay > daysInMonth) {
    adjustedDay = adjustedDay - daysInMonth;
    adjustedMonth += 1;
    if (adjustedMonth > 12) {
      adjustedMonth = 1;
      adjustedYear += 1;
    }
  }

  const monthName = HIJRI_MONTHS_EN[adjustedMonth - 1];
  const formatted = `${adjustedDay} ${monthName} ${adjustedYear}`;

  return {
    year: adjustedYear,
    month: adjustedMonth,
    day: adjustedDay,
    monthName,
    formatted,
  };
}

/**
 * Convert a Hijri date to Gregorian
 * 
 * @param year - Hijri year (e.g., 1446)
 * @param month - Hijri month (1-12)
 * @param day - Hijri day (1-30)
 * @returns Gregorian Date object
 * 
 * @example
 * ```typescript
 * const gregorian = hijriToGregorianDate(1446, 9, 1); // 1 Ramadan 1446
 * console.log(gregorian.toLocaleDateString()); // "3/1/2025" (approximate)
 * ```
 */
export function hijriToGregorianDate(
  year: number,
  month: number,
  day: number
): Date {
  try {
    // Convert using hijri-converter library
    const gregorian = toGregorian(year, month, day);

    return new Date(gregorian.gy, gregorian.gm - 1, gregorian.gd);
  } catch (error) {
    console.error('Error converting Hijri to Gregorian:', error);
    // Return today as fallback
    return new Date();
  }
}

/**
 * Format a Hijri date for display
 * 
 * @param hijriDate - HijriDate object to format
 * @param locale - Language locale ('en' or 'ar')
 * @returns Formatted string for display
 * 
 * @example
 * ```typescript
 * const hijri = getCurrentHijriDate();
 * console.log(formatHijriDate(hijri, 'en')); // "15 Ramadan 1446"
 * console.log(formatHijriDate(hijri, 'ar')); // "١٥ رمضان ١٤٤٦"
 * ```
 */
export function formatHijriDate(
  hijriDate: HijriDate,
  locale: 'en' | 'ar' = 'en'
): string {
  if (locale === 'ar') {
    const monthName = HIJRI_MONTHS_AR[hijriDate.month - 1];
    // Use English numerals (0-9) instead of Arabic-Indic numerals
    const day = hijriDate.day.toString();
    const year = hijriDate.year.toString();
    return `${day} ${monthName} ${year}`;
  }

  // English format
  return hijriDate.formatted;
}

/**
 * Get Hijri month name
 * 
 * @param month - Month number (1-12)
 * @param locale - Language locale ('en' or 'ar')
 * @returns Month name in specified language
 * 
 * @example
 * ```typescript
 * console.log(getHijriMonthName(9, 'en')); // "Ramadan"
 * console.log(getHijriMonthName(9, 'ar')); // "رمضان"
 * ```
 */
export function getHijriMonthName(
  month: number,
  locale: 'en' | 'ar' = 'en'
): string {
  if (month < 1 || month > 12) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`Invalid Hijri month: ${month}. Must be between 1 and 12.`);
    }
    return locale === 'ar' ? HIJRI_MONTHS_AR[0] : HIJRI_MONTHS_EN[0];
  }

  return locale === 'ar'
    ? HIJRI_MONTHS_AR[month - 1]
    : HIJRI_MONTHS_EN[month - 1];
}

/**
 * Check if a given year is a Hijri leap year
 * 
 * Note: Hijri calendar follows a 30-year cycle where 11 years are leap years
 * 
 * @param year - Hijri year
 * @returns true if leap year, false otherwise
 */
export function isHijriLeapYear(year: number): boolean {
  // Leap years in the 30-year cycle: years 2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29
  const leapYearsInCycle = [2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29];
  const yearInCycle = year % 30;
  return leapYearsInCycle.includes(yearInCycle);
}

/**
 * Get the number of days in a Hijri month
 * 
 * @param month - Hijri month (1-12)
 * @param year - Hijri year
 * @returns Number of days in the month (29 or 30)
 */
export function getDaysInHijriMonth(month: number, year: number): number {
  // Odd months (1, 3, 5, 7, 9, 11) have 30 days
  // Even months (2, 4, 6, 8, 10) have 29 days
  // Month 12 has 29 days normally, 30 days in leap years

  if (month < 1 || month > 12) {
    return 29; // Default
  }

  if (month % 2 === 1) {
    return 30; // Odd months
  }

  if (month === 12) {
    return isHijriLeapYear(year) ? 30 : 29; // Last month depends on leap year
  }

  return 29; // Even months (except 12)
}

