import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImmutableMap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ChatboxTab {
  static ALL = Object.assign(new ChatboxTab(), { __enumName: "ALL" });
  static PRIVATE = Object.assign(new ChatboxTab(), { __enumName: "PRIVATE" });
  static PUBLIC = Object.assign(new ChatboxTab(), { __enumName: "PUBLIC" });
  static GAME = Object.assign(new ChatboxTab(), { __enumName: "GAME" });
  static CHANNEL = Object.assign(new ChatboxTab(), { __enumName: "CHANNEL" });
  static CLAN = Object.assign(new ChatboxTab(), { __enumName: "CLAN" });
  static TRADE_GROUP = Object.assign(new ChatboxTab(), { __enumName: "TRADE_GROUP" });
  name() { return this.__enumName; }
  static values() { return [ChatboxTab.ALL, ChatboxTab.PRIVATE, ChatboxTab.PUBLIC, ChatboxTab.GAME, ChatboxTab.CHANNEL, ChatboxTab.CLAN, ChatboxTab.TRADE_GROUP]; }

  static TAB_MESSAGE_TYPES;
  after;
  widgetId = 0;
  messageTypes;

  getAfter() {
    return this.after;
  }

  setAfter(v) {
    this.after = v;
  }

  getWidgetId() {
    return this.widgetId;
  }

  setWidgetId(v) {
    this.widgetId = v;
  }

  getMessageTypes() {
    return this.messageTypes;
  }

  setMessageTypes(v) {
    this.messageTypes = v;
  }

  static __fieldAnns = {
    after: { type: "String", anns: ["Nullable"], ctor: () => String },
    widgetId: { type: "int", anns: ["Component"] },
  };

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "ChatMessageType", ctor: () => ChatMessageType }],
  };

  constructor(after, widgetId, messageTypes) {
    (this.after = after);
    (this.widgetId = widgetId);
    (this.messageTypes = messageTypes);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatboxTab.__clinitDone) return;
    ChatboxTab.__clinitDone = true;
    let builder = ImmutableMap.builder();
    for (const t of values())
    {
      builder.put(t.widgetId, t);
    }
    (ChatboxTab.TAB_MESSAGE_TYPES = builder.build());
  }

  static of_(widgetId) {
    ChatboxTab.__clinit();
    return ChatboxTab.TAB_MESSAGE_TYPES.get_(widgetId);
  }

}

