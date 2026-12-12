import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Rasterizer2D } from './Rasterizer2D.js';
import { JagexColor } from '../models/JagexColor.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { RSTextureProvider } from './RSTextureProvider.js';

export class Graphics3D extends Rasterizer2D {
  static __f_UNIT_done = false;
  static get UNIT() {
    if (!Graphics3D.__f_UNIT_done) { Graphics3D.__f_UNIT_done = true; Graphics3D.__f_UNIT = (Math.PI / 1024); }
    return Graphics3D.__f_UNIT;
  }
  static set UNIT(v) { Graphics3D.__f_UNIT = v; Graphics3D.__f_UNIT_done = true; }
  static __f_SINE_done = false;
  static get SINE() {
    if (!Graphics3D.__f_SINE_done) { Graphics3D.__f_SINE_done = true; Graphics3D.__f_SINE = new Int32Array(2048); }
    return Graphics3D.__f_SINE;
  }
  static set SINE(v) { Graphics3D.__f_SINE = v; Graphics3D.__f_SINE_done = true; }
  static __f_COSINE_done = false;
  static get COSINE() {
    if (!Graphics3D.__f_COSINE_done) { Graphics3D.__f_COSINE_done = true; Graphics3D.__f_COSINE = new Int32Array(2048); }
    return Graphics3D.__f_COSINE;
  }
  static set COSINE(v) { Graphics3D.__f_COSINE = v; Graphics3D.__f_COSINE_done = true; }
  textureProvider;
  rasterClipEnable;
  field1909;
  lowMem;
  rasterGouraudLowRes = true;
  rasterAlpha = 0;
  Rasterizer3D_zoom = 512;
  centerX = 0;
  centerY = 0;
  rasterClipX = 0;
  Rasterizer3D_clipHeight = 0;
  Rasterizer3D_clipNegativeMidX = 0;
  Rasterizer3D_clipMidX2 = 0;
  Rasterizer3D_clipNegativeMidY = 0;
  Rasterizer3D_clipMidY2 = 0;
  rasterClipY = new Int32Array(1024);
  colorPalette = 0;

  static __ctorParams = {
    1: [{ type: "RSTextureProvider", ctor: () => RSTextureProvider }],
  };

  constructor(textureProvider) {
    super(...arguments);
    (this.textureProvider = textureProvider);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Graphics3D.__clinitDone) return;
    Graphics3D.__clinitDone = true;
    for (let i = 0; (i < 2048); (i++))
    {
      (Graphics3D.SINE[i] = (((65536 * Math.sin((i * Graphics3D.UNIT)))) | 0));
      (Graphics3D.COSINE[i] = (((65536 * Math.cos((i * Graphics3D.UNIT)))) | 0));
    }
  }

  setRasterClipping(...__args) {
    if (__args.length === 0) {
      return this.setRasterClipping$0(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.setRasterClipping$4(...__args);
    }
  }

  setRasterClipping$0() {
    this.setRasterClipping(draw_region_x, drawingAreaTop, drawingAreaRight, drawingAreaBottom);
  }

  setRasterClipping$4(var0, var1, var2, var3) {
    (this.rasterClipX = (var2 - var0));
    (this.Rasterizer3D_clipHeight = (var3 - var1));
    this.Rasterizer3D_method3();
    if ((this.rasterClipY.length < this.Rasterizer3D_clipHeight))
    {
      let v = (this.Rasterizer3D_clipHeight - 1);
      (v |= (v >>> 1));
      (v |= (v >>> 2));
      (v |= (v >>> 4));
      (v |= (v >>> 8));
      (v |= (v >>> 16));
      (this.rasterClipY = new Int32Array((v + 1)));
    }
    let var4 = (var0 + (graphicsPixelsWidth * var1));
    for (let i = 0; (i < this.Rasterizer3D_clipHeight); (i++))
    {
      (this.rasterClipY[i] = var4);
      (var4 += graphicsPixelsWidth);
    }
  }

  Rasterizer3D_method3() {
    (this.centerX = (Math.trunc(this.rasterClipX / 2)));
    (this.centerY = (Math.trunc(this.Rasterizer3D_clipHeight / 2)));
    (this.Rasterizer3D_clipNegativeMidX = (-this.centerX));
    (this.Rasterizer3D_clipMidX2 = (this.rasterClipX - this.centerX));
    (this.Rasterizer3D_clipNegativeMidY = (-this.centerY));
    (this.Rasterizer3D_clipMidY2 = (this.Rasterizer3D_clipHeight - this.centerY));
  }

  setOffset(x, y) {
    let var2 = this.rasterClipY[0];
    let var3 = (Math.trunc(var2 / graphicsPixelsWidth));
    let var4 = (var2 - (var3 * graphicsPixelsWidth));
    (this.centerX = (x - var4));
    (this.centerY = (y - var3));
    (this.Rasterizer3D_clipNegativeMidX = (-this.centerX));
    (this.Rasterizer3D_clipMidX2 = (this.rasterClipX - this.centerX));
    (this.Rasterizer3D_clipNegativeMidY = (-this.centerY));
    (this.Rasterizer3D_clipMidY2 = (this.Rasterizer3D_clipHeight - this.centerY));
  }

  setBrightness(brightness) {
    (this.colorPalette = JagexColor.createPalette(brightness));
  }

  rasterGouraud(var0, var1, var2, var3, var4, var5, var6, var7, var8) {
    let var9 = (var4 - var3);
    let var10 = (var1 - var0);
    let var11 = (var5 - var3);
    let var12 = (var2 - var0);
    let var13 = (var7 - var6);
    let var14 = (var8 - var6);
    let var15;
    if ((var2 != var1))
    {
      (var15 = (Math.trunc(((var5 - var4) << 14) / (var2 - var1))));
    }
    else
    {
      (var15 = 0);
    }
    let var16;
    if ((var0 != var1))
    {
      (var16 = (Math.trunc((var9 << 14) / var10)));
    }
    else
    {
      (var16 = 0);
    }
    let var17;
    if ((var0 != var2))
    {
      (var17 = (Math.trunc((var11 << 14) / var12)));
    }
    else
    {
      (var17 = 0);
    }
    let var18 = ((var9 * var12) - (var11 * var10));
    if ((var18 != 0))
    {
      let var19 = (Math.trunc((((var13 * var12) - (var14 * var10)) << 8) / var18));
      let var20 = (Math.trunc((((var14 * var9) - (var13 * var11)) << 8) / var18));
      if (((var0 <= var1) && (var0 <= var2)))
      {
        if ((var0 < this.Rasterizer3D_clipHeight))
        {
          if ((var1 > this.Rasterizer3D_clipHeight))
          {
            (var1 = this.Rasterizer3D_clipHeight);
          }
          if ((var2 > this.Rasterizer3D_clipHeight))
          {
            (var2 = this.Rasterizer3D_clipHeight);
          }
          (var6 = (var19 + ((var6 << 8) - (var3 * var19))));
          if ((var1 < var2))
          {
            (var5 = (var3 <<= 14));
            if ((var0 < 0))
            {
              (var5 -= (var0 * var17));
              (var3 -= (var0 * var16));
              (var6 -= (var0 * var20));
              (var0 = 0);
            }
            (var4 <<= 14);
            if ((var1 < 0))
            {
              (var4 -= (var15 * var1));
              (var1 = 0);
            }
            if ((((var0 != var1) && (var17 < var16)) || ((var0 == var1) && (var17 > var15))))
            {
              (var2 -= var1);
              (var1 -= var0);
              (var0 = this.rasterClipY[var0]);
              while (true)
              {
                (var1--);
                if ((var1 < 0))
                {
                  while (true)
                  {
                    (var2--);
                    if ((var2 < 0))
                    {
                      return;
                    }
                    this.method2778(graphicsPixels, var0, 0, 0, (var5 >> 14), (var4 >> 14), var6, var19);
                    (var5 += var17);
                    (var4 += var15);
                    (var6 += var20);
                    (var0 += graphicsPixelsWidth);
                  }
                }
                this.method2778(graphicsPixels, var0, 0, 0, (var5 >> 14), (var3 >> 14), var6, var19);
                (var5 += var17);
                (var3 += var16);
                (var6 += var20);
                (var0 += graphicsPixelsWidth);
              }
            }
            else
            {
              (var2 -= var1);
              (var1 -= var0);
              (var0 = this.rasterClipY[var0]);
              while (true)
              {
                (var1--);
                if ((var1 < 0))
                {
                  while (true)
                  {
                    (var2--);
                    if ((var2 < 0))
                    {
                      return;
                    }
                    this.method2778(graphicsPixels, var0, 0, 0, (var4 >> 14), (var5 >> 14), var6, var19);
                    (var5 += var17);
                    (var4 += var15);
                    (var6 += var20);
                    (var0 += graphicsPixelsWidth);
                  }
                }
                this.method2778(graphicsPixels, var0, 0, 0, (var3 >> 14), (var5 >> 14), var6, var19);
                (var5 += var17);
                (var3 += var16);
                (var6 += var20);
                (var0 += graphicsPixelsWidth);
              }
            }
          }
          else
          {
            (var4 = (var3 <<= 14));
            if ((var0 < 0))
            {
              (var4 -= (var0 * var17));
              (var3 -= (var0 * var16));
              (var6 -= (var0 * var20));
              (var0 = 0);
            }
            (var5 <<= 14);
            if ((var2 < 0))
            {
              (var5 -= (var15 * var2));
              (var2 = 0);
            }
            if ((((var0 != var2) && (var17 < var16)) || ((var0 == var2) && (var15 > var16))))
            {
              (var1 -= var2);
              (var2 -= var0);
              (var0 = this.rasterClipY[var0]);
              while (true)
              {
                (var2--);
                if ((var2 < 0))
                {
                  while (true)
                  {
                    (var1--);
                    if ((var1 < 0))
                    {
                      return;
                    }
                    this.method2778(graphicsPixels, var0, 0, 0, (var5 >> 14), (var3 >> 14), var6, var19);
                    (var5 += var15);
                    (var3 += var16);
                    (var6 += var20);
                    (var0 += graphicsPixelsWidth);
                  }
                }
                this.method2778(graphicsPixels, var0, 0, 0, (var4 >> 14), (var3 >> 14), var6, var19);
                (var4 += var17);
                (var3 += var16);
                (var6 += var20);
                (var0 += graphicsPixelsWidth);
              }
            }
            else
            {
              (var1 -= var2);
              (var2 -= var0);
              (var0 = this.rasterClipY[var0]);
              while (true)
              {
                (var2--);
                if ((var2 < 0))
                {
                  while (true)
                  {
                    (var1--);
                    if ((var1 < 0))
                    {
                      return;
                    }
                    this.method2778(graphicsPixels, var0, 0, 0, (var3 >> 14), (var5 >> 14), var6, var19);
                    (var5 += var15);
                    (var3 += var16);
                    (var6 += var20);
                    (var0 += graphicsPixelsWidth);
                  }
                }
                this.method2778(graphicsPixels, var0, 0, 0, (var3 >> 14), (var4 >> 14), var6, var19);
                (var4 += var17);
                (var3 += var16);
                (var6 += var20);
                (var0 += graphicsPixelsWidth);
              }
            }
          }
        }
      }
      else
      if ((var1 <= var2))
      {
        if ((var1 < this.Rasterizer3D_clipHeight))
        {
          if ((var2 > this.Rasterizer3D_clipHeight))
          {
            (var2 = this.Rasterizer3D_clipHeight);
          }
          if ((var0 > this.Rasterizer3D_clipHeight))
          {
            (var0 = this.Rasterizer3D_clipHeight);
          }
          (var7 = (var19 + ((var7 << 8) - (var19 * var4))));
          if ((var2 < var0))
          {
            (var3 = (var4 <<= 14));
            if ((var1 < 0))
            {
              (var3 -= (var16 * var1));
              (var4 -= (var15 * var1));
              (var7 -= (var20 * var1));
              (var1 = 0);
            }
            (var5 <<= 14);
            if ((var2 < 0))
            {
              (var5 -= (var17 * var2));
              (var2 = 0);
            }
            if ((((var2 != var1) && (var16 < var15)) || ((var2 == var1) && (var16 > var17))))
            {
              (var0 -= var2);
              (var2 -= var1);
              (var1 = this.rasterClipY[var1]);
              while (true)
              {
                (var2--);
                if ((var2 < 0))
                {
                  while (true)
                  {
                    (var0--);
                    if ((var0 < 0))
                    {
                      return;
                    }
                    this.method2778(graphicsPixels, var1, 0, 0, (var3 >> 14), (var5 >> 14), var7, var19);
                    (var3 += var16);
                    (var5 += var17);
                    (var7 += var20);
                    (var1 += graphicsPixelsWidth);
                  }
                }
                this.method2778(graphicsPixels, var1, 0, 0, (var3 >> 14), (var4 >> 14), var7, var19);
                (var3 += var16);
                (var4 += var15);
                (var7 += var20);
                (var1 += graphicsPixelsWidth);
              }
            }
            else
            {
              (var0 -= var2);
              (var2 -= var1);
              (var1 = this.rasterClipY[var1]);
              while (true)
              {
                (var2--);
                if ((var2 < 0))
                {
                  while (true)
                  {
                    (var0--);
                    if ((var0 < 0))
                    {
                      return;
                    }
                    this.method2778(graphicsPixels, var1, 0, 0, (var5 >> 14), (var3 >> 14), var7, var19);
                    (var3 += var16);
                    (var5 += var17);
                    (var7 += var20);
                    (var1 += graphicsPixelsWidth);
                  }
                }
                this.method2778(graphicsPixels, var1, 0, 0, (var4 >> 14), (var3 >> 14), var7, var19);
                (var3 += var16);
                (var4 += var15);
                (var7 += var20);
                (var1 += graphicsPixelsWidth);
              }
            }
          }
          else
          {
            (var5 = (var4 <<= 14));
            if ((var1 < 0))
            {
              (var5 -= (var16 * var1));
              (var4 -= (var15 * var1));
              (var7 -= (var20 * var1));
              (var1 = 0);
            }
            (var3 <<= 14);
            if ((var0 < 0))
            {
              (var3 -= (var0 * var17));
              (var0 = 0);
            }
            if ((var16 < var15))
            {
              (var2 -= var0);
              (var0 -= var1);
              (var1 = this.rasterClipY[var1]);
              while (true)
              {
                (var0--);
                if ((var0 < 0))
                {
                  while (true)
                  {
                    (var2--);
                    if ((var2 < 0))
                    {
                      return;
                    }
                    this.method2778(graphicsPixels, var1, 0, 0, (var3 >> 14), (var4 >> 14), var7, var19);
                    (var3 += var17);
                    (var4 += var15);
                    (var7 += var20);
                    (var1 += graphicsPixelsWidth);
                  }
                }
                this.method2778(graphicsPixels, var1, 0, 0, (var5 >> 14), (var4 >> 14), var7, var19);
                (var5 += var16);
                (var4 += var15);
                (var7 += var20);
                (var1 += graphicsPixelsWidth);
              }
            }
            else
            {
              (var2 -= var0);
              (var0 -= var1);
              (var1 = this.rasterClipY[var1]);
              while (true)
              {
                (var0--);
                if ((var0 < 0))
                {
                  while (true)
                  {
                    (var2--);
                    if ((var2 < 0))
                    {
                      return;
                    }
                    this.method2778(graphicsPixels, var1, 0, 0, (var4 >> 14), (var3 >> 14), var7, var19);
                    (var3 += var17);
                    (var4 += var15);
                    (var7 += var20);
                    (var1 += graphicsPixelsWidth);
                  }
                }
                this.method2778(graphicsPixels, var1, 0, 0, (var4 >> 14), (var5 >> 14), var7, var19);
                (var5 += var16);
                (var4 += var15);
                (var7 += var20);
                (var1 += graphicsPixelsWidth);
              }
            }
          }
        }
      }
      else
      if ((var2 < this.Rasterizer3D_clipHeight))
      {
        if ((var0 > this.Rasterizer3D_clipHeight))
        {
          (var0 = this.Rasterizer3D_clipHeight);
        }
        if ((var1 > this.Rasterizer3D_clipHeight))
        {
          (var1 = this.Rasterizer3D_clipHeight);
        }
        (var8 = (var19 + ((var8 << 8) - (var5 * var19))));
        if ((var0 < var1))
        {
          (var4 = (var5 <<= 14));
          if ((var2 < 0))
          {
            (var4 -= (var15 * var2));
            (var5 -= (var17 * var2));
            (var8 -= (var20 * var2));
            (var2 = 0);
          }
          (var3 <<= 14);
          if ((var0 < 0))
          {
            (var3 -= (var0 * var16));
            (var0 = 0);
          }
          if ((var15 < var17))
          {
            (var1 -= var0);
            (var0 -= var2);
            (var2 = this.rasterClipY[var2]);
            while (true)
            {
              (var0--);
              if ((var0 < 0))
              {
                while (true)
                {
                  (var1--);
                  if ((var1 < 0))
                  {
                    return;
                  }
                  this.method2778(graphicsPixels, var2, 0, 0, (var4 >> 14), (var3 >> 14), var8, var19);
                  (var4 += var15);
                  (var3 += var16);
                  (var8 += var20);
                  (var2 += graphicsPixelsWidth);
                }
              }
              this.method2778(graphicsPixels, var2, 0, 0, (var4 >> 14), (var5 >> 14), var8, var19);
              (var4 += var15);
              (var5 += var17);
              (var8 += var20);
              (var2 += graphicsPixelsWidth);
            }
          }
          else
          {
            (var1 -= var0);
            (var0 -= var2);
            (var2 = this.rasterClipY[var2]);
            while (true)
            {
              (var0--);
              if ((var0 < 0))
              {
                while (true)
                {
                  (var1--);
                  if ((var1 < 0))
                  {
                    return;
                  }
                  this.method2778(graphicsPixels, var2, 0, 0, (var3 >> 14), (var4 >> 14), var8, var19);
                  (var4 += var15);
                  (var3 += var16);
                  (var8 += var20);
                  (var2 += graphicsPixelsWidth);
                }
              }
              this.method2778(graphicsPixels, var2, 0, 0, (var5 >> 14), (var4 >> 14), var8, var19);
              (var4 += var15);
              (var5 += var17);
              (var8 += var20);
              (var2 += graphicsPixelsWidth);
            }
          }
        }
        else
        {
          (var3 = (var5 <<= 14));
          if ((var2 < 0))
          {
            (var3 -= (var15 * var2));
            (var5 -= (var17 * var2));
            (var8 -= (var20 * var2));
            (var2 = 0);
          }
          (var4 <<= 14);
          if ((var1 < 0))
          {
            (var4 -= (var16 * var1));
            (var1 = 0);
          }
          if ((var15 < var17))
          {
            (var0 -= var1);
            (var1 -= var2);
            (var2 = this.rasterClipY[var2]);
            while (true)
            {
              (var1--);
              if ((var1 < 0))
              {
                while (true)
                {
                  (var0--);
                  if ((var0 < 0))
                  {
                    return;
                  }
                  this.method2778(graphicsPixels, var2, 0, 0, (var4 >> 14), (var5 >> 14), var8, var19);
                  (var4 += var16);
                  (var5 += var17);
                  (var8 += var20);
                  (var2 += graphicsPixelsWidth);
                }
              }
              this.method2778(graphicsPixels, var2, 0, 0, (var3 >> 14), (var5 >> 14), var8, var19);
              (var3 += var15);
              (var5 += var17);
              (var8 += var20);
              (var2 += graphicsPixelsWidth);
            }
          }
          else
          {
            (var0 -= var1);
            (var1 -= var2);
            (var2 = this.rasterClipY[var2]);
            while (true)
            {
              (var1--);
              if ((var1 < 0))
              {
                while (true)
                {
                  (var0--);
                  if ((var0 < 0))
                  {
                    return;
                  }
                  this.method2778(graphicsPixels, var2, 0, 0, (var5 >> 14), (var4 >> 14), var8, var19);
                  (var4 += var16);
                  (var5 += var17);
                  (var8 += var20);
                  (var2 += graphicsPixelsWidth);
                }
              }
              this.method2778(graphicsPixels, var2, 0, 0, (var5 >> 14), (var3 >> 14), var8, var19);
              (var3 += var15);
              (var5 += var17);
              (var8 += var20);
              (var2 += graphicsPixelsWidth);
            }
          }
        }
      }
    }
  }

  method2778(var0, var1, var2, var3, var4, var5, var6, var7) {
    if (this.rasterClipEnable)
    {
      if ((var5 > this.rasterClipX))
      {
        (var5 = this.rasterClipX);
      }
      if ((var4 < 0))
      {
        (var4 = 0);
      }
    }
    if ((var4 < var5))
    {
      (var1 += var4);
      (var6 += (var4 * var7));
      let var8;
      let var9;
      let var10;
      if (this.rasterGouraudLowRes)
      {
        (var3 = ((var5 - var4) >> 2));
        (var7 <<= 2);
        if ((this.rasterAlpha == 0))
        {
          if ((var3 > 0))
          {
            do
            {
              (var2 = this.colorPalette[(var6 >> 8)]);
              (var6 += var7);
              (var0[(var1++)] = var2);
              (var0[(var1++)] = var2);
              (var0[(var1++)] = var2);
              (var0[(var1++)] = var2);
              (var3--);
            }
            while ((var3 > 0));
          }
          (var3 = ((var5 - var4) & 3));
          if ((var3 > 0))
          {
            (var2 = this.colorPalette[(var6 >> 8)]);
            do
            {
              (var0[(var1++)] = var2);
              (var3--);
            }
            while ((var3 > 0));
          }
        }
        else
        {
          (var8 = this.rasterAlpha);
          (var9 = (256 - this.rasterAlpha));
          if ((var3 > 0))
          {
            do
            {
              (var2 = this.colorPalette[(var6 >> 8)]);
              (var6 += var7);
              (var2 = ((((var9 * (var2 & 65280)) >> 8) & 65280) + (((var9 * (var2 & 16711935)) >> 8) & 16711935)));
              (var10 = var0[var1]);
              (var0[(var1++)] = ((((((var10 & 16711935) * var8) >> 8) & 16711935) + var2) + (((var8 * (var10 & 65280)) >> 8) & 65280)));
              (var10 = var0[var1]);
              (var0[(var1++)] = ((((((var10 & 16711935) * var8) >> 8) & 16711935) + var2) + (((var8 * (var10 & 65280)) >> 8) & 65280)));
              (var10 = var0[var1]);
              (var0[(var1++)] = ((((((var10 & 16711935) * var8) >> 8) & 16711935) + var2) + (((var8 * (var10 & 65280)) >> 8) & 65280)));
              (var10 = var0[var1]);
              (var0[(var1++)] = ((((((var10 & 16711935) * var8) >> 8) & 16711935) + var2) + (((var8 * (var10 & 65280)) >> 8) & 65280)));
              (var3--);
            }
            while ((var3 > 0));
          }
          (var3 = ((var5 - var4) & 3));
          if ((var3 > 0))
          {
            (var2 = this.colorPalette[(var6 >> 8)]);
            (var2 = ((((var9 * (var2 & 65280)) >> 8) & 65280) + (((var9 * (var2 & 16711935)) >> 8) & 16711935)));
            do
            {
              (var10 = var0[var1]);
              (var0[(var1++)] = ((((((var10 & 16711935) * var8) >> 8) & 16711935) + var2) + (((var8 * (var10 & 65280)) >> 8) & 65280)));
              (var3--);
            }
            while ((var3 > 0));
          }
        }
      }
      else
      {
        (var3 = (var5 - var4));
        if ((this.rasterAlpha == 0))
        {
          do
          {
            (var0[(var1++)] = this.colorPalette[(var6 >> 8)]);
            (var6 += var7);
            (var3--);
          }
          while ((var3 > 0));
        }
        else
        {
          (var8 = this.rasterAlpha);
          (var9 = (256 - this.rasterAlpha));
          do
          {
            (var2 = this.colorPalette[(var6 >> 8)]);
            (var6 += var7);
            (var2 = ((((var9 * (var2 & 65280)) >> 8) & 65280) + (((var9 * (var2 & 16711935)) >> 8) & 16711935)));
            (var10 = var0[var1]);
            (var0[(var1++)] = ((((((var10 & 16711935) * var8) >> 8) & 16711935) + var2) + (((var8 * (var10 & 65280)) >> 8) & 65280)));
            (var3--);
          }
          while ((var3 > 0));
        }
      }
    }
  }

  rasterFlat(var0, var1, var2, var3, var4, var5, var6) {
    let var7 = 0;
    if ((var0 != var1))
    {
      (var7 = (Math.trunc(((var4 - var3) << 14) / (var1 - var0))));
    }
    let var8 = 0;
    if ((var2 != var1))
    {
      (var8 = (Math.trunc(((var5 - var4) << 14) / (var2 - var1))));
    }
    let var9 = 0;
    if ((var0 != var2))
    {
      (var9 = (Math.trunc(((var3 - var5) << 14) / (var0 - var2))));
    }
    if (((var0 <= var1) && (var0 <= var2)))
    {
      if ((var0 < this.Rasterizer3D_clipHeight))
      {
        if ((var1 > this.Rasterizer3D_clipHeight))
        {
          (var1 = this.Rasterizer3D_clipHeight);
        }
        if ((var2 > this.Rasterizer3D_clipHeight))
        {
          (var2 = this.Rasterizer3D_clipHeight);
        }
        if ((var1 < var2))
        {
          (var5 = (var3 <<= 14));
          if ((var0 < 0))
          {
            (var5 -= (var0 * var9));
            (var3 -= (var0 * var7));
            (var0 = 0);
          }
          (var4 <<= 14);
          if ((var1 < 0))
          {
            (var4 -= (var8 * var1));
            (var1 = 0);
          }
          if ((((var0 == var1) || (var9 >= var7)) && ((var0 != var1) || (var9 <= var8))))
          {
            (var2 -= var1);
            (var1 -= var0);
            (var0 = this.rasterClipY[var0]);
            while (true)
            {
              (var1--);
              if ((var1 < 0))
              {
                while (true)
                {
                  (var2--);
                  if ((var2 < 0))
                  {
                    return;
                  }
                  this.method2842(graphicsPixels, var0, var6, 0, (var4 >> 14), (var5 >> 14));
                  (var5 += var9);
                  (var4 += var8);
                  (var0 += graphicsPixelsWidth);
                }
              }
              this.method2842(graphicsPixels, var0, var6, 0, (var3 >> 14), (var5 >> 14));
              (var5 += var9);
              (var3 += var7);
              (var0 += graphicsPixelsWidth);
            }
          }
          else
          {
            (var2 -= var1);
            (var1 -= var0);
            (var0 = this.rasterClipY[var0]);
            while (true)
            {
              (var1--);
              if ((var1 < 0))
              {
                while (true)
                {
                  (var2--);
                  if ((var2 < 0))
                  {
                    return;
                  }
                  this.method2842(graphicsPixels, var0, var6, 0, (var5 >> 14), (var4 >> 14));
                  (var5 += var9);
                  (var4 += var8);
                  (var0 += graphicsPixelsWidth);
                }
              }
              this.method2842(graphicsPixels, var0, var6, 0, (var5 >> 14), (var3 >> 14));
              (var5 += var9);
              (var3 += var7);
              (var0 += graphicsPixelsWidth);
            }
          }
        }
        else
        {
          (var4 = (var3 <<= 14));
          if ((var0 < 0))
          {
            (var4 -= (var0 * var9));
            (var3 -= (var0 * var7));
            (var0 = 0);
          }
          (var5 <<= 14);
          if ((var2 < 0))
          {
            (var5 -= (var8 * var2));
            (var2 = 0);
          }
          if ((((var0 != var2) && (var9 < var7)) || ((var0 == var2) && (var8 > var7))))
          {
            (var1 -= var2);
            (var2 -= var0);
            (var0 = this.rasterClipY[var0]);
            while (true)
            {
              (var2--);
              if ((var2 < 0))
              {
                while (true)
                {
                  (var1--);
                  if ((var1 < 0))
                  {
                    return;
                  }
                  this.method2842(graphicsPixels, var0, var6, 0, (var5 >> 14), (var3 >> 14));
                  (var5 += var8);
                  (var3 += var7);
                  (var0 += graphicsPixelsWidth);
                }
              }
              this.method2842(graphicsPixels, var0, var6, 0, (var4 >> 14), (var3 >> 14));
              (var4 += var9);
              (var3 += var7);
              (var0 += graphicsPixelsWidth);
            }
          }
          else
          {
            (var1 -= var2);
            (var2 -= var0);
            (var0 = this.rasterClipY[var0]);
            while (true)
            {
              (var2--);
              if ((var2 < 0))
              {
                while (true)
                {
                  (var1--);
                  if ((var1 < 0))
                  {
                    return;
                  }
                  this.method2842(graphicsPixels, var0, var6, 0, (var3 >> 14), (var5 >> 14));
                  (var5 += var8);
                  (var3 += var7);
                  (var0 += graphicsPixelsWidth);
                }
              }
              this.method2842(graphicsPixels, var0, var6, 0, (var3 >> 14), (var4 >> 14));
              (var4 += var9);
              (var3 += var7);
              (var0 += graphicsPixelsWidth);
            }
          }
        }
      }
    }
    else
    if ((var1 <= var2))
    {
      if ((var1 < this.Rasterizer3D_clipHeight))
      {
        if ((var2 > this.Rasterizer3D_clipHeight))
        {
          (var2 = this.Rasterizer3D_clipHeight);
        }
        if ((var0 > this.Rasterizer3D_clipHeight))
        {
          (var0 = this.Rasterizer3D_clipHeight);
        }
        if ((var2 < var0))
        {
          (var3 = (var4 <<= 14));
          if ((var1 < 0))
          {
            (var3 -= (var7 * var1));
            (var4 -= (var8 * var1));
            (var1 = 0);
          }
          (var5 <<= 14);
          if ((var2 < 0))
          {
            (var5 -= (var9 * var2));
            (var2 = 0);
          }
          if ((((var2 == var1) || (var7 >= var8)) && ((var2 != var1) || (var7 <= var9))))
          {
            (var0 -= var2);
            (var2 -= var1);
            (var1 = this.rasterClipY[var1]);
            while (true)
            {
              (var2--);
              if ((var2 < 0))
              {
                while (true)
                {
                  (var0--);
                  if ((var0 < 0))
                  {
                    return;
                  }
                  this.method2842(graphicsPixels, var1, var6, 0, (var5 >> 14), (var3 >> 14));
                  (var3 += var7);
                  (var5 += var9);
                  (var1 += graphicsPixelsWidth);
                }
              }
              this.method2842(graphicsPixels, var1, var6, 0, (var4 >> 14), (var3 >> 14));
              (var3 += var7);
              (var4 += var8);
              (var1 += graphicsPixelsWidth);
            }
          }
          else
          {
            (var0 -= var2);
            (var2 -= var1);
            (var1 = this.rasterClipY[var1]);
            while (true)
            {
              (var2--);
              if ((var2 < 0))
              {
                while (true)
                {
                  (var0--);
                  if ((var0 < 0))
                  {
                    return;
                  }
                  this.method2842(graphicsPixels, var1, var6, 0, (var3 >> 14), (var5 >> 14));
                  (var3 += var7);
                  (var5 += var9);
                  (var1 += graphicsPixelsWidth);
                }
              }
              this.method2842(graphicsPixels, var1, var6, 0, (var3 >> 14), (var4 >> 14));
              (var3 += var7);
              (var4 += var8);
              (var1 += graphicsPixelsWidth);
            }
          }
        }
        else
        {
          (var5 = (var4 <<= 14));
          if ((var1 < 0))
          {
            (var5 -= (var7 * var1));
            (var4 -= (var8 * var1));
            (var1 = 0);
          }
          (var3 <<= 14);
          if ((var0 < 0))
          {
            (var3 -= (var0 * var9));
            (var0 = 0);
          }
          if ((var7 < var8))
          {
            (var2 -= var0);
            (var0 -= var1);
            (var1 = this.rasterClipY[var1]);
            while (true)
            {
              (var0--);
              if ((var0 < 0))
              {
                while (true)
                {
                  (var2--);
                  if ((var2 < 0))
                  {
                    return;
                  }
                  this.method2842(graphicsPixels, var1, var6, 0, (var3 >> 14), (var4 >> 14));
                  (var3 += var9);
                  (var4 += var8);
                  (var1 += graphicsPixelsWidth);
                }
              }
              this.method2842(graphicsPixels, var1, var6, 0, (var5 >> 14), (var4 >> 14));
              (var5 += var7);
              (var4 += var8);
              (var1 += graphicsPixelsWidth);
            }
          }
          else
          {
            (var2 -= var0);
            (var0 -= var1);
            (var1 = this.rasterClipY[var1]);
            while (true)
            {
              (var0--);
              if ((var0 < 0))
              {
                while (true)
                {
                  (var2--);
                  if ((var2 < 0))
                  {
                    return;
                  }
                  this.method2842(graphicsPixels, var1, var6, 0, (var4 >> 14), (var3 >> 14));
                  (var3 += var9);
                  (var4 += var8);
                  (var1 += graphicsPixelsWidth);
                }
              }
              this.method2842(graphicsPixels, var1, var6, 0, (var4 >> 14), (var5 >> 14));
              (var5 += var7);
              (var4 += var8);
              (var1 += graphicsPixelsWidth);
            }
          }
        }
      }
    }
    else
    if ((var2 < this.Rasterizer3D_clipHeight))
    {
      if ((var0 > this.Rasterizer3D_clipHeight))
      {
        (var0 = this.Rasterizer3D_clipHeight);
      }
      if ((var1 > this.Rasterizer3D_clipHeight))
      {
        (var1 = this.Rasterizer3D_clipHeight);
      }
      if ((var0 < var1))
      {
        (var4 = (var5 <<= 14));
        if ((var2 < 0))
        {
          (var4 -= (var8 * var2));
          (var5 -= (var9 * var2));
          (var2 = 0);
        }
        (var3 <<= 14);
        if ((var0 < 0))
        {
          (var3 -= (var0 * var7));
          (var0 = 0);
        }
        if ((var8 < var9))
        {
          (var1 -= var0);
          (var0 -= var2);
          (var2 = this.rasterClipY[var2]);
          while (true)
          {
            (var0--);
            if ((var0 < 0))
            {
              while (true)
              {
                (var1--);
                if ((var1 < 0))
                {
                  return;
                }
                this.method2842(graphicsPixels, var2, var6, 0, (var4 >> 14), (var3 >> 14));
                (var4 += var8);
                (var3 += var7);
                (var2 += graphicsPixelsWidth);
              }
            }
            this.method2842(graphicsPixels, var2, var6, 0, (var4 >> 14), (var5 >> 14));
            (var4 += var8);
            (var5 += var9);
            (var2 += graphicsPixelsWidth);
          }
        }
        else
        {
          (var1 -= var0);
          (var0 -= var2);
          (var2 = this.rasterClipY[var2]);
          while (true)
          {
            (var0--);
            if ((var0 < 0))
            {
              while (true)
              {
                (var1--);
                if ((var1 < 0))
                {
                  return;
                }
                this.method2842(graphicsPixels, var2, var6, 0, (var3 >> 14), (var4 >> 14));
                (var4 += var8);
                (var3 += var7);
                (var2 += graphicsPixelsWidth);
              }
            }
            this.method2842(graphicsPixels, var2, var6, 0, (var5 >> 14), (var4 >> 14));
            (var4 += var8);
            (var5 += var9);
            (var2 += graphicsPixelsWidth);
          }
        }
      }
      else
      {
        (var3 = (var5 <<= 14));
        if ((var2 < 0))
        {
          (var3 -= (var8 * var2));
          (var5 -= (var9 * var2));
          (var2 = 0);
        }
        (var4 <<= 14);
        if ((var1 < 0))
        {
          (var4 -= (var7 * var1));
          (var1 = 0);
        }
        if ((var8 < var9))
        {
          (var0 -= var1);
          (var1 -= var2);
          (var2 = this.rasterClipY[var2]);
          while (true)
          {
            (var1--);
            if ((var1 < 0))
            {
              while (true)
              {
                (var0--);
                if ((var0 < 0))
                {
                  return;
                }
                this.method2842(graphicsPixels, var2, var6, 0, (var4 >> 14), (var5 >> 14));
                (var4 += var7);
                (var5 += var9);
                (var2 += graphicsPixelsWidth);
              }
            }
            this.method2842(graphicsPixels, var2, var6, 0, (var3 >> 14), (var5 >> 14));
            (var3 += var8);
            (var5 += var9);
            (var2 += graphicsPixelsWidth);
          }
        }
        else
        {
          (var0 -= var1);
          (var1 -= var2);
          (var2 = this.rasterClipY[var2]);
          while (true)
          {
            (var1--);
            if ((var1 < 0))
            {
              while (true)
              {
                (var0--);
                if ((var0 < 0))
                {
                  return;
                }
                this.method2842(graphicsPixels, var2, var6, 0, (var5 >> 14), (var4 >> 14));
                (var4 += var7);
                (var5 += var9);
                (var2 += graphicsPixelsWidth);
              }
            }
            this.method2842(graphicsPixels, var2, var6, 0, (var5 >> 14), (var3 >> 14));
            (var3 += var8);
            (var5 += var9);
            (var2 += graphicsPixelsWidth);
          }
        }
      }
    }
  }

  method2842(var0, var1, var2, var3, var4, var5) {
    if (this.rasterClipEnable)
    {
      if ((var5 > this.rasterClipX))
      {
        (var5 = this.rasterClipX);
      }
      if ((var4 < 0))
      {
        (var4 = 0);
      }
    }
    if ((var4 < var5))
    {
      (var1 += var4);
      (var3 = ((var5 - var4) >> 2));
      if ((this.rasterAlpha != 0))
      {
        if ((this.rasterAlpha == 254))
        {
          while (true)
          {
            (var3--);
            if ((var3 < 0))
            {
              (var3 = ((var5 - var4) & 3));
              while (true)
              {
                (var3--);
                if ((var3 < 0))
                {
                  return;
                }
                (var0[(var1++)] = var0[var1]);
              }
            }
            (var0[(var1++)] = var0[var1]);
            (var0[(var1++)] = var0[var1]);
            (var0[(var1++)] = var0[var1]);
            (var0[(var1++)] = var0[var1]);
          }
        }
        else
        {
          let var6 = this.rasterAlpha;
          let var7 = (256 - this.rasterAlpha);
          (var2 = ((((var7 * (var2 & 65280)) >> 8) & 65280) + (((var7 * (var2 & 16711935)) >> 8) & 16711935)));
          while (true)
          {
            (var3--);
            let var8;
            if ((var3 < 0))
            {
              (var3 = ((var5 - var4) & 3));
              while (true)
              {
                (var3--);
                if ((var3 < 0))
                {
                  return;
                }
                (var8 = var0[var1]);
                (var0[(var1++)] = ((((((var8 & 16711935) * var6) >> 8) & 16711935) + var2) + (((var6 * (var8 & 65280)) >> 8) & 65280)));
              }
            }
            (var8 = var0[var1]);
            (var0[(var1++)] = ((((((var8 & 16711935) * var6) >> 8) & 16711935) + var2) + (((var6 * (var8 & 65280)) >> 8) & 65280)));
            (var8 = var0[var1]);
            (var0[(var1++)] = ((((((var8 & 16711935) * var6) >> 8) & 16711935) + var2) + (((var6 * (var8 & 65280)) >> 8) & 65280)));
            (var8 = var0[var1]);
            (var0[(var1++)] = ((((((var8 & 16711935) * var6) >> 8) & 16711935) + var2) + (((var6 * (var8 & 65280)) >> 8) & 65280)));
            (var8 = var0[var1]);
            (var0[(var1++)] = ((((((var8 & 16711935) * var6) >> 8) & 16711935) + var2) + (((var6 * (var8 & 65280)) >> 8) & 65280)));
          }
        }
      }
      else
      {
        while (true)
        {
          (var3--);
          if ((var3 < 0))
          {
            (var3 = ((var5 - var4) & 3));
            while (true)
            {
              (var3--);
              if ((var3 < 0))
              {
                return;
              }
              (var0[(var1++)] = var2);
            }
          }
          (var0[(var1++)] = var2);
          (var0[(var1++)] = var2);
          (var0[(var1++)] = var2);
          (var0[(var1++)] = var2);
        }
      }
    }
  }

  rasterTextureAffine(var0, var1, var2, var3, var4, var5, var6, var7, var8, var9, var10, var11, var12, var13, var14, var15, var16, var17, var18) {
    let var19 = this.textureProvider.load(var18);
    let var20;
    if ((var19 == null))
    {
      (var20 = this.textureProvider.getAverageTextureRGB(var18));
      this.rasterGouraud(var0, var1, var2, var3, var4, var5, Graphics3D.method2794(var20, var6), Graphics3D.method2794(var20, var7), Graphics3D.method2794(var20, var8));
    }
    else
    {
      (this.lowMem = this.textureProvider.vmethod3066(var18));
      (this.field1909 = this.textureProvider.vmethod3057(var18));
      (var20 = (var4 - var3));
      let var21 = (var1 - var0);
      let var22 = (var5 - var3);
      let var23 = (var2 - var0);
      let var24 = (var7 - var6);
      let var25 = (var8 - var6);
      let var26 = 0;
      if ((var0 != var1))
      {
        (var26 = (Math.trunc(((var4 - var3) << 14) / (var1 - var0))));
      }
      let var27 = 0;
      if ((var2 != var1))
      {
        (var27 = (Math.trunc(((var5 - var4) << 14) / (var2 - var1))));
      }
      let var28 = 0;
      if ((var0 != var2))
      {
        (var28 = (Math.trunc(((var3 - var5) << 14) / (var0 - var2))));
      }
      let var29 = ((var20 * var23) - (var22 * var21));
      if ((var29 != 0))
      {
        let var30 = (Math.trunc((((var24 * var23) - (var25 * var21)) << 9) / var29));
        let var31 = (Math.trunc((((var25 * var20) - (var24 * var22)) << 9) / var29));
        (var10 = (var9 - var10));
        (var13 = (var12 - var13));
        (var16 = (var15 - var16));
        (var11 -= var9);
        (var14 -= var12);
        (var17 -= var15);
        let var32 = (((var11 * var12) - (var9 * var14)) << 14);
        let var33 = (((Math.trunc(((((var15 * var14) - (var17 * var12)) << 3) << 14) / this.Rasterizer3D_zoom))) | 0);
        let var34 = (((Math.trunc((((var17 * var9) - (var11 * var15)) << 14) / this.Rasterizer3D_zoom))) | 0);
        let var35 = (((var10 * var12) - (var13 * var9)) << 14);
        let var36 = (((Math.trunc(((((var13 * var15) - (var16 * var12)) << 3) << 14) / this.Rasterizer3D_zoom))) | 0);
        let var37 = (((Math.trunc((((var16 * var9) - (var10 * var15)) << 14) / this.Rasterizer3D_zoom))) | 0);
        let var38 = (((var13 * var11) - (var10 * var14)) << 14);
        let var39 = (((Math.trunc(((((var16 * var14) - (var13 * var17)) << 3) << 14) / this.Rasterizer3D_zoom))) | 0);
        let var40 = (((Math.trunc((((var17 * var10) - (var11 * var16)) << 14) / this.Rasterizer3D_zoom))) | 0);
        let var41;
        if (((var0 <= var1) && (var0 <= var2)))
        {
          if ((var0 < this.Rasterizer3D_clipHeight))
          {
            if ((var1 > this.Rasterizer3D_clipHeight))
            {
              (var1 = this.Rasterizer3D_clipHeight);
            }
            if ((var2 > this.Rasterizer3D_clipHeight))
            {
              (var2 = this.Rasterizer3D_clipHeight);
            }
            (var6 = (var30 + ((var6 << 9) - (var3 * var30))));
            if ((var1 < var2))
            {
              (var5 = (var3 <<= 14));
              if ((var0 < 0))
              {
                (var5 -= (var0 * var28));
                (var3 -= (var0 * var26));
                (var6 -= (var0 * var31));
                (var0 = 0);
              }
              (var4 <<= 14);
              if ((var1 < 0))
              {
                (var4 -= (var27 * var1));
                (var1 = 0);
              }
              (var41 = (var0 - this.centerY));
              (var32 += (var34 * var41));
              (var35 += (var37 * var41));
              (var38 += (var40 * var41));
              if ((((var0 == var1) || (var28 >= var26)) && ((var0 != var1) || (var28 <= var27))))
              {
                (var2 -= var1);
                (var1 -= var0);
                (var0 = this.rasterClipY[var0]);
                while (true)
                {
                  (var1--);
                  if ((var1 < 0))
                  {
                    while (true)
                    {
                      (var2--);
                      if ((var2 < 0))
                      {
                        return;
                      }
                      this.method2791(graphicsPixels, var19, 0, 0, var0, (var4 >> 14), (var5 >> 14), var6, var30, var32, var35, var38, var33, var36, var39);
                      (var5 += var28);
                      (var4 += var27);
                      (var6 += var31);
                      (var0 += graphicsPixelsWidth);
                      (var32 += var34);
                      (var35 += var37);
                      (var38 += var40);
                    }
                  }
                  this.method2791(graphicsPixels, var19, 0, 0, var0, (var3 >> 14), (var5 >> 14), var6, var30, var32, var35, var38, var33, var36, var39);
                  (var5 += var28);
                  (var3 += var26);
                  (var6 += var31);
                  (var0 += graphicsPixelsWidth);
                  (var32 += var34);
                  (var35 += var37);
                  (var38 += var40);
                }
              }
              else
              {
                (var2 -= var1);
                (var1 -= var0);
                (var0 = this.rasterClipY[var0]);
                while (true)
                {
                  (var1--);
                  if ((var1 < 0))
                  {
                    while (true)
                    {
                      (var2--);
                      if ((var2 < 0))
                      {
                        return;
                      }
                      this.method2791(graphicsPixels, var19, 0, 0, var0, (var5 >> 14), (var4 >> 14), var6, var30, var32, var35, var38, var33, var36, var39);
                      (var5 += var28);
                      (var4 += var27);
                      (var6 += var31);
                      (var0 += graphicsPixelsWidth);
                      (var32 += var34);
                      (var35 += var37);
                      (var38 += var40);
                    }
                  }
                  this.method2791(graphicsPixels, var19, 0, 0, var0, (var5 >> 14), (var3 >> 14), var6, var30, var32, var35, var38, var33, var36, var39);
                  (var5 += var28);
                  (var3 += var26);
                  (var6 += var31);
                  (var0 += graphicsPixelsWidth);
                  (var32 += var34);
                  (var35 += var37);
                  (var38 += var40);
                }
              }
            }
            else
            {
              (var4 = (var3 <<= 14));
              if ((var0 < 0))
              {
                (var4 -= (var0 * var28));
                (var3 -= (var0 * var26));
                (var6 -= (var0 * var31));
                (var0 = 0);
              }
              (var5 <<= 14);
              if ((var2 < 0))
              {
                (var5 -= (var27 * var2));
                (var2 = 0);
              }
              (var41 = (var0 - this.centerY));
              (var32 += (var34 * var41));
              (var35 += (var37 * var41));
              (var38 += (var40 * var41));
              if ((((var0 != var2) && (var28 < var26)) || ((var0 == var2) && (var27 > var26))))
              {
                (var1 -= var2);
                (var2 -= var0);
                (var0 = this.rasterClipY[var0]);
                while (true)
                {
                  (var2--);
                  if ((var2 < 0))
                  {
                    while (true)
                    {
                      (var1--);
                      if ((var1 < 0))
                      {
                        return;
                      }
                      this.method2791(graphicsPixels, var19, 0, 0, var0, (var5 >> 14), (var3 >> 14), var6, var30, var32, var35, var38, var33, var36, var39);
                      (var5 += var27);
                      (var3 += var26);
                      (var6 += var31);
                      (var0 += graphicsPixelsWidth);
                      (var32 += var34);
                      (var35 += var37);
                      (var38 += var40);
                    }
                  }
                  this.method2791(graphicsPixels, var19, 0, 0, var0, (var4 >> 14), (var3 >> 14), var6, var30, var32, var35, var38, var33, var36, var39);
                  (var4 += var28);
                  (var3 += var26);
                  (var6 += var31);
                  (var0 += graphicsPixelsWidth);
                  (var32 += var34);
                  (var35 += var37);
                  (var38 += var40);
                }
              }
              else
              {
                (var1 -= var2);
                (var2 -= var0);
                (var0 = this.rasterClipY[var0]);
                while (true)
                {
                  (var2--);
                  if ((var2 < 0))
                  {
                    while (true)
                    {
                      (var1--);
                      if ((var1 < 0))
                      {
                        return;
                      }
                      this.method2791(graphicsPixels, var19, 0, 0, var0, (var3 >> 14), (var5 >> 14), var6, var30, var32, var35, var38, var33, var36, var39);
                      (var5 += var27);
                      (var3 += var26);
                      (var6 += var31);
                      (var0 += graphicsPixelsWidth);
                      (var32 += var34);
                      (var35 += var37);
                      (var38 += var40);
                    }
                  }
                  this.method2791(graphicsPixels, var19, 0, 0, var0, (var3 >> 14), (var4 >> 14), var6, var30, var32, var35, var38, var33, var36, var39);
                  (var4 += var28);
                  (var3 += var26);
                  (var6 += var31);
                  (var0 += graphicsPixelsWidth);
                  (var32 += var34);
                  (var35 += var37);
                  (var38 += var40);
                }
              }
            }
          }
        }
        else
        if ((var1 <= var2))
        {
          if ((var1 < this.Rasterizer3D_clipHeight))
          {
            if ((var2 > this.Rasterizer3D_clipHeight))
            {
              (var2 = this.Rasterizer3D_clipHeight);
            }
            if ((var0 > this.Rasterizer3D_clipHeight))
            {
              (var0 = this.Rasterizer3D_clipHeight);
            }
            (var7 = (var30 + ((var7 << 9) - (var30 * var4))));
            if ((var2 < var0))
            {
              (var3 = (var4 <<= 14));
              if ((var1 < 0))
              {
                (var3 -= (var26 * var1));
                (var4 -= (var27 * var1));
                (var7 -= (var31 * var1));
                (var1 = 0);
              }
              (var5 <<= 14);
              if ((var2 < 0))
              {
                (var5 -= (var28 * var2));
                (var2 = 0);
              }
              (var41 = (var1 - this.centerY));
              (var32 += (var34 * var41));
              (var35 += (var37 * var41));
              (var38 += (var40 * var41));
              if ((((var2 == var1) || (var26 >= var27)) && ((var2 != var1) || (var26 <= var28))))
              {
                (var0 -= var2);
                (var2 -= var1);
                (var1 = this.rasterClipY[var1]);
                while (true)
                {
                  (var2--);
                  if ((var2 < 0))
                  {
                    while (true)
                    {
                      (var0--);
                      if ((var0 < 0))
                      {
                        return;
                      }
                      this.method2791(graphicsPixels, var19, 0, 0, var1, (var5 >> 14), (var3 >> 14), var7, var30, var32, var35, var38, var33, var36, var39);
                      (var3 += var26);
                      (var5 += var28);
                      (var7 += var31);
                      (var1 += graphicsPixelsWidth);
                      (var32 += var34);
                      (var35 += var37);
                      (var38 += var40);
                    }
                  }
                  this.method2791(graphicsPixels, var19, 0, 0, var1, (var4 >> 14), (var3 >> 14), var7, var30, var32, var35, var38, var33, var36, var39);
                  (var3 += var26);
                  (var4 += var27);
                  (var7 += var31);
                  (var1 += graphicsPixelsWidth);
                  (var32 += var34);
                  (var35 += var37);
                  (var38 += var40);
                }
              }
              else
              {
                (var0 -= var2);
                (var2 -= var1);
                (var1 = this.rasterClipY[var1]);
                while (true)
                {
                  (var2--);
                  if ((var2 < 0))
                  {
                    while (true)
                    {
                      (var0--);
                      if ((var0 < 0))
                      {
                        return;
                      }
                      this.method2791(graphicsPixels, var19, 0, 0, var1, (var3 >> 14), (var5 >> 14), var7, var30, var32, var35, var38, var33, var36, var39);
                      (var3 += var26);
                      (var5 += var28);
                      (var7 += var31);
                      (var1 += graphicsPixelsWidth);
                      (var32 += var34);
                      (var35 += var37);
                      (var38 += var40);
                    }
                  }
                  this.method2791(graphicsPixels, var19, 0, 0, var1, (var3 >> 14), (var4 >> 14), var7, var30, var32, var35, var38, var33, var36, var39);
                  (var3 += var26);
                  (var4 += var27);
                  (var7 += var31);
                  (var1 += graphicsPixelsWidth);
                  (var32 += var34);
                  (var35 += var37);
                  (var38 += var40);
                }
              }
            }
            else
            {
              (var5 = (var4 <<= 14));
              if ((var1 < 0))
              {
                (var5 -= (var26 * var1));
                (var4 -= (var27 * var1));
                (var7 -= (var31 * var1));
                (var1 = 0);
              }
              (var3 <<= 14);
              if ((var0 < 0))
              {
                (var3 -= (var0 * var28));
                (var0 = 0);
              }
              (var41 = (var1 - this.centerY));
              (var32 += (var34 * var41));
              (var35 += (var37 * var41));
              (var38 += (var40 * var41));
              if ((var26 < var27))
              {
                (var2 -= var0);
                (var0 -= var1);
                (var1 = this.rasterClipY[var1]);
                while (true)
                {
                  (var0--);
                  if ((var0 < 0))
                  {
                    while (true)
                    {
                      (var2--);
                      if ((var2 < 0))
                      {
                        return;
                      }
                      this.method2791(graphicsPixels, var19, 0, 0, var1, (var3 >> 14), (var4 >> 14), var7, var30, var32, var35, var38, var33, var36, var39);
                      (var3 += var28);
                      (var4 += var27);
                      (var7 += var31);
                      (var1 += graphicsPixelsWidth);
                      (var32 += var34);
                      (var35 += var37);
                      (var38 += var40);
                    }
                  }
                  this.method2791(graphicsPixels, var19, 0, 0, var1, (var5 >> 14), (var4 >> 14), var7, var30, var32, var35, var38, var33, var36, var39);
                  (var5 += var26);
                  (var4 += var27);
                  (var7 += var31);
                  (var1 += graphicsPixelsWidth);
                  (var32 += var34);
                  (var35 += var37);
                  (var38 += var40);
                }
              }
              else
              {
                (var2 -= var0);
                (var0 -= var1);
                (var1 = this.rasterClipY[var1]);
                while (true)
                {
                  (var0--);
                  if ((var0 < 0))
                  {
                    while (true)
                    {
                      (var2--);
                      if ((var2 < 0))
                      {
                        return;
                      }
                      this.method2791(graphicsPixels, var19, 0, 0, var1, (var4 >> 14), (var3 >> 14), var7, var30, var32, var35, var38, var33, var36, var39);
                      (var3 += var28);
                      (var4 += var27);
                      (var7 += var31);
                      (var1 += graphicsPixelsWidth);
                      (var32 += var34);
                      (var35 += var37);
                      (var38 += var40);
                    }
                  }
                  this.method2791(graphicsPixels, var19, 0, 0, var1, (var4 >> 14), (var5 >> 14), var7, var30, var32, var35, var38, var33, var36, var39);
                  (var5 += var26);
                  (var4 += var27);
                  (var7 += var31);
                  (var1 += graphicsPixelsWidth);
                  (var32 += var34);
                  (var35 += var37);
                  (var38 += var40);
                }
              }
            }
          }
        }
        else
        if ((var2 < this.Rasterizer3D_clipHeight))
        {
          if ((var0 > this.Rasterizer3D_clipHeight))
          {
            (var0 = this.Rasterizer3D_clipHeight);
          }
          if ((var1 > this.Rasterizer3D_clipHeight))
          {
            (var1 = this.Rasterizer3D_clipHeight);
          }
          (var8 = (((var8 << 9) - (var5 * var30)) + var30));
          if ((var0 < var1))
          {
            (var4 = (var5 <<= 14));
            if ((var2 < 0))
            {
              (var4 -= (var27 * var2));
              (var5 -= (var28 * var2));
              (var8 -= (var31 * var2));
              (var2 = 0);
            }
            (var3 <<= 14);
            if ((var0 < 0))
            {
              (var3 -= (var0 * var26));
              (var0 = 0);
            }
            (var41 = (var2 - this.centerY));
            (var32 += (var34 * var41));
            (var35 += (var37 * var41));
            (var38 += (var40 * var41));
            if ((var27 < var28))
            {
              (var1 -= var0);
              (var0 -= var2);
              (var2 = this.rasterClipY[var2]);
              while (true)
              {
                (var0--);
                if ((var0 < 0))
                {
                  while (true)
                  {
                    (var1--);
                    if ((var1 < 0))
                    {
                      return;
                    }
                    this.method2791(graphicsPixels, var19, 0, 0, var2, (var4 >> 14), (var3 >> 14), var8, var30, var32, var35, var38, var33, var36, var39);
                    (var4 += var27);
                    (var3 += var26);
                    (var8 += var31);
                    (var2 += graphicsPixelsWidth);
                    (var32 += var34);
                    (var35 += var37);
                    (var38 += var40);
                  }
                }
                this.method2791(graphicsPixels, var19, 0, 0, var2, (var4 >> 14), (var5 >> 14), var8, var30, var32, var35, var38, var33, var36, var39);
                (var4 += var27);
                (var5 += var28);
                (var8 += var31);
                (var2 += graphicsPixelsWidth);
                (var32 += var34);
                (var35 += var37);
                (var38 += var40);
              }
            }
            else
            {
              (var1 -= var0);
              (var0 -= var2);
              (var2 = this.rasterClipY[var2]);
              while (true)
              {
                (var0--);
                if ((var0 < 0))
                {
                  while (true)
                  {
                    (var1--);
                    if ((var1 < 0))
                    {
                      return;
                    }
                    this.method2791(graphicsPixels, var19, 0, 0, var2, (var3 >> 14), (var4 >> 14), var8, var30, var32, var35, var38, var33, var36, var39);
                    (var4 += var27);
                    (var3 += var26);
                    (var8 += var31);
                    (var2 += graphicsPixelsWidth);
                    (var32 += var34);
                    (var35 += var37);
                    (var38 += var40);
                  }
                }
                this.method2791(graphicsPixels, var19, 0, 0, var2, (var5 >> 14), (var4 >> 14), var8, var30, var32, var35, var38, var33, var36, var39);
                (var4 += var27);
                (var5 += var28);
                (var8 += var31);
                (var2 += graphicsPixelsWidth);
                (var32 += var34);
                (var35 += var37);
                (var38 += var40);
              }
            }
          }
          else
          {
            (var3 = (var5 <<= 14));
            if ((var2 < 0))
            {
              (var3 -= (var27 * var2));
              (var5 -= (var28 * var2));
              (var8 -= (var31 * var2));
              (var2 = 0);
            }
            (var4 <<= 14);
            if ((var1 < 0))
            {
              (var4 -= (var26 * var1));
              (var1 = 0);
            }
            (var41 = (var2 - this.centerY));
            (var32 += (var34 * var41));
            (var35 += (var37 * var41));
            (var38 += (var40 * var41));
            if ((var27 < var28))
            {
              (var0 -= var1);
              (var1 -= var2);
              (var2 = this.rasterClipY[var2]);
              while (true)
              {
                (var1--);
                if ((var1 < 0))
                {
                  while (true)
                  {
                    (var0--);
                    if ((var0 < 0))
                    {
                      return;
                    }
                    this.method2791(graphicsPixels, var19, 0, 0, var2, (var4 >> 14), (var5 >> 14), var8, var30, var32, var35, var38, var33, var36, var39);
                    (var4 += var26);
                    (var5 += var28);
                    (var8 += var31);
                    (var2 += graphicsPixelsWidth);
                    (var32 += var34);
                    (var35 += var37);
                    (var38 += var40);
                  }
                }
                this.method2791(graphicsPixels, var19, 0, 0, var2, (var3 >> 14), (var5 >> 14), var8, var30, var32, var35, var38, var33, var36, var39);
                (var3 += var27);
                (var5 += var28);
                (var8 += var31);
                (var2 += graphicsPixelsWidth);
                (var32 += var34);
                (var35 += var37);
                (var38 += var40);
              }
            }
            else
            {
              (var0 -= var1);
              (var1 -= var2);
              (var2 = this.rasterClipY[var2]);
              while (true)
              {
                (var1--);
                if ((var1 < 0))
                {
                  while (true)
                  {
                    (var0--);
                    if ((var0 < 0))
                    {
                      return;
                    }
                    this.method2791(graphicsPixels, var19, 0, 0, var2, (var5 >> 14), (var4 >> 14), var8, var30, var32, var35, var38, var33, var36, var39);
                    (var4 += var26);
                    (var5 += var28);
                    (var8 += var31);
                    (var2 += graphicsPixelsWidth);
                    (var32 += var34);
                    (var35 += var37);
                    (var38 += var40);
                  }
                }
                this.method2791(graphicsPixels, var19, 0, 0, var2, (var5 >> 14), (var3 >> 14), var8, var30, var32, var35, var38, var33, var36, var39);
                (var3 += var27);
                (var5 += var28);
                (var8 += var31);
                (var2 += graphicsPixelsWidth);
                (var32 += var34);
                (var35 += var37);
                (var38 += var40);
              }
            }
          }
        }
      }
    }
  }

  method2791(var0, var1, var2, var3, var4, var5, var6, var7, var8, var9, var10, var11, var12, var13, var14) {
    if (this.rasterClipEnable)
    {
      if ((var6 > this.rasterClipX))
      {
        (var6 = this.rasterClipX);
      }
      if ((var5 < 0))
      {
        (var5 = 0);
      }
    }
    if ((var5 < var6))
    {
      (var4 += var5);
      (var7 += (var5 * var8));
      let var17 = (var6 - var5);
      let var15;
      let var16;
      let var10000;
      let var18;
      let var19;
      let var20;
      let var21;
      let var22;
      let var23;
      if (this.lowMem)
      {
        (var23 = (var5 - this.centerX));
        (var9 += (var23 * (var12 >> 3)));
        (var10 += ((var13 >> 3) * var23));
        (var11 += (var23 * (var14 >> 3)));
        (var22 = (var11 >> 12));
        if ((var22 != 0))
        {
          (var18 = (Math.trunc(var9 / var22)));
          (var19 = (Math.trunc(var10 / var22)));
          if ((var18 < 0))
          {
            (var18 = 0);
          }
          else
          if ((var18 > 4032))
          {
            (var18 = 4032);
          }
        }
        else
        {
          (var18 = 0);
          (var19 = 0);
        }
        (var9 += var12);
        (var10 += var13);
        (var11 += var14);
        (var22 = (var11 >> 12));
        if ((var22 != 0))
        {
          (var20 = (Math.trunc(var9 / var22)));
          (var21 = (Math.trunc(var10 / var22)));
          if ((var20 < 0))
          {
            (var20 = 0);
          }
          else
          if ((var20 > 4032))
          {
            (var20 = 4032);
          }
        }
        else
        {
          (var20 = 0);
          (var21 = 0);
        }
        (var2 = ((var18 << 20) + var19));
        (var16 = (((var21 - var19) >> 3) + (((var20 - var18) >> 3) << 20)));
        (var17 >>= 3);
        (var8 <<= 3);
        (var15 = (var7 >> 8));
        if (this.field1909)
        {
          if ((var17 > 0))
          {
            do
            {
              (var3 = var1[((var2 >>> 26) + (var2 & 4032))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 >>> 26) + (var2 & 4032))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 >>> 26) + (var2 & 4032))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 >>> 26) + (var2 & 4032))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 >>> 26) + (var2 & 4032))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 >>> 26) + (var2 & 4032))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 >>> 26) + (var2 & 4032))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 >>> 26) + (var2 & 4032))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var10000 = (var16 + var2));
              (var18 = var20);
              (var19 = var21);
              (var9 += var12);
              (var10 += var13);
              (var11 += var14);
              (var22 = (var11 >> 12));
              if ((var22 != 0))
              {
                (var20 = (Math.trunc(var9 / var22)));
                (var21 = (Math.trunc(var10 / var22)));
                if ((var20 < 0))
                {
                  (var20 = 0);
                }
                else
                if ((var20 > 4032))
                {
                  (var20 = 4032);
                }
              }
              else
              {
                (var20 = 0);
                (var21 = 0);
              }
              (var2 = ((var18 << 20) + var19));
              (var16 = (((var21 - var19) >> 3) + (((var20 - var18) >> 3) << 20)));
              (var7 += var8);
              (var15 = (var7 >> 8));
              (var17--);
            }
            while ((var17 > 0));
          }
          (var17 = ((var6 - var5) & 7));
          if ((var17 > 0))
          {
            do
            {
              (var3 = var1[((var2 >>> 26) + (var2 & 4032))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var17--);
            }
            while ((var17 > 0));
          }
        }
        else
        {
          if ((var17 > 0))
          {
            do
            {
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var10000 = (var16 + var2));
              (var18 = var20);
              (var19 = var21);
              (var9 += var12);
              (var10 += var13);
              (var11 += var14);
              (var22 = (var11 >> 12));
              if ((var22 != 0))
              {
                (var20 = (Math.trunc(var9 / var22)));
                (var21 = (Math.trunc(var10 / var22)));
                if ((var20 < 0))
                {
                  (var20 = 0);
                }
                else
                if ((var20 > 4032))
                {
                  (var20 = 4032);
                }
              }
              else
              {
                (var20 = 0);
                (var21 = 0);
              }
              (var2 = ((var18 << 20) + var19));
              (var16 = (((var21 - var19) >> 3) + (((var20 - var18) >> 3) << 20)));
              (var7 += var8);
              (var15 = (var7 >> 8));
              (var17--);
            }
            while ((var17 > 0));
          }
          (var17 = ((var6 - var5) & 7));
          if ((var17 > 0))
          {
            do
            {
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              (var17--);
            }
            while ((var17 > 0));
          }
        }
      }
      else
      {
        (var23 = (var5 - this.centerX));
        (var9 += (var23 * (var12 >> 3)));
        (var10 += ((var13 >> 3) * var23));
        (var11 += (var23 * (var14 >> 3)));
        (var22 = (var11 >> 14));
        if ((var22 != 0))
        {
          (var18 = (Math.trunc(var9 / var22)));
          (var19 = (Math.trunc(var10 / var22)));
          if ((var18 < 0))
          {
            (var18 = 0);
          }
          else
          if ((var18 > 16256))
          {
            (var18 = 16256);
          }
        }
        else
        {
          (var18 = 0);
          (var19 = 0);
        }
        (var9 += var12);
        (var10 += var13);
        (var11 += var14);
        (var22 = (var11 >> 14));
        if ((var22 != 0))
        {
          (var20 = (Math.trunc(var9 / var22)));
          (var21 = (Math.trunc(var10 / var22)));
          if ((var20 < 0))
          {
            (var20 = 0);
          }
          else
          if ((var20 > 16256))
          {
            (var20 = 16256);
          }
        }
        else
        {
          (var20 = 0);
          (var21 = 0);
        }
        (var2 = ((var18 << 18) + var19));
        (var16 = (((var21 - var19) >> 3) + (((var20 - var18) >> 3) << 18)));
        (var17 >>= 3);
        (var8 <<= 3);
        (var15 = (var7 >> 8));
        if (this.field1909)
        {
          if ((var17 > 0))
          {
            do
            {
              (var3 = var1[((var2 & 16256) + (var2 >>> 25))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 & 16256) + (var2 >>> 25))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 & 16256) + (var2 >>> 25))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 & 16256) + (var2 >>> 25))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 & 16256) + (var2 >>> 25))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 & 16256) + (var2 >>> 25))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 & 16256) + (var2 >>> 25))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var3 = var1[((var2 & 16256) + (var2 >>> 25))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var10000 = (var16 + var2));
              (var18 = var20);
              (var19 = var21);
              (var9 += var12);
              (var10 += var13);
              (var11 += var14);
              (var22 = (var11 >> 14));
              if ((var22 != 0))
              {
                (var20 = (Math.trunc(var9 / var22)));
                (var21 = (Math.trunc(var10 / var22)));
                if ((var20 < 0))
                {
                  (var20 = 0);
                }
                else
                if ((var20 > 16256))
                {
                  (var20 = 16256);
                }
              }
              else
              {
                (var20 = 0);
                (var21 = 0);
              }
              (var2 = ((var18 << 18) + var19));
              (var16 = (((var21 - var19) >> 3) + (((var20 - var18) >> 3) << 18)));
              (var7 += var8);
              (var15 = (var7 >> 8));
              (var17--);
            }
            while ((var17 > 0));
          }
          (var17 = ((var6 - var5) & 7));
          if ((var17 > 0))
          {
            do
            {
              (var3 = var1[((var2 & 16256) + (var2 >>> 25))]);
              (var0[(var4++)] = ((((var15 * (var3 & 65280)) & 16711680) + (((var3 & 16711935) * var15) & (-16711936))) >> 8));
              (var2 += var16);
              (var17--);
            }
            while ((var17 > 0));
          }
        }
        else
        {
          if ((var17 > 0))
          {
            do
            {
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              /* unhandled stmt postinc */;
              var4;
              (var10000 = (var16 + var2));
              (var18 = var20);
              (var19 = var21);
              (var9 += var12);
              (var10 += var13);
              (var11 += var14);
              (var22 = (var11 >> 14));
              if ((var22 != 0))
              {
                (var20 = (Math.trunc(var9 / var22)));
                (var21 = (Math.trunc(var10 / var22)));
                if ((var20 < 0))
                {
                  (var20 = 0);
                }
                else
                if ((var20 > 16256))
                {
                  (var20 = 16256);
                }
              }
              else
              {
                (var20 = 0);
                (var21 = 0);
              }
              (var2 = ((var18 << 18) + var19));
              (var16 = (((var21 - var19) >> 3) + (((var20 - var18) >> 3) << 18)));
              (var7 += var8);
              (var15 = (var7 >> 8));
              (var17--);
            }
            while ((var17 > 0));
          }
          (var17 = ((var6 - var5) & 7));
          if ((var17 > 0))
          {
            do
            {
              /* unhandled stmt postinc */;
              var4;
              (var2 += var16);
              (var17--);
            }
            while ((var17 > 0));
          }
        }
      }
    }
  }

  static method2794(var0, var1) {
    Graphics3D.__clinit();
    (var1 = (((var0 & 127) * var1) >> 7));
    if ((var1 < 2))
    {
      (var1 = 2);
    }
    else
    if ((var1 > 126))
    {
      (var1 = 126);
    }
    return ((var0 & 65408) + var1);
  }

}

