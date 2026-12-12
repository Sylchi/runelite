import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Friend } from '../../../api/Friend.js';
import { FriendContainer } from '../../../api/FriendContainer.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { FriendListConfig } from './FriendListConfig.js';
import { FriendListPlugin } from './FriendListPlugin.js';

export class FriendListPluginTest {
  client;
  config;
  configManager;
  chatMessageManager;
  friendListPlugin;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    config: { type: "FriendListConfig", anns: ["Mock","Bind"], ctor: () => FriendListConfig },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Mock","Bind"], ctor: () => ChatMessageManager },
    friendListPlugin: { type: "FriendListPlugin", anns: ["Inject"], ctor: () => FriendListPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (FriendListPluginTest.__clinitDone) return;
    FriendListPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  onChatMessage() {
    when(this.config.showWorldOnLogin()).thenReturn(true);
    let messageNode = mock((MessageNode).class);
    when(messageNode.getValue()).thenReturn("test rsn has logged in.");
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.LOGINLOGOUTNOTIFICATION);
    chatMessage.setMessageNode(messageNode);
    let friend = mock((Friend).class);
    when(friend.getWorld()).thenReturn(311);
    let friendContainer = mock((FriendContainer).class);
    when(friendContainer.findByName("test rsn")).thenReturn(friend);
    when(this.client.getFriendContainer()).thenReturn(friendContainer);
    this.friendListPlugin.onChatMessage(chatMessage);
    verify(messageNode).setValue("test rsn has logged in. (World 311)");
  }

}

