import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { VBO } from './VBO.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Renderable } from '../../../api/Renderable.js';
import { Scene } from '../../../api/Scene.js';
import { uniBase } from './GpuPlugin.js';
import { uniEntityProj } from './GpuPlugin.js';
import { uniEntityTint } from './GpuPlugin.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';

export class VAO {
  static __f_VERT_SIZE_done = false;
  static get VERT_SIZE() {
    if (!VAO.__f_VERT_SIZE_done) { VAO.__f_VERT_SIZE_done = true; VAO.__f_VERT_SIZE = 24; }
    return VAO.__f_VERT_SIZE;
  }
  static set VERT_SIZE(v) { VAO.__f_VERT_SIZE = v; VAO.__f_VERT_SIZE_done = true; }
  vbo;
  vao = 0;
  ranges = new Array(4);
  off = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(size) {
    this.VAO$init();
    (this.vbo = new VBO(size));
  }

  static __clinitDone = false;
  static __clinit() {
    if (VAO.__clinitDone) return;
    VAO.__clinitDone = true;
  }

  init() {
    (this.vao = glGenVertexArrays());
    glBindVertexArray(this.vao);
    this.vbo.init(GL_DYNAMIC_DRAW);
    glBindBuffer(GL_ARRAY_BUFFER, this.vbo.bufId);
    glEnableVertexAttribArray(0);
    glVertexAttribPointer(0, 3, GL_FLOAT, false, VAO.VERT_SIZE, 0);
    glEnableVertexAttribArray(1);
    glVertexAttribIPointer(1, 1, GL_INT, VAO.VERT_SIZE, 12);
    glEnableVertexAttribArray(2);
    glVertexAttribIPointer(2, 4, GL_SHORT, VAO.VERT_SIZE, 16);
    glBindBuffer(GL_ARRAY_BUFFER, 0);
    glBindVertexArray(0);
  }

  destroy() {
    this.vbo.destroy();
    glDeleteVertexArrays(this.vao);
    (this.vao = 0);
  }

  static VAO$init() {
    VAO.__clinit();
    for (let i = 0; (i < this.ranges.length); (i++))
    {
      (this.ranges[i] = new Range());
    }
  }

  addRange(projection, scene, renderMode) {
    this.vbo.mapped;
    if ((this.off > 0))
    {
      let r = this.ranges[(this.off - 1)];
      let pos = this.vbo.vb.position();
      if ((r.endpos == pos))
      {
        return;
      }
      if (((projection == r.projection) && (renderMode == r.renderMethod)))
      {
        (pos > r.endpos);
        (r.endpos = pos);
        return;
      }
    }
    if ((this.ranges.length == this.off))
    {
      let l = (this.ranges.length << 1);
      (this.ranges = Arrays.copyOf(this.ranges, l));
      for (let i = (this.ranges.length >> 1); (i < this.ranges.length); (i++))
      {
        (this.ranges[i] = new Range());
      }
    }
    let r = this.ranges[(this.off++)];
    (r.endpos = this.vbo.vb.position());
    (r.projection = projection);
    (r.h = scene.getOverrideHue());
    (r.s = scene.getOverrideSaturation());
    (r.l = scene.getOverrideLuminance());
    (r.a = scene.getOverrideAmount());
    (r.renderMethod = (((renderMode) << 24) >> 24));
  }

  draw() {
    (!this.vbo.mapped);
    glUniform3i(uniBase, 0, 0, 0);
    let start = 0;
    for (let i = 0; (i < this.off); (i++))
    {
      let range = this.ranges[i];
      let end = range.endpos;
      let count = (end - start);
      glUniformMatrix4fv(uniEntityProj, false, range.projection);
      glUniform4i(uniEntityTint, range.h, range.s, range.l, range.a);
      glBindVertexArray(this.vao);
      if ((range.renderMethod == Renderable.RENDERMODE_SORTED_NO_DEPTH))
      {
        glDepthMask(false);
        glDrawArrays(GL_TRIANGLES, (Math.trunc(start / (Math.trunc(VAO.VERT_SIZE / 4)))), (Math.trunc(count / (Math.trunc(VAO.VERT_SIZE / 4)))));
        glDepthMask(true);
        glColorMask(false, false, false, false);
        glDrawArrays(GL_TRIANGLES, (Math.trunc(start / (Math.trunc(VAO.VERT_SIZE / 4)))), (Math.trunc(count / (Math.trunc(VAO.VERT_SIZE / 4)))));
        glColorMask(true, true, true, true);
      }
      else
      if ((range.renderMethod == Renderable.RENDERMODE_UNSORTED_NO_DEPTH))
      {
        glDepthMask(false);
        glDrawArrays(GL_TRIANGLES, (Math.trunc(start / (Math.trunc(VAO.VERT_SIZE / 4)))), (Math.trunc(count / (Math.trunc(VAO.VERT_SIZE / 4)))));
        glDepthMask(true);
      }
      else
      {
        glDrawArrays(GL_TRIANGLES, (Math.trunc(start / (Math.trunc(VAO.VERT_SIZE / 4)))), (Math.trunc(count / (Math.trunc(VAO.VERT_SIZE / 4)))));
      }
      (start = end);
    }
  }

  reset() {
    for (let i = 0; (i < this.off); (i++))
    {
      (this.ranges[i].projection = null);
    }
    (this.off = 0);
  }

}


export class Range {
  endpos = 0;
  projection;
  h;
  h;
  h;
  h;
  renderMethod;

  static __clinitDone = false;
  static __clinit() {
    if (Range.__clinitDone) return;
    Range.__clinitDone = true;
  }

}

export class VAOList {
  static __f_VAO_SIZE_done = false;
  static get VAO_SIZE() {
    if (!VAOList.__f_VAO_SIZE_done) { VAOList.__f_VAO_SIZE_done = true; VAOList.__f_VAO_SIZE = ((4 * 1024) * 1024); }
    return VAOList.__f_VAO_SIZE;
  }
  static set VAO_SIZE(v) { VAOList.__f_VAO_SIZE = v; VAOList.__f_VAO_SIZE_done = true; }
  rt;
  needAlloc;
  curIdx = 0;
  vaos = new ArrayList();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    1: [{ type: "boolean" }],
  };

  constructor(rt) {
    (this.rt = rt);
  }

  static __clinitDone = false;
  static __clinit() {
    if (VAOList.__clinitDone) return;
    VAOList.__clinitDone = true;
  }

  get_(size) {
    (size <= VAOList.VAO_SIZE);
    while ((this.curIdx < this.vaos.size()))
    {
      let vao = this.vaos.get_(this.curIdx);
      if ((!vao.vbo.mapped))
      {
        if (this.rt)
        {
          (this.needAlloc = true);
          return null;
        }
        vao.vbo.map();
      }
      let rem = (vao.vbo.vb.remaining() * Integer.BYTES);
      if ((size <= rem))
      {
        return vao;
      }
      (this.curIdx++);
    }
    if (this.rt)
    {
      (this.needAlloc = true);
      return null;
    }
    let vao = new VAO(VAOList.VAO_SIZE);
    vao.init();
    vao.vbo.map();
    this.vaos.add(vao);
    VAOList.log.debug("Allocated VAO {} request {}", vao.vao, size);
    return vao;
  }

  map() {
    for (const vao of this.vaos)
    {
      (!vao.vbo.mapped);
      vao.vbo.map();
    }
    if (this.needAlloc)
    {
      let vao = new VAO(VAOList.VAO_SIZE);
      vao.init();
      vao.vbo.map();
      this.vaos.add(vao);
      VAOList.log.debug("Allocated VAO {}", vao.vao);
      (this.needAlloc = false);
    }
  }

  unmap() {
    let sz = 0;
    for (let i = 0; (i < this.vaos.size()); (i++))
    {
      let vao = this.vaos.get_(i);
      if (vao.vbo.mapped)
      {
        (sz++);
        vao.vbo.unmap();
      }
    }
    (this.curIdx = 0);
    return sz;
  }

  free() {
    for (const vao of this.vaos)
    {
      vao.destroy();
    }
    this.vaos.clear();
    (this.curIdx = 0);
  }

  draw() {
    let sz = this.unmap();
    for (let i = 0; (i < sz); (i++))
    {
      let vao = this.vaos.get_(i);
      vao.draw();
      vao.reset();
    }
  }

  debug() {
    VAOList.log.debug("{} vaos allocated", this.vaos.size());
    for (const vao of this.vaos)
    {
      VAOList.log.debug("vao {} mapped: {} num ranges: {} length: {}", vao, vao.vbo.mapped, vao.off, (vao.vbo.mapped ? vao.vbo.vb.position() : (-1)));
      for (let i = 0; (i < vao.off); (i++))
      {
        let r = vao.ranges[i];
        VAOList.log.debug("  endpos: {} proj: {} hsl: {},{},{},{} renderMethod: {}", r.endpos, r.projection, r.h, r.s, r.l, r.a, r.renderMethod);
      }
    }
  }

  size() {
    let szKb = 0;
    for (let i = 0; (i < this.vaos.size()); (i++))
    {
      let vao = this.vaos.get_(i);
      (szKb += (vao.vbo.size >> 10));
    }
    return szKb;
  }

}

