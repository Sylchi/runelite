import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ImageUtil } from './ImageUtil.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { BLACK } from '../../../../../tools/runtime/java/awt/Color.js';
import { BLUE } from '../../../../../tools/runtime/java/awt/Color.js';
import { GRAY } from '../../../../../tools/runtime/java/awt/Color.js';
import { GREEN } from '../../../../../tools/runtime/java/awt/Color.js';
import { RED } from '../../../../../tools/runtime/java/awt/Color.js';
import { WHITE } from '../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { DataBuffer } from '../../../../../tools/runtime/java/awt/image/DataBuffer.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { ArrayUtils } from '../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertFalse } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../tools/runtime/org/junit/Assert.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class ImageUtilTest {
  static __f_BLACK_HALF_TRANSPARENT_done = false;
  static get BLACK_HALF_TRANSPARENT() {
    if (!ImageUtilTest.__f_BLACK_HALF_TRANSPARENT_done) { ImageUtilTest.__f_BLACK_HALF_TRANSPARENT_done = true; ImageUtilTest.__f_BLACK_HALF_TRANSPARENT = new Color(0, 0, 0, 128); }
    return ImageUtilTest.__f_BLACK_HALF_TRANSPARENT;
  }
  static set BLACK_HALF_TRANSPARENT(v) { ImageUtilTest.__f_BLACK_HALF_TRANSPARENT = v; ImageUtilTest.__f_BLACK_HALF_TRANSPARENT_done = true; }
  static __f_BLACK_TRANSPARENT_done = false;
  static get BLACK_TRANSPARENT() {
    if (!ImageUtilTest.__f_BLACK_TRANSPARENT_done) { ImageUtilTest.__f_BLACK_TRANSPARENT_done = true; ImageUtilTest.__f_BLACK_TRANSPARENT = new Color(0, true); }
    return ImageUtilTest.__f_BLACK_TRANSPARENT;
  }
  static set BLACK_TRANSPARENT(v) { ImageUtilTest.__f_BLACK_TRANSPARENT = v; ImageUtilTest.__f_BLACK_TRANSPARENT_done = true; }
  static __f_CORNER_SIZE_done = false;
  static get CORNER_SIZE() {
    if (!ImageUtilTest.__f_CORNER_SIZE_done) { ImageUtilTest.__f_CORNER_SIZE_done = true; ImageUtilTest.__f_CORNER_SIZE = 2; }
    return ImageUtilTest.__f_CORNER_SIZE;
  }
  static set CORNER_SIZE(v) { ImageUtilTest.__f_CORNER_SIZE = v; ImageUtilTest.__f_CORNER_SIZE_done = true; }
  static __f_CENTERED_SIZE_done = false;
  static get CENTERED_SIZE() {
    if (!ImageUtilTest.__f_CENTERED_SIZE_done) { ImageUtilTest.__f_CENTERED_SIZE_done = true; ImageUtilTest.__f_CENTERED_SIZE = 3; }
    return ImageUtilTest.__f_CENTERED_SIZE;
  }
  static set CENTERED_SIZE(v) { ImageUtilTest.__f_CENTERED_SIZE = v; ImageUtilTest.__f_CENTERED_SIZE_done = true; }
  static __f_BLACK_PIXEL_TOP_LEFT;
  static get BLACK_PIXEL_TOP_LEFT() {
    ImageUtilTest.__clinit();
    return ImageUtilTest.__f_BLACK_PIXEL_TOP_LEFT;
  }
  static set BLACK_PIXEL_TOP_LEFT(v) { ImageUtilTest.__clinit(); ImageUtilTest.__f_BLACK_PIXEL_TOP_LEFT = v; }
  static __f_BLACK_PIXEL_TOP_RIGHT;
  static get BLACK_PIXEL_TOP_RIGHT() {
    ImageUtilTest.__clinit();
    return ImageUtilTest.__f_BLACK_PIXEL_TOP_RIGHT;
  }
  static set BLACK_PIXEL_TOP_RIGHT(v) { ImageUtilTest.__clinit(); ImageUtilTest.__f_BLACK_PIXEL_TOP_RIGHT = v; }
  static __f_BLACK_PIXEL_BOTTOM_LEFT;
  static get BLACK_PIXEL_BOTTOM_LEFT() {
    ImageUtilTest.__clinit();
    return ImageUtilTest.__f_BLACK_PIXEL_BOTTOM_LEFT;
  }
  static set BLACK_PIXEL_BOTTOM_LEFT(v) { ImageUtilTest.__clinit(); ImageUtilTest.__f_BLACK_PIXEL_BOTTOM_LEFT = v; }
  static __f_BLACK_PIXEL_BOTTOM_RIGHT;
  static get BLACK_PIXEL_BOTTOM_RIGHT() {
    ImageUtilTest.__clinit();
    return ImageUtilTest.__f_BLACK_PIXEL_BOTTOM_RIGHT;
  }
  static set BLACK_PIXEL_BOTTOM_RIGHT(v) { ImageUtilTest.__clinit(); ImageUtilTest.__f_BLACK_PIXEL_BOTTOM_RIGHT = v; }

  static __clinitDone = false;
  static __clinit() {
    if (ImageUtilTest.__clinitDone) return;
    ImageUtilTest.__clinitDone = true;
    (ImageUtilTest.BLACK_PIXEL_TOP_LEFT = new BufferedImage(ImageUtilTest.CORNER_SIZE, ImageUtilTest.CORNER_SIZE, BufferedImage.TYPE_INT_ARGB));
    ImageUtilTest.BLACK_PIXEL_TOP_LEFT.setRGB(0, 0, BLACK.getRGB());
    (ImageUtilTest.BLACK_PIXEL_TOP_RIGHT = new BufferedImage(ImageUtilTest.CORNER_SIZE, ImageUtilTest.CORNER_SIZE, BufferedImage.TYPE_INT_ARGB));
    ImageUtilTest.BLACK_PIXEL_TOP_RIGHT.setRGB(1, 0, BLACK.getRGB());
    (ImageUtilTest.BLACK_PIXEL_BOTTOM_LEFT = new BufferedImage(ImageUtilTest.CORNER_SIZE, ImageUtilTest.CORNER_SIZE, BufferedImage.TYPE_INT_ARGB));
    ImageUtilTest.BLACK_PIXEL_BOTTOM_LEFT.setRGB(0, 1, BLACK.getRGB());
    (ImageUtilTest.BLACK_PIXEL_BOTTOM_RIGHT = new BufferedImage(ImageUtilTest.CORNER_SIZE, ImageUtilTest.CORNER_SIZE, BufferedImage.TYPE_INT_ARGB));
    ImageUtilTest.BLACK_PIXEL_BOTTOM_RIGHT.setRGB(1, 1, BLACK.getRGB());
  }

  bufferedImageFromImage() {
    let buffered = new BufferedImage(1, 1, BufferedImage.TYPE_INT_ARGB);
    assertEquals(buffered, ImageUtil.bufferedImageFromImage(buffered));
  }

  grayscaleOffset() {
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.luminanceOffset(this.oneByOne(BLACK), (-255))));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(new Color(50, 50, 50)), ImageUtil.luminanceOffset(this.oneByOne(BLACK), 50)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(GRAY), ImageUtil.luminanceOffset(this.oneByOne(BLACK), 128)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.luminanceOffset(this.oneByOne(GRAY), (-255))));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(WHITE), ImageUtil.luminanceOffset(this.oneByOne(BLACK), 255)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(new Color(200, 200, 200)), ImageUtil.luminanceOffset(this.oneByOne(WHITE), (-55))));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(WHITE), ImageUtil.luminanceOffset(this.oneByOne(WHITE), 55)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.luminanceScale(this.oneByOne(BLACK), 0)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.luminanceScale(this.oneByOne(BLACK), 1)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.luminanceScale(this.oneByOne(BLACK), 2)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.luminanceScale(this.oneByOne(GRAY), 0)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(GRAY), ImageUtil.luminanceScale(this.oneByOne(GRAY), 1)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(WHITE), ImageUtil.luminanceScale(this.oneByOne(GRAY), 2)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.luminanceScale(this.oneByOne(WHITE), 0)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(GRAY), ImageUtil.luminanceScale(this.oneByOne(WHITE), 0.503)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(WHITE), ImageUtil.luminanceScale(this.oneByOne(WHITE), 1)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(WHITE), ImageUtil.luminanceScale(this.oneByOne(WHITE), 2)));
  }

  alphaOffset() {
    assertTrue(this.bufferedImagesEqual(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), ImageUtil.alphaOffset(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), (-255))));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(new Color(0, 0, 0, 50)), ImageUtil.alphaOffset(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), 50)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(ImageUtilTest.BLACK_HALF_TRANSPARENT), ImageUtil.alphaOffset(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), 128)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), ImageUtil.alphaOffset(this.oneByOne(ImageUtilTest.BLACK_HALF_TRANSPARENT), (-255))));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.alphaOffset(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), 255)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(new Color(0, 0, 0, 200)), ImageUtil.alphaOffset(this.oneByOne(BLACK), (-55))));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.alphaOffset(this.oneByOne(BLACK), 255)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), ImageUtil.alphaOffset(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), 0)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), ImageUtil.alphaOffset(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), 1)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), ImageUtil.alphaOffset(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), 2)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), ImageUtil.alphaOffset(this.oneByOne(ImageUtilTest.BLACK_HALF_TRANSPARENT), 0)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(ImageUtilTest.BLACK_HALF_TRANSPARENT), ImageUtil.alphaOffset(this.oneByOne(ImageUtilTest.BLACK_HALF_TRANSPARENT), 1)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.alphaOffset(this.oneByOne(ImageUtilTest.BLACK_HALF_TRANSPARENT), 2)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), ImageUtil.alphaOffset(this.oneByOne(BLACK), 0)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(ImageUtilTest.BLACK_HALF_TRANSPARENT), ImageUtil.alphaOffset(this.oneByOne(BLACK), 0.503)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.alphaOffset(this.oneByOne(BLACK), 1)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.alphaOffset(this.oneByOne(BLACK), 2)));
  }

  grayscaleImage() {
    let grayscaleColors = [this.oneByOne(WHITE), this.oneByOne(GRAY), this.oneByOne(BLACK), this.oneByOne(ImageUtilTest.BLACK_HALF_TRANSPARENT), this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT)];
    let nonGrayscaleColors = [this.oneByOne(RED), this.oneByOne(GREEN), this.oneByOne(BLUE)];
    for (const image of grayscaleColors)
    {
      assertTrue(this.isGrayscale(image));
    }
    for (const image of nonGrayscaleColors)
    {
      assertFalse(this.isGrayscale(image));
    }
    for (const image of ArrayUtils.addAll(grayscaleColors, nonGrayscaleColors))
    {
      assertTrue(this.isGrayscale(ImageUtil.grayscaleImage(image)));
    }
  }

  resizeImage() {
    let larger = ImageUtil.resizeImage(this.oneByOne(BLACK), 46, 46);
    let smaller = ImageUtil.resizeImage(this.centeredPixel(WHITE), 1, 1);
    let stretched = ImageUtil.resizeImage(this.solidColor(30, 30, RED), 12, 34);
    assertEquals(46, larger.getWidth());
    assertEquals(46, larger.getHeight());
    assertEquals(1, smaller.getWidth());
    assertEquals(1, smaller.getHeight());
    assertEquals(12, stretched.getWidth());
    assertEquals(34, stretched.getHeight());
    let assertSameAfterResize = [this.oneByOne(WHITE), this.oneByOne(GRAY), this.oneByOne(BLACK), this.oneByOne(RED), this.oneByOne(GREEN), this.oneByOne(BLUE), this.oneByOne(ImageUtilTest.BLACK_HALF_TRANSPARENT), this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), this.centeredPixel(WHITE), this.centeredPixel(GRAY), this.centeredPixel(BLACK), ImageUtilTest.BLACK_PIXEL_TOP_LEFT, ImageUtilTest.BLACK_PIXEL_TOP_RIGHT, ImageUtilTest.BLACK_PIXEL_BOTTOM_LEFT, ImageUtilTest.BLACK_PIXEL_BOTTOM_RIGHT];
    for (const image of assertSameAfterResize)
    {
      assertTrue(this.bufferedImagesEqual(image, ImageUtil.resizeImage(image, image.getWidth(), image.getHeight())));
    }
  }

  resizeCanvas() {
    assertTrue(this.bufferedImagesEqual(this.centeredPixel(BLACK), ImageUtil.resizeCanvas(this.oneByOne(BLACK), 3, 3)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.resizeCanvas(this.oneByOne(BLACK), 1, 1)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(BLACK), ImageUtil.resizeCanvas(this.centeredPixel(BLACK), 1, 1)));
    let expected = new BufferedImage(2, 1, BufferedImage.TYPE_INT_ARGB);
    expected.setRGB(1, 0, BLACK.getRGB());
    assertTrue(this.bufferedImagesEqual(expected, ImageUtil.resizeCanvas(this.oneByOne(BLACK), 2, 1)));
    (expected = new BufferedImage(1, 2, BufferedImage.TYPE_INT_ARGB));
    expected.setRGB(0, 1, BLACK.getRGB());
    assertTrue(this.bufferedImagesEqual(expected, ImageUtil.resizeCanvas(this.oneByOne(BLACK), 1, 2)));
  }

  rotateImage() {
    assertTrue(this.bufferedImagesEqual(ImageUtilTest.BLACK_PIXEL_TOP_RIGHT, ImageUtil.rotateImage(ImageUtilTest.BLACK_PIXEL_TOP_LEFT, (Math.PI / 2))));
    assertTrue(this.bufferedImagesEqual(ImageUtilTest.BLACK_PIXEL_BOTTOM_RIGHT, ImageUtil.rotateImage(ImageUtilTest.BLACK_PIXEL_TOP_LEFT, Math.PI)));
    assertTrue(this.bufferedImagesEqual(ImageUtilTest.BLACK_PIXEL_BOTTOM_LEFT, ImageUtil.rotateImage(ImageUtilTest.BLACK_PIXEL_TOP_LEFT, ((Math.PI * 3) / 2))));
    assertTrue(this.bufferedImagesEqual(ImageUtilTest.BLACK_PIXEL_TOP_LEFT, ImageUtil.rotateImage(ImageUtilTest.BLACK_PIXEL_TOP_LEFT, (Math.PI * 2))));
    let twoByOneLeft = new BufferedImage(2, 1, BufferedImage.TYPE_INT_ARGB);
    twoByOneLeft.setRGB(0, 0, BLACK.getRGB());
    let twoByTwoRight = new BufferedImage(2, 1, BufferedImage.TYPE_INT_ARGB);
    twoByTwoRight.setRGB(1, 0, BLACK.getRGB());
    let oneByTwoTop = new BufferedImage(2, 2, BufferedImage.TYPE_INT_ARGB);
    oneByTwoTop.setRGB(1, 0, new Color(0, 0, 0, 127).getRGB());
    let oneByTwoBottom = new BufferedImage(2, 2, BufferedImage.TYPE_INT_ARGB);
    oneByTwoBottom.setRGB(0, 0, new Color(0, 0, 0, 127).getRGB());
    oneByTwoBottom.setRGB(0, 1, BLACK.getRGB());
    assertTrue(this.bufferedImagesEqual(oneByTwoTop, ImageUtil.rotateImage(twoByOneLeft, (Math.PI / 2))));
    assertTrue(this.bufferedImagesEqual(twoByTwoRight, ImageUtil.rotateImage(twoByOneLeft, Math.PI)));
    assertTrue(this.bufferedImagesEqual(oneByTwoBottom, ImageUtil.rotateImage(twoByOneLeft, ((Math.PI * 3) / 2))));
    assertTrue(this.bufferedImagesEqual(twoByOneLeft, ImageUtil.rotateImage(twoByOneLeft, (Math.PI * 2))));
  }

  flipImage() {
    assertTrue(this.bufferedImagesEqual(ImageUtilTest.BLACK_PIXEL_TOP_LEFT, ImageUtil.flipImage(ImageUtilTest.BLACK_PIXEL_TOP_LEFT, false, false)));
    assertTrue(this.bufferedImagesEqual(ImageUtilTest.BLACK_PIXEL_TOP_RIGHT, ImageUtil.flipImage(ImageUtilTest.BLACK_PIXEL_TOP_LEFT, true, false)));
    assertTrue(this.bufferedImagesEqual(ImageUtilTest.BLACK_PIXEL_BOTTOM_LEFT, ImageUtil.flipImage(ImageUtilTest.BLACK_PIXEL_TOP_LEFT, false, true)));
    assertTrue(this.bufferedImagesEqual(ImageUtilTest.BLACK_PIXEL_BOTTOM_RIGHT, ImageUtil.flipImage(ImageUtilTest.BLACK_PIXEL_TOP_LEFT, true, true)));
  }

  fillImage() {
    assertTrue(this.bufferedImagesEqual(this.centeredPixel(GRAY), ImageUtil.fillImage(this.centeredPixel(BLACK), GRAY)));
    assertTrue(this.bufferedImagesEqual(this.solidColor(3, 3, GREEN), ImageUtil.fillImage(this.solidColor(3, 3, BLACK), GREEN)));
    assertTrue(this.bufferedImagesEqual(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), ImageUtil.fillImage(this.oneByOne(ImageUtilTest.BLACK_TRANSPARENT), WHITE)));
  }

  outlineImage() {
    let expected = new BufferedImage(ImageUtilTest.CENTERED_SIZE, ImageUtilTest.CENTERED_SIZE, BufferedImage.TYPE_INT_ARGB);
    for (let x = 0; (x < expected.getWidth()); (x++))
    {
      for (let y = 0; (y < expected.getHeight()); (y++))
      {
        if (((x != 1) && (y != 1)))
        {
          continue;
        }
        expected.setRGB(x, y, BLACK.getRGB());
      }
    }
    assertTrue(this.bufferedImagesEqual(expected, ImageUtil.outlineImage(this.centeredPixel(BLACK), BLACK)));
    expected.setRGB(1, 1, WHITE.getRGB());
    assertTrue(this.bufferedImagesEqual(expected, ImageUtil.outlineImage(this.centeredPixel(WHITE), BLACK)));
    (expected = this.solidColor(ImageUtilTest.CORNER_SIZE, ImageUtilTest.CORNER_SIZE, WHITE));
    expected.setRGB(0, 0, BLACK.getRGB());
    expected.setRGB(1, 1, new Color(0, true).getRGB());
    assertTrue(this.bufferedImagesEqual(expected, ImageUtil.outlineImage(ImageUtilTest.BLACK_PIXEL_TOP_LEFT, WHITE)));
    (expected = this.solidColor(ImageUtilTest.CORNER_SIZE, ImageUtilTest.CORNER_SIZE, WHITE));
    expected.setRGB(0, 0, BLACK.getRGB());
    assertTrue(this.bufferedImagesEqual(expected, ImageUtil.outlineImage(ImageUtilTest.BLACK_PIXEL_TOP_LEFT, WHITE, true)));
    assertTrue(this.bufferedImagesEqual(this.solidColor(3, 3, BLACK), ImageUtil.outlineImage(this.centeredPixel(BLACK), BLACK, true)));
  }

  bufferedImagesEqual(expected, actual) {
    if ((expected.getWidth() != actual.getWidth()))
    {
      return false;
    }
    if ((!__eq(expected.getColorModel(), actual.getColorModel())))
    {
      return false;
    }
    let aBuffer = expected.getRaster().getDataBuffer();
    let bBuffer = actual.getRaster().getDataBuffer();
    let aBufferInt = aBuffer;
    let bBufferInt = bBuffer;
    if ((aBufferInt.getNumBanks() != bBufferInt.getNumBanks()))
    {
      return false;
    }
    for (let i = 0; (i < aBufferInt.getNumBanks()); (i++))
    {
      let aDataBank = aBufferInt.getData(i);
      let bDataBank = bBufferInt.getData(i);
      if ((!__eq(Arrays, aDataBank, bDataBank)))
      {
        return false;
      }
    }
    return true;
  }

  isGrayscale(image) {
    for (let x = 0; (x < image.getWidth()); (x++))
    {
      for (let y = 0; (y < image.getHeight()); (y++))
      {
        let color = image.getRGB(x, y);
        let red = ((color & 16711680) >> 16);
        let green = ((color & 65280) >> 8);
        let blue = (color & 255);
        if (((red != green) || (green != blue)))
        {
          return false;
        }
      }
    }
    return true;
  }

  oneByOne(color) {
    return this.solidColor(1, 1, color);
  }

  centeredPixel(color) {
    let out = new BufferedImage(ImageUtilTest.CENTERED_SIZE, ImageUtilTest.CENTERED_SIZE, BufferedImage.TYPE_INT_ARGB);
    out.setRGB(1, 1, color.getRGB());
    return out;
  }

  solidColor(width, height, color) {
    let out = new BufferedImage(width, height, BufferedImage.TYPE_INT_ARGB);
    for (let x = 0; (x < width); (x++))
    {
      for (let y = 0; (y < height); (y++))
      {
        out.setRGB(x, y, color.getRGB());
      }
    }
    return out;
  }

}

