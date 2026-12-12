import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { TCPInfo } from './TCPInfo.js';
import { Structure } from '../../../../../../../tools/runtime/com/sun/jna/Structure.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';

export class TCP_INFO_v0 extends Structure {
  State;
  Mss;
  ConnectionTimeMs;
  TimestampsEnabled;
  RttUs;
  MinRttUs;
  BytesInFlight;
  Cwnd;
  SndWnd;
  RcvWnd;
  RcvBuf;
  BytesOut;
  BytesIn;
  BytesReordered;
  BytesRetrans;
  FastRetrans;
  DupAcksIn;
  TimeoutEpisodes;
  SynRetrans;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TCP_INFO_v0.__clinitDone) return;
    TCP_INFO_v0.__clinitDone = true;
  }

  getFieldOrder() {
    return List.of_("State", "Mss", "ConnectionTimeMs", "TimestampsEnabled", "RttUs", "MinRttUs", "BytesInFlight", "Cwnd", "SndWnd", "RcvWnd", "RcvBuf", "BytesOut", "BytesIn", "BytesReordered", "BytesRetrans", "FastRetrans", "DupAcksIn", "TimeoutEpisodes", "SynRetrans");
  }

  getRTT() {
    return this.RttUs.longValue();
  }

  getRetransmitted() {
    return this.BytesRetrans.longValue();
  }

  getTransmitted() {
    return this.BytesOut.longValue();
  }

}

