/** java.awt.Color — ARGB color with Java constants and packing. */

export class Color {
  constructor(r, g, b, a = 255) {
    if (typeof r === 'string') {
      // new Color(String rmsb) — 24-bit RGB hex.
      const v = parseInt(r.replace(/^0x/, ''), 16);
      this.rgb = v & 0xffffff;
      this.actors = 255;
      return;
    }
    this.r = r & 0xff;
    this.g = g & 0xff;
    this.b = b & 0xff;
    this.a = a === undefined ? 255 : (a & 0xff);
    this.rgb = ((this.r << 16) | (this.g << 8) | this.b) >>> 0;
  }

  getRGB() { return (this.a << 24) | this.rgb; }
  getRed() { return this.r; }
  getGreen() { return this.g; }
  getBlue() { return this.b; }
  getAlpha() { return this.a; }

  getBrightness() {
    return (0.299 * this.r + 0.587 * this.g + 0.114 * this.b) / 255;
  }

  brighter() {
    const f = 1.2;
    const r = Math.min(255, Math.round(this.r * f));
    const g = Math.min(255, Math.round(this.g * f));
    const b = Math.min(255, Math.round(this.b * f));
    return new Color(r, g, b, this.a);
  }

  darker() {
    const f = 0.8;
    return new Color(Math.round(this.r * f), Math.round(this.g * f), Math.round(this.b * f), this.a);
  }

  equals(o) {
    if (this === o) return true;
    if (!(o instanceof Color)) return false;
    return this.getRGB() === o.getRGB();
  }

  hashCode() { return this.getRGB(); }

  toString() { return `java.awt.Color[r=${this.r},g=${this.g},b=${this.b}]`; }
}

Color.BLACK = new Color(0, 0, 0);
Color.WHITE = new Color(255, 255, 255);
Color.RED = new Color(255, 0, 0);
Color.GREEN = new Color(0, 255, 0);
Color.BLUE = new Color(0, 0, 255);
Color.CYAN = new Color(0, 255, 255);
Color.MAGENTA = new Color(255, 0, 255);
Color.ORANGE = new Color(255, 200, 0);
Color.PINK = new Color(255, 175, 175);
Color.GRAY = new Color(125, 125, 125);
Color.DARK_GRAY = new Color(69, 69, 69);
Color.LIGHT_GRAY = new Color(192, 192, 192);
Color.YELLOW = new Color(255, 255, 0);

/** Java's Color.HSBtoRGB(hue, saturation, brightness) — hue in [0,1). */
Color.HSBtoRGB = (fractionalHue, saturation, brightness) => {
  let r = 0, g = 0, b = 0;
  if (saturation === 0) {
    const v = Math.round(brightness * 255);
    r = g = b = v;
  } else {
    const hue = fractionalHue * 6;
    const i = Math.floor(hue);
    const f = hue - i;
    const q = brightness * (1 - saturation);
    const p = brightness * (1 - saturation * f);
    const t = brightness * (1 - saturation * (1 - f));
    switch (i) {
      case 0: r = brightness; g = t; b = q; break;
      case 1: r = p; g = brightness; b = q; break;
      case 2: r = q; g = brightness; b = t; break;
      case 3: r = q; g = p; b = brightness; break;
      case 4: r = t; g = q; b = brightness; break;
      default: r = brightness; g = q; b = p; break;
    }
    r = Math.round(r * 255); g = Math.round(g * 255); b = Math.round(b * 255);
  }
  return (255 << 24) | (r << 16) | (g << 8) | b;
};
// Named constants as ES exports (the port emits `import { BLACK } from Color.js`).
export const BLACK = Color.BLACK;
export const WHITE = Color.WHITE;
export const RED = Color.RED;
export const GREEN = Color.GREEN;
export const BLUE = Color.BLUE;
export const CYAN = Color.CYAN;
export const MAGENTA = Color.MAGENTA;
export const ORANGE = Color.ORANGE;
export const GRAY = new Color(128, 128, 128);
export const LIGHT_GRAY = new Color(192, 192, 192);
export const DARK_GRAY = new Color(64, 64, 64);
export const PINK = Color.PINK;
export const YELLOW = new Color(255, 255, 0);
