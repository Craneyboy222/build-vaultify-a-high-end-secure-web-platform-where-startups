/* Address utilities */

import fetch from 'node-fetch';

export async function validateAddress(address: string): Promise<boolean> {
  try {
    const response = await fetch(`https://api.addressvalidation.com/validate?address=${encodeURIComponent(address)}`);
    const data = await response.json();
    return data.isValid;
  } catch (error) {
    console.error('Address validation error:', error);
    return false;
  }
}

export async function getCoordinates(address: string): Promise<{ lat: number; lng: number } | null> {
  try {
    const response = await fetch(`https://api.geocoding.com/geocode?address=${encodeURIComponent(address)}`);
    const data = await response.json();
    return data.result ? { lat: data.result.lat, lng: data.result.lng } : null;
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
}