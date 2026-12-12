import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatHistoryConfig } from './ChatHistoryConfig.js';
import { ChatboxTab } from './ChatboxTab.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { ChatLineBuffer } from '../../../api/ChatLineBuffer.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { InputType } from '../../../api/vars/InputType.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { KeyListener } from '../../input/KeyListener.js';
import { KeyManager } from '../../input/KeyManager.js';
import { Plugin } from '../Plugin.js';
import { Text } from '../../util/Text.js';
import { ArrayUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { StringUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/StringUtils.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';

export class ChatHistoryPlugin extends Plugin {
  static __f_WELCOME_MESSAGE_done = false;
  static get WELCOME_MESSAGE() {
    if (!ChatHistoryPlugin.__f_WELCOME_MESSAGE_done) { ChatHistoryPlugin.__f_WELCOME_MESSAGE_done = true; ChatHistoryPlugin.__f_WELCOME_MESSAGE = "Welcome to Old School RuneScape"; }
    return ChatHistoryPlugin.__f_WELCOME_MESSAGE;
  }
  static set WELCOME_MESSAGE(v) { ChatHistoryPlugin.__f_WELCOME_MESSAGE = v; ChatHistoryPlugin.__f_WELCOME_MESSAGE_done = true; }
  static __f_CLEAR_HISTORY_done = false;
  static get CLEAR_HISTORY() {
    if (!ChatHistoryPlugin.__f_CLEAR_HISTORY_done) { ChatHistoryPlugin.__f_CLEAR_HISTORY_done = true; ChatHistoryPlugin.__f_CLEAR_HISTORY = "Clear history"; }
    return ChatHistoryPlugin.__f_CLEAR_HISTORY;
  }
  static set CLEAR_HISTORY(v) { ChatHistoryPlugin.__f_CLEAR_HISTORY = v; ChatHistoryPlugin.__f_CLEAR_HISTORY_done = true; }
  static __f_COPY_TO_CLIPBOARD_done = false;
  static get COPY_TO_CLIPBOARD() {
    if (!ChatHistoryPlugin.__f_COPY_TO_CLIPBOARD_done) { ChatHistoryPlugin.__f_COPY_TO_CLIPBOARD_done = true; ChatHistoryPlugin.__f_COPY_TO_CLIPBOARD = "Copy to clipboard"; }
    return ChatHistoryPlugin.__f_COPY_TO_CLIPBOARD;
  }
  static set COPY_TO_CLIPBOARD(v) { ChatHistoryPlugin.__f_COPY_TO_CLIPBOARD = v; ChatHistoryPlugin.__f_COPY_TO_CLIPBOARD_done = true; }
  static __f_REPORT_done = false;
  static get REPORT() {
    if (!ChatHistoryPlugin.__f_REPORT_done) { ChatHistoryPlugin.__f_REPORT_done = true; ChatHistoryPlugin.__f_REPORT = "Report"; }
    return ChatHistoryPlugin.__f_REPORT;
  }
  static set REPORT(v) { ChatHistoryPlugin.__f_REPORT = v; ChatHistoryPlugin.__f_REPORT_done = true; }
  static __f_CYCLE_HOTKEY_done = false;
  static get CYCLE_HOTKEY() {
    if (!ChatHistoryPlugin.__f_CYCLE_HOTKEY_done) { ChatHistoryPlugin.__f_CYCLE_HOTKEY_done = true; ChatHistoryPlugin.__f_CYCLE_HOTKEY = KeyEvent.VK_TAB; }
    return ChatHistoryPlugin.__f_CYCLE_HOTKEY;
  }
  static set CYCLE_HOTKEY(v) { ChatHistoryPlugin.__f_CYCLE_HOTKEY = v; ChatHistoryPlugin.__f_CYCLE_HOTKEY_done = true; }
  static __f_FRIENDS_MAX_SIZE_done = false;
  static get FRIENDS_MAX_SIZE() {
    if (!ChatHistoryPlugin.__f_FRIENDS_MAX_SIZE_done) { ChatHistoryPlugin.__f_FRIENDS_MAX_SIZE_done = true; ChatHistoryPlugin.__f_FRIENDS_MAX_SIZE = 5; }
    return ChatHistoryPlugin.__f_FRIENDS_MAX_SIZE;
  }
  static set FRIENDS_MAX_SIZE(v) { ChatHistoryPlugin.__f_FRIENDS_MAX_SIZE = v; ChatHistoryPlugin.__f_FRIENDS_MAX_SIZE_done = true; }
  messageQueue;
  friends;
  client;
  clientThread;
  config;
  keyManager;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "ChatHistoryConfig", anns: ["Inject"] },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatHistoryPlugin.__clinitDone) return;
    ChatHistoryPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((ChatHistoryConfig).class);
  }

  startUp() {
    (this.messageQueue = EvictingQueue.create(100));
    (this.friends = new ArrayDeque((ChatHistoryPlugin.FRIENDS_MAX_SIZE + 1)));
    this.keyManager.registerKeyListener(this);
  }

  shutDown() {
    this.messageQueue.clear();
    (this.messageQueue = null);
    this.friends.clear();
    (this.friends = null);
    this.keyManager.unregisterKeyListener(this);
  }

  onChatMessage(chatMessage) {
    let chatMessageType = chatMessage.getType();
    if (((chatMessageType == ChatMessageType.WELCOME) && StringUtils.startsWithIgnoreCase(chatMessage.getMessage(), ChatHistoryPlugin.WELCOME_MESSAGE)))
    {
      if ((!this.config.retainChatHistory()))
      {
        return;
      }
      for (const queuedMessage of this.messageQueue)
      {
        let node = this.client.addChatMessage(queuedMessage.getType(), queuedMessage.getName(), queuedMessage.getValue(), queuedMessage.getSender(), false);
        node.setRuneLiteFormatMessage(queuedMessage.getRuneLiteFormatMessage());
        node.setTimestamp(queuedMessage.getTimestamp());
      }
      return;
    }
    switch (chatMessageType) {
      case (typeof PRIVATECHATOUT === 'undefined' ? null : PRIVATECHATOUT):
      case (typeof PRIVATECHAT === 'undefined' ? null : PRIVATECHAT):
      case (typeof MODPRIVATECHAT === 'undefined' ? null : MODPRIVATECHAT):
      case (typeof PUBLICCHAT === 'undefined' ? null : PUBLICCHAT):
      case (typeof MODCHAT === 'undefined' ? null : MODCHAT):
      case (typeof FRIENDSCHAT === 'undefined' ? null : FRIENDSCHAT):
      case (typeof CLAN_GUEST_CHAT === 'undefined' ? null : CLAN_GUEST_CHAT):
      case (typeof CLAN_GUEST_MESSAGE === 'undefined' ? null : CLAN_GUEST_MESSAGE):
      case (typeof CLAN_CHAT === 'undefined' ? null : CLAN_CHAT):
      case (typeof CLAN_MESSAGE === 'undefined' ? null : CLAN_MESSAGE):
      case (typeof CLAN_GIM_CHAT === 'undefined' ? null : CLAN_GIM_CHAT):
      case (typeof CLAN_GIM_MESSAGE === 'undefined' ? null : CLAN_GIM_MESSAGE):
      case (typeof CONSOLE === 'undefined' ? null : CONSOLE):
    }
  }

  onMenuOptionClicked(event) {
    let menuOption = event.getMenuOption();
    if (menuOption.endsWith(ChatHistoryPlugin.CLEAR_HISTORY))
    {
      this.clearChatboxHistory(ChatboxTab.of_(event.getParam1()));
    }
  }

  onMenuEntryAdded(entry) {
    if (((entry.getType() != MenuAction.CC_OP.getId()) && (entry.getType() != MenuAction.CC_OP_LOW_PRIORITY.getId())))
    {
      return;
    }
    let tab = ChatboxTab.of_(entry.getActionParam1());
    if (((((tab != null) && (tab.getAfter() != null)) && this.config.clearHistory()) && entry.getOption().endsWith(tab.getAfter())))
    {
      let clearEntry = this.client.createMenuEntry((-2)).setType(MenuAction.RUNELITE_HIGH_PRIORITY);
      clearEntry.setParam1(entry.getActionParam1());
      let optionBuilder = new StringBuilder();
      if ((tab != ChatboxTab.ALL))
      {
        let option = entry.getOption();
        let idx = option.indexOf(58);
        if ((idx != (-1)))
        {
          optionBuilder.append(option, 0, idx).append(":</col> ");
        }
      }
      optionBuilder.append(ChatHistoryPlugin.CLEAR_HISTORY);
      clearEntry.setOption(optionBuilder.toString());
      return;
    }
    if ((__eq(entry.getOption(), ChatHistoryPlugin.REPORT) && this.config.copyToClipboard()))
    {
      let groupId = WidgetUtil.componentToInterface(entry.getActionParam1());
      let childId = WidgetUtil.componentToId(entry.getActionParam1());
      if ((groupId != InterfaceID.CHATBOX))
      {
        return;
      }
      let widget = this.client.getWidget(groupId, childId);
      let parent = widget.getParent();
      if ((InterfaceID.Chatbox.SCROLLAREA != parent.getId()))
      {
        return;
      }
      let first = WidgetUtil.componentToId(InterfaceID.Chatbox.LINE0);
      let dynamicChildId = (((childId - first) * 4) + 1);
      let messageContents = parent.getChild(dynamicChildId);
      if ((messageContents == null))
      {
        return;
      }
      let currentMessage = messageContents.getText();
      this.client.createMenuEntry(1).setOption(ChatHistoryPlugin.COPY_TO_CLIPBOARD).setTarget(entry.getTarget()).setType(MenuAction.RUNELITE).onClick((e) => {
        let stringSelection = new StringSelection(Text.removeTags(currentMessage));
        Toolkit.getDefaultToolkit().getSystemClipboard().setContents(stringSelection, null);
});
    }
  }

  clearMessageQueue(tab) {
    if (((tab == ChatboxTab.ALL) || (tab == ChatboxTab.PRIVATE)))
    {
      this.friends.clear();
    }
    this.messageQueue.removeIf((e) => ArrayUtils.contains(tab.getMessageTypes(), e.getType()));
  }

  clearChatboxHistory(tab) {
    if ((tab == null))
    {
      return;
    }
    ChatHistoryPlugin.log.debug("Clearing chatbox history for tab {}", tab);
    this.clearMessageQueue(tab);
    if ((tab.getAfter() == null))
    {
      return;
    }
    let removed = false;
    for (const msgType of tab.getMessageTypes())
    {
      let lineBuffer = this.client.getChatLineMap().get_(msgType.getType());
      if ((lineBuffer == null))
      {
        continue;
      }
      let lines = lineBuffer.getLines().clone();
      for (const line of lines)
      {
        if ((line != null))
        {
          lineBuffer.removeMessageNode(line);
          (removed = true);
        }
      }
    }
    if (removed)
    {
      this.clientThread.invoke(() => this.client.runScript(ScriptID.SPLITPM_CHANGED));
    }
  }

  keyPressed(e) {
    if (((e.getKeyCode() != ChatHistoryPlugin.CYCLE_HOTKEY) || (!this.config.pmTargetCycling())))
    {
      return;
    }
    if ((this.client.getVarcIntValue(VarClientID.MESLAYERMODE) != InputType.PRIVATE_MESSAGE.getType()))
    {
      return;
    }
    this.clientThread.invoke(() => {
      let target = this.findPreviousFriend();
      if ((target == null))
      {
        return;
      }
      let currentMessage = this.client.getVarcStrValue(VarClientID.MESLAYERINPUT);
      this.client.runScript(ScriptID.OPEN_PRIVATE_MESSAGE_INTERFACE, target);
      this.client.setVarcStrValue(VarClientID.MESLAYERINPUT, currentMessage);
      this.client.runScript(ScriptID.CHAT_TEXT_INPUT_REBUILD, "");
});
  }

  keyTyped(e) {
  }

  keyReleased(e) {
  }

  findPreviousFriend() {
    let currentTarget = this.client.getVarcStrValue(VarClientID.FRIENDTOMESSAGE);
    if (((currentTarget == null) || __isEmpty(this.friends)))
    {
      return null;
    }
    for (let it = this.friends.descendingIterator(); it.hasNext(); )
    {
      let friend = it.next();
      if (__eq(friend, currentTarget))
      {
        return (it.hasNext() ? it.next() : this.friends.getLast());
      }
    }
    return this.friends.getLast();
  }

}

