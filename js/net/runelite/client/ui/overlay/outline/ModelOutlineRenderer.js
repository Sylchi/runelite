import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { IntBlockBuffer } from './IntBlockBuffer.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { Comparator } from '../../../../../../../tools/runtime/java/util/Comparator.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Actor } from '../../../../api/Actor.js';
import { Client } from '../../../../api/Client.js';
import { DecorativeObject } from '../../../../api/DecorativeObject.js';
import { GameObject } from '../../../../api/GameObject.js';
import { GraphicsObject } from '../../../../api/GraphicsObject.js';
import { GroundObject } from '../../../../api/GroundObject.js';
import { ItemLayer } from '../../../../api/ItemLayer.js';
import { MainBufferProvider } from '../../../../api/MainBufferProvider.js';
import { Model } from '../../../../api/Model.js';
import { Perspective } from '../../../../api/Perspective.js';
import { Renderable } from '../../../../api/Renderable.js';
import { RuneLiteObject } from '../../../../api/RuneLiteObject.js';
import { TileItem } from '../../../../api/TileItem.js';
import { TileObject } from '../../../../api/TileObject.js';
import { WallObject } from '../../../../api/WallObject.js';
import { WorldView } from '../../../../api/WorldView.js';
import { LocalPoint } from '../../../../api/coords/LocalPoint.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class ModelOutlineRenderer {
  static __f_MAX_OUTLINE_WIDTH_done = false;
  static get MAX_OUTLINE_WIDTH() {
    if (!ModelOutlineRenderer.__f_MAX_OUTLINE_WIDTH_done) { ModelOutlineRenderer.__f_MAX_OUTLINE_WIDTH_done = true; ModelOutlineRenderer.__f_MAX_OUTLINE_WIDTH = 50; }
    return ModelOutlineRenderer.__f_MAX_OUTLINE_WIDTH;
  }
  static set MAX_OUTLINE_WIDTH(v) { ModelOutlineRenderer.__f_MAX_OUTLINE_WIDTH = v; ModelOutlineRenderer.__f_MAX_OUTLINE_WIDTH_done = true; }
  static __f_MAX_FEATHER_done = false;
  static get MAX_FEATHER() {
    if (!ModelOutlineRenderer.__f_MAX_FEATHER_done) { ModelOutlineRenderer.__f_MAX_FEATHER_done = true; ModelOutlineRenderer.__f_MAX_FEATHER = 4; }
    return ModelOutlineRenderer.__f_MAX_FEATHER;
  }
  static set MAX_FEATHER(v) { ModelOutlineRenderer.__f_MAX_FEATHER = v; ModelOutlineRenderer.__f_MAX_FEATHER_done = true; }
  static __f_DIRECT_WRITE_OUTLINE_WIDTH_THRESHOLD_done = false;
  static get DIRECT_WRITE_OUTLINE_WIDTH_THRESHOLD() {
    if (!ModelOutlineRenderer.__f_DIRECT_WRITE_OUTLINE_WIDTH_THRESHOLD_done) { ModelOutlineRenderer.__f_DIRECT_WRITE_OUTLINE_WIDTH_THRESHOLD_done = true; ModelOutlineRenderer.__f_DIRECT_WRITE_OUTLINE_WIDTH_THRESHOLD = 10; }
    return ModelOutlineRenderer.__f_DIRECT_WRITE_OUTLINE_WIDTH_THRESHOLD;
  }
  static set DIRECT_WRITE_OUTLINE_WIDTH_THRESHOLD(v) { ModelOutlineRenderer.__f_DIRECT_WRITE_OUTLINE_WIDTH_THRESHOLD = v; ModelOutlineRenderer.__f_DIRECT_WRITE_OUTLINE_WIDTH_THRESHOLD_done = true; }
  client;
  projectedVerticesX = new Int32Array(6500);
  projectedVerticesY = new Int32Array(6500);
  clipX1 = 0;
  clipY1 = 0;
  clipX2 = 0;
  clipY2 = 0;
  croppedX1 = 0;
  croppedY1 = 0;
  croppedX2 = 0;
  croppedY2 = 0;
  croppedWidth = 0;
  croppedHeight = 0;
  visited = new Int32Array(0);
  outlinePixelsBlockBuffer = new IntBlockBuffer();
  outlinePixelsBlockIndices = new Int32Array(0);
  outlinePixelsBlockIndicesLengths = new Int32Array(0);
  outlinePixelsLastBlockLength = 0;
  outlineArrayWidth = 0;
  precomputedGroupIndices = new Array(0);
  precomputedDistanceDeltas = new Array(0);

  static __ctorParams = {
    1: [{ type: "Client" }],
  };

  constructor(client) {
    (this.client = client);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ModelOutlineRenderer.__clinitDone) return;
    ModelOutlineRenderer.__clinitDone = true;
  }

  static nextPowerOfTwo(value_) {
    ModelOutlineRenderer.__clinit();
    (value_--);
    (value_ |= (value_ >> 1));
    (value_ |= (value_ >> 2));
    (value_ |= (value_ >> 4));
    (value_ |= (value_ >> 8));
    (value_ |= (value_ >> 16));
    (value_++);
    return value_;
  }

  static cullFace(x1, y1, x2, y2, x3, y3) {
    ModelOutlineRenderer.__clinit();
    return ((((y2 - y1) * (x3 - x2)) - ((x2 - x1) * (y3 - y2))) <= 0);
  }

  getPriorityList(outlineWidth, feather) {
    if ((this.precomputedGroupIndices.length <= outlineWidth))
    {
      (this.precomputedGroupIndices = Arrays.copyOf(this.precomputedGroupIndices, (outlineWidth + 1)));
    }
    if ((this.precomputedGroupIndices[outlineWidth] == null))
    {
      (this.precomputedGroupIndices[outlineWidth] = new Array((feather + 1)));
    }
    else
    if ((this.precomputedGroupIndices[outlineWidth].length <= feather))
    {
      (this.precomputedGroupIndices[outlineWidth] = Arrays.copyOf(this.precomputedGroupIndices[outlineWidth], (feather + 1)));
    }
    if ((this.precomputedGroupIndices[outlineWidth][feather] == null))
    {
      let fadedDistance = ((feather / ModelOutlineRenderer.MAX_FEATHER) * (outlineWidth - 0.5));
      let ps = new ArrayList();
      for (let x = 0; (x <= outlineWidth); (x++))
      {
        for (let y = 0; (y <= outlineWidth); (y++))
        {
          if (((x == 0) && (y == 0)))
          {
            continue;
          }
          let dist = Math.hypot(x, y);
          if ((dist > outlineWidth))
          {
            continue;
          }
          let outerDist = ((outlineWidth - dist) + 0.5);
          let multipliedAlpha = ((outerDist < fadedDistance) ? (Math.trunc(outerDist / fadedDistance)) : 1);
          ps.add(new PixelDistanceGroupIndex(dist, (x + (y * this.outlineArrayWidth)), multipliedAlpha));
        }
      }
      ps.sort(Comparator.comparingDouble(__mref(PixelDistanceGroupIndex, "getDistance")));
      (this.precomputedGroupIndices[outlineWidth][feather] = ps.toArray(new Array(0)));
    }
    return this.precomputedGroupIndices[outlineWidth][feather];
  }

  ensureDistanceDeltasCreated(outlineWidth) {
    if ((this.precomputedDistanceDeltas.length <= outlineWidth))
    {
      (this.precomputedDistanceDeltas = Arrays.copyOf(this.precomputedDistanceDeltas, (outlineWidth + 1)));
    }
    if ((this.precomputedDistanceDeltas[outlineWidth] == null))
    {
      (this.precomputedDistanceDeltas[outlineWidth] = new Array(4));
    }
    if ((this.precomputedDistanceDeltas[outlineWidth][0] != null))
    {
      return;
    }
    let distances = new ArrayList();
    for (let dy = (-outlineWidth); (dy <= outlineWidth); (dy++))
    {
      for (let dx = 1; (dx <= outlineWidth); (dx++))
      {
        if ((Math.abs(dy) > dx))
        {
          continue;
        }
        let dist = Math.hypot(dx, dy);
        if ((dist > outlineWidth))
        {
          continue;
        }
        distances.add(new PixelDistanceDelta(dx, dy));
      }
    }
    for (let direction = 0; (direction < 4); (direction++))
    {
      (this.precomputedDistanceDeltas[outlineWidth][direction] = distances.toArray(new Array(0)));
      for (let i = 0; (i < distances.size()); (i++))
      {
        let pdd = distances.get_(i);
        distances.set_(i, new PixelDistanceDelta(pdd.dy, (-pdd.dx)));
      }
    }
  }

  enqueueOutlinePixel(distanceGroupIndex, x, y) {
    if ((this.outlinePixelsLastBlockLength[distanceGroupIndex] == IntBlockBuffer.BLOCK_SIZE))
    {
      let minimumBlockIndicesSize = (this.outlinePixelsBlockIndicesLengths[distanceGroupIndex] + 1);
      if ((minimumBlockIndicesSize > this.outlinePixelsBlockIndices[distanceGroupIndex].length))
      {
        (this.outlinePixelsBlockIndices[distanceGroupIndex] = Arrays.copyOf(this.outlinePixelsBlockIndices[distanceGroupIndex], ModelOutlineRenderer.nextPowerOfTwo(minimumBlockIndicesSize)));
      }
      (this.outlinePixelsBlockIndices[distanceGroupIndex][this.outlinePixelsBlockIndicesLengths[distanceGroupIndex]] = this.outlinePixelsBlockBuffer.useNewBlock());
      (this.outlinePixelsBlockIndicesLengths[distanceGroupIndex]++);
      (this.outlinePixelsLastBlockLength[distanceGroupIndex] = 0);
    }
    let memory = this.outlinePixelsBlockBuffer.getMemory();
    let block = this.outlinePixelsBlockIndices[distanceGroupIndex][(this.outlinePixelsBlockIndicesLengths[distanceGroupIndex] - 1)];
    let blockPos = (this.outlinePixelsLastBlockLength[distanceGroupIndex]++);
    (memory[((block << IntBlockBuffer.BLOCK_BITS) + blockPos)] = ((y << 16) | x));
  }

  resetVisited(pixelAmount) {
    let size = (pixelAmount >>> 5);
    if ((this.visited.length < size))
    {
      (this.visited = new Int32Array(ModelOutlineRenderer.nextPowerOfTwo(size)));
    }
    Arrays.fill(this.visited, 0, size, 0);
  }

  initializeOutlineBuffers() {
    let arraySizes = (this.outlineArrayWidth * this.outlineArrayWidth);
    if ((this.outlinePixelsBlockIndicesLengths.length < arraySizes))
    {
      (this.outlinePixelsBlockIndices = new Int32Array(arraySizes));
      (this.outlinePixelsBlockIndicesLengths = new Int32Array(arraySizes));
      (this.outlinePixelsLastBlockLength = new Int32Array(arraySizes));
      for (let i = 0; (i < arraySizes); (i++))
      {
        (this.outlinePixelsBlockIndices[i] = new Int32Array(0));
      }
    }
    for (let i = 0; (i < arraySizes); (i++))
    {
      (this.outlinePixelsLastBlockLength[i] = IntBlockBuffer.BLOCK_SIZE);
    }
  }

  freeAllBlockMemory() {
    for (let i = 0; (i < (this.outlineArrayWidth * this.outlineArrayWidth)); (i++))
    {
      while ((this.outlinePixelsBlockIndicesLengths[i] > 0))
      {
        (this.outlinePixelsBlockIndicesLengths[i]--);
        this.outlinePixelsBlockBuffer.freeBlock(this.outlinePixelsBlockIndices[i][this.outlinePixelsBlockIndicesLengths[i]]);
      }
      (this.outlinePixelsLastBlockLength[i] = IntBlockBuffer.BLOCK_SIZE);
    }
  }

  simulateHorizontalLineRasterizationForOutline(pixelY, x1, x2) {
    if ((x2 > this.clipX2))
    {
      (x2 = this.clipX2);
    }
    if ((x1 < this.clipX1))
    {
      (x1 = this.clipX1);
    }
    if ((x1 >= x2))
    {
      return;
    }
    let pixelPos1 = (((pixelY - this.croppedY1) * this.croppedWidth) + (x1 - this.croppedX1));
    let pixelPos2 = ((pixelPos1 + x2) - x1);
    let pixelPosIndex1 = (pixelPos1 >> 5);
    let pixelPosIndex2 = (pixelPos2 >> 5);
    if ((pixelPosIndex1 == pixelPosIndex2))
    {
      (this.visited[pixelPosIndex1] |= (((1 << (pixelPos2 & 31)) - 1) ^ ((1 << (pixelPos1 & 31)) - 1)));
    }
    else
    {
      (this.visited[pixelPosIndex1] |= (-(1 << (pixelPos1 & 31))));
      (this.visited[pixelPosIndex2] |= ((1 << (pixelPos2 & 31)) - 1));
      for (let i = (pixelPosIndex1 + 1); (i < pixelPosIndex2); (i++))
      {
        (this.visited[i] = 4294967295);
      }
    }
  }

  simulateTriangleRasterizationForOutline(x1, y1, x2, y2, x3, y3) {
    if ((y1 > y2))
    {
      let yp = y1;
      let xp = x1;
      (y1 = y2);
      (y2 = yp);
      (x1 = x2);
      (x2 = xp);
    }
    if ((y2 > y3))
    {
      let yp = y2;
      let xp = x2;
      (y2 = y3);
      (y3 = yp);
      (x2 = x3);
      (x3 = xp);
    }
    if ((y1 > y2))
    {
      let yp = y1;
      let xp = x1;
      (y1 = y2);
      (y2 = yp);
      (x1 = x2);
      (x2 = xp);
    }
    if ((y1 > this.clipY2))
    {
      return;
    }
    let slope1 = 0;
    if ((y1 != y2))
    {
      (slope1 = (Math.trunc(((x2 - x1) << 14) / (y2 - y1))));
    }
    let slope2 = 0;
    if ((y3 != y2))
    {
      (slope2 = (Math.trunc(((x3 - x2) << 14) / (y3 - y2))));
    }
    let slope3 = 0;
    if ((y1 != y3))
    {
      (slope3 = (Math.trunc(((x1 - x3) << 14) / (y1 - y3))));
    }
    if ((y2 > this.clipY2))
    {
      (y2 = this.clipY2);
    }
    if ((y3 > this.clipY2))
    {
      (y3 = this.clipY2);
    }
    if (((y1 == y3) || (y3 < this.clipY1)))
    {
      return;
    }
    (x1 <<= 14);
    (x2 <<= 14);
    (x3 = x1);
    if ((y1 < this.clipY1))
    {
      (x3 -= ((y1 - this.clipY1) * slope3));
      (x1 -= ((y1 - this.clipY1) * slope1));
      (y1 = this.clipY1);
    }
    if ((y2 < this.clipY1))
    {
      (x2 -= ((y2 - this.clipY1) * slope2));
      (y2 = this.clipY1);
    }
    let pixelY = y1;
    let height1 = (y2 - y1);
    let height2 = (y3 - y2);
    if ((((y1 != y2) && (slope3 < slope1)) || ((y1 == y2) && (slope3 > slope2))))
    {
      while (((height1--) > 0))
      {
        this.simulateHorizontalLineRasterizationForOutline(pixelY, (x3 >> 14), (x1 >> 14));
        (x3 += slope3);
        (x1 += slope1);
        (pixelY++);
      }
      while (((height2--) > 0))
      {
        this.simulateHorizontalLineRasterizationForOutline(pixelY, (x3 >> 14), (x2 >> 14));
        (x3 += slope3);
        (x2 += slope2);
        (pixelY++);
      }
    }
    else
    {
      while (((height1--) > 0))
      {
        this.simulateHorizontalLineRasterizationForOutline(pixelY, (x1 >> 14), (x3 >> 14));
        (x1 += slope1);
        (x3 += slope3);
        (pixelY++);
      }
      while (((height2--) > 0))
      {
        this.simulateHorizontalLineRasterizationForOutline(pixelY, (x2 >> 14), (x3 >> 14));
        (x3 += slope3);
        (x2 += slope2);
        (pixelY++);
      }
    }
  }

  projectVertices(wv, model, localX, localY, localZ, vertexOrientation) {
    let vertexCount = model.getVerticesCount();
    Perspective.modelToCanvas(this.client, wv, vertexCount, localX, localY, localZ, vertexOrientation, model.getVerticesX(), model.getVerticesZ(), model.getVerticesY(), this.projectedVerticesX, this.projectedVerticesY);
    let anyVisible = false;
    for (let i = 0; (i < vertexCount); (i++))
    {
      let x = this.projectedVerticesX[i];
      let y = this.projectedVerticesY[i];
      if ((y != Integer.MIN_VALUE))
      {
        let visibleX = ((x >= this.clipX1) && (x < this.clipX2));
        let visibleY = ((y >= this.clipY1) && (y < this.clipY2));
        (anyVisible |= (visibleX && visibleY));
        (this.croppedX1 = Math.min(this.croppedX1, x));
        (this.croppedX2 = Math.max(this.croppedX2, (x + 1)));
        (this.croppedY1 = Math.min(this.croppedY1, y));
        (this.croppedY2 = Math.max(this.croppedY2, (y + 1)));
      }
      else
      {
        (this.projectedVerticesY[i] = Integer.MIN_VALUE);
      }
    }
    return anyVisible;
  }

  simulateModelRasterizationForOutline(model) {
    let triangleCount = model.getFaceCount();
    let indices1 = model.getFaceIndices1();
    let indices2 = model.getFaceIndices2();
    let indices3 = model.getFaceIndices3();
    let triangleTransparencies = model.getFaceTransparencies();
    for (let i = 0; (i < triangleCount); (i++))
    {
      if (((((this.projectedVerticesY[indices1[i]] != Integer.MIN_VALUE) && (this.projectedVerticesY[indices2[i]] != Integer.MIN_VALUE)) && (this.projectedVerticesY[indices3[i]] != Integer.MIN_VALUE)) && ((triangleTransparencies == null) || ((triangleTransparencies[i] & 255) < 254))))
      {
        let index1 = indices1[i];
        let index2 = indices2[i];
        let index3 = indices3[i];
        let v1x = this.projectedVerticesX[index1];
        let v1y = this.projectedVerticesY[index1];
        let v2x = this.projectedVerticesX[index2];
        let v2y = this.projectedVerticesY[index2];
        let v3x = this.projectedVerticesX[index3];
        let v3y = this.projectedVerticesY[index3];
        if ((!ModelOutlineRenderer.cullFace(v1x, v1y, v2x, v2y, v3x, v3y)))
        {
          this.simulateTriangleRasterizationForOutline(v1x, v1y, v2x, v2y, v3x, v3y);
        }
      }
    }
  }

  rasterDistanceDeltas(imageData, imageWidth, x, y, distanceDeltas, color) {
    for (const delta of distanceDeltas)
    {
      let cx = (x + delta.dx);
      let cy = (y + delta.dy);
      let visitedPixelPos = (((cy - this.croppedY1) * this.croppedWidth) + (cx - this.croppedX1));
      if ((((((cx >= this.clipX1) && (cx < this.clipX2)) && (cy >= this.clipY1)) && (cy < this.clipY2)) && ((this.visited[(visitedPixelPos >> 5)] & (1 << (visitedPixelPos & 31))) == 0)))
      {
        (imageData[((cy * imageWidth) + cx)] = color);
      }
    }
  }

  processInitialOutlinePixels(directWrite, color, outlineWidth) {
    let bufferProvider = this.client.getBufferProvider();
    let image = bufferProvider.getImage();
    let imageWidth = image.getWidth();
    let imageData = image.getRaster().getDataBuffer().getData();
    let colorRGB = color.getRGB();
    for (let x = 0; (x < this.croppedWidth); (x += 32))
    {
      let v1 = this.visited[(x >> 5)];
      for (let y = 1; (y < this.croppedHeight); (y++))
      {
        let v2 = this.visited[(((y * this.croppedWidth) + x) >> 5)];
        if ((v1 != v2))
        {
          if (directWrite)
          {
            if ((outlineWidth == 1))
            {
              for (let bit = 0; (bit < 32); (bit++))
              {
                let bv1 = ((v1 >>> bit) & 1);
                let bv2 = ((v2 >>> bit) & 1);
                if ((bv1 != bv2))
                {
                  (imageData[((((this.croppedY1 + y) - bv2) * imageWidth) + ((this.croppedX1 + x) + bit))] = colorRGB);
                }
              }
            }
            else
            {
              let distancesDown = this.precomputedDistanceDeltas[outlineWidth][3];
              let distancesUp = this.precomputedDistanceDeltas[outlineWidth][1];
              for (let bit = 0; (bit < 32); (bit++))
              {
                let bv1 = ((v1 >>> bit) & 1);
                let bv2 = ((v2 >>> bit) & 1);
                if (((bv1 == 1) && (bv2 == 0)))
                {
                  this.rasterDistanceDeltas(imageData, imageWidth, ((this.croppedX1 + x) + bit), ((this.croppedY1 + y) - 1), distancesDown, colorRGB);
                }
                else
                if (((bv1 == 0) && (bv2 == 1)))
                {
                  this.rasterDistanceDeltas(imageData, imageWidth, ((this.croppedX1 + x) + bit), (this.croppedY1 + y), distancesUp, colorRGB);
                }
              }
            }
          }
          else
          {
            for (let bit = 0; (bit < 32); (bit++))
            {
              let bv1 = ((v1 >>> bit) & 1);
              let bv2 = ((v2 >>> bit) & 1);
              if ((bv1 != bv2))
              {
                this.enqueueOutlinePixel(this.outlineArrayWidth, ((this.croppedX1 + x) + bit), ((this.croppedY1 + y) - bv2));
              }
            }
          }
        }
        (v1 = v2);
      }
    }
    for (let y = 0; (y < this.croppedHeight); (y++))
    {
      let rowPosition = (y * this.croppedWidth);
      let lastV = 0;
      for (let x = 0; (x < this.croppedWidth); (x += 32))
      {
        let v = this.visited[((rowPosition + x) >> 5)];
        if (((v != 0) && (v != 4294967295)))
        {
          let end = Math.min(32, ((this.clipX2 - this.croppedX1) - x));
          let lastBv = (v & 1);
          if (directWrite)
          {
            if ((outlineWidth == 1))
            {
              for (let bit = 1; (bit < end); (bit++))
              {
                let bv = ((v >>> bit) & 1);
                if ((bv != lastBv))
                {
                  (imageData[(((this.croppedY1 + y) * imageWidth) + (((this.croppedX1 + x) + bit) - bv))] = colorRGB);
                }
                (lastBv = bv);
              }
            }
            else
            {
              let distancesRight = this.precomputedDistanceDeltas[outlineWidth][0];
              let distancesLeft = this.precomputedDistanceDeltas[outlineWidth][2];
              for (let bit = 1; (bit < end); (bit++))
              {
                let bv = ((v >>> bit) & 1);
                if (((bv == 1) && (lastBv == 0)))
                {
                  this.rasterDistanceDeltas(imageData, imageWidth, ((this.croppedX1 + x) + bit), (this.croppedY1 + y), distancesLeft, colorRGB);
                }
                else
                if (((bv == 0) && (lastBv == 1)))
                {
                  this.rasterDistanceDeltas(imageData, imageWidth, (((this.croppedX1 + x) + bit) - 1), (this.croppedY1 + y), distancesRight, colorRGB);
                }
                (lastBv = bv);
              }
            }
          }
          else
          {
            for (let bit = 1; (bit < end); (bit++))
            {
              let bv = ((v >>> bit) & 1);
              if ((bv != lastBv))
              {
                this.enqueueOutlinePixel(1, (((this.croppedX1 + x) + bit) - bv), (this.croppedY1 + y));
              }
              (lastBv = bv);
            }
          }
        }
        if ((((lastV >>> 31) != (v & 1)) && (x > 0)))
        {
          if (directWrite)
          {
            if ((outlineWidth == 1))
            {
              (imageData[(((this.croppedY1 + y) * imageWidth) + ((this.croppedX1 + x) - (v & 1)))] = colorRGB);
            }
            else
            {
              if (((v & 1) == 1))
              {
                let distancesLeft = this.precomputedDistanceDeltas[outlineWidth][2];
                this.rasterDistanceDeltas(imageData, imageWidth, (this.croppedX1 + x), (this.croppedY1 + y), distancesLeft, colorRGB);
              }
              else
              {
                let distancesRight = this.precomputedDistanceDeltas[outlineWidth][0];
                this.rasterDistanceDeltas(imageData, imageWidth, ((this.croppedX1 + x) - 1), (this.croppedY1 + y), distancesRight, colorRGB);
              }
            }
          }
          else
          {
            this.enqueueOutlinePixel(1, ((this.croppedX1 + x) - (v & 1)), (this.croppedY1 + y));
          }
        }
        (lastV = v);
      }
    }
  }

  processOutlinePixelQueue(outlineWidth, color, feather) {
    let bufferProvider = this.client.getBufferProvider();
    let image = bufferProvider.getImage();
    let imageWidth = image.getWidth();
    let imageData = image.getRaster().getDataBuffer().getData();
    let ps = this.getPriorityList(outlineWidth, feather);
    for (const p of ps)
    {
      let blockMemory = this.outlinePixelsBlockBuffer.getMemory();
      let colorARGB;
      let inverseAlpha;
      {
        let alpha = ((Math.round((color.getAlpha() * p.alphaMultiply))) | 0);
        (inverseAlpha = (256 - alpha));
        (colorARGB = ((((alpha << 24) | ((Math.trunc((color.getRed() * alpha) / 255)) << 16)) | ((Math.trunc((color.getGreen() * alpha) / 255)) << 8)) | (Math.trunc((color.getBlue() * alpha) / 255))));
      }
      let groupIndex = p.distanceGroupIndex;
      let nextGroupIndexY = (groupIndex + this.outlineArrayWidth);
      let nextGroupIndexX = (groupIndex + 1);
      while ((this.outlinePixelsBlockIndicesLengths[groupIndex] > 0))
      {
        let block = this.outlinePixelsBlockIndices[groupIndex][(this.outlinePixelsBlockIndicesLengths[groupIndex] - 1)];
        let blockStart = (block << IntBlockBuffer.BLOCK_BITS);
        let blockEnd = (blockStart + this.outlinePixelsLastBlockLength[groupIndex]);
        for (let i = blockStart; (i < blockEnd); (i++))
        {
          let x = (blockMemory[i] & 65535);
          let y = (blockMemory[i] >>> 16);
          let visitedPixelPos = (((y - this.croppedY1) * this.croppedWidth) + (x - this.croppedX1));
          if (((this.visited[(visitedPixelPos >> 5)] & (1 << (visitedPixelPos & 31))) != 0))
          {
            continue;
          }
          (this.visited[(visitedPixelPos >> 5)] |= (1 << (visitedPixelPos & 31)));
          let pixelPos = ((y * imageWidth) + x);
          let dst = imageData[pixelPos];
          (imageData[pixelPos] = ((((colorARGB & 4278255360) + (((dst & 4278255360) * inverseAlpha) >>> 8)) & 4278255360) | (((colorARGB & 16711935) + (((dst & 16711935) * inverseAlpha) >>> 8)) & 16711935)));
          if (((x - 1) >= this.clipX1))
          {
            this.enqueueOutlinePixel(nextGroupIndexX, (x - 1), y);
          }
          if (((x + 1) < this.clipX2))
          {
            this.enqueueOutlinePixel(nextGroupIndexX, (x + 1), y);
          }
          if (((y - 1) >= this.clipY1))
          {
            this.enqueueOutlinePixel(nextGroupIndexY, x, (y - 1));
          }
          if (((y + 1) < this.clipY2))
          {
            this.enqueueOutlinePixel(nextGroupIndexY, x, (y + 1));
          }
        }
        this.outlinePixelsBlockBuffer.freeBlock(block);
        (this.outlinePixelsBlockIndicesLengths[groupIndex]--);
        (this.outlinePixelsLastBlockLength[groupIndex] = IntBlockBuffer.BLOCK_SIZE);
      }
    }
  }

  drawModelOutline(wv, model, localX, localY, localZ, orientation, outlineWidth, color, feather) {
    if ((((outlineWidth <= 0) || (color.getAlpha() == 0)) || (model == null)))
    {
      return;
    }
    if ((outlineWidth > ModelOutlineRenderer.MAX_OUTLINE_WIDTH))
    {
      (outlineWidth = ModelOutlineRenderer.MAX_OUTLINE_WIDTH);
    }
    if ((feather < 0))
    {
      (feather = 0);
    }
    else
    if ((feather > ModelOutlineRenderer.MAX_FEATHER))
    {
      (feather = ModelOutlineRenderer.MAX_FEATHER);
    }
    (this.croppedX1 = Integer.MAX_VALUE);
    (this.croppedX2 = Integer.MIN_VALUE);
    (this.croppedY1 = Integer.MAX_VALUE);
    (this.croppedY2 = Integer.MIN_VALUE);
    (this.clipX1 = this.client.getViewportXOffset());
    (this.clipY1 = this.client.getViewportYOffset());
    (this.clipX2 = (this.client.getViewportWidth() + this.clipX1));
    (this.clipY2 = (this.client.getViewportHeight() + this.clipY1));
    if ((!this.projectVertices(wv, model, localX, localY, localZ, orientation)))
    {
      return;
    }
    (this.croppedX1 = Math.max((this.croppedX1 - outlineWidth), this.clipX1));
    (this.croppedX2 = Math.min((this.croppedX2 + outlineWidth), this.clipX2));
    (this.croppedX2 += ((~((this.croppedX2 - this.croppedX1) - 1)) & 31));
    (this.croppedY1 = Math.max((this.croppedY1 - outlineWidth), this.clipY1));
    (this.croppedY2 = Math.min((this.croppedY2 + outlineWidth), this.clipY2));
    (this.croppedWidth = (this.croppedX2 - this.croppedX1));
    (this.croppedHeight = (this.croppedY2 - this.croppedY1));
    this.resetVisited((this.croppedWidth * this.croppedHeight));
    this.simulateModelRasterizationForOutline(model);
    let directWrite = (((color.getAlpha() == 255) && (outlineWidth <= ModelOutlineRenderer.DIRECT_WRITE_OUTLINE_WIDTH_THRESHOLD)) && ((feather == 0) || (outlineWidth == 1)));
    if (directWrite)
    {
      this.ensureDistanceDeltasCreated(outlineWidth);
    }
    else
    {
      (this.outlineArrayWidth = (outlineWidth + 2));
      this.initializeOutlineBuffers();
    }
    try {
      this.processInitialOutlinePixels(directWrite, color, outlineWidth);
      if ((!directWrite))
      {
        this.processOutlinePixelQueue(outlineWidth, color, feather);
      }
    }
    finally
    {
      this.freeAllBlockMemory();
    }
  }

  drawOutline(...__args) {
    if (__args.length === 4) {
      if (typeof __args[1] === 'number' && __args[2] instanceof Color && typeof __args[3] === 'number') return this.drawOutline$4(...__args);
      if (typeof __args[1] === 'number' && __args[2] instanceof Color && typeof __args[3] === 'number') return this.drawOutline$4(...__args);
      if (typeof __args[1] === 'number' && __args[2] instanceof Color && typeof __args[3] === 'number') return this.drawOutline$4(...__args);
      if (typeof __args[1] === 'number' && __args[2] instanceof Color && typeof __args[3] === 'number') return this.drawOutline$4(...__args);
      if (typeof __args[1] === 'number' && __args[2] instanceof Color && typeof __args[3] === 'number') return this.drawOutline$4(...__args);
      if (typeof __args[1] === 'number' && __args[2] instanceof Color && typeof __args[3] === 'number') return this.drawOutline$4(...__args);
      if (typeof __args[1] === 'number' && __args[2] instanceof Color && typeof __args[3] === 'number') return this.drawOutline$4(...__args);
      if (typeof __args[1] === 'number' && __args[2] instanceof Color && typeof __args[3] === 'number') return this.drawOutline$4(...__args);
      if (__args[0] instanceof RuneLiteObject && typeof __args[1] === 'number' && __args[2] instanceof Color && typeof __args[3] === 'number') return this.drawOutline$4(...__args);
    }
    if (__args.length === 5) {
      if (typeof __args[2] === 'number' && __args[3] instanceof Color && typeof __args[4] === 'number') return this.drawOutline$5(...__args);
    }
  }

  drawOutline$4(actor, outlineWidth, color, feather) {
    let lp = actor.getLocalLocation();
    if ((lp != null))
    {
      let wv = actor.getWorldView();
      this.drawModelOutline(wv, actor.getModel(), lp.getX(), lp.getY(), (Perspective.getFootprintTileHeight(this.client, lp, wv.getPlane(), actor.getFootprintSize()) - actor.getAnimationHeightOffset()), actor.getCurrentOrientation(), outlineWidth, color, feather);
    }
  }

  drawOutline$4(gameObject, outlineWidth, color, feather) {
    let renderable = gameObject.getRenderable();
    if ((renderable != null))
    {
      let model = ((renderable instanceof Model) ? renderable : renderable.getModel());
      if ((model != null))
      {
        this.drawModelOutline(gameObject.getWorldView(), model, gameObject.getX(), gameObject.getY(), (gameObject.getZ() - renderable.getAnimationHeightOffset()), gameObject.getModelOrientation(), outlineWidth, color, feather);
      }
    }
  }

  drawOutline$4(groundObject, outlineWidth, color, feather) {
    let renderable = groundObject.getRenderable();
    if ((renderable != null))
    {
      let model = ((renderable instanceof Model) ? renderable : renderable.getModel());
      if ((model != null))
      {
        this.drawModelOutline(groundObject.getWorldView(), model, groundObject.getX(), groundObject.getY(), (groundObject.getZ() - renderable.getAnimationHeightOffset()), 0, outlineWidth, color, feather);
      }
    }
  }

  drawOutline$4(itemLayer, outlineWidth, color, feather) {
    let bottomRenderable = itemLayer.getBottom();
    if ((bottomRenderable != null))
    {
      let model = ((bottomRenderable instanceof Model) ? bottomRenderable : bottomRenderable.getModel());
      if ((model != null))
      {
        this.drawModelOutline(itemLayer.getWorldView(), model, itemLayer.getX(), itemLayer.getY(), (itemLayer.getZ() - itemLayer.getHeight()), 0, outlineWidth, color, feather);
      }
    }
    let middleRenderable = itemLayer.getMiddle();
    if ((middleRenderable != null))
    {
      let model = ((middleRenderable instanceof Model) ? middleRenderable : middleRenderable.getModel());
      if ((model != null))
      {
        this.drawModelOutline(itemLayer.getWorldView(), model, itemLayer.getX(), itemLayer.getY(), (itemLayer.getZ() - itemLayer.getHeight()), 0, outlineWidth, color, feather);
      }
    }
    let topRenderable = itemLayer.getTop();
    if ((topRenderable != null))
    {
      let model = ((topRenderable instanceof Model) ? topRenderable : topRenderable.getModel());
      if ((model != null))
      {
        this.drawModelOutline(itemLayer.getWorldView(), model, itemLayer.getX(), itemLayer.getY(), (itemLayer.getZ() - itemLayer.getHeight()), 0, outlineWidth, color, feather);
      }
    }
  }

  drawOutline$4(decorativeObject, outlineWidth, color, feather) {
    let renderable1 = decorativeObject.getRenderable();
    if ((renderable1 != null))
    {
      let model = ((renderable1 instanceof Model) ? renderable1 : renderable1.getModel());
      if ((model != null))
      {
        this.drawModelOutline(decorativeObject.getWorldView(), model, (decorativeObject.getX() + decorativeObject.getXOffset()), (decorativeObject.getY() + decorativeObject.getYOffset()), (decorativeObject.getZ() - renderable1.getAnimationHeightOffset()), 0, outlineWidth, color, feather);
      }
    }
    let renderable2 = decorativeObject.getRenderable2();
    if ((renderable2 != null))
    {
      let model = ((renderable2 instanceof Model) ? renderable2 : renderable2.getModel());
      if ((model != null))
      {
        this.drawModelOutline(decorativeObject.getWorldView(), model, (decorativeObject.getX() + decorativeObject.getXOffset2()), (decorativeObject.getY() + decorativeObject.getYOffset2()), (decorativeObject.getZ() - renderable2.getAnimationHeightOffset()), 0, outlineWidth, color, feather);
      }
    }
  }

  drawOutline$4(wallObject, outlineWidth, color, feather) {
    let renderable1 = wallObject.getRenderable1();
    if ((renderable1 != null))
    {
      let model = ((renderable1 instanceof Model) ? renderable1 : renderable1.getModel());
      if ((model != null))
      {
        this.drawModelOutline(wallObject.getWorldView(), model, wallObject.getX(), wallObject.getY(), (wallObject.getZ() - renderable1.getAnimationHeightOffset()), 0, outlineWidth, color, feather);
      }
    }
    let renderable2 = wallObject.getRenderable2();
    if ((renderable2 != null))
    {
      let model = ((renderable2 instanceof Model) ? renderable2 : renderable2.getModel());
      if ((model != null))
      {
        this.drawModelOutline(wallObject.getWorldView(), model, wallObject.getX(), wallObject.getY(), (wallObject.getZ() - renderable2.getAnimationHeightOffset()), 0, outlineWidth, color, feather);
      }
    }
  }

  drawOutline$4(tileObject, outlineWidth, color, feather) {
    if ((tileObject instanceof GameObject))
    {
      this.drawOutline(tileObject, outlineWidth, color, feather);
    }
    else
    if ((tileObject instanceof GroundObject))
    {
      this.drawOutline(tileObject, outlineWidth, color, feather);
    }
    else
    if ((tileObject instanceof ItemLayer))
    {
      this.drawOutline(tileObject, outlineWidth, color, feather);
    }
    else
    if ((tileObject instanceof DecorativeObject))
    {
      this.drawOutline(tileObject, outlineWidth, color, feather);
    }
    else
    if ((tileObject instanceof WallObject))
    {
      this.drawOutline(tileObject, outlineWidth, color, feather);
    }
  }

  drawOutline$5(layer, item, outlineWidth, color, feather) {
    let model = item.getModel();
    if ((model != null))
    {
      this.drawModelOutline(layer.getWorldView(), model, layer.getX(), layer.getY(), (layer.getZ() - layer.getHeight()), 0, outlineWidth, color, feather);
    }
  }

  drawOutline$4(graphicsObject, outlineWidth, color, feather) {
    let lp = graphicsObject.getLocation();
    if ((lp != null))
    {
      let model = graphicsObject.getModel();
      if ((model != null))
      {
        this.drawModelOutline(graphicsObject.getWorldView(), model, lp.getX(), lp.getY(), (graphicsObject.getZ() - graphicsObject.getAnimationHeightOffset()), 0, outlineWidth, color, feather);
      }
    }
  }

  drawOutline$4(runeLiteObject, outlineWidth, color, feather) {
    let lp = runeLiteObject.getLocation();
    if ((lp != null))
    {
      let model = runeLiteObject.getModel();
      if ((model != null))
      {
        let worldView = runeLiteObject.getWorldView();
        let wv = this.client.getWorldView(worldView);
        if ((wv != null))
        {
          this.drawModelOutline(wv, model, lp.getX(), lp.getY(), runeLiteObject.getZ(), runeLiteObject.getOrientation(), outlineWidth, color, feather);
        }
      }
    }
  }

}


export class PixelDistanceDelta {
  dx = 0;
  dy = 0;

  static __clinitDone = false;
  static __clinit() {
    if (PixelDistanceDelta.__clinitDone) return;
    PixelDistanceDelta.__clinitDone = true;
  }

}


export class PixelDistanceGroupIndex {
  distance;
  distanceGroupIndex = 0;
  alphaMultiply;

  static __fieldAnns = {
    distance: { type: "double", anns: ["Getter(AccessLevel.PRIVATE)"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (PixelDistanceGroupIndex.__clinitDone) return;
    PixelDistanceGroupIndex.__clinitDone = true;
  }

}

