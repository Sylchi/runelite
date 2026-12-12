import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Actor } from '../Actor.js';

export class AreaSoundEffectPlayed {
  source;
  soundId = 0;
  sceneX = 0;
  sceneY = 0;
  range = 0;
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

  getSceneX() {
    return this.sceneX;
  }

  setSceneX(v) {
    this.sceneX = v;
  }

  getSceneY() {
    return this.sceneY;
  }

  setSceneY(v) {
    this.sceneY = v;
  }

  getRange() {
    return this.range;
  }

  setRange(v) {
    this.range = v;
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
    if (AreaSoundEffectPlayed.__clinitDone) return;
    AreaSoundEffectPlayed.__clinitDone = true;
  }

  consume() {
    (this.consumed = true);
  }

}

