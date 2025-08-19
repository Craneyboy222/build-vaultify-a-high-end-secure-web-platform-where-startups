/* Color utilities */

export function hexToRgb(hex: string): string | null {
  let parsedHex = hex.startsWith('#') ? hex.slice(1) : hex;
  if (parsedHex.length === 3) {
    parsedHex = parsedHex.split('').map(char => char + char).join('');
  }
  const bigint = parseInt(parsedHex, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgb(${r}, ${g}, ${b})`;
}

export function rgbToHex(r: number, g: number, b: number): string {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}