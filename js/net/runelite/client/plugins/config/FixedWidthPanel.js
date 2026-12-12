import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { PluginPanel } from '../../ui/PluginPanel.js';

export class FixedWidthPanel extends JPanel {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FixedWidthPanel.__clinitDone) return;
    FixedWidthPanel.__clinitDone = true;
  }

  getPreferredSize() {
    return new Dimension(PluginPanel.PANEL_WIDTH, super.getPreferredSize().height);
  }

}

