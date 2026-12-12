import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { TCPInfo } from './TCPInfo.js';

export class RetransmitCalculator {
  static __f_SAMPLES_done = false;
  static get SAMPLES() {
    if (!RetransmitCalculator.__f_SAMPLES_done) { RetransmitCalculator.__f_SAMPLES_done = true; RetransmitCalculator.__f_SAMPLES = 16; }
    return RetransmitCalculator.__f_SAMPLES;
  }
  static set SAMPLES(v) { RetransmitCalculator.__f_SAMPLES = v; RetransmitCalculator.__f_SAMPLES_done = true; }
  index = 0;
  bytesOut = new Float64Array(RetransmitCalculator.SAMPLES);
  bytesRetrans = new Float64Array(RetransmitCalculator.SAMPLES);
  loss = 0;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (RetransmitCalculator.__clinitDone) return;
    RetransmitCalculator.__clinitDone = true;
  }

  record(info) {
    let nextIndex = ((this.index++) & (RetransmitCalculator.SAMPLES - 1));
    let out = info.getTransmitted();
    let rt = info.getRetransmitted();
    RetransmitCalculator.log.trace("rtt: {}us out: {} retrans: {}", info.getRTT(), out, rt);
    (this.bytesOut[nextIndex] = out);
    (this.bytesRetrans[nextIndex] = rt);
    (this.loss = this.computeRetransmitPercent());
  }

  computeRetransmitPercent() {
    let startIndex = ((this.index - 1) & (RetransmitCalculator.SAMPLES - 1));
    let endIndex = (this.index & (RetransmitCalculator.SAMPLES - 1));
    let deltaOut = (this.bytesOut[startIndex] - this.bytesOut[endIndex]);
    let deltaRt = (this.bytesRetrans[startIndex] - this.bytesRetrans[endIndex]);
    if ((deltaOut == 0))
    {
      return 0;
    }
    return (((Math.trunc((deltaRt * 100) / deltaOut))) | 0);
  }

  getRetransmitPercent() {
    return this.loss;
  }

}

