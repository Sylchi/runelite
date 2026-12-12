import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { KeyRemappingConfig } from './KeyRemappingConfig.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { KeyManager } from '../../input/KeyManager.js';
import { Plugin } from '../Plugin.js';
import { JagexColors } from '../../ui/JagexColors.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { KeyRemappingListener } from './KeyRemappingListener.js';

export class KeyRemappingPlugin extends Plugin {
  static __f_PRESS_ENTER_TO_CHAT_done = false;
  static get PRESS_ENTER_TO_CHAT() {
    if (!KeyRemappingPlugin.__f_PRESS_ENTER_TO_CHAT_done) { KeyRemappingPlugin.__f_PRESS_ENTER_TO_CHAT_done = true; KeyRemappingPlugin.__f_PRESS_ENTER_TO_CHAT = "Press Enter to Chat..."; }
    return KeyRemappingPlugin.__f_PRESS_ENTER_TO_CHAT;
  }
  static set PRESS_ENTER_TO_CHAT(v) { KeyRemappingPlugin.__f_PRESS_ENTER_TO_CHAT = v; KeyRemappingPlugin.__f_PRESS_ENTER_TO_CHAT_done = true; }
  client;
  clientThread;
  keyManager;
  inputListener;
  typing;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
    inputListener: { type: "KeyRemappingListener", anns: ["Inject"], ctor: () => KeyRemappingListener },
    typing: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (KeyRemappingPlugin.__clinitDone) return;
    KeyRemappingPlugin.__clinitDone = true;
  }

  startUp() {
    (this.typing = false);
    this.keyManager.registerKeyListener(this.inputListener);
    this.clientThread.invoke(() => {
      if ((this.client.getGameState() == GameState.LOGGED_IN))
      {
        this.lockChat();
        this.client.setVarcStrValue(VarClientID.CHATINPUT, "");
      }
});
  }

  shutDown() {
    this.clientThread.invoke(() => {
      if ((this.client.getGameState() == GameState.LOGGED_IN))
      {
        this.unlockChat();
      }
});
    this.keyManager.unregisterKeyListener(this.inputListener);
  }

  getConfig(configManager) {
    return configManager.getConfig((KeyRemappingConfig).class);
  }

  chatboxFocused() {
    let chatboxParent = this.client.getWidget(InterfaceID.Chatbox.UNIVERSE);
    if (((chatboxParent == null) || (chatboxParent.getOnKeyListener() == null)))
    {
      return false;
    }
    let worldMapSearch = this.client.getWidget(InterfaceID.Worldmap.MAPLIST_DISPLAY);
    if (((worldMapSearch != null) && (this.client.getVarcIntValue(VarClientID.WORLDMAP_SEARCHING) == 1)))
    {
      return false;
    }
    let report = this.client.getWidget(InterfaceID.Reportabuse.UNIVERSE);
    if ((report != null))
    {
      return false;
    }
    let nameChangeMenu = this.client.getWidget(InterfaceID.DisplaynameMenu.ENTERNAME);
    if (((nameChangeMenu != null) && (this.client.getVarcIntValue(VarClientID.DISPLAYNAME_INPUT_LISTENING) == 1)))
    {
      return false;
    }
    if ((this.client.getFocusedInputFieldWidget() != null))
    {
      return false;
    }
    return true;
  }

  isDialogOpen() {
    return ((this.isHidden(InterfaceID.Chatbox.MES_LAYER_HIDE) || this.isHidden(InterfaceID.Chatbox.CHATDISPLAY)) || (!this.isHidden(InterfaceID.BankpinKeypad.UNIVERSE)));
  }

  isOptionsDialogOpen() {
    return (this.client.getWidget(InterfaceID.Chatmenu.OPTIONS) != null);
  }

  isHidden(component) {
    let w = this.client.getWidget(component);
    return ((w == null) || w.isSelfHidden());
  }

  onScriptCallbackEvent(scriptCallbackEvent) {
    switch (scriptCallbackEvent.getEventName()) {
      case "setChatboxInput":
      case "blockChatInput":
    }
  }

  lockChat() {
    let chatboxInput = this.client.getWidget(InterfaceID.Chatbox.INPUT);
    if ((chatboxInput != null))
    {
      this.setChatboxWidgetInput(chatboxInput, KeyRemappingPlugin.PRESS_ENTER_TO_CHAT);
    }
  }

  unlockChat() {
    let chatboxInput = this.client.getWidget(InterfaceID.Chatbox.INPUT);
    if ((chatboxInput != null))
    {
      if ((this.client.getGameState() == GameState.LOGGED_IN))
      {
        let isChatboxTransparent = (this.client.isResized() && (this.client.getVarbitValue(VarbitID.CHATBOX_TRANSPARENCY) == 1));
        let textColor = (isChatboxTransparent ? JagexColors.CHAT_TYPED_TEXT_TRANSPARENT_BACKGROUND : JagexColors.CHAT_TYPED_TEXT_OPAQUE_BACKGROUND);
        this.setChatboxWidgetInput(chatboxInput, ColorUtil.wrapWithColorTag((this.client.getVarcStrValue(VarClientID.CHATINPUT) + "*"), textColor));
      }
    }
  }

  setChatboxWidgetInput(widget, input) {
    let text = widget.getText();
    let idx = text.indexOf(58);
    if ((idx != (-1)))
    {
      let newText = ((text.substring(0, idx) + ": ") + input);
      widget.setText(newText);
    }
  }

}

