// Convert hex to RGB
export function hexToRgb(hex: string): [number, number, number] {
  const bigint = parseInt(hex.replace('#', ''), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return [r, g, b];
}

// Convert RGB to hex
export function rgbToHex([r, g, b]: [number, number, number]): string {
  return (
    '#' +
    ((1 << 24) + (r << 16) + (g << 8) + b)
      .toString(16)
      .slice(1)
      .toUpperCase()
  );
}

// Shift hue by degrees
export function shiftHue(rgbArray: [number, number, number], degree: number): [number, number, number] {
  let [r, g, b] = rgbArray.map((v) => v / 255); // normalize to 0-1

  // RGB -> HSV
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0,
    s = 0,
    v = max;

  const d = max - min;
  s = max === 0 ? 0 : d / max;

  if (d !== 0) {
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
        break;
      case g:
        h = ((b - r) / d + 2) * 60;
        break;
      case b:
        h = ((r - g) / d + 4) * 60;
        break;
    }
  }

  // Shift hue
  h = (h + degree) % 360;

  // HSV -> RGB
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;

  let r1 = 0,
    g1 = 0,
    b1 = 0;

  if (h >= 0 && h < 60) [r1, g1, b1] = [c, x, 0];
  else if (h >= 60 && h < 120) [r1, g1, b1] = [x, c, 0];
  else if (h >= 120 && h < 180) [r1, g1, b1] = [0, c, x];
  else if (h >= 180 && h < 240) [r1, g1, b1] = [0, x, c];
  else if (h >= 240 && h < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];

  return [
    Math.round((r1 + m) * 255),
    Math.round((g1 + m) * 255),
    Math.round((b1 + m) * 255),
  ];
}

// Find contrasting colors
export function findContrastingColors(hex: string) {
  const rgbArray = hexToRgb(hex);

  return {
    original: hex.toUpperCase(),
    complementary: rgbToHex(shiftHue(rgbArray, 180)),
    split_complementary_1: rgbToHex(shiftHue(rgbArray, 150)),
    split_complementary_2: rgbToHex(shiftHue(rgbArray, 210)),
    triadic_1: rgbToHex(shiftHue(rgbArray, 120)),
    triadic_2: rgbToHex(shiftHue(rgbArray, 240)),
  };
}

export function findContrastingColor(hex: string) {
  const rgbArray = hexToRgb(hex);
  return rgbToHex(shiftHue(rgbArray, 180));
}

export function findSplitComplementaryColors(hex: string) {
  const rgbArray = hexToRgb(hex);
  return {
    split_complementary_1: rgbToHex(shiftHue(rgbArray, 150)),
    split_complementary_2: rgbToHex(shiftHue(rgbArray, 210)),
  };
}

export function findTriadicColors(hex: string) {
  const rgbArray = hexToRgb(hex);
  return {
    triadic_1: rgbToHex(shiftHue(rgbArray, 120)),
    triadic_2: rgbToHex(shiftHue(rgbArray, 240)),
  };
}