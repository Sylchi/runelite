import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Experience } from '../../../api/Experience.js';
import { Skill } from '../../../api/Skill.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { XpTrackerService } from '../xptracker/XpTrackerService.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { lenient } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { XpGlobesConfig } from './XpGlobesConfig.js';
import { XpGlobesOverlay } from './XpGlobesOverlay.js';
import { XpGlobesPlugin } from './XpGlobesPlugin.js';

export class XpGlobesPluginTest {
  static __f_VIRTUAL_LEVEL_TOTAL_XP_done = false;
  static get VIRTUAL_LEVEL_TOTAL_XP() {
    if (!XpGlobesPluginTest.__f_VIRTUAL_LEVEL_TOTAL_XP_done) { XpGlobesPluginTest.__f_VIRTUAL_LEVEL_TOTAL_XP_done = true; XpGlobesPluginTest.__f_VIRTUAL_LEVEL_TOTAL_XP = Experience.getXpForLevel((Experience.MAX_REAL_LEVEL + 1)); }
    return XpGlobesPluginTest.__f_VIRTUAL_LEVEL_TOTAL_XP;
  }
  static set VIRTUAL_LEVEL_TOTAL_XP(v) { XpGlobesPluginTest.__f_VIRTUAL_LEVEL_TOTAL_XP = v; XpGlobesPluginTest.__f_VIRTUAL_LEVEL_TOTAL_XP_done = true; }
  xpGlobesPlugin;
  overlayManager;
  xpGlobesOverlay;
  xpTrackerService;
  xpGlobesConfig;

  static __fieldAnns = {
    xpGlobesPlugin: { type: "XpGlobesPlugin", anns: ["Inject"], ctor: () => XpGlobesPlugin },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    xpGlobesOverlay: { type: "XpGlobesOverlay", anns: ["Mock","Bind"], ctor: () => XpGlobesOverlay },
    xpTrackerService: { type: "XpTrackerService", anns: ["Mock","Bind"] },
    xpGlobesConfig: { type: "XpGlobesConfig", anns: ["Mock","Bind"], ctor: () => XpGlobesConfig },
  };

  static __clinitDone = false;
  static __clinit() {
    if (XpGlobesPluginTest.__clinitDone) return;
    XpGlobesPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    this.statChanged(XpGlobesPluginTest.VIRTUAL_LEVEL_TOTAL_XP, Skill.AGILITY);
    assertTrue(__isEmpty(this.xpGlobesPlugin.getXpGlobes()));
  }

  testVirtualLevelInGlobeIsNotShownByDefault() {
    when(this.xpGlobesConfig.showVirtualLevel()).thenReturn(false);
    this.statChanged((XpGlobesPluginTest.VIRTUAL_LEVEL_TOTAL_XP + 1), Skill.AGILITY);
    assertEquals(Experience.MAX_REAL_LEVEL, this.xpGlobesPlugin.getXpGlobes().get_(0).getCurrentLevel());
  }

  testVirtualLevelInGlobeIsShownWhenConfigured() {
    when(this.xpGlobesConfig.showVirtualLevel()).thenReturn(true);
    this.statChanged((XpGlobesPluginTest.VIRTUAL_LEVEL_TOTAL_XP + 1), Skill.AGILITY);
    assertEquals(Experience.getLevelForXp((XpGlobesPluginTest.VIRTUAL_LEVEL_TOTAL_XP + 1)), this.xpGlobesPlugin.getXpGlobes().get_(0).getCurrentLevel());
  }

  testGlobeIsNotShownWhenHideMaxAndShowVirtualLevelConfigured() {
    when(this.xpGlobesConfig.hideMaxed()).thenReturn(true);
    lenient().when(this.xpGlobesConfig.showVirtualLevel()).thenReturn(true);
    this.statChanged((XpGlobesPluginTest.VIRTUAL_LEVEL_TOTAL_XP + 1), Skill.AGILITY);
    assertTrue(__isEmpty(this.xpGlobesPlugin.getXpGlobes()));
  }

  testGlobeIsNotShownWhenHideMaxConfigured() {
    when(this.xpGlobesConfig.hideMaxed()).thenReturn(true);
    this.statChanged((XpGlobesPluginTest.VIRTUAL_LEVEL_TOTAL_XP + 1), Skill.AGILITY);
    assertTrue(__isEmpty(this.xpGlobesPlugin.getXpGlobes()));
  }

  testGlobeIsShownOnXpGainBelowMaxWhenHideMaxConfigured() {
    lenient().when(this.xpGlobesConfig.hideMaxed()).thenReturn(true);
    let totalXp = 1;
    this.statChanged(totalXp, Skill.FARMING);
    assertTrue(__isEmpty(this.xpGlobesPlugin.getXpGlobes()));
    this.statChanged((totalXp + 150), Skill.FARMING);
    assertEquals(Experience.getLevelForXp((totalXp + 150)), this.xpGlobesPlugin.getXpGlobes().get_(0).getCurrentLevel());
  }

  testStatChangesFromBoostDoNotAffectXpGlobes() {
    this.statChanged(XpGlobesPluginTest.VIRTUAL_LEVEL_TOTAL_XP, Skill.AGILITY, 5);
    assertTrue(__isEmpty(this.xpGlobesPlugin.getXpGlobes()));
  }

  statChanged(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && __args[1] instanceof Skill) return this.statChanged$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && __args[1] instanceof Skill && typeof __args[2] === 'number') return this.statChanged$3(...__args);
    }
  }

  statChanged$2(totalXp, skill) {
    this.statChanged(totalXp, skill, 0);
  }

  statChanged$3(totalXp, skill, boostedLevel) {
    let statChangedLevel = Math.min(Experience.getLevelForXp(totalXp), Experience.MAX_REAL_LEVEL);
    let firstStatChangedEvent = new StatChanged(skill, totalXp, statChangedLevel, boostedLevel);
    this.xpGlobesPlugin.onStatChanged(firstStatChangedEvent);
  }

}

