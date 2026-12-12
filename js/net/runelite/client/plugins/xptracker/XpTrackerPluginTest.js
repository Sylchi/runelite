import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { XpPanel } from './XpPanel.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Skill } from '../../../api/Skill.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { SkillIconManager } from '../../game/SkillIconManager.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { XpClient } from './XpClient.js';
import { XpStateSingle } from './XpStateSingle.js';
import { XpTrackerConfig } from './XpTrackerConfig.js';
import { XpTrackerPlugin } from './XpTrackerPlugin.js';

export class XpTrackerPluginTest {
  xpTrackerPlugin;
  clientToolbar;
  client;
  skillIconManager;
  xpTrackerConfig;
  xpClient;
  overlayManager;
  configManager;

  static __fieldAnns = {
    xpTrackerPlugin: { type: "XpTrackerPlugin", anns: ["Inject"], ctor: () => XpTrackerPlugin },
    clientToolbar: { type: "ClientToolbar", anns: ["Mock","Bind"], ctor: () => ClientToolbar },
    client: { type: "Client", anns: ["Mock","Bind"] },
    skillIconManager: { type: "SkillIconManager", anns: ["Mock","Bind"], ctor: () => SkillIconManager },
    xpTrackerConfig: { type: "XpTrackerConfig", anns: ["Mock","Bind"], ctor: () => XpTrackerConfig },
    xpClient: { type: "XpClient", anns: ["Mock","Bind"], ctor: () => XpClient },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (XpTrackerPluginTest.__clinitDone) return;
    XpTrackerPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    this.xpTrackerPlugin.setXpPanel(mock((XpPanel).class));
  }

  testOfflineXp() {
    let gameStateChanged = new GameStateChanged();
    gameStateChanged.setGameState(GameState.LOGGING_IN);
    this.xpTrackerPlugin.onGameStateChanged(gameStateChanged);
    when(this.client.getSkillExperience(Skill.ATTACK)).thenReturn(42);
    this.xpTrackerPlugin.onGameTick(new GameTick());
    this.xpTrackerPlugin.onGameTick(new GameTick());
    let statChanged = new StatChanged(Skill.ATTACK, 100, 2, 2);
    this.xpTrackerPlugin.onStatChanged(statChanged);
    when(this.client.getSkillExperience(Skill.ATTACK)).thenReturn(42000);
    this.xpTrackerPlugin.onGameStateChanged(gameStateChanged);
    this.xpTrackerPlugin.onGameTick(new GameTick());
    this.xpTrackerPlugin.onGameTick(new GameTick());
    let skillState = this.xpTrackerPlugin.getSkillState(Skill.ATTACK);
    assertEquals(41942, skillState.getStartXp());
  }

}

