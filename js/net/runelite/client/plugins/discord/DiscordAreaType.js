import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class DiscordAreaType {
  static BOSSES = Object.assign(new DiscordAreaType(), { __enumName: "BOSSES" });
  static CITIES = Object.assign(new DiscordAreaType(), { __enumName: "CITIES" });
  static DUNGEONS = Object.assign(new DiscordAreaType(), { __enumName: "DUNGEONS" });
  static MINIGAMES = Object.assign(new DiscordAreaType(), { __enumName: "MINIGAMES" });
  static RAIDS = Object.assign(new DiscordAreaType(), { __enumName: "RAIDS" });
  static REGIONS = Object.assign(new DiscordAreaType(), { __enumName: "REGIONS" });
  name() { return this.__enumName; }
  static values() { return [DiscordAreaType.BOSSES, DiscordAreaType.CITIES, DiscordAreaType.DUNGEONS, DiscordAreaType.MINIGAMES, DiscordAreaType.RAIDS, DiscordAreaType.REGIONS]; }

  static __clinitDone = false;
  static __clinit() {
    if (DiscordAreaType.__clinitDone) return;
    DiscordAreaType.__clinitDone = true;
  }

}

