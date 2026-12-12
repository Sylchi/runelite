import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Rasterizer2D } from './Rasterizer2D.js';

export class SpritePixels {
  pixels = 0;
  width = 0;
  height = 0;
  offsetX = 0;
  offsetY = 0;

  static __ctorParams = {
    3: [{ type: "int" }, { type: "int" }, { type: "int" }],
    2: [{ type: "int" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(var1, var2, var3) {
    (this.pixels = var1);
    (this.width = var2);
    (this.height = var3);
    (this.offsetY = 0);
    (this.offsetX = 0);
  }

  __ctor1(var1, var2) {
    this.__ctor0(new Int32Array((var2 * var1)), var1, var2);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpritePixels.__clinitDone) return;
    SpritePixels.__clinitDone = true;
  }

  drawBorder(color) {
    let newPixels = new Int32Array((this.width * this.height));
    let pixelIndex = 0;
    for (let y = 0; (y < this.height); (y++))
    {
      for (let x = 0; (x < this.width); (x++))
      {
        let pixel = this.pixels[pixelIndex];
        if ((pixel == 0))
        {
          if (((x > 0) && (this.pixels[(pixelIndex - 1)] != 0)))
          {
            (pixel = color);
          }
          else
          if (((y > 0) && (this.pixels[(pixelIndex - this.width)] != 0)))
          {
            (pixel = color);
          }
          else
          if (((x < (this.width - 1)) && (this.pixels[(pixelIndex + 1)] != 0)))
          {
            (pixel = color);
          }
          else
          if (((y < (this.height - 1)) && (this.pixels[(pixelIndex + this.width)] != 0)))
          {
            (pixel = color);
          }
        }
        (newPixels[(pixelIndex++)] = pixel);
      }
    }
    (this.pixels = newPixels);
  }

  drawShadow(color) {
    for (let y = (this.height - 1); (y > 0); (y--))
    {
      let rowOffset = (y * this.width);
      for (let x = (this.width - 1); (x > 0); (x--))
      {
        if (((this.pixels[(x + rowOffset)] == 0) && (this.pixels[(((x + rowOffset) - 1) - this.width)] != 0)))
        {
          (this.pixels[(x + rowOffset)] = color);
        }
      }
    }
  }

  drawAtOn(graphics, x, y) {
    (x += this.offsetX);
    (y += this.offsetY);
    let pixelIndex = (x + (y * graphics.graphicsPixelsWidth));
    let deltaIndex = 0;
    let height = this.height;
    let width = this.width;
    let var7 = (graphics.graphicsPixelsWidth - width);
    let var8 = 0;
    if ((y < graphics.drawingAreaTop))
    {
      let deltaY = (graphics.drawingAreaTop - y);
      (height -= deltaY);
      (y = graphics.drawingAreaTop);
      (deltaIndex += (deltaY * width));
      (pixelIndex += (deltaY * graphics.graphicsPixelsWidth));
    }
    if (((height + y) > graphics.drawingAreaBottom))
    {
      (height -= ((height + y) - graphics.drawingAreaBottom));
    }
    if ((x < graphics.draw_region_x))
    {
      let deltaX = (graphics.draw_region_x - x);
      (width -= deltaX);
      (x = graphics.draw_region_x);
      (deltaIndex += deltaX);
      (pixelIndex += deltaX);
      (var8 += deltaX);
      (var7 += deltaX);
    }
    if (((width + x) > graphics.drawingAreaRight))
    {
      let deltaX = ((width + x) - graphics.drawingAreaRight);
      (width -= deltaX);
      (var8 += deltaX);
      (var7 += deltaX);
    }
    if (((width > 0) && (height > 0)))
    {
      SpritePixels.method5843(graphics.graphicsPixels, this.pixels, 0, deltaIndex, pixelIndex, width, height, var7, var8);
    }
  }

  static method5843(rasterizerPixels, spritePixels, var2, var3, pixelIndex, width, height, var7, var8) {
    SpritePixels.__clinit();
    let var9 = (-(width >> 2));
    (width = (-(width & 3)));
    for (let var10 = (-height); (var10 < 0); (var10++))
    {
      for (let i = (var9 * 4); (i < 0); (i++))
      {
        (var2 = spritePixels[(var3++)]);
        if ((var2 != 0))
        {
          (rasterizerPixels[(pixelIndex++)] = var2);
        }
        else
        {
          (pixelIndex++);
        }
      }
      for (let i = width; (i < 0); (i++))
      {
        (var2 = spritePixels[(var3++)]);
        if ((var2 != 0))
        {
          (rasterizerPixels[(pixelIndex++)] = var2);
        }
        else
        {
          (pixelIndex++);
        }
      }
      (pixelIndex += var7);
      (var3 += var8);
    }
  }

  toBufferedImage() {
    let transPixels = new Int32Array(this.pixels.length);
    let img = new BufferedImage(this.width, this.height, BufferedImage.TYPE_INT_ARGB);
    for (let i = 0; (i < this.pixels.length); (i++))
    {
      if ((this.pixels[i] != 0))
      {
        (transPixels[i] = (this.pixels[i] | 4278190080));
      }
    }
    img.setRGB(0, 0, this.width, this.height, transPixels, 0, this.width);
    return img;
  }

}

