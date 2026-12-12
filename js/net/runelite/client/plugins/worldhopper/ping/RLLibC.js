import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Native } from '../../../../../../../tools/runtime/com/sun/jna/Native.js';
import { Pointer } from '../../../../../../../tools/runtime/com/sun/jna/Pointer.js';
import { OSType } from '../../../util/OSType.js';

export class RLLibC extends LibC {
  INSTANCE = Native.loadLibrary(NAME, (RLLibC).class);
  AF_INET = 2;
  SOCK_DGRAM = 2;
  SOL_SOCKET = ((OSType.getOSType() == OSType.MacOS) ? 65535 : 1);
  IPPROTO_ICMP = 1;
  IPPROTO_TCP = 6;
  SO_SNDTIMEO = ((OSType.getOSType() == OSType.MacOS) ? 4101 : 21);
  SO_RCVTIMEO = ((OSType.getOSType() == OSType.MacOS) ? 4102 : 20);
  TCP_INFO = ((OSType.getOSType() == OSType.MacOS) ? 262 : 11);

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RLLibC.__clinitDone) return;
    RLLibC.__clinitDone = true;
  }

  socket(domain, type, protocol) {
  }

  sendto(sockfd, buf, len, flags, dest_addr, addrlen) {
  }

  recvfrom(sockfd, buf, len, flags, src_addr, addrlen) {
  }

  setsockopt(sockfd, level, optname, optval, optlen) {
  }

  getsockopt(socket, level, option_name, option_value, option_len) {
  }

}

