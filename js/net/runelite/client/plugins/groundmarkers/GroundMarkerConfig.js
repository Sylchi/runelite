import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class GroundMarkerConfig extends Config {
  GROUND_MARKER_CONFIG_GROUP = "groundMarker";
  SHOW_IMPORT_EXPORT_KEY_NAME = "showImportExport";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (GroundMarkerConfig.__clinitDone) return;
    GroundMarkerConfig.__clinitDone = true;
  }

  markerColor() {
    return Color.YELLOW;
  }

  drawTileOnMinimmap() {
    return false;
  }

  showImportExport() {
    return true;
  }

  borderWidth() {
    return 2;
  }

  fillOpacity() {
    return 50;
  }

}

