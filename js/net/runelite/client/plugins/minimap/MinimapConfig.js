import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class MinimapConfig extends Config {
  GROUP = "minimap";
  minimapDotSection = "minimapDotSection";

  static __fieldAnns = {
    minimapDotSection: { type: "String", anns: ["ConfigSection(name=Minimap dot colors,description=The colors of dots on the minimap.,position=0)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MinimapConfig.__clinitDone) return;
    MinimapConfig.__clinitDone = true;
  }

  zoom() {
    return true;
  }

  hideMinimap() {
    return false;
  }

  itemColor() {
  }

  npcColor() {
  }

  playerColor() {
  }

  friendColor() {
  }

  teamColor() {
  }

  friendsChatColor() {
  }

  clanChatColor() {
  }

}

