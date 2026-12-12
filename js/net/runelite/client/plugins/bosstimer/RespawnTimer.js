import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { Plugin } from '../Plugin.js';
import { Timer } from '../../ui/overlay/infobox/Timer.js';
import { Boss } from './Boss.js';

export class RespawnTimer extends Timer {
  boss;

  static __ctorParams = {
    3: [{ type: "Boss", ctor: () => Boss }, { type: "BufferedImage", ctor: () => BufferedImage }, { type: "Plugin", ctor: () => Plugin }],
  };

  constructor(boss, bossImage, plugin) {
    super(this.boss.getSpawnTime().toMillis(), ChronoUnit.MILLIS, bossImage, plugin);
    (this.boss = boss);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RespawnTimer.__clinitDone) return;
    RespawnTimer.__clinitDone = true;
  }

  getBoss() {
    return this.boss;
  }

}

