import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ChatColor } from './ChatColor.js';
import { ChatColorType } from './ChatColorType.js';
import { MoreObjects } from '../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Strings } from '../../../../../tools/runtime/com/google/common/base/Strings.js';
import { HashMultimap } from '../../../../../tools/runtime/com/google/common/collect/HashMultimap.js';
import { ImmutableSet } from '../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Multimap } from '../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { ConcurrentLinkedQueue } from '../../../../../tools/runtime/java/util/concurrent/ConcurrentLinkedQueue.js';
import { ChatMessageType } from '../../api/ChatMessageType.js';
import { Client } from '../../api/Client.js';
import { MessageNode } from '../../api/MessageNode.js';
import { Player } from '../../api/Player.js';
import { ClanChannel } from '../../api/clan/ClanChannel.js';
import { ClanID } from '../../api/clan/ClanID.js';
import { ClanSettings } from '../../api/clan/ClanSettings.js';
import { ScriptCallbackEvent } from '../../api/events/ScriptCallbackEvent.js';
import { VarPlayerID } from '../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../api/gameval/VarbitID.js';
import { ClientThread } from '../callback/ClientThread.js';
import { ChatColorConfig } from '../config/ChatColorConfig.js';
import { EventBus } from '../eventbus/EventBus.js';
import { ConfigChanged } from '../events/ConfigChanged.js';
import { ProfileChanged } from '../events/ProfileChanged.js';
import { JagexColors } from '../ui/JagexColors.js';
import { ColorUtil } from '../util/ColorUtil.js';
import { Text } from '../util/Text.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { QueuedMessage } from './QueuedMessage.js';

export class ChatMessageManager {
  static __f_TUTORIAL_ISLAND_REGIONS_done = false;
  static get TUTORIAL_ISLAND_REGIONS() {
    if (!ChatMessageManager.__f_TUTORIAL_ISLAND_REGIONS_done) { ChatMessageManager.__f_TUTORIAL_ISLAND_REGIONS_done = true; ChatMessageManager.__f_TUTORIAL_ISLAND_REGIONS = ImmutableSet.of_(12336, 12335, 12592, 12080, 12079, 12436); }
    return ChatMessageManager.__f_TUTORIAL_ISLAND_REGIONS;
  }
  static set TUTORIAL_ISLAND_REGIONS(v) { ChatMessageManager.__f_TUTORIAL_ISLAND_REGIONS = v; ChatMessageManager.__f_TUTORIAL_ISLAND_REGIONS_done = true; }
  colorCache = HashMultimap.create();
  client;
  chatColorConfig;
  clientThread;
  queuedMessages = new ConcurrentLinkedQueue();

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "ChatColorConfig" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "EventBus", ctor: () => EventBus }],
  };

  constructor(client, chatColorConfig, clientThread, eventBus) {
    (this.client = client);
    (this.chatColorConfig = chatColorConfig);
    (this.clientThread = clientThread);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatMessageManager.__clinitDone) return;
    ChatMessageManager.__clinitDone = true;
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), "textrecolor"))
    {
      this.loadColors();
      this.clientThread.invokeLater(__mref(this.client, "refreshChat"));
    }
  }

  onProfileChanged(profileChanged) {
    this.loadColors();
    this.clientThread.invokeLater(__mref(this.client, "refreshChat"));
  }

  colorChatMessage() {
    let intStack = this.client.getIntStack();
    let objectStack = this.client.getObjectStack();
    let isize = this.client.getIntStackSize();
    let osize = this.client.getObjectStackSize();
    let uid = intStack[(isize - 1)];
    let splitpmbox = (intStack[(isize - 2)] == 1);
    let messageNode = this.client.getMessages().get_(uid);
    (messageNode != null);
    let message = objectStack[(osize - 2)];
    let username = objectStack[(osize - 3)];
    let channel = objectStack[(osize - 4)];
    let chatMessageType = messageNode.getType();
    switch (chatMessageType) {
      case (typeof CLAN_MESSAGE === 'undefined' ? null : CLAN_MESSAGE):
      case (typeof CLAN_GIM_MESSAGE === 'undefined' ? null : CLAN_GIM_MESSAGE):
      case (typeof CLAN_GUEST_MESSAGE === 'undefined' ? null : CLAN_GUEST_MESSAGE):
    }
    let isChatboxTransparent = (this.client.isResized() && (this.client.getVarbitValue(VarbitID.CHATBOX_TRANSPARENCY) == 1));
    let usernameColor = null;
    let channelColor = null;
    switch (chatMessageType) {
      case (typeof TRADEREQ === 'undefined' ? null : TRADEREQ):
      case (typeof AUTOTYPER === 'undefined' ? null : AUTOTYPER):
      case (typeof PUBLICCHAT === 'undefined' ? null : PUBLICCHAT):
      case (typeof MODCHAT === 'undefined' ? null : MODCHAT):
      case (typeof FRIENDSCHAT === 'undefined' ? null : FRIENDSCHAT):
      case (typeof FRIENDSCHATNOTIFICATION === 'undefined' ? null : FRIENDSCHATNOTIFICATION):
      case (typeof CLAN_CHAT === 'undefined' ? null : CLAN_CHAT):
      case (typeof CLAN_MESSAGE === 'undefined' ? null : CLAN_MESSAGE):
      case (typeof CLAN_GIM_CHAT === 'undefined' ? null : CLAN_GIM_CHAT):
      case (typeof CLAN_GIM_MESSAGE === 'undefined' ? null : CLAN_GIM_MESSAGE):
      case (typeof CLAN_GUEST_CHAT === 'undefined' ? null : CLAN_GUEST_CHAT):
      case (typeof CLAN_GUEST_MESSAGE === 'undefined' ? null : CLAN_GUEST_MESSAGE):
    }
    if ((usernameColor != null))
    {
      (objectStack[(osize - 3)] = ColorUtil.wrapWithColorTag(username, usernameColor));
    }
    if (((channelColor != null) && (!Strings.isNullOrEmpty(channel))))
    {
      (channel = ColorUtil.wrapWithColorTag(channel, channelColor));
    }
    (objectStack[(osize - 4)] = channel);
    let prefix = "";
    if (((chatMessageType == ChatMessageType.CLAN_GIM_CHAT) || (chatMessageType == ChatMessageType.CLAN_GIM_MESSAGE)))
    {
      (message = message.substring(1));
      (prefix = "|");
    }
    if ((messageNode.getRuneLiteFormatMessage() != null))
    {
      (message = this.formatRuneLiteMessage(messageNode.getRuneLiteFormatMessage(), chatMessageType, splitpmbox));
    }
    let chatColors = this.colorCache.get_(chatMessageType);
    for (const chatColor of chatColors)
    {
      if ((((chatColor.isTransparent() != isChatboxTransparent) || (chatColor.getType() != ChatColorType.NORMAL)) || chatColor.isDefault()))
      {
        continue;
      }
      let color = chatColor.getColor();
      (message = ColorUtil.wrapWithColorTag(message.replace(ColorUtil.CLOSING_COLOR_TAG, ColorUtil.colorTag(color)).replaceAll("<br>", ("<br>" + ColorUtil.colorTag(color))), color));
      break;
    }
    (objectStack[(osize - 2)] = (prefix + message));
  }

  onScriptCallbackEvent(scriptCallbackEvent) {
    let eventName = scriptCallbackEvent.getEventName();
    let wrap;
    switch (eventName) {
      case "splitPrivChatUsernameColor":
      case "privChatUsername":
      case "chatMessageBuilding":
      default:
    }
    let isChatboxTransparent = (this.client.isResized() && (this.client.getVarbitValue(VarbitID.CHATBOX_TRANSPARENCY) == 1));
    let usernameColor = (isChatboxTransparent ? this.chatColorConfig.transparentPrivateUsernames() : this.chatColorConfig.opaquePrivateUsernames());
    if ((usernameColor == null))
    {
      return;
    }
    let objectStack = this.client.getObjectStack();
    let objectStackSize = this.client.getObjectStackSize();
    let fromToUsername = objectStack[(objectStackSize - 1)];
    if (wrap)
    {
      (fromToUsername = ColorUtil.wrapWithColorTag(fromToUsername, usernameColor));
    }
    else
    {
      (fromToUsername = ColorUtil.colorTag(usernameColor));
    }
    (objectStack[(objectStackSize - 1)] = fromToUsername);
  }

  static getDefaultColor(type, transparent) {
    ChatMessageManager.__clinit();
    if ((!transparent))
    {
      switch (type) {
        case (typeof PUBLICCHAT === 'undefined' ? null : PUBLICCHAT):
        case (typeof MODCHAT === 'undefined' ? null : MODCHAT):
        case (typeof PRIVATECHATOUT === 'undefined' ? null : PRIVATECHATOUT):
        case (typeof MODPRIVATECHAT === 'undefined' ? null : MODPRIVATECHAT):
        case (typeof PRIVATECHAT === 'undefined' ? null : PRIVATECHAT):
        case (typeof FRIENDSCHAT === 'undefined' ? null : FRIENDSCHAT):
        case (typeof CLAN_CHAT === 'undefined' ? null : CLAN_CHAT):
        case (typeof CLAN_GUEST_CHAT === 'undefined' ? null : CLAN_GUEST_CHAT):
        case (typeof CLAN_GIM_CHAT === 'undefined' ? null : CLAN_GIM_CHAT):
        case (typeof ITEM_EXAMINE === 'undefined' ? null : ITEM_EXAMINE):
        case (typeof OBJECT_EXAMINE === 'undefined' ? null : OBJECT_EXAMINE):
        case (typeof NPC_EXAMINE === 'undefined' ? null : NPC_EXAMINE):
        case (typeof CONSOLE === 'undefined' ? null : CONSOLE):
        case (typeof FRIENDSCHATNOTIFICATION === 'undefined' ? null : FRIENDSCHATNOTIFICATION):
        case (typeof CLAN_MESSAGE === 'undefined' ? null : CLAN_MESSAGE):
        case (typeof CLAN_GUEST_MESSAGE === 'undefined' ? null : CLAN_GUEST_MESSAGE):
        case (typeof CLAN_GIM_MESSAGE === 'undefined' ? null : CLAN_GIM_MESSAGE):
      }
    }
    else
    {
      switch (type) {
        case (typeof PUBLICCHAT === 'undefined' ? null : PUBLICCHAT):
        case (typeof MODCHAT === 'undefined' ? null : MODCHAT):
        case (typeof PRIVATECHATOUT === 'undefined' ? null : PRIVATECHATOUT):
        case (typeof MODPRIVATECHAT === 'undefined' ? null : MODPRIVATECHAT):
        case (typeof PRIVATECHAT === 'undefined' ? null : PRIVATECHAT):
        case (typeof FRIENDSCHAT === 'undefined' ? null : FRIENDSCHAT):
        case (typeof CLAN_CHAT === 'undefined' ? null : CLAN_CHAT):
        case (typeof CLAN_GUEST_CHAT === 'undefined' ? null : CLAN_GUEST_CHAT):
        case (typeof CLAN_GIM_CHAT === 'undefined' ? null : CLAN_GIM_CHAT):
        case (typeof ITEM_EXAMINE === 'undefined' ? null : ITEM_EXAMINE):
        case (typeof OBJECT_EXAMINE === 'undefined' ? null : OBJECT_EXAMINE):
        case (typeof NPC_EXAMINE === 'undefined' ? null : NPC_EXAMINE):
        case (typeof CONSOLE === 'undefined' ? null : CONSOLE):
        case (typeof FRIENDSCHATNOTIFICATION === 'undefined' ? null : FRIENDSCHATNOTIFICATION):
        case (typeof CLAN_MESSAGE === 'undefined' ? null : CLAN_MESSAGE):
        case (typeof CLAN_GUEST_MESSAGE === 'undefined' ? null : CLAN_GUEST_MESSAGE):
        case (typeof CLAN_GIM_MESSAGE === 'undefined' ? null : CLAN_GIM_MESSAGE):
      }
    }
    return null;
  }

  static getSettingsColor(type, transparent) {
    ChatMessageManager.__clinit();
    if (transparent)
    {
      switch (type) {
        case (typeof PUBLICCHAT === 'undefined' ? null : PUBLICCHAT):
        case (typeof MODCHAT === 'undefined' ? null : MODCHAT):
        case (typeof PRIVATECHATOUT === 'undefined' ? null : PRIVATECHATOUT):
        case (typeof MODPRIVATECHAT === 'undefined' ? null : MODPRIVATECHAT):
        case (typeof PRIVATECHAT === 'undefined' ? null : PRIVATECHAT):
        case (typeof LOGINLOGOUTNOTIFICATION === 'undefined' ? null : LOGINLOGOUTNOTIFICATION):
        case (typeof AUTOTYPER === 'undefined' ? null : AUTOTYPER):
        case (typeof MODAUTOTYPER === 'undefined' ? null : MODAUTOTYPER):
        case (typeof BROADCAST === 'undefined' ? null : BROADCAST):
        case (typeof FRIENDSCHAT === 'undefined' ? null : FRIENDSCHAT):
        case (typeof CLAN_CHAT === 'undefined' ? null : CLAN_CHAT):
        case (typeof TRADEREQ === 'undefined' ? null : TRADEREQ):
        case (typeof CHALREQ_TRADE === 'undefined' ? null : CHALREQ_TRADE):
        case (typeof CHALREQ_FRIENDSCHAT === 'undefined' ? null : CHALREQ_FRIENDSCHAT):
        case (typeof CHALREQ_CLANCHAT === 'undefined' ? null : CHALREQ_CLANCHAT):
        case (typeof CLAN_GUEST_CHAT === 'undefined' ? null : CLAN_GUEST_CHAT):
        case (typeof CLAN_GIM_CHAT === 'undefined' ? null : CLAN_GIM_CHAT):
        case (typeof CLAN_MESSAGE === 'undefined' ? null : CLAN_MESSAGE):
        case (typeof CLAN_GIM_MESSAGE === 'undefined' ? null : CLAN_GIM_MESSAGE):
      }
    }
    else
    {
      switch (type) {
        case (typeof PUBLICCHAT === 'undefined' ? null : PUBLICCHAT):
        case (typeof MODCHAT === 'undefined' ? null : MODCHAT):
        case (typeof PRIVATECHATOUT === 'undefined' ? null : PRIVATECHATOUT):
        case (typeof MODPRIVATECHAT === 'undefined' ? null : MODPRIVATECHAT):
        case (typeof PRIVATECHAT === 'undefined' ? null : PRIVATECHAT):
        case (typeof LOGINLOGOUTNOTIFICATION === 'undefined' ? null : LOGINLOGOUTNOTIFICATION):
        case (typeof AUTOTYPER === 'undefined' ? null : AUTOTYPER):
        case (typeof MODAUTOTYPER === 'undefined' ? null : MODAUTOTYPER):
        case (typeof BROADCAST === 'undefined' ? null : BROADCAST):
        case (typeof FRIENDSCHAT === 'undefined' ? null : FRIENDSCHAT):
        case (typeof CLAN_CHAT === 'undefined' ? null : CLAN_CHAT):
        case (typeof TRADEREQ === 'undefined' ? null : TRADEREQ):
        case (typeof CHALREQ_TRADE === 'undefined' ? null : CHALREQ_TRADE):
        case (typeof CHALREQ_FRIENDSCHAT === 'undefined' ? null : CHALREQ_FRIENDSCHAT):
        case (typeof CHALREQ_CLANCHAT === 'undefined' ? null : CHALREQ_CLANCHAT):
        case (typeof CLAN_GUEST_CHAT === 'undefined' ? null : CLAN_GUEST_CHAT):
        case (typeof CLAN_GIM_CHAT === 'undefined' ? null : CLAN_GIM_CHAT):
        case (typeof CLAN_MESSAGE === 'undefined' ? null : CLAN_MESSAGE):
        case (typeof CLAN_GIM_MESSAGE === 'undefined' ? null : CLAN_GIM_MESSAGE):
      }
    }
    return (-1);
  }

  loadColors() {
    this.colorCache.clear();
    for (const chatMessageType of ChatMessageType.values())
    {
      let defaultTransparent = ChatMessageManager.getDefaultColor(chatMessageType, true);
      if ((defaultTransparent != null))
      {
        this.cacheColor(new ChatColor(ChatColorType.NORMAL, defaultTransparent, true, true, ChatMessageManager.getSettingsColor(chatMessageType, true)), chatMessageType);
      }
      let defaultOpaque = ChatMessageManager.getDefaultColor(chatMessageType, false);
      if ((defaultOpaque != null))
      {
        this.cacheColor(new ChatColor(ChatColorType.NORMAL, defaultOpaque, false, true, ChatMessageManager.getSettingsColor(chatMessageType, false)), chatMessageType);
      }
    }
    if ((this.chatColorConfig.opaquePublicChat() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaquePublicChat(), false), ChatMessageType.PUBLICCHAT);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaquePublicChat(), false), ChatMessageType.MODCHAT);
    }
    if ((this.chatColorConfig.opaquePublicChatHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaquePublicChatHighlight(), false), ChatMessageType.PUBLICCHAT);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaquePublicChatHighlight(), false), ChatMessageType.MODCHAT);
    }
    if ((this.chatColorConfig.opaquePrivateMessageSent() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaquePrivateMessageSent(), false), ChatMessageType.PRIVATECHATOUT);
    }
    if ((this.chatColorConfig.opaquePrivateMessageSentHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaquePrivateMessageSentHighlight(), false), ChatMessageType.PRIVATECHATOUT);
    }
    if ((this.chatColorConfig.opaquePrivateMessageReceived() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaquePrivateMessageReceived(), false), ChatMessageType.PRIVATECHAT);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaquePrivateMessageReceived(), false), ChatMessageType.MODPRIVATECHAT);
    }
    if ((this.chatColorConfig.opaquePrivateMessageReceivedHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaquePrivateMessageReceivedHighlight(), false), ChatMessageType.PRIVATECHAT);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaquePrivateMessageReceivedHighlight(), false), ChatMessageType.MODPRIVATECHAT);
    }
    if ((this.chatColorConfig.opaqueFriendsChatInfo() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueFriendsChatInfo(), false), ChatMessageType.FRIENDSCHATNOTIFICATION);
    }
    if ((this.chatColorConfig.opaqueFriendsChatInfoHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueFriendsChatInfoHighlight(), false), ChatMessageType.FRIENDSCHATNOTIFICATION);
    }
    if ((this.chatColorConfig.opaqueFriendsChatMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueFriendsChatMessage(), false), ChatMessageType.FRIENDSCHAT);
    }
    if ((this.chatColorConfig.opaqueFriendsChatMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueFriendsChatMessageHighlight(), false), ChatMessageType.FRIENDSCHAT);
    }
    if ((this.chatColorConfig.opaqueClanChatInfo() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueClanChatInfo(), false), ChatMessageType.CLAN_MESSAGE);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueClanChatInfo(), false), ChatMessageType.CLAN_GIM_MESSAGE);
    }
    if ((this.chatColorConfig.opaqueClanChatInfoHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueClanChatInfoHighlight(), false), ChatMessageType.CLAN_MESSAGE);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueClanChatInfoHighlight(), false), ChatMessageType.CLAN_GIM_MESSAGE);
    }
    if ((this.chatColorConfig.opaqueClanChatMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueClanChatMessage(), false), ChatMessageType.CLAN_CHAT);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueClanChatMessage(), false), ChatMessageType.CLAN_GIM_CHAT);
    }
    if ((this.chatColorConfig.opaqueClanChatMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueClanChatMessageHighlight(), false), ChatMessageType.CLAN_CHAT);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueClanChatMessageHighlight(), false), ChatMessageType.CLAN_GIM_CHAT);
    }
    if ((this.chatColorConfig.opaqueClanChatGuestInfo() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueClanChatGuestInfo(), false), ChatMessageType.CLAN_GUEST_MESSAGE);
    }
    if ((this.chatColorConfig.opaqueClanChatGuestInfoHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueClanChatGuestInfoHighlight(), false), ChatMessageType.CLAN_GUEST_MESSAGE);
    }
    if ((this.chatColorConfig.opaqueClanChatGuestMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueClanChatGuestMessage(), false), ChatMessageType.CLAN_GUEST_CHAT);
    }
    if ((this.chatColorConfig.opaqueClanChatGuestMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueClanChatGuestMessageHighlight(), false), ChatMessageType.CLAN_GUEST_CHAT);
    }
    if ((this.chatColorConfig.opaqueAutochatMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueAutochatMessage(), false), ChatMessageType.AUTOTYPER);
    }
    if ((this.chatColorConfig.opaqueAutochatMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueAutochatMessageHighlight(), false), ChatMessageType.AUTOTYPER);
    }
    if ((this.chatColorConfig.opaqueTradeChatMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueTradeChatMessage(), false), ChatMessageType.TRADEREQ);
    }
    if ((this.chatColorConfig.opaqueTradeChatMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueTradeChatMessageHighlight(), false), ChatMessageType.TRADEREQ);
    }
    if ((this.chatColorConfig.opaqueServerMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueServerMessage(), false), ChatMessageType.GAMEMESSAGE);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueServerMessage(), false), ChatMessageType.ENGINE);
    }
    if ((this.chatColorConfig.opaqueServerMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueServerMessageHighlight(), false), ChatMessageType.GAMEMESSAGE);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueServerMessageHighlight(), false), ChatMessageType.ENGINE);
    }
    if ((this.chatColorConfig.opaqueGameMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueGameMessage(), false), ChatMessageType.CONSOLE);
    }
    if ((this.chatColorConfig.opaqueGameMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueGameMessageHighlight(), false), ChatMessageType.CONSOLE);
    }
    if ((this.chatColorConfig.opaqueExamine() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueExamine(), false), ChatMessageType.OBJECT_EXAMINE);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueExamine(), false), ChatMessageType.NPC_EXAMINE);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueExamine(), false), ChatMessageType.ITEM_EXAMINE);
    }
    if ((this.chatColorConfig.opaqueExamineHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueExamineHighlight(), false), ChatMessageType.OBJECT_EXAMINE);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueExamineHighlight(), false), ChatMessageType.NPC_EXAMINE);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueExamineHighlight(), false), ChatMessageType.ITEM_EXAMINE);
    }
    if ((this.chatColorConfig.opaqueFiltered() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaqueFiltered(), false), ChatMessageType.SPAM);
    }
    if ((this.chatColorConfig.opaqueFilteredHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.opaqueFilteredHighlight(), false), ChatMessageType.SPAM);
    }
    if ((this.chatColorConfig.opaquePrivateUsernames() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.opaquePrivateUsernames(), false), ChatMessageType.LOGINLOGOUTNOTIFICATION);
    }
    if ((this.chatColorConfig.transparentPublicChat() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentPublicChat(), true), ChatMessageType.PUBLICCHAT);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentPublicChat(), true), ChatMessageType.MODCHAT);
    }
    if ((this.chatColorConfig.transparentPublicChatHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentPublicChatHighlight(), true), ChatMessageType.PUBLICCHAT);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentPublicChatHighlight(), true), ChatMessageType.MODCHAT);
    }
    if ((this.chatColorConfig.transparentPrivateMessageSent() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentPrivateMessageSent(), true), ChatMessageType.PRIVATECHATOUT);
    }
    if ((this.chatColorConfig.transparentPrivateMessageSentHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentPrivateMessageSentHighlight(), true), ChatMessageType.PRIVATECHATOUT);
    }
    if ((this.chatColorConfig.transparentPrivateMessageReceived() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentPrivateMessageReceived(), true), ChatMessageType.PRIVATECHAT);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentPrivateMessageReceived(), true), ChatMessageType.MODPRIVATECHAT);
    }
    if ((this.chatColorConfig.transparentPrivateMessageReceivedHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentPrivateMessageReceivedHighlight(), true), ChatMessageType.PRIVATECHAT);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentPrivateMessageReceivedHighlight(), true), ChatMessageType.MODPRIVATECHAT);
    }
    if ((this.chatColorConfig.transparentFriendsChatInfo() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentFriendsChatInfo(), true), ChatMessageType.FRIENDSCHATNOTIFICATION);
    }
    if ((this.chatColorConfig.transparentFriendsChatInfoHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentFriendsChatInfoHighlight(), true), ChatMessageType.FRIENDSCHATNOTIFICATION);
    }
    if ((this.chatColorConfig.transparentFriendsChatMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentFriendsChatMessage(), true), ChatMessageType.FRIENDSCHAT);
    }
    if ((this.chatColorConfig.transparentFriendsChatMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentFriendsChatMessageHighlight(), true), ChatMessageType.FRIENDSCHAT);
    }
    if ((this.chatColorConfig.transparentClanChatInfo() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentClanChatInfo(), true), ChatMessageType.CLAN_MESSAGE);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentClanChatInfo(), true), ChatMessageType.CLAN_GIM_MESSAGE);
    }
    if ((this.chatColorConfig.transparentClanChatInfoHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentClanChatInfoHighlight(), true), ChatMessageType.CLAN_MESSAGE);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentClanChatInfoHighlight(), true), ChatMessageType.CLAN_GIM_MESSAGE);
    }
    if ((this.chatColorConfig.transparentClanChatMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentClanChatMessage(), true), ChatMessageType.CLAN_CHAT);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentClanChatMessage(), true), ChatMessageType.CLAN_GIM_CHAT);
    }
    if ((this.chatColorConfig.transparentClanChatMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentClanChatMessageHighlight(), true), ChatMessageType.CLAN_CHAT);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentClanChatMessageHighlight(), true), ChatMessageType.CLAN_GIM_CHAT);
    }
    if ((this.chatColorConfig.transparentClanChatGuestInfo() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentClanChatGuestInfo(), true), ChatMessageType.CLAN_GUEST_MESSAGE);
    }
    if ((this.chatColorConfig.transparentClanChatGuestInfoHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentClanChatGuestInfoHighlight(), true), ChatMessageType.CLAN_GUEST_MESSAGE);
    }
    if ((this.chatColorConfig.transparentClanChatGuestMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentClanChatGuestMessage(), true), ChatMessageType.CLAN_GUEST_CHAT);
    }
    if ((this.chatColorConfig.transparentClanChatGuestMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentClanChatGuestMessageHighlight(), true), ChatMessageType.CLAN_GUEST_CHAT);
    }
    if ((this.chatColorConfig.transparentAutochatMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentAutochatMessage(), true), ChatMessageType.AUTOTYPER);
    }
    if ((this.chatColorConfig.transparentAutochatMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentAutochatMessageHighlight(), true), ChatMessageType.AUTOTYPER);
    }
    if ((this.chatColorConfig.transparentTradeChatMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentTradeChatMessage(), true), ChatMessageType.TRADEREQ);
    }
    if ((this.chatColorConfig.transparentTradeChatMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentTradeChatMessageHighlight(), true), ChatMessageType.TRADEREQ);
    }
    if ((this.chatColorConfig.transparentServerMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentServerMessage(), true), ChatMessageType.GAMEMESSAGE);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentServerMessage(), true), ChatMessageType.ENGINE);
    }
    if ((this.chatColorConfig.transparentServerMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentServerMessageHighlight(), true), ChatMessageType.GAMEMESSAGE);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentServerMessageHighlight(), true), ChatMessageType.ENGINE);
    }
    if ((this.chatColorConfig.transparentGameMessage() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentGameMessage(), true), ChatMessageType.CONSOLE);
    }
    if ((this.chatColorConfig.transparentGameMessageHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentGameMessageHighlight(), true), ChatMessageType.CONSOLE);
    }
    if ((this.chatColorConfig.transparentExamine() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentExamine(), true), ChatMessageType.OBJECT_EXAMINE);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentExamine(), true), ChatMessageType.NPC_EXAMINE);
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentExamine(), true), ChatMessageType.ITEM_EXAMINE);
    }
    if ((this.chatColorConfig.transparentExamineHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentExamineHighlight(), true), ChatMessageType.OBJECT_EXAMINE);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentExamineHighlight(), true), ChatMessageType.NPC_EXAMINE);
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentExamineHighlight(), true), ChatMessageType.ITEM_EXAMINE);
    }
    if ((this.chatColorConfig.transparentFiltered() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentFiltered(), true), ChatMessageType.SPAM);
    }
    if ((this.chatColorConfig.transparentFilteredHighlight() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.HIGHLIGHT, this.chatColorConfig.transparentFilteredHighlight(), true), ChatMessageType.SPAM);
    }
    if ((this.chatColorConfig.transparentPrivateUsernames() != null))
    {
      this.cacheColor(new ChatColor(ChatColorType.NORMAL, this.chatColorConfig.transparentPrivateUsernames(), true), ChatMessageType.LOGINLOGOUTNOTIFICATION);
    }
  }

  cacheColor(chatColor, types) {
    for (const chatMessageType of types)
    {
      this.colorCache.remove(chatMessageType, chatColor);
      this.colorCache.put(chatMessageType, chatColor);
    }
  }

  queue(message) {
    this.queuedMessages.add(message);
  }

  process() {
    for (let msg = undefined; ((msg = this.queuedMessages.poll()) != null); )
    {
      this.add(msg);
    }
  }

  add(message) {
    let player = this.client.getLocalPlayer();
    if (((player != null) && ChatMessageManager.TUTORIAL_ISLAND_REGIONS.contains(player.getWorldLocation().getRegionID())))
    {
      return;
    }
    let line = this.client.addChatMessage(message.getType(), MoreObjects.firstNonNull(message.getName(), ""), MoreObjects.firstNonNull(message.getRuneLiteFormattedMessage(), message.getValue()), message.getSender());
    line.setRuneLiteFormatMessage(message.getRuneLiteFormattedMessage());
    if ((message.getTimestamp() != 0))
    {
      line.setTimestamp(message.getTimestamp());
    }
  }

  update(messageNode) {
  }

  formatRuneLiteMessage(runeLiteFormatMessage, type, pmbox) {
    let transparentChatbox = (this.client.getVarbitValue(VarbitID.CHATBOX_TRANSPARENCY) != 0);
    let transparent = (this.client.isResized() && transparentChatbox);
    let chatColors = this.colorCache.get_(type);
    for (const chatColor of chatColors)
    {
      if ((chatColor.isTransparent() == transparent))
      {
        let colstr;
        if ((pmbox && (chatColor.getType() == ChatColorType.NORMAL)))
        {
          (colstr = ColorUtil.CLOSING_COLOR_TAG);
        }
        else
        {
          let color = chatColor.getColor();
          let varp = chatColor.getSetting();
          if ((varp != (-1)))
          {
            chatColor.isDefault();
            let v = this.client.getVarpValue(varp);
            if ((v != 0))
            {
              (color = new Color((v - 1)));
            }
          }
          (colstr = ColorUtil.colorTag(color));
        }
        (runeLiteFormatMessage = runeLiteFormatMessage.replace((("<col" + chatColor.getType().name()) + ">"), colstr));
      }
    }
    return runeLiteFormatMessage;
  }

}

