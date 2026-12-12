import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';

export class ChatMessageType {
  static GAMEMESSAGE = Object.assign(new ChatMessageType(), { __enumName: "GAMEMESSAGE" });
  static MODCHAT = Object.assign(new ChatMessageType(), { __enumName: "MODCHAT" });
  static PUBLICCHAT = Object.assign(new ChatMessageType(), { __enumName: "PUBLICCHAT" });
  static PRIVATECHAT = Object.assign(new ChatMessageType(), { __enumName: "PRIVATECHAT" });
  static ENGINE = Object.assign(new ChatMessageType(), { __enumName: "ENGINE" });
  static LOGINLOGOUTNOTIFICATION = Object.assign(new ChatMessageType(), { __enumName: "LOGINLOGOUTNOTIFICATION" });
  static PRIVATECHATOUT = Object.assign(new ChatMessageType(), { __enumName: "PRIVATECHATOUT" });
  static MODPRIVATECHAT = Object.assign(new ChatMessageType(), { __enumName: "MODPRIVATECHAT" });
  static FRIENDSCHAT = Object.assign(new ChatMessageType(), { __enumName: "FRIENDSCHAT" });
  static FRIENDSCHATNOTIFICATION = Object.assign(new ChatMessageType(), { __enumName: "FRIENDSCHATNOTIFICATION" });
  static TRADE_SENT = Object.assign(new ChatMessageType(), { __enumName: "TRADE_SENT" });
  static BROADCAST = Object.assign(new ChatMessageType(), { __enumName: "BROADCAST" });
  static SNAPSHOTFEEDBACK = Object.assign(new ChatMessageType(), { __enumName: "SNAPSHOTFEEDBACK" });
  static ITEM_EXAMINE = Object.assign(new ChatMessageType(), { __enumName: "ITEM_EXAMINE" });
  static NPC_EXAMINE = Object.assign(new ChatMessageType(), { __enumName: "NPC_EXAMINE" });
  static OBJECT_EXAMINE = Object.assign(new ChatMessageType(), { __enumName: "OBJECT_EXAMINE" });
  static FRIENDNOTIFICATION = Object.assign(new ChatMessageType(), { __enumName: "FRIENDNOTIFICATION" });
  static IGNORENOTIFICATION = Object.assign(new ChatMessageType(), { __enumName: "IGNORENOTIFICATION" });
  static CLAN_CHAT = Object.assign(new ChatMessageType(), { __enumName: "CLAN_CHAT" });
  static CLAN_MESSAGE = Object.assign(new ChatMessageType(), { __enumName: "CLAN_MESSAGE" });
  static CLAN_GUEST_CHAT = Object.assign(new ChatMessageType(), { __enumName: "CLAN_GUEST_CHAT" });
  static CLAN_GUEST_MESSAGE = Object.assign(new ChatMessageType(), { __enumName: "CLAN_GUEST_MESSAGE" });
  static AUTOTYPER = Object.assign(new ChatMessageType(), { __enumName: "AUTOTYPER" });
  static MODAUTOTYPER = Object.assign(new ChatMessageType(), { __enumName: "MODAUTOTYPER" });
  static CONSOLE = Object.assign(new ChatMessageType(), { __enumName: "CONSOLE" });
  static TRADEREQ = Object.assign(new ChatMessageType(), { __enumName: "TRADEREQ" });
  static TRADE = Object.assign(new ChatMessageType(), { __enumName: "TRADE" });
  static CHALREQ_TRADE = Object.assign(new ChatMessageType(), { __enumName: "CHALREQ_TRADE" });
  static CHALREQ_FRIENDSCHAT = Object.assign(new ChatMessageType(), { __enumName: "CHALREQ_FRIENDSCHAT" });
  static SPAM = Object.assign(new ChatMessageType(), { __enumName: "SPAM" });
  static PLAYERRELATED = Object.assign(new ChatMessageType(), { __enumName: "PLAYERRELATED" });
  static TENSECTIMEOUT = Object.assign(new ChatMessageType(), { __enumName: "TENSECTIMEOUT" });
  static WELCOME = Object.assign(new ChatMessageType(), { __enumName: "WELCOME" });
  static CLAN_CREATION_INVITATION = Object.assign(new ChatMessageType(), { __enumName: "CLAN_CREATION_INVITATION" });
  static CHALREQ_CLANCHAT = Object.assign(new ChatMessageType(), { __enumName: "CHALREQ_CLANCHAT" });
  static CLAN_GIM_FORM_GROUP = Object.assign(new ChatMessageType(), { __enumName: "CLAN_GIM_FORM_GROUP" });
  static CLAN_GIM_GROUP_WITH = Object.assign(new ChatMessageType(), { __enumName: "CLAN_GIM_GROUP_WITH" });
  static CLAN_GIM_CHAT = Object.assign(new ChatMessageType(), { __enumName: "CLAN_GIM_CHAT" });
  static CLAN_GIM_MESSAGE = Object.assign(new ChatMessageType(), { __enumName: "CLAN_GIM_MESSAGE" });
  static DIALOG = Object.assign(new ChatMessageType(), { __enumName: "DIALOG" });
  static MESBOX = Object.assign(new ChatMessageType(), { __enumName: "MESBOX" });
  static NPC_SAY = Object.assign(new ChatMessageType(), { __enumName: "NPC_SAY" });
  static DIDYOUKNOW = Object.assign(new ChatMessageType(), { __enumName: "DIDYOUKNOW" });
  static LEVELUPMESSAGE = Object.assign(new ChatMessageType(), { __enumName: "LEVELUPMESSAGE" });
  static UNKNOWN = Object.assign(new ChatMessageType(), { __enumName: "UNKNOWN" });
  name() { return this.__enumName; }
  static values() { return [ChatMessageType.GAMEMESSAGE, ChatMessageType.MODCHAT, ChatMessageType.PUBLICCHAT, ChatMessageType.PRIVATECHAT, ChatMessageType.ENGINE, ChatMessageType.LOGINLOGOUTNOTIFICATION, ChatMessageType.PRIVATECHATOUT, ChatMessageType.MODPRIVATECHAT, ChatMessageType.FRIENDSCHAT, ChatMessageType.FRIENDSCHATNOTIFICATION, ChatMessageType.TRADE_SENT, ChatMessageType.BROADCAST, ChatMessageType.SNAPSHOTFEEDBACK, ChatMessageType.ITEM_EXAMINE, ChatMessageType.NPC_EXAMINE, ChatMessageType.OBJECT_EXAMINE, ChatMessageType.FRIENDNOTIFICATION, ChatMessageType.IGNORENOTIFICATION, ChatMessageType.CLAN_CHAT, ChatMessageType.CLAN_MESSAGE, ChatMessageType.CLAN_GUEST_CHAT, ChatMessageType.CLAN_GUEST_MESSAGE, ChatMessageType.AUTOTYPER, ChatMessageType.MODAUTOTYPER, ChatMessageType.CONSOLE, ChatMessageType.TRADEREQ, ChatMessageType.TRADE, ChatMessageType.CHALREQ_TRADE, ChatMessageType.CHALREQ_FRIENDSCHAT, ChatMessageType.SPAM, ChatMessageType.PLAYERRELATED, ChatMessageType.TENSECTIMEOUT, ChatMessageType.WELCOME, ChatMessageType.CLAN_CREATION_INVITATION, ChatMessageType.CHALREQ_CLANCHAT, ChatMessageType.CLAN_GIM_FORM_GROUP, ChatMessageType.CLAN_GIM_GROUP_WITH, ChatMessageType.CLAN_GIM_CHAT, ChatMessageType.CLAN_GIM_MESSAGE, ChatMessageType.DIALOG, ChatMessageType.MESBOX, ChatMessageType.NPC_SAY, ChatMessageType.DIDYOUKNOW, ChatMessageType.LEVELUPMESSAGE, ChatMessageType.UNKNOWN]; }

  type = 0;
  static CHAT_MESSAGE_TYPES = new HashMap();

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  constructor(a0) {
    this.type = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatMessageType.__clinitDone) return;
    ChatMessageType.__clinitDone = true;
    for (const chatMessageType of values())
    {
      if ((chatMessageType.type != (-1)))
      {
        ChatMessageType.CHAT_MESSAGE_TYPES.put(chatMessageType.type, chatMessageType);
      }
    }
  }

  static of_(type) {
    ChatMessageType.__clinit();
    return ChatMessageType.CHAT_MESSAGE_TYPES.getOrDefault(type, ChatMessageType.UNKNOWN);
  }

}

export const ENGINE = ChatMessageType.ENGINE;
export const GAMEMESSAGE = ChatMessageType.GAMEMESSAGE;
export const ITEM_EXAMINE = ChatMessageType.ITEM_EXAMINE;
export const MODCHAT = ChatMessageType.MODCHAT;
export const NPC_EXAMINE = ChatMessageType.NPC_EXAMINE;
export const NPC_SAY = ChatMessageType.NPC_SAY;
export const OBJECT_EXAMINE = ChatMessageType.OBJECT_EXAMINE;
export const PUBLICCHAT = ChatMessageType.PUBLICCHAT;
export const SPAM = ChatMessageType.SPAM;
export const FRIENDSCHATNOTIFICATION = ChatMessageType.FRIENDSCHATNOTIFICATION;
export const TRADE = ChatMessageType.TRADE;

