import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Plugin } from '../Plugin.js';
import { Counter } from '../../ui/overlay/infobox/Counter.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';

export class TaskCounter extends Counter {
  static __ctorParams = {
    3: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "Plugin", ctor: () => Plugin }, { type: "int" }],
  };

  constructor(img, plugin, amount) {
    super(img, plugin, amount);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TaskCounter.__clinitDone) return;
    TaskCounter.__clinitDone = true;
  }

}

