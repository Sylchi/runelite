import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { SoundEffectVolume } from '../../../api/SoundEffectVolume.js';

export class MetronomePluginConfiguration extends Config {
  VOLUME_MAX = SoundEffectVolume.HIGH;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MetronomePluginConfiguration.__clinitDone) return;
    MetronomePluginConfiguration.__clinitDone = true;
  }

  tickCount() {
    return 1;
  }

  tickVolume() {
    return SoundEffectVolume.MEDIUM_HIGH;
  }

  tockVolume() {
    return SoundEffectVolume.MUTED;
  }

}

