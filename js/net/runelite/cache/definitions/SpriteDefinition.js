import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class SpriteDefinition {
  id = 0;
  frame = 0;
  offsetX = 0;
  offsetY = 0;
  width = 0;
  height = 0;
  pixels = 0;
  maxWidth = 0;
  maxHeight = 0;
  pixelIdx;
  palette = 0;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getFrame() {
    return this.frame;
  }

  setFrame(v) {
    this.frame = v;
  }

  getOffsetX() {
    return this.offsetX;
  }

  setOffsetX(v) {
    this.offsetX = v;
  }

  getOffsetY() {
    return this.offsetY;
  }

  setOffsetY(v) {
    this.offsetY = v;
  }

  getWidth() {
    return this.width;
  }

  setWidth(v) {
    this.width = v;
  }

  getHeight() {
    return this.height;
  }

  setHeight(v) {
    this.height = v;
  }

  getPixels() {
    return this.pixels;
  }

  setPixels(v) {
    this.pixels = v;
  }

  getMaxWidth() {
    return this.maxWidth;
  }

  setMaxWidth(v) {
    this.maxWidth = v;
  }

  getMaxHeight() {
    return this.maxHeight;
  }

  setMaxHeight(v) {
    this.maxHeight = v;
  }

  getPixelIdx() {
    return this.pixelIdx;
  }

  setPixelIdx(v) {
    this.pixelIdx = v;
  }

  getPalette() {
    return this.palette;
  }

  setPalette(v) {
    this.palette = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpriteDefinition.__clinitDone) return;
    SpriteDefinition.__clinitDone = true;
  }

  normalize() {
    if (((this.width != this.maxWidth) || (this.height != this.maxHeight)))
    {
      let var1 = new Int8Array((this.maxWidth * this.maxHeight));
      let var2 = 0;
      for (let var3 = 0; (var3 < this.height); (var3++))
      {
        for (let var4 = 0; (var4 < this.width); (var4++))
        {
          (var1[((var4 + ((var3 + this.offsetY) * this.maxWidth)) + this.offsetX)] = this.pixelIdx[(var2++)]);
        }
      }
      (this.pixelIdx = var1);
      (this.width = this.maxWidth);
      (this.height = this.maxHeight);
      (this.offsetX = 0);
      (this.offsetY = 0);
    }
  }

}

