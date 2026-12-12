import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GpuPlugin } from './GpuPlugin.js';
import { VAO } from './VAO.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Model } from '../../../api/Model.js';
import { Perspective } from '../../../api/Perspective.js';
import { Scene } from '../../../api/Scene.js';
import { WorldView } from '../../../api/WorldView.js';
import { MAX_DIAMETER } from './ModelUploader.js';
import { MAX_VERTEX_COUNT } from './ModelUploader.js';
import { uniBase } from './GpuPlugin.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { ModelUploader } from './ModelUploader.js';
import { VBO } from './VBO.js';

export class Zone {
  static __f_VERT_SIZE_done = false;
  static get VERT_SIZE() {
    if (!Zone.__f_VERT_SIZE_done) { Zone.__f_VERT_SIZE_done = true; Zone.__f_VERT_SIZE = 20; }
    return Zone.__f_VERT_SIZE;
  }
  static set VERT_SIZE(v) { Zone.__f_VERT_SIZE = v; Zone.__f_VERT_SIZE_done = true; }
  glVao = 0;
  bufLen = 0;
  glVaoA = 0;
  bufLenA = 0;
  sizeO = 0;
  sizeO = 0;
  vboO;
  vboO;
  initialized;
  cull;
  dirty;
  invalidate;
  levelOffsets = new Int32Array(4);
  rids = 0;
  roofStart = 0;
  roofEnd = 0;
  alphaModels = new ArrayList(0);
  static __f_NUM_DRAW_RANGES_done = false;
  static get NUM_DRAW_RANGES() {
    if (!Zone.__f_NUM_DRAW_RANGES_done) { Zone.__f_NUM_DRAW_RANGES_done = true; Zone.__f_NUM_DRAW_RANGES = 512; }
    return Zone.__f_NUM_DRAW_RANGES;
  }
  static set NUM_DRAW_RANGES(v) { Zone.__f_NUM_DRAW_RANGES = v; Zone.__f_NUM_DRAW_RANGES_done = true; }
  static __f_drawOff_done = false;
  static get drawOff() {
    if (!Zone.__f_drawOff_done) { Zone.__f_drawOff_done = true; Zone.__f_drawOff = BufferUtils.createIntBuffer(Zone.NUM_DRAW_RANGES); }
    return Zone.__f_drawOff;
  }
  static set drawOff(v) { Zone.__f_drawOff = v; Zone.__f_drawOff_done = true; }
  static __f_drawEnd_done = false;
  static get drawEnd() {
    if (!Zone.__f_drawEnd_done) { Zone.__f_drawEnd_done = true; Zone.__f_drawEnd = BufferUtils.createIntBuffer(Zone.NUM_DRAW_RANGES); }
    return Zone.__f_drawEnd;
  }
  static set drawEnd(v) { Zone.__f_drawEnd = v; Zone.__f_drawEnd_done = true; }
  static __f_modelCache_done = false;
  static get modelCache() {
    if (!Zone.__f_modelCache_done) { Zone.__f_modelCache_done = true; Zone.__f_modelCache = new ArrayDeque(); }
    return Zone.__f_modelCache;
  }
  static set modelCache(v) { Zone.__f_modelCache = v; Zone.__f_modelCache_done = true; }
  static __f_alphaElements_done = false;
  static get alphaElements() {
    if (!Zone.__f_alphaElements_done) { Zone.__f_alphaElements_done = true; Zone.__f_alphaElements = BufferUtils.createIntBuffer((MAX_VERTEX_COUNT * 3)); }
    return Zone.__f_alphaElements;
  }
  static set alphaElements(v) { Zone.__f_alphaElements = v; Zone.__f_alphaElements_done = true; }
  static __f_STATIC_done = false;
  static get STATIC() {
    if (!Zone.__f_STATIC_done) { Zone.__f_STATIC_done = true; Zone.__f_STATIC = 1; }
    return Zone.__f_STATIC;
  }
  static set STATIC(v) { Zone.__f_STATIC = v; Zone.__f_STATIC_done = true; }
  static __f_TEMP_done = false;
  static get TEMP() {
    if (!Zone.__f_TEMP_done) { Zone.__f_TEMP_done = true; Zone.__f_TEMP = 2; }
    return Zone.__f_TEMP;
  }
  static set TEMP(v) { Zone.__f_TEMP = v; Zone.__f_TEMP_done = true; }
  static __f_STATIC_UNSORTED_done = false;
  static get STATIC_UNSORTED() {
    if (!Zone.__f_STATIC_UNSORTED_done) { Zone.__f_STATIC_UNSORTED_done = true; Zone.__f_STATIC_UNSORTED = 3; }
    return Zone.__f_STATIC_UNSORTED;
  }
  static set STATIC_UNSORTED(v) { Zone.__f_STATIC_UNSORTED = v; Zone.__f_STATIC_UNSORTED_done = true; }
  static __f_lastDrawMode_done = false;
  static get lastDrawMode() {
    if (!Zone.__f_lastDrawMode_done) { Zone.__f_lastDrawMode_done = true; Zone.__f_lastDrawMode = 0; }
    return Zone.__f_lastDrawMode;
  }
  static set lastDrawMode(v) { Zone.__f_lastDrawMode = v; Zone.__f_lastDrawMode_done = true; }
  static __f_lastVao_done = false;
  static get lastVao() {
    if (!Zone.__f_lastVao_done) { Zone.__f_lastVao_done = true; Zone.__f_lastVao = 0; }
    return Zone.__f_lastVao;
  }
  static set lastVao(v) { Zone.__f_lastVao = v; Zone.__f_lastVao_done = true; }
  static __f_lastzx_done = false;
  static get lastzx() {
    if (!Zone.__f_lastzx_done) { Zone.__f_lastzx_done = true; Zone.__f_lastzx = 0; }
    return Zone.__f_lastzx;
  }
  static set lastzx(v) { Zone.__f_lastzx = v; Zone.__f_lastzx_done = true; }
  static __f_lastzx_done = false;
  static get lastzx() {
    if (!Zone.__f_lastzx_done) { Zone.__f_lastzx_done = true; Zone.__f_lastzx = 0; }
    return Zone.__f_lastzx;
  }
  static set lastzx(v) { Zone.__f_lastzx = v; Zone.__f_lastzx_done = true; }
  static __f_elementBufferId_done = false;
  static get elementBufferId() {
    if (!Zone.__f_elementBufferId_done) { Zone.__f_elementBufferId_done = true; Zone.__f_elementBufferId = 0; }
    return Zone.__f_elementBufferId;
  }
  static set elementBufferId(v) { Zone.__f_elementBufferId = v; Zone.__f_elementBufferId_done = true; }
  static __f_alphaModelComparator_done = false;
  static get alphaModelComparator() {
    if (!Zone.__f_alphaModelComparator_done) { Zone.__f_alphaModelComparator_done = true; Zone.__f_alphaModelComparator = new AlphaModelComparator(); }
    return Zone.__f_alphaModelComparator;
  }
  static set alphaModelComparator(v) { Zone.__f_alphaModelComparator = v; Zone.__f_alphaModelComparator_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (Zone.__clinitDone) return;
    Zone.__clinitDone = true;
  }

  init(o, a) {
    (this.glVao == 0);
    (this.glVaoA == 0);
    if ((o != null))
    {
      (this.vboO = o);
      (this.glVao = glGenVertexArrays());
      this.setupVao(this.glVao, o.bufId);
    }
    if ((a != null))
    {
      (vboA = a);
      (this.glVaoA = glGenVertexArrays());
      this.setupVao(this.glVaoA, a.bufId);
    }
  }

  free() {
    if ((this.vboO != null))
    {
      this.vboO.destroy();
      (this.vboO = null);
    }
    if ((vboA != null))
    {
      vboA.destroy();
      (vboA = null);
    }
    if ((this.glVao != 0))
    {
      glDeleteVertexArrays(this.glVao);
      (this.glVao = 0);
    }
    if ((this.glVaoA != 0))
    {
      glDeleteVertexArrays(this.glVaoA);
      (this.glVaoA = 0);
    }
    this.alphaModels.clear();
  }

  unmap() {
    if ((this.vboO != null))
    {
      this.vboO.unmap();
    }
    if ((vboA != null))
    {
      vboA.unmap();
    }
    if ((this.vboO != null))
    {
      (this.bufLen = (Math.trunc(this.vboO.len / (Math.trunc(Zone.VERT_SIZE / 4)))));
    }
    if ((vboA != null))
    {
      (this.bufLenA = (Math.trunc(vboA.len / (Math.trunc(Zone.VERT_SIZE / 4)))));
    }
  }

  setupVao(vao, buffer) {
    glBindVertexArray(vao);
    glBindBuffer(GL_ARRAY_BUFFER, buffer);
    glEnableVertexAttribArray(0);
    glVertexAttribPointer(0, 4, GL_SHORT, false, Zone.VERT_SIZE, 0);
    glEnableVertexAttribArray(1);
    glVertexAttribIPointer(1, 1, GL_INT, Zone.VERT_SIZE, 8);
    glEnableVertexAttribArray(2);
    glVertexAttribIPointer(2, 4, GL_SHORT, Zone.VERT_SIZE, 12);
    glBindVertexArray(0);
    glBindBuffer(GL_ARRAY_BUFFER, 0);
  }

  updateRoofs(updates) {
    for (let level = 0; (level < 4); (level++))
    {
      for (let i = 0; (i < this.rids[level].length); (i++))
      {
        (this.rids[level][i] = updates.getOrDefault(this.rids[level][i], this.rids[level][i]));
      }
    }
    for (const m of this.alphaModels)
    {
      (m.rid = (((((updates.getOrDefault(((m.rid) | 0), ((m.rid) | 0))) | 0)) << 16) >> 16));
    }
  }

  convertForDraw(vertSize) {
    (Zone.drawOff.position() == Zone.drawEnd.position());
    Zone.drawOff.flip();
    Zone.drawEnd.flip();
    for (let i = 0; (i < Zone.drawOff.limit()); (i++))
    {
      let off = Zone.drawOff.get_(i);
      let end = Zone.drawEnd.get_(i);
      (end >= off);
      (off /= (vertSize >> 2));
      (end /= (vertSize >> 2));
      (end -= off);
      Zone.drawOff.put(i, off);
      Zone.drawEnd.put(i, end);
    }
  }

  renderOpaque(zx, zz, minLevel, currentLevel, maxLevel, hiddenRoofIds) {
    Zone.drawOff.clear();
    Zone.drawEnd.clear();
    for (let level = minLevel; (level <= maxLevel); (level++))
    {
      let rids = this.rids[level];
      let roofStart = this.roofStart[level];
      let roofEnd = this.roofEnd[level];
      if ((((rids.length == 0) || __isEmpty(hiddenRoofIds)) || (level <= currentLevel)))
      {
        let start = ((level == 0) ? 0 : this.levelOffsets[(level - 1)]);
        let end = this.levelOffsets[level];
        Zone.pushRange(start, end);
        continue;
      }
      for (let roofIdx = 0; (roofIdx < rids.length); (roofIdx++))
      {
        let rid = rids[roofIdx];
        if (((rid > 0) && (!hiddenRoofIds.contains(rid))))
        {
          (roofEnd[roofIdx] >= roofStart[roofIdx]);
          if ((roofEnd[roofIdx] > roofStart[roofIdx]))
          {
            Zone.pushRange(roofStart[roofIdx], roofEnd[roofIdx]);
          }
        }
      }
      let endpos = ((level == 0) ? 0 : this.levelOffsets[(level - 1)]);
      for (let roofIdx = (rids.length - 1); (roofIdx >= 0); (roofIdx--))
      {
        let rid = rids[roofIdx];
        if ((rid > 0))
        {
          (endpos = roofEnd[roofIdx]);
          break;
        }
      }
      Zone.pushRange(endpos, this.levelOffsets[level]);
    }
    this.convertForDraw(Zone.VERT_SIZE);
    if ((Zone.drawOff.limit() > 0))
    {
      glUniform3i(uniBase, (zx << 10), 0, (zz << 10));
      glBindVertexArray(this.glVao);
      glMultiDrawArrays(GL_TRIANGLES, Zone.drawOff, Zone.drawEnd);
    }
  }

  static pushRange(start, end) {
    Zone.__clinit();
    (end >= start);
    if ((start == end))
    {
      return;
    }
    let idx = Zone.drawEnd.position();
    if (((idx > 0) && (Zone.drawEnd.get_((idx - 1)) == start)))
    {
      Zone.drawEnd.put((idx - 1), end);
    }
    else
    if ((!Zone.drawEnd.hasRemaining()))
    {
      Zone.log.debug("draw ranges exhausted");
    }
    else
    {
      Zone.drawOff.put(start);
      Zone.drawEnd.put(end);
    }
  }

  addAlphaModel(vao, model, startpos, endpos, x, y, z, lx, lz, ux, uz, rid, level, id) {
    let m = new AlphaModel();
    (m.id = id);
    (m.startpos = startpos);
    (m.endpos = endpos);
    (m.x = (((x) << 16) >> 16));
    (m.y = (((y) << 16) >> 16));
    (m.z = (((z) << 16) >> 16));
    (m.vao = vao);
    (m.rid = (((rid) << 16) >> 16));
    (m.level = (((level) << 24) >> 24));
    if ((lx > (-1)))
    {
      (m.lx = (((lx) << 24) >> 24));
      (m.lz = (((lz) << 24) >> 24));
      (m.ux = (((ux) << 24) >> 24));
      (m.uz = (((uz) << 24) >> 24));
    }
    else
    {
      (m.lx = (m.lz = (m.ux = (m.uz = (-1)))));
    }
    let faceCount = model.getFaceCount();
    let color3 = model.getFaceColors3();
    let transparencies = model.getFaceTransparencies();
    let vertexX = model.getVerticesX();
    let vertexY = model.getVerticesY();
    let vertexZ = model.getVerticesZ();
    let indices1 = model.getFaceIndices1();
    let indices2 = model.getFaceIndices2();
    let indices3 = model.getFaceIndices3();
    let minX = Integer.MAX_VALUE;
    let minY = minX;
    let minZ = minY;
    let maxX = Integer.MIN_VALUE;
    let maxY = maxX;
    let maxZ = maxY;
    for (let f = 0; (f < faceCount); (f++))
    {
      if (((color3[f] == (-2)) || (transparencies[f] == 0)))
      {
        continue;
      }
      let fx = ((((vertexX[indices1[f]] + vertexX[indices2[f]]) + vertexX[indices3[f]])) | 0);
      let fy = ((((vertexY[indices1[f]] + vertexY[indices2[f]]) + vertexY[indices3[f]])) | 0);
      let fz = ((((vertexZ[indices1[f]] + vertexZ[indices2[f]]) + vertexZ[indices3[f]])) | 0);
      (minX = Math.min(minX, fx));
      (maxX = Math.max(maxX, fx));
      (minY = Math.min(minY, fy));
      (maxY = Math.max(maxY, fy));
      (minZ = Math.min(minZ, fz));
      (maxZ = Math.max(maxZ, fz));
    }
    let cx = (Math.trunc((minX + maxX) / 6));
    let cy = (Math.trunc((minY + maxY) / 6));
    let cz = (Math.trunc((minZ + maxZ) / 6));
    let size = Math.max(Math.max(Math.max(((Math.trunc(maxX / 3)) - cx), ((Math.trunc(minX / (-3))) - cx)), (Math.max(((Math.trunc(maxY / 3)) - cy), ((Math.trunc(minY / (-3))) - cy)) * 2)), Math.max(((Math.trunc(maxZ / 3)) - cz), ((Math.trunc(minZ / (-3))) - cz)));
    let shift = 0;
    for (let v = (size >> 10); (v > 0); (v >>= 1))
    {
      (shift++);
    }
    let packedFaces = (m.packedFaces = new Int32Array((Math.trunc((endpos - startpos) / ((3 * Zone.VERT_SIZE) >> 2)))));
    let radius = 0;
    let bufferIdx = 0;
    for (let f = 0; (f < faceCount); (f++))
    {
      if (((color3[f] == (-2)) || (transparencies[f] == 0)))
      {
        continue;
      }
      let fx = (((Math.trunc(((((vertexX[indices1[f]] + vertexX[indices2[f]]) + vertexX[indices3[f]])) | 0) / 3)) - cx) >> shift);
      let fy = (((Math.trunc(((((vertexY[indices1[f]] + vertexY[indices2[f]]) + vertexY[indices3[f]])) | 0) / 3)) - cy) >> shift);
      let fz = (((Math.trunc(((((vertexZ[indices1[f]] + vertexZ[indices2[f]]) + vertexZ[indices3[f]])) | 0) / 3)) - cz) >> shift);
      (radius = Math.max(radius, (((fx * fx) + (fy * fy)) + (fz * fz))));
      (packedFaces[bufferIdx] = ((((fx & ((1 << 11) - 1)) << 21) | ((fy & ((1 << 10) - 1)) << 11)) | (fz & ((1 << 11) - 1))));
      (bufferIdx++);
    }
    (radius >= 0);
    (m.radius = (2 + ((Math.sqrt(radius)) | 0)));
    (packedFaces.length > 0);
    (bufferIdx == packedFaces.length);
    this.alphaModels.add(m);
  }

  addTempAlphaModel(vao, startpos, endpos, level, x, y, z) {
    let m;
    {
      (m = Zone.modelCache.poll());
    }
    if ((m == null))
    {
      (m = new AlphaModel());
    }
    (m.id = (-1));
    (m.startpos = startpos);
    (m.endpos = endpos);
    (m.x = (((x) << 16) >> 16));
    (m.y = (((y) << 16) >> 16));
    (m.z = (((z) << 16) >> 16));
    (m.vao = vao);
    (m.rid = (-1));
    (m.level = (((level) << 24) >> 24));
    (m.lx = (m.lz = (m.ux = (m.uz = (-1)))));
    (m.flags = 0);
    (m.zofx = (m.zofz = 0));
    this.alphaModels.add(m);
  }

  removeTemp() {
    for (let i = (this.alphaModels.size() - 1); (i >= 0); (i--))
    {
      let m = this.alphaModels.get_(i);
      if ((m.isTemp() || ((m.flags & AlphaModel.TEMP) != 0)))
      {
        this.alphaModels.remove(i);
        (m.packedFaces = null);
        Zone.modelCache.add(m);
      }
      (m.flags &= (~AlphaModel.SKIP));
    }
  }

  static initBuffer() {
    Zone.__clinit();
    (Zone.elementBufferId = glGenBuffers());
  }

  static freeBuffer() {
    Zone.__clinit();
    glDeleteBuffers(Zone.elementBufferId);
    (Zone.elementBufferId = 0);
  }

  alphaSort(zx, zz, cx, cy, cz) {
    (Zone.alphaModelComparator.zx = zx);
    (Zone.alphaModelComparator.zz = zz);
    (Zone.alphaModelComparator.cx = cx);
    (Zone.alphaModelComparator.cy = cy);
    (Zone.alphaModelComparator.cz = cz);
    this.alphaModels.sort(Zone.alphaModelComparator);
  }

  renderAlpha(mu, zx, zz, cyaw, cpitch, minLevel, currentLevel, maxLevel, level, hiddenRoofIds, useStaticUnsorted) {
    Zone.drawOff.clear();
    Zone.drawEnd.clear();
    Zone.alphaElements.clear();
    (Zone.lastDrawMode = (Zone.lastVao = 0));
    (Zone.lastzx = zx);
    (lastzz = zz);
    let yawsin = Perspective.SINE14[cyaw];
    let yawcos = Perspective.COSINE14[cyaw];
    let pitchsin = Perspective.SINE14[cpitch];
    let pitchcos = Perspective.COSINE14[cpitch];
    for (let j = 0; (j < this.alphaModels.size()); (j++))
    {
      let m = this.alphaModels.get_(j);
      if ((((m.flags & AlphaModel.SKIP) != 0) || (m.level != level)))
      {
        continue;
      }
      let ok = false;
      if (((level >= minLevel) && (level <= maxLevel)))
      {
        if (((level <= currentLevel) || (!hiddenRoofIds.contains(((m.rid) | 0)))))
        {
          (ok = true);
        }
      }
      if ((!ok))
      {
        continue;
      }
      if ((((Zone.lastVao != m.vao) || (Zone.lastzx != (zx - m.zofx))) || (lastzz != (zz - m.zofz))))
      {
        this.flush();
      }
      (Zone.lastVao = m.vao);
      (Zone.lastzx = (zx - m.zofx));
      (lastzz = (zz - m.zofz));
      if (m.isTemp())
      {
        (Zone.lastDrawMode = Zone.TEMP);
        Zone.pushRange(m.startpos, m.endpos);
        continue;
      }
      if (useStaticUnsorted)
      {
        (Zone.lastDrawMode = Zone.STATIC_UNSORTED);
        Zone.pushRange(m.startpos, m.endpos);
        continue;
      }
      (Zone.lastDrawMode = Zone.STATIC);
      let radius = m.radius;
      let diameter = (1 + (radius * 2));
      let packedFaces = m.packedFaces;
      if ((diameter >= MAX_DIAMETER))
      {
        continue;
      }
      Arrays.fill(mu.zsortHead, 0, diameter, (((-1)) & 0xffff));
      Arrays.fill(mu.zsortTail, 0, diameter, (((-1)) & 0xffff));
      for (let i = 0; (i < packedFaces.length); (i++))
      {
        let pack = packedFaces[i];
        let x = (pack >> 21);
        let y = ((pack << 11) >> 22);
        let z = ((pack << 21) >> 21);
        let t = (((z * yawcos) - (x * yawsin)) >> 16);
        let fz = (((y * pitchsin) + (t * pitchcos)) >> 16);
        (fz += radius);
        ((fz >= 0) && (fz < diameter));
        if ((mu.zsortTail[fz] == (((-1)) & 0xffff)))
        {
          (mu.zsortHead[fz] = (mu.zsortTail[fz] = i));
          (mu.zsortNext[i] = (((-1)) & 0xffff));
        }
        else
        {
          let lastFace = mu.zsortTail[fz];
          (mu.zsortNext[lastFace] = i);
          (mu.zsortNext[i] = (((-1)) & 0xffff));
          (mu.zsortTail[fz] = i);
        }
      }
      if (((packedFaces.length * 3) > Zone.alphaElements.remaining()))
      {
        if (((packedFaces.length * 3) > Zone.alphaElements.capacity()))
        {
          Zone.log.debug("Alpha model too large: {}", packedFaces.length);
          continue;
        }
        this.flush();
      }
      let start = (Math.trunc(m.startpos / (Zone.VERT_SIZE >> 2)));
      for (let i = (diameter - 1); (i >= 0); (i--))
      {
        for (let face = mu.zsortHead[i]; (face != (((-1)) & 0xffff)); (face = mu.zsortNext[face]))
        {
          let faceIdx = (face * 3);
          (faceIdx += start);
          Zone.alphaElements.put((faceIdx++));
          Zone.alphaElements.put((faceIdx++));
          Zone.alphaElements.put((faceIdx++));
        }
      }
    }
    this.flush();
  }

  flush() {
    if ((Zone.lastDrawMode == Zone.TEMP))
    {
      this.convertForDraw(VAO.VERT_SIZE);
      (Zone.drawOff.limit() > 0);
      glUniform3i(uniBase, 0, 0, 0);
      glBindVertexArray(Zone.lastVao);
      glDepthMask(false);
      glMultiDrawArrays(GL_TRIANGLES, Zone.drawOff, Zone.drawEnd);
      glDepthMask(true);
      Zone.drawOff.clear();
      Zone.drawEnd.clear();
    }
    else
    if ((Zone.lastDrawMode == Zone.STATIC))
    {
      Zone.alphaElements.flip();
      glUniform3i(uniBase, (Zone.lastzx << 10), 0, (lastzz << 10));
      glBindVertexArray(Zone.lastVao);
      glBindBuffer(GL_ELEMENT_ARRAY_BUFFER, Zone.elementBufferId);
      glBufferData(GL_ELEMENT_ARRAY_BUFFER, Zone.alphaElements, GL_STREAM_DRAW);
      glDepthMask(false);
      glDrawElements(GL_TRIANGLES, Zone.alphaElements.limit(), GL_UNSIGNED_INT, 0);
      glDepthMask(true);
      glBindBuffer(GL_ELEMENT_ARRAY_BUFFER, 0);
      Zone.alphaElements.clear();
    }
    else
    if ((Zone.lastDrawMode == Zone.STATIC_UNSORTED))
    {
      this.convertForDraw(Zone.VERT_SIZE);
      (Zone.drawOff.limit() > 0);
      glUniform3i(uniBase, (Zone.lastzx << 10), 0, (lastzz << 10));
      glBindVertexArray(Zone.lastVao);
      glDepthMask(false);
      glMultiDrawArrays(GL_TRIANGLES, Zone.drawOff, Zone.drawEnd);
      glDepthMask(true);
      Zone.drawOff.clear();
      Zone.drawEnd.clear();
    }
  }

  multizoneLocs(scene, zx, zz, cx, cz, zones) {
    let offset = ((scene.getWorldViewId() == WorldView.TOPLEVEL) ? (GpuPlugin.SCENE_OFFSET >> 3) : 0);
    for (let i = 0; (i < this.alphaModels.size()); (i++))
    {
      let m = this.alphaModels.get_(i);
      if ((m.lx == (-1)))
      {
        continue;
      }
      let max = Integer.MAX_VALUE;
      let closestZoneX = (-50);
      let closestZoneZ = (-50);
      for (let x = (m.lx >> 3); (x <= (m.ux >> 3)); (x++))
      {
        for (let z = (m.lz >> 3); (z <= (m.uz >> 3)); (z++))
        {
          let centerX = (((((zx - m.zofx) + x) * 8) + 4) << 7);
          let centerZ = (((((zz - m.zofz) + z) * 8) + 4) << 7);
          let distance = (((centerX - cx) * (centerX - cx)) + ((centerZ - cz) * (centerZ - cz)));
          if ((distance < max))
          {
            (max = distance);
            (closestZoneX = (centerX >> 10));
            (closestZoneZ = (centerZ >> 10));
          }
        }
      }
      (closestZoneX != (-50));
      if (((closestZoneX != zx) || (closestZoneZ != zz)))
      {
        (assert((m.flags & AlphaModel.TEMP)) == 0);
        ((closestZoneX + offset) >= 0);
        ((closestZoneX + offset) < zones.length);
        ((closestZoneZ + offset) >= 0);
        ((closestZoneZ + offset) < zones[0].length);
        let z = zones[(closestZoneX + offset)][(closestZoneZ + offset)];
        (z != null);
        (z != this);
        let m2 = Zone.modelCache.poll();
        if ((m2 == null))
        {
          (m2 = new AlphaModel());
        }
        (m2.id = m.id);
        (m2.startpos = m.startpos);
        (m2.endpos = m.endpos);
        (m2.x = m.x);
        (m2.y = m.y);
        (m2.z = m.z);
        (m2.vao = m.vao);
        (m2.rid = m.rid);
        (m2.level = m.level);
        (m2.lx = m.lx);
        (m2.lz = m.lz);
        (m2.ux = m.ux);
        (m2.uz = m.uz);
        (m2.zofx = ((((closestZoneX - zx)) << 24) >> 24));
        (m2.zofz = ((((closestZoneZ - zz)) << 24) >> 24));
        (m2.packedFaces = m.packedFaces);
        (m2.radius = m.radius);
        (m2.flags = AlphaModel.TEMP);
        (m.flags |= AlphaModel.SKIP);
        z.alphaModels.add(m2);
      }
    }
  }

}


export class AlphaModel {
  id = 0;
  startpos = 0;
  startpos = 0;
  x;
  x;
  x;
  rid;
  vao = 0;
  level;
  lx;
  lx;
  lx;
  lx;
  zofx;
  zofx;
  flags;
  radius = 0;
  packedFaces = 0;
  static __f_SKIP_done = false;
  static get SKIP() {
    if (!AlphaModel.__f_SKIP_done) { AlphaModel.__f_SKIP_done = true; AlphaModel.__f_SKIP = 1; }
    return AlphaModel.__f_SKIP;
  }
  static set SKIP(v) { AlphaModel.__f_SKIP = v; AlphaModel.__f_SKIP_done = true; }
  static __f_TEMP_done = false;
  static get TEMP() {
    if (!AlphaModel.__f_TEMP_done) { AlphaModel.__f_TEMP_done = true; AlphaModel.__f_TEMP = 2; }
    return AlphaModel.__f_TEMP;
  }
  static set TEMP(v) { AlphaModel.__f_TEMP = v; AlphaModel.__f_TEMP_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (AlphaModel.__clinitDone) return;
    AlphaModel.__clinitDone = true;
  }

  isTemp() {
    return (this.packedFaces == null);
  }

}


export class AlphaModelComparator {
  zx = 0;
  zx = 0;
  cx = 0;
  cx = 0;
  cx = 0;

  static __clinitDone = false;
  static __clinit() {
    if (AlphaModelComparator.__clinitDone) return;
    AlphaModelComparator.__clinitDone = true;
  }

  compare(o1, o2) {
    return Integer.compare(this.z(o2), this.z(o1));
  }

  z(m) {
    let mx = (m.x + ((this.zx - m.zofx) << 10));
    let mz = (m.z + ((zz - m.zofz) << 10));
    return ((((mx - this.cx) * (mx - this.cx)) + ((m.y - cy) * (m.y - cy))) + ((mz - cz) * (mz - cz)));
  }

}

