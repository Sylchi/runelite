import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { HitSplatDefinition } from '../HitSplatDefinition.js';
import { InputStream } from '../../io/InputStream.js';

export class HitSplatLoader {
  static __clinitDone = false;
  static __clinit() {
    if (HitSplatLoader.__clinitDone) return;
    HitSplatLoader.__clinitDone = true;
  }

  load(data) {
    let def = new HitSplatDefinition();
    let stream = new InputStream(data);
    for (; ; )
    {
      let opcode = stream.readUnsignedByte();
      switch (opcode) {
        case 0:
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
        case 6:
        case 7:
        case 8:
        case 9:
        case 10:
        case 11:
        case 12:
        case 13:
        case 14:
        case 17:
        case 18:
      }
    }
  }

}

