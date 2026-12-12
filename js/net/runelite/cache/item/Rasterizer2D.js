import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class Rasterizer2D {
  graphicsPixels = 0;
  graphicsPixelsWidth = 0;
  graphicsPixelsHeight = 0;
  drawingAreaTop = 0;
  drawingAreaBottom = 0;
  draw_region_x = 0;
  drawingAreaRight = 0;

  static __clinitDone = false;
  static __clinit() {
    if (Rasterizer2D.__clinitDone) return;
    Rasterizer2D.__clinitDone = true;
  }

  setRasterBuffer(var0, var1, var2) {
    (this.graphicsPixels = var0);
    (this.graphicsPixelsWidth = var1);
    (this.graphicsPixelsHeight = var2);
    this.setDrawRegion(0, 0, var1, var2);
  }

  setDrawRegion(var0, var1, var2, var3) {
    if ((var0 < 0))
    {
      (var0 = 0);
    }
    if ((var1 < 0))
    {
      (var1 = 0);
    }
    if ((var2 > this.graphicsPixelsWidth))
    {
      (var2 = this.graphicsPixelsWidth);
    }
    if ((var3 > this.graphicsPixelsHeight))
    {
      (var3 = this.graphicsPixelsHeight);
    }
    (this.draw_region_x = var0);
    (this.drawingAreaTop = var1);
    (this.drawingAreaRight = var2);
    (this.drawingAreaBottom = var3);
  }

  reset() {
    let var0 = 0;
    let var1;
    for ((var1 = ((this.graphicsPixelsWidth * this.graphicsPixelsHeight) - 7)); (var0 < var1); (this.graphicsPixels[(var0++)] = 0))
    {
      (this.graphicsPixels[(var0++)] = 0);
      (this.graphicsPixels[(var0++)] = 0);
      (this.graphicsPixels[(var0++)] = 0);
      (this.graphicsPixels[(var0++)] = 0);
      (this.graphicsPixels[(var0++)] = 0);
      (this.graphicsPixels[(var0++)] = 0);
      (this.graphicsPixels[(var0++)] = 0);
    }
    for ((var1 += 7); (var0 < var1); (this.graphicsPixels[(var0++)] = 0))
    {
    }
  }

}

