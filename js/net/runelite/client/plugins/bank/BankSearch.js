import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Client } from '../../../api/Client.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { InputType } from '../../../api/vars/InputType.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ArrayUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';

export class BankSearch {
  client;
  clientThread;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }],
  };

  constructor(client, clientThread) {
    (this.client = client);
    (this.clientThread = clientThread);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BankSearch.__clinitDone) return;
    BankSearch.__clinitDone = true;
  }

  layoutBank() {
    let bankContainer = this.client.getWidget(InterfaceID.Bankmain.ITEMS);
    if ((bankContainer == null))
    {
      return;
    }
    let scriptArgs = bankContainer.getOnInvTransmitListener();
    if ((scriptArgs == null))
    {
      return;
    }
    this.client.runScript(scriptArgs);
  }

  initSearch() {
    this.clientThread.invoke(() => {
      let bankContainer = this.client.getWidget(InterfaceID.Bankmain.ITEMS);
      if (((bankContainer == null) || bankContainer.isHidden()))
      {
        return;
      }
      let bankBuildArgs = bankContainer.getOnInvTransmitListener();
      if ((bankBuildArgs == null))
      {
        return;
      }
      let searchToggleArgs = ArrayUtils.insert(1, bankBuildArgs, 1);
      (searchToggleArgs[0] = ScriptID.BANKMAIN_SEARCH_TOGGLE);
      this.reset(true);
      this.client.runScript(searchToggleArgs);
});
  }

  reset(closeChat) {
    this.clientThread.invoke(() => {
      if (closeChat)
      {
        this.client.runScript(ScriptID.MESSAGE_LAYER_CLOSE, 1, 1, 0);
      }
      else
      {
        this.client.setVarcIntValue(VarClientID.MESLAYERMODE, InputType.NONE.getType());
        this.client.setVarcStrValue(VarClientID.MESLAYERINPUT, "");
      }
      this.layoutBank();
});
  }

}

