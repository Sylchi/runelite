/** java.awt.Dimension — size pair. */

export class Dimension {
  constructor(width = 0, height = 0) {
    this.width = width;
    this.height = height;
  }

  getWidth() { return this.width; }
  getHeight() { return this.height; }
  setSize(width, height) { this.width = width; this.height = height; }

  equals(o) {
    if (this === o) return true;
    if (!(o instanceof Dimension)) return false;
    return this.width === o.width && this.height === o.height;
  }

  hashCode() { return this.width * 31 + this.height; }

  toString() { return `java.awt.Dimension[${this.width},${this.height}]`; }
}