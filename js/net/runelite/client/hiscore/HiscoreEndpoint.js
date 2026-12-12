import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { WorldType } from '../../api/WorldType.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class HiscoreEndpoint {
  static NORMAL = Object.assign(new HiscoreEndpoint(), { __enumName: "NORMAL" });
  static IRONMAN = Object.assign(new HiscoreEndpoint(), { __enumName: "IRONMAN" });
  static HARDCORE_IRONMAN = Object.assign(new HiscoreEndpoint(), { __enumName: "HARDCORE_IRONMAN" });
  static ULTIMATE_IRONMAN = Object.assign(new HiscoreEndpoint(), { __enumName: "ULTIMATE_IRONMAN" });
  static DEADMAN = Object.assign(new HiscoreEndpoint(), { __enumName: "DEADMAN" });
  static SEASONAL = Object.assign(new HiscoreEndpoint(), { __enumName: "SEASONAL" });
  static TOURNAMENT = Object.assign(new HiscoreEndpoint(), { __enumName: "TOURNAMENT" });
  static FRESH_START_WORLD = Object.assign(new HiscoreEndpoint(), { __enumName: "FRESH_START_WORLD" });
  static PURE = Object.assign(new HiscoreEndpoint(), { __enumName: "PURE" });
  static LEVEL_3_SKILLER = Object.assign(new HiscoreEndpoint(), { __enumName: "LEVEL_3_SKILLER" });
  static HARDCORE_MAIN = Object.assign(new HiscoreEndpoint(), { __enumName: "HARDCORE_MAIN" });
  name() { return this.__enumName; }
  static values() { return [HiscoreEndpoint.NORMAL, HiscoreEndpoint.IRONMAN, HiscoreEndpoint.HARDCORE_IRONMAN, HiscoreEndpoint.ULTIMATE_IRONMAN, HiscoreEndpoint.DEADMAN, HiscoreEndpoint.SEASONAL, HiscoreEndpoint.TOURNAMENT, HiscoreEndpoint.FRESH_START_WORLD, HiscoreEndpoint.PURE, HiscoreEndpoint.LEVEL_3_SKILLER, HiscoreEndpoint.HARDCORE_MAIN]; }

  name;
  hiscoreURL;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getHiscoreURL() {
    return this.hiscoreURL;
  }

  setHiscoreURL(v) {
    this.hiscoreURL = v;
  }

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }],
  };

  constructor(name, hiscoreURL) {
    (this.name = name);
    (this.hiscoreURL = HttpUrl.get_(hiscoreURL));
  }

  static __clinitDone = false;
  static __clinit() {
    if (HiscoreEndpoint.__clinitDone) return;
    HiscoreEndpoint.__clinitDone = true;
  }

  static fromWorldTypes(worldTypes) {
    HiscoreEndpoint.__clinit();
    if (worldTypes.contains(WorldType.SEASONAL))
    {
      return HiscoreEndpoint.SEASONAL;
    }
    else
    if (worldTypes.contains(WorldType.TOURNAMENT_WORLD))
    {
      return HiscoreEndpoint.TOURNAMENT;
    }
    else
    if (worldTypes.contains(WorldType.DEADMAN))
    {
      return HiscoreEndpoint.DEADMAN;
    }
    else
    if (worldTypes.contains(WorldType.FRESH_START_WORLD))
    {
      return HiscoreEndpoint.FRESH_START_WORLD;
    }
    else
    if (worldTypes.contains(WorldType.HARDCORE_MAIN))
    {
      return HiscoreEndpoint.HARDCORE_MAIN;
    }
    else
    {
      return HiscoreEndpoint.NORMAL;
    }
  }

}

