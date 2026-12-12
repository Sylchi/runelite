/** java.awt.image.WritableRaster — stub. */
export class WritableRaster {
  constructor(width = 0, height = 0) {
    this.width = width; this.height = height;
  }
  getWidth() { return this.width; }
  getHeight() { return this.height; }
  getSample(x, y, b) { return 0; }
  setSample(x, y, b, v) {}
  getNumBands() { return 4; }
}
export default WritableRaster;
