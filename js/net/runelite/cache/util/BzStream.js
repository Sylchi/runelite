import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Pointer } from '../../../../../tools/runtime/com/sun/jna/Pointer.js';
import { Structure } from '../../../../../tools/runtime/com/sun/jna/Structure.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';

export class BzStream extends Structure {
  next_in;
  avail_in = 0;
  total_in_lo32 = 0;
  total_in_hi32 = 0;
  next_out;
  avail_out = 0;
  total_out_lo32 = 0;
  total_out_hi32 = 0;
  state;
  bzalloc;
  bzfree;
  opaque;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BzStream.__clinitDone) return;
    BzStream.__clinitDone = true;
  }

  getFieldOrder() {
    return Arrays.asList("next_in", "avail_in", "total_in_lo32", "total_in_hi32", "next_out", "avail_out", "total_out_lo32", "total_out_hi32", "state", "bzalloc", "bzfree", "opaque");
  }

}

