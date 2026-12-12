import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ChatColorType } from './ChatColorType.js';
import { ChatMessageBuilder } from './ChatMessageBuilder.js';
import { Guice } from '../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { ChatMessageType } from '../../api/ChatMessageType.js';
import { Client } from '../../api/Client.js';
import { IterableHashTable } from '../../api/IterableHashTable.js';
import { MessageNode } from '../../api/MessageNode.js';
import { Player } from '../../api/Player.js';
import { ChatColorConfig } from '../config/ChatColorConfig.js';
import { ConfigChanged } from '../events/ConfigChanged.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { anyLong } from '../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { mock } from '../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { ChatMessageManager } from './ChatMessageManager.js';

export class ChatMessageManagerTest {
  client;
  chatColorConfig;
  chatMessageManager;
  sstack;
  istack = 0;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    chatColorConfig: { type: "ChatColorConfig", anns: ["Mock","Bind"] },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ChatMessageManagerTest.__clinitDone) return;
    ChatMessageManagerTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  setupVm(type, name, message) {
    let messageNode = mock((MessageNode).class);
    when(messageNode.getType()).thenReturn(type);
    let tbl = mock((IterableHashTable).class);
    when(tbl.get_(anyLong())).thenReturn(messageNode);
    when(this.client.getMessages()).thenReturn(tbl);
    (this.sstack = ["", name, message, ""]);
    (this.istack = [0, 1]);
    when(this.client.getObjectStack()).thenReturn(this.sstack);
    when(this.client.getObjectStackSize()).thenReturn(this.sstack.length);
    when(this.client.getIntStack()).thenReturn(this.istack);
    when(this.client.getIntStackSize()).thenReturn(this.istack.length);
    return messageNode;
  }

  testMessageRecoloring() {
    when(this.chatColorConfig.opaqueServerMessage()).thenReturn(Color.decode("#b20000"));
    let configChanged = new ConfigChanged();
    configChanged.setGroup("textrecolor");
    this.chatMessageManager.onConfigChanged(configChanged);
    this.setupVm(ChatMessageType.GAMEMESSAGE, "", "Your dodgy necklace protects you. It has <col=ff0000>1</col> charge left.");
    this.chatMessageManager.colorChatMessage();
    assertEquals("<col=b20000>Your dodgy necklace protects you. It has <col=ff0000>1<col=b20000> charge left.</col>", this.sstack[2]);
  }

  testPublicFriendUsernameRecolouring() {
    let localPlayerName = "RuneLite";
    let friendName = "Zezima";
    when(this.chatColorConfig.opaquePublicFriendUsernames()).thenReturn(Color.decode("#b20000"));
    this.setupVm(ChatMessageType.PUBLICCHAT, friendName, "");
    let localPlayer = mock((Player).class);
    when(this.client.isFriended(friendName, true)).thenReturn(true);
    when(this.client.getLocalPlayer()).thenReturn(localPlayer);
    when(localPlayer.getName()).thenReturn(localPlayerName);
    this.chatMessageManager.colorChatMessage();
    assertEquals((("<col=b20000>" + friendName) + "</col>"), this.sstack[1]);
  }

  testPublicIronmanFriendUsernameRecolouring() {
    let localPlayerName = "RuneLite";
    let friendName = "<img=3>BuddhaPuck";
    let sanitizedFriendName = "BuddhaPuck";
    when(this.chatColorConfig.opaquePublicFriendUsernames()).thenReturn(Color.decode("#b20000"));
    this.setupVm(ChatMessageType.PUBLICCHAT, friendName, "");
    let localPlayer = mock((Player).class);
    when(this.client.isFriended(sanitizedFriendName, true)).thenReturn(true);
    when(this.client.getLocalPlayer()).thenReturn(localPlayer);
    when(localPlayer.getName()).thenReturn(localPlayerName);
    this.chatMessageManager.colorChatMessage();
    assertEquals((("<col=b20000>" + friendName) + "</col>"), this.sstack[1]);
  }

  testDefaultFriendsChatInfoColors() {
    when(this.chatColorConfig.opaqueFriendsChatInfoHighlight()).thenReturn(Color.RED);
    let configChanged = new ConfigChanged();
    configChanged.setGroup("textrecolor");
    this.chatMessageManager.onConfigChanged(configChanged);
    let chatMessage = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Total points: ").append(ChatColorType.HIGHLIGHT).append("42").append(ChatColorType.NORMAL).append(", Personal points: ").append(ChatColorType.HIGHLIGHT).append("43").append(ChatColorType.NORMAL).append(" (").append(ChatColorType.HIGHLIGHT).append("44").append(ChatColorType.NORMAL).append("%)").build();
    let formattedMessage = this.chatMessageManager.formatRuneLiteMessage(chatMessage, ChatMessageType.FRIENDSCHATNOTIFICATION, false);
    assertEquals("<col=000000>Total points: <col=ff0000>42<col=000000>, Personal points: <col=ff0000>43<col=000000> (<col=ff0000>44<col=000000>%)", formattedMessage);
  }

  testGim() {
    when(this.chatColorConfig.opaqueClanChatInfo()).thenReturn(Color.RED);
    when(this.chatColorConfig.opaqueClanChatInfoHighlight()).thenReturn(Color.BLUE);
    let configChanged = new ConfigChanged();
    configChanged.setGroup("textrecolor");
    this.chatMessageManager.onConfigChanged(configChanged);
    let messageNode = this.setupVm(ChatMessageType.CLAN_GIM_MESSAGE, "", "rsn received a drop: 8 x Bronze bolts (16 coins).");
    when(messageNode.getRuneLiteFormatMessage()).thenReturn("<colHIGHLIGHT><u>rsn</u><colNORMAL> received a drop: 8 x Bronze bolts (16 coins).");
    this.chatMessageManager.colorChatMessage();
    assertEquals("|<col=ff0000><col=0000ff><u>rsn</u><col=ff0000> received a drop: 8 x Bronze bolts (16 coins).</col>", this.sstack[2]);
  }

}

