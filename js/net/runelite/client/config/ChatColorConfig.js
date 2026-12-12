import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Config } from './Config.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ChatColorConfig extends Config {
  opaqueSection = "opaqueSection";
  transparentSection = "transparentSection";

  static __fieldAnns = {
    opaqueSection: { type: "String", anns: ["ConfigSection(name=Opaque,description=The options that control the colors for the opaque chatbox.,position=0,closedByDefault=true)"], ctor: () => String },
    transparentSection: { type: "String", anns: ["ConfigSection(name=Transparent,description=The options that control the colors for the transparent chatbox.,position=50,closedByDefault=true)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatColorConfig.__clinitDone) return;
    ChatColorConfig.__clinitDone = true;
  }

  opaquePublicChat() {
  }

  opaquePublicChatHighlight() {
    return Color.decode("#000000");
  }

  opaquePrivateMessageSent() {
  }

  opaquePrivateMessageSentHighlight() {
    return Color.decode("#002783");
  }

  opaquePrivateMessageReceived() {
  }

  opaquePrivateMessageReceivedHighlight() {
    return Color.decode("#002783");
  }

  opaqueFriendsChatInfo() {
  }

  opaqueFriendsChatInfoHighlight() {
    return Color.RED;
  }

  opaqueFriendsChatMessage() {
  }

  opaqueFriendsChatMessageHighlight() {
    return Color.decode("#000000");
  }

  opaqueClanChatInfo() {
  }

  opaqueClanChatInfoHighlight() {
    return Color.RED;
  }

  opaqueClanChatMessage() {
  }

  opaqueClanChatMessageHighlight() {
    return Color.decode("#000000");
  }

  opaqueClanChatGuestInfo() {
  }

  opaqueClanChatGuestInfoHighlight() {
    return Color.RED;
  }

  opaqueClanChatGuestMessage() {
  }

  opaqueClanChatGuestMessageHighlight() {
    return Color.decode("#000000");
  }

  opaqueAutochatMessage() {
  }

  opaqueAutochatMessageHighlight() {
  }

  opaqueTradeChatMessage() {
  }

  opaqueTradeChatMessageHighlight() {
  }

  opaqueServerMessage() {
  }

  opaqueServerMessageHighlight() {
  }

  opaqueGameMessage() {
  }

  opaqueGameMessageHighlight() {
    return Color.decode("#EF1020");
  }

  opaqueExamine() {
  }

  opaqueExamineHighlight() {
    return Color.decode("#0000FF");
  }

  opaqueFiltered() {
  }

  opaqueFilteredHighlight() {
  }

  opaqueUsername() {
  }

  opaquePrivateUsernames() {
  }

  opaqueFriendsChatChannelName() {
  }

  opaqueClanChannelName() {
  }

  opaqueClanGuestChatChannelName() {
  }

  opaqueFriendsChatUsernames() {
  }

  opaqueClanChatUsernames() {
  }

  opaqueClanChatGuestUsernames() {
  }

  opaquePublicFriendUsernames() {
  }

  opaquePlayerUsername() {
  }

  transparentPublicChat() {
  }

  transparentPublicChatHighlight() {
    return Color.decode("#FFFFFF");
  }

  transparentPrivateMessageSent() {
  }

  transparentPrivateMessageSentHighlight() {
    return Color.decode("#FFFFFF");
  }

  transparentPrivateMessageReceived() {
  }

  transparentPrivateMessageReceivedHighlight() {
    return Color.decode("#FFFFFF");
  }

  transparentFriendsChatInfo() {
  }

  transparentFriendsChatInfoHighlight() {
    return Color.RED;
  }

  transparentFriendsChatMessage() {
  }

  transparentFriendsChatMessageHighlight() {
    return Color.decode("#FFFFFF");
  }

  transparentClanChatInfo() {
  }

  transparentClanChatInfoHighlight() {
    return Color.RED;
  }

  transparentClanChatMessage() {
  }

  transparentClanChatMessageHighlight() {
    return Color.decode("#FFFFFF");
  }

  transparentClanChatGuestInfo() {
  }

  transparentClanChatGuestInfoHighlight() {
    return Color.RED;
  }

  transparentClanChatGuestMessage() {
  }

  transparentClanChatGuestMessageHighlight() {
    return Color.decode("#FFFFFF");
  }

  transparentAutochatMessage() {
  }

  transparentAutochatMessageHighlight() {
  }

  transparentTradeChatMessage() {
  }

  transparentTradeChatMessageHighlight() {
  }

  transparentServerMessage() {
  }

  transparentServerMessageHighlight() {
  }

  transparentGameMessage() {
  }

  transparentGameMessageHighlight() {
    return Color.decode("#EF1020");
  }

  transparentExamine() {
  }

  transparentExamineHighlight() {
    return Color.GREEN;
  }

  transparentFiltered() {
  }

  transparentFilteredHighlight() {
  }

  transparentUsername() {
  }

  transparentPrivateUsernames() {
  }

  transparentFriendsChatChannelName() {
  }

  transparentClanChannelName() {
  }

  transparentClanChannelGuestName() {
  }

  transparentFriendsChatUsernames() {
  }

  transparentClanChatUsernames() {
  }

  transparentClanChatGuestUsernames() {
  }

  transparentPublicFriendUsernames() {
  }

  transparentPlayerUsername() {
  }

}

