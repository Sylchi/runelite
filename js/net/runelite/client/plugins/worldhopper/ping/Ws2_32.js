import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Library } from '../../../../../../../tools/runtime/com/sun/jna/Library.js';
import { Native } from '../../../../../../../tools/runtime/com/sun/jna/Native.js';
import { Pointer } from '../../../../../../../tools/runtime/com/sun/jna/Pointer.js';

export class Ws2_32 extends Library {
  INSTANCE = Native.loadLibrary("Ws2_32", (Ws2_32).class);
  SIO_TCP_INFO = 3623878695;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Ws2_32.__clinitDone) return;
    Ws2_32.__clinitDone = true;
  }

  WSAIoctl(socket, dwIoControlCode, lpvInBuffer, cbInBuffer, lpvOutBuffer, cbOutBuffer, lpcbBytesReturned, lpOverlapped, lpCompletionRoutine) {
  }

}

