import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Client } from '../../../api/Client.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { InputType } from '../../../api/vars/InputType.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { KeyListener } from '../../input/KeyListener.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ChatCommandsConfig } from './ChatCommandsConfig.js';

export class ChatKeyboardListener {
  chatCommandsConfig;
  client;
  clientThread;

  static __fieldAnns = {
    chatCommandsConfig: { type: "ChatCommandsConfig", anns: ["Inject"], ctor: () => ChatCommandsConfig },
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ChatKeyboardListener.__clinitDone) return;
    ChatKeyboardListener.__clinitDone = true;
  }

  keyTyped(e) {
  }

  keyPressed(e) {
    if (this.chatCommandsConfig.clearSingleWord().matches(e))
    {
      let inputTye = this.client.getVarcIntValue(VarClientID.MESLAYERMODE);
      let input = ((inputTye == InputType.NONE.getType()) ? this.client.getVarcStrValue(VarClientID.CHATINPUT) : this.client.getVarcStrValue(VarClientID.MESLAYERINPUT));
      if ((input != null))
      {
        e.consume();
        while (input.endsWith(" "))
        {
          (input = input.substring(0, (input.length - 1)));
        }
        let idx = (input.lastIndexOf(32) + 1);
        let replacement = input.substring(0, idx);
        this.clientThread.invoke(() => this.applyText(inputTye, replacement));
      }
    }
    else
    if (this.chatCommandsConfig.clearChatBox().matches(e))
    {
      e.consume();
      let inputTye = this.client.getVarcIntValue(VarClientID.MESLAYERMODE);
      this.clientThread.invoke(() => this.applyText(inputTye, ""));
    }
  }

  applyText(inputType, replacement) {
    if ((inputType == InputType.NONE.getType()))
    {
      this.client.setVarcStrValue(VarClientID.CHATINPUT, replacement);
      this.client.runScript(ScriptID.CHAT_PROMPT_INIT);
    }
    else
    if ((inputType == InputType.PRIVATE_MESSAGE.getType()))
    {
      this.client.setVarcStrValue(VarClientID.MESLAYERINPUT, replacement);
      this.client.runScript(ScriptID.CHAT_TEXT_INPUT_REBUILD, "");
    }
  }

  keyReleased(e) {
  }

}

