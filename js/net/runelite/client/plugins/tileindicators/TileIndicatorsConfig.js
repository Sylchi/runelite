import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TileIndicatorsConfig extends Config {
  destinationTile = "destinationTile";
  hoveredTile = "hoveredTile";
  currentTile = "currentTile";

  static __fieldAnns = {
    destinationTile: { type: "String", anns: ["ConfigSection(name=Destination tile,description=Destination tile configuration.,position=0)"], ctor: () => String },
    hoveredTile: { type: "String", anns: ["ConfigSection(name=Hovered tile,description=Hovered tile configuration.,position=1)"], ctor: () => String },
    currentTile: { type: "String", anns: ["ConfigSection(name=Current tile,description=Current tile configuration.,position=2)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TileIndicatorsConfig.__clinitDone) return;
    TileIndicatorsConfig.__clinitDone = true;
  }

  highlightDestinationTile() {
    return true;
  }

  highlightDestinationColor() {
    return Color.GRAY;
  }

  destinationTileFillColor() {
    return new Color(0, 0, 0, 50);
  }

  destinationTileBorderWidth() {
    return 2;
  }

  highlightHoveredTile() {
    return false;
  }

  highlightHoveredColor() {
    return new Color(0, 0, 0, 0);
  }

  hoveredTileFillColor() {
    return new Color(0, 0, 0, 50);
  }

  hoveredTileBorderWidth() {
    return 2;
  }

  highlightCurrentTile() {
    return false;
  }

  highlightCurrentColor() {
    return Color.CYAN;
  }

  currentTileFillColor() {
    return new Color(0, 0, 0, 50);
  }

  currentTileBorderWidth() {
    return 2;
  }

}

