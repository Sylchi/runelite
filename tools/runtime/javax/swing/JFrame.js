/** javax.swing.JFrame — stub; the headless port never paints. */
import { JPanel } from './JPanel.js';

export class JFrame extends JPanel {
  constructor(title) {
    super();
    this.title = title;
    this.visible = false;
    this.extendedOptions = null;
  }
  getTitle() { return this.title; }
  setVisible(v) { this.visible = v; }
  isVisible() { return this.visible; }
  setSize(w, h) { this.width = w; this.height = h; }
  getSize() { return { width: this.width || 0, height: this.height || 0 }; }
  setLocation(x, y) { this.x = x; this.y = y; }
  getTitleBarTextComponent() { return null; }
  getRootPane() { return null; }
  getExtendedOptions() { return this.extendedOptions; }
  setExtendedOptions(o) { this.extendedOptions = o; }
  dispose() {}
  pack() {}
}
export default JFrame;
