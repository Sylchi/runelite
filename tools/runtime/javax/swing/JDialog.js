/** javax.swing.JDialog — stub; the headless port never paints. */
import { JPanel } from './JPanel.js';

export class JDialog extends JPanel {
  constructor(title, modal = true) {
    super();
    this.title = title;
    this.modal = modal;
    this.visible = false;
  }
  getTitle() { return this.title; }
  setVisible(v) { this.visible = v; }
  isVisible() { return this.visible; }
  setSize(w, h) { this.width = w; this.height = h; }
  getSize() { return { width: this.width || 0, height: this.height || 0 }; }
  setLocation(x, y) { this.x = x; this.y = y; }
  setModal(m) { this.modal = m; }
  isModal() { return this.modal; }
  dispose() {}
  pack() {}
  getRootPane() { return null; }
  getTitleBarTextComponent() { return null; }
}
export default JDialog;
