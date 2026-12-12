import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { AntiAliasingMode } from './config/AntiAliasingMode.js';
import { ColorBlindMode } from './config/ColorBlindMode.js';
import { UIScalingMode } from './config/UIScalingMode.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class GpuPluginConfig extends Config {
  GROUP = "gpu";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (GpuPluginConfig.__clinitDone) return;
    GpuPluginConfig.__clinitDone = true;
  }

  drawDistance() {
    return 50;
  }

  hideUnrelatedMaps() {
    return true;
  }

  expandedMapLoadingZones() {
    return 3;
  }

  smoothBanding() {
    return true;
  }

  antiAliasingMode() {
    return AntiAliasingMode.MSAA_2;
  }

  uiScalingMode() {
    return UIScalingMode.HYBRID;
  }

  fogDepth() {
    return 0;
  }

  anisotropicFilteringLevel() {
    return 1;
  }

  colorBlindMode() {
    return ColorBlindMode.NONE;
  }

  colorBlindIntensity() {
    return 100;
  }

  brightTextures() {
    return false;
  }

  unlockFps() {
    return true;
  }

  syncMode() {
    return SyncMode.OFF;
  }

  fpsTarget() {
    return 60;
  }

  removeVertexSnapping() {
    return true;
  }

  numThreads() {
    return 3;
  }

}


export class SyncMode {
  static OFF = Object.assign(new SyncMode(), { __enumName: "OFF" });
  static ON = Object.assign(new SyncMode(), { __enumName: "ON" });
  static ADAPTIVE = Object.assign(new SyncMode(), { __enumName: "ADAPTIVE" });
  name() { return this.__enumName; }
  static values() { return [SyncMode.OFF, SyncMode.ON, SyncMode.ADAPTIVE]; }

  static __clinitDone = false;
  static __clinit() {
    if (SyncMode.__clinitDone) return;
    SyncMode.__clinitDone = true;
  }

}

