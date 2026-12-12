import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatPlayer } from '../../../api/ChatPlayer.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { ActivityType } from './ActivityType.js';

export class MemberActivity {
  activityType;
  chatType;
  member;
  tick;

  constructor(a0, a1, a2, a3) {
    this.activityType = a0;
    this.chatType = a1;
    this.member = a2;
    this.tick = a3;
  }

  static __clinitDone = false;
  static __clinit() {
    if (MemberActivity.__clinitDone) return;
    MemberActivity.__clinitDone = true;
  }

}


export class ChatType {
  static FRIENDS_CHAT = Object.assign(new ChatType(), { __enumName: "FRIENDS_CHAT" });
  static CLAN_CHAT = Object.assign(new ChatType(), { __enumName: "CLAN_CHAT" });
  static GUEST_CHAT = Object.assign(new ChatType(), { __enumName: "GUEST_CHAT" });
  name() { return this.__enumName; }
  static values() { return [ChatType.FRIENDS_CHAT, ChatType.CLAN_CHAT, ChatType.GUEST_CHAT]; }

  static __clinitDone = false;
  static __clinit() {
    if (ChatType.__clinitDone) return;
    ChatType.__clinitDone = true;
  }

}

