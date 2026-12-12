/** java.awt.Rectangle — integer rectangle subset. */
export class Rectangle {
  constructor(x = 0, y = 0, w = 0, h = 0) { this.x = x; this.y = y; this.width = w; this.height = h; }
  static union(a, b) {
    const x = Math.min(a.x, b.x), y = Math.min(a.y, b.y);
    const x2 = Math.max(a.x + a.width, b.x + b.width), y2 = Math.max(a.y + a.height, b.y + b.height);
    return new Rectangle(x, y, x2 - x, y2 - y);
  }
  translate(dx, dy) { this.x += dx; this.y += dy; return this; }
  union(x, y, w, h) { return Rectangle.union(this, new Rectangle(x, y, w, h)); }
  contains(px, py) { return px >= this.x && px < this.x + this.width && py >= this.y && py < this.y + this.height; }
  intersects(o) { return this.x < o.x + o.width && o.x < this.x + this.width && this.y < o.y + o.height && o.y < this.y + this.height; }
  equals(o) { return o && o.x === this.x && o.y === this.y && o.width === this.width && o.height === this.height; }
  toString() { return `java.awt.Rectangle[x=${this.x},y=${this.y},width=${this.width},height=${this.height}]`; }
}
export default Rectangle;
