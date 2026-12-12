import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { GraveyardRoom } from './GraveyardRoom.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Plugin } from '../../Plugin.js';
import { Counter } from '../../../ui/overlay/infobox/Counter.js';

export class GraveyardCounter extends Counter {
  static __ctorParams = {
    2: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "Plugin", ctor: () => Plugin }],
  };

  constructor(image, plugin) {
    super(image, plugin, 0);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GraveyardCounter.__clinitDone) return;
    GraveyardCounter.__clinitDone = true;
  }

  getTextColor() {
    let count = getCount();
    if ((count >= GraveyardRoom.MIN_SCORE))
    {
      return Color.GREEN;
    }
    else
    if ((count == 0))
    {
      return Color.RED;
    }
    else
    {
      return Color.ORANGE;
    }
  }

}

