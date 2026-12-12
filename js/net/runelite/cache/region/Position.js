import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class Position {
  x = 0;
  y = 0;
  z = 0;

  static __clinitDone = false;
  static __clinit() {
    if (Position.__clinitDone) return;
    Position.__clinitDone = true;
  }

  static fromPacked(packedPosition) {
    Position.__clinit();
    if ((packedPosition == (-1)))
    {
      return new Position((-1), (-1), (-1));
    }
    let z = ((packedPosition >> 28) & 3);
    let x = ((packedPosition >> 14) & 16383);
    let y = (packedPosition & 16383);
    return new Position(x, y, z);
  }

}

