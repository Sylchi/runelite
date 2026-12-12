import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { Component } from '../../../../../tools/runtime/java/awt/Component.js';
import { JPanel } from '../../../../../tools/runtime/javax/swing/JPanel.js';
import { Constants } from '../../api/Constants.js';

export class ClientPanel extends JPanel {
  static __ctorParams = {
    1: [{ type: "Component", ctor: () => Component }],
  };

  constructor(client) {
    super(...arguments);
    setSize(Constants.GAME_FIXED_SIZE);
    setMinimumSize(Constants.GAME_FIXED_SIZE);
    setPreferredSize(Constants.GAME_FIXED_SIZE);
    setLayout(new BorderLayout());
    setBackground(Color.black);
    if ((client == null))
    {
      return;
    }
    add(client, BorderLayout.CENTER);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClientPanel.__clinitDone) return;
    ClientPanel.__clinitDone = true;
  }

}

