import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { RuneliteColorPicker } from './RuneliteColorPicker.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Component } from '../../../../../../../tools/runtime/java/awt/Component.js';
import { Client } from '../../../../api/Client.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class ColorPickerManager {
  configManager;
  currentPicker;

  static __fieldAnns = {
    currentPicker: { type: "RuneliteColorPicker", anns: ["Setter(AccessLevel.PACKAGE)","Getter(AccessLevel.PACKAGE)"], ctor: () => RuneliteColorPicker },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ColorPickerManager.__clinitDone) return;
    ColorPickerManager.__clinitDone = true;
  }

  create(...__args) {
    if (__args.length === 4) {
      if (__args[1] instanceof Color && typeof __args[2] === 'string' && typeof __args[3] === 'boolean') return this.create$4(...__args);
      if (__args[0] instanceof Component && __args[1] instanceof Color && typeof __args[2] === 'string' && typeof __args[3] === 'boolean') return this.create$4(...__args);
      if (__args[1] instanceof Color && typeof __args[2] === 'string' && typeof __args[3] === 'boolean') return this.create$4(...__args);
    }
  }

  create$4(client, previousColor, title, alphaHidden) {
    return this.create(client, previousColor, title, alphaHidden);
  }

  create$4(owner, previousColor, title, alphaHidden) {
    return this.create(SwingUtilities.windowForComponent(owner), previousColor, title, alphaHidden);
  }

  create$4(owner, previousColor, title, alphaHidden) {
    if ((this.currentPicker != null))
    {
      this.currentPicker.dispatchEvent(new WindowEvent(this.currentPicker, WindowEvent.WINDOW_CLOSING));
    }
    (this.currentPicker = new RuneliteColorPicker(owner, previousColor, title, alphaHidden, this.configManager, this));
    if ((this.currentPicker.isAlwaysOnTopSupported() && (owner != null)))
    {
      this.currentPicker.setAlwaysOnTop(owner.isAlwaysOnTop());
    }
    return this.currentPicker;
  }

}

