import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { Skill } from '../../../api/Skill.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { CombatLevelConfig } from './CombatLevelConfig.js';
import { CombatLevelOverlay } from './CombatLevelOverlay.js';

export class CombatLevelOverlayTest {
  client;
  combatLevelConfig;
  tooltipManager;
  combatLevelOverlay;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    combatLevelConfig: { type: "CombatLevelConfig", anns: ["Mock","Bind"], ctor: () => CombatLevelConfig },
    tooltipManager: { type: "TooltipManager", anns: ["Mock","Bind"], ctor: () => TooltipManager },
    combatLevelOverlay: { type: "CombatLevelOverlay", anns: ["Inject"], ctor: () => CombatLevelOverlay },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CombatLevelOverlayTest.__clinitDone) return;
    CombatLevelOverlayTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testGetLevelsUntilTooltip() {
    when(this.client.getRealSkillLevel(Skill.ATTACK)).thenReturn(99);
    when(this.client.getRealSkillLevel(Skill.STRENGTH)).thenReturn(99);
    when(this.client.getRealSkillLevel(Skill.DEFENCE)).thenReturn(97);
    when(this.client.getRealSkillLevel(Skill.HITPOINTS)).thenReturn(99);
    when(this.client.getRealSkillLevel(Skill.MAGIC)).thenReturn(99);
    when(this.client.getRealSkillLevel(Skill.RANGED)).thenReturn(99);
    when(this.client.getRealSkillLevel(Skill.PRAYER)).thenReturn(94);
    assertEquals("<col=ff981f>Next combat level:</br></col>4 Defence/Hitpoints</br>8 Prayer", this.combatLevelOverlay.getLevelsUntilTooltip());
  }

}

