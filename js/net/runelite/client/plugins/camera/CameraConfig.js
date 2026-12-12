import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ControlFunction } from './ControlFunction.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class CameraConfig extends Config {
  OUTER_LIMIT_MIN = (-400);
  OUTER_LIMIT_MAX = 400;
  INNER_ZOOM_LIMIT = 1400;
  mouseSettingsSection = "mouseSettings";

  static __fieldAnns = {
    mouseSettingsSection: { type: "String", anns: ["ConfigSection(name=Mouse settings,description=Mouse settings.,position=10)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CameraConfig.__clinitDone) return;
    CameraConfig.__clinitDone = true;
  }

  innerLimit() {
    return false;
  }

  outerLimit() {
    return 0;
  }

  relaxCameraPitch() {
    return false;
  }

  controlFunction() {
    return ControlFunction.NONE;
  }

  ctrlZoomValue() {
    return 512;
  }

  zoomIncrement() {
    return 25;
  }

  cameraSpeed() {
    return 1;
  }

  disableCameraShake() {
    return false;
  }

  rightClickMovesCamera() {
    return false;
  }

  rightClickObjects() {
    return true;
  }

  rightClickExamine() {
    return false;
  }

  rightClickMenuBlocksCamera() {
    return true;
  }

  middleClickMenu() {
    return false;
  }

  invertYaw() {
    return false;
  }

  invertPitch() {
    return false;
  }

}

