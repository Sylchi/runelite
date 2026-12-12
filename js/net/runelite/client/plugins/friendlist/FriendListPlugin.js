import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FriendListConfig } from './FriendListConfig.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { ChatPlayer } from '../../../api/ChatPlayer.js';
import { Client } from '../../../api/Client.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { NameableContainer } from '../../../api/NameableContainer.js';
import { PendingLogin } from '../../../api/PendingLogin.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { Text } from '../../util/Text.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FriendListPlugin extends Plugin {
  static __f_MAX_FRIENDS_P2P_done = false;
  static get MAX_FRIENDS_P2P() {
    if (!FriendListPlugin.__f_MAX_FRIENDS_P2P_done) { FriendListPlugin.__f_MAX_FRIENDS_P2P_done = true; FriendListPlugin.__f_MAX_FRIENDS_P2P = 400; }
    return FriendListPlugin.__f_MAX_FRIENDS_P2P;
  }
  static set MAX_FRIENDS_P2P(v) { FriendListPlugin.__f_MAX_FRIENDS_P2P = v; FriendListPlugin.__f_MAX_FRIENDS_P2P_done = true; }
  static __f_MAX_FRIENDS_F2P_done = false;
  static get MAX_FRIENDS_F2P() {
    if (!FriendListPlugin.__f_MAX_FRIENDS_F2P_done) { FriendListPlugin.__f_MAX_FRIENDS_F2P_done = true; FriendListPlugin.__f_MAX_FRIENDS_F2P = 200; }
    return FriendListPlugin.__f_MAX_FRIENDS_F2P;
  }
  static set MAX_FRIENDS_F2P(v) { FriendListPlugin.__f_MAX_FRIENDS_F2P = v; FriendListPlugin.__f_MAX_FRIENDS_F2P_done = true; }
  static __f_MAX_IGNORES_P2P_done = false;
  static get MAX_IGNORES_P2P() {
    if (!FriendListPlugin.__f_MAX_IGNORES_P2P_done) { FriendListPlugin.__f_MAX_IGNORES_P2P_done = true; FriendListPlugin.__f_MAX_IGNORES_P2P = 400; }
    return FriendListPlugin.__f_MAX_IGNORES_P2P;
  }
  static set MAX_IGNORES_P2P(v) { FriendListPlugin.__f_MAX_IGNORES_P2P = v; FriendListPlugin.__f_MAX_IGNORES_P2P_done = true; }
  static __f_MAX_IGNORES_F2P_done = false;
  static get MAX_IGNORES_F2P() {
    if (!FriendListPlugin.__f_MAX_IGNORES_F2P_done) { FriendListPlugin.__f_MAX_IGNORES_F2P_done = true; FriendListPlugin.__f_MAX_IGNORES_F2P = 100; }
    return FriendListPlugin.__f_MAX_IGNORES_F2P;
  }
  static set MAX_IGNORES_F2P(v) { FriendListPlugin.__f_MAX_IGNORES_F2P = v; FriendListPlugin.__f_MAX_IGNORES_F2P_done = true; }
  static __f_HIDE_NOTIFICATIONS_done = false;
  static get HIDE_NOTIFICATIONS() {
    if (!FriendListPlugin.__f_HIDE_NOTIFICATIONS_done) { FriendListPlugin.__f_HIDE_NOTIFICATIONS_done = true; FriendListPlugin.__f_HIDE_NOTIFICATIONS = "Hide notifications"; }
    return FriendListPlugin.__f_HIDE_NOTIFICATIONS;
  }
  static set HIDE_NOTIFICATIONS(v) { FriendListPlugin.__f_HIDE_NOTIFICATIONS = v; FriendListPlugin.__f_HIDE_NOTIFICATIONS_done = true; }
  static __f_SHOW_NOTIFICATIONS_done = false;
  static get SHOW_NOTIFICATIONS() {
    if (!FriendListPlugin.__f_SHOW_NOTIFICATIONS_done) { FriendListPlugin.__f_SHOW_NOTIFICATIONS_done = true; FriendListPlugin.__f_SHOW_NOTIFICATIONS = "Show notifications"; }
    return FriendListPlugin.__f_SHOW_NOTIFICATIONS;
  }
  static set SHOW_NOTIFICATIONS(v) { FriendListPlugin.__f_SHOW_NOTIFICATIONS = v; FriendListPlugin.__f_SHOW_NOTIFICATIONS_done = true; }
  client;
  config;
  configManager;
  chatMessageManager;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "FriendListConfig", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FriendListPlugin.__clinitDone) return;
    FriendListPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((FriendListConfig).class);
  }

  shutDown() {
    let world = this.client.getWorld();
    this.setFriendsListTitle(("Friends List - World " + world));
    this.setIgnoreListTitle(("Ignore List - World " + world));
  }

  onScriptPostFired(event) {
    if ((event.getScriptId() == ScriptID.FRIENDS_UPDATE))
    {
      let world = this.client.getWorld();
      let isMember = (this.client.getVarpValue(VarPlayerID.ACCOUNT_CREDIT) > 0);
      let friendContainer = this.client.getFriendContainer();
      let friendCount = friendContainer.getCount();
      if ((friendCount >= 0))
      {
        let limit = (isMember ? FriendListPlugin.MAX_FRIENDS_P2P : FriendListPlugin.MAX_FRIENDS_F2P);
        let title = (((((("Friends - W" + world) + " (") + friendCount) + "/") + limit) + ")");
        this.setFriendsListTitle(title);
      }
    }
    else
    if ((event.getScriptId() == ScriptID.IGNORE_UPDATE))
    {
      let world = this.client.getWorld();
      let isMember = (this.client.getVarpValue(VarPlayerID.ACCOUNT_CREDIT) > 0);
      let ignoreContainer = this.client.getIgnoreContainer();
      let ignoreCount = ignoreContainer.getCount();
      if ((ignoreCount >= 0))
      {
        let limit = (isMember ? FriendListPlugin.MAX_IGNORES_P2P : FriendListPlugin.MAX_IGNORES_F2P);
        let title = (((((("Ignores - W" + world) + " (") + ignoreCount) + "/") + limit) + ")");
        this.setIgnoreListTitle(title);
      }
    }
  }

  onChatMessage(message) {
    if (((message.getType() == ChatMessageType.LOGINLOGOUTNOTIFICATION) && this.config.showWorldOnLogin()))
    {
      let messageNode = message.getMessageNode();
      let name = messageNode.getValue().substring(0, messageNode.getValue().indexOf(" "));
      let player = this.findFriend(name);
      if (((player != null) && (player.getWorld() > 0)))
      {
        messageNode.setValue((messageNode.getValue() + String.format(" (World %d)", player.getWorld())));
      }
    }
  }

  onMenuEntryAdded(event) {
    let groupId = WidgetUtil.componentToInterface(event.getActionParam1());
    if (((groupId == InterfaceID.FRIENDS) && __eq(event.getOption(), "Message")))
    {
      let friend = Text.toJagexName(Text.removeTags(event.getTarget()));
      this.client.createMenuEntry((-1)).setOption((this.isHideNotification(friend) ? FriendListPlugin.SHOW_NOTIFICATIONS : FriendListPlugin.HIDE_NOTIFICATIONS)).setType(MenuAction.RUNELITE).setTarget(event.getTarget()).onClick((e) => {
        let hidden = this.isHideNotification(friend);
        this.setHideNotifications(friend, (!hidden));
        this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).value_(((("Login notifications for " + friend) + " are now ") + (hidden ? "shown." : "hidden."))).build());
});
    }
  }

  setHideNotifications(...__args) {
    if (__args.length === 0) {
      return this.setHideNotifications$0(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'boolean') return this.setHideNotifications$2(...__args);
    }
  }

  setHideNotifications$0() {
    for (let it = this.client.getFriendContainer().getPendingLogins().iterator(); it.hasNext(); )
    {
      let pendingLogin = it.next();
      if (this.isHideNotification(Text.toJagexName(pendingLogin.getName())))
      {
        FriendListPlugin.log.debug("Removing login notification for {}", pendingLogin.getName());
        it.remove();
      }
    }
  }

  setHideNotifications$2(friend, hide) {
    if (hide)
    {
      this.configManager.setConfiguration(FriendListConfig.GROUP, ("hidenotification_" + friend), true);
    }
    else
    {
      this.configManager.unsetConfiguration(FriendListConfig.GROUP, ("hidenotification_" + friend));
    }
  }

  setFriendsListTitle(title) {
    let friendListTitleWidget = this.client.getWidget(InterfaceID.Friends.HEADER);
    if ((friendListTitleWidget != null))
    {
      friendListTitleWidget.setText(title);
    }
  }

  setIgnoreListTitle(title) {
    let ignoreTitleWidget = this.client.getWidget(InterfaceID.Ignore.HEADER);
    if ((ignoreTitleWidget != null))
    {
      ignoreTitleWidget.setText(title);
    }
  }

  findFriend(name) {
    let friendContainer = this.client.getFriendContainer();
    if ((friendContainer != null))
    {
      let cleanName = Text.removeTags(name);
      return friendContainer.findByName(cleanName);
    }
    return null;
  }

  isHideNotification(friend) {
    return (this.configManager.getConfiguration(FriendListConfig.GROUP, ("hidenotification_" + friend), (Boolean).class) == Boolean.TRUE);
  }

}

