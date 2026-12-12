import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { CONFIG_GROUP } from './RuneliteColorPicker.js';
import { ColorUtil } from '../../../util/ColorUtil.js';
import { Text } from '../../../util/Text.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class RecentColors {
  static __f_CONFIG_KEY_done = false;
  static get CONFIG_KEY() {
    if (!RecentColors.__f_CONFIG_KEY_done) { RecentColors.__f_CONFIG_KEY_done = true; RecentColors.__f_CONFIG_KEY = "recentColors"; }
    return RecentColors.__f_CONFIG_KEY;
  }
  static set CONFIG_KEY(v) { RecentColors.__f_CONFIG_KEY = v; RecentColors.__f_CONFIG_KEY_done = true; }
  static __f_MAX_done = false;
  static get MAX() {
    if (!RecentColors.__f_MAX_done) { RecentColors.__f_MAX_done = true; RecentColors.__f_MAX = 16; }
    return RecentColors.__f_MAX;
  }
  static set MAX(v) { RecentColors.__f_MAX = v; RecentColors.__f_MAX_done = true; }
  static __f_BOX_SIZE_done = false;
  static get BOX_SIZE() {
    if (!RecentColors.__f_BOX_SIZE_done) { RecentColors.__f_BOX_SIZE_done = true; RecentColors.__f_BOX_SIZE = 16; }
    return RecentColors.__f_BOX_SIZE;
  }
  static set BOX_SIZE(v) { RecentColors.__f_BOX_SIZE = v; RecentColors.__f_BOX_SIZE_done = true; }
  recentColors = EvictingQueue.create(RecentColors.MAX);
  configManager;

  static __ctorParams = {
    1: [{ type: "ConfigManager", ctor: () => ConfigManager }],
  };

  constructor(configManager) {
    (this.configManager = configManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RecentColors.__clinitDone) return;
    RecentColors.__clinitDone = true;
  }

  load() {
    let str = this.configManager.getConfiguration(CONFIG_GROUP, RecentColors.CONFIG_KEY);
    if ((str != null))
    {
      this.recentColors.addAll(Text.fromCSV(str));
    }
  }

  add(color) {
    if ((ColorUtil.fromString(color) == null))
    {
      return;
    }
    this.recentColors.remove(color);
    this.recentColors.add(color);
    this.configManager.setConfiguration(CONFIG_GROUP, RecentColors.CONFIG_KEY, Text.toCSV(this.recentColors));
  }

  build(consumer, alphaHidden) {
    this.load();
    let container = new JPanel(new GridBagLayout());
    let cx = new GridBagConstraints();
    (cx.insets = new Insets(0, 1, 4, 2));
    (cx.gridy = 0);
    (cx.gridx = 0);
    (cx.anchor = GridBagConstraints.WEST);
    for (const s of this.recentColors)
    {
      if ((cx.gridx == (Math.trunc(RecentColors.MAX / 2))))
      {
        (cx.gridy++);
        (cx.gridx = 0);
      }
      if ((container.getComponentCount() == (this.recentColors.size() - 1)))
      {
        (cx.weightx = 1);
        (cx.gridwidth = ((Math.trunc(RecentColors.MAX / 2)) - cx.gridx));
      }
      container.add(RecentColors.createBox(ColorUtil.fromString(s), consumer, alphaHidden), cx);
      (cx.gridx++);
    }
    return container;
  }

  static createBox(color, consumer, alphaHidden) {
    RecentColors.__clinit();
    let box = new JPanel();
    let hex = (alphaHidden ? ColorUtil.colorToHexCode(color) : ColorUtil.colorToAlphaHexCode(color));
    box.setBackground(color);
    box.setOpaque(true);
    box.setPreferredSize(new Dimension(RecentColors.BOX_SIZE, RecentColors.BOX_SIZE));
    box.setToolTipText(("#" + hex.toUpperCase()));
    box.addMouseListener(new (class extends MouseAdapter { mouseClicked(e) {
      consumer.accept(color);
}
 })());
    return box;
  }

}

