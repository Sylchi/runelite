/** java.awt.FontMetrics — text measurement (approximated). */

export class FontMetrics {
  constructor(font) {
    this.font = font;
    this.size = (font && (font.getSize ? font.getSize() : font.size)) || 12;
  }

  getWidth(s) { return s.length * this.size * 0.6; }
  stringWidth(s) { return this.getWidth(s); }
  height() { return this.size; }
  getAscent() { return this.size; }
  getDescent() { return Math.ceil(this.size / 5); }
  getLeading() { return 0; }
  charsWidth(chars, off, len) { return this.getWidth(String.fromCodePoint(...chars.slice(off, off + len))); }
  bytesWidth(b, off, len) { return this.getWidth(new TextDecoder().decode(b.slice(off, off + len))); }
}

export default FontMetrics;