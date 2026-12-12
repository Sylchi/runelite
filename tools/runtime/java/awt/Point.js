/** java.awt.Point — 2D integer coordinate. */

export class Point {
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }

  getX() { return this.x; }
  getY() { return this.y; }
  getLocation() { return this; }
  translate(dx, dy) { this.x += dx; this.y += dy; }
  setLocation(x, y) { this.x = x; this.y = y; }

  equals(o) {
    if (this === o) return true;
    if (!(o instanceof Point)) return false;
    return this.x === o.x && this.y === o.y;
  }

  hashCode() { return this.x * 31 + this.y; }

  clone() { return new Point(this.x, this.y); }

  toString() { return `java.awt.Point[x=${this.x},y=${this.y}]`; }
}