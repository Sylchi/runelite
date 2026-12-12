import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SpriteOverride } from '../../../game/SpriteOverride.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class TabSprites {
  static TAB_BACKGROUND = Object.assign(new TabSprites(), { __enumName: "TAB_BACKGROUND" });
  static TAB_BACKGROUND_ACTIVE = Object.assign(new TabSprites(), { __enumName: "TAB_BACKGROUND_ACTIVE" });
  static UP_ARROW = Object.assign(new TabSprites(), { __enumName: "UP_ARROW" });
  static DOWN_ARROW = Object.assign(new TabSprites(), { __enumName: "DOWN_ARROW" });
  static NEW_TAB = Object.assign(new TabSprites(), { __enumName: "NEW_TAB" });
  name() { return this.__enumName; }
  static values() { return [TabSprites.TAB_BACKGROUND, TabSprites.TAB_BACKGROUND_ACTIVE, TabSprites.UP_ARROW, TabSprites.DOWN_ARROW, TabSprites.NEW_TAB]; }

  spriteId = 0;
  fileName;

  static __fieldAnns = {
    spriteId: { type: "int", anns: ["Getter"] },
    fileName: { type: "String", anns: ["Getter"], ctor: () => String },
  };

  static __clinitDone = false;
  static __clinit() {
    if (TabSprites.__clinitDone) return;
    TabSprites.__clinitDone = true;
  }

}

