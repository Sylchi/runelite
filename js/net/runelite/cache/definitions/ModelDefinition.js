import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { CircularAngle } from '../models/CircularAngle.js';
import { FaceNormal } from '../models/FaceNormal.js';
import { VertexNormal } from '../models/VertexNormal.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';

export class ModelDefinition {
  id = 0;
  vertexCount = 0;
  vertexX = 0;
  vertexY = 0;
  vertexZ = 0;
  vertexNormals;
  faceCount = 0;
  faceIndices1 = 0;
  faceIndices2 = 0;
  faceIndices3 = 0;
  faceTransparencies;
  faceColors;
  faceRenderPriorities;
  faceRenderTypes;
  faceNormals;
  numTextureFaces = 0;
  texIndices1;
  texIndices2;
  texIndices3;
  faceTextureUCoordinates;
  faceTextureVCoordinates;
  texturePrimaryColors;
  faceTextures;
  faceZOffsets;
  textureCoords;
  textureRenderTypes;
  packedVertexGroups = 0;
  packedTransparencyVertexGroups = 0;
  priority;
  vertexGroups = 0;
  animayaGroups = 0;
  animayaScales = 0;
  origVX = 0;
  origVY = 0;
  origVZ = 0;
  maxPriority = 0;
  static __f_animOffsetX_done = false;
  static get animOffsetX() {
    if (!ModelDefinition.__f_animOffsetX_done) { ModelDefinition.__f_animOffsetX_done = true; ModelDefinition.__f_animOffsetX = 0; }
    return ModelDefinition.__f_animOffsetX;
  }
  static set animOffsetX(v) { ModelDefinition.__f_animOffsetX = v; ModelDefinition.__f_animOffsetX_done = true; }
  static __f_animOffsetX_done = false;
  static get animOffsetX() {
    if (!ModelDefinition.__f_animOffsetX_done) { ModelDefinition.__f_animOffsetX_done = true; ModelDefinition.__f_animOffsetX = 0; }
    return ModelDefinition.__f_animOffsetX;
  }
  static set animOffsetX(v) { ModelDefinition.__f_animOffsetX = v; ModelDefinition.__f_animOffsetX_done = true; }
  static __f_animOffsetX_done = false;
  static get animOffsetX() {
    if (!ModelDefinition.__f_animOffsetX_done) { ModelDefinition.__f_animOffsetX_done = true; ModelDefinition.__f_animOffsetX = 0; }
    return ModelDefinition.__f_animOffsetX;
  }
  static set animOffsetX(v) { ModelDefinition.__f_animOffsetX = v; ModelDefinition.__f_animOffsetX_done = true; }

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getVertexCount() {
    return this.vertexCount;
  }

  setVertexCount(v) {
    this.vertexCount = v;
  }

  getVertexX() {
    return this.vertexX;
  }

  setVertexX(v) {
    this.vertexX = v;
  }

  getVertexY() {
    return this.vertexY;
  }

  setVertexY(v) {
    this.vertexY = v;
  }

  getVertexZ() {
    return this.vertexZ;
  }

  setVertexZ(v) {
    this.vertexZ = v;
  }

  getVertexNormals() {
    return this.vertexNormals;
  }

  setVertexNormals(v) {
    this.vertexNormals = v;
  }

  getFaceCount() {
    return this.faceCount;
  }

  setFaceCount(v) {
    this.faceCount = v;
  }

  getFaceIndices1() {
    return this.faceIndices1;
  }

  setFaceIndices1(v) {
    this.faceIndices1 = v;
  }

  getFaceIndices2() {
    return this.faceIndices2;
  }

  setFaceIndices2(v) {
    this.faceIndices2 = v;
  }

  getFaceIndices3() {
    return this.faceIndices3;
  }

  setFaceIndices3(v) {
    this.faceIndices3 = v;
  }

  getFaceTransparencies() {
    return this.faceTransparencies;
  }

  setFaceTransparencies(v) {
    this.faceTransparencies = v;
  }

  getFaceColors() {
    return this.faceColors;
  }

  setFaceColors(v) {
    this.faceColors = v;
  }

  getFaceRenderPriorities() {
    return this.faceRenderPriorities;
  }

  setFaceRenderPriorities(v) {
    this.faceRenderPriorities = v;
  }

  getFaceRenderTypes() {
    return this.faceRenderTypes;
  }

  setFaceRenderTypes(v) {
    this.faceRenderTypes = v;
  }

  getFaceNormals() {
    return this.faceNormals;
  }

  setFaceNormals(v) {
    this.faceNormals = v;
  }

  getNumTextureFaces() {
    return this.numTextureFaces;
  }

  setNumTextureFaces(v) {
    this.numTextureFaces = v;
  }

  getTexIndices1() {
    return this.texIndices1;
  }

  setTexIndices1(v) {
    this.texIndices1 = v;
  }

  getTexIndices2() {
    return this.texIndices2;
  }

  setTexIndices2(v) {
    this.texIndices2 = v;
  }

  getTexIndices3() {
    return this.texIndices3;
  }

  setTexIndices3(v) {
    this.texIndices3 = v;
  }

  getFaceTextureUCoordinates() {
    return this.faceTextureUCoordinates;
  }

  setFaceTextureUCoordinates(v) {
    this.faceTextureUCoordinates = v;
  }

  getFaceTextureVCoordinates() {
    return this.faceTextureVCoordinates;
  }

  setFaceTextureVCoordinates(v) {
    this.faceTextureVCoordinates = v;
  }

  getTexturePrimaryColors() {
    return this.texturePrimaryColors;
  }

  setTexturePrimaryColors(v) {
    this.texturePrimaryColors = v;
  }

  getFaceTextures() {
    return this.faceTextures;
  }

  setFaceTextures(v) {
    this.faceTextures = v;
  }

  getFaceZOffsets() {
    return this.faceZOffsets;
  }

  setFaceZOffsets(v) {
    this.faceZOffsets = v;
  }

  getTextureCoords() {
    return this.textureCoords;
  }

  setTextureCoords(v) {
    this.textureCoords = v;
  }

  getTextureRenderTypes() {
    return this.textureRenderTypes;
  }

  setTextureRenderTypes(v) {
    this.textureRenderTypes = v;
  }

  getPackedVertexGroups() {
    return this.packedVertexGroups;
  }

  setPackedVertexGroups(v) {
    this.packedVertexGroups = v;
  }

  getPackedTransparencyVertexGroups() {
    return this.packedTransparencyVertexGroups;
  }

  setPackedTransparencyVertexGroups(v) {
    this.packedTransparencyVertexGroups = v;
  }

  getPriority() {
    return this.priority;
  }

  setPriority(v) {
    this.priority = v;
  }

  getVertexGroups() {
    return this.vertexGroups;
  }

  setVertexGroups(v) {
    this.vertexGroups = v;
  }

  getAnimayaGroups() {
    return this.animayaGroups;
  }

  setAnimayaGroups(v) {
    this.animayaGroups = v;
  }

  getAnimayaScales() {
    return this.animayaScales;
  }

  setAnimayaScales(v) {
    this.animayaScales = v;
  }

  getOrigVX() {
    return this.origVX;
  }

  setOrigVX(v) {
    this.origVX = v;
  }

  getOrigVY() {
    return this.origVY;
  }

  setOrigVY(v) {
    this.origVY = v;
  }

  getOrigVZ() {
    return this.origVZ;
  }

  setOrigVZ(v) {
    this.origVZ = v;
  }

  getMaxPriority() {
    return this.maxPriority;
  }

  setMaxPriority(v) {
    this.maxPriority = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ModelDefinition.__clinitDone) return;
    ModelDefinition.__clinitDone = true;
  }

  computeNormals() {
    if ((this.vertexNormals != null))
    {
      return;
    }
    (this.vertexNormals = new Array(this.vertexCount));
    let var1;
    for ((var1 = 0); (var1 < this.vertexCount); (var1++))
    {
      (this.vertexNormals[var1] = new VertexNormal());
    }
    for ((var1 = 0); (var1 < this.faceCount); (var1++))
    {
      let vertexA = this.faceIndices1[var1];
      let vertexB = this.faceIndices2[var1];
      let vertexC = this.faceIndices3[var1];
      let xA = (this.vertexX[vertexB] - this.vertexX[vertexA]);
      let yA = (this.vertexY[vertexB] - this.vertexY[vertexA]);
      let zA = (this.vertexZ[vertexB] - this.vertexZ[vertexA]);
      let xB = (this.vertexX[vertexC] - this.vertexX[vertexA]);
      let yB = (this.vertexY[vertexC] - this.vertexY[vertexA]);
      let zB = (this.vertexZ[vertexC] - this.vertexZ[vertexA]);
      let var11 = ((yA * zB) - (yB * zA));
      let var12 = ((zA * xB) - (zB * xA));
      let var13 = ((xA * yB) - (xB * yA));
      while (((((((var11 > 8192) || (var12 > 8192)) || (var13 > 8192)) || (var11 < (-8192))) || (var12 < (-8192))) || (var13 < (-8192))))
      {
        (var11 >>= 1);
        (var12 >>= 1);
        (var13 >>= 1);
      }
      let length = ((Math.sqrt((((var11 * var11) + (var12 * var12)) + (var13 * var13)))) | 0);
      if ((length <= 0))
      {
        (length = 1);
      }
      (var11 = (Math.trunc((var11 * 256) / length)));
      (var12 = (Math.trunc((var12 * 256) / length)));
      (var13 = (Math.trunc((var13 * 256) / length)));
      let var15;
      if ((this.faceRenderTypes == null))
      {
        (var15 = 0);
      }
      else
      {
        (var15 = this.faceRenderTypes[var1]);
      }
      if ((var15 == 0))
      {
        let var16 = this.vertexNormals[vertexA];
        (var16.x += var11);
        (var16.y += var12);
        (var16.z += var13);
        (var16.magnitude++);
        (var16 = this.vertexNormals[vertexB]);
        (var16.x += var11);
        (var16.y += var12);
        (var16.z += var13);
        (var16.magnitude++);
        (var16 = this.vertexNormals[vertexC]);
        (var16.x += var11);
        (var16.y += var12);
        (var16.z += var13);
        (var16.magnitude++);
      }
      else
      if ((var15 == 1))
      {
        if ((this.faceNormals == null))
        {
          (this.faceNormals = new Array(this.faceCount));
        }
        let var17 = (this.faceNormals[var1] = new FaceNormal());
        (var17.x = var11);
        (var17.y = var12);
        (var17.z = var13);
      }
    }
  }

  computeTextureUVCoordinates() {
    (this.faceTextureUCoordinates = new Float32Array(this.faceCount));
    (this.faceTextureVCoordinates = new Float32Array(this.faceCount));
    if ((this.faceTextures == null))
    {
      return;
    }
    for (let i = 0; (i < this.faceCount); (i++))
    {
      if ((this.faceTextures[i] == (-1)))
      {
        continue;
      }
      let u0;
      let u1;
      let u2;
      let v0;
      let v1;
      let v2;
      if (((this.textureCoords != null) && (this.textureCoords[i] != (-1))))
      {
        let tfaceIdx = (this.textureCoords[i] & 255);
        let triangleA = this.faceIndices1[i];
        let triangleB = this.faceIndices2[i];
        let triangleC = this.faceIndices3[i];
        let texA = this.texIndices1[tfaceIdx];
        let texB = this.texIndices2[tfaceIdx];
        let texC = this.texIndices3[tfaceIdx];
        let v1x = this.vertexX[texA];
        let v1y = this.vertexY[texA];
        let v1z = this.vertexZ[texA];
        let v2x = (this.vertexX[texB] - v1x);
        let v2y = (this.vertexY[texB] - v1y);
        let v2z = (this.vertexZ[texB] - v1z);
        let v3x = (this.vertexX[texC] - v1x);
        let v3y = (this.vertexY[texC] - v1y);
        let v3z = (this.vertexZ[texC] - v1z);
        let v4x = (this.vertexX[triangleA] - v1x);
        let v4y = (this.vertexY[triangleA] - v1y);
        let v4z = (this.vertexZ[triangleA] - v1z);
        let v5x = (this.vertexX[triangleB] - v1x);
        let v5y = (this.vertexY[triangleB] - v1y);
        let v5z = (this.vertexZ[triangleB] - v1z);
        let v6x = (this.vertexX[triangleC] - v1x);
        let v6y = (this.vertexY[triangleC] - v1y);
        let v6z = (this.vertexZ[triangleC] - v1z);
        let v7x = ((v2y * v3z) - (v2z * v3y));
        let v7y = ((v2z * v3x) - (v2x * v3z));
        let v7z = ((v2x * v3y) - (v2y * v3x));
        let v8x = ((v3y * v7z) - (v3z * v7y));
        let v8y = ((v3z * v7x) - (v3x * v7z));
        let v8z = ((v3x * v7y) - (v3y * v7x));
        let f = (1 / (((v8x * v2x) + (v8y * v2y)) + (v8z * v2z)));
        (u0 = ((((v8x * v4x) + (v8y * v4y)) + (v8z * v4z)) * f));
        (u1 = ((((v8x * v5x) + (v8y * v5y)) + (v8z * v5z)) * f));
        (u2 = ((((v8x * v6x) + (v8y * v6y)) + (v8z * v6z)) * f));
        (v8x = ((v2y * v7z) - (v2z * v7y)));
        (v8y = ((v2z * v7x) - (v2x * v7z)));
        (v8z = ((v2x * v7y) - (v2y * v7x)));
        (f = (1 / (((v8x * v3x) + (v8y * v3y)) + (v8z * v3z))));
        (v0 = ((((v8x * v4x) + (v8y * v4y)) + (v8z * v4z)) * f));
        (v1 = ((((v8x * v5x) + (v8y * v5y)) + (v8z * v5z)) * f));
        (v2 = ((((v8x * v6x) + (v8y * v6y)) + (v8z * v6z)) * f));
      }
      else
      {
        (u0 = 0);
        (v0 = 0);
        (u1 = 1);
        (v1 = 0);
        (u2 = 0);
        (v2 = 1);
      }
      (this.faceTextureUCoordinates[i] = [u0, u1, u2]);
      (this.faceTextureVCoordinates[i] = [v0, v1, v2]);
    }
  }

  computeAnimationTables() {
    if ((this.packedVertexGroups != null))
    {
      let groupCounts = new Int32Array(256);
      let numGroups = 0;
      let var3;
      let var4;
      for ((var3 = 0); (var3 < this.vertexCount); (var3++))
      {
        (var4 = this.packedVertexGroups[var3]);
        (groupCounts[var4]++);
        if ((var4 > numGroups))
        {
          (numGroups = var4);
        }
      }
      (this.vertexGroups = new Int32Array((numGroups + 1)));
      for ((var3 = 0); (var3 <= numGroups); (var3++))
      {
        (this.vertexGroups[var3] = new Int32Array(groupCounts[var3]));
        (groupCounts[var3] = 0);
      }
      for ((var3 = 0); (var3 < this.vertexCount); (this.vertexGroups[var4][(groupCounts[var4]++)] = (var3++)))
      {
        (var4 = this.packedVertexGroups[var3]);
      }
      (this.packedVertexGroups = null);
    }
  }

  rotate(orientation) {
    let sin = CircularAngle.SINE[orientation];
    let cos = CircularAngle.COSINE[orientation];
    (this.vertexX.length == this.vertexY.length);
    (this.vertexY.length == this.vertexZ.length);
    for (let i = 0; (i < this.vertexX.length); (i++))
    {
      (this.vertexX[i] = (((this.vertexX[i] * cos) + (this.vertexZ[i] * sin)) >> 16));
      (this.vertexZ[i] = (((this.vertexZ[i] * cos) - (this.vertexX[i] * sin)) >> 16));
    }
    this.reset();
  }

  resetAnim() {
    if ((this.origVX == null))
    {
      return;
    }
    System.arraycopy(this.origVX, 0, this.vertexX, 0, this.origVX.length);
    System.arraycopy(this.origVY, 0, this.vertexY, 0, this.origVY.length);
    System.arraycopy(this.origVZ, 0, this.vertexZ, 0, this.origVZ.length);
  }

  animate(type, frameMap, dx, dy, dz) {
    if ((this.origVX == null))
    {
      (this.origVX = Arrays.copyOf(this.vertexX, this.vertexX.length));
      (this.origVY = Arrays.copyOf(this.vertexY, this.vertexY.length));
      (this.origVZ = Arrays.copyOf(this.vertexZ, this.vertexZ.length));
    }
    let verticesX = this.vertexX;
    let verticesY = this.vertexY;
    let verticesZ = this.vertexZ;
    let var6 = frameMap.length;
    let var7;
    let var8;
    let var11;
    let var12;
    if ((type == 0))
    {
      (var7 = 0);
      (ModelDefinition.animOffsetX = 0);
      (animOffsetY = 0);
      (animOffsetZ = 0);
      for ((var8 = 0); (var8 < var6); (var8++))
      {
        let var9 = frameMap[var8];
        if ((var9 < this.vertexGroups.length))
        {
          let var10 = this.vertexGroups[var9];
          for ((var11 = 0); (var11 < var10.length); (var11++))
          {
            (var12 = var10[var11]);
            (ModelDefinition.animOffsetX += verticesX[var12]);
            (animOffsetY += verticesY[var12]);
            (animOffsetZ += verticesZ[var12]);
            (var7++);
          }
        }
      }
      if ((var7 > 0))
      {
        (ModelDefinition.animOffsetX = (dx + (Math.trunc(ModelDefinition.animOffsetX / var7))));
        (animOffsetY = (dy + (Math.trunc(animOffsetY / var7))));
        (animOffsetZ = (dz + (Math.trunc(animOffsetZ / var7))));
      }
      else
      {
        (ModelDefinition.animOffsetX = dx);
        (animOffsetY = dy);
        (animOffsetZ = dz);
      }
    }
    else
    {
      let var18;
      let var19;
      if ((type == 1))
      {
        for ((var7 = 0); (var7 < var6); (var7++))
        {
          (var8 = frameMap[var7]);
          if ((var8 < this.vertexGroups.length))
          {
            (var18 = this.vertexGroups[var8]);
            for ((var19 = 0); (var19 < var18.length); (var19++))
            {
              (var11 = var18[var19]);
              (verticesX[var11] += dx);
              (verticesY[var11] += dy);
              (verticesZ[var11] += dz);
            }
          }
        }
      }
      else
      if ((type == 2))
      {
        for ((var7 = 0); (var7 < var6); (var7++))
        {
          (var8 = frameMap[var7]);
          if ((var8 < this.vertexGroups.length))
          {
            (var18 = this.vertexGroups[var8]);
            for ((var19 = 0); (var19 < var18.length); (var19++))
            {
              (var11 = var18[var19]);
              (verticesX[var11] -= ModelDefinition.animOffsetX);
              (verticesY[var11] -= animOffsetY);
              (verticesZ[var11] -= animOffsetZ);
              (var12 = ((dx & 255) * 8));
              let var13 = ((dy & 255) * 8);
              let var14 = ((dz & 255) * 8);
              let var15;
              let var16;
              let var17;
              if ((var14 != 0))
              {
                (var15 = CircularAngle.SINE[var14]);
                (var16 = CircularAngle.COSINE[var14]);
                (var17 = (((var15 * verticesY[var11]) + (var16 * verticesX[var11])) >> 16));
                (verticesY[var11] = (((var16 * verticesY[var11]) - (var15 * verticesX[var11])) >> 16));
                (verticesX[var11] = var17);
              }
              if ((var12 != 0))
              {
                (var15 = CircularAngle.SINE[var12]);
                (var16 = CircularAngle.COSINE[var12]);
                (var17 = (((var16 * verticesY[var11]) - (var15 * verticesZ[var11])) >> 16));
                (verticesZ[var11] = (((var15 * verticesY[var11]) + (var16 * verticesZ[var11])) >> 16));
                (verticesY[var11] = var17);
              }
              if ((var13 != 0))
              {
                (var15 = CircularAngle.SINE[var13]);
                (var16 = CircularAngle.COSINE[var13]);
                (var17 = (((var15 * verticesZ[var11]) + (var16 * verticesX[var11])) >> 16));
                (verticesZ[var11] = (((var16 * verticesZ[var11]) - (var15 * verticesX[var11])) >> 16));
                (verticesX[var11] = var17);
              }
              (verticesX[var11] += ModelDefinition.animOffsetX);
              (verticesY[var11] += animOffsetY);
              (verticesZ[var11] += animOffsetZ);
            }
          }
        }
      }
      else
      if ((type == 3))
      {
        for ((var7 = 0); (var7 < var6); (var7++))
        {
          (var8 = frameMap[var7]);
          if ((var8 < this.vertexGroups.length))
          {
            (var18 = this.vertexGroups[var8]);
            for ((var19 = 0); (var19 < var18.length); (var19++))
            {
              (var11 = var18[var19]);
              (verticesX[var11] -= ModelDefinition.animOffsetX);
              (verticesY[var11] -= animOffsetY);
              (verticesZ[var11] -= animOffsetZ);
              (verticesX[var11] = (Math.trunc((dx * verticesX[var11]) / 128)));
              (verticesY[var11] = (Math.trunc((dy * verticesY[var11]) / 128)));
              (verticesZ[var11] = (Math.trunc((dz * verticesZ[var11]) / 128)));
              (verticesX[var11] += ModelDefinition.animOffsetX);
              (verticesY[var11] += animOffsetY);
              (verticesZ[var11] += animOffsetZ);
            }
          }
        }
      }
      else
      if ((type == 5))
      {
      }
    }
  }

  method1493() {
    let var1;
    for ((var1 = 0); (var1 < this.vertexCount); (var1++))
    {
      (this.vertexZ[var1] = (-this.vertexZ[var1]));
    }
    for ((var1 = 0); (var1 < this.faceCount); (var1++))
    {
      let var2 = this.faceIndices1[var1];
      (this.faceIndices1[var1] = this.faceIndices3[var1]);
      (this.faceIndices3[var1] = var2);
    }
    this.reset();
  }

  rotate1() {
    for (let var1 = 0; (var1 < this.vertexCount); (var1++))
    {
      let var2 = this.vertexX[var1];
      (this.vertexX[var1] = this.vertexZ[var1]);
      (this.vertexZ[var1] = (-var2));
    }
    this.reset();
  }

  rotate2() {
    for (let var1 = 0; (var1 < this.vertexCount); (var1++))
    {
      (this.vertexX[var1] = (-this.vertexX[var1]));
      (this.vertexZ[var1] = (-this.vertexZ[var1]));
    }
    this.reset();
  }

  rotate3() {
    for (let var1 = 0; (var1 < this.vertexCount); (var1++))
    {
      let var2 = this.vertexZ[var1];
      (this.vertexZ[var1] = this.vertexX[var1]);
      (this.vertexX[var1] = (-var2));
    }
    this.reset();
  }

  reset() {
    (this.vertexNormals = null);
    (this.faceNormals = null);
    (this.faceTextureUCoordinates = (this.faceTextureVCoordinates = null));
  }

  resize(var1, var2, var3) {
    for (let var4 = 0; (var4 < this.vertexCount); (var4++))
    {
      (this.vertexX[var4] = (Math.trunc((this.vertexX[var4] * var1) / 128)));
      (this.vertexY[var4] = (Math.trunc((var2 * this.vertexY[var4]) / 128)));
      (this.vertexZ[var4] = (Math.trunc((var3 * this.vertexZ[var4]) / 128)));
    }
    this.reset();
  }

  recolor(var1, var2) {
    for (let var3 = 0; (var3 < this.faceCount); (var3++))
    {
      if ((this.faceColors[var3] == var1))
      {
        (this.faceColors[var3] = var2);
      }
    }
  }

  retexture(var1, var2) {
    if ((this.faceTextures != null))
    {
      for (let var3 = 0; (var3 < this.faceCount); (var3++))
      {
        if ((this.faceTextures[var3] == var1))
        {
          (this.faceTextures[var3] = var2);
        }
      }
    }
  }

  move(xOffset, yOffset, zOffset) {
    for (let i = 0; (i < this.vertexCount); (i++))
    {
      (this.vertexX[i] += xOffset);
      (this.vertexY[i] += yOffset);
      (this.vertexZ[i] += zOffset);
    }
    this.reset();
  }

  computeMaxPriority() {
    if ((this.faceRenderPriorities == null))
    {
      return;
    }
    for (let i = 0; (i < this.faceCount); (i++))
    {
      if ((this.faceRenderPriorities[i] > this.maxPriority))
      {
        (this.maxPriority = this.faceRenderPriorities[i]);
      }
    }
  }

}

