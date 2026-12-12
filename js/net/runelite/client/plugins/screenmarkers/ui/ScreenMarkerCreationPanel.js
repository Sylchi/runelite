import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { GridLayout } from '../../../../../../../tools/runtime/java/awt/GridLayout.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { JLabel } from '../../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ScreenMarkerPlugin } from '../ScreenMarkerPlugin.js';
import { ColorScheme } from '../../../ui/ColorScheme.js';
import { FontManager } from '../../../ui/FontManager.js';
import { JShadowedLabel } from '../../../ui/components/shadowlabel/JShadowedLabel.js';
import { ImageUtil } from '../../../util/ImageUtil.js';

export class ScreenMarkerCreationPanel extends JPanel {
  static __f_CONFIRM_ICON;
  static get CONFIRM_ICON() {
    ScreenMarkerCreationPanel.__clinit();
    return ScreenMarkerCreationPanel.__f_CONFIRM_ICON;
  }
  static set CONFIRM_ICON(v) { ScreenMarkerCreationPanel.__clinit(); ScreenMarkerCreationPanel.__f_CONFIRM_ICON = v; }
  static __f_CONFIRM_HOVER_ICON;
  static get CONFIRM_HOVER_ICON() {
    ScreenMarkerCreationPanel.__clinit();
    return ScreenMarkerCreationPanel.__f_CONFIRM_HOVER_ICON;
  }
  static set CONFIRM_HOVER_ICON(v) { ScreenMarkerCreationPanel.__clinit(); ScreenMarkerCreationPanel.__f_CONFIRM_HOVER_ICON = v; }
  static __f_CONFIRM_LOCKED_ICON;
  static get CONFIRM_LOCKED_ICON() {
    ScreenMarkerCreationPanel.__clinit();
    return ScreenMarkerCreationPanel.__f_CONFIRM_LOCKED_ICON;
  }
  static set CONFIRM_LOCKED_ICON(v) { ScreenMarkerCreationPanel.__clinit(); ScreenMarkerCreationPanel.__f_CONFIRM_LOCKED_ICON = v; }
  static __f_CANCEL_ICON;
  static get CANCEL_ICON() {
    ScreenMarkerCreationPanel.__clinit();
    return ScreenMarkerCreationPanel.__f_CANCEL_ICON;
  }
  static set CANCEL_ICON(v) { ScreenMarkerCreationPanel.__clinit(); ScreenMarkerCreationPanel.__f_CANCEL_ICON = v; }
  static __f_CANCEL_HOVER_ICON;
  static get CANCEL_HOVER_ICON() {
    ScreenMarkerCreationPanel.__clinit();
    return ScreenMarkerCreationPanel.__f_CANCEL_HOVER_ICON;
  }
  static set CANCEL_HOVER_ICON(v) { ScreenMarkerCreationPanel.__clinit(); ScreenMarkerCreationPanel.__f_CANCEL_HOVER_ICON = v; }
  instructionsLabel = new JShadowedLabel();
  confirmLabel = new JLabel();
  lockedConfirm = true;

  static __ctorParams = {
    1: [{ type: "ScreenMarkerPlugin", ctor: () => ScreenMarkerPlugin }],
  };

  constructor(plugin) {
    super(...arguments);
    setBackground(ColorScheme.DARKER_GRAY_COLOR);
    setBorder(new EmptyBorder(8, 8, 8, 8));
    setLayout(new BorderLayout());
    this.instructionsLabel.setFont(FontManager.getRunescapeSmallFont());
    this.instructionsLabel.setForeground(Color.WHITE);
    let actionsContainer = new JPanel(new GridLayout(1, 2, 8, 0));
    actionsContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.confirmLabel.setIcon(ScreenMarkerCreationPanel.CONFIRM_LOCKED_ICON);
    this.confirmLabel.setToolTipText("Confirm and save");
    this.confirmLabel.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      if ((!this.lockedConfirm))
      {
        plugin.finishCreation(false);
      }
}
mouseEntered(mouseEvent) {
      this.confirmLabel.setIcon((this.lockedConfirm ? ScreenMarkerCreationPanel.CONFIRM_LOCKED_ICON : ScreenMarkerCreationPanel.CONFIRM_HOVER_ICON));
}
mouseExited(mouseEvent) {
      this.confirmLabel.setIcon((this.lockedConfirm ? ScreenMarkerCreationPanel.CONFIRM_LOCKED_ICON : ScreenMarkerCreationPanel.CONFIRM_ICON));
}
 })());
    let cancelLabel = new JLabel(ScreenMarkerCreationPanel.CANCEL_ICON);
    cancelLabel.setToolTipText("Cancel");
    cancelLabel.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      plugin.finishCreation(true);
}
mouseEntered(mouseEvent) {
      cancelLabel.setIcon(ScreenMarkerCreationPanel.CANCEL_HOVER_ICON);
}
mouseExited(mouseEvent) {
      cancelLabel.setIcon(ScreenMarkerCreationPanel.CANCEL_ICON);
}
 })());
    actionsContainer.add(this.confirmLabel);
    actionsContainer.add(cancelLabel);
    add(this.instructionsLabel, BorderLayout.CENTER);
    add(actionsContainer, BorderLayout.EAST);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScreenMarkerCreationPanel.__clinitDone) return;
    ScreenMarkerCreationPanel.__clinitDone = true;
    (ScreenMarkerCreationPanel.CONFIRM_ICON = new ImageIcon(ImageUtil.loadImageResource((ScreenMarkerPlugin).class, "confirm_icon.png")));
    (ScreenMarkerCreationPanel.CANCEL_ICON = new ImageIcon(ImageUtil.loadImageResource((ScreenMarkerPlugin).class, "cancel_icon.png")));
    let confirmIcon = ImageUtil.bufferedImageFromImage(ScreenMarkerCreationPanel.CONFIRM_ICON.getImage());
    (ScreenMarkerCreationPanel.CONFIRM_HOVER_ICON = new ImageIcon(ImageUtil.alphaOffset(confirmIcon, 0.54)));
    (ScreenMarkerCreationPanel.CONFIRM_LOCKED_ICON = new ImageIcon(ImageUtil.grayscaleImage(confirmIcon)));
    (ScreenMarkerCreationPanel.CANCEL_HOVER_ICON = new ImageIcon(ImageUtil.alphaOffset(ImageUtil.bufferedImageFromImage(ScreenMarkerCreationPanel.CANCEL_ICON.getImage()), 0.6)));
  }

  unlockConfirm() {
    this.confirmLabel.setIcon(ScreenMarkerCreationPanel.CONFIRM_ICON);
    (this.lockedConfirm = false);
    this.instructionsLabel.setText("Confirm or cancel to finish.");
  }

  lockConfirm() {
    this.confirmLabel.setIcon(ScreenMarkerCreationPanel.CONFIRM_LOCKED_ICON);
    (this.lockedConfirm = true);
    this.instructionsLabel.setText("Drag in-game to draw");
  }

}

