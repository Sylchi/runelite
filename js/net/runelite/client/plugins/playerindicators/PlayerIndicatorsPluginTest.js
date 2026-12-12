import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Client } from '../../../api/Client.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ChatIconManager } from '../../game/ChatIconManager.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PlayerIndicatorsConfig } from './PlayerIndicatorsConfig.js';
import { PlayerIndicatorsMinimapOverlay } from './PlayerIndicatorsMinimapOverlay.js';
import { PlayerIndicatorsOverlay } from './PlayerIndicatorsOverlay.js';
import { PlayerIndicatorsPlugin } from './PlayerIndicatorsPlugin.js';
import { PlayerIndicatorsService } from './PlayerIndicatorsService.js';
import { PlayerIndicatorsTileOverlay } from './PlayerIndicatorsTileOverlay.js';

export class PlayerIndicatorsPluginTest {
  overlayManager;
  playerIndicatorsOverlay;
  playerIndicatorsTileOverlay;
  playerIndicatorsMinimapOverlay;
  chatIconManager;
  configManager;
  playerIndicatorsService;
  client;
  playerIndicatorsConfig;
  plugin;

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    playerIndicatorsOverlay: { type: "PlayerIndicatorsOverlay", anns: ["Mock","Bind"], ctor: () => PlayerIndicatorsOverlay },
    playerIndicatorsTileOverlay: { type: "PlayerIndicatorsTileOverlay", anns: ["Mock","Bind"], ctor: () => PlayerIndicatorsTileOverlay },
    playerIndicatorsMinimapOverlay: { type: "PlayerIndicatorsMinimapOverlay", anns: ["Mock","Bind"], ctor: () => PlayerIndicatorsMinimapOverlay },
    chatIconManager: { type: "ChatIconManager", anns: ["Mock","Bind"], ctor: () => ChatIconManager },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    playerIndicatorsService: { type: "PlayerIndicatorsService", anns: ["Mock","Bind"], ctor: () => PlayerIndicatorsService },
    client: { type: "Client", anns: ["Mock","Bind"] },
    playerIndicatorsConfig: { type: "PlayerIndicatorsConfig", anns: ["Mock","Bind"], ctor: () => PlayerIndicatorsConfig },
    plugin: { type: "PlayerIndicatorsPlugin", anns: ["Inject"], ctor: () => PlayerIndicatorsPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (PlayerIndicatorsPluginTest.__clinitDone) return;
    PlayerIndicatorsPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testDecorateTarget() {
    when(this.playerIndicatorsConfig.colorPlayerMenu()).thenReturn(true);
    let t0 = "title0";
    let name = "RuneLite";
    let t1 = "title1";
    let t2 = "title2";
    let col = "<col=ff>";
    let cmbLevel = ((((((col + t0) + name) + t1) + col) + "  (level-126)") + t2);
    let skillTotal = (((((col + t0) + name) + t1) + "  (skill-1234)") + t2);
    let useCmb = ((("<col=ff9040>Earth rune</col>" + col) + " -> ") + cmbLevel);
    let useSkill = ((("<col=ff9040>Earth rune</col>" + col) + " -> ") + skillTotal);
    let deco = new PlayerIndicatorsService.Decorations(null, null, Color.RED);
    assertEquals("<col=ff0000>title0RuneLitetitle1<col=ff>  (level-126)title2", this.plugin.decorateTarget(cmbLevel, deco));
    assertEquals("<col=ff0000>title0RuneLitetitle1  (skill-1234)title2", this.plugin.decorateTarget(skillTotal, deco));
    assertEquals("<col=ff9040>Earth rune</col><col=ff> -> <col=ff0000>title0RuneLitetitle1<col=ff>  (level-126)title2", this.plugin.decorateTarget(useCmb, deco));
    assertEquals("<col=ff9040>Earth rune</col><col=ff> -> <col=ff0000>title0RuneLitetitle1  (skill-1234)title2", this.plugin.decorateTarget(useSkill, deco));
  }

}

