import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { InputEvent } from '../../../../../../tools/runtime/java/awt/event/InputEvent.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Config } from '../../config/Config.js';
import { Keybind } from '../../config/Keybind.js';

export class BankConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BankConfig.__clinitDone) return;
    BankConfig.__clinitDone = true;
  }

  showGE() {
    return true;
  }

  showHA() {
    return false;
  }

  showExact() {
    return false;
  }

  rightClickBankInventory() {
    return false;
  }

  rightClickBankEquip() {
    return false;
  }

  rightClickBankLoot() {
    return false;
  }

  rightClickPlaceholders() {
    return false;
  }

  seedVaultValue() {
    return true;
  }

  bankPinKeyboard() {
    return false;
  }

  searchKeybind() {
    return new Keybind(KeyEvent.VK_F, InputEvent.CTRL_DOWN_MASK);
  }

  blockJagexAccountAd() {
    return false;
  }

}

