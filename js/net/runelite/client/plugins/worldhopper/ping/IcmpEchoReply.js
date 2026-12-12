import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Native } from '../../../../../../../tools/runtime/com/sun/jna/Native.js';
import { Pointer } from '../../../../../../../tools/runtime/com/sun/jna/Pointer.js';
import { Structure } from '../../../../../../../tools/runtime/com/sun/jna/Structure.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';

export class IcmpEchoReply extends Structure {
  static __f_IP_OPTION_INFO_SIZE_done = false;
  static get IP_OPTION_INFO_SIZE() {
    if (!IcmpEchoReply.__f_IP_OPTION_INFO_SIZE_done) { IcmpEchoReply.__f_IP_OPTION_INFO_SIZE_done = true; IcmpEchoReply.__f_IP_OPTION_INFO_SIZE = ((((1 + 1) + 1) + 1) + ((Native.POINTER_SIZE == 8) ? 12 : 4)); }
    return IcmpEchoReply.__f_IP_OPTION_INFO_SIZE;
  }
  static set IP_OPTION_INFO_SIZE(v) { IcmpEchoReply.__f_IP_OPTION_INFO_SIZE = v; IcmpEchoReply.__f_IP_OPTION_INFO_SIZE_done = true; }
  static __f_SIZE_done = false;
  static get SIZE() {
    if (!IcmpEchoReply.__f_SIZE_done) { IcmpEchoReply.__f_SIZE_done = true; IcmpEchoReply.__f_SIZE = ((((((4 + 4) + 4) + 2) + 2) + Native.POINTER_SIZE) + IcmpEchoReply.IP_OPTION_INFO_SIZE); }
    return IcmpEchoReply.__f_SIZE;
  }
  static set SIZE(v) { IcmpEchoReply.__f_SIZE = v; IcmpEchoReply.__f_SIZE_done = true; }
  address;
  status;
  roundTripTime;
  dataSize;
  reserved;
  data;
  ttl;
  tos;
  flags;
  optionsSize;
  optionsData;

  static __ctorParams = {
    1: [{ type: "Pointer", ctor: () => Pointer }],
  };

  constructor(p) {
    super(p);
  }

  static __clinitDone = false;
  static __clinit() {
    if (IcmpEchoReply.__clinitDone) return;
    IcmpEchoReply.__clinitDone = true;
  }

  getFieldOrder() {
    return Arrays.asList("address", "status", "roundTripTime", "dataSize", "reserved", "data", "ttl", "tos", "flags", "optionsSize", "optionsData");
  }

}

