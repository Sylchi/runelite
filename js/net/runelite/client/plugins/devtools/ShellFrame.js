import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DevToolsFrame } from './DevToolsFrame.js';
import { RuneLite } from '../../RuneLite.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ShellPanel } from '../../../jshell/ShellPanel.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';

export class ShellFrame extends DevToolsFrame {
  shellPanel;

  static __ctorParams = {
    2: [{ type: "ClientThread", ctor: () => ClientThread }, { type: "ScheduledExecutorService" }],
  };

  constructor(clientThread, executor) {
    super(...arguments);
    (this.shellPanel = new (class extends ShellPanel { invokeOnClientThread(r) {
      clientThread.invoke(r);
}
 })(executor));
    setContentPane(this.shellPanel);
    setTitle("RuneLite Shell");
    pack();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ShellFrame.__clinitDone) return;
    ShellFrame.__clinitDone = true;
  }

  open() {
    this.shellPanel.switchContext(RuneLite.getInjector());
    super.open();
  }

  close() {
    super.close();
    this.shellPanel.freeContext();
  }

}

