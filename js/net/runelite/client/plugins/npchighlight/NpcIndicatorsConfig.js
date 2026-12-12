import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class NpcIndicatorsConfig extends Config {
  GROUP = "npcindicators";
  renderStyleSection = "renderStyleSection";

  static __fieldAnns = {
    renderStyleSection: { type: "String", anns: ["ConfigSection(name=Render style,description=The render style of NPC highlighting.,position=0)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcIndicatorsConfig.__clinitDone) return;
    NpcIndicatorsConfig.__clinitDone = true;
  }

  highlightHull() {
    return true;
  }

  highlightTile() {
    return false;
  }

  highlightTrueTile() {
    return false;
  }

  highlightSouthWestTile() {
    return false;
  }

  highlightSouthWestTrueTile() {
    return false;
  }

  highlightOutline() {
    return false;
  }

  highlightColor() {
    return Color.CYAN;
  }

  fillColor() {
    return new Color(0, 255, 255, 20);
  }

  borderWidth() {
    return 2;
  }

  outlineFeather() {
    return 0;
  }

  getNpcToHighlight() {
    return "";
  }

  setNpcToHighlight(npcsToHighlight) {
  }

  drawNames() {
    return false;
  }

  drawMinimapNames() {
    return false;
  }

  highlightMenuStyle() {
    return MenuHighlightStyle.NONE;
  }

  ignoreDeadNpcs() {
    return true;
  }

  deadNpcMenuColor() {
  }

  showRespawnTimer() {
    return false;
  }

  ignorePets() {
    return true;
  }

}


export class MenuHighlightStyle {
  static NONE = Object.assign(new MenuHighlightStyle(), { __enumName: "NONE" });
  static LEVEL = Object.assign(new MenuHighlightStyle(), { __enumName: "LEVEL" });
  static NAME = Object.assign(new MenuHighlightStyle(), { __enumName: "NAME" });
  static BOTH = Object.assign(new MenuHighlightStyle(), { __enumName: "BOTH" });
  name() { return this.__enumName; }
  static values() { return [MenuHighlightStyle.NONE, MenuHighlightStyle.LEVEL, MenuHighlightStyle.NAME, MenuHighlightStyle.BOTH]; }

  static __clinitDone = false;
  static __clinit() {
    if (MenuHighlightStyle.__clinitDone) return;
    MenuHighlightStyle.__clinitDone = true;
  }

}

