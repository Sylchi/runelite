import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatNotificationsPlugin } from './ChatNotificationsPlugin.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { Player } from '../../../api/Player.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { Notifier } from '../../Notifier.js';
import { Text } from '../../util/Text.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { lenient } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { times } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ChatNotificationsConfig } from './ChatNotificationsConfig.js';

export class ChatNotificationsPluginTest {
  client;
  config;
  notifier;
  runeliteTitle = "RuneLite";
  chatNotificationsPlugin;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    config: { type: "ChatNotificationsConfig", anns: ["Mock","Bind"], ctor: () => ChatNotificationsConfig },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    runeliteTitle: { type: "String", anns: ["Bind","Named(runelite.title)"], ctor: () => String },
    chatNotificationsPlugin: { type: "ChatNotificationsPlugin", anns: ["Inject"], ctor: () => ChatNotificationsPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ChatNotificationsPluginTest.__clinitDone) return;
    ChatNotificationsPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.config.highlightRegexString()).thenReturn("");
    when(this.config.highlightWordsString()).thenReturn("");
  }

  onChatMessage() {
    when(this.config.highlightWordsString()).thenReturn("Deathbeam, Deathbeam OSRS , test");
    let message = "Deathbeam, Deathbeam OSRS";
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn(message);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setMessageNode(messageNode);
    chatMessage.setMessage(message);
    chatMessage.setName("");
    this.chatNotificationsPlugin.startUp();
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("<colHIGHLIGHT>Deathbeam<colNORMAL>, <colHIGHLIGHT>Deathbeam<colNORMAL> OSRS");
  }

  testRegexMultiplePatternsMessage() {
    when(this.config.highlightRegexString()).thenReturn("brandie+\ntest");
    let message = "brandieeee testing";
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn(message);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setMessageNode(messageNode);
    chatMessage.setMessage(message);
    chatMessage.setName("");
    this.chatNotificationsPlugin.startUp();
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("<colHIGHLIGHT>brandieeee<colNORMAL> <colHIGHLIGHT>test<colNORMAL>ing");
  }

  testRegexMultiplePatternsWithOnlyOneMatch() {
    when(this.config.highlightRegexString()).thenReturn("brandie+\nwillNotMatch");
    let message = "brandieeee testing";
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn(message);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setMessageNode(messageNode);
    chatMessage.setMessage(message);
    chatMessage.setName("");
    this.chatNotificationsPlugin.startUp();
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("<colHIGHLIGHT>brandieeee<colNORMAL> testing");
  }

  testLtGt() {
    when(this.config.highlightWordsString()).thenReturn("<test>");
    let message = "test <lt>test<gt> test";
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn(message);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setMessageNode(messageNode);
    chatMessage.setMessage(message);
    chatMessage.setName("");
    this.chatNotificationsPlugin.startUp();
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("test <colHIGHLIGHT><lt>test<gt><colNORMAL> test");
  }

  testMatchEntireMessage() {
    when(this.config.highlightWordsString()).thenReturn(".Your divine potion effect is about to expire.");
    let message = ".Your divine potion effect is about to expire.";
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn(message);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setMessageNode(messageNode);
    chatMessage.setMessage(message);
    chatMessage.setName("");
    this.chatNotificationsPlugin.startUp();
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("<colHIGHLIGHT>.Your divine potion effect is about to expire.<colNORMAL>");
  }

  testFullStop() {
    when(this.config.highlightWordsString()).thenReturn("test");
    let message = "foo test. bar";
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn(message);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setMessageNode(messageNode);
    chatMessage.setMessage(message);
    chatMessage.setName("");
    this.chatNotificationsPlugin.startUp();
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("foo <colHIGHLIGHT>test<colNORMAL>. bar");
  }

  testColor() {
    when(this.config.highlightWordsString()).thenReturn("you. It");
    let message = "Your dodgy necklace protects you. <col=ff0000>It has 1 charge left.</col>";
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn(message);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setMessageNode(messageNode);
    chatMessage.setMessage(message);
    chatMessage.setName("");
    this.chatNotificationsPlugin.startUp();
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("Your dodgy necklace protects <colHIGHLIGHT>you. It<col=ff0000> has 1 charge left.</col>");
  }

  testPrecedingColor() {
    when(this.config.highlightWordsString()).thenReturn("you. It");
    let message = "Your dodgy <col=00ff00>necklace protects you. It has 1 charge left.</col>";
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn(message);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setMessageNode(messageNode);
    chatMessage.setMessage(message);
    chatMessage.setName("");
    this.chatNotificationsPlugin.startUp();
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("Your dodgy <col=00ff00>necklace protects <colHIGHLIGHT>you. It<col=00ff00> has 1 charge left.</col>");
  }

  testEmoji() {
    when(this.config.highlightWordsString()).thenReturn("test");
    let message = "emoji test <img=29>";
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn(message);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setMessageNode(messageNode);
    chatMessage.setMessage(message);
    chatMessage.setName("");
    this.chatNotificationsPlugin.startUp();
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("emoji <colHIGHLIGHT>test<colNORMAL> <img=29>");
  }

  testNonMatchedColors() {
    when(this.config.highlightWordsString()).thenReturn("test");
    let message = "<col=ff0000>color</col> test <img=29>";
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn(message);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setMessageNode(messageNode);
    chatMessage.setName("");
    chatMessage.setMessage(message);
    this.chatNotificationsPlugin.startUp();
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("<col=ff0000>color</col> <colHIGHLIGHT>test<colNORMAL> <img=29>");
  }

  highlightListTest() {
    when(this.config.highlightWordsString()).thenReturn("this,is, a                   , test, ");
    let highlights = Text.fromCSV(this.config.highlightWordsString());
    assertEquals(4, highlights.size());
    let iterator = highlights.iterator();
    assertEquals("this", iterator.next());
    assertEquals("is", iterator.next());
    assertEquals("a", iterator.next());
    assertEquals("test", iterator.next());
  }

  testStripColor() {
    assertEquals("you. It", ChatNotificationsPlugin.stripColor("you. <col=ff0000>It"));
  }

  testHighlightOwnName() {
    let player = mock((Player).class);
    when(player.getName()).thenReturn("Logic Knot");
    when(this.client.getLocalPlayer()).thenReturn(player);
    when(this.config.highlightOwnName()).thenReturn(true);
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn("Logic Knot received a drop: Adamant longsword");
    let chatMessage = new ChatMessage(messageNode, ChatMessageType.GAMEMESSAGE, "", "", "", 0);
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("<colHIGHLIGHT><u>Logic Knot</u><colNORMAL> received a drop: Adamant longsword");
  }

  testHighlightOwnNameNbsp() {
    let player = mock((Player).class);
    when(player.getName()).thenReturn("Logic Knot");
    when(this.client.getLocalPlayer()).thenReturn(player);
    when(this.config.highlightOwnName()).thenReturn(true);
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn("<col=005f00>Logic Knot received a drop: Adamant longsword</col>");
    let chatMessage = new ChatMessage(messageNode, ChatMessageType.GAMEMESSAGE, "", "", "", 0);
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("<col=005f00><colHIGHLIGHT><u>Logic Knot</u><col=005f00> received a drop: Adamant longsword</col>");
  }

  testLocalPlayerSelfMention() {
    let localPlayerName = "Broo klyn";
    let messageNode = mock((MessageNode).class);
    let localPlayer = mock((Player).class);
    when(this.client.getLocalPlayer()).thenReturn(localPlayer);
    when(localPlayer.getName()).thenReturn(localPlayerName);
    lenient().when(this.config.highlightOwnName()).thenReturn(true);
    lenient().when(messageNode.getValue()).thenReturn("Spread love it's the Broo klyn way");
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setName("Broo klyn");
    chatMessage.setMessageNode(messageNode);
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode, times(0)).setValue(any());
  }

  testPrivateChatOutReturn() {
    let messageNode = mock((MessageNode).class);
    lenient().when(this.config.highlightWordsString()).thenReturn("Brooklyn");
    lenient().when(messageNode.getValue()).thenReturn("Spread love it's the Brooklyn way");
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PRIVATECHATOUT);
    chatMessage.setMessageNode(messageNode);
    this.chatNotificationsPlugin.startUp();
    this.chatNotificationsPlugin.onChatMessage(chatMessage);
    verify(messageNode, times(0)).setValue(any());
  }

}

