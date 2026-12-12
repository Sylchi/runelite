import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { KeyEvent } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { CopyOnWriteArrayList } from '../../../../../tools/runtime/java/util/concurrent/CopyOnWriteArrayList.js';
import { Client } from '../../api/Client.js';
import { GameState } from '../../api/GameState.js';
import { FocusChanged } from '../../api/events/FocusChanged.js';
import { EventBus } from '../eventbus/EventBus.js';
import { KeyListener } from './KeyListener.js';

export class KeyManager {
  client;
  keyListeners = new CopyOnWriteArrayList();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "EventBus", ctor: () => EventBus }],
  };

  constructor(client, eventBus) {
    (this.client = client);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (KeyManager.__clinitDone) return;
    KeyManager.__clinitDone = true;
  }

  registerKeyListener(keyListener) {
    if ((!this.keyListeners.contains(keyListener)))
    {
      KeyManager.log.debug("Registering key listener: {}", keyListener);
      this.keyListeners.add(keyListener);
    }
  }

  unregisterKeyListener(keyListener) {
    let unregistered = this.keyListeners.remove(keyListener);
    if (unregistered)
    {
      KeyManager.log.debug("Unregistered key listener: {}", keyListener);
    }
  }

  processKeyPressed(keyEvent) {
    if (keyEvent.isConsumed())
    {
      return;
    }
    for (const keyListener of this.keyListeners)
    {
      if ((!this.shouldProcess(keyListener)))
      {
        continue;
      }
      KeyManager.log.trace("Processing key pressed {} for key listener {}", keyEvent.paramString(), keyListener);
      keyListener.keyPressed(keyEvent);
      if (keyEvent.isConsumed())
      {
        KeyManager.log.debug("Consuming key pressed {} for key listener {}", keyEvent.paramString(), keyListener);
        break;
      }
    }
  }

  processKeyReleased(keyEvent) {
    if (keyEvent.isConsumed())
    {
      return;
    }
    for (const keyListener of this.keyListeners)
    {
      if ((!this.shouldProcess(keyListener)))
      {
        continue;
      }
      KeyManager.log.trace("Processing key released {} for key listener {}", keyEvent.paramString(), keyListener);
      keyListener.keyReleased(keyEvent);
      if (keyEvent.isConsumed())
      {
        KeyManager.log.debug("Consuming key released {} for listener {}", keyEvent.paramString(), keyListener);
        break;
      }
    }
  }

  processKeyTyped(keyEvent) {
    if (keyEvent.isConsumed())
    {
      return;
    }
    for (const keyListener of this.keyListeners)
    {
      if ((!this.shouldProcess(keyListener)))
      {
        continue;
      }
      KeyManager.log.trace("Processing key typed {} for key listener {}", keyEvent.paramString(), keyListener);
      keyListener.keyTyped(keyEvent);
      if (keyEvent.isConsumed())
      {
        KeyManager.log.debug("Consuming key typed {} for key listener {}", keyEvent.paramString(), keyListener);
        break;
      }
    }
  }

  shouldProcess(keyListener) {
    if ((this.client == null))
    {
      return true;
    }
    let gameState = this.client.getGameState();
    if (((gameState == GameState.LOGIN_SCREEN) || (gameState == GameState.LOGIN_SCREEN_AUTHENTICATOR)))
    {
      return keyListener.isEnabledOnLoginScreen();
    }
    return true;
  }

  onFocusChanged(event) {
    if ((!event.isFocused()))
    {
      for (const keyListener of this.keyListeners)
      {
        keyListener.focusLost();
      }
    }
  }

}

