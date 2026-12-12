import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class ClanRank {
  static __f_JMOD_done = false;
  static get JMOD() {
    if (!ClanRank.__f_JMOD_done) { ClanRank.__f_JMOD_done = true; ClanRank.__f_JMOD = new ClanRank(127); }
    return ClanRank.__f_JMOD;
  }
  static set JMOD(v) { ClanRank.__f_JMOD = v; ClanRank.__f_JMOD_done = true; }
  static __f_OWNER_done = false;
  static get OWNER() {
    if (!ClanRank.__f_OWNER_done) { ClanRank.__f_OWNER_done = true; ClanRank.__f_OWNER = new ClanRank(126); }
    return ClanRank.__f_OWNER;
  }
  static set OWNER(v) { ClanRank.__f_OWNER = v; ClanRank.__f_OWNER_done = true; }
  static __f_DEPUTY_OWNER_done = false;
  static get DEPUTY_OWNER() {
    if (!ClanRank.__f_DEPUTY_OWNER_done) { ClanRank.__f_DEPUTY_OWNER_done = true; ClanRank.__f_DEPUTY_OWNER = new ClanRank(125); }
    return ClanRank.__f_DEPUTY_OWNER;
  }
  static set DEPUTY_OWNER(v) { ClanRank.__f_DEPUTY_OWNER = v; ClanRank.__f_DEPUTY_OWNER_done = true; }
  static __f_ADMINISTRATOR_done = false;
  static get ADMINISTRATOR() {
    if (!ClanRank.__f_ADMINISTRATOR_done) { ClanRank.__f_ADMINISTRATOR_done = true; ClanRank.__f_ADMINISTRATOR = new ClanRank(100); }
    return ClanRank.__f_ADMINISTRATOR;
  }
  static set ADMINISTRATOR(v) { ClanRank.__f_ADMINISTRATOR = v; ClanRank.__f_ADMINISTRATOR_done = true; }
  static __f_GUEST_done = false;
  static get GUEST() {
    if (!ClanRank.__f_GUEST_done) { ClanRank.__f_GUEST_done = true; ClanRank.__f_GUEST = new ClanRank((-1)); }
    return ClanRank.__f_GUEST;
  }
  static set GUEST(v) { ClanRank.__f_GUEST = v; ClanRank.__f_GUEST_done = true; }
  rank = 0;

  static __clinitDone = false;
  static __clinit() {
    if (ClanRank.__clinitDone) return;
    ClanRank.__clinitDone = true;
  }

}

