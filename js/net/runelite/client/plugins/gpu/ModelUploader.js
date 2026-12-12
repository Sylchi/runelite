import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { VAO } from './VAO.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Model } from '../../../api/Model.js';
import { Perspective } from '../../../api/Perspective.js';
import { Projection } from '../../../api/Projection.js';
import { Float } from '../../../../../../tools/runtime/java/lang/Float.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';

export class ModelUploader {
  distances = 0;
  zsortHead;
  zsortHead;
  zsortHead;
  modelProjectedX;
  modelProjectedY;
  modelLocalX;
  modelLocalY;
  modelLocalZ;
  numOfPriority = 0;
  eq10 = 0;
  eq11 = 0;
  lt10 = 0;
  orderedFaces = 0;
  vertexBuffer = 0;
  u;
  u;
  static __f_MAX_VERTEX_COUNT_done = false;
  static get MAX_VERTEX_COUNT() {
    if (!ModelUploader.__f_MAX_VERTEX_COUNT_done) { ModelUploader.__f_MAX_VERTEX_COUNT_done = true; ModelUploader.__f_MAX_VERTEX_COUNT = 6500; }
    return ModelUploader.__f_MAX_VERTEX_COUNT;
  }
  static set MAX_VERTEX_COUNT(v) { ModelUploader.__f_MAX_VERTEX_COUNT = v; ModelUploader.__f_MAX_VERTEX_COUNT_done = true; }
  static __f_MAX_FACE_COUNT_done = false;
  static get MAX_FACE_COUNT() {
    if (!ModelUploader.__f_MAX_FACE_COUNT_done) { ModelUploader.__f_MAX_FACE_COUNT_done = true; ModelUploader.__f_MAX_FACE_COUNT = 8192; }
    return ModelUploader.__f_MAX_FACE_COUNT;
  }
  static set MAX_FACE_COUNT(v) { ModelUploader.__f_MAX_FACE_COUNT = v; ModelUploader.__f_MAX_FACE_COUNT_done = true; }
  static __f_MAX_DIAMETER_done = false;
  static get MAX_DIAMETER() {
    if (!ModelUploader.__f_MAX_DIAMETER_done) { ModelUploader.__f_MAX_DIAMETER_done = true; ModelUploader.__f_MAX_DIAMETER = 6000; }
    return ModelUploader.__f_MAX_DIAMETER;
  }
  static set MAX_DIAMETER(v) { ModelUploader.__f_MAX_DIAMETER = v; ModelUploader.__f_MAX_DIAMETER_done = true; }
  static __f_MAX_FACES_PER_PRIORITY_done = false;
  static get MAX_FACES_PER_PRIORITY() {
    if (!ModelUploader.__f_MAX_FACES_PER_PRIORITY_done) { ModelUploader.__f_MAX_FACES_PER_PRIORITY_done = true; ModelUploader.__f_MAX_FACES_PER_PRIORITY = 4000; }
    return ModelUploader.__f_MAX_FACES_PER_PRIORITY;
  }
  static set MAX_FACES_PER_PRIORITY(v) { ModelUploader.__f_MAX_FACES_PER_PRIORITY = v; ModelUploader.__f_MAX_FACES_PER_PRIORITY_done = true; }
  static __f_FACE_SIZE_done = false;
  static get FACE_SIZE() {
    if (!ModelUploader.__f_FACE_SIZE_done) { ModelUploader.__f_FACE_SIZE_done = true; ModelUploader.__f_FACE_SIZE = ((VAO.VERT_SIZE >> 2) * 3); }
    return ModelUploader.__f_FACE_SIZE;
  }
  static set FACE_SIZE(v) { ModelUploader.__f_FACE_SIZE = v; ModelUploader.__f_FACE_SIZE_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (ModelUploader.__clinitDone) return;
    ModelUploader.__clinitDone = true;
  }

  static ModelUploader$init() {
    ModelUploader.__clinit();
    (this.distances = new Int32Array(ModelUploader.MAX_VERTEX_COUNT));
    (this.zsortHead = new Uint16Array(ModelUploader.MAX_DIAMETER));
    (zsortTail = new Uint16Array(ModelUploader.MAX_DIAMETER));
    (zsortNext = new Uint16Array(ModelUploader.MAX_FACE_COUNT));
    (this.modelProjectedX = new Float32Array(ModelUploader.MAX_VERTEX_COUNT));
    (this.modelProjectedY = new Float32Array(ModelUploader.MAX_VERTEX_COUNT));
    (this.modelLocalX = new Float32Array(ModelUploader.MAX_VERTEX_COUNT));
    (this.modelLocalY = new Float32Array(ModelUploader.MAX_VERTEX_COUNT));
    (this.modelLocalZ = new Float32Array(ModelUploader.MAX_VERTEX_COUNT));
    (this.numOfPriority = new Int32Array(12));
    (this.eq10 = new Int32Array(ModelUploader.MAX_FACES_PER_PRIORITY));
    (this.eq11 = new Int32Array(ModelUploader.MAX_FACES_PER_PRIORITY));
    (this.lt10 = new Int32Array(12));
    (this.orderedFaces = new Int32Array(12));
    (this.vertexBuffer = new Int32Array((ModelUploader.MAX_FACE_COUNT * ModelUploader.FACE_SIZE)));
    (this.u = new Float32Array(3));
    (v = new Float32Array(3));
  }

  uploadSortedModel(rt, proj, model, orientation, x, y, z, cameraX, cameraY, cameraZ, opaqueBuffer, alphaBuffer, prioritySort) {
    let vertexCount = model.getVerticesCount();
    let verticesX = model.getVerticesX();
    let verticesY = model.getVerticesY();
    let verticesZ = model.getVerticesZ();
    let faceCount = Math.min(model.getFaceCount(), ModelUploader.MAX_FACE_COUNT);
    let indices1 = model.getFaceIndices1();
    let indices2 = model.getFaceIndices2();
    let indices3 = model.getFaceIndices3();
    let faceColors1 = model.getFaceColors1();
    let faceColors2 = model.getFaceColors2();
    let faceColors3 = model.getFaceColors3();
    let faceRenderPriorities = model.getFaceRenderPriorities();
    let faceTextures = model.getFaceTextures();
    let transparencies = model.getFaceTransparencies();
    let modelTransparency = model.getTransparency();
    let bias = model.getFaceBias();
    let orientSine = 0;
    let orientCosine = 0;
    let modelCameraX = (cameraX - x);
    let modelCameraY = (cameraY - y);
    let modelCameraZ = (cameraZ - z);
    if ((orientation != 0))
    {
      (orientSine = Perspective.SINEF[orientation]);
      (orientCosine = Perspective.COSINEF[orientation]);
      let inverseOrientation = ((2048 - orientation) & 2047);
      let inverseSine = Perspective.SINE[inverseOrientation];
      let inverseCosine = Perspective.COSINE[inverseOrientation];
      let cameraX0 = modelCameraX;
      (modelCameraX = (((modelCameraZ * inverseSine) + (cameraX0 * inverseCosine)) >> 16));
      (modelCameraZ = (((modelCameraZ * inverseCosine) - (cameraX0 * inverseSine)) >> 16));
    }
    let p = proj.project(x, y, z, rt.tmp);
    let zero = ((p[2]) | 0);
    for (let v = 0; (v < vertexCount); (v++))
    {
      let vertexX = verticesX[v];
      let vertexY = verticesY[v];
      let vertexZ = verticesZ[v];
      if ((orientation != 0))
      {
        let x0 = vertexX;
        (vertexX = ((vertexZ * orientSine) + (x0 * orientCosine)));
        (vertexZ = ((vertexZ * orientCosine) - (x0 * orientSine)));
      }
      (vertexX += x);
      (vertexY += y);
      (vertexZ += z);
      (this.modelLocalX[v] = vertexX);
      (this.modelLocalY[v] = vertexY);
      (this.modelLocalZ[v] = vertexZ);
      (p = proj.project(vertexX, vertexY, vertexZ, rt.tmp));
      (this.distances[v] = (((p[2]) | 0) - zero));
      if ((p[2] >= 50))
      {
        (this.modelProjectedX[v] = (Math.trunc(p[0] / p[2])));
        (this.modelProjectedY[v] = (Math.trunc(p[1] / p[2])));
      }
      else
      {
        (this.modelProjectedX[v] = (-5000));
      }
    }
    let diameter = model.getDiameter();
    let radius = model.getRadius();
    if ((diameter >= ModelUploader.MAX_DIAMETER))
    {
      return 0;
    }
    Arrays.fill(this.zsortHead, 0, diameter, (((-1)) & 0xffff));
    Arrays.fill(zsortTail, 0, diameter, (((-1)) & 0xffff));
    let minFz = diameter;
    let maxFz = 0;
    for (let faceIdx = 0; (faceIdx < faceCount); (faceIdx++))
    {
      if ((faceColors3[faceIdx] != (-2)))
      {
        let v1 = indices1[faceIdx];
        let v2 = indices2[faceIdx];
        let v3 = indices3[faceIdx];
        let aX = this.modelProjectedX[v1];
        let aY = this.modelProjectedY[v1];
        let bX = this.modelProjectedX[v2];
        let bY = this.modelProjectedY[v2];
        let cX = this.modelProjectedX[v3];
        let cY = this.modelProjectedY[v3];
        if (((((aX == (-5000)) || (bX == (-5000))) || (cX == (-5000))) || ((((aX - bX) * (cY - bY)) - ((cX - bX) * (aY - bY))) > 0)))
        {
          let distance = (radius + (Math.trunc(((this.distances[v1] + this.distances[v2]) + this.distances[v3]) / 3)));
          ((distance >= 0) && (distance < diameter));
          if ((zsortTail[distance] == (((-1)) & 0xffff)))
          {
            (this.zsortHead[distance] = (zsortTail[distance] = faceIdx));
            (zsortNext[faceIdx] = (((-1)) & 0xffff));
          }
          else
          {
            let lastFace = zsortTail[distance];
            (zsortNext[lastFace] = faceIdx);
            (zsortNext[faceIdx] = (((-1)) & 0xffff));
            (zsortTail[distance] = faceIdx);
          }
          (minFz = Math.min(minFz, distance));
          (maxFz = Math.max(maxFz, distance));
          ModelUploader.computeFaceUvs(model, faceIdx, modelCameraX, modelCameraY, modelCameraZ, true, this.u, v);
          let su0 = (((this.u[0] * 256)) | 0);
          let sv0 = (((v[0] * 256)) | 0);
          let su1 = (((this.u[1] * 256)) | 0);
          let sv1 = (((v[1] * 256)) | 0);
          let su2 = (((this.u[2] * 256)) | 0);
          let sv2 = (((v[2] * 256)) | 0);
          let color1 = faceColors1[faceIdx];
          let color2 = faceColors2[faceIdx];
          let color3 = faceColors3[faceIdx];
          if ((color3 == (-1)))
          {
            (color2 = (color3 = color1));
          }
          if (((faceTextures == null) || (faceTextures[faceIdx] == (-1))))
          {
            if ((model.getOverrideAmount() > 0))
            {
              (color1 = ModelUploader.interpolateHSL(color1, model.getOverrideHue(), model.getOverrideSaturation(), model.getOverrideLuminance(), model.getOverrideAmount()));
              (color2 = ModelUploader.interpolateHSL(color2, model.getOverrideHue(), model.getOverrideSaturation(), model.getOverrideLuminance(), model.getOverrideAmount()));
              (color3 = ModelUploader.interpolateHSL(color3, model.getOverrideHue(), model.getOverrideSaturation(), model.getOverrideLuminance(), model.getOverrideAmount()));
            }
          }
          let alphaBias = 0;
          (alphaBias |= (ModelUploader.faceTransparency(modelTransparency, ((transparencies != null) ? (transparencies[faceIdx] & 255) : 0)) << 24));
          (alphaBias |= ((bias != null) ? ((bias[faceIdx] & 255) << 16) : 0));
          let texture = ((faceTextures != null) ? (faceTextures[faceIdx] + 1) : 0);
          let vbOff = (faceIdx * ModelUploader.FACE_SIZE);
          (this.vertexBuffer[(vbOff++)] = Float.floatToIntBits(this.modelLocalX[v1]));
          (this.vertexBuffer[(vbOff++)] = Float.floatToIntBits(this.modelLocalY[v1]));
          (this.vertexBuffer[(vbOff++)] = Float.floatToIntBits(this.modelLocalZ[v1]));
          (this.vertexBuffer[(vbOff++)] = (alphaBias | color1));
          (this.vertexBuffer[(vbOff++)] = (((su0 & 65535) << 16) | (texture & 65535)));
          (this.vertexBuffer[(vbOff++)] = (sv0 & 65535));
          (this.vertexBuffer[(vbOff++)] = Float.floatToIntBits(this.modelLocalX[v2]));
          (this.vertexBuffer[(vbOff++)] = Float.floatToIntBits(this.modelLocalY[v2]));
          (this.vertexBuffer[(vbOff++)] = Float.floatToIntBits(this.modelLocalZ[v2]));
          (this.vertexBuffer[(vbOff++)] = (alphaBias | color2));
          (this.vertexBuffer[(vbOff++)] = (((su1 & 65535) << 16) | (texture & 65535)));
          (this.vertexBuffer[(vbOff++)] = (sv1 & 65535));
          (this.vertexBuffer[(vbOff++)] = Float.floatToIntBits(this.modelLocalX[v3]));
          (this.vertexBuffer[(vbOff++)] = Float.floatToIntBits(this.modelLocalY[v3]));
          (this.vertexBuffer[(vbOff++)] = Float.floatToIntBits(this.modelLocalZ[v3]));
          (this.vertexBuffer[(vbOff++)] = (alphaBias | color3));
          (this.vertexBuffer[(vbOff++)] = (((su2 & 65535) << 16) | (texture & 65535)));
          (this.vertexBuffer[(vbOff++)] = (sv2 & 65535));
        }
      }
    }
    let len = 0;
    if (((faceRenderPriorities == null) || (!prioritySort)))
    {
      for (let i = maxFz; (i >= minFz); (i--))
      {
        for (let face = this.zsortHead[i]; (face != (((-1)) & 0xffff)); (face = zsortNext[face]))
        {
          let offset = (face * ModelUploader.FACE_SIZE);
          let b = (((this.vertexBuffer[(offset + 3)] & 4278190080) != 0) ? alphaBuffer : opaqueBuffer);
          b.put(this.vertexBuffer, offset, ModelUploader.FACE_SIZE);
        }
      }
    }
    else
    {
      Arrays.fill(this.numOfPriority, 0);
      Arrays.fill(this.lt10, 0);
      for (let i = maxFz; (i >= minFz); (i--))
      {
        for (let face = this.zsortHead[i]; (face != (((-1)) & 0xffff)); (face = zsortNext[face]))
        {
          let pri = faceRenderPriorities[face];
          let distIdx = (this.numOfPriority[pri]++);
          (this.orderedFaces[pri][distIdx] = face);
          if ((pri < 10))
          {
            (this.lt10[pri] += i);
          }
          else
          if ((pri == 10))
          {
            (this.eq10[distIdx] = i);
          }
          else
          {
            (this.eq11[distIdx] = i);
          }
        }
      }
      let avg12 = 0;
      if (((this.numOfPriority[1] > 0) || (this.numOfPriority[2] > 0)))
      {
        (avg12 = (Math.trunc((this.lt10[1] + this.lt10[2]) / (this.numOfPriority[1] + this.numOfPriority[2]))));
      }
      let avg34 = 0;
      if (((this.numOfPriority[3] > 0) || (this.numOfPriority[4] > 0)))
      {
        (avg34 = (Math.trunc((this.lt10[3] + this.lt10[4]) / (this.numOfPriority[3] + this.numOfPriority[4]))));
      }
      let avg68 = 0;
      if (((this.numOfPriority[6] > 0) || (this.numOfPriority[8] > 0)))
      {
        (avg68 = (Math.trunc((this.lt10[8] + this.lt10[6]) / (this.numOfPriority[8] + this.numOfPriority[6]))));
      }
      let drawnFaces = 0;
      let numDynFaces = this.numOfPriority[10];
      let dynFaces = this.orderedFaces[10];
      let dynFaceDistances = this.eq10;
      if ((drawnFaces == numDynFaces))
      {
        (drawnFaces = 0);
        (numDynFaces = this.numOfPriority[11]);
        (dynFaces = this.orderedFaces[11]);
        (dynFaceDistances = this.eq11);
      }
      let currFaceDistance;
      if ((drawnFaces < numDynFaces))
      {
        (currFaceDistance = dynFaceDistances[drawnFaces]);
      }
      else
      {
        (currFaceDistance = (-1000));
      }
      for (let pri = 0; (pri < 10); (pri++))
      {
        while (((pri == 0) && (currFaceDistance > avg12)))
        {
          let face = dynFaces[(drawnFaces++)];
          let offset = (face * ModelUploader.FACE_SIZE);
          let b = (((this.vertexBuffer[(offset + 3)] & 4278190080) != 0) ? alphaBuffer : opaqueBuffer);
          b.put(this.vertexBuffer, offset, ModelUploader.FACE_SIZE);
          if (((drawnFaces == numDynFaces) && (dynFaces != this.orderedFaces[11])))
          {
            (drawnFaces = 0);
            (numDynFaces = this.numOfPriority[11]);
            (dynFaces = this.orderedFaces[11]);
            (dynFaceDistances = this.eq11);
          }
          if ((drawnFaces < numDynFaces))
          {
            (currFaceDistance = dynFaceDistances[drawnFaces]);
          }
          else
          {
            (currFaceDistance = (-1000));
          }
        }
        while (((pri == 3) && (currFaceDistance > avg34)))
        {
          let face = dynFaces[(drawnFaces++)];
          let offset = (face * ModelUploader.FACE_SIZE);
          let b = (((this.vertexBuffer[(offset + 3)] & 4278190080) != 0) ? alphaBuffer : opaqueBuffer);
          b.put(this.vertexBuffer, offset, ModelUploader.FACE_SIZE);
          if (((drawnFaces == numDynFaces) && (dynFaces != this.orderedFaces[11])))
          {
            (drawnFaces = 0);
            (numDynFaces = this.numOfPriority[11]);
            (dynFaces = this.orderedFaces[11]);
            (dynFaceDistances = this.eq11);
          }
          if ((drawnFaces < numDynFaces))
          {
            (currFaceDistance = dynFaceDistances[drawnFaces]);
          }
          else
          {
            (currFaceDistance = (-1000));
          }
        }
        while (((pri == 5) && (currFaceDistance > avg68)))
        {
          let face = dynFaces[(drawnFaces++)];
          let offset = (face * ModelUploader.FACE_SIZE);
          let b = (((this.vertexBuffer[(offset + 3)] & 4278190080) != 0) ? alphaBuffer : opaqueBuffer);
          b.put(this.vertexBuffer, offset, ModelUploader.FACE_SIZE);
          if (((drawnFaces == numDynFaces) && (dynFaces != this.orderedFaces[11])))
          {
            (drawnFaces = 0);
            (numDynFaces = this.numOfPriority[11]);
            (dynFaces = this.orderedFaces[11]);
            (dynFaceDistances = this.eq11);
          }
          if ((drawnFaces < numDynFaces))
          {
            (currFaceDistance = dynFaceDistances[drawnFaces]);
          }
          else
          {
            (currFaceDistance = (-1000));
          }
        }
        let priNum = this.numOfPriority[pri];
        let priFaces = this.orderedFaces[pri];
        for (let faceIdx = 0; (faceIdx < priNum); (faceIdx++))
        {
          let face = priFaces[faceIdx];
          let offset = (face * ModelUploader.FACE_SIZE);
          let b = (((this.vertexBuffer[(offset + 3)] & 4278190080) != 0) ? alphaBuffer : opaqueBuffer);
          b.put(this.vertexBuffer, offset, ModelUploader.FACE_SIZE);
        }
      }
      while ((currFaceDistance != (-1000)))
      {
        let face = dynFaces[(drawnFaces++)];
        let offset = (face * ModelUploader.FACE_SIZE);
        let b = (((this.vertexBuffer[(offset + 3)] & 4278190080) != 0) ? alphaBuffer : opaqueBuffer);
        b.put(this.vertexBuffer, offset, ModelUploader.FACE_SIZE);
        if (((drawnFaces == numDynFaces) && (dynFaces != this.orderedFaces[11])))
        {
          (drawnFaces = 0);
          (dynFaces = this.orderedFaces[11]);
          (numDynFaces = this.numOfPriority[11]);
          (dynFaceDistances = this.eq11);
        }
        if ((drawnFaces < numDynFaces))
        {
          (currFaceDistance = dynFaceDistances[drawnFaces]);
        }
        else
        {
          (currFaceDistance = (-1000));
        }
      }
    }
    return len;
  }

  static faceTransparency(modelTransparency, faceTransparency) {
    ModelUploader.__clinit();
    if ((modelTransparency == (-1)))
    {
      return 255;
    }
    let t = (modelTransparency & 255);
    if (((t > 0) && (faceTransparency < 253)))
    {
      let a = (((253 - faceTransparency) * t) >> 8);
      (assert((faceTransparency & 255)) == faceTransparency);
      return (faceTransparency + a);
    }
    return faceTransparency;
  }

  uploadTempModel(model, orientation, x, y, z, cameraX, cameraY, cameraZ, buffer) {
    let triangleCount = model.getFaceCount();
    let vertexCount = model.getVerticesCount();
    let verticesX = model.getVerticesX();
    let verticesY = model.getVerticesY();
    let verticesZ = model.getVerticesZ();
    let indices1 = model.getFaceIndices1();
    let indices2 = model.getFaceIndices2();
    let indices3 = model.getFaceIndices3();
    let color1s = model.getFaceColors1();
    let color2s = model.getFaceColors2();
    let color3s = model.getFaceColors3();
    let transparencies = model.getFaceTransparencies();
    let faceTextures = model.getFaceTextures();
    let bias = model.getFaceBias();
    let overrideAmount = model.getOverrideAmount();
    let overrideHue = model.getOverrideHue();
    let overrideSat = model.getOverrideSaturation();
    let overrideLum = model.getOverrideLuminance();
    let orientSine = 0;
    let orientCosine = 0;
    let modelCameraX = (cameraX - x);
    let modelCameraY = (cameraY - y);
    let modelCameraZ = (cameraZ - z);
    if ((orientation != 0))
    {
      (orientSine = Perspective.SINEF[orientation]);
      (orientCosine = Perspective.COSINEF[orientation]);
      let inverseOrientation = ((2048 - orientation) & 2047);
      let inverseSine = Perspective.SINE[inverseOrientation];
      let inverseCosine = Perspective.COSINE[inverseOrientation];
      let cameraX0 = modelCameraX;
      (modelCameraX = (((modelCameraZ * inverseSine) + (cameraX0 * inverseCosine)) >> 16));
      (modelCameraZ = (((modelCameraZ * inverseCosine) - (cameraX0 * inverseSine)) >> 16));
    }
    for (let v = 0; (v < vertexCount); (v++))
    {
      let vertexX = verticesX[v];
      let vertexY = verticesY[v];
      let vertexZ = verticesZ[v];
      if ((orientation != 0))
      {
        let x0 = vertexX;
        (vertexX = ((vertexZ * orientSine) + (x0 * orientCosine)));
        (vertexZ = ((vertexZ * orientCosine) - (x0 * orientSine)));
      }
      (vertexX += x);
      (vertexY += y);
      (vertexZ += z);
      (this.modelLocalX[v] = vertexX);
      (this.modelLocalY[v] = vertexY);
      (this.modelLocalZ[v] = vertexZ);
    }
    let len = 0;
    for (let face = 0; (face < triangleCount); (face++))
    {
      let color1 = color1s[face];
      let color2 = color2s[face];
      let color3 = color3s[face];
      if ((color3 == (-1)))
      {
        (color2 = (color3 = color1));
      }
      else
      if ((color3 == (-2)))
      {
        continue;
      }
      if (((faceTextures == null) || (faceTextures[face] == (-1))))
      {
        if ((overrideAmount > 0))
        {
          (color1 = ModelUploader.interpolateHSL(color1, overrideHue, overrideSat, overrideLum, overrideAmount));
          (color2 = ModelUploader.interpolateHSL(color2, overrideHue, overrideSat, overrideLum, overrideAmount));
          (color3 = ModelUploader.interpolateHSL(color3, overrideHue, overrideSat, overrideLum, overrideAmount));
        }
      }
      let triangleA = indices1[face];
      let triangleB = indices2[face];
      let triangleC = indices3[face];
      let vx1 = this.modelLocalX[triangleA];
      let vy1 = this.modelLocalY[triangleA];
      let vz1 = this.modelLocalZ[triangleA];
      let vx2 = this.modelLocalX[triangleB];
      let vy2 = this.modelLocalY[triangleB];
      let vz2 = this.modelLocalZ[triangleB];
      let vx3 = this.modelLocalX[triangleC];
      let vy3 = this.modelLocalY[triangleC];
      let vz3 = this.modelLocalZ[triangleC];
      ModelUploader.computeFaceUvs(model, face, modelCameraX, modelCameraY, modelCameraZ, true, this.u, v);
      let su0 = (((this.u[0] * 256)) | 0);
      let sv0 = (((v[0] * 256)) | 0);
      let su1 = (((this.u[1] * 256)) | 0);
      let sv1 = (((v[1] * 256)) | 0);
      let su2 = (((this.u[2] * 256)) | 0);
      let sv2 = (((v[2] * 256)) | 0);
      let alphaBias = 0;
      (alphaBias |= ((transparencies != null) ? ((transparencies[face] & 255) << 24) : 0));
      (alphaBias |= ((bias != null) ? ((bias[face] & 255) << 16) : 0));
      let texture = ((faceTextures != null) ? (faceTextures[face] + 1) : 0);
      ModelUploader.putfff4(buffer, vx1, vy1, vz1, (alphaBias | color1));
      ModelUploader.put2222(buffer, texture, su0, sv0, 0);
      ModelUploader.putfff4(buffer, vx2, vy2, vz2, (alphaBias | color2));
      ModelUploader.put2222(buffer, texture, su1, sv1, 0);
      ModelUploader.putfff4(buffer, vx3, vy3, vz3, (alphaBias | color3));
      ModelUploader.put2222(buffer, texture, su2, sv2, 0);
      (len += 3);
    }
    return len;
  }

  static put2222(vb, x, y, z, w) {
    ModelUploader.__clinit();
    vb.put((((y & 65535) << 16) | (x & 65535)));
    vb.put((((w & 65535) << 16) | (z & 65535)));
  }

  static putfff4(vb, x, y, z, w) {
    ModelUploader.__clinit();
    vb.put(Float.floatToIntBits(x));
    vb.put(Float.floatToIntBits(y));
    vb.put(Float.floatToIntBits(z));
    vb.put(w);
  }

  static interpolateHSL(hsl, hue2, sat2, lum2, lerp) {
    ModelUploader.__clinit();
    let hue = ((hsl >> 10) & 63);
    let sat = ((hsl >> 7) & 7);
    let lum = (hsl & 127);
    let var9 = (lerp & 255);
    if ((hue2 != (-1)))
    {
      (hue += ((var9 * (hue2 - hue)) >> 7));
    }
    if ((sat2 != (-1)))
    {
      (sat += ((var9 * (sat2 - sat)) >> 7));
    }
    if ((lum2 != (-1)))
    {
      (lum += ((var9 * (lum2 - lum)) >> 7));
    }
    return ((((hue << 10) | (sat << 7)) | lum) & 65535);
  }

  static computeFaceUvs(model, face, cameraX, cameraY, cameraZ, project, u, v) {
    ModelUploader.__clinit();
    let vertexX = model.getVerticesX();
    let vertexY = model.getVerticesY();
    let vertexZ = model.getVerticesZ();
    let indices1 = model.getFaceIndices1();
    let indices2 = model.getFaceIndices2();
    let indices3 = model.getFaceIndices3();
    let textureFaces = model.getTextureFaces();
    let texIndices1 = model.getTexIndices1();
    let texIndices2 = model.getTexIndices2();
    let texIndices3 = model.getTexIndices3();
    if (((textureFaces != null) && (textureFaces[face] != (-1))))
    {
      let triangleA = indices1[face];
      let triangleB = indices2[face];
      let triangleC = indices3[face];
      let tfaceIdx = (textureFaces[face] & 255);
      let texA = texIndices1[tfaceIdx];
      let texB = texIndices2[tfaceIdx];
      let texC = texIndices3[tfaceIdx];
      let t1x = vertexX[texA];
      let t1y = vertexY[texA];
      let t1z = vertexZ[texA];
      let tangentX = (vertexX[texB] - t1x);
      let tangentY = (vertexY[texB] - t1y);
      let tangentZ = (vertexZ[texB] - t1z);
      let bitangentX = (vertexX[texC] - t1x);
      let bitangentY = (vertexY[texC] - t1y);
      let bitangentZ = (vertexZ[texC] - t1z);
      let normalX = ((tangentY * bitangentZ) - (tangentZ * bitangentY));
      let normalY = ((tangentZ * bitangentX) - (tangentX * bitangentZ));
      let normalZ = ((tangentX * bitangentY) - (tangentY * bitangentX));
      let faceAx = vertexX[triangleA];
      let faceAy = vertexY[triangleA];
      let faceAz = vertexZ[triangleA];
      let faceBx = vertexX[triangleB];
      let faceBy = vertexY[triangleB];
      let faceBz = vertexZ[triangleB];
      let faceCx = vertexX[triangleC];
      let faceCy = vertexY[triangleC];
      let faceCz = vertexZ[triangleC];
      if (project)
      {
        let rayX = (cameraX - faceAx);
        let rayY = (cameraY - faceAy);
        let rayZ = (cameraZ - faceAz);
        let scale = (Math.trunc(((((t1x - faceAx) * normalX) + ((t1y - faceAy) * normalY)) + ((t1z - faceAz) * normalZ)) / (((rayX * normalX) + (rayY * normalY)) + (rayZ * normalZ))));
        (faceAx += (rayX * scale));
        (faceAy += (rayY * scale));
        (faceAz += (rayZ * scale));
        (rayX = (cameraX - faceBx));
        (rayY = (cameraY - faceBy));
        (rayZ = (cameraZ - faceBz));
        (scale = (Math.trunc(((((vertexX[texB] - faceBx) * normalX) + ((vertexY[texB] - faceBy) * normalY)) + ((vertexZ[texB] - faceBz) * normalZ)) / (((rayX * normalX) + (rayY * normalY)) + (rayZ * normalZ)))));
        (faceBx += (rayX * scale));
        (faceBy += (rayY * scale));
        (faceBz += (rayZ * scale));
        (rayX = (cameraX - faceCx));
        (rayY = (cameraY - faceCy));
        (rayZ = (cameraZ - faceCz));
        (scale = (Math.trunc(((((vertexX[texC] - faceCx) * normalX) + ((vertexY[texC] - faceCy) * normalY)) + ((vertexZ[texC] - faceCz) * normalZ)) / (((rayX * normalX) + (rayY * normalY)) + (rayZ * normalZ)))));
        (faceCx += (rayX * scale));
        (faceCy += (rayY * scale));
        (faceCz += (rayZ * scale));
      }
      let relativeAx = (faceAx - t1x);
      let relativeAy = (faceAy - t1y);
      let relativeAz = (faceAz - t1z);
      let relativeBx = (faceBx - t1x);
      let relativeBy = (faceBy - t1y);
      let relativeBz = (faceBz - t1z);
      let relativeCx = (faceCx - t1x);
      let relativeCy = (faceCy - t1y);
      let relativeCz = (faceCz - t1z);
      let uAxisX = ((bitangentY * normalZ) - (bitangentZ * normalY));
      let uAxisY = ((bitangentZ * normalX) - (bitangentX * normalZ));
      let uAxisZ = ((bitangentX * normalY) - (bitangentY * normalX));
      let inverseUDenominator = (1 / (((uAxisX * tangentX) + (uAxisY * tangentY)) + (uAxisZ * tangentZ)));
      (u[0] = ((((uAxisX * relativeAx) + (uAxisY * relativeAy)) + (uAxisZ * relativeAz)) * inverseUDenominator));
      (u[1] = ((((uAxisX * relativeBx) + (uAxisY * relativeBy)) + (uAxisZ * relativeBz)) * inverseUDenominator));
      (u[2] = ((((uAxisX * relativeCx) + (uAxisY * relativeCy)) + (uAxisZ * relativeCz)) * inverseUDenominator));
      let vAxisX = ((tangentY * normalZ) - (tangentZ * normalY));
      let vAxisY = ((tangentZ * normalX) - (tangentX * normalZ));
      let vAxisZ = ((tangentX * normalY) - (tangentY * normalX));
      let inverseVDenominator = (1 / (((vAxisX * bitangentX) + (vAxisY * bitangentY)) + (vAxisZ * bitangentZ)));
      (v[0] = ((((vAxisX * relativeAx) + (vAxisY * relativeAy)) + (vAxisZ * relativeAz)) * inverseVDenominator));
      (v[1] = ((((vAxisX * relativeBx) + (vAxisY * relativeBy)) + (vAxisZ * relativeBz)) * inverseVDenominator));
      (v[2] = ((((vAxisX * relativeCx) + (vAxisY * relativeCy)) + (vAxisZ * relativeCz)) * inverseVDenominator));
    }
    else
    {
      (u[0] = 0);
      (v[0] = 0);
      (u[1] = 1);
      (v[1] = 0);
      (u[2] = 0);
      (v[2] = 1);
    }
  }

}

export const MAX_DIAMETER = ModelUploader.MAX_DIAMETER;
export const MAX_VERTEX_COUNT = ModelUploader.MAX_VERTEX_COUNT;

