/** javax.swing.plaf.basic.BasicLabelUI — label UI delegate stand-in. */

export class BasicLabelUI {
  constructor() {}

  paintEnabledText(l, g, s, textX, textY) {
    if (g && typeof g.drawString === 'function') g.drawString(s, textX, textY);
  }

  paintDisabledText(l, g, s, textX, textY) {
    this.paintEnabledText(l, g, s, textX, textY);
  }

  paintPressedText(l, g, s, textX, textY) {
    this.paintEnabledText(l, g, s, textX, textY);
  }

  paint(l, g) { /* no-op */ }

  getHorizontalTextPosition() { return 0; }
  getVerticalTextPosition() { return 0; }
  getHorizontalAlignment() { return 0; }
  getVerticalAlignment() { return 0; }
}

export default BasicLabelUI;
