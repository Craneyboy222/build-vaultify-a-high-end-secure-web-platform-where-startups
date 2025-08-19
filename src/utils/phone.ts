/* Phone utilities */

import { parsePhoneNumberFromString } from 'libphonenumber-js';

export function formatPhoneNumber(phone: string, country: string): string | null {
  const phoneNumber = parsePhoneNumberFromString(phone, country);
  return phoneNumber ? phoneNumber.formatInternational() : null;
}

export function isValidPhoneNumber(phone: string, country: string): boolean {
  const phoneNumber = parsePhoneNumberFromString(phone, country);
  return phoneNumber ? phoneNumber.isValid() : false;
}