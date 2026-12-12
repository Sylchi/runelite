import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { SpriteDefinition } from '../SpriteDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class SpriteLoader {
  static __f_FLAG_VERTICAL_done = false;
  static get FLAG_VERTICAL() {
    if (!SpriteLoader.__f_FLAG_VERTICAL_done) { SpriteLoader.__f_FLAG_VERTICAL_done = true; SpriteLoader.__f_FLAG_VERTICAL = 1; }
    return SpriteLoader.__f_FLAG_VERTICAL;
  }
  static set FLAG_VERTICAL(v) { SpriteLoader.__f_FLAG_VERTICAL = v; SpriteLoader.__f_FLAG_VERTICAL_done = true; }
  static __f_FLAG_ALPHA_done = false;
  static get FLAG_ALPHA() {
    if (!SpriteLoader.__f_FLAG_ALPHA_done) { SpriteLoader.__f_FLAG_ALPHA_done = true; SpriteLoader.__f_FLAG_ALPHA = 2; }
    return SpriteLoader.__f_FLAG_ALPHA;
  }
  static set FLAG_ALPHA(v) { SpriteLoader.__f_FLAG_ALPHA = v; SpriteLoader.__f_FLAG_ALPHA_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (SpriteLoader.__clinitDone) return;
    SpriteLoader.__clinitDone = true;
  }

  load(id, b) {
    let is = new InputStream(b);
    is.setOffset((is.getLength() - 2));
    let spriteCount = is.readUnsignedShort();
    let sprites = new Array(spriteCount);
    is.setOffset(((is.getLength() - 7) - (spriteCount * 8)));
    let width = is.readUnsignedShort();
    let height = is.readUnsignedShort();
    let paletteLength = (is.readUnsignedByte() + 1);
    for (let i = 0; (i < spriteCount); (i++))
    {
      (sprites[i] = new SpriteDefinition());
      sprites[i].setId(id);
      sprites[i].setFrame(i);
      sprites[i].setMaxWidth(width);
      sprites[i].setMaxHeight(height);
    }
    for (let i = 0; (i < spriteCount); (i++))
    {
      sprites[i].setOffsetX(is.readUnsignedShort());
    }
    for (let i = 0; (i < spriteCount); (i++))
    {
      sprites[i].setOffsetY(is.readUnsignedShort());
    }
    for (let i = 0; (i < spriteCount); (i++))
    {
      sprites[i].setWidth(is.readUnsignedShort());
    }
    for (let i = 0; (i < spriteCount); (i++))
    {
      sprites[i].setHeight(is.readUnsignedShort());
    }
    is.setOffset((((is.getLength() - 7) - (spriteCount * 8)) - ((paletteLength - 1) * 3)));
    let palette = new Int32Array(paletteLength);
    for (let i = 1; (i < paletteLength); (i++))
    {
      (palette[i] = is.readUnsigned24BitInt());
      if ((palette[i] == 0))
      {
        (palette[i] = 1);
      }
    }
    is.setOffset(0);
    for (let i = 0; (i < spriteCount); (i++))
    {
      let def = sprites[i];
      let spriteWidth = def.getWidth();
      let spriteHeight = def.getHeight();
      let dimension = (spriteWidth * spriteHeight);
      let pixelPaletteIndicies = new Int8Array(dimension);
      let pixelAlphas = new Int8Array(dimension);
      (def.pixelIdx = pixelPaletteIndicies);
      (def.palette = palette);
      let flags = is.readUnsignedByte();
      if (((flags & SpriteLoader.FLAG_VERTICAL) == 0))
      {
        for (let j = 0; (j < dimension); (j++))
        {
          (pixelPaletteIndicies[j] = is.readByte());
        }
      }
      else
      {
        for (let j = 0; (j < spriteWidth); (j++))
        {
          for (let k = 0; (k < spriteHeight); (k++))
          {
            (pixelPaletteIndicies[((spriteWidth * k) + j)] = is.readByte());
          }
        }
      }
      if (((flags & SpriteLoader.FLAG_ALPHA) != 0))
      {
        if (((flags & SpriteLoader.FLAG_VERTICAL) == 0))
        {
          for (let j = 0; (j < dimension); (j++))
          {
            (pixelAlphas[j] = is.readByte());
          }
        }
        else
        {
          for (let j = 0; (j < spriteWidth); (j++))
          {
            for (let k = 0; (k < spriteHeight); (k++))
            {
              (pixelAlphas[((spriteWidth * k) + j)] = is.readByte());
            }
          }
        }
      }
      {
        for (let j = 0; (j < dimension); (j++))
        {
          let index = pixelPaletteIndicies[j];
          if ((index != 0))
          (pixelAlphas[j] = (((255) << 24) >> 24));
        }
      }
      let pixels = new Int32Array(dimension);
      for (let j = 0; (j < dimension); (j++))
      {
        let index = (pixelPaletteIndicies[j] & 255);
        (pixels[j] = (palette[index] | (pixelAlphas[j] << 24)));
      }
      def.setPixels(pixels);
    }
    return sprites;
  }

}

