import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Graphics3D } from './Graphics3D.js';
import { Model } from './Model.js';
import { RSTextureProvider } from './RSTextureProvider.js';
import { SpritePixels } from './SpritePixels.js';
import { ItemDefinition } from '../definitions/ItemDefinition.js';
import { ModelDefinition } from '../definitions/ModelDefinition.js';
import { ItemProvider } from '../definitions/providers/ItemProvider.js';
import { ModelProvider } from '../definitions/providers/ModelProvider.js';
import { SpriteProvider } from '../definitions/providers/SpriteProvider.js';
import { TextureProvider } from '../definitions/providers/TextureProvider.js';
import { FaceNormal } from '../models/FaceNormal.js';
import { JagexColor } from '../models/JagexColor.js';
import { VertexNormal } from '../models/VertexNormal.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class ItemSpriteFactory {
  static __clinitDone = false;
  static __clinit() {
    if (ItemSpriteFactory.__clinitDone) return;
    ItemSpriteFactory.__clinitDone = true;
  }

  static createSprite(itemProvider, modelProvider, spriteProvider, textureProvider, itemId, quantity, border, shadowColor, noted) {
    ItemSpriteFactory.__clinit();
    let spritePixels = ItemSpriteFactory.createSpritePixels(itemProvider, modelProvider, spriteProvider, textureProvider, itemId, quantity, border, shadowColor, noted);
    return ((spritePixels == null) ? null : spritePixels.toBufferedImage());
  }

  static createSpritePixels(itemProvider, modelProvider, spriteProvider, textureProvider, itemId, quantity, border, shadowColor, noted) {
    ItemSpriteFactory.__clinit();
    let item = itemProvider.provide(itemId);
    if (((quantity > 1) && (item.countObj != null)))
    {
      let stackItemID = (-1);
      for (let i = 0; (i < 10); (i++))
      {
        if (((quantity >= item.countCo[i]) && (item.countCo[i] != 0)))
        {
          (stackItemID = item.countObj[i]);
        }
      }
      if ((stackItemID != (-1)))
      {
        (item = itemProvider.provide(stackItemID));
      }
    }
    let itemModel = ItemSpriteFactory.getModel(modelProvider, item);
    if ((itemModel == null))
    {
      return null;
    }
    let auxSpritePixels = null;
    if ((item.notedTemplate != (-1)))
    {
      (auxSpritePixels = ItemSpriteFactory.createSpritePixels(itemProvider, modelProvider, spriteProvider, textureProvider, item.notedID, 10, 1, 0, true));
      if ((auxSpritePixels == null))
      {
        return null;
      }
    }
    else
    if ((item.boughtTemplateId != (-1)))
    {
      (auxSpritePixels = ItemSpriteFactory.createSpritePixels(itemProvider, modelProvider, spriteProvider, textureProvider, item.boughtId, quantity, border, 0, false));
      if ((auxSpritePixels == null))
      {
        return null;
      }
    }
    else
    if ((item.placeholderTemplateId != (-1)))
    {
      (auxSpritePixels = ItemSpriteFactory.createSpritePixels(itemProvider, modelProvider, spriteProvider, textureProvider, item.placeholderId, quantity, 0, 0, false));
      if ((auxSpritePixels == null))
      {
        return null;
      }
    }
    let rsTextureProvider = new RSTextureProvider(textureProvider, spriteProvider);
    (rsTextureProvider.brightness = JagexColor.BRIGHTNESS_MAX);
    let spritePixels = new SpritePixels(36, 32);
    let graphics = new Graphics3D(rsTextureProvider);
    graphics.setBrightness(JagexColor.BRIGHTNESS_MAX);
    graphics.setRasterBuffer(spritePixels.pixels, 36, 32);
    graphics.reset();
    graphics.setRasterClipping();
    graphics.setOffset(16, 16);
    (graphics.rasterGouraudLowRes = false);
    if ((item.placeholderTemplateId != (-1)))
    {
      auxSpritePixels.drawAtOn(graphics, 0, 0);
    }
    let zoom2d = item.zoom2d;
    if (noted)
    {
      (zoom2d = (((zoom2d * 1.5)) | 0));
    }
    else
    if ((border == 2))
    {
      (zoom2d = (((zoom2d * 1.04)) | 0));
    }
    let var17 = ((zoom2d * Graphics3D.SINE[item.xan2d]) >> 16);
    let var18 = ((zoom2d * Graphics3D.COSINE[item.xan2d]) >> 16);
    itemModel.calculateBoundsCylinder();
    itemModel.projectAndDraw(graphics, 0, item.yan2d, item.zan2d, item.xan2d, item.xOffset2d, (((Math.trunc(itemModel.modelHeight / 2)) + var17) + item.yOffset2d), (var18 + item.yOffset2d));
    if ((item.boughtTemplateId != (-1)))
    {
      auxSpritePixels.drawAtOn(graphics, 0, 0);
    }
    if ((border >= 1))
    {
      spritePixels.drawBorder(1);
    }
    if ((border >= 2))
    {
      spritePixels.drawBorder(16777215);
    }
    if ((shadowColor != 0))
    {
      spritePixels.drawShadow(shadowColor);
    }
    graphics.setRasterBuffer(spritePixels.pixels, 36, 32);
    if ((item.notedTemplate != (-1)))
    {
      auxSpritePixels.drawAtOn(graphics, 0, 0);
    }
    graphics.setRasterBuffer(graphics.graphicsPixels, graphics.graphicsPixelsWidth, graphics.graphicsPixelsHeight);
    graphics.setRasterClipping();
    (graphics.rasterGouraudLowRes = true);
    return spritePixels;
  }

  static getModel(modelProvider, item) {
    ItemSpriteFactory.__clinit();
    let itemModel;
    let inventoryModel = modelProvider.provide(item.inventoryModel);
    if ((inventoryModel == null))
    {
      return null;
    }
    if ((((item.resizeX != 128) || (item.resizeY != 128)) || (item.resizeZ != 128)))
    {
      inventoryModel.resize(item.resizeX, item.resizeY, item.resizeZ);
    }
    if ((item.colorFind != null))
    {
      for (let i = 0; (i < item.colorFind.length); (i++))
      {
        inventoryModel.recolor(item.colorFind[i], item.colorReplace[i]);
      }
    }
    if ((item.textureFind != null))
    {
      for (let i = 0; (i < item.textureFind.length); (i++))
      {
        inventoryModel.retexture(item.textureFind[i], item.textureReplace[i]);
      }
    }
    (itemModel = ItemSpriteFactory.light(inventoryModel, (item.ambient + 64), (item.contrast + 768), (-50), (-10), (-50)));
    return itemModel;
  }

  static light(def, ambient, contrast, x, y, z) {
    ItemSpriteFactory.__clinit();
    def.computeNormals();
    let somethingMagnitude = ((Math.sqrt((((z * z) + (x * x)) + (y * y)))) | 0);
    let var7 = ((somethingMagnitude * contrast) >> 8);
    let litModel = new Model();
    (litModel.faceColors1 = new Int32Array(def.faceCount));
    (litModel.faceColors2 = new Int32Array(def.faceCount));
    (litModel.faceColors3 = new Int32Array(def.faceCount));
    if (((def.numTextureFaces > 0) && (def.textureCoords != null)))
    {
      let var9 = new Int32Array(def.numTextureFaces);
      let var10;
      for ((var10 = 0); (var10 < def.faceCount); (var10++))
      {
        if ((def.textureCoords[var10] != (-1)))
        {
          (var9[(def.textureCoords[var10] & 255)]++);
        }
      }
      (litModel.numTextureFaces = 0);
      for ((var10 = 0); (var10 < def.numTextureFaces); (var10++))
      {
        if (((var9[var10] > 0) && (def.textureRenderTypes[var10] == 0)))
        {
          (litModel.numTextureFaces++);
        }
      }
      (litModel.texIndices1 = new Int32Array(litModel.numTextureFaces));
      (litModel.texIndices2 = new Int32Array(litModel.numTextureFaces));
      (litModel.texIndices3 = new Int32Array(litModel.numTextureFaces));
      (var10 = 0);
      for (let i = 0; (i < def.numTextureFaces); (i++))
      {
        if (((var9[i] > 0) && (def.textureRenderTypes[i] == 0)))
        {
          (litModel.texIndices1[var10] = (def.texIndices1[i] & 65535));
          (litModel.texIndices2[var10] = (def.texIndices2[i] & 65535));
          (litModel.texIndices3[var10] = (def.texIndices3[i] & 65535));
          (var9[i] = (var10++));
        }
        else
        {
          (var9[i] = (-1));
        }
      }
      (litModel.textureCoords = new Int8Array(def.faceCount));
      for (let i = 0; (i < def.faceCount); (i++))
      {
        if ((def.textureCoords[i] != (-1)))
        {
          (litModel.textureCoords[i] = (((var9[(def.textureCoords[i] & 255)]) << 24) >> 24));
        }
        else
        {
          (litModel.textureCoords[i] = (-1));
        }
      }
    }
    for (let faceIdx = 0; (faceIdx < def.faceCount); (faceIdx++))
    {
      let faceType;
      if ((def.faceRenderTypes == null))
      {
        (faceType = 0);
      }
      else
      {
        (faceType = def.faceRenderTypes[faceIdx]);
      }
      let faceAlpha;
      if ((def.faceTransparencies == null))
      {
        (faceAlpha = 0);
      }
      else
      {
        (faceAlpha = def.faceTransparencies[faceIdx]);
      }
      let faceTexture;
      if ((def.faceTextures == null))
      {
        (faceTexture = (-1));
      }
      else
      {
        (faceTexture = def.faceTextures[faceIdx]);
      }
      if ((faceAlpha == (-2)))
      {
        (faceType = 3);
      }
      if ((faceAlpha == (-1)))
      {
        (faceType = 2);
      }
      let vertexNormal;
      let tmp;
      let faceNormal;
      if ((faceTexture == (-1)))
      {
        if ((faceType != 0))
        {
          if ((faceType == 1))
          {
            (faceNormal = def.faceNormals[faceIdx]);
            (tmp = ((Math.trunc((((y * faceNormal.y) + (z * faceNormal.z)) + (x * faceNormal.x)) / ((Math.trunc(var7 / 2)) + var7))) + ambient));
            (litModel.faceColors1[faceIdx] = ItemSpriteFactory.method2608((def.faceColors[faceIdx] & 65535), tmp));
            (litModel.faceColors3[faceIdx] = (-1));
          }
          else
          if ((faceType == 3))
          {
            (litModel.faceColors1[faceIdx] = 128);
            (litModel.faceColors3[faceIdx] = (-1));
          }
          else
          {
            (litModel.faceColors3[faceIdx] = (-2));
          }
        }
        else
        {
          let var15 = (def.faceColors[faceIdx] & 65535);
          (vertexNormal = def.vertexNormals[def.faceIndices1[faceIdx]]);
          (tmp = ((Math.trunc((((y * vertexNormal.y) + (z * vertexNormal.z)) + (x * vertexNormal.x)) / (var7 * vertexNormal.magnitude))) + ambient));
          (litModel.faceColors1[faceIdx] = ItemSpriteFactory.method2608(var15, tmp));
          (vertexNormal = def.vertexNormals[def.faceIndices2[faceIdx]]);
          (tmp = ((Math.trunc((((y * vertexNormal.y) + (z * vertexNormal.z)) + (x * vertexNormal.x)) / (var7 * vertexNormal.magnitude))) + ambient));
          (litModel.faceColors2[faceIdx] = ItemSpriteFactory.method2608(var15, tmp));
          (vertexNormal = def.vertexNormals[def.faceIndices3[faceIdx]]);
          (tmp = ((Math.trunc((((y * vertexNormal.y) + (z * vertexNormal.z)) + (x * vertexNormal.x)) / (var7 * vertexNormal.magnitude))) + ambient));
          (litModel.faceColors3[faceIdx] = ItemSpriteFactory.method2608(var15, tmp));
        }
      }
      else
      if ((faceType != 0))
      {
        if ((faceType == 1))
        {
          (faceNormal = def.faceNormals[faceIdx]);
          (tmp = ((Math.trunc((((y * faceNormal.y) + (z * faceNormal.z)) + (x * faceNormal.x)) / ((Math.trunc(var7 / 2)) + var7))) + ambient));
          (litModel.faceColors1[faceIdx] = ItemSpriteFactory.bound2to126(tmp));
          (litModel.faceColors3[faceIdx] = (-1));
        }
        else
        {
          (litModel.faceColors3[faceIdx] = (-2));
        }
      }
      else
      {
        (vertexNormal = def.vertexNormals[def.faceIndices1[faceIdx]]);
        (tmp = ((Math.trunc((((y * vertexNormal.y) + (z * vertexNormal.z)) + (x * vertexNormal.x)) / (var7 * vertexNormal.magnitude))) + ambient));
        (litModel.faceColors1[faceIdx] = ItemSpriteFactory.bound2to126(tmp));
        (vertexNormal = def.vertexNormals[def.faceIndices2[faceIdx]]);
        (tmp = ((Math.trunc((((y * vertexNormal.y) + (z * vertexNormal.z)) + (x * vertexNormal.x)) / (var7 * vertexNormal.magnitude))) + ambient));
        (litModel.faceColors2[faceIdx] = ItemSpriteFactory.bound2to126(tmp));
        (vertexNormal = def.vertexNormals[def.faceIndices3[faceIdx]]);
        (tmp = ((Math.trunc((((y * vertexNormal.y) + (z * vertexNormal.z)) + (x * vertexNormal.x)) / (var7 * vertexNormal.magnitude))) + ambient));
        (litModel.faceColors3[faceIdx] = ItemSpriteFactory.bound2to126(tmp));
      }
    }
    (litModel.verticesCount = def.vertexCount);
    (litModel.verticesX = def.vertexX);
    (litModel.verticesY = def.vertexY);
    (litModel.verticesZ = def.vertexZ);
    (litModel.indicesCount = def.faceCount);
    (litModel.indices1 = def.faceIndices1);
    (litModel.indices2 = def.faceIndices2);
    (litModel.indices3 = def.faceIndices3);
    (litModel.facePriorities = def.faceRenderPriorities);
    (litModel.faceTransparencies = def.faceTransparencies);
    (litModel.faceTextures = def.faceTextures);
    return litModel;
  }

  static method2608(var0, var1) {
    ItemSpriteFactory.__clinit();
    (var1 = (((var0 & 127) * var1) >> 7));
    (var1 = ItemSpriteFactory.bound2to126(var1));
    return ((var0 & 65408) + var1);
  }

  static bound2to126(var0) {
    ItemSpriteFactory.__clinit();
    if ((var0 < 2))
    {
      (var0 = 2);
    }
    else
    if ((var0 > 126))
    {
      (var0 = 126);
    }
    return var0;
  }

}

