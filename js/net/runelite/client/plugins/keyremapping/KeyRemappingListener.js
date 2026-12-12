import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { Client } from '../../../api/Client.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { KeyListener } from '../../input/KeyListener.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { KeyRemappingConfig } from './KeyRemappingConfig.js';
import { KeyRemappingPlugin } from './KeyRemappingPlugin.js';

export class KeyRemappingListener {
  plugin;
  config;
  client;
  clientThread;
  modified = new HashMap();
  blockedChars = new HashSet();

  static __fieldAnns = {
    plugin: { type: "KeyRemappingPlugin", anns: ["Inject"], ctor: () => KeyRemappingPlugin },
    config: { type: "KeyRemappingConfig", anns: ["Inject"], ctor: () => KeyRemappingConfig },
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
  };

  static __clinitDone = false;
  static __clinit() {
    if (KeyRemappingListener.__clinitDone) return;
    KeyRemappingListener.__clinitDone = true;
  }

  keyTyped(e) {
    let keyChar = e.getKeyChar();
    if ((((keyChar != KeyEvent.CHAR_UNDEFINED) && this.blockedChars.contains(keyChar)) && this.plugin.chatboxFocused()))
    {
      e.consume();
    }
  }

  keyPressed(e) {
    if ((!this.plugin.chatboxFocused()))
    {
      return;
    }
    if ((!this.plugin.isTyping()))
    {
      let mappedKeyCode = KeyEvent.VK_UNDEFINED;
      if (this.config.cameraRemap())
      {
        if (this.config.up().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_UP);
        }
        else
        if (this.config.down().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_DOWN);
        }
        else
        if (this.config.left().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_LEFT);
        }
        else
        if (this.config.right().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_RIGHT);
        }
      }
      if ((this.config.fkeyRemap() && (!this.plugin.isDialogOpen())))
      {
        if (this.config.f1().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_F1);
        }
        else
        if (this.config.f2().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_F2);
        }
        else
        if (this.config.f3().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_F3);
        }
        else
        if (this.config.f4().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_F4);
        }
        else
        if (this.config.f5().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_F5);
        }
        else
        if (this.config.f6().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_F6);
        }
        else
        if (this.config.f7().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_F7);
        }
        else
        if (this.config.f8().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_F8);
        }
        else
        if (this.config.f9().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_F9);
        }
        else
        if (this.config.f10().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_F10);
        }
        else
        if (this.config.f11().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_F11);
        }
        else
        if (this.config.f12().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_F12);
        }
        else
        if (this.config.esc().matches(e))
        {
          (mappedKeyCode = KeyEvent.VK_ESCAPE);
        }
      }
      if (((this.plugin.isDialogOpen() && (!this.plugin.isOptionsDialogOpen())) && this.config.space().matches(e)))
      {
        (mappedKeyCode = KeyEvent.VK_SPACE);
      }
      if (((!this.plugin.isOptionsDialogOpen()) && this.config.control().matches(e)))
      {
        (mappedKeyCode = KeyEvent.VK_CONTROL);
      }
      if (((mappedKeyCode != KeyEvent.VK_UNDEFINED) && (mappedKeyCode != e.getKeyCode())))
      {
        let keyChar = e.getKeyChar();
        this.modified.put(e.getKeyCode(), mappedKeyCode);
        e.setKeyCode(mappedKeyCode);
        e.setKeyChar(KeyEvent.CHAR_UNDEFINED);
        if ((keyChar != KeyEvent.CHAR_UNDEFINED))
        {
          this.blockedChars.add(keyChar);
        }
      }
      switch (e.getKeyCode()) {
        case KeyEvent.VK_ENTER:
        case KeyEvent.VK_SLASH:
        case KeyEvent.VK_COLON:
      }
    }
    else
    {
      switch (e.getKeyCode()) {
        case KeyEvent.VK_ESCAPE:
        case KeyEvent.VK_ENTER:
        case KeyEvent.VK_BACK_SPACE:
      }
    }
  }

  keyReleased(e) {
    let keyCode = e.getKeyCode();
    let keyChar = e.getKeyChar();
    if ((keyChar != KeyEvent.CHAR_UNDEFINED))
    {
      this.blockedChars.remove(keyChar);
    }
    let mappedKeyCode = this.modified.remove(keyCode);
    if ((mappedKeyCode != null))
    {
      e.setKeyCode(mappedKeyCode);
      e.setKeyChar(KeyEvent.CHAR_UNDEFINED);
    }
  }

}

