# High-Precision Islamic Prayer Times & Hijri Converter (TypeScript)

![NPM Version](https://img.shields.io/npm/v/islamic-prayer-times-utility)
![License](https://img.shields.io/npm/l/islamic-prayer-times-utility)

This is the core celestial calculation engine extracted directly from the infrastructure of **[Islamic Hotspot - The Global Prayer Times Platform](https://islamichotspot.com)**.

This utility is designed for developers who need hyper-accurate Islamic prayer times calculation and Gregorian-to-Hijri date conversions, specifically tuned with geographically accurate adjustments for over 100+ countries. 

If you want to see these algorithms running at scale with advanced localized UI, global caching, and real-time Qibla calculations, visit the **[IslamicHotspot Live Application](https://islamichotspot.com)**.

## Features

- **Country-Specific Calculations:** Pre-mapped ISO country codes directly to their established calculation methods (e.g., ISNA for North America, Makkah for Saudi Arabia, Karaichi for Pakistan, etc.).
- **Madhab Adjustments:** Built-in aware mapping for countries predominantly following the Hanafi Madhab (delaying Asr calculation automatically when required).
- **Hijri Conversion:** Accurate Gregorian to Hijri conversion using the Umm al-Qura calendar.
- **Localized Moon Sighting Overrides:** Intelligent overrides for North African countries (Morocco, Algeria, Tunisia) that typically follow local moon sighting (±1 day variance from Makkah).
- **Lightweight & Fast:** Written in pure TypeScript with zero unnecessary dependencies.

## Installation

```bash
npm install islamic-prayer-times-utility
# or
yarn add islamic-prayer-times-utility
```

### Peer Dependencies
This library safely wraps the brilliant work of `adhan` and `hijri-converter`. You will need them installed:
```bash
npm install adhan hijri-converter
```

## Quick Start Guide

### 1. Determining the Correct Calculation Method by Country

Different countries follow different conventions for calculating Fajr and Isha angles. Our utility automatically gives you the correct one.

```typescript
import { getCalculationMethodForCountry, getMethodName } from 'islamic-prayer-times-utility';

// Get the correct calculation ID for Saudi Arabia
const methodId = getCalculationMethodForCountry('SA'); 

console.log(getMethodName(methodId)); 
// Output: "Umm Al-Qura (Makkah)"

// Get the correct method for the United Kingdom
console.log(getMethodName(getCalculationMethodForCountry('GB'))); 
// Output: "Muslim World League"
```

### 2. Converting Dates to Hijri

Convert any Gregorian date to the official Umm al-Qura Hijri calendar format.

```typescript
import { gregorianToHijriDate, getCurrentHijriDate, formatHijriDate } from 'islamic-prayer-times-utility';

// Get today's Hijri Date
const today = getCurrentHijriDate();
console.log(today.formatted); // e.g., "15 Ramadan 1446"

// Translate to Arabic instantly
console.log(formatHijriDate(today, 'ar')); // "١٥ رمضان ١٤٤٦"
```

### 3. Country-Adjusted Hijri Conversions

Some countries deviate from the Saudi Arabian calendar by a day based on local moon sighting.

```typescript
import { gregorianToHijriDateForCountry } from 'islamic-prayer-times-utility';

const date = new Date('2024-03-11'); // Example: Start of Ramadan

// Standard Saudi Arabia (Umm al-Qura) Calculation
const baseHijri = gregorianToHijriDate(date);
console.log(baseHijri.formatted); 

// Adusted for Morocco (often 1 day behind Saudi)
const moroccoHijri = gregorianToHijriDateForCountry(date, 'ma');
console.log(moroccoHijri.formatted);
```

## Why We Open-Sourced This

When building **[Islamic Hotspot](https://islamichotspot.com)** to serve automated localized prayer timings globally, we realized that simply using robust libraries like `adhan.js` wasn't enough. We had to build extensive logic over it to map *where* a user was to *how* they pray. 

By open-sourcing our exact internal utility wrapper, we hope to save other developers weeks of mapping calculation methods, Madhabs, and localized Hijri variances.

## Contributing

Pull requests are welcome! If your country recently changed its standardized calculation method or you notice a discrepancy, please open an issue or submit a PR.

---
*Created and maintained by the engineering team at [IslamicHotspot.com](https://islamichotspot.com).*
