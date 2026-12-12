import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class TrackDefinition {
  midi;

  getMidi() {
    return this.midi;
  }

  setMidi(v) {
    this.midi = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (TrackDefinition.__clinitDone) return;
    TrackDefinition.__clinitDone = true;
  }

}

