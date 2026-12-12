import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Keybind } from './Keybind.js';
import { CTRL_DOWN_MASK } from '../../../../../tools/runtime/java/awt/event/InputEvent.js';
import { SHIFT_DOWN_MASK } from '../../../../../tools/runtime/java/awt/event/InputEvent.js';
import { KeyEvent } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { KEY_PRESSED } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { KEY_RELEASED } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { VK_CONTROL } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { VK_SHIFT } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { VK_UNDEFINED } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Assert } from '../../../../../tools/runtime/org/junit/Assert.js';
import { Mockito } from '../../../../../tools/runtime/org/mockito/Mockito.js';

export class KeybindTest {
  static __clinitDone = false;
  static __clinit() {
    if (KeybindTest.__clinitDone) return;
    KeybindTest.__clinitDone = true;
  }

  testModifierOnlyKeybindReleaseWithOtherModifierKeyHeldDown() {
    let keybind = new Keybind(VK_CONTROL, CTRL_DOWN_MASK);
    Assert.assertTrue(keybind.matches(this.createKeyEvent(KEY_PRESSED, CTRL_DOWN_MASK, VK_CONTROL)));
    Assert.assertFalse(keybind.matches(this.createKeyEvent(KEY_PRESSED, (SHIFT_DOWN_MASK | CTRL_DOWN_MASK), VK_SHIFT)));
    Assert.assertTrue(keybind.matches(this.createKeyEvent(KEY_RELEASED, SHIFT_DOWN_MASK, VK_CONTROL)));
    Assert.assertFalse(keybind.matches(this.createKeyEvent(KEY_RELEASED, 0, VK_SHIFT)));
  }

  testUnknownKey() {
    let keybind = new Keybind(VK_UNDEFINED, CTRL_DOWN_MASK);
    keybind.matches(this.createKeyEvent(KEY_RELEASED, 0, VK_UNDEFINED));
  }

  createKeyEvent(id, modifiersEx, extendedKeyCode) {
    let mock = Mockito.mock((KeyEvent).class);
    Mockito.when(mock.getExtendedKeyCode()).thenReturn(extendedKeyCode);
    Mockito.when(mock.getModifiersEx()).thenReturn(modifiersEx);
    Mockito.when(mock.getID()).thenReturn(id);
    return mock;
  }

}

