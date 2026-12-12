import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Library } from '../../../../../tools/runtime/com/sun/jna/Library.js';
import { Native } from '../../../../../tools/runtime/com/sun/jna/Native.js';
import { BzStream } from './BzStream.js';

export class LibBZip2 extends Library {
  INSTANCE = Native.load("libbz2", (LibBZip2).class);
  BZ_OK = 0;
  BZ_RUN_OK = 1;
  BZ_FLUSH_OK = 2;
  BZ_FINISH_OK = 3;
  BZ_STREAM_END = 4;
  BZ_RUN = 0;
  BZ_FLUSH = 1;
  BZ_FINISH = 2;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LibBZip2.__clinitDone) return;
    LibBZip2.__clinitDone = true;
  }

  BZ2_bzCompressInit(stream, blockSize100k, verbosity, workFactor) {
  }

  BZ2_bzCompress(stream, action) {
  }

  BZ2_bzCompressEnd(stream) {
  }

}

export const BZ_FINISH_OK = LibBZip2.BZ_FINISH_OK;
export const BZ_OK = LibBZip2.BZ_OK;
export const BZ_STREAM_END = LibBZip2.BZ_STREAM_END;

