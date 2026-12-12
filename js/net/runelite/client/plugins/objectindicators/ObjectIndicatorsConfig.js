import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ObjectIndicatorsConfig extends Config {
  renderStyleSection = "renderStyleSection";

  static __fieldAnns = {
    renderStyleSection: { type: "String", anns: ["ConfigSection(name=Render style,description=The render style of object highlighting.,position=0)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ObjectIndicatorsConfig.__clinitDone) return;
    ObjectIndicatorsConfig.__clinitDone = true;
  }

  highlightHull() {
    return true;
  }

  highlightOutline() {
    return false;
  }

  highlightClickbox() {
    return false;
  }

  highlightTile() {
    return false;
  }

  markerColor() {
    return Color.YELLOW;
  }

  fillColor() {
  }

  borderWidth() {
    return 2;
  }

  outlineFeather() {
    return 0;
  }

}

