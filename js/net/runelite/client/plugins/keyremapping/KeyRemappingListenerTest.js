import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { InputEvent } from '../../../../../../tools/runtime/java/awt/event/InputEvent.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Client } from '../../../api/Client.js';
import { ModifierlessKeybind } from '../../config/ModifierlessKeybind.js';
import { lenient } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { KeyRemappingConfig } from './KeyRemappingConfig.js';
import { KeyRemappingListener } from './KeyRemappingListener.js';
import { KeyRemappingPlugin } from './KeyRemappingPlugin.js';

export class KeyRemappingListenerTest {
  keyRemappingListener;
  client;
  keyRemappingPlugin;
  keyRemappingConfig;

  static __fieldAnns = {
    keyRemappingListener: { type: "KeyRemappingListener", anns: ["Inject"], ctor: () => KeyRemappingListener },
    client: { type: "Client", anns: ["Mock","Bind"] },
    keyRemappingPlugin: { type: "KeyRemappingPlugin", anns: ["Mock","Bind"], ctor: () => KeyRemappingPlugin },
    keyRemappingConfig: { type: "KeyRemappingConfig", anns: ["Mock","Bind"], ctor: () => KeyRemappingConfig },
  };

  static __clinitDone = false;
  static __clinit() {
    if (KeyRemappingListenerTest.__clinitDone) return;
    KeyRemappingListenerTest.__clinitDone = true;
  }

  setUp() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.keyRemappingConfig.control()).thenReturn(new ModifierlessKeybind(KeyEvent.VK_UNDEFINED, InputEvent.CTRL_DOWN_MASK));
  }

  testTypingStateChange() {
    when(this.keyRemappingConfig.cameraRemap()).thenReturn(true);
    when(this.keyRemappingConfig.up()).thenReturn(new ModifierlessKeybind(KeyEvent.VK_W, 0));
    when(this.keyRemappingConfig.down()).thenReturn(new ModifierlessKeybind(KeyEvent.VK_S, 0));
    when(this.keyRemappingConfig.left()).thenReturn(new ModifierlessKeybind(KeyEvent.VK_A, 0));
    when(this.keyRemappingConfig.right()).thenReturn(new ModifierlessKeybind(KeyEvent.VK_D, 0));
    when(this.keyRemappingPlugin.chatboxFocused()).thenReturn(true);
    let event = mock((KeyEvent).class);
    when(event.getKeyChar()).thenReturn(100);
    when(event.getKeyCode()).thenReturn(KeyEvent.VK_D);
    when(event.getExtendedKeyCode()).thenReturn(KeyEvent.VK_D);
    this.keyRemappingListener.keyPressed(event);
    verify(event).setKeyCode(KeyEvent.VK_RIGHT);
    verify(event).setKeyChar(KeyEvent.CHAR_UNDEFINED);
    (event = mock((KeyEvent).class));
    when(event.getKeyChar()).thenReturn(100);
    lenient().when(event.getKeyCode()).thenReturn(KeyEvent.VK_UNDEFINED);
    this.keyRemappingListener.keyTyped(event);
    verify(event).consume();
    lenient().when(this.keyRemappingPlugin.isTyping()).thenReturn(true);
    (event = mock((KeyEvent).class));
    when(event.getKeyCode()).thenReturn(KeyEvent.VK_D);
    this.keyRemappingListener.keyReleased(event);
    verify(event).setKeyCode(KeyEvent.VK_RIGHT);
    verify(event).setKeyChar(KeyEvent.CHAR_UNDEFINED);
  }

  testSpaceRemap() {
    when(this.keyRemappingConfig.space()).thenReturn(new ModifierlessKeybind(KeyEvent.VK_NUMPAD1, 0));
    when(this.keyRemappingPlugin.chatboxFocused()).thenReturn(true);
    when(this.keyRemappingPlugin.isDialogOpen()).thenReturn(true);
    let event = mock((KeyEvent).class);
    when(event.getKeyChar()).thenReturn(49);
    when(event.getKeyCode()).thenReturn(KeyEvent.VK_NUMPAD1);
    when(event.getExtendedKeyCode()).thenReturn(KeyEvent.VK_NUMPAD1);
    this.keyRemappingListener.keyPressed(event);
    verify(event).setKeyCode(KeyEvent.VK_SPACE);
  }

  testControlRemap() {
    when(this.keyRemappingConfig.control()).thenReturn(new ModifierlessKeybind(KeyEvent.VK_NUMPAD1, 0));
    when(this.keyRemappingPlugin.chatboxFocused()).thenReturn(true);
    let event = mock((KeyEvent).class);
    when(event.getExtendedKeyCode()).thenReturn(KeyEvent.VK_NUMPAD1);
    this.keyRemappingListener.keyPressed(event);
    verify(event).setKeyCode(KeyEvent.VK_CONTROL);
  }

}

