import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class InteractHighlightConfig extends Config {
  npcSection = "npcSection";
  playerSection = "playerSection";
  objectSection = "objectSection";
  itemSection = "itemSection";

  static __fieldAnns = {
    npcSection: { type: "String", anns: ["ConfigSection(name=NPCs,description=Settings for NPC highlight.,position=0)"], ctor: () => String },
    playerSection: { type: "String", anns: ["ConfigSection(name=Players,description=Settings for player highlight.,position=1)"], ctor: () => String },
    objectSection: { type: "String", anns: ["ConfigSection(name=Objects,description=Settings for object highlight.,position=2)"], ctor: () => String },
    itemSection: { type: "String", anns: ["ConfigSection(name=Items,description=Settings for item highlight.,position=3)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InteractHighlightConfig.__clinitDone) return;
    InteractHighlightConfig.__clinitDone = true;
  }

  npcShowHover() {
    return true;
  }

  npcShowInteract() {
    return true;
  }

  npcHoverHighlightColor() {
    return new Color(2432696064, true);
  }

  npcAttackHoverHighlightColor() {
    return new Color(2432696064, true);
  }

  npcInteractHighlightColor() {
    return new Color(2432630784, true);
  }

  npcAttackHighlightColor() {
    return new Color(2432630784, true);
  }

  playerShowHover() {
    return true;
  }

  playerShowInteract() {
    return true;
  }

  playerHoverHighlightColor() {
    return new Color(2415984639, true);
  }

  playerInteractHighlightColor() {
    return new Color(2432630784, true);
  }

  objectShowHover() {
    return true;
  }

  objectShowInteract() {
    return true;
  }

  objectHoverHighlightColor() {
    return new Color(2415984639, true);
  }

  objectInteractHighlightColor() {
    return new Color(2432630784, true);
  }

  itemShowHover() {
    return true;
  }

  itemShowInteract() {
    return true;
  }

  itemHoverHighlightColor() {
    return new Color(2415984639, true);
  }

  itemInteractHighlightColor() {
    return new Color(2432630784, true);
  }

  borderWidth() {
    return 4;
  }

  outlineFeather() {
    return 4;
  }

}

