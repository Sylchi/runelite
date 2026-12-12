import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ActivityType } from './ActivityType.js';
import { ChatChannelConfig } from './ChatChannelConfig.js';
import { MemberActivity } from './MemberActivity.js';
import { MemberJoinMessage } from './MemberJoinMessage.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { LinkedList } from '../../../../../../tools/runtime/java/util/LinkedList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ChatLineBuffer } from '../../../api/ChatLineBuffer.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { ChatPlayer } from '../../../api/ChatPlayer.js';
import { Client } from '../../../api/Client.js';
import { FriendsChatManager } from '../../../api/FriendsChatManager.js';
import { FriendsChatMember } from '../../../api/FriendsChatMember.js';
import { FriendsChatRank } from '../../../api/FriendsChatRank.js';
import { GameState } from '../../../api/GameState.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { NameableContainer } from '../../../api/NameableContainer.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { ClanChannel } from '../../../api/clan/ClanChannel.js';
import { ClanChannelMember } from '../../../api/clan/ClanChannelMember.js';
import { ClanRank } from '../../../api/clan/ClanRank.js';
import { ClanSettings } from '../../../api/clan/ClanSettings.js';
import { ClanTitle } from '../../../api/clan/ClanTitle.js';
import { ClanMemberJoined } from '../../../api/events/ClanMemberJoined.js';
import { ClanMemberLeft } from '../../../api/events/ClanMemberLeft.js';
import { FriendsChatSync } from '../../../api/events/FriendsChatSync.js';
import { FriendsChatMemberJoined } from '../../../api/events/FriendsChatMemberJoined.js';
import { FriendsChatMemberLeft } from '../../../api/events/FriendsChatMemberLeft.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { VarClientStrChanged } from '../../../api/events/VarClientStrChanged.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetType } from '../../../api/widgets/WidgetType.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatColorConfig } from '../../config/ChatColorConfig.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ChatIconManager } from '../../game/ChatIconManager.js';
import { ChatboxPanelManager } from '../../game/chatbox/ChatboxPanelManager.js';
import { Plugin } from '../Plugin.js';
import { CHAT_FC_NAME_OPAQUE_BACKGROUND } from '../../ui/JagexColors.js';
import { CHAT_FC_NAME_TRANSPARENT_BACKGROUND } from '../../ui/JagexColors.js';
import { CHAT_FC_TEXT_OPAQUE_BACKGROUND } from '../../ui/JagexColors.js';
import { CHAT_FC_TEXT_TRANSPARENT_BACKGROUND } from '../../ui/JagexColors.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ChatChannelPlugin extends Plugin {
  static __f_MAX_CHATS_done = false;
  static get MAX_CHATS() {
    if (!ChatChannelPlugin.__f_MAX_CHATS_done) { ChatChannelPlugin.__f_MAX_CHATS_done = true; ChatChannelPlugin.__f_MAX_CHATS = 10; }
    return ChatChannelPlugin.__f_MAX_CHATS;
  }
  static set MAX_CHATS(v) { ChatChannelPlugin.__f_MAX_CHATS = v; ChatChannelPlugin.__f_MAX_CHATS_done = true; }
  static __f_RECENT_TITLE_done = false;
  static get RECENT_TITLE() {
    if (!ChatChannelPlugin.__f_RECENT_TITLE_done) { ChatChannelPlugin.__f_RECENT_TITLE_done = true; ChatChannelPlugin.__f_RECENT_TITLE = "Recent FCs"; }
    return ChatChannelPlugin.__f_RECENT_TITLE;
  }
  static set RECENT_TITLE(v) { ChatChannelPlugin.__f_RECENT_TITLE = v; ChatChannelPlugin.__f_RECENT_TITLE_done = true; }
  static __f_MESSAGE_DELAY_done = false;
  static get MESSAGE_DELAY() {
    if (!ChatChannelPlugin.__f_MESSAGE_DELAY_done) { ChatChannelPlugin.__f_MESSAGE_DELAY_done = true; ChatChannelPlugin.__f_MESSAGE_DELAY = 10; }
    return ChatChannelPlugin.__f_MESSAGE_DELAY;
  }
  static set MESSAGE_DELAY(v) { ChatChannelPlugin.__f_MESSAGE_DELAY = v; ChatChannelPlugin.__f_MESSAGE_DELAY_done = true; }
  client;
  chatIconManager;
  config;
  clientThread;
  chatboxPanelManager;
  chatColorConfig;
  chats;
  joinMessages = new ArrayDeque();
  activityBuffer = new LinkedList();
  syncTick = 0;
  kickConfirmed = false;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    chatIconManager: { type: "ChatIconManager", anns: ["Inject"], ctor: () => ChatIconManager },
    config: { type: "ChatChannelConfig", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    chatboxPanelManager: { type: "ChatboxPanelManager", anns: ["Inject"], ctor: () => ChatboxPanelManager },
    chatColorConfig: { type: "ChatColorConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatChannelPlugin.__clinitDone) return;
    ChatChannelPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((ChatChannelConfig).class);
  }

  startUp() {
    (this.chats = new ArrayList(Text.fromCSV(this.config.chatsData())));
    if (this.config.showIgnores())
    {
      this.clientThread.invoke(() => this.colorIgnoredPlayers(this.config.showIgnoresColor()));
    }
    this.rebuildClanTitle();
  }

  shutDown() {
    (this.chats = null);
    this.clientThread.invoke(() => this.colorIgnoredPlayers(Color.WHITE));
    this.rebuildFriendsChat();
    this.rebuildClanTitle();
  }

  onConfigChanged(configChanged) {
    if (__eq(configChanged.getGroup(), ChatChannelConfig.GROUP))
    {
      if ((!this.config.recentChats()))
      {
        this.rebuildFriendsChat();
      }
      let ignoreColor = (this.config.showIgnores() ? this.config.showIgnoresColor() : Color.WHITE);
      this.clientThread.invoke(() => this.colorIgnoredPlayers(ignoreColor));
      this.rebuildClanTitle();
    }
  }

  onFriendsChatMemberJoined(event) {
    let member = event.getMember();
    if ((this.syncTick == this.client.getTickCount()))
    {
      return;
    }
    if (((!this.config.showFriendsChatJoinLeave()) || (member.getRank().getValue() < this.config.joinLeaveRank().getValue())))
    {
      return;
    }
    this.queueJoin(member, MemberActivity.ChatType.FRIENDS_CHAT);
  }

  onFriendsChatMemberLeft(event) {
    let member = event.getMember();
    if (((!this.config.showFriendsChatJoinLeave()) || (member.getRank().getValue() < this.config.joinLeaveRank().getValue())))
    {
      return;
    }
    this.queueLeave(member, MemberActivity.ChatType.FRIENDS_CHAT);
  }

  onClanMemberJoined(clanMemberJoined) {
    let chatType = this.clanChannelToChatType(clanMemberJoined.getClanChannel());
    if (((chatType != null) && this.clanChannelJoinLeaveEnabled(chatType)))
    {
      this.queueJoin(clanMemberJoined.getClanMember(), chatType);
    }
  }

  onClanMemberLeft(clanMemberLeft) {
    let chatType = this.clanChannelToChatType(clanMemberLeft.getClanChannel());
    if (((chatType != null) && this.clanChannelJoinLeaveEnabled(chatType)))
    {
      this.queueLeave(clanMemberLeft.getClanMember(), chatType);
    }
  }

  clanChannelToChatType(clanChannel) {
    return ((clanChannel == this.client.getClanChannel()) ? MemberActivity.ChatType.CLAN_CHAT : ((clanChannel == this.client.getGuestClanChannel()) ? MemberActivity.ChatType.GUEST_CHAT : null));
  }

  clanChannelJoinLeaveEnabled(chatType) {
    switch (chatType) {
      case (typeof CLAN_CHAT === 'undefined' ? null : CLAN_CHAT):
      case (typeof GUEST_CHAT === 'undefined' ? null : GUEST_CHAT):
      default:
    }
  }

  queueJoin(member, chatType) {
    for (let iter = this.activityBuffer.listIterator(); iter.hasNext(); )
    {
      let activity = iter.next();
      if (((activity.getChatType() == chatType) && (__cmp(activity.getMember(), member) == 0)))
      {
        iter.remove();
        return;
      }
    }
    let activity = new MemberActivity(ActivityType.JOINED, chatType, member, this.client.getTickCount());
    this.activityBuffer.add(activity);
  }

  queueLeave(member, chatType) {
    for (let iter = this.activityBuffer.listIterator(); iter.hasNext(); )
    {
      let activity = iter.next();
      if (((activity.getChatType() == chatType) && (__cmp(activity.getMember(), member) == 0)))
      {
        iter.remove();
        return;
      }
    }
    let activity = new MemberActivity(ActivityType.LEFT, chatType, member, this.client.getTickCount());
    this.activityBuffer.add(activity);
  }

  onGameTick(gameTick) {
    if ((this.client.getGameState() != GameState.LOGGED_IN))
    {
      return;
    }
    let chatList = this.client.getWidget(InterfaceID.ChatchannelCurrent.LIST);
    if ((chatList != null))
    {
      let owner = this.client.getWidget(InterfaceID.ChatchannelCurrent.CHANNELOWNER);
      let friendsChatManager = this.client.getFriendsChatManager();
      if ((((((friendsChatManager == null) || (friendsChatManager.getCount() <= 0)) && (chatList.getChildren() == null)) && (!Strings.isNullOrEmpty(owner.getText()))) && this.config.recentChats()))
      {
        this.loadFriendsChats();
      }
    }
    this.timeoutMessages();
    this.addActivityMessages();
  }

  timeoutMessages() {
    if (__isEmpty(this.joinMessages))
    {
      return;
    }
    let joinLeaveTimeout = this.config.joinLeaveTimeout();
    if ((joinLeaveTimeout == 0))
    {
      return;
    }
    let removed = false;
    for (let it = this.joinMessages.iterator(); it.hasNext(); )
    {
      let joinMessage = it.next();
      let messageNode = joinMessage.getMessageNode();
      let createdTick = joinMessage.getTick();
      if ((this.client.getTickCount() > (createdTick + joinLeaveTimeout)))
      {
        it.remove();
        if ((joinMessage.getGetMessageId() == messageNode.getId()))
        {
          let ccInfoBuffer = this.client.getChatLineMap().get_(messageNode.getType().getType());
          if ((ccInfoBuffer != null))
          {
            ccInfoBuffer.removeMessageNode(messageNode);
            (removed = true);
          }
        }
      }
      else
      {
        break;
      }
    }
    if (removed)
    {
      this.clientThread.invoke(() => this.client.runScript(ScriptID.BUILD_CHATBOX));
    }
  }

  addActivityMessages() {
    if (__isEmpty(this.activityBuffer))
    {
      return;
    }
    for (let iter = this.activityBuffer.listIterator(); iter.hasNext(); )
    {
      let activity = iter.next();
      if ((activity.getTick() >= (this.client.getTickCount() - ChatChannelPlugin.MESSAGE_DELAY)))
      {
        return;
      }
      iter.remove();
      switch (activity.getChatType()) {
        case (typeof FRIENDS_CHAT === 'undefined' ? null : FRIENDS_CHAT):
        case (typeof CLAN_CHAT === 'undefined' ? null : CLAN_CHAT):
        case (typeof GUEST_CHAT === 'undefined' ? null : GUEST_CHAT):
      }
    }
  }

  addActivityMessage(member, activityType) {
    let friendsChatManager = this.client.getFriendsChatManager();
    if ((friendsChatManager == null))
    {
      return;
    }
    let activityMessage = ((activityType == ActivityType.JOINED) ? " has joined." : " has left.");
    let rank = member.getRank();
    let textColor;
    let channelColor;
    let rankIcon = (-1);
    if ((this.client.isResized() && (this.client.getVarbitValue(VarbitID.CHATBOX_TRANSPARENCY) == 1)))
    {
      (textColor = MoreObjects.firstNonNull(this.chatColorConfig.transparentFriendsChatInfo(), CHAT_FC_TEXT_TRANSPARENT_BACKGROUND));
      (channelColor = MoreObjects.firstNonNull(this.chatColorConfig.transparentFriendsChatChannelName(), CHAT_FC_NAME_TRANSPARENT_BACKGROUND));
    }
    else
    {
      (textColor = MoreObjects.firstNonNull(this.chatColorConfig.opaqueFriendsChatInfo(), CHAT_FC_TEXT_OPAQUE_BACKGROUND));
      (channelColor = MoreObjects.firstNonNull(this.chatColorConfig.opaqueFriendsChatChannelName(), CHAT_FC_NAME_OPAQUE_BACKGROUND));
    }
    if (((this.config.chatIcons() && (rank != null)) && (rank != FriendsChatRank.UNRANKED)))
    {
      (rankIcon = this.chatIconManager.getIconNumber(rank));
    }
    let message = new ChatMessageBuilder().append("[").append(channelColor, friendsChatManager.getName());
    if ((rankIcon > (-1)))
    {
      message.append(" ").img(rankIcon);
    }
    message.append("] ").append(textColor, (member.getName() + activityMessage));
    let messageString = message.build();
    let line = this.client.addChatMessage(ChatMessageType.FRIENDSCHATNOTIFICATION, "", messageString, "");
    let joinMessage = new MemberJoinMessage(line, line.getId(), this.client.getTickCount());
    this.joinMessages.addLast(joinMessage);
  }

  addClanActivityMessage(member, activityType, chatType) {
    let clanSettings = ((chatType == MemberActivity.ChatType.CLAN_CHAT) ? this.client.getClanSettings() : this.client.getGuestClanSettings());
    let rank = member.getRank();
    if (((rank == null) || (clanSettings == null)))
    {
      return;
    }
    let clanTitle = clanSettings.titleForRank(rank);
    let rankIcon = (-1);
    if ((clanTitle != null))
    {
      (rankIcon = this.chatIconManager.getIconNumber(clanTitle));
    }
    let textColor;
    if ((this.client.isResized() && (this.client.getVarbitValue(VarbitID.CHATBOX_TRANSPARENCY) == 1)))
    {
      (textColor = MoreObjects.firstNonNull(((chatType == MemberActivity.ChatType.CLAN_CHAT) ? this.chatColorConfig.transparentClanChatInfo() : this.chatColorConfig.transparentClanChatGuestInfo()), CHAT_FC_TEXT_TRANSPARENT_BACKGROUND));
    }
    else
    {
      (textColor = MoreObjects.firstNonNull(((chatType == MemberActivity.ChatType.CLAN_CHAT) ? this.chatColorConfig.opaqueClanChatInfo() : this.chatColorConfig.opaqueClanChatGuestInfo()), CHAT_FC_TEXT_OPAQUE_BACKGROUND));
    }
    let message = new ChatMessageBuilder();
    if ((rankIcon > (-1)))
    {
      message.img(rankIcon);
    }
    message.append(textColor, (member.getName() + ((activityType == ActivityType.JOINED) ? " has joined." : " has left.")));
    let messageString = message.build();
    let line = this.client.addChatMessage(((chatType == MemberActivity.ChatType.CLAN_CHAT) ? ChatMessageType.CLAN_MESSAGE : ChatMessageType.CLAN_GUEST_MESSAGE), "", messageString, "");
    let joinMessage = new MemberJoinMessage(line, line.getId(), this.client.getTickCount());
    this.joinMessages.addLast(joinMessage);
  }

  onVarClientStrChanged(strChanged) {
    if (((strChanged.getIndex() == VarClientID.LAST_FRIENDSCHATJOIN) && this.config.recentChats()))
    {
      this.updateRecentChat(this.client.getVarcStrValue(VarClientID.LAST_FRIENDSCHATJOIN));
    }
  }

  onGameStateChanged(state) {
    let gameState = state.getGameState();
    if ((((gameState == GameState.LOGIN_SCREEN) || (gameState == GameState.CONNECTION_LOST)) || (gameState == GameState.HOPPING)))
    {
      this.joinMessages.clear();
    }
  }

  onFriendsChatSync(event) {
    (this.syncTick = this.client.getTickCount());
    this.activityBuffer.clear();
  }

  onScriptCallbackEvent(scriptCallbackEvent) {
    switch (scriptCallbackEvent.getEventName()) {
      case "confirmFriendsChatKick":
      case "chatMessageBuilding":
    }
  }

  onScriptPostFired(event) {
    if ((event.getScriptId() == ScriptID.FRIENDS_CHAT_CHANNEL_REBUILD))
    {
      if (this.config.showIgnores())
      {
        this.colorIgnoredPlayers(this.config.showIgnoresColor());
      }
      let friendsChatManager = this.client.getFriendsChatManager();
      let chatTitle = this.client.getWidget(InterfaceID.ChatchannelCurrent.CHANNELNAME);
      if ((((friendsChatManager != null) && (friendsChatManager.getCount() > 0)) && (chatTitle != null)))
      {
        chatTitle.setText((((((chatTitle.getText() + " (") + friendsChatManager.getCount()) + "/") + friendsChatManager.getSize()) + ")"));
      }
    }
    else
    if ((event.getScriptId() == ScriptID.CLAN_SIDEPANEL_DRAW))
    {
      if (this.config.clanChatShowOnlineMemberCount())
      {
        this.updateClanTitle(InterfaceID.ClansSidepanel.HEADER, this.client.getClanChannel());
      }
      if (this.config.guestClanChatShowOnlineMemberCount())
      {
        this.updateClanTitle(InterfaceID.ClansGuestSidepanel.HEADER, this.client.getGuestClanChannel());
      }
    }
  }

  getRank(playerName) {
    let friendsChatManager = this.client.getFriendsChatManager();
    if ((friendsChatManager == null))
    {
      return FriendsChatRank.UNRANKED;
    }
    let friendsChatMember = friendsChatManager.findByName(playerName);
    return ((friendsChatMember != null) ? friendsChatMember.getRank() : FriendsChatRank.UNRANKED);
  }

  rebuildFriendsChat() {
    let chat = this.client.getWidget(InterfaceID.ChatchannelCurrent.UNIVERSE);
    if ((chat == null))
    {
      return;
    }
    let args = chat.getOnVarTransmitListener();
    this.clientThread.invokeLater(() => this.client.runScript(args));
  }

  loadFriendsChats() {
    let chatOwner = this.client.getWidget(InterfaceID.ChatchannelCurrent.CHANNELOWNER);
    let chatList = this.client.getWidget(InterfaceID.ChatchannelCurrent.LIST);
    if (((chatList == null) || (chatOwner == null)))
    {
      return;
    }
    chatOwner.setText(ChatChannelPlugin.RECENT_TITLE);
    let y = 2;
    chatList.setChildren(null);
    for (const chat of Lists.reverse(this.chats))
    {
      let widget = chatList.createChild((-1), WidgetType.TEXT);
      widget.setFontId(494);
      widget.setTextColor(16777215);
      widget.setText(chat);
      widget.setOriginalHeight(14);
      widget.setOriginalWidth(142);
      widget.setOriginalY(y);
      widget.setOriginalX(20);
      widget.revalidate();
      (y += 14);
    }
  }

  updateRecentChat(s) {
    if (Strings.isNullOrEmpty(s))
    {
      return;
    }
    (s = Text.toJagexName(s));
    this.chats.removeIf(__mref(s, "equalsIgnoreCase"));
    this.chats.add(s);
    while ((this.chats.size() > ChatChannelPlugin.MAX_CHATS))
    {
      this.chats.remove(0);
    }
    this.config.chatsData(Text.toCSV(this.chats));
  }

  confirmKickPlayer(kickPlayerName) {
    this.chatboxPanelManager.openTextMenuInput(("Attempting to kick: " + kickPlayerName)).option("1. Confirm kick", () => this.clientThread.invoke(() => {
      (this.kickConfirmed = true);
      this.client.createScriptEventBuilder(ScriptID.FRIENDS_CHAT_SEND_KICK, kickPlayerName).build().setCanSendPackets(true).run();
      (this.kickConfirmed = false);
})).option("2. Cancel", Runnables.doNothing()).build();
  }

  colorIgnoredPlayers(ignoreColor) {
    let chatList = this.client.getWidget(InterfaceID.ChatchannelCurrent.LIST);
    if (((chatList == null) || (chatList.getChildren() == null)))
    {
      return;
    }
    let ignoreContainer = this.client.getIgnoreContainer();
    for (let i = 0; (i < chatList.getChildren().length); (i += 3))
    {
      let listWidget = chatList.getChild(i);
      let memberName = listWidget.getText();
      if ((__isEmpty(memberName) || (ignoreContainer.findByName(memberName) == null)))
      {
        continue;
      }
      listWidget.setTextColor(ignoreColor.getRGB());
    }
  }

  rebuildClanTitle() {
    this.clientThread.invokeLater(() => {
      let w = this.client.getWidget(InterfaceID.ClansSidepanel.UNIVERSE);
      if ((w != null))
      {
        this.client.runScript(w.getOnVarTransmitListener());
      }
});
    this.clientThread.invokeLater(() => {
      let w = this.client.getWidget(InterfaceID.ClansGuestSidepanel.UNIVERSE);
      if ((w != null))
      {
        this.client.runScript(w.getOnVarTransmitListener());
      }
});
  }

  updateClanTitle(widget, channel) {
    let header = this.client.getWidget(widget);
    if (((header != null) && (channel != null)))
    {
      let title = header.getChild(0);
      title.setText((((title.getText() + " (") + channel.getMembers().size()) + ")"));
    }
  }

}

