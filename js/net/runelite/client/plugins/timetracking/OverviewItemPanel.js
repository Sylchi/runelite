import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TimeTrackingPlugin } from './TimeTrackingPlugin.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { BooleanSupplier } from '../../../../../../tools/runtime/java/util/function/BooleanSupplier.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Constants } from '../../../api/Constants.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { Tab } from './Tab.js';
import { TimeTrackingPanel } from './TimeTrackingPanel.js';

export class OverviewItemPanel extends JPanel {
  static __f_ARROW_RIGHT_ICON;
  static get ARROW_RIGHT_ICON() {
    OverviewItemPanel.__clinit();
    return OverviewItemPanel.__f_ARROW_RIGHT_ICON;
  }
  static set ARROW_RIGHT_ICON(v) { OverviewItemPanel.__clinit(); OverviewItemPanel.__f_ARROW_RIGHT_ICON = v; }
  static __f_HOVER_COLOR_done = false;
  static get HOVER_COLOR() {
    if (!OverviewItemPanel.__f_HOVER_COLOR_done) { OverviewItemPanel.__f_HOVER_COLOR_done = true; OverviewItemPanel.__f_HOVER_COLOR = ColorScheme.DARKER_GRAY_HOVER_COLOR; }
    return OverviewItemPanel.__f_HOVER_COLOR;
  }
  static set HOVER_COLOR(v) { OverviewItemPanel.__f_HOVER_COLOR = v; OverviewItemPanel.__f_HOVER_COLOR_done = true; }
  textContainer;
  statusLabel;
  arrowLabel;
  isSelectable;
  isHighlighted;

  static __ctorParams = {
    4: [{ type: "ItemManager", ctor: () => ItemManager }, { type: "TimeTrackingPanel", ctor: () => TimeTrackingPanel }, { type: "Tab", ctor: () => Tab }, { type: "String", ctor: () => String }],
    5: [{ type: "ItemManager", ctor: () => ItemManager }, { type: "Runnable", ctor: () => Runnable }, { type: "BooleanSupplier", ctor: () => BooleanSupplier }, { type: "int" }, { type: "String", ctor: () => String }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof ItemManager && __args[1] instanceof TimeTrackingPanel && __args[2] instanceof Tab && typeof __args[3] === 'string') {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof ItemManager && __args[1] instanceof Runnable && __args[2] instanceof BooleanSupplier && typeof __args[3] === 'number' && typeof __args[4] === 'string') {
      super(...__args);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(itemManager, pluginPanel, tab, title) {
    this.__ctor1(itemManager, () => pluginPanel.switchTab(tab), () => true, tab.getItemID(), title);
  }

  __ctor1(itemManager, onTabSwitched, isSelectable, iconItemID, title) {
    (this.isSelectable = isSelectable);
    setBackground(ColorScheme.DARKER_GRAY_COLOR);
    setLayout(new BorderLayout());
    setBorder(new EmptyBorder(7, 7, 7, 7));
    let iconLabel = new JLabel();
    iconLabel.setMinimumSize(new Dimension(Constants.ITEM_SPRITE_WIDTH, Constants.ITEM_SPRITE_HEIGHT));
    itemManager.getImage(iconItemID).addTo(iconLabel);
    add(iconLabel, BorderLayout.WEST);
    (this.textContainer = new JPanel());
    this.textContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.textContainer.setLayout(new GridLayout(2, 1));
    this.textContainer.setBorder(new EmptyBorder(5, 7, 5, 7));
    addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      onTabSwitched.run();
      this.setHighlighted(false);
}
mouseReleased(e) {
      this.setHighlighted(true);
}
mouseEntered(e) {
      this.setHighlighted(true);
}
mouseExited(e) {
      this.setHighlighted(false);
}
 })());
    let titleLabel = new JLabel(title);
    titleLabel.setForeground(Color.WHITE);
    titleLabel.setFont(FontManager.getRunescapeSmallFont());
    (this.statusLabel = new JLabel());
    this.statusLabel.setForeground(Color.GRAY);
    this.statusLabel.setFont(FontManager.getRunescapeSmallFont());
    this.textContainer.add(titleLabel);
    this.textContainer.add(this.statusLabel);
    add(this.textContainer, BorderLayout.CENTER);
    (this.arrowLabel = new JLabel(OverviewItemPanel.ARROW_RIGHT_ICON));
    this.arrowLabel.setVisible(isSelectable.getAsBoolean());
    add(this.arrowLabel, BorderLayout.EAST);
  }

  static __clinitDone = false;
  static __clinit() {
    if (OverviewItemPanel.__clinitDone) return;
    OverviewItemPanel.__clinitDone = true;
    (OverviewItemPanel.ARROW_RIGHT_ICON = new ImageIcon(ImageUtil.loadImageResource((TimeTrackingPlugin).class, "/util/arrow_right.png")));
  }

  updateStatus(text, color) {
    this.statusLabel.setText(text);
    this.statusLabel.setForeground(color);
    this.arrowLabel.setVisible(this.isSelectable.getAsBoolean());
    if ((this.isHighlighted && (!this.isSelectable.getAsBoolean())))
    {
      this.setHighlighted(false);
    }
  }

  setHighlighted(highlighted) {
    if ((highlighted && (!this.isSelectable.getAsBoolean())))
    {
      return;
    }
    setBackground((highlighted ? OverviewItemPanel.HOVER_COLOR : ColorScheme.DARKER_GRAY_COLOR));
    setCursor(new Cursor(((highlighted && (getMousePosition(true) != null)) ? Cursor.HAND_CURSOR : Cursor.DEFAULT_CURSOR)));
    this.textContainer.setBackground((highlighted ? OverviewItemPanel.HOVER_COLOR : ColorScheme.DARKER_GRAY_COLOR));
    (this.isHighlighted = highlighted);
  }

}

