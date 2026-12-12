/** java.awt.image.BufferedImage — stub sufficient for tests that only pass
 *  images around or check dimensions. */
export class BufferedImage {
  constructor(width = 0, height = 0, imageType = 0) {
    this.width = width; this.height = height; this.type = imageType;
    this.raster = null;
  }
  getWidth() { return this.width; }
  getHeight() { return this.height; }
  getType() { return this.type; }
  getColorModel() { return null; }
  getRaster() { return this.raster; }
  getGraphics() { return null; }
  createGraphics() { return null; }
}
BufferedImage.TYPE_INT_ARGB = 2;
BufferedImage.TYPE_INT_RGB = 1;
BufferedImage.TYPE_BYTE_GRAY = 10;
export default BufferedImage;
