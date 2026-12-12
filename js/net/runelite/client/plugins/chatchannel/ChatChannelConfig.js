import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { FriendsChatRank } from '../../../api/FriendsChatRank.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ChatChannelConfig extends Config {
  GROUP = "clanchat";
  friendsChatSection = "friendsChat";
  clanChatSection = "clanChat";
  guestClanChatSection = "guestClanChat";

  static __fieldAnns = {
    friendsChatSection: { type: "String", anns: ["ConfigSection(name=Friends chat,description=Configuration for friends chat.,position=10)"], ctor: () => String },
    clanChatSection: { type: "String", anns: ["ConfigSection(name=Clan chat,description=Configuration for clan chat.,position=20)"], ctor: () => String },
    guestClanChatSection: { type: "String", anns: ["ConfigSection(name=Guest clan chat,description=Configuration for guest clan chat.,position=30)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatChannelConfig.__clinitDone) return;
    ChatChannelConfig.__clinitDone = true;
  }

  joinLeaveTimeout() {
    return 20;
  }

  chatIcons() {
    return true;
  }

  recentChats() {
    return true;
  }

  chatsData(...__args) {
    if (__args.length === 0) {
      return this.chatsData$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.chatsData$1(...__args);
    }
  }

  chatsData$0() {
    return "";
  }

  chatsData$1(str) {
  }

  showFriendsChatJoinLeave() {
    return false;
  }

  joinLeaveRank() {
    return FriendsChatRank.UNRANKED;
  }

  privateMessageIcons() {
    return false;
  }

  publicChatIcons() {
    return false;
  }

  confirmKicks() {
    return false;
  }

  showIgnores() {
    return true;
  }

  showIgnoresColor() {
    return Color.RED;
  }

  clanChatShowJoinLeave() {
    return false;
  }

  clanChatShowOnlineMemberCount() {
    return false;
  }

  guestClanChatShowJoinLeave() {
    return false;
  }

  guestClanChatShowOnlineMemberCount() {
    return false;
  }

}

