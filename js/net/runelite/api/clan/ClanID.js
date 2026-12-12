import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class ClanID {
  static __f_CLAN_done = false;
  static get CLAN() {
    if (!ClanID.__f_CLAN_done) { ClanID.__f_CLAN_done = true; ClanID.__f_CLAN = 0; }
    return ClanID.__f_CLAN;
  }
  static set CLAN(v) { ClanID.__f_CLAN = v; ClanID.__f_CLAN_done = true; }
  static __f_GROUP_IRONMAN_done = false;
  static get GROUP_IRONMAN() {
    if (!ClanID.__f_GROUP_IRONMAN_done) { ClanID.__f_GROUP_IRONMAN_done = true; ClanID.__f_GROUP_IRONMAN = 1; }
    return ClanID.__f_GROUP_IRONMAN;
  }
  static set GROUP_IRONMAN(v) { ClanID.__f_GROUP_IRONMAN = v; ClanID.__f_GROUP_IRONMAN_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (ClanID.__clinitDone) return;
    ClanID.__clinitDone = true;
  }

}

