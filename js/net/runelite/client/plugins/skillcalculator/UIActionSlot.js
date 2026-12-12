import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ItemManager } from '../../game/ItemManager.js';
import { SkillAction } from './skills/SkillAction.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { JShadowedLabel } from '../../ui/components/shadowlabel/JShadowedLabel.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class UIActionSlot extends JPanel {
  static __f_GREEN_BORDER_done = false;
  static get GREEN_BORDER() {
    if (!UIActionSlot.__f_GREEN_BORDER_done) { UIActionSlot.__f_GREEN_BORDER_done = true; UIActionSlot.__f_GREEN_BORDER = new CompoundBorder(BorderFactory.createMatteBorder(0, 4, 0, 0, ColorScheme.PROGRESS_COMPLETE_COLOR.darker()), BorderFactory.createEmptyBorder(7, 12, 7, 7)); }
    return UIActionSlot.__f_GREEN_BORDER;
  }
  static set GREEN_BORDER(v) { UIActionSlot.__f_GREEN_BORDER = v; UIActionSlot.__f_GREEN_BORDER_done = true; }
  static __f_RED_BORDER_done = false;
  static get RED_BORDER() {
    if (!UIActionSlot.__f_RED_BORDER_done) { UIActionSlot.__f_RED_BORDER_done = true; UIActionSlot.__f_RED_BORDER = new CompoundBorder(BorderFactory.createMatteBorder(0, 4, 0, 0, ColorScheme.PROGRESS_ERROR_COLOR.darker()), BorderFactory.createEmptyBorder(7, 12, 7, 7)); }
    return UIActionSlot.__f_RED_BORDER;
  }
  static set RED_BORDER(v) { UIActionSlot.__f_RED_BORDER = v; UIActionSlot.__f_RED_BORDER_done = true; }
  static __f_ORANGE_BORDER_done = false;
  static get ORANGE_BORDER() {
    if (!UIActionSlot.__f_ORANGE_BORDER_done) { UIActionSlot.__f_ORANGE_BORDER_done = true; UIActionSlot.__f_ORANGE_BORDER = new CompoundBorder(BorderFactory.createMatteBorder(0, 4, 0, 0, ColorScheme.PROGRESS_INPROGRESS_COLOR.darker()), BorderFactory.createEmptyBorder(7, 12, 7, 7)); }
    return UIActionSlot.__f_ORANGE_BORDER;
  }
  static set ORANGE_BORDER(v) { UIActionSlot.__f_ORANGE_BORDER = v; UIActionSlot.__f_ORANGE_BORDER_done = true; }
  static __f_ICON_SIZE_done = false;
  static get ICON_SIZE() {
    if (!UIActionSlot.__f_ICON_SIZE_done) { UIActionSlot.__f_ICON_SIZE_done = true; UIActionSlot.__f_ICON_SIZE = new Dimension(32, 32); }
    return UIActionSlot.__f_ICON_SIZE;
  }
  static set ICON_SIZE(v) { UIActionSlot.__f_ICON_SIZE = v; UIActionSlot.__f_ICON_SIZE_done = true; }
  action;
  actionName;
  uiLabelActions;
  uiInfo;
  isAvailable;
  isSelected;
  isOverlapping;
  value_ = 0;

  static __fieldAnns = {
    action: { type: "SkillAction", anns: ["Getter(AccessLevel.PACKAGE)"] },
    actionName: { type: "String", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => String },
    isAvailable: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)"] },
    isSelected: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)"] },
    isOverlapping: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)"] },
    value_: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
  };

  static __ctorParams = {
    4: [{ type: "SkillAction" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "ItemManager", ctor: () => ItemManager }, { type: "JLabel", ctor: () => JLabel }],
  };

  constructor(action, clientThread, itemManager, uiIcon) {
    super(...arguments);
    (this.action = action);
    setLayout(new BorderLayout());
    setBorder(UIActionSlot.RED_BORDER);
    this.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    let hoverListener = new (class extends MouseAdapter { mouseEntered(mouseEvent) {
      if ((!this.isSelected))
      {
        this.setBackground(ColorScheme.DARKER_GRAY_HOVER_COLOR);
      }
}
mouseExited(mouseEvent) {
      if ((!this.isSelected))
      {
        this.updateBackground();
      }
}
 })();
    addMouseListener(hoverListener);
    uiIcon.setMinimumSize(UIActionSlot.ICON_SIZE);
    uiIcon.setMaximumSize(UIActionSlot.ICON_SIZE);
    uiIcon.setPreferredSize(UIActionSlot.ICON_SIZE);
    uiIcon.setHorizontalAlignment(JLabel.CENTER);
    (this.uiInfo = new JPanel(new GridLayout(2, 1)));
    this.uiInfo.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.uiInfo.setBorder(new EmptyBorder(0, 5, 0, 0));
    let uiLabelName = new JShadowedLabel();
    clientThread.invokeLater(() => {
      (this.actionName = action.getName(itemManager));
      SwingUtilities.invokeLater(() => uiLabelName.setText(this.actionName));
});
    uiLabelName.setForeground(Color.WHITE);
    (this.uiLabelActions = new JShadowedLabel("Unknown"));
    this.uiLabelActions.setFont(FontManager.getRunescapeSmallFont());
    this.uiLabelActions.setForeground(ColorScheme.LIGHT_GRAY_COLOR);
    this.uiInfo.add(uiLabelName);
    this.uiInfo.add(this.uiLabelActions);
    add(uiIcon, BorderLayout.LINE_START);
    add(this.uiInfo, BorderLayout.CENTER);
  }

  static __clinitDone = false;
  static __clinit() {
    if (UIActionSlot.__clinitDone) return;
    UIActionSlot.__clinitDone = true;
  }

  setSelected(selected) {
    (this.isSelected = selected);
    this.updateBackground();
  }

  setAvailable(available) {
    (this.isAvailable = available);
    this.updateBackground();
  }

  setOverlapping(overlapping) {
    (this.isOverlapping = overlapping);
    this.updateBackground();
  }

  setText(text) {
    this.uiLabelActions.setText(text);
  }

  updateBackground() {
    if (this.isAvailable)
    {
      this.setBorder(UIActionSlot.GREEN_BORDER);
    }
    else
    if (this.isOverlapping)
    {
      this.setBorder(UIActionSlot.ORANGE_BORDER);
    }
    else
    {
      this.setBorder(UIActionSlot.RED_BORDER);
    }
    this.setBackground((this.isSelected() ? ColorScheme.DARKER_GRAY_HOVER_COLOR.brighter() : ColorScheme.DARKER_GRAY_COLOR));
  }

  setBackground(color) {
    super.setBackground(color);
    if ((this.uiInfo != null))
    {
      this.uiInfo.setBackground(color);
    }
  }

}

