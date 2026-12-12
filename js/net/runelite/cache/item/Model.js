import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Graphics3D } from './Graphics3D.js';
import { Renderable } from './Renderable.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class Model extends Renderable {
  faceClipped = new Array(6500);
  modelViewportYs = new Int32Array(6500);
  modelViewportXs = new Int32Array(6500);
  modelViewportZs = new Int32Array(6500);
  modelLocalX = new Int32Array(6500);
  modelLocalY = new Int32Array(6500);
  modelLocalZ = new Int32Array(6500);
  distanceFaceCount = new Int32Array(6000);
  facesByDistance = new Int32Array(6000);
  numOfPriority = new Int32Array(12);
  orderedFaces = new Int32Array(12);
  eq10 = new Int32Array(2000);
  eq11 = new Int32Array(2000);
  lt10 = new Int32Array(12);
  static __f_Model_sine_done = false;
  static get Model_sine() {
    if (!Model.__f_Model_sine_done) { Model.__f_Model_sine_done = true; Model.__f_Model_sine = 0; }
    return Model.__f_Model_sine;
  }
  static set Model_sine(v) { Model.__f_Model_sine = v; Model.__f_Model_sine_done = true; }
  static __f_Model_cosine_done = false;
  static get Model_cosine() {
    if (!Model.__f_Model_cosine_done) { Model.__f_Model_cosine_done = true; Model.__f_Model_cosine = 0; }
    return Model.__f_Model_cosine;
  }
  static set Model_cosine(v) { Model.__f_Model_cosine = v; Model.__f_Model_cosine_done = true; }
  verticesCount = 0;
  verticesX = 0;
  verticesY = 0;
  verticesZ = 0;
  indicesCount = 0;
  indices1 = 0;
  indices2 = 0;
  indices3 = 0;
  faceColors1 = 0;
  faceColors2 = 0;
  faceColors3 = 0;
  facePriorities;
  faceTransparencies;
  textureCoords;
  faceTextures;
  numTextureFaces = 0;
  texIndices1 = 0;
  texIndices2 = 0;
  texIndices3 = 0;
  boundsType = 0;
  bottomY = 0;
  XYZMag = 0;
  diameter = 0;
  radius = 0;
  extremeX = 0;
  extremeY = 0;
  extremeZ = 0;

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    (this.verticesCount = 0);
    (this.indicesCount = 0);
    (this.numTextureFaces = 0);
    (this.extremeX = (-1));
    (this.extremeY = (-1));
    (this.extremeZ = (-1));
  }

  static __clinitDone = false;
  static __clinit() {
    if (Model.__clinitDone) return;
    Model.__clinitDone = true;
    (Model.Model_sine = Graphics3D.SINE);
    (Model.Model_cosine = Graphics3D.COSINE);
  }

  calculateBoundsCylinder() {
    if ((this.boundsType != 1))
    {
      (this.boundsType = 1);
      (super.modelHeight = 0);
      (this.bottomY = 0);
      (this.XYZMag = 0);
      for (let var1 = 0; (var1 < this.verticesCount); (var1++))
      {
        let var2 = this.verticesX[var1];
        let var3 = this.verticesY[var1];
        let var4 = this.verticesZ[var1];
        if (((-var3) > super.modelHeight))
        {
          (super.modelHeight = (-var3));
        }
        if ((var3 > this.bottomY))
        {
          (this.bottomY = var3);
        }
        let var5 = ((var2 * var2) + (var4 * var4));
        if ((var5 > this.XYZMag))
        {
          (this.XYZMag = var5);
        }
      }
      (this.XYZMag = (((Math.sqrt(this.XYZMag) + 0.99)) | 0));
      (this.radius = (((Math.sqrt(((this.XYZMag * this.XYZMag) + (super.modelHeight * super.modelHeight))) + 0.99)) | 0));
      (this.diameter = (this.radius + (((Math.sqrt(((this.XYZMag * this.XYZMag) + (this.bottomY * this.bottomY))) + 0.99)) | 0)));
    }
  }

  projectAndDraw(graphics, yzRotation, xzRotation, xyRotation, orientation, xOffset, yOffset, zOffset) {
    (this.distanceFaceCount[0] = (-1));
    if (((this.boundsType != 2) && (this.boundsType != 1)))
    {
      (this.boundsType = 2);
      (this.XYZMag = 0);
      for (let var1 = 0; (var1 < this.verticesCount); (var1++))
      {
        let x = this.verticesX[var1];
        let y = this.verticesY[var1];
        let z = this.verticesZ[var1];
        let magnitude_squared = (((x * x) + (z * z)) + (y * y));
        if ((magnitude_squared > this.XYZMag))
        {
          (this.XYZMag = magnitude_squared);
        }
      }
      (this.XYZMag = (((Math.sqrt(this.XYZMag) + 0.99)) | 0));
      (this.radius = this.XYZMag);
      (this.diameter = (this.XYZMag + this.XYZMag));
    }
    let sinX = Model.Model_sine[orientation];
    let cosX = Model.Model_cosine[orientation];
    let zRelatedVariable = (((sinX * yOffset) + (cosX * zOffset)) >> 16);
    for (let i = 0; (i < this.verticesCount); (i++))
    {
      let x = this.verticesX[i];
      let y = this.verticesY[i];
      let z = this.verticesZ[i];
      if ((xyRotation != 0))
      {
        let sinZ = Model.Model_sine[xyRotation];
        let cosZ = Model.Model_cosine[xyRotation];
        let tmp;
        (tmp = (((y * sinZ) + (x * cosZ)) >> 16));
        (y = (((y * cosZ) - (x * sinZ)) >> 16));
        (x = tmp);
      }
      if ((yzRotation != 0))
      {
        let sinR1 = Model.Model_sine[yzRotation];
        let cosR1 = Model.Model_cosine[yzRotation];
        let tmp;
        (tmp = (((y * cosR1) - (z * sinR1)) >> 16));
        (z = (((y * sinR1) + (z * cosR1)) >> 16));
        (y = tmp);
      }
      if ((xzRotation != 0))
      {
        let sinY = Model.Model_sine[xzRotation];
        let cosY = Model.Model_cosine[xzRotation];
        let tmp;
        (tmp = (((z * sinY) + (x * cosY)) >> 16));
        (z = (((z * cosY) - (x * sinY)) >> 16));
        (x = tmp);
      }
      (x += xOffset);
      (y += yOffset);
      (z += zOffset);
      let tmp = (((y * cosX) - (z * sinX)) >> 16);
      (z = (((y * sinX) + (z * cosX)) >> 16));
      (this.modelViewportZs[i] = (z - zRelatedVariable));
      (this.modelViewportYs[i] = ((Math.trunc((x * graphics.Rasterizer3D_zoom) / z)) + graphics.centerX));
      (this.modelViewportXs[i] = ((Math.trunc((tmp * graphics.Rasterizer3D_zoom) / z)) + graphics.centerY));
      if ((this.faceTextures != null))
      {
        (this.modelLocalX[i] = x);
        (this.modelLocalY[i] = tmp);
        (this.modelLocalZ[i] = z);
      }
    }
    this.draw(graphics);
  }

  draw(graphics) {
    if ((this.diameter < 6000))
    {
      for (let var5 = 0; (var5 < this.diameter); (var5++))
      {
        (this.distanceFaceCount[var5] = 0);
      }
      let var7;
      let var9;
      let var10;
      let var11;
      let var12;
      let var13;
      let var14;
      let var15;
      let var17;
      let var27;
      let var26;
      for ((var26 = 0); (var26 < this.indicesCount); (var26++))
      {
        if ((this.faceColors3[var26] != (-2)))
        {
          (var7 = this.indices1[var26]);
          (var27 = this.indices2[var26]);
          (var9 = this.indices3[var26]);
          (var10 = this.modelViewportYs[var7]);
          (var11 = this.modelViewportYs[var27]);
          (var12 = this.modelViewportYs[var9]);
          if (((((var10 - var11) * (this.modelViewportXs[var9] - this.modelViewportXs[var27])) - ((var12 - var11) * (this.modelViewportXs[var7] - this.modelViewportXs[var27]))) > 0))
          {
            if (((((((var10 >= 0) && (var11 >= 0)) && (var12 >= 0)) && (var10 <= graphics.rasterClipX)) && (var11 <= graphics.rasterClipX)) && (var12 <= graphics.rasterClipX)))
            {
              (this.faceClipped[var26] = false);
            }
            else
            {
              (this.faceClipped[var26] = true);
            }
            (var13 = ((Math.trunc(((this.modelViewportZs[var7] + this.modelViewportZs[var27]) + this.modelViewportZs[var9]) / 3)) + this.radius));
            (this.facesByDistance[var13][(this.distanceFaceCount[var13]++)] = var26);
          }
        }
      }
      let var8;
      if ((this.facePriorities == null))
      {
        for ((var26 = (this.diameter - 1)); (var26 >= 0); (var26--))
        {
          (var7 = this.distanceFaceCount[var26]);
          if ((var7 > 0))
          {
            (var8 = this.facesByDistance[var26]);
            for ((var9 = 0); (var9 < var7); (var9++))
            {
              this.rasterFace(graphics, var8[var9]);
            }
          }
        }
      }
      else
      {
        for ((var26 = 0); (var26 < 12); (var26++))
        {
          (this.numOfPriority[var26] = 0);
          (this.lt10[var26] = 0);
        }
        for ((var26 = (this.diameter - 1)); (var26 >= 0); (var26--))
        {
          (var7 = this.distanceFaceCount[var26]);
          if ((var7 > 0))
          {
            (var8 = this.facesByDistance[var26]);
            for ((var9 = 0); (var9 < var7); (var9++))
            {
              (var10 = var8[var9]);
              let var31 = this.facePriorities[var10];
              (var12 = (this.numOfPriority[var31]++));
              (this.orderedFaces[var31][var12] = var10);
              if ((var31 < 10))
              {
                (this.lt10[var31] += var26);
              }
              else
              if ((var31 == 10))
              {
                (this.eq10[var12] = var26);
              }
              else
              {
                (this.eq11[var12] = var26);
              }
            }
          }
        }
        (var26 = 0);
        if (((this.numOfPriority[1] > 0) || (this.numOfPriority[2] > 0)))
        {
          (var26 = (Math.trunc((this.lt10[1] + this.lt10[2]) / (this.numOfPriority[1] + this.numOfPriority[2]))));
        }
        (var7 = 0);
        if (((this.numOfPriority[3] > 0) || (this.numOfPriority[4] > 0)))
        {
          (var7 = (Math.trunc((this.lt10[3] + this.lt10[4]) / (this.numOfPriority[3] + this.numOfPriority[4]))));
        }
        (var27 = 0);
        if (((this.numOfPriority[6] > 0) || (this.numOfPriority[8] > 0)))
        {
          (var27 = (Math.trunc((this.lt10[8] + this.lt10[6]) / (this.numOfPriority[8] + this.numOfPriority[6]))));
        }
        (var10 = 0);
        (var11 = this.numOfPriority[10]);
        let var28 = this.orderedFaces[10];
        let var29 = this.eq10;
        if ((var10 == var11))
        {
          (var10 = 0);
          (var11 = this.numOfPriority[11]);
          (var28 = this.orderedFaces[11]);
          (var29 = this.eq11);
        }
        if ((var10 < var11))
        {
          (var9 = var29[var10]);
        }
        else
        {
          (var9 = (-1000));
        }
        for ((var14 = 0); (var14 < 10); (var14++))
        {
          while (((var14 == 0) && (var9 > var26)))
          {
            this.rasterFace(graphics, var28[(var10++)]);
            if (((var10 == var11) && (var28 != this.orderedFaces[11])))
            {
              (var10 = 0);
              (var11 = this.numOfPriority[11]);
              (var28 = this.orderedFaces[11]);
              (var29 = this.eq11);
            }
            if ((var10 < var11))
            {
              (var9 = var29[var10]);
            }
            else
            {
              (var9 = (-1000));
            }
          }
          while (((var14 == 3) && (var9 > var7)))
          {
            this.rasterFace(graphics, var28[(var10++)]);
            if (((var10 == var11) && (var28 != this.orderedFaces[11])))
            {
              (var10 = 0);
              (var11 = this.numOfPriority[11]);
              (var28 = this.orderedFaces[11]);
              (var29 = this.eq11);
            }
            if ((var10 < var11))
            {
              (var9 = var29[var10]);
            }
            else
            {
              (var9 = (-1000));
            }
          }
          while (((var14 == 5) && (var9 > var27)))
          {
            this.rasterFace(graphics, var28[(var10++)]);
            if (((var10 == var11) && (var28 != this.orderedFaces[11])))
            {
              (var10 = 0);
              (var11 = this.numOfPriority[11]);
              (var28 = this.orderedFaces[11]);
              (var29 = this.eq11);
            }
            if ((var10 < var11))
            {
              (var9 = var29[var10]);
            }
            else
            {
              (var9 = (-1000));
            }
          }
          (var15 = this.numOfPriority[var14]);
          let var30 = this.orderedFaces[var14];
          for ((var17 = 0); (var17 < var15); (var17++))
          {
            this.rasterFace(graphics, var30[var17]);
          }
        }
        while ((var9 != (-1000)))
        {
          this.rasterFace(graphics, var28[(var10++)]);
          if (((var10 == var11) && (var28 != this.orderedFaces[11])))
          {
            (var10 = 0);
            (var28 = this.orderedFaces[11]);
            (var11 = this.numOfPriority[11]);
            (var29 = this.eq11);
          }
          if ((var10 < var11))
          {
            (var9 = var29[var10]);
          }
          else
          {
            (var9 = (-1000));
          }
        }
      }
    }
  }

  rasterFace(graphics, face) {
    let var2 = this.indices1[face];
    let var3 = this.indices2[face];
    let var4 = this.indices3[face];
    (graphics.rasterClipEnable = this.faceClipped[face]);
    if ((this.faceTransparencies == null))
    {
      (graphics.rasterAlpha = 0);
    }
    else
    {
      (graphics.rasterAlpha = (this.faceTransparencies[face] & 255));
    }
    if (((this.faceTextures != null) && (this.faceTextures[face] != (-1))))
    {
      let var5;
      let var6;
      let var7;
      if (((this.textureCoords != null) && (this.textureCoords[face] != (-1))))
      {
        let var8 = (this.textureCoords[face] & 255);
        (var5 = this.texIndices1[var8]);
        (var6 = this.texIndices2[var8]);
        (var7 = this.texIndices3[var8]);
      }
      else
      {
        (var5 = var2);
        (var6 = var3);
        (var7 = var4);
      }
      if ((this.faceColors3[face] == (-1)))
      {
        graphics.rasterTextureAffine(this.modelViewportXs[var2], this.modelViewportXs[var3], this.modelViewportXs[var4], this.modelViewportYs[var2], this.modelViewportYs[var3], this.modelViewportYs[var4], this.faceColors1[face], this.faceColors1[face], this.faceColors1[face], this.modelLocalX[var5], this.modelLocalX[var6], this.modelLocalX[var7], this.modelLocalY[var5], this.modelLocalY[var6], this.modelLocalY[var7], this.modelLocalZ[var5], this.modelLocalZ[var6], this.modelLocalZ[var7], this.faceTextures[face]);
      }
      else
      {
        graphics.rasterTextureAffine(this.modelViewportXs[var2], this.modelViewportXs[var3], this.modelViewportXs[var4], this.modelViewportYs[var2], this.modelViewportYs[var3], this.modelViewportYs[var4], this.faceColors1[face], this.faceColors2[face], this.faceColors3[face], this.modelLocalX[var5], this.modelLocalX[var6], this.modelLocalX[var7], this.modelLocalY[var5], this.modelLocalY[var6], this.modelLocalY[var7], this.modelLocalZ[var5], this.modelLocalZ[var6], this.modelLocalZ[var7], this.faceTextures[face]);
      }
    }
    else
    if ((this.faceColors3[face] == (-1)))
    {
      let field1889 = graphics.colorPalette;
      graphics.rasterFlat(this.modelViewportXs[var2], this.modelViewportXs[var3], this.modelViewportXs[var4], this.modelViewportYs[var2], this.modelViewportYs[var3], this.modelViewportYs[var4], field1889[this.faceColors1[face]]);
    }
    else
    {
      graphics.rasterGouraud(this.modelViewportXs[var2], this.modelViewportXs[var3], this.modelViewportXs[var4], this.modelViewportYs[var2], this.modelViewportYs[var3], this.modelViewportYs[var4], this.faceColors1[face], this.faceColors2[face], this.faceColors3[face]);
    }
  }

}

