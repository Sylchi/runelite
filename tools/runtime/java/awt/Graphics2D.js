/** java.awt.Graphics2D — 2D graphics context (recording stub for tests). */

import { FontMetrics } from './FontMetrics.js';

export class Graphics2D {
  constructor() {
    this.color = null;
    this.calls = [];
  }

  setColor(c) { this.calls.push(['setColor', c]); this.color = c; }
  getColor() { return this.color; }
  setFont(f) { this.font = f; }
  getFont() { return this.font; }
  getFontMetrics(f) { this.calls.push(['getFontMetrics']); return new FontMetrics(f || this.font); }
  drawString(s, x, y) { this.calls.push(['drawString', s, x, y]); }
  drawLine(x1, y1, x2, y2) { this.calls.push(['drawLine', x1, y1, x2, y2]); }
  drawRect(x, y, w, h) { this.calls.push(['drawRect', x, y, w, h]); }
  fillRect(x, y, w, h) { this.calls.push(['fillRect', x, y, w, h]); }
  drawOval(x, y, w, h) { this.calls.push(['drawOval', x, y, w, h]); }
  fillOval(x, y, w, h) { this.calls.push(['fillOval', x, y, w, h]); }
  drawPolygon(xp, yp, n) { this.calls.push(['drawPolygon', xp, yp, n]); }
  fillPolygon(xp, yp, n) { this.calls.push(['fillPolygon', xp, yp, n]); }
  draw(shape) { this.calls.push(['draw', shape]); }
  fill(shape) { this.calls.push(['fill', shape]); }
  drawImage(img, x, y) { this.calls.push(['drawImage', img, x, y]); return true; }
  setRenderingHint(k, v) { this.calls.push(['setRenderingHint', k, v]); }
  getRenderingHints() { return this.hints || (this.hints = {}); }
  setStroke(s) { this.stroke = s; }
  getStroke() { return this.stroke; }
  setComposite(c) { this.composite = c; }
  getComposite() { return this.composite; }
  create() { return new Graphics2D(); }
  dispose() {}
  translate(x, y) { this.calls.push(['translate', x, y]); }
  scale(x, y) { this.calls.push(['scale', x, y]); }
  rotate(a) { this.calls.push(['rotate', a]); }
  clipRect(x, y, w, h) { this.calls.push(['clipRect', x, y, w, h]); }
  setClip(x, y, w, h) {}
  getClipBounds() { return null; }
}

export default Graphics2D;