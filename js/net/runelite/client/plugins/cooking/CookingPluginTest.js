import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FermentTimer } from './FermentTimer.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Player } from '../../../api/Player.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GraphicChanged } from '../../../api/events/GraphicChanged.js';
import { SpotanimID } from '../../../api/gameval/SpotanimID.js';
import { ItemManager } from '../../game/ItemManager.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { CookingConfig } from './CookingConfig.js';
import { CookingOverlay } from './CookingOverlay.js';
import { CookingPlugin } from './CookingPlugin.js';
import { CookingSession } from './CookingSession.js';

export class CookingPluginTest {
  static __f_COOKING_MESSAGES_done = false;
  static get COOKING_MESSAGES() {
    if (!CookingPluginTest.__f_COOKING_MESSAGES_done) { CookingPluginTest.__f_COOKING_MESSAGES_done = true; CookingPluginTest.__f_COOKING_MESSAGES = ["You successfully cook a shark.", "You successfully cook an anglerfish.", "You manage to cook a tuna.", "You cook the karambwan. It looks delicious.", "You roast a lobster.", "You cook a bass.", "You successfully bake a tasty garden pie.", "You dry a piece of meat and extract the sinew."]; }
    return CookingPluginTest.__f_COOKING_MESSAGES;
  }
  static set COOKING_MESSAGES(v) { CookingPluginTest.__f_COOKING_MESSAGES = v; CookingPluginTest.__f_COOKING_MESSAGES_done = true; }
  static __f_incenseBurnerMessage_done = false;
  static get incenseBurnerMessage() {
    if (!CookingPluginTest.__f_incenseBurnerMessage_done) { CookingPluginTest.__f_incenseBurnerMessage_done = true; CookingPluginTest.__f_incenseBurnerMessage = "You burn some marrentill in the incense burner."; }
    return CookingPluginTest.__f_incenseBurnerMessage;
  }
  static set incenseBurnerMessage(v) { CookingPluginTest.__f_incenseBurnerMessage = v; CookingPluginTest.__f_incenseBurnerMessage_done = true; }
  cookingPlugin;
  client;
  infoBoxManager;
  itemManager;
  config;
  cookingOverlay;
  overlayManager;

  static __fieldAnns = {
    cookingPlugin: { type: "CookingPlugin", anns: ["Inject"], ctor: () => CookingPlugin },
    client: { type: "Client", anns: ["Mock","Bind"] },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Mock","Bind"], ctor: () => InfoBoxManager },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    config: { type: "CookingConfig", anns: ["Mock","Bind"], ctor: () => CookingConfig },
    cookingOverlay: { type: "CookingOverlay", anns: ["Mock","Bind"], ctor: () => CookingOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CookingPluginTest.__clinitDone) return;
    CookingPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testOnChatMessage() {
    for (const message of CookingPluginTest.COOKING_MESSAGES)
    {
      let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", message, "", 0);
      this.cookingPlugin.onChatMessage(chatMessage);
    }
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", CookingPluginTest.incenseBurnerMessage, "", 0);
    this.cookingPlugin.onChatMessage(chatMessage);
    let cookingSession = this.cookingPlugin.getSession();
    assertNotNull(cookingSession);
    assertEquals(CookingPluginTest.COOKING_MESSAGES.length, cookingSession.getCookAmount());
    assertEquals(0, cookingSession.getBurnAmount());
  }

  testOnGraphicChanged() {
    let player = mock((Player).class);
    when(player.getGraphic()).thenReturn(SpotanimID.COOKING_MAKE_WINE_SPOTANIM);
    when(this.config.fermentTimer()).thenReturn(true);
    when(this.client.getLocalPlayer()).thenReturn(player);
    let graphicChanged = new GraphicChanged();
    graphicChanged.setActor(player);
    this.cookingPlugin.onGraphicChanged(graphicChanged);
    verify(this.infoBoxManager).addInfoBox(any((FermentTimer).class));
  }

}

