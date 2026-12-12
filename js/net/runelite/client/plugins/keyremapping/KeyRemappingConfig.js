import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { InputEvent } from '../../../../../../tools/runtime/java/awt/event/InputEvent.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Config } from '../../config/Config.js';
import { ModifierlessKeybind } from '../../config/ModifierlessKeybind.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class KeyRemappingConfig extends Config {
  cameraSection = "camera";
  fKeySection = "fKeys";

  static __fieldAnns = {
    cameraSection: { type: "String", anns: ["ConfigSection(name=Camera remapping,description=Settings for remapping the camera.,position=0)"], ctor: () => String },
    fKeySection: { type: "String", anns: ["ConfigSection(name=F-key remapping,description=Settings for remapping the F-keys.,position=1)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (KeyRemappingConfig.__clinitDone) return;
    KeyRemappingConfig.__clinitDone = true;
  }

  cameraRemap() {
    return true;
  }

  up() {
    return new ModifierlessKeybind(KeyEvent.VK_W, 0);
  }

  down() {
    return new ModifierlessKeybind(KeyEvent.VK_S, 0);
  }

  left() {
    return new ModifierlessKeybind(KeyEvent.VK_A, 0);
  }

  right() {
    return new ModifierlessKeybind(KeyEvent.VK_D, 0);
  }

  fkeyRemap() {
    return false;
  }

  f1() {
    return new ModifierlessKeybind(KeyEvent.VK_1, 0);
  }

  f2() {
    return new ModifierlessKeybind(KeyEvent.VK_2, 0);
  }

  f3() {
    return new ModifierlessKeybind(KeyEvent.VK_3, 0);
  }

  f4() {
    return new ModifierlessKeybind(KeyEvent.VK_4, 0);
  }

  f5() {
    return new ModifierlessKeybind(KeyEvent.VK_5, 0);
  }

  f6() {
    return new ModifierlessKeybind(KeyEvent.VK_6, 0);
  }

  f7() {
    return new ModifierlessKeybind(KeyEvent.VK_7, 0);
  }

  f8() {
    return new ModifierlessKeybind(KeyEvent.VK_8, 0);
  }

  f9() {
    return new ModifierlessKeybind(KeyEvent.VK_9, 0);
  }

  f10() {
    return new ModifierlessKeybind(KeyEvent.VK_0, 0);
  }

  f11() {
    return new ModifierlessKeybind(KeyEvent.VK_MINUS, 0);
  }

  f12() {
    return new ModifierlessKeybind(KeyEvent.VK_EQUALS, 0);
  }

  esc() {
    return new ModifierlessKeybind(KeyEvent.VK_ESCAPE, 0);
  }

  space() {
    return new ModifierlessKeybind(KeyEvent.VK_SPACE, 0);
  }

  control() {
    return new ModifierlessKeybind(KeyEvent.VK_UNDEFINED, InputEvent.CTRL_DOWN_MASK);
  }

}

