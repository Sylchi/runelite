import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { JShadowedLabel } from '../../ui/components/shadowlabel/JShadowedLabel.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class UICombinedActionSlot extends JPanel {
  static __f_ICON_SIZE_done = false;
  static get ICON_SIZE() {
    if (!UICombinedActionSlot.__f_ICON_SIZE_done) { UICombinedActionSlot.__f_ICON_SIZE_done = true; UICombinedActionSlot.__f_ICON_SIZE = new Dimension(32, 32); }
    return UICombinedActionSlot.__f_ICON_SIZE;
  }
  static set ICON_SIZE(v) { UICombinedActionSlot.__f_ICON_SIZE = v; UICombinedActionSlot.__f_ICON_SIZE_done = true; }
  uiLabelActions;
  uiLabelTitle;

  static __ctorParams = {
    1: [{ type: "SpriteManager", ctor: () => SpriteManager }],
  };

  constructor(spriteManager) {
    super(...arguments);
    setLayout(new BorderLayout());
    setBackground(ColorScheme.DARKER_GRAY_COLOR);
    setBorder(BorderFactory.createEmptyBorder(7, 7, 7, 7));
    let uiIcon = new JLabel();
    uiIcon.setBorder(new EmptyBorder(0, 0, 0, 5));
    spriteManager.addSpriteTo(uiIcon, 582, 0);
    uiIcon.setMinimumSize(UICombinedActionSlot.ICON_SIZE);
    uiIcon.setMaximumSize(UICombinedActionSlot.ICON_SIZE);
    uiIcon.setPreferredSize(UICombinedActionSlot.ICON_SIZE);
    uiIcon.setHorizontalAlignment(JLabel.CENTER);
    add(uiIcon, BorderLayout.LINE_START);
    let uiInfo = new JPanel(new GridLayout(2, 1));
    uiInfo.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    (this.uiLabelTitle = new JShadowedLabel("No Action Selected"));
    this.uiLabelTitle.setForeground(Color.WHITE);
    (this.uiLabelActions = new JShadowedLabel("Shift-click to select multiple"));
    this.uiLabelActions.setFont(FontManager.getRunescapeSmallFont());
    this.uiLabelActions.setForeground(ColorScheme.LIGHT_GRAY_COLOR);
    uiInfo.add(this.uiLabelTitle);
    uiInfo.add(this.uiLabelActions);
    add(uiInfo, BorderLayout.CENTER);
  }

  static __clinitDone = false;
  static __clinit() {
    if (UICombinedActionSlot.__clinitDone) return;
    UICombinedActionSlot.__clinitDone = true;
  }

  setText(text) {
    this.uiLabelActions.setText(text);
  }

  setTitle(text) {
    this.uiLabelTitle.setText(text);
  }

}

