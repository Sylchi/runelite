import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Courses } from './Courses.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { LinkedHashMap } from '../../../../../../tools/runtime/java/util/LinkedHashMap.js';
import { Client } from '../../../api/Client.js';
import { Experience } from '../../../api/Experience.js';
import { Player } from '../../../api/Player.js';
import { AGILITY } from '../../../api/Skill.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { Notifier } from '../../Notifier.js';
import { ItemManager } from '../../game/ItemManager.js';
import { XpTrackerService } from '../xptracker/XpTrackerService.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { AgilityConfig } from './AgilityConfig.js';
import { AgilityPlugin } from './AgilityPlugin.js';

export class AgilityPluginTest {
  client;
  config;
  xpTrackerService;
  overlayManager;
  infoBoxManager;
  notifier;
  itemManager;
  plugin;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    config: { type: "AgilityConfig", anns: ["Mock","Bind"], ctor: () => AgilityConfig },
    xpTrackerService: { type: "XpTrackerService", anns: ["Mock","Bind"] },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Mock","Bind"], ctor: () => InfoBoxManager },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    plugin: { type: "AgilityPlugin", anns: ["Inject"], ctor: () => AgilityPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (AgilityPluginTest.__clinitDone) return;
    AgilityPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testLevelUpMidCourse() {
    when(this.config.showLapCount()).thenReturn(true);
    let localPlayer = mock((Player).class);
    when(this.client.getLocalPlayer()).thenReturn(localPlayer);
    let gnomeCourseNonEndpoint = WorldPoint.fromRegion(Courses.GNOME.getRegionId(), 0, 0, 0);
    let xpWorldPoints = new LinkedHashMap();
    xpWorldPoints.put(208, gnomeCourseNonEndpoint);
    xpWorldPoints.put(266, Courses.GNOME.getCourseEndWorldPoints()[0]);
    xpWorldPoints.put(276, gnomeCourseNonEndpoint);
    for (const xpWorldPoint of xpWorldPoints.entrySet())
    {
      let xp = xpWorldPoint.getKey();
      let worldPoint = xpWorldPoint.getValue();
      let level = Experience.getLevelForXp(xp);
      let statChanged = new StatChanged(AGILITY, xp, level, level);
      when(this.client.getSkillExperience(AGILITY)).thenReturn(xp);
      when(localPlayer.getWorldLocation()).thenReturn(worldPoint);
      when(this.xpTrackerService.getEndGoalXp(AGILITY)).thenReturn(Experience.getXpForLevel((level + 1)));
      this.plugin.onStatChanged(statChanged);
    }
    assertEquals(2, this.plugin.getSession().getLapsTillGoal());
  }

}

