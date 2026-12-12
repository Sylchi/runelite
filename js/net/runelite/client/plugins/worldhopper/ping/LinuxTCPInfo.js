import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { TCPInfo } from './TCPInfo.js';
import { Structure } from '../../../../../../../tools/runtime/com/sun/jna/Structure.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';

export class LinuxTCPInfo extends Structure {
  state;
  ca_state;
  retransmits;
  probes;
  backoff;
  options;
  wscale;
  flags;
  rto = 0;
  ato = 0;
  snd_mss = 0;
  rcv_mss = 0;
  unacked = 0;
  sacked = 0;
  lost = 0;
  retrans = 0;
  fackets = 0;
  last_data_sent = 0;
  last_ack_sent = 0;
  last_data_recv = 0;
  last_ack_recv = 0;
  pmtu = 0;
  rcv_ssthresh = 0;
  rtt = 0;
  rttvar = 0;
  snd_ssthresh = 0;
  snd_cwnd = 0;
  advmss = 0;
  reordering = 0;
  rcv_rtt = 0;
  rcv_space = 0;
  total_retrans = 0;
  pacing_rate;
  max_pacing_rate;
  bytes_acked;
  bytes_received;
  segs_out = 0;
  segs_in = 0;
  notsent_bytes = 0;
  min_rtt = 0;
  data_segs_in = 0;
  data_segs_out = 0;
  delivery_rate;
  busy_time;
  rwnd_limited;
  sndbuf_limited;
  delivered = 0;
  delivered_ce = 0;
  bytes_sent;
  bytes_retrans;
  dsack_dups = 0;
  reord_seen = 0;
  rcv_ooopack = 0;
  snd_wnd = 0;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LinuxTCPInfo.__clinitDone) return;
    LinuxTCPInfo.__clinitDone = true;
  }

  getFieldOrder() {
    return List.of_("state", "ca_state", "retransmits", "probes", "backoff", "options", "wscale", "flags", "rto", "ato", "snd_mss", "rcv_mss", "unacked", "sacked", "lost", "retrans", "fackets", "last_data_sent", "last_ack_sent", "last_data_recv", "last_ack_recv", "pmtu", "rcv_ssthresh", "rtt", "rttvar", "snd_ssthresh", "snd_cwnd", "advmss", "reordering", "rcv_rtt", "rcv_space", "total_retrans", "pacing_rate", "max_pacing_rate", "bytes_acked", "bytes_received", "segs_out", "segs_in", "notsent_bytes", "min_rtt", "data_segs_in", "data_segs_out", "delivery_rate", "busy_time", "rwnd_limited", "sndbuf_limited", "delivered", "delivered_ce", "bytes_sent", "bytes_retrans", "dsack_dups", "reord_seen", "rcv_ooopack", "snd_wnd");
  }

  getRTT() {
    return (this.rtt & 4294967295);
  }

  getRetransmitted() {
    return (this.total_retrans & 4294967295);
  }

  getTransmitted() {
    return (this.segs_out & 4294967295);
  }

}

