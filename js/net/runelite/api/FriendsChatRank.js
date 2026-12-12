import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';

export class FriendsChatRank {
  static UNRANKED = Object.assign(new FriendsChatRank(), { __enumName: "UNRANKED" });
  static FRIEND = Object.assign(new FriendsChatRank(), { __enumName: "FRIEND" });
  static RECRUIT = Object.assign(new FriendsChatRank(), { __enumName: "RECRUIT" });
  static CORPORAL = Object.assign(new FriendsChatRank(), { __enumName: "CORPORAL" });
  static SERGEANT = Object.assign(new FriendsChatRank(), { __enumName: "SERGEANT" });
  static LIEUTENANT = Object.assign(new FriendsChatRank(), { __enumName: "LIEUTENANT" });
  static CAPTAIN = Object.assign(new FriendsChatRank(), { __enumName: "CAPTAIN" });
  static GENERAL = Object.assign(new FriendsChatRank(), { __enumName: "GENERAL" });
  static OWNER = Object.assign(new FriendsChatRank(), { __enumName: "OWNER" });
  static JMOD = Object.assign(new FriendsChatRank(), { __enumName: "JMOD" });
  name() { return this.__enumName; }
  static values() { return [FriendsChatRank.UNRANKED, FriendsChatRank.FRIEND, FriendsChatRank.RECRUIT, FriendsChatRank.CORPORAL, FriendsChatRank.SERGEANT, FriendsChatRank.LIEUTENANT, FriendsChatRank.CAPTAIN, FriendsChatRank.GENERAL, FriendsChatRank.OWNER, FriendsChatRank.JMOD]; }

  static RANKS = new HashMap();
  value_ = 0;

  getValue() {
    return this.value_;
  }

  setValue(v) {
    this.value_ = v;
  }

  constructor(a0) {
    this.value_ = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (FriendsChatRank.__clinitDone) return;
    FriendsChatRank.__clinitDone = true;
    for (const friendsChatRank of FriendsChatRank.values())
    {
      FriendsChatRank.RANKS.put(friendsChatRank.value_, friendsChatRank);
    }
  }

  static valueOf(rank) {
    FriendsChatRank.__clinit();
    return FriendsChatRank.RANKS.get_(rank);
  }

}

export const UNRANKED = FriendsChatRank.UNRANKED;

