import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Library } from '../../../../../../../tools/runtime/com/sun/jna/Library.js';
import { Native } from '../../../../../../../tools/runtime/com/sun/jna/Native.js';
import { Pointer } from '../../../../../../../tools/runtime/com/sun/jna/Pointer.js';
import { IcmpEchoReply } from './IcmpEchoReply.js';

export class IPHlpAPI extends Library {
  INSTANCE = Native.loadLibrary("IPHlpAPI", (IPHlpAPI).class);

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (IPHlpAPI.__clinitDone) return;
    IPHlpAPI.__clinitDone = true;
  }

  IcmpCreateFile() {
  }

  IcmpCloseHandle(handle) {
  }

  IcmpSendEcho(IcmpHandle, DestinationAddress, RequestData, RequestSize, RequestOptions, ReplyBuffer, ReplySize, Timeout) {
  }

}

