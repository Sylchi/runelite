import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DevToolsFrame } from './DevToolsFrame.js';

export class DevToolsButton extends JButton {
  active;

  static __fieldAnns = {
    active: { type: "boolean", anns: ["Getter"] },
  };

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(title) {
    super(title);
    addActionListener((ev) => this.setActive((!this.active)));
    this.setToolTipText(title);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DevToolsButton.__clinitDone) return;
    DevToolsButton.__clinitDone = true;
  }

  setActive(active) {
    (this.active = active);
    if (active)
    {
      setBackground(Color.GREEN);
    }
    else
    {
      setBackground(ColorScheme.DARKER_GRAY_COLOR);
    }
  }

  addFrame(frame) {
    frame.setDevToolsButton(this);
    addActionListener((ev) => {
      if (isActive())
      {
        frame.close();
      }
      else
      {
        frame.open();
      }
});
  }

}

