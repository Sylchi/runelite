import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ByteBuffer } from '../../../../../../tools/runtime/java/nio/ByteBuffer.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';

export class VBO {
  size = 0;
  usage = 0;
  bufId = 0;
  buffer;
  vb;
  len = 0;
  mapped;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(size) {
    (this.size = size);
  }

  static __clinitDone = false;
  static __clinit() {
    if (VBO.__clinitDone) return;
    VBO.__clinitDone = true;
  }

  init(usage) {
    (this.usage = usage);
    (this.bufId = glGenBuffers());
    glBindBuffer(GL_ARRAY_BUFFER, this.bufId);
    glBufferData(GL_ARRAY_BUFFER, this.size, usage);
    glBindBuffer(GL_ARRAY_BUFFER, 0);
  }

  destroy() {
    if (this.mapped)
    {
      glBindBuffer(GL_ARRAY_BUFFER, this.bufId);
      glUnmapBuffer(GL_ARRAY_BUFFER);
      glBindBuffer(GL_ARRAY_BUFFER, 0);
      (this.mapped = false);
    }
    glDeleteBuffers(this.bufId);
    (this.bufId = 0);
  }

  map() {
    (!this.mapped);
    glBindBuffer(GL_ARRAY_BUFFER, this.bufId);
    (this.buffer = glMapBufferRange(GL_ARRAY_BUFFER, 0, this.size, (GL_MAP_WRITE_BIT | ((this.usage == GL_STATIC_DRAW) ? 0 : (GL_MAP_INVALIDATE_BUFFER_BIT | GL_MAP_FLUSH_EXPLICIT_BIT))), this.buffer));
    if ((this.buffer == null))
    {
      let err = glGetError();
      throw new RuntimeException((((((((((("unable to map GL buffer (bufId: " + this.bufId) + " size: ") + this.size) + " renderer: ") + glGetString(GL_RENDERER)) + " version: ") + glGetString(GL_VERSION)) + " err: ") + err) + ")"));
    }
    (this.vb = this.buffer.asIntBuffer());
    glBindBuffer(GL_ARRAY_BUFFER, 0);
    (this.mapped = true);
  }

  unmap() {
    this.mapped;
    (this.len = this.vb.position());
    (this.vb = null);
    glBindBuffer(GL_ARRAY_BUFFER, this.bufId);
    if ((this.usage != GL_STATIC_DRAW))
    {
      glFlushMappedBufferRange(GL_ARRAY_BUFFER, 0, (this.len * Integer.BYTES));
    }
    glUnmapBuffer(GL_ARRAY_BUFFER);
    glBindBuffer(GL_ARRAY_BUFFER, 0);
    (this.mapped = false);
  }

}

