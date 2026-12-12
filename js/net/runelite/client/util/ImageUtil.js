import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Ints } from '../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../api/Client.js';
import { IndexedSprite } from '../../api/IndexedSprite.js';
import { Boolean } from '../../../../../tools/runtime/java/lang/Boolean.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { InterruptedException } from '../../../../../tools/runtime/java/lang/InterruptedException.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ImageUtil {
  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (ImageUtil.__clinitDone) return;
    ImageUtil.__clinitDone = true;
    ImageIO.setUseCache(false);
  }

  static bufferedImageFromImage(image) {
    ImageUtil.__clinit();
    if ((image instanceof BufferedImage))
    {
      return image;
    }
    return ImageUtil.toARGB(image);
  }

  static toARGB(image) {
    ImageUtil.__clinit();
    if (((image instanceof BufferedImage) && (image.getType() == BufferedImage.TYPE_INT_ARGB)))
    {
      return image;
    }
    let out = new BufferedImage(image.getWidth(null), image.getHeight(null), BufferedImage.TYPE_INT_ARGB);
    let g2d = out.createGraphics();
    g2d.drawImage(image, 0, 0, null);
    g2d.dispose();
    return out;
  }

  static recolorImage(image, rgb) {
    ImageUtil.__clinit();
    let out = new BufferedImage(image.getWidth(null), image.getHeight(null), BufferedImage.TYPE_INT_ARGB);
    let g2d = out.createGraphics();
    g2d.drawImage(image, 0, 0, null);
    g2d.setComposite(AlphaComposite.SrcAtop);
    g2d.setColor(rgb);
    g2d.fillRect(0, 0, out.getWidth(), out.getHeight());
    g2d.dispose();
    return out;
  }

  static luminanceOffset(rawImg, offset) {
    ImageUtil.__clinit();
    let image = ImageUtil.toARGB(rawImg);
    let numComponents = image.getColorModel().getNumComponents();
    let scales = new Float32Array(numComponents);
    let offsets = new Float32Array(numComponents);
    Arrays.fill(scales, 1);
    for (let i = 0; (i < numComponents); (i++))
    {
      (offsets[i] = offset);
    }
    (offsets[(numComponents - 1)] = 0);
    return offset(image, scales, offsets);
  }

  static luminanceScale(rawImg, percentage) {
    ImageUtil.__clinit();
    let image = ImageUtil.toARGB(rawImg);
    let numComponents = image.getColorModel().getNumComponents();
    let scales = new Float32Array(numComponents);
    let offsets = new Float32Array(numComponents);
    Arrays.fill(offsets, 0);
    for (let i = 0; (i < numComponents); (i++))
    {
      (scales[i] = percentage);
    }
    (scales[(numComponents - 1)] = 1);
    return ImageUtil.offset(image, scales, offsets);
  }

  static alphaOffset(...__args) {
    if (__args.length === 2) {
      if (typeof __args[1] === 'number') return ImageUtil.alphaOffset$2(...__args);
      if (typeof __args[1] === 'number') return ImageUtil.alphaOffset$2(...__args);
    }
  }

  static alphaOffset$2(rawImg, offset) {
    ImageUtil.__clinit();
    let image = ImageUtil.toARGB(rawImg);
    let numComponents = image.getColorModel().getNumComponents();
    let scales = new Float32Array(numComponents);
    let offsets = new Float32Array(numComponents);
    Arrays.fill(scales, 1);
    Arrays.fill(offsets, 0);
    (offsets[(numComponents - 1)] = offset);
    return offset(image, scales, offsets);
  }

  static alphaOffset$2(rawImg, percentage) {
    ImageUtil.__clinit();
    let image = ImageUtil.toARGB(rawImg);
    let numComponents = image.getColorModel().getNumComponents();
    let scales = new Float32Array(numComponents);
    let offsets = new Float32Array(numComponents);
    Arrays.fill(scales, 1);
    Arrays.fill(offsets, 0);
    (scales[(numComponents - 1)] = percentage);
    return ImageUtil.offset(image, scales, offsets);
  }

  static grayscaleImage(image) {
    ImageUtil.__clinit();
    let grayImage = GrayFilter.createDisabledImage(image);
    return ImageUtil.bufferedImageFromImage(grayImage);
  }

  static resizeImage(...__args) {
    if (__args.length === 3) {
      if (__args[0] instanceof BufferedImage && typeof __args[1] === 'number' && typeof __args[2] === 'number') return ImageUtil.resizeImage$3(...__args);
    }
    if (__args.length === 4) {
      if (__args[0] instanceof BufferedImage && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'boolean') return ImageUtil.resizeImage$4(...__args);
    }
  }

  static resizeImage$3(image, newWidth, newHeight) {
    ImageUtil.__clinit();
    return ImageUtil.resizeImage(image, newWidth, newHeight, false);
  }

  static resizeImage$4(image, newWidth, newHeight, preserveAspectRatio) {
    ImageUtil.__clinit();
    let resized;
    if (preserveAspectRatio)
    {
      if ((image.getWidth() > image.getHeight()))
      {
        (resized = image.getScaledInstance(newWidth, (-1), Image.SCALE_SMOOTH));
      }
      else
      {
        (resized = image.getScaledInstance((-1), newHeight, Image.SCALE_SMOOTH));
      }
    }
    else
    {
      (resized = image.getScaledInstance(newWidth, newHeight, Image.SCALE_SMOOTH));
    }
    return ImageUtil.bufferedImageFromImage(resized);
  }

  static resizeCanvas(image, newWidth, newHeight) {
    ImageUtil.__clinit();
    let dimg = new BufferedImage(newWidth, newHeight, BufferedImage.TYPE_INT_ARGB);
    let centeredX = ((Math.trunc(newWidth / 2)) - (Math.trunc(image.getWidth() / 2)));
    let centeredY = ((Math.trunc(newHeight / 2)) - (Math.trunc(image.getHeight() / 2)));
    let g2d = dimg.createGraphics();
    g2d.drawImage(image, centeredX, centeredY, null);
    g2d.dispose();
    return dimg;
  }

  static rotateImage(image, theta) {
    ImageUtil.__clinit();
    let transform = new AffineTransform();
    transform.rotate(theta, (image.getWidth() / 2), (image.getHeight() / 2));
    let transformOp = new AffineTransformOp(transform, AffineTransformOp.TYPE_BILINEAR);
    return transformOp.filter(image, null);
  }

  static flipImage(image, horizontal, vertical) {
    ImageUtil.__clinit();
    let x = 0;
    let y = 0;
    let w = image.getWidth();
    let h = image.getHeight();
    let out = new BufferedImage(w, h, BufferedImage.TYPE_INT_ARGB);
    let g2d = out.createGraphics();
    if (horizontal)
    {
      (x = w);
      (w *= (-1));
    }
    if (vertical)
    {
      (y = h);
      (h *= (-1));
    }
    g2d.drawImage(image, x, y, w, h, null);
    g2d.dispose();
    return out;
  }

  static outlineImage(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof BufferedImage && __args[1] instanceof Color) return ImageUtil.outlineImage$2(...__args);
    }
    if (__args.length === 3) {
      if (__args[0] instanceof BufferedImage && __args[1] instanceof Color && __args[2] instanceof Boolean) return ImageUtil.outlineImage$3(...__args);
    }
  }

  static outlineImage$2(image, color) {
    ImageUtil.__clinit();
    return ImageUtil.outlineImage(image, color, false);
  }

  static outlineImage$3(image, color, outlineCorners) {
    ImageUtil.__clinit();
    let filledImage = ImageUtil.fillImage(image, color);
    let outlinedImage = new BufferedImage(image.getWidth(), image.getHeight(), BufferedImage.TYPE_INT_ARGB);
    let g2d = outlinedImage.createGraphics();
    for (let x = (-1); (x <= 1); (x++))
    {
      for (let y = (-1); (y <= 1); (y++))
      {
        if ((((x == 0) && (y == 0)) || ((!outlineCorners) && ((Math.abs(x) + Math.abs(y)) != 1))))
        {
          continue;
        }
        g2d.drawImage(filledImage, x, y, null);
      }
    }
    g2d.drawImage(image, 0, 0, null);
    g2d.dispose();
    return outlinedImage;
  }

  static getResourceStreamFromClass(c, path) {
    ImageUtil.__clinit();
    return ImageUtil.loadImageResource(c, path);
  }

  static loadImageResource(c, path) {
    ImageUtil.__clinit();
    {
      const in_ = c.getResourceAsStream(path);
      try {
        {
          return ImageIO.read(in_);
        }
      }
      catch (e) {
        if (e instanceof IllegalArgumentException)
        {
          let filePath;
          if (path.startsWith("/"))
          {
            (filePath = path);
          }
          else
          {
            (filePath = ((c.getPackage().getName().replace(46, 47) + "/") + path));
          }
          ImageUtil.log.warn("Failed to load image from class: {}, path: {}", c.getName(), filePath);
          throw new IllegalArgumentException(path, e);
        }
        else if (e instanceof IOException)
        {
          throw new RuntimeException(path, e);
        }
        else throw e;
      }
      finally
      {
        in_.close();
      }
    }
  }

  static fillImage(image, color) {
    ImageUtil.__clinit();
    let filledImage = new BufferedImage(image.getWidth(), image.getHeight(), BufferedImage.TYPE_INT_ARGB);
    for (let x = 0; (x < filledImage.getWidth()); (x++))
    {
      for (let y = 0; (y < filledImage.getHeight()); (y++))
      {
        let pixel = image.getRGB(x, y);
        let a = (pixel >>> 24);
        if ((a == 0))
        {
          continue;
        }
        filledImage.setRGB(x, y, color.getRGB());
      }
    }
    return filledImage;
  }

  static offset(image, scales, offsets) {
    ImageUtil.__clinit();
    return new RescaleOp(scales, offsets, null).filter(image, null);
  }

  static getImageSpritePixels(image, client) {
    ImageUtil.__clinit();
    let pixels = new Int32Array((image.getWidth() * image.getHeight()));
    try {
      let g = new PixelGrabber(image, 0, 0, image.getWidth(), image.getHeight(), pixels, 0, image.getWidth());
      g.setColorModel(new DirectColorModel(32, 16711680, 65280, 255, 4278190080));
      g.grabPixels();
      for (let i = 0; (i < pixels.length); (i++))
      {
        if (((pixels[i] & 4278190080) == 0))
        {
          (pixels[i] = 0);
        }
      }
    }
    catch (ex)
    {
      ImageUtil.log.debug("PixelGrabber was interrupted: ", ex);
    }
    return client.createSpritePixels(pixels, image.getWidth(), image.getHeight());
  }

  static getImageIndexedSprite(image, client) {
    ImageUtil.__clinit();
    let pixels = new Int8Array((image.getWidth() * image.getHeight()));
    let palette = new ArrayList();
    palette.add(0);
    let sourcePixels = image.getRGB(0, 0, image.getWidth(), image.getHeight(), null, 0, image.getWidth());
    for (let j = 0; (j < sourcePixels.length); (j++))
    {
      let argb = sourcePixels[j];
      let a = ((argb >> 24) & 255);
      let rgb = (argb & 16777215);
      let paletteIdx = 0;
      if ((a == 255))
      {
        (paletteIdx = palette.indexOf(rgb));
        if ((paletteIdx == (-1)))
        {
          (paletteIdx = palette.size());
          palette.add(rgb);
        }
      }
      (pixels[j] = (((paletteIdx) << 24) >> 24));
    }
    if ((palette.size() > 256))
    {
      throw new RuntimeException((("Passed in image had " + (palette.size() - 1)) + " different colors, exceeding the max of 255."));
    }
    let sprite = client.createIndexedSprite();
    sprite.setPixels(pixels);
    sprite.setPalette(Ints.toArray(palette));
    sprite.setWidth(image.getWidth());
    sprite.setHeight(image.getHeight());
    sprite.setOriginalWidth(image.getWidth());
    sprite.setOriginalHeight(image.getHeight());
    sprite.setOffsetX(0);
    sprite.setOffsetY(0);
    return sprite;
  }

}

