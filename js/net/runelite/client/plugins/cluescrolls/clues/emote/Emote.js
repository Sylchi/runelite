import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';

export class Emote {
  static BULL_ROARER = Object.assign(new Emote(), { __enumName: "BULL_ROARER" });
  static YES = Object.assign(new Emote(), { __enumName: "YES" });
  static NO = Object.assign(new Emote(), { __enumName: "NO" });
  static THINK = Object.assign(new Emote(), { __enumName: "THINK" });
  static BOW = Object.assign(new Emote(), { __enumName: "BOW" });
  static ANGRY = Object.assign(new Emote(), { __enumName: "ANGRY" });
  static CRY = Object.assign(new Emote(), { __enumName: "CRY" });
  static LAUGH = Object.assign(new Emote(), { __enumName: "LAUGH" });
  static CHEER = Object.assign(new Emote(), { __enumName: "CHEER" });
  static WAVE = Object.assign(new Emote(), { __enumName: "WAVE" });
  static BECKON = Object.assign(new Emote(), { __enumName: "BECKON" });
  static DANCE = Object.assign(new Emote(), { __enumName: "DANCE" });
  static CLAP = Object.assign(new Emote(), { __enumName: "CLAP" });
  static PANIC = Object.assign(new Emote(), { __enumName: "PANIC" });
  static JIG = Object.assign(new Emote(), { __enumName: "JIG" });
  static SPIN = Object.assign(new Emote(), { __enumName: "SPIN" });
  static HEADBANG = Object.assign(new Emote(), { __enumName: "HEADBANG" });
  static JUMP_FOR_JOY = Object.assign(new Emote(), { __enumName: "JUMP_FOR_JOY" });
  static RASPBERRY = Object.assign(new Emote(), { __enumName: "RASPBERRY" });
  static YAWN = Object.assign(new Emote(), { __enumName: "YAWN" });
  static SALUTE = Object.assign(new Emote(), { __enumName: "SALUTE" });
  static SHRUG = Object.assign(new Emote(), { __enumName: "SHRUG" });
  static BLOW_KISS = Object.assign(new Emote(), { __enumName: "BLOW_KISS" });
  static GOBLIN_SALUTE = Object.assign(new Emote(), { __enumName: "GOBLIN_SALUTE" });
  static SLAP_HEAD = Object.assign(new Emote(), { __enumName: "SLAP_HEAD" });
  static STAMP = Object.assign(new Emote(), { __enumName: "STAMP" });
  static FLAP = Object.assign(new Emote(), { __enumName: "FLAP" });
  static PUSH_UP = Object.assign(new Emote(), { __enumName: "PUSH_UP" });
  static CRAB_DANCE = Object.assign(new Emote(), { __enumName: "CRAB_DANCE" });
  name() { return this.__enumName; }
  static values() { return [Emote.BULL_ROARER, Emote.YES, Emote.NO, Emote.THINK, Emote.BOW, Emote.ANGRY, Emote.CRY, Emote.LAUGH, Emote.CHEER, Emote.WAVE, Emote.BECKON, Emote.DANCE, Emote.CLAP, Emote.PANIC, Emote.JIG, Emote.SPIN, Emote.HEADBANG, Emote.JUMP_FOR_JOY, Emote.RASPBERRY, Emote.YAWN, Emote.SALUTE, Emote.SHRUG, Emote.BLOW_KISS, Emote.GOBLIN_SALUTE, Emote.SLAP_HEAD, Emote.STAMP, Emote.FLAP, Emote.PUSH_UP, Emote.CRAB_DANCE]; }

  name;
  spriteId = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getSpriteId() {
    return this.spriteId;
  }

  setSpriteId(v) {
    this.spriteId = v;
  }

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "int" }],
  };

  constructor(name, spriteId) {
    (this.name = name);
    (this.spriteId = spriteId);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Emote.__clinitDone) return;
    Emote.__clinitDone = true;
  }

  hasSprite() {
    return (this.spriteId != (-1));
  }

}

export const BULL_ROARER = Emote.BULL_ROARER;
export const YES = Emote.YES;
export const NO = Emote.NO;
export const THINK = Emote.THINK;
export const BOW = Emote.BOW;
export const ANGRY = Emote.ANGRY;
export const CRY = Emote.CRY;
export const LAUGH = Emote.LAUGH;
export const CHEER = Emote.CHEER;
export const WAVE = Emote.WAVE;
export const BECKON = Emote.BECKON;
export const DANCE = Emote.DANCE;
export const CLAP = Emote.CLAP;
export const PANIC = Emote.PANIC;
export const JIG = Emote.JIG;
export const SPIN = Emote.SPIN;
export const HEADBANG = Emote.HEADBANG;
export const JUMP_FOR_JOY = Emote.JUMP_FOR_JOY;
export const RASPBERRY = Emote.RASPBERRY;
export const YAWN = Emote.YAWN;
export const SALUTE = Emote.SALUTE;
export const SHRUG = Emote.SHRUG;
export const BLOW_KISS = Emote.BLOW_KISS;
export const GOBLIN_SALUTE = Emote.GOBLIN_SALUTE;
export const SLAP_HEAD = Emote.SLAP_HEAD;
export const STAMP = Emote.STAMP;
export const FLAP = Emote.FLAP;
export const PUSH_UP = Emote.PUSH_UP;
export const CRAB_DANCE = Emote.CRAB_DANCE;

