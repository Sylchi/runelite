import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class NpcAggroAreaConfig extends Config {
  CONFIG_GROUP = "npcUnaggroArea";
  CONFIG_CENTER1 = "center1";
  CONFIG_CENTER2 = "center2";
  CONFIG_LOCATION = "location";
  CONFIG_DURATION = "duration";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcAggroAreaConfig.__clinitDone) return;
    NpcAggroAreaConfig.__clinitDone = true;
  }

  alwaysActive() {
    return false;
  }

  npcNamePatterns() {
    return "";
  }

  showTimer() {
    return true;
  }

  showAreaLines() {
    return false;
  }

  aggroAreaColor() {
    return new Color(1694498560, true);
  }

  unaggroAreaColor() {
    return new Color(16776960);
  }

  notifyExpire() {
    return Notification.OFF;
  }

  hideIfOutOfCombat() {
    return false;
  }

  showOnSlayerTask() {
    return false;
  }

}

