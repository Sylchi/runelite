import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class SoundEffectVolume {
  static __f_MUTED_done = false;
  static get MUTED() {
    if (!SoundEffectVolume.__f_MUTED_done) { SoundEffectVolume.__f_MUTED_done = true; SoundEffectVolume.__f_MUTED = 0; }
    return SoundEffectVolume.__f_MUTED;
  }
  static set MUTED(v) { SoundEffectVolume.__f_MUTED = v; SoundEffectVolume.__f_MUTED_done = true; }
  static __f_LOW_done = false;
  static get LOW() {
    if (!SoundEffectVolume.__f_LOW_done) { SoundEffectVolume.__f_LOW_done = true; SoundEffectVolume.__f_LOW = 32; }
    return SoundEffectVolume.__f_LOW;
  }
  static set LOW(v) { SoundEffectVolume.__f_LOW = v; SoundEffectVolume.__f_LOW_done = true; }
  static __f_MEDIUM_LOW_done = false;
  static get MEDIUM_LOW() {
    if (!SoundEffectVolume.__f_MEDIUM_LOW_done) { SoundEffectVolume.__f_MEDIUM_LOW_done = true; SoundEffectVolume.__f_MEDIUM_LOW = 64; }
    return SoundEffectVolume.__f_MEDIUM_LOW;
  }
  static set MEDIUM_LOW(v) { SoundEffectVolume.__f_MEDIUM_LOW = v; SoundEffectVolume.__f_MEDIUM_LOW_done = true; }
  static __f_MEDIUM_HIGH_done = false;
  static get MEDIUM_HIGH() {
    if (!SoundEffectVolume.__f_MEDIUM_HIGH_done) { SoundEffectVolume.__f_MEDIUM_HIGH_done = true; SoundEffectVolume.__f_MEDIUM_HIGH = 96; }
    return SoundEffectVolume.__f_MEDIUM_HIGH;
  }
  static set MEDIUM_HIGH(v) { SoundEffectVolume.__f_MEDIUM_HIGH = v; SoundEffectVolume.__f_MEDIUM_HIGH_done = true; }
  static __f_HIGH_done = false;
  static get HIGH() {
    if (!SoundEffectVolume.__f_HIGH_done) { SoundEffectVolume.__f_HIGH_done = true; SoundEffectVolume.__f_HIGH = 127; }
    return SoundEffectVolume.__f_HIGH;
  }
  static set HIGH(v) { SoundEffectVolume.__f_HIGH = v; SoundEffectVolume.__f_HIGH_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (SoundEffectVolume.__clinitDone) return;
    SoundEffectVolume.__clinitDone = true;
  }

}

