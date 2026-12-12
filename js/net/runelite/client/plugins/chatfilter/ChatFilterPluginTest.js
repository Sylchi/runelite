import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatFilterType } from './ChatFilterType.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { FriendsChatManager } from '../../../api/FriendsChatManager.js';
import { FriendsChatMember } from '../../../api/FriendsChatMember.js';
import { IterableHashTable } from '../../../api/IterableHashTable.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { Player } from '../../../api/Player.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { CENSOR_MESSAGE } from './ChatFilterPlugin.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertFalse } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { lenient } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ChatFilterConfig } from './ChatFilterConfig.js';
import { ChatFilterPlugin } from './ChatFilterPlugin.js';

export class ChatFilterPluginTest {
  client;
  friendsChatManager;
  chatFilterConfig;
  localPlayer;
  chatFilterPlugin;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    friendsChatManager: { type: "FriendsChatManager", anns: ["Mock"] },
    chatFilterConfig: { type: "ChatFilterConfig", anns: ["Mock","Bind"], ctor: () => ChatFilterConfig },
    localPlayer: { type: "Player", anns: ["Mock"] },
    chatFilterPlugin: { type: "ChatFilterPlugin", anns: ["Inject"], ctor: () => ChatFilterPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ChatFilterPluginTest.__clinitDone) return;
    ChatFilterPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.CENSOR_WORDS);
    when(this.chatFilterConfig.filteredWords()).thenReturn("");
    when(this.chatFilterConfig.filteredRegex()).thenReturn("");
    when(this.chatFilterConfig.filteredNames()).thenReturn("");
    when(this.client.getLocalPlayer()).thenReturn(this.localPlayer);
    when(this.client.getFriendsChatManager()).thenReturn(this.friendsChatManager);
  }

  createCallbackEvent(sender, chatMessage, messageType) {
    let event = new ScriptCallbackEvent();
    event.setScript(null);
    event.setEventName("chatFilterCheck");
    let simulatedIntStack = [1, messageType.getType(), 1];
    let simulatedStringStack = [chatMessage];
    let messageTable = mock((IterableHashTable).class);
    let mockedMsgNode = this.mockMessageNode(sender);
    when(this.client.getIntStack()).thenReturn(simulatedIntStack);
    when(this.client.getIntStackSize()).thenReturn(simulatedIntStack.length);
    when(this.client.getObjectStack()).thenReturn(simulatedStringStack);
    when(this.client.getObjectStackSize()).thenReturn(simulatedStringStack.length);
    when(this.client.getMessages()).thenReturn(messageTable);
    when(messageTable.get_(1)).thenReturn(mockedMsgNode);
    return event;
  }

  mockMessageNode(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.mockMessageNode$1(...__args);
      if (typeof __args[0] === 'number') return this.mockMessageNode$1(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'string' && typeof __args[2] === 'string') return this.mockMessageNode$3(...__args);
    }
  }

  mockMessageNode$1(sender) {
    let node = mock((MessageNode).class);
    when(node.getName()).thenReturn(sender);
    return node;
  }

  mockMessageNode$1(id) {
    let node = mock((MessageNode).class);
    when(node.getId()).thenReturn(id);
    return node;
  }

  mockMessageNode$3(id, sender, value_) {
    let node = mock((MessageNode).class);
    when(node.getId()).thenReturn(id);
    when(node.getName()).thenReturn(sender);
    when(node.getValue()).thenReturn(value_);
    return node;
  }

  testCensorWords() {
    when(this.chatFilterConfig.filteredWords()).thenReturn("hat");
    this.chatFilterPlugin.updateFilteredPatterns();
    assertEquals("w***s up", this.chatFilterPlugin.censorMessage("Blue", "whats up"));
  }

  testCensorRegex() {
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.REMOVE_MESSAGE);
    when(this.chatFilterConfig.filteredRegex()).thenReturn("5[0-9]x2\n(");
    this.chatFilterPlugin.updateFilteredPatterns();
    assertNull(this.chatFilterPlugin.censorMessage("Blue", "55X2 Dicing | Trusted Ranks | Huge Pay Outs!"));
  }

  testBrokenRegex() {
    when(this.chatFilterConfig.filteredRegex()).thenReturn("Test\n)\n73");
    this.chatFilterPlugin.updateFilteredPatterns();
    assertEquals("** isn't funny", this.chatFilterPlugin.censorMessage("Blue", "73 isn't funny"));
  }

  testCaseSensitivity() {
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.CENSOR_MESSAGE);
    when(this.chatFilterConfig.filteredWords()).thenReturn("ReGeX!!!");
    this.chatFilterPlugin.updateFilteredPatterns();
    assertEquals(CENSOR_MESSAGE, this.chatFilterPlugin.censorMessage("Blue", "I love regex!!!!!!!!"));
  }

  testNonPrintableCharacters() {
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.REMOVE_MESSAGE);
    when(this.chatFilterConfig.filteredWords()).thenReturn("test");
    this.chatFilterPlugin.updateFilteredPatterns();
    assertNull(this.chatFilterPlugin.censorMessage("Blue", "test"));
  }

  testReplayedMessage() {
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.REMOVE_MESSAGE);
    when(this.chatFilterConfig.filteredWords()).thenReturn("hello osrs");
    this.chatFilterPlugin.updateFilteredPatterns();
    assertNull(this.chatFilterPlugin.censorMessage("Blue", "hello osrs"));
  }

  testFilterTags() {
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.CENSOR_WORDS);
    when(this.chatFilterConfig.filteredWords()).thenReturn("@");
    when(this.chatFilterConfig.stripAccents()).thenReturn(true);
    this.chatFilterPlugin.updateFilteredPatterns();
    assertEquals("* <lt>lt<gt> <lt>", this.chatFilterPlugin.censorMessage("Blue", "<at> <lt>lt<gt> <lt>"));
  }

  testFilterUnicode() {
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.CENSOR_WORDS);
    when(this.chatFilterConfig.filteredWords()).thenReturn("filterme");
    when(this.chatFilterConfig.stripAccents()).thenReturn(true);
    this.chatFilterPlugin.updateFilteredPatterns();
    assertEquals("plëäsë ******** plügïn", this.chatFilterPlugin.censorMessage("Blue", "plëäsë fïltërmë plügïn"));
  }

  testUnicodeFiltersUnicode() {
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.CENSOR_WORDS);
    when(this.chatFilterConfig.filteredWords()).thenReturn("plëäsë");
    this.chatFilterPlugin.updateFilteredPatterns();
    assertEquals("****** fïltërmë plügïn", this.chatFilterPlugin.censorMessage("Blue", "plëäsë fïltërmë plügïn"));
  }

  testMixedUnicodeFiltersUnicode() {
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.CENSOR_WORDS);
    when(this.chatFilterConfig.filteredWords()).thenReturn("plëäsë, filterme");
    when(this.chatFilterConfig.stripAccents()).thenReturn(true);
    this.chatFilterPlugin.updateFilteredPatterns();
    assertEquals("****** ******** plügïn", this.chatFilterPlugin.censorMessage("Blue", "plëäsë fïltërmë plügïn"));
  }

  testMessageFromFriendIsFiltered() {
    when(this.chatFilterConfig.filterFriends()).thenReturn(true);
    assertTrue(this.chatFilterPlugin.canFilterPlayer("Iron Mammal"));
  }

  testMessageFromFriendIsNotFiltered() {
    when(this.client.isFriended("Iron Mammal", false)).thenReturn(true);
    when(this.chatFilterConfig.filterFriends()).thenReturn(false);
    assertFalse(this.chatFilterPlugin.canFilterPlayer("Iron Mammal"));
  }

  testMessageFromFriendsChatIsFiltered() {
    when(this.client.isFriended("B0aty", false)).thenReturn(false);
    when(this.chatFilterConfig.filterFriendsChat()).thenReturn(true);
    assertTrue(this.chatFilterPlugin.canFilterPlayer("B0aty"));
  }

  testMessageFromFriendsChatIsNotFiltered() {
    when(this.friendsChatManager.findByName("B0aty")).thenReturn(mock((FriendsChatMember).class));
    when(this.chatFilterConfig.filterFriendsChat()).thenReturn(false);
    assertFalse(this.chatFilterPlugin.canFilterPlayer("B0aty"));
  }

  testMessageFromSelfIsNotFiltered() {
    when(this.localPlayer.getName()).thenReturn("Swampletics");
    assertFalse(this.chatFilterPlugin.canFilterPlayer("Swampletics"));
  }

  testMessageFromNonFriendNonFCIsFiltered() {
    when(this.client.isFriended("Woox", false)).thenReturn(false);
    assertTrue(this.chatFilterPlugin.canFilterPlayer("Woox"));
  }

  testShouldFilterByName() {
    when(this.chatFilterConfig.filteredNames()).thenReturn("Gamble [0-9]*");
    this.chatFilterPlugin.updateFilteredPatterns();
    assertTrue(this.chatFilterPlugin.isNameFiltered("Gamble 1234"));
    assertFalse(this.chatFilterPlugin.isNameFiltered("Adam"));
  }

  testCensorWordsByName() {
    when(this.chatFilterConfig.filteredNames()).thenReturn("Blue");
    this.chatFilterPlugin.updateFilteredPatterns();
    assertEquals("************", this.chatFilterPlugin.censorMessage("Blue", "Gamble today"));
  }

  textCensorMessageByName() {
    when(this.chatFilterConfig.filteredNames()).thenReturn("Blue");
    this.chatFilterPlugin.updateFilteredPatterns();
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.CENSOR_MESSAGE);
    assertEquals(CENSOR_MESSAGE, this.chatFilterPlugin.censorMessage("Blue", "Meet swampletics, my morytania locked ultimate ironman"));
  }

  testRemoveMessageByName() {
    when(this.chatFilterConfig.filteredNames()).thenReturn("Blue");
    this.chatFilterPlugin.updateFilteredPatterns();
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.REMOVE_MESSAGE);
    assertNull(this.chatFilterPlugin.censorMessage("Blue", "What about now it's time to rock with the biggity buck bumble"));
  }

  testEventRemoveByName() {
    when(this.chatFilterConfig.filteredNames()).thenReturn("Gamble [0-9]*");
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.REMOVE_MESSAGE);
    this.chatFilterPlugin.updateFilteredPatterns();
    let event = this.createCallbackEvent("Gamble 1234", "filterme", ChatMessageType.PUBLICCHAT);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals(0, this.client.getIntStack()[(this.client.getIntStackSize() - 3)]);
  }

  testEventRemoveByText() {
    when(this.chatFilterConfig.filteredWords()).thenReturn("filterme");
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.REMOVE_MESSAGE);
    this.chatFilterPlugin.updateFilteredPatterns();
    let event = this.createCallbackEvent("Adam", "please filterme plugin", ChatMessageType.PUBLICCHAT);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals(0, this.client.getIntStack()[(this.client.getIntStackSize() - 3)]);
  }

  testEventCensorWordsByName() {
    when(this.chatFilterConfig.filteredNames()).thenReturn("Gamble [0-9]*");
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.CENSOR_WORDS);
    this.chatFilterPlugin.updateFilteredPatterns();
    let event = this.createCallbackEvent("Gamble 1234", "filterme", ChatMessageType.PUBLICCHAT);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals("********", this.client.getObjectStack()[(this.client.getObjectStackSize() - 1)]);
  }

  testEventCensorWordsByText() {
    when(this.chatFilterConfig.filteredWords()).thenReturn("filterme");
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.CENSOR_WORDS);
    this.chatFilterPlugin.updateFilteredPatterns();
    let event = this.createCallbackEvent("Adam", "please filterme plugin", ChatMessageType.PUBLICCHAT);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals("please ******** plugin", this.client.getObjectStack()[(this.client.getObjectStackSize() - 1)]);
  }

  testEventCensorMessageByName() {
    when(this.chatFilterConfig.filteredNames()).thenReturn("Gamble [0-9]*");
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.CENSOR_MESSAGE);
    this.chatFilterPlugin.updateFilteredPatterns();
    let event = this.createCallbackEvent("Gamble 1234", "filterme", ChatMessageType.PUBLICCHAT);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals(CENSOR_MESSAGE, this.client.getObjectStack()[(this.client.getObjectStackSize() - 1)]);
  }

  testEventCensorMessageByText() {
    when(this.chatFilterConfig.filteredWords()).thenReturn("filterme");
    when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.CENSOR_MESSAGE);
    this.chatFilterPlugin.updateFilteredPatterns();
    let event = this.createCallbackEvent("Adam", "please filterme plugin", ChatMessageType.PUBLICCHAT);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals(CENSOR_MESSAGE, this.client.getObjectStack()[(this.client.getObjectStackSize() - 1)]);
  }

  testDuplicateChatFiltered() {
    when(this.chatFilterConfig.collapseGameChat()).thenReturn(true);
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(0, null, "testMessage"), ChatMessageType.GAMEMESSAGE, null, null, null, 0));
    let event = this.createCallbackEvent(null, "testMessage", ChatMessageType.GAMEMESSAGE);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals(0, this.client.getIntStack()[(this.client.getIntStackSize() - 3)]);
  }

  testNoDuplicate() {
    when(this.chatFilterConfig.collapseGameChat()).thenReturn(true);
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(1), ChatMessageType.GAMEMESSAGE, null, "testMessage", null, 0));
    let event = this.createCallbackEvent(null, "testMessage", ChatMessageType.GAMEMESSAGE);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals(1, this.client.getIntStack()[(this.client.getIntStackSize() - 3)]);
    assertEquals("testMessage", this.client.getObjectStack()[(this.client.getObjectStackSize() - 1)]);
  }

  testDuplicateChatCount() {
    when(this.chatFilterConfig.collapseGameChat()).thenReturn(true);
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(4, null, "testMessage"), ChatMessageType.GAMEMESSAGE, null, null, null, 0));
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(3, null, "testMessage"), ChatMessageType.GAMEMESSAGE, null, null, null, 0));
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(2, null, "testMessage"), ChatMessageType.GAMEMESSAGE, null, null, null, 0));
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(1, null, "testMessage"), ChatMessageType.GAMEMESSAGE, null, null, null, 0));
    let event = this.createCallbackEvent(null, "testMessage", ChatMessageType.GAMEMESSAGE);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals(1, this.client.getIntStack()[(this.client.getIntStackSize() - 3)]);
    assertEquals("testMessage (4)", this.client.getObjectStack()[(this.client.getObjectStackSize() - 1)]);
  }

  publicChatFilteredOnDuplicate() {
    when(this.chatFilterConfig.collapsePlayerChat()).thenReturn(true);
    when(this.chatFilterConfig.maxRepeatedPublicChats()).thenReturn(2);
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(1, "testName", "testMessage"), ChatMessageType.PUBLICCHAT, null, null, null, 0));
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(1, "testName", "testMessage"), ChatMessageType.PUBLICCHAT, null, null, null, 0));
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(1, "testName", "testMessage"), ChatMessageType.PUBLICCHAT, null, null, null, 0));
    let event = this.createCallbackEvent("testName", "testMessage", ChatMessageType.PUBLICCHAT);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals(0, this.client.getIntStack()[(this.client.getIntStackSize() - 3)]);
  }

  testDuplicateChatFilterIgnoresFormatting() {
    when(this.chatFilterConfig.collapseGameChat()).thenReturn(true);
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(4, null, "<col=000000>testMessage</col>"), ChatMessageType.GAMEMESSAGE, null, null, null, 0));
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(3, null, "<col=000000>testMessage</col>"), ChatMessageType.GAMEMESSAGE, null, null, null, 0));
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(2, null, "<col=000000>testMessage</col>"), ChatMessageType.GAMEMESSAGE, null, null, null, 0));
    this.chatFilterPlugin.onChatMessage(new ChatMessage(this.mockMessageNode(1, null, "<col=000000>testMessage</col>"), ChatMessageType.GAMEMESSAGE, null, null, null, 0));
    let event = this.createCallbackEvent(null, "<col=000000>testMessage</col>", ChatMessageType.GAMEMESSAGE);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals(1, this.client.getIntStack()[(this.client.getIntStackSize() - 3)]);
    assertEquals("<col=000000>testMessage</col> (4)", this.client.getObjectStack()[(this.client.getObjectStackSize() - 1)]);
  }

  testChatIcons() {
    when(this.chatFilterConfig.filteredWords()).thenReturn("test");
    lenient().when(this.chatFilterConfig.filterType()).thenReturn(ChatFilterType.REMOVE_MESSAGE);
    when(this.friendsChatManager.findByName("Lazark")).thenReturn(mock((FriendsChatMember).class));
    this.chatFilterPlugin.updateFilteredPatterns();
    let event = this.createCallbackEvent("<img=22>Lazark", "test", ChatMessageType.PUBLICCHAT);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals(1, this.client.getIntStack()[(this.client.getIntStackSize() - 3)]);
  }

  testLtGt() {
    when(this.chatFilterConfig.filteredWords()).thenReturn("f<ilte>r");
    this.chatFilterPlugin.updateFilteredPatterns();
    let message = this.chatFilterPlugin.censorMessage("Adam", "start f<lt>ilte<gt>r end");
    assertEquals("start ******** end", message);
  }

  testSelfFilterChatbox() {
    when(this.chatFilterConfig.filteredWords()).thenReturn("test");
    when(this.localPlayer.getName()).thenReturn("Logic Knot");
    this.chatFilterPlugin.updateFilteredPatterns();
    let event = this.createCallbackEvent("Logic Knot", "test", ChatMessageType.PUBLICCHAT);
    this.chatFilterPlugin.onScriptCallbackEvent(event);
    assertEquals("test", this.client.getObjectStack()[(this.client.getObjectStackSize() - 1)]);
  }

}

