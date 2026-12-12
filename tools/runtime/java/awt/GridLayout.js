/** javax.swing.GridLayout — layout manager stub. */
export class GridLayout {
  constructor(rows = 0, cols = 0, hgap = 0, vgap = 0) { this.rows = rows; this.cols = cols; this.hgap = hgap; this.vgap = vgap; }
  layoutContainer(container) {}
  preferredLayoutSize(container) { return { width: 0, height: 0 }; }
  minimumLayoutSize(container) { return { width: 0, height: 0 }; }
}
export default GridLayout;
