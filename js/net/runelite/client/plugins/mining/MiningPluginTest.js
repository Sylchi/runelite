import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { assertNotNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { MiningConfig } from './MiningConfig.js';
import { MiningOverlay } from './MiningOverlay.js';
import { MiningPlugin } from './MiningPlugin.js';
import { MiningRocksOverlay } from './MiningRocksOverlay.js';

export class MiningPluginTest {
  miningPlugin;
  miningConfig;
  client;
  miningOverlay;
  miningRocksOverlay;
  overlayManager;

  static __fieldAnns = {
    miningPlugin: { type: "MiningPlugin", anns: ["Inject"], ctor: () => MiningPlugin },
    miningConfig: { type: "MiningConfig", anns: ["Mock","Bind"], ctor: () => MiningConfig },
    client: { type: "Client", anns: ["Mock","Bind"] },
    miningOverlay: { type: "MiningOverlay", anns: ["Mock","Bind"], ctor: () => MiningOverlay },
    miningRocksOverlay: { type: "MiningRocksOverlay", anns: ["Mock","Bind"], ctor: () => MiningRocksOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (MiningPluginTest.__clinitDone) return;
    MiningPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testRock() {
    this.testMessage("You swing your pick at the rock.");
  }

  testStar() {
    this.testMessage("You swing your pick at the star.");
  }

  testMessage(gameMessage) {
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", gameMessage, "", 0);
    this.miningPlugin.onChatMessage(chatMessage);
    assertNotNull(this.miningPlugin.getSession());
  }

}

