import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { Plugin } from '../Plugin.js';
import { Timer } from '../../ui/overlay/infobox/Timer.js';

export class AgilityArenaTimer extends Timer {
  static __ctorParams = {
    2: [{ type: "Plugin", ctor: () => Plugin }, { type: "BufferedImage", ctor: () => BufferedImage }],
  };

  constructor(plugin, image) {
    super(1, ChronoUnit.MINUTES, image, plugin);
    setTooltip("Time left until location changes");
  }

  static __clinitDone = false;
  static __clinit() {
    if (AgilityArenaTimer.__clinitDone) return;
    AgilityArenaTimer.__clinitDone = true;
  }

}

