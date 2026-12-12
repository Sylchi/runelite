/** javax.awt.Component — minimal base for the AWT/Swing runtime. */

export class Component {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.width = 0;
    this.height = 0;
    this.visible = true;
    this.enabled = true;
    this.name = null;
    this.background = null;
    this.foreground = null;
    this.font = null;
    this.toolTipText = null;
    this.layoutManager = null;
    this.children = [];
    this.listeners = new Map();
    this.parent = null;
  }

  // Container methods.
  add(c) { this.children.push(c); if (c) c.parent = this; return this; }
  addListener(t, l) {
    let ls = this.listeners.get(t);
    if (!ls) this.listeners.set(t, ls = []);
    ls.push(l);
    return this;
  }
  removeListener(t, l) {
    const ls = this.listeners.get(t);
    if (ls) { const i = ls.indexOf(l); if (i >= 0) ls.splice(i, 1); }
    return this;
  }
  remove(c) {
    const i = this.children.indexOf(c);
    if (i >= 0) this.children.splice(i, 1);
    return this;
  }
  getComponents() { return this.children.slice(); }
  getComponentCount() { return this.children.length; }

  // Geometry.
  getX() { return this.x; }
  getY() { return this.y; }
  getLocation() { return { x: this.x, y: this.y }; }
  setSize(width, height) { this.width = width; this.height = height; }
  setBounds(x, y, width, height) { this.x = x; this.y = y; this.setSize(width, height); }
  getBounds() { return { x: this.x, y: this.y, width: this.width, height: this.height }; }
  setPreferredSize(d) { this.prefSize = d; }
  getPreferredSize() { return this.prefSize || { width: 0, height: 0 }; }

  // State.
  setVisible(v) { this.visible = v; }
  isVisible() { return this.visible; }
  setEnabled(v) { this.enabled = v; }
  isEnabled() { return this.enabled; }
  setName(n) { this.name = n; }
  getName() { return this.name; }
  setToolTipText(t) { this.toolTipText = t; }
  getToolTipText() { return this.toolTipText; }
  setBackground(c) { this.background = c; }
  getBackground() { return this.background; }
  setForeground(c) { this.foreground = c; }
  getForeground() { return this.foreground; }
  setFont(f) { this.font = f; }
  getFont() { return this.font; }
  setLayout(m) { this.layoutManager = m; }
  getLayout() { return this.layoutManager; }
  setOpaque(o) { this.opaque = o; }
  isOpaque() { return !!this.opaque; }
  setBorder(b) { this.border = b; }
  getBorder() { return this.border; }
  requestFocus() {}
  requestFocusInWindow() { return true; }
  revalidate() {}
  repaint() {}
  validate() {}
  doLayout() {}
  pack() {}
  paint(g) {}
  update(g) { this.paint(g); }
}