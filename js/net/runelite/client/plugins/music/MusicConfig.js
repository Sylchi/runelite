import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class MusicConfig extends Config {
  GROUP = "music";
  GRANULAR_SLIDERS = "granularSliders";
  MUTE_AMBIENT_SOUNDS = "muteAmbientSounds";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MusicConfig.__clinitDone) return;
    MusicConfig.__clinitDone = true;
  }

  muteOwnAreaSounds() {
    return false;
  }

  muteOtherAreaSounds() {
    return false;
  }

  muteNpcAreaSounds() {
    return false;
  }

  muteEnvironmentAreaSounds() {
    return false;
  }

  muteAmbientSounds() {
    return false;
  }

  mutePrayerSounds() {
    return false;
  }

}

