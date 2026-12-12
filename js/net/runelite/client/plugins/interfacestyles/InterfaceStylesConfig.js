import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Skin } from './Skin.js';
import { Config } from '../../config/Config.js';

export class InterfaceStylesConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InterfaceStylesConfig.__clinitDone) return;
    InterfaceStylesConfig.__clinitDone = true;
  }

  skin() {
    return Skin.AROUND_2010;
  }

  hdHealthBars() {
    return false;
  }

  hdMenu() {
    return false;
  }

  rsCrossSprites() {
    return false;
  }

  alwaysStack() {
    return false;
  }

  menuAlpha() {
    return 255;
  }

  condensePlayerOptions() {
    return false;
  }

}

