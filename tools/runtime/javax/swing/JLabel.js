/** javax.swing.JLabel — label component stand-in. */

import { JPanel } from './JPanel.js';

export class JLabel extends JPanel {
  constructor(text, icon, alignment) {
    super();
    this.text = text !== undefined ? text : '';
    this.icon = icon !== undefined ? icon : null;
    this.alignment = alignment;
  }

  getText() { return this.text; }
  setText(t) { this.text = t; }
  getIcon() { return this.icon; }
  setIcon(i) { this.icon = i; }

  getHorizontalAlignment() { return this.alignment; }
  setHorizontalAlignment(a) { this.alignment = a; }
  getVerticalAlignment() { return 0; }
  setVerticalAlignment(a) { /* no-op */ }

  getVerticalTextPosition() { return 0; }
  setVerticalTextPosition(p) { /* no-op */ }
  getHorizontalTextPosition() { return 0; }
  setHorizontalTextPosition(p) { /* no-op */ }

  setTextPosition(p) { /* no-op */ }
  setDisabledIcon(i) { /* no-op */ }
}

export default JLabel;
