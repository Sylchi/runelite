import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { TextureDefinition } from '../definitions/TextureDefinition.js';
import { SpriteProvider } from '../definitions/providers/SpriteProvider.js';
import { TextureProvider } from '../definitions/providers/TextureProvider.js';

export class RSTextureProvider {
  spriteProvider;
  textures;
  maxSize = 0;
  size = 0;
  brightness;
  width = 0;

  static __ctorParams = {
    2: [{ type: "TextureProvider" }, { type: "SpriteProvider" }],
  };

  constructor(textureProvider, spriteProvider) {
    (this.spriteProvider = spriteProvider);
    (this.size = 0);
    (this.brightness = 1);
    (this.width = 128);
    (this.maxSize = 20);
    (this.size = this.maxSize);
    (this.brightness = 0.8);
    (this.width = 128);
    let max = (-1);
    for (const textureDefinition of textureProvider.provide())
    {
      if ((textureDefinition.getId() > max))
      {
        (max = textureDefinition.getId());
      }
    }
    (this.textures = new Array((max + 1)));
    for (const textureDefinition of textureProvider.provide())
    {
      (this.textures[textureDefinition.getId()] = textureDefinition);
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (RSTextureProvider.__clinitDone) return;
    RSTextureProvider.__clinitDone = true;
  }

  load(var1) {
    let var2 = this.textures[var1];
    if ((var2 != null))
    {
      {
        if ((var2.pixels != null))
        {
          return var2.pixels;
        }
        var2.method2680(this.brightness, this.width, this.spriteProvider);
        return var2.pixels;
      }
    }
    return null;
  }

  getAverageTextureRGB(var1) {
    return ((this.textures[var1] != null) ? this.textures[var1].missingColor : 0);
  }

  vmethod3057(var1) {
    return this.textures[var1].field1778;
  }

  vmethod3066(var1) {
    return (this.width == 64);
  }

}

