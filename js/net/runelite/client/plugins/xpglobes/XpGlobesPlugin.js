import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { XpGlobe } from './XpGlobe.js';
import { XpGlobesConfig } from './XpGlobesConfig.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Experience } from '../../../api/Experience.js';
import { Skill } from '../../../api/Skill.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { XpGlobesOverlay } from './XpGlobesOverlay.js';

export class XpGlobesPlugin extends Plugin {
  static __f_MAXIMUM_SHOWN_GLOBES_done = false;
  static get MAXIMUM_SHOWN_GLOBES() {
    if (!XpGlobesPlugin.__f_MAXIMUM_SHOWN_GLOBES_done) { XpGlobesPlugin.__f_MAXIMUM_SHOWN_GLOBES_done = true; XpGlobesPlugin.__f_MAXIMUM_SHOWN_GLOBES = 5; }
    return XpGlobesPlugin.__f_MAXIMUM_SHOWN_GLOBES;
  }
  static set MAXIMUM_SHOWN_GLOBES(v) { XpGlobesPlugin.__f_MAXIMUM_SHOWN_GLOBES = v; XpGlobesPlugin.__f_MAXIMUM_SHOWN_GLOBES_done = true; }
  globeCache = new Array(Skill.values().length);
  xpGlobes = new ArrayList();
  config;
  overlayManager;
  overlay;

  static __fieldAnns = {
    xpGlobes: { type: "List", anns: ["Getter"], ctor: () => List },
    config: { type: "XpGlobesConfig", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "XpGlobesOverlay", anns: ["Inject"], ctor: () => XpGlobesOverlay },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpGlobesPlugin.__clinitDone) return;
    XpGlobesPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((XpGlobesConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
  }

  onStatChanged(statChanged) {
    let skill = statChanged.getSkill();
    let currentXp = statChanged.getXp();
    let currentLevel = statChanged.getLevel();
    let skillIdx = skill.ordinal();
    let cachedGlobe = this.globeCache[skillIdx];
    if (((cachedGlobe != null) && (cachedGlobe.getCurrentXp() >= currentXp)))
    {
      return;
    }
    if ((currentLevel >= Experience.MAX_REAL_LEVEL))
    {
      if (this.config.hideMaxed())
      {
        return;
      }
      if (this.config.showVirtualLevel())
      {
        (currentLevel = Experience.getLevelForXp(currentXp));
      }
    }
    if ((cachedGlobe != null))
    {
      cachedGlobe.setSkill(skill);
      cachedGlobe.setCurrentXp(currentXp);
      cachedGlobe.setCurrentLevel(currentLevel);
      cachedGlobe.setTime(Instant.now());
      this.addXpGlobe(cachedGlobe);
    }
    else
    {
      (this.globeCache[skillIdx] = new XpGlobe(skill, currentXp, currentLevel, Instant.now()));
    }
  }

  addXpGlobe(xpGlobe) {
    let idx = Collections.binarySearch(this.xpGlobes, xpGlobe, Comparator.comparing(__mref(XpGlobe, "getSkill")));
    if ((idx < 0))
    {
      this.xpGlobes.add(((-idx) - 1), xpGlobe);
      if ((this.xpGlobes.size() > XpGlobesPlugin.MAXIMUM_SHOWN_GLOBES))
      {
        this.xpGlobes.stream().min(Comparator.comparing(__mref(XpGlobe, "getTime"))).ifPresent(__mref(this.xpGlobes, "remove"));
      }
    }
  }

  removeExpiredXpGlobes() {
    if ((!__isEmpty(this.xpGlobes)))
    {
      let expireTime = Instant.now().minusSeconds(this.config.xpOrbDuration());
      this.xpGlobes.removeIf((globe) => globe.getTime().isBefore(expireTime));
    }
  }

  resetGlobeState() {
    this.xpGlobes.clear();
    (this.globeCache = new Array(Skill.values().length));
  }

  onGameStateChanged(event) {
    switch (event.getGameState()) {
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
      case (typeof LOGGING_IN === 'undefined' ? null : LOGGING_IN):
    }
  }

}

