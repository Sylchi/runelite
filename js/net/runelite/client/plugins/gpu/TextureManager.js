import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ByteBuffer } from '../../../../../../tools/runtime/java/nio/ByteBuffer.js';
import { Texture } from '../../../api/Texture.js';
import { TextureProvider } from '../../../api/TextureProvider.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';

export class TextureManager {
  static __f_TEXTURE_COUNT_done = false;
  static get TEXTURE_COUNT() {
    if (!TextureManager.__f_TEXTURE_COUNT_done) { TextureManager.__f_TEXTURE_COUNT_done = true; TextureManager.__f_TEXTURE_COUNT = 256; }
    return TextureManager.__f_TEXTURE_COUNT;
  }
  static set TEXTURE_COUNT(v) { TextureManager.__f_TEXTURE_COUNT = v; TextureManager.__f_TEXTURE_COUNT_done = true; }
  static __f_TEXTURE_SIZE_done = false;
  static get TEXTURE_SIZE() {
    if (!TextureManager.__f_TEXTURE_SIZE_done) { TextureManager.__f_TEXTURE_SIZE_done = true; TextureManager.__f_TEXTURE_SIZE = 128; }
    return TextureManager.__f_TEXTURE_SIZE;
  }
  static set TEXTURE_SIZE(v) { TextureManager.__f_TEXTURE_SIZE = v; TextureManager.__f_TEXTURE_SIZE_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (TextureManager.__clinitDone) return;
    TextureManager.__clinitDone = true;
  }

  initTextureArray(textureProvider) {
    if ((!this.allTexturesLoaded(textureProvider)))
    {
      return (-1);
    }
    let textures = textureProvider.getTextures();
    let textureArrayId = glGenTextures();
    glBindTexture(GL_TEXTURE_2D_ARRAY, textureArrayId);
    if ((GL.getCapabilities().glTexStorage3D != 0))
    {
      glTexStorage3D(GL_TEXTURE_2D_ARRAY, 8, GL_RGBA8, TextureManager.TEXTURE_SIZE, TextureManager.TEXTURE_SIZE, textures.length);
    }
    else
    {
      let size = TextureManager.TEXTURE_SIZE;
      for (let i = 0; (i < 8); (i++))
      {
        glTexImage3D(GL_TEXTURE_2D_ARRAY, i, GL_RGBA8, size, size, textures.length, 0, GL_RGBA, GL_UNSIGNED_BYTE, 0);
        (size /= 2);
      }
    }
    glTexParameteri(GL_TEXTURE_2D_ARRAY, GL_TEXTURE_MIN_FILTER, GL_NEAREST);
    glTexParameteri(GL_TEXTURE_2D_ARRAY, GL_TEXTURE_MAG_FILTER, GL_NEAREST);
    glTexParameteri(GL_TEXTURE_2D_ARRAY, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    let save = textureProvider.getBrightness();
    textureProvider.setBrightness(1);
    this.updateTextures(textureProvider, textureArrayId);
    textureProvider.setBrightness(save);
    glActiveTexture(GL_TEXTURE1);
    glBindTexture(GL_TEXTURE_2D_ARRAY, textureArrayId);
    glGenerateMipmap(GL_TEXTURE_2D_ARRAY);
    glActiveTexture(GL_TEXTURE0);
    return textureArrayId;
  }

  setAnisotropicFilteringLevel(textureArrayId, level) {
    glBindTexture(GL_TEXTURE_2D_ARRAY, textureArrayId);
    if ((level == 0))
    {
      glTexParameteri(GL_TEXTURE_2D_ARRAY, GL_TEXTURE_MIN_FILTER, GL_NEAREST);
    }
    else
    {
      glTexParameteri(GL_TEXTURE_2D_ARRAY, GL_TEXTURE_MIN_FILTER, GL_NEAREST_MIPMAP_LINEAR);
    }
    if (GL.getCapabilities().GL_EXT_texture_filter_anisotropic)
    {
      let maxSamples = glGetFloat(EXTTextureFilterAnisotropic.GL_MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      let anisoLevel = Math.max(1, Math.min(maxSamples, level));
      glTexParameterf(GL_TEXTURE_2D_ARRAY, EXTTextureFilterAnisotropic.GL_TEXTURE_MAX_ANISOTROPY_EXT, anisoLevel);
    }
  }

  freeTextureArray(textureArrayId) {
    glDeleteTextures(textureArrayId);
  }

  allTexturesLoaded(textureProvider) {
    let textures = textureProvider.getTextures();
    if (((textures == null) || (textures.length == 0)))
    {
      return false;
    }
    for (let textureId = 0; (textureId < textures.length); (textureId++))
    {
      let texture = textures[textureId];
      if ((texture != null))
      {
        let pixels = textureProvider.load(textureId);
        if ((pixels == null))
        {
          return false;
        }
      }
    }
    return true;
  }

  updateTextures(textureProvider, textureArrayId) {
    let textures = textureProvider.getTextures();
    glBindTexture(GL_TEXTURE_2D_ARRAY, textureArrayId);
    let cnt = 0;
    for (let textureId = 0; (textureId < textures.length); (textureId++))
    {
      let texture = textures[textureId];
      if ((texture != null))
      {
        let srcPixels = textureProvider.load(textureId);
        /* unhandled stmt postinc */;
        cnt;
        if ((srcPixels.length != (TextureManager.TEXTURE_SIZE * TextureManager.TEXTURE_SIZE)))
        {
          TextureManager.log.warn("Texture size for {} is {}!", textureId, srcPixels.length);
          continue;
        }
        let pixels = TextureManager.convertPixels(srcPixels, TextureManager.TEXTURE_SIZE, TextureManager.TEXTURE_SIZE, TextureManager.TEXTURE_SIZE, TextureManager.TEXTURE_SIZE);
        let pixelBuffer = ByteBuffer.allocateDirect(pixels.length);
        pixelBuffer.put(pixels);
        pixelBuffer.flip();
        glTexSubImage3D(GL_TEXTURE_2D_ARRAY, 0, 0, 0, textureId, TextureManager.TEXTURE_SIZE, TextureManager.TEXTURE_SIZE, 1, GL_RGBA, GL_UNSIGNED_BYTE, pixelBuffer);
      }
    }
    TextureManager.log.debug("Uploaded textures {}", cnt);
  }

  static convertPixels(srcPixels, width, height, textureWidth, textureHeight) {
    TextureManager.__clinit();
    let pixels = new Int8Array(((textureWidth * textureHeight) * 4));
    let pixelIdx = 0;
    let srcPixelIdx = 0;
    let offset = ((textureWidth - width) * 4);
    for (let y = 0; (y < height); (y++))
    {
      for (let x = 0; (x < width); (x++))
      {
        let rgb = srcPixels[(srcPixelIdx++)];
        if ((rgb != 0))
        {
          (pixels[(pixelIdx++)] = ((((rgb >> 16)) << 24) >> 24));
          (pixels[(pixelIdx++)] = ((((rgb >> 8)) << 24) >> 24));
          (pixels[(pixelIdx++)] = (((rgb) << 24) >> 24));
          (pixels[(pixelIdx++)] = ((((-1)) << 24) >> 24));
        }
        else
        {
          (pixelIdx += 4);
        }
      }
      (pixelIdx += offset);
    }
    return pixels;
  }

  computeTextureAnimations(textureProvider) {
    let textures = textureProvider.getTextures();
    if ((textures.length > TextureManager.TEXTURE_COUNT))
    {
      TextureManager.log.warn("texture limit exceeded: {} > {}", textures.length, TextureManager.TEXTURE_COUNT);
    }
    let anims = new Float32Array((TextureManager.TEXTURE_COUNT * 2));
    for (let i = 0; (i < Math.min(TextureManager.TEXTURE_COUNT, textures.length)); (i++))
    {
      let texture = textures[i];
      if ((texture == null))
      {
        continue;
      }
      let u = 0;
      let v = 0;
      switch (texture.getAnimationDirection()) {
        case 1:
        case 3:
        case 2:
        case 4:
      }
      let speed = texture.getAnimationSpeed();
      (u *= speed);
      (v *= speed);
      (anims[(i * 2)] = u);
      (anims[((i * 2) + 1)] = v);
    }
    return anims;
  }

}

