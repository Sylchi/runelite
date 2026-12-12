import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Actor } from '../Actor.js';

export class SoundEffectPlayed {
  source;
  soundId = 0;
  delay = 0;
  consumed;

  getSource() {
    return this.source;
  }

  setSource(v) {
    this.source = v;
  }

  getSoundId() {
    return this.soundId;
  }

  setSoundId(v) {
    this.soundId = v;
  }

  getDelay() {
    return this.delay;
  }

  setDelay(v) {
    this.delay = v;
  }

  isConsumed() {
    return this.consumed;
  }

  setConsumed(v) {
    this.consumed = v;
  }

  static __fieldAnns = {
    source: { type: "Actor", anns: ["Nullable"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (SoundEffectPlayed.__clinitDone) return;
    SoundEffectPlayed.__clinitDone = true;
  }

  consume() {
    (this.consumed = true);
  }

}

