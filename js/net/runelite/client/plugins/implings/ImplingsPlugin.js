import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Impling } from './Impling.js';
import { ImplingsConfig } from './ImplingsConfig.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { NPC } from '../../../api/NPC.js';
import { NpcChanged } from '../../../api/events/NpcChanged.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { HighlightedNpc } from '../../game/npcoverlay/HighlightedNpc.js';
import { NpcOverlayService } from '../../game/npcoverlay/NpcOverlayService.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { ImplingType } from './ImplingType.js';
import { ImplingsOverlay } from './ImplingsOverlay.js';

export class ImplingsPlugin extends Plugin {
  overlayManager;
  overlay;
  config;
  notifier;
  npcOverlayService;
  isTarget = (npc) => {
    let impling = Impling.findImpling(npc.getId());
    if (((impling != null) && this.showImpling(impling)))
    {
      let color = this.implingColor(impling);
      return HighlightedNpc.builder().npc(npc).highlightColor(color).tile(true).name(true).nameOnMinimap(this.config.showName()).build();
    }
    return null;
};

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "ImplingsOverlay", anns: ["Inject"], ctor: () => ImplingsOverlay },
    config: { type: "ImplingsConfig", anns: ["Inject"] },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    npcOverlayService: { type: "NpcOverlayService", anns: ["Inject"], ctor: () => NpcOverlayService },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ImplingsPlugin.__clinitDone) return;
    ImplingsPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((ImplingsConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.npcOverlayService.registerHighlighter(this.isTarget);
  }

  shutDown() {
    this.npcOverlayService.unregisterHighlighter(this.isTarget);
    this.overlayManager.remove(this.overlay);
  }

  onConfigChanged(event) {
    if ((!__eq(event.getGroup(), ImplingsConfig.GROUP)))
    {
      return;
    }
    this.npcOverlayService.rebuild();
  }

  onNpcSpawned(npcSpawned) {
    let npc = npcSpawned.getNpc();
    let impling = Impling.findImpling(npc.getId());
    if ((impling != null))
    {
      if ((this.showImplingType(impling.getImplingType()) == ImplingsConfig.ImplingMode.NOTIFY))
      {
        this.notifier.notify((impling.getImplingType().getName() + " impling is in the area"));
      }
    }
  }

  onNpcChanged(npcCompositionChanged) {
    let npc = npcCompositionChanged.getNpc();
    let impling = Impling.findImpling(npc.getId());
    if ((impling != null))
    {
      if ((this.showImplingType(impling.getImplingType()) == ImplingsConfig.ImplingMode.NOTIFY))
      {
        this.notifier.notify((impling.getImplingType().getName() + " impling is in the area"));
      }
    }
  }

  showImpling(impling) {
    let impMode = this.showImplingType(impling.getImplingType());
    return ((impMode == ImplingsConfig.ImplingMode.HIGHLIGHT) || (impMode == ImplingsConfig.ImplingMode.NOTIFY));
  }

  showImplingType(implingType) {
    switch (implingType) {
      case (typeof BABY === 'undefined' ? null : BABY):
      case (typeof YOUNG === 'undefined' ? null : YOUNG):
      case (typeof GOURMET === 'undefined' ? null : GOURMET):
      case (typeof EARTH === 'undefined' ? null : EARTH):
      case (typeof ESSENCE === 'undefined' ? null : ESSENCE):
      case (typeof ECLECTIC === 'undefined' ? null : ECLECTIC):
      case (typeof NATURE === 'undefined' ? null : NATURE):
      case (typeof MAGPIE === 'undefined' ? null : MAGPIE):
      case (typeof NINJA === 'undefined' ? null : NINJA):
      case (typeof CRYSTAL === 'undefined' ? null : CRYSTAL):
      case (typeof DRAGON === 'undefined' ? null : DRAGON):
      case (typeof LUCKY === 'undefined' ? null : LUCKY):
      default:
    }
  }

  implingColor(impling) {
    switch (impling.getImplingType()) {
      case (typeof BABY === 'undefined' ? null : BABY):
      case (typeof YOUNG === 'undefined' ? null : YOUNG):
      case (typeof GOURMET === 'undefined' ? null : GOURMET):
      case (typeof EARTH === 'undefined' ? null : EARTH):
      case (typeof ESSENCE === 'undefined' ? null : ESSENCE):
      case (typeof ECLECTIC === 'undefined' ? null : ECLECTIC):
      case (typeof NATURE === 'undefined' ? null : NATURE):
      case (typeof MAGPIE === 'undefined' ? null : MAGPIE):
      case (typeof NINJA === 'undefined' ? null : NINJA):
      case (typeof CRYSTAL === 'undefined' ? null : CRYSTAL):
      case (typeof DRAGON === 'undefined' ? null : DRAGON):
      case (typeof LUCKY === 'undefined' ? null : LUCKY):
      default:
    }
  }

}

