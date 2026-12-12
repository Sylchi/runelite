import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatChannelPlugin } from './ChatChannelPlugin.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { ClanChannel } from '../../../api/clan/ClanChannel.js';
import { ClanChannelMember } from '../../../api/clan/ClanChannelMember.js';
import { ClanRank } from '../../../api/clan/ClanRank.js';
import { ClanSettings } from '../../../api/clan/ClanSettings.js';
import { ClanMemberJoined } from '../../../api/events/ClanMemberJoined.js';
import { ClanMemberLeft } from '../../../api/events/ClanMemberLeft.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { ChatColorConfig } from '../../config/ChatColorConfig.js';
import { ChatIconManager } from '../../game/ChatIconManager.js';
import { ChatboxPanelManager } from '../../game/chatbox/ChatboxPanelManager.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyString } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { lenient } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { never } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { ChatChannelConfig } from './ChatChannelConfig.js';

export class ChatChannelPluginTest {
  chatChannelPlugin;
  client;
  chatIconManager;
  config;
  clientThread;
  chatboxPanelManager;
  chatColorConfig;
  chatMessageManager;

  static __fieldAnns = {
    chatChannelPlugin: { type: "ChatChannelPlugin", anns: ["Inject"], ctor: () => ChatChannelPlugin },
    client: { type: "Client", anns: ["Mock","Bind"] },
    chatIconManager: { type: "ChatIconManager", anns: ["Mock","Bind"], ctor: () => ChatIconManager },
    config: { type: "ChatChannelConfig", anns: ["Mock","Bind"], ctor: () => ChatChannelConfig },
    clientThread: { type: "ClientThread", anns: ["Mock","Bind"], ctor: () => ClientThread },
    chatboxPanelManager: { type: "ChatboxPanelManager", anns: ["Mock","Bind"], ctor: () => ChatboxPanelManager },
    chatColorConfig: { type: "ChatColorConfig", anns: ["Mock","Bind"] },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Mock","Bind"], ctor: () => ChatMessageManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ChatChannelPluginTest.__clinitDone) return;
    ChatChannelPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testJoinLeave() {
    let channel = mock((ClanChannel).class);
    let settings = mock((ClanSettings).class);
    when(this.client.getClanChannel()).thenReturn(channel);
    lenient().when(this.client.getClanSettings()).thenReturn(settings);
    when(this.config.clanChatShowJoinLeave()).thenReturn(true);
    lenient().when(this.client.addChatMessage(any((ChatMessageType).class), anyString(), anyString(), anyString())).thenAnswer((a) => mock((MessageNode).class));
    let member = mock((ClanChannelMember).class);
    lenient().when(member.getRank()).thenReturn(ClanRank.OWNER);
    this.chatChannelPlugin.onClanMemberLeft(new ClanMemberLeft(channel, member));
    let member2 = mock((ClanChannelMember).class);
    lenient().when(member2.getRank()).thenReturn(ClanRank.OWNER);
    this.chatChannelPlugin.onClanMemberJoined(new ClanMemberJoined(channel, member2));
    lenient().when(this.client.getTickCount()).thenReturn((ChatChannelPlugin.MESSAGE_DELAY + 1));
    this.chatChannelPlugin.addActivityMessages();
    verify(this.client, never()).addChatMessage(any((ChatMessageType).class), anyString(), anyString(), anyString());
    __cmp(verify(member), member2);
  }

}

