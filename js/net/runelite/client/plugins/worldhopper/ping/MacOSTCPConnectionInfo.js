import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { TCPInfo } from './TCPInfo.js';
import { Structure } from '../../../../../../../tools/runtime/com/sun/jna/Structure.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';

export class MacOSTCPConnectionInfo extends Structure {
  state;
  snd_wscale;
  rcv_wscale;
  pad1;
  options = 0;
  flags = 0;
  rto = 0;
  maxseg = 0;
  snd_ssthresh = 0;
  snd_cwnd = 0;
  snd_wnd = 0;
  snd_sbbytes = 0;
  rcv_wnd = 0;
  rttcur = 0;
  srtt = 0;
  rttvar = 0;
  tfo = 0;
  txpackets;
  txbytes;
  txretransmitbytes;
  rxpackets;
  rxbytes;
  rxoutoforderbytes;
  txretransmitpackets;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MacOSTCPConnectionInfo.__clinitDone) return;
    MacOSTCPConnectionInfo.__clinitDone = true;
  }

  getFieldOrder() {
    return List.of_("state", "snd_wscale", "rcv_wscale", "pad1", "options", "flags", "rto", "maxseg", "snd_ssthresh", "snd_cwnd", "snd_wnd", "snd_sbbytes", "rcv_wnd", "rttcur", "srtt", "rttvar", "tfo", "txpackets", "txbytes", "txretransmitbytes", "rxpackets", "rxbytes", "rxoutoforderbytes", "txretransmitpackets");
  }

  getRTT() {
    return (this.srtt * 1000);
  }

  getRetransmitted() {
    return this.txretransmitpackets;
  }

  getTransmitted() {
    return this.txpackets;
  }

}

