import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Runnable } from '../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { PluginPanel } from './PluginPanel.js';

export class NavigationButton {
  id;
  icon;
  tooltip = "";
  onClick;
  panel;
  priority = 0;
  popup;

  static __fieldAnns = {
    id: { type: "String", anns: ["Getter(AccessLevel.NONE)"], ctor: () => String },
    tooltip: { type: "String", anns: ["Builder.Default"], ctor: () => String },
  };

  static __clinitDone = false;
  static __clinit() {
    if (NavigationButton.__clinitDone) return;
    NavigationButton.__clinitDone = true;
  }

  getId() {
    if ((this.id != null))
    {
      return this.id;
    }
    if ((this.panel == null))
    {
      return null;
    }
    return this.panel.getClass().getName();
  }

}

