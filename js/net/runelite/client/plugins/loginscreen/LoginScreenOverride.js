import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class LoginScreenOverride {
  static OFF = Object.assign(new LoginScreenOverride(), { __enumName: "OFF" });
  static NORMAL = Object.assign(new LoginScreenOverride(), { __enumName: "NORMAL" });
  static OLD = Object.assign(new LoginScreenOverride(), { __enumName: "OLD" });
  static CHRISTMAS = Object.assign(new LoginScreenOverride(), { __enumName: "CHRISTMAS" });
  static CHAMBERS_OF_XERIC = Object.assign(new LoginScreenOverride(), { __enumName: "CHAMBERS_OF_XERIC" });
  static DARKMEYER = Object.assign(new LoginScreenOverride(), { __enumName: "DARKMEYER" });
  static DRAGON_SLAYER_2 = Object.assign(new LoginScreenOverride(), { __enumName: "DRAGON_SLAYER_2" });
  static FOSSIL_ISLAND = Object.assign(new LoginScreenOverride(), { __enumName: "FOSSIL_ISLAND" });
  static HALLOWEEN = Object.assign(new LoginScreenOverride(), { __enumName: "HALLOWEEN" });
  static HALLOWEEN_2019 = Object.assign(new LoginScreenOverride(), { __enumName: "HALLOWEEN_2019" });
  static INFERNO = Object.assign(new LoginScreenOverride(), { __enumName: "INFERNO" });
  static KEBOS = Object.assign(new LoginScreenOverride(), { __enumName: "KEBOS" });
  static MONKEY_MADNESS_2 = Object.assign(new LoginScreenOverride(), { __enumName: "MONKEY_MADNESS_2" });
  static PRIFDDINAS = Object.assign(new LoginScreenOverride(), { __enumName: "PRIFDDINAS" });
  static THEATRE_OF_BLOOD = Object.assign(new LoginScreenOverride(), { __enumName: "THEATRE_OF_BLOOD" });
  static A_KINGDOM_DIVIDED = Object.assign(new LoginScreenOverride(), { __enumName: "A_KINGDOM_DIVIDED" });
  static NEX = Object.assign(new LoginScreenOverride(), { __enumName: "NEX" });
  static TOMBS_OF_AMASCUT = Object.assign(new LoginScreenOverride(), { __enumName: "TOMBS_OF_AMASCUT" });
  static VARLAMORE = Object.assign(new LoginScreenOverride(), { __enumName: "VARLAMORE" });
  static VARLAMORE_2 = Object.assign(new LoginScreenOverride(), { __enumName: "VARLAMORE_2" });
  static WHILE_GUTHIX_SLEEPS = Object.assign(new LoginScreenOverride(), { __enumName: "WHILE_GUTHIX_SLEEPS" });
  static YAMA = Object.assign(new LoginScreenOverride(), { __enumName: "YAMA" });
  static CUSTOM = Object.assign(new LoginScreenOverride(), { __enumName: "CUSTOM" });
  static RANDOM = Object.assign(new LoginScreenOverride(), { __enumName: "RANDOM" });
  name() { return this.__enumName; }
  static values() { return [LoginScreenOverride.OFF, LoginScreenOverride.NORMAL, LoginScreenOverride.OLD, LoginScreenOverride.CHRISTMAS, LoginScreenOverride.CHAMBERS_OF_XERIC, LoginScreenOverride.DARKMEYER, LoginScreenOverride.DRAGON_SLAYER_2, LoginScreenOverride.FOSSIL_ISLAND, LoginScreenOverride.HALLOWEEN, LoginScreenOverride.HALLOWEEN_2019, LoginScreenOverride.INFERNO, LoginScreenOverride.KEBOS, LoginScreenOverride.MONKEY_MADNESS_2, LoginScreenOverride.PRIFDDINAS, LoginScreenOverride.THEATRE_OF_BLOOD, LoginScreenOverride.A_KINGDOM_DIVIDED, LoginScreenOverride.NEX, LoginScreenOverride.TOMBS_OF_AMASCUT, LoginScreenOverride.VARLAMORE, LoginScreenOverride.VARLAMORE_2, LoginScreenOverride.WHILE_GUTHIX_SLEEPS, LoginScreenOverride.YAMA, LoginScreenOverride.CUSTOM, LoginScreenOverride.RANDOM]; }

  fileName;
  hash;

  static __fieldAnns = {
    fileName: { type: "String", anns: ["Getter"], ctor: () => String },
    hash: { type: "String", anns: ["Getter"], ctor: () => String },
  };

  static __ctorParams = {
    0: [],
    2: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args.length === 0) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0() {
    (this.fileName = null);
    (this.hash = null);
  }

  __ctor1(fileName, hash) {
    (this.fileName = fileName);
    (this.hash = hash);
  }

  static __clinitDone = false;
  static __clinit() {
    if (LoginScreenOverride.__clinitDone) return;
    LoginScreenOverride.__clinitDone = true;
  }

}

