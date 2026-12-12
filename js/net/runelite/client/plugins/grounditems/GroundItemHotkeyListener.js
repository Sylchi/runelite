import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { HotkeyListener } from '../../util/HotkeyListener.js';
import { GroundItemsConfig } from './GroundItemsConfig.js';
import { GroundItemsPlugin } from './GroundItemsPlugin.js';

export class GroundItemHotkeyListener extends HotkeyListener {
  plugin;
  config;
  lastPress;

  static __ctorParams = {
    2: [{ type: "GroundItemsPlugin", ctor: () => GroundItemsPlugin }, { type: "GroundItemsConfig", ctor: () => GroundItemsConfig }],
  };

  constructor(plugin, config) {
    super(__mref(this.config, "hotkey"));
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GroundItemHotkeyListener.__clinitDone) return;
    GroundItemHotkeyListener.__clinitDone = true;
  }

  hotkeyPressed() {
    if (this.plugin.isHideAll())
    {
      this.plugin.setHideAll(false);
      this.plugin.setHotKeyPressed(true);
      (this.lastPress = null);
    }
    else
    if (((((this.lastPress != null) && (!this.plugin.isHotKeyPressed())) && (this.config.doubleTapDelay() > 0)) && (__cmp(Duration.between(this.lastPress, Instant.now()), Duration.ofMillis(this.config.doubleTapDelay())) < 0)))
    {
      this.plugin.setHideAll(true);
      (this.lastPress = null);
    }
    else
    {
      this.plugin.setHotKeyPressed(true);
      (this.lastPress = Instant.now());
    }
  }

  hotkeyReleased() {
    this.plugin.setHotKeyPressed(false);
    this.plugin.setTextBoxBounds(null);
    this.plugin.setHiddenBoxBounds(null);
    this.plugin.setHighlightBoxBounds(null);
  }

}

