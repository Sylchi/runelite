import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ConfigPanel } from './ConfigPanel.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { SwingUtil } from '../../util/SwingUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';

export class PluginToggleButton extends JToggleButton {
  static __f_ON_SWITCHER;
  static get ON_SWITCHER() {
    PluginToggleButton.__clinit();
    return PluginToggleButton.__f_ON_SWITCHER;
  }
  static set ON_SWITCHER(v) { PluginToggleButton.__clinit(); PluginToggleButton.__f_ON_SWITCHER = v; }
  static __f_OFF_SWITCHER;
  static get OFF_SWITCHER() {
    PluginToggleButton.__clinit();
    return PluginToggleButton.__f_OFF_SWITCHER;
  }
  static set OFF_SWITCHER(v) { PluginToggleButton.__clinit(); PluginToggleButton.__f_OFF_SWITCHER = v; }
  conflictString = "";

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(PluginToggleButton.OFF_SWITCHER);
    setSelectedIcon(PluginToggleButton.ON_SWITCHER);
    SwingUtil.removeButtonDecorations(this);
    setPreferredSize(new Dimension(25, 0));
    addItemListener((l) => this.updateTooltip());
    this.updateTooltip();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginToggleButton.__clinitDone) return;
    PluginToggleButton.__clinitDone = true;
    let onSwitcher = ImageUtil.loadImageResource((ConfigPanel).class, "switcher_on.png");
    (PluginToggleButton.ON_SWITCHER = new ImageIcon(onSwitcher));
    (PluginToggleButton.OFF_SWITCHER = new ImageIcon(ImageUtil.flipImage(ImageUtil.luminanceScale(ImageUtil.grayscaleImage(onSwitcher), 0.61), true, false)));
  }

  updateTooltip() {
    setToolTipText((isSelected() ? "Disable plugin" : ("<html>Enable plugin" + this.conflictString)));
  }

  setConflicts(conflicts) {
    if (((conflicts != null) && (!__isEmpty(conflicts))))
    {
      let sb = new StringBuilder("<br>Plugin conflicts: ");
      for (let i = 0; (i < (conflicts.size() - 2)); (i++))
      {
        sb.append(conflicts.get_(i));
        sb.append(", ");
      }
      if ((conflicts.size() >= 2))
      {
        sb.append(conflicts.get_((conflicts.size() - 2)));
        sb.append(" and ");
      }
      sb.append(conflicts.get_((conflicts.size() - 1)));
      (this.conflictString = sb.toString());
    }
    else
    {
      (this.conflictString = "");
    }
    this.updateTooltip();
  }

}

