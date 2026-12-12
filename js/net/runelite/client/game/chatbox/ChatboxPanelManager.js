import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { InputType } from '../../../api/vars/InputType.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { KeyListener } from '../../input/KeyListener.js';
import { KeyManager } from '../../input/KeyManager.js';
import { MouseListener } from '../../input/MouseListener.js';
import { MouseManager } from '../../input/MouseManager.js';
import { MouseWheelListener } from '../../input/MouseWheelListener.js';
import { Exception } from '../../../../../../tools/runtime/java/lang/Exception.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ChatboxInput } from './ChatboxInput.js';

export class ChatboxPanelManager {
  client;
  clientThread;
  eventBus;
  keyManager;
  mouseManager;
  chatboxTextMenuInputProvider;
  chatboxTextInputProvider;
  currentInput = null;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    currentInput: { type: "ChatboxInput", anns: ["Getter"], ctor: () => ChatboxInput },
  };

  static __ctorParams = {
    7: [{ type: "EventBus", ctor: () => EventBus }, { type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "KeyManager", ctor: () => KeyManager }, { type: "MouseManager", ctor: () => MouseManager }, { type: "Provider" }, { type: "Provider" }],
  };

  constructor(eventBus, client, clientThread, keyManager, mouseManager, chatboxTextMenuInputProvider, chatboxTextInputProvider) {
    (this.client = client);
    (this.clientThread = clientThread);
    (this.eventBus = eventBus);
    (this.keyManager = keyManager);
    (this.mouseManager = mouseManager);
    (this.chatboxTextMenuInputProvider = chatboxTextMenuInputProvider);
    (this.chatboxTextInputProvider = chatboxTextInputProvider);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatboxPanelManager.__clinitDone) return;
    ChatboxPanelManager.__clinitDone = true;
  }

  close() {
    this.clientThread.invokeLater(__mref(this, "unsafeCloseInput"));
  }

  unsafeCloseInput() {
    this.client.runScript(ScriptID.MESSAGE_LAYER_CLOSE, 0, 1, 0);
    if ((this.currentInput != null))
    {
      this.killCurrentPanel();
    }
  }

  unsafeOpenInput(input) {
    this.client.runScript(ScriptID.MESSAGE_LAYER_OPEN, 0);
    this.eventBus.register(input);
    if ((input instanceof KeyListener))
    {
      this.keyManager.registerKeyListener(input);
    }
    if ((input instanceof MouseListener))
    {
      this.mouseManager.registerMouseListener(input);
    }
    if ((input instanceof MouseWheelListener))
    {
      this.mouseManager.registerMouseWheelListener(input);
    }
    if ((this.currentInput != null))
    {
      this.killCurrentPanel();
    }
    (this.currentInput = input);
    this.client.setVarcIntValue(VarClientID.MESLAYERMODE, InputType.RUNELITE_CHATBOX_PANEL.getType());
    this.client.getWidget(InterfaceID.Chatbox.MES_TEXT).setHidden(true);
    this.client.getWidget(InterfaceID.Chatbox.MES_TEXT2).setHidden(true);
    let c = this.getContainerWidget();
    c.deleteAllChildren();
    c.setOnDialogAbortListener((ev) => this.unsafeCloseInput());
    input.open();
  }

  openInput(input) {
    this.clientThread.invokeLater(() => this.unsafeOpenInput(input));
  }

  openTextMenuInput(title) {
    return this.chatboxTextMenuInputProvider.get_().title(title);
  }

  openTextInput(prompt) {
    return this.chatboxTextInputProvider.get_().prompt(prompt);
  }

  onScriptPreFired(ev) {
    if (((this.currentInput != null) && (ev.getScriptId() == ScriptID.MESSAGE_LAYER_CLOSE)))
    {
      this.killCurrentPanel();
    }
  }

  onGameStateChanged(ev) {
    if (((this.currentInput != null) && (ev.getGameState() == GameState.LOGIN_SCREEN)))
    {
      this.killCurrentPanel();
    }
  }

  killCurrentPanel() {
    try {
      this.currentInput.close();
    }
    catch (e)
    {
      ChatboxPanelManager.log.warn("Exception closing {}", this.currentInput.getClass(), e);
    }
    this.eventBus.unregister(this.currentInput);
    if ((this.currentInput instanceof KeyListener))
    {
      this.keyManager.unregisterKeyListener(this.currentInput);
    }
    if ((this.currentInput instanceof MouseListener))
    {
      this.mouseManager.unregisterMouseListener(this.currentInput);
    }
    if ((this.currentInput instanceof MouseWheelListener))
    {
      this.mouseManager.unregisterMouseWheelListener(this.currentInput);
    }
    (this.currentInput = null);
  }

  getContainerWidget() {
    return this.client.getWidget(InterfaceID.Chatbox.MES_LAYER);
  }

  shouldTakeInput() {
    let worldMapSearch = this.client.getWidget(InterfaceID.Worldmap.MAPLIST_DISPLAY);
    return ((worldMapSearch == null) || (this.client.getVarcIntValue(VarClientID.WORLDMAP_SEARCHING) != 1));
  }

}

