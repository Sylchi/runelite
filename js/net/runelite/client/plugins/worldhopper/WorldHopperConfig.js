import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { SubscriptionFilterMode } from './SubscriptionFilterMode.js';
import { InputEvent } from '../../../../../../tools/runtime/java/awt/event/InputEvent.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { Config } from '../../config/Config.js';
import { Keybind } from '../../config/Keybind.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WorldHopperConfig extends Config {
  GROUP = "worldhopper";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldHopperConfig.__clinitDone) return;
    WorldHopperConfig.__clinitDone = true;
  }

  previousKey() {
    return new Keybind(KeyEvent.VK_LEFT, (InputEvent.CTRL_DOWN_MASK | InputEvent.SHIFT_DOWN_MASK));
  }

  nextKey() {
    return new Keybind(KeyEvent.VK_RIGHT, (InputEvent.CTRL_DOWN_MASK | InputEvent.SHIFT_DOWN_MASK));
  }

  quickhopOutOfDanger() {
    return true;
  }

  showSidebar() {
    return true;
  }

  ping() {
    return true;
  }

  showWorldHopMessage() {
    return true;
  }

  menuOption() {
    return true;
  }

  subscriptionFilter() {
    return SubscriptionFilterMode.BOTH;
  }

  regionFilter() {
    return Collections.emptySet();
  }

  worldTypeFilter() {
    return Collections.emptySet();
  }

  displayPing() {
    return false;
  }

}

