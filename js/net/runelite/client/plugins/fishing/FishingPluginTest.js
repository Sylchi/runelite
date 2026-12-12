import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { Notifier } from '../../Notifier.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { assertNotNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { FishingConfig } from './FishingConfig.js';
import { FishingOverlay } from './FishingOverlay.js';
import { FishingPlugin } from './FishingPlugin.js';
import { FishingSpotMinimapOverlay } from './FishingSpotMinimapOverlay.js';
import { FishingSpotOverlay } from './FishingSpotOverlay.js';

export class FishingPluginTest {
  fishingPlugin;
  client;
  notifier;
  overlayManager;
  config;
  overlay;
  spotOverlay;
  fishingSpotMinimapOverlay;

  static __fieldAnns = {
    fishingPlugin: { type: "FishingPlugin", anns: ["Inject"], ctor: () => FishingPlugin },
    client: { type: "Client", anns: ["Mock","Bind"] },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    config: { type: "FishingConfig", anns: ["Mock","Bind"], ctor: () => FishingConfig },
    overlay: { type: "FishingOverlay", anns: ["Mock","Bind"], ctor: () => FishingOverlay },
    spotOverlay: { type: "FishingSpotOverlay", anns: ["Mock","Bind"], ctor: () => FishingSpotOverlay },
    fishingSpotMinimapOverlay: { type: "FishingSpotMinimapOverlay", anns: ["Mock","Bind"], ctor: () => FishingSpotMinimapOverlay },
  };

  static __clinitDone = false;
  static __clinit() {
    if (FishingPluginTest.__clinitDone) return;
    FishingPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testLobster() {
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.SPAM);
    chatMessage.setMessage("You catch a Lobster.");
    this.fishingPlugin.onChatMessage(chatMessage);
    assertNotNull(this.fishingPlugin.getSession().getLastFishCaught());
  }

  testAnglerfish() {
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.SPAM);
    chatMessage.setMessage("You catch an Anglerfish.");
    this.fishingPlugin.onChatMessage(chatMessage);
    assertNotNull(this.fishingPlugin.getSession().getLastFishCaught());
  }

  testCormorant() {
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.SPAM);
    chatMessage.setMessage("Your cormorant returns with its catch.");
    this.fishingPlugin.onChatMessage(chatMessage);
    assertNotNull(this.fishingPlugin.getSession().getLastFishCaught());
  }

  testKarambwanji() {
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.SPAM);
    chatMessage.setMessage("You catch 15 Karambwanji.");
    this.fishingPlugin.onChatMessage(chatMessage);
    assertNotNull(this.fishingPlugin.getSession().getLastFishCaught());
  }

}

