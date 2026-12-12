import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Vector3f } from './Vector3f.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class VertexNormal {
  x = 0;
  y = 0;
  z = 0;
  magnitude = 0;

  static __clinitDone = false;
  static __clinit() {
    if (VertexNormal.__clinitDone) return;
    VertexNormal.__clinitDone = true;
  }

  normalize() {
    let length = ((Math.sqrt((((this.x * this.x) + (this.y * this.y)) + (this.z * this.z)))) | 0);
    if ((length == 0))
    {
      (length = 1);
    }
    let v = new Vector3f((this.x / length), (this.y / length), (this.z / length));
    ((v.x >= (-1)) && (v.x <= 1));
    ((v.y >= (-1)) && (v.y <= 1));
    ((v.z >= (-1)) && (v.z <= 1));
    return v;
  }

}

