import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { HiscoreEndpoint } from '../../hiscore/HiscoreEndpoint.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyString } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { doNothing } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { spy } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { HiscoreConfig } from './HiscoreConfig.js';
import { HiscorePlugin } from './HiscorePlugin.js';

export class HiscorePluginTest {
  hiscorePlugin;
  client;
  clientToolbar;
  hiscoreConfig;

  static __fieldAnns = {
    hiscorePlugin: { type: "HiscorePlugin", anns: ["Inject"], ctor: () => HiscorePlugin },
    client: { type: "Client", anns: ["Mock","Bind"] },
    clientToolbar: { type: "ClientToolbar", anns: ["Mock","Bind"], ctor: () => ClientToolbar },
    hiscoreConfig: { type: "HiscoreConfig", anns: ["Mock","Bind"], ctor: () => HiscoreConfig },
  };

  static __clinitDone = false;
  static __clinit() {
    if (HiscorePluginTest.__clinitDone) return;
    HiscorePluginTest.__clinitDone = true;
  }

  setUp() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    (this.hiscorePlugin = spy(this.hiscorePlugin));
  }

  testBountyHunterLookup() {
    when(this.hiscoreConfig.bountylookup()).thenReturn(true);
    doNothing().when(this.hiscorePlugin).lookupPlayer(anyString(), any((HiscoreEndpoint).class));
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.GAMEMESSAGE);
    chatMessage.setMessage("You have been assigned a new target: <col=ff3045>PLAYER NAME</col>");
    this.hiscorePlugin.onChatMessage(chatMessage);
    verify(this.hiscorePlugin).lookupPlayer("PLAYER NAME", HiscoreEndpoint.NORMAL);
  }

}

