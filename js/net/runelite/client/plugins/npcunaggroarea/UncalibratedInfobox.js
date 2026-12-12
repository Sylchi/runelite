import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { InfoBox } from '../../ui/overlay/infobox/InfoBox.js';
import { InfoBoxPriority } from '../../ui/overlay/infobox/InfoBoxPriority.js';
import { NpcAggroAreaPlugin } from './NpcAggroAreaPlugin.js';

export class UncalibratedInfobox extends InfoBox {
  plugin;

  static __ctorParams = {
    2: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "NpcAggroAreaPlugin", ctor: () => NpcAggroAreaPlugin }],
  };

  constructor(image, plugin) {
    super(image, this.plugin);
    (this.plugin = plugin);
    setTooltip("Unaggressive NPC timers require calibration.</br>Teleport far away or enter a dungeon, then run until this infobox disappears.");
    setPriority(InfoBoxPriority.HIGH);
  }

  static __clinitDone = false;
  static __clinit() {
    if (UncalibratedInfobox.__clinitDone) return;
    UncalibratedInfobox.__clinitDone = true;
  }

  getText() {
    return "?";
  }

  getTextColor() {
    return Color.WHITE;
  }

  render() {
    return (this.plugin.getSafeCenters()[1] == null);
  }

}

