import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MetronomePluginConfiguration } from './MetronomePluginConfiguration.js';
import { Client } from '../../../api/Client.js';
import { Preferences } from '../../../api/Preferences.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { SoundEffectID } from '../../../api/gameval/SoundEffectID.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';

export class MetronomePlugin extends Plugin {
  client;
  config;
  tickCounter = 0;
  shouldTock = false;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "MetronomePluginConfiguration", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MetronomePlugin.__clinitDone) return;
    MetronomePlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((MetronomePluginConfiguration).class);
  }

  shutDown() {
    (this.tickCounter = 0);
    (this.shouldTock = false);
  }

  onGameTick(tick) {
    if ((this.config.tickCount() == 0))
    {
      return;
    }
    if ((((this.tickCounter++) % this.config.tickCount()) == 0))
    {
      let preferences = this.client.getPreferences();
      let previousVolume = preferences.getSoundEffectVolume();
      if ((this.shouldTock && (this.config.tockVolume() > 0)))
      {
        preferences.setSoundEffectVolume(this.config.tockVolume());
        this.client.playSoundEffect(SoundEffectID.GE_DOWN_AMOUNT, this.config.tockVolume());
      }
      else
      if ((this.config.tickVolume() > 0))
      {
        preferences.setSoundEffectVolume(this.config.tickVolume());
        this.client.playSoundEffect(SoundEffectID.GE_UP_AMOUNT, this.config.tickVolume());
      }
      preferences.setSoundEffectVolume(previousVolume);
      (this.shouldTock = (!this.shouldTock));
    }
  }

}

