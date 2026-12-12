import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { JagexColor } from './JagexColor.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class JagexColorTest {
  static __f_BRIGHTNESS_LEVELS_done = false;
  static get BRIGHTNESS_LEVELS() {
    if (!JagexColorTest.__f_BRIGHTNESS_LEVELS_done) { JagexColorTest.__f_BRIGHTNESS_LEVELS_done = true; JagexColorTest.__f_BRIGHTNESS_LEVELS = [JagexColor.BRIGHTNESS_MIN, JagexColor.BRIGHTNESS_LOW, JagexColor.BRIGHTNESS_HIGH, JagexColor.BRIGHTNESS_MAX]; }
    return JagexColorTest.__f_BRIGHTNESS_LEVELS;
  }
  static set BRIGHTNESS_LEVELS(v) { JagexColorTest.__f_BRIGHTNESS_LEVELS = v; JagexColorTest.__f_BRIGHTNESS_LEVELS_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (JagexColorTest.__clinitDone) return;
    JagexColorTest.__clinitDone = true;
  }

  static computeColorTable(brightness, min, max) {
    JagexColorTest.__clinit();
    let colorPalette = new Int32Array(65536);
    let var4 = (min * 128);
    for (let var5 = min; (var5 < max); (var5++))
    {
      let var6 = (((var5 >> 3) / 64) + 0.0078125);
      let var8 = (((var5 & 7) / 8) + 0.0625);
      for (let var10 = 0; (var10 < 128); (var10++))
      {
        let var11 = (var10 / 128);
        let var13 = var11;
        let var15 = var11;
        let var17 = var11;
        if ((var8 != 0))
        {
          let var19;
          if ((var11 < 0.5))
          {
            (var19 = (var11 * (1 + var8)));
          }
          else
          {
            (var19 = ((var11 + var8) - (var11 * var8)));
          }
          let var21 = ((2 * var11) - var19);
          let var23 = (var6 + 0.3333333333333333);
          if ((var23 > 1))
          {
            (var23--);
          }
          let var27 = (var6 - 0.3333333333333333);
          if ((var27 < 0))
          {
            (var27++);
          }
          if (((6 * var23) < 1))
          {
            (var13 = (var21 + (((var19 - var21) * 6) * var23)));
          }
          else
          if (((2 * var23) < 1))
          {
            (var13 = var19);
          }
          else
          if (((3 * var23) < 2))
          {
            (var13 = (var21 + (((var19 - var21) * (0.6666666666666666 - var23)) * 6)));
          }
          else
          {
            (var13 = var21);
          }
          if (((6 * var6) < 1))
          {
            (var15 = (var21 + (((var19 - var21) * 6) * var6)));
          }
          else
          if (((2 * var6) < 1))
          {
            (var15 = var19);
          }
          else
          if (((3 * var6) < 2))
          {
            (var15 = (var21 + (((var19 - var21) * (0.6666666666666666 - var6)) * 6)));
          }
          else
          {
            (var15 = var21);
          }
          if (((6 * var27) < 1))
          {
            (var17 = (var21 + (((var19 - var21) * 6) * var27)));
          }
          else
          if (((2 * var27) < 1))
          {
            (var17 = var19);
          }
          else
          if (((3 * var27) < 2))
          {
            (var17 = (var21 + (((var19 - var21) * (0.6666666666666666 - var27)) * 6)));
          }
          else
          {
            (var17 = var21);
          }
        }
        let var29 = (((var13 * 256)) | 0);
        let var20 = (((var15 * 256)) | 0);
        let var30 = (((var17 * 256)) | 0);
        let var22 = ((var30 + (var20 << 8)) + (var29 << 16));
        (var22 = JagexColorTest.adjustForBrightness(var22, brightness));
        if ((var22 == 0))
        {
          (var22 = 1);
        }
        (colorPalette[(var4++)] = var22);
      }
    }
    return colorPalette;
  }

  static adjustForBrightness(rgb, brightness) {
    JagexColorTest.__clinit();
    let var3 = ((rgb >> 16) / 256);
    let var5 = (((rgb >> 8) & 255) / 256);
    let var7 = ((rgb & 255) / 256);
    (var3 = Math.pow(var3, brightness));
    (var5 = Math.pow(var5, brightness));
    (var7 = Math.pow(var7, brightness));
    let var9 = (((var3 * 256)) | 0);
    let var10 = (((var5 * 256)) | 0);
    let var11 = (((var7 * 256)) | 0);
    return ((var11 + (var10 << 8)) + (var9 << 16));
  }

  testHslToRgb() {
    for (const brightness of JagexColorTest.BRIGHTNESS_LEVELS)
    {
      let colorPalette = JagexColorTest.computeColorTable(brightness, 0, 512);
      for (let i = 0; (i < 65535); (i++))
      {
        let rgb = JagexColor.HSLtoRGB((((i) << 16) >> 16), brightness);
        let crgb = colorPalette[i];
        assertEquals(((("idx " + i) + " brightness ") + brightness), crgb, rgb);
      }
    }
  }

}

