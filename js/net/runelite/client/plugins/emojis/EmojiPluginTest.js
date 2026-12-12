import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { ChatIconManager } from '../../game/ChatIconManager.js';
import { HttpUrl } from '../../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { anyInt } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { EmojiPlugin } from './EmojiPlugin.js';

export class EmojiPluginTest {
  client;
  clientThread;
  chatMessageManager;
  chatIconManager;
  scheduledExecutorService;
  staticBase = HttpUrl.get_("http://localhost");
  emojiPlugin;
  iconId = 0;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    clientThread: { type: "ClientThread", anns: ["Mock","Bind"], ctor: () => ClientThread },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Mock","Bind"], ctor: () => ChatMessageManager },
    chatIconManager: { type: "ChatIconManager", anns: ["Mock","Bind"], ctor: () => ChatIconManager },
    scheduledExecutorService: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    staticBase: { type: "HttpUrl", anns: ["Bind","Named(runelite.static.base)"], ctor: () => HttpUrl },
    emojiPlugin: { type: "EmojiPlugin", anns: ["Inject"], ctor: () => EmojiPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (EmojiPluginTest.__clinitDone) return;
    EmojiPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.chatIconManager.reserveChatIcon()).thenAnswer((a) => (this.iconId++));
    when(this.chatIconManager.chatIconIndex(anyInt())).thenAnswer((a) => a.getArgument(0));
    let index = new EmojiPlugin.Index();
    (index.names = Map.of_("test", "1"));
    this.emojiPlugin.startUp();
    (this.emojiPlugin.index = index);
  }

  testOnChatMessage() {
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn("<col=ff0000>:) :) :)</col>");
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setMessageNode(messageNode);
    this.emojiPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("<col=ff0000><img=0> <img=0> <img=0></col>");
  }

  testGtLt() {
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn("<gt>:D<lt>");
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setMessageNode(messageNode);
    this.emojiPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("<img=0>");
  }

  testEmojiUpdateMessage() {
    let PARTY_POPPER = "<img=0>";
    let OPEN_MOUTH = "<img=1>";
    assertNull(this.emojiPlugin.updateMessage("<at><at><at><at><at>"));
    assertEquals(PARTY_POPPER, this.emojiPlugin.updateMessage("<at><at><at>"));
    assertEquals(((PARTY_POPPER + 32) + PARTY_POPPER), this.emojiPlugin.updateMessage("<at><at><at> <at><at><at>"));
    assertEquals(((PARTY_POPPER + 160) + OPEN_MOUTH), this.emojiPlugin.updateMessage("<at><at><at> :O"));
    assertEquals(((((PARTY_POPPER + 160) + OPEN_MOUTH) + 32) + PARTY_POPPER), this.emojiPlugin.updateMessage("<at><at><at> :O <at><at><at>"));
    assertEquals(((PARTY_POPPER + " Hello World ") + PARTY_POPPER), this.emojiPlugin.updateMessage("<at><at><at> Hello World <at><at><at>"));
  }

  testNamed() {
    assertEquals("test <img=0>", this.emojiPlugin.updateMessage("test :test:"));
  }

  testNamedAfterEmoji() {
    assertEquals("<img=0> <img=1>", this.emojiPlugin.updateMessage(":) :test:"));
  }

}

