import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { JFrame } from '../../../../../../tools/runtime/javax/swing/JFrame.js';
import { ClientUI } from '../../ui/ClientUI.js';
import { DevToolsButton } from './DevToolsButton.js';

export class DevToolsFrame extends JFrame {
  devToolsButton;

  static __fieldAnns = {
    devToolsButton: { type: "DevToolsButton", anns: ["Setter(AccessLevel.PACKAGE)"], ctor: () => DevToolsButton },
  };

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setIconImages(Arrays.asList(ClientUI.ICON_128, ClientUI.ICON_16));
    setDefaultCloseOperation(JFrame.DO_NOTHING_ON_CLOSE);
    addWindowListener(new (class extends WindowAdapter { windowClosing(e) {
      this.close();
      this.devToolsButton.setActive(false);
}
 })());
  }

  static __clinitDone = false;
  static __clinit() {
    if (DevToolsFrame.__clinitDone) return;
    DevToolsFrame.__clinitDone = true;
  }

  open() {
    setVisible(true);
    toFront();
    repaint();
  }

  close() {
    setVisible(false);
  }

}

