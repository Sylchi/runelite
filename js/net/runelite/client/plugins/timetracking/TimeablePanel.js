import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TimeTrackingPlugin } from './TimeTrackingPlugin.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Constants } from '../../../api/Constants.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { ThinProgressBar } from '../../ui/components/ThinProgressBar.js';
import { JShadowedLabel } from '../../ui/components/shadowlabel/JShadowedLabel.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { SwingUtil } from '../../util/SwingUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TimeablePanel extends JPanel {
  static __f_NOTIFY_ICON_done = false;
  static get NOTIFY_ICON() {
    if (!TimeablePanel.__f_NOTIFY_ICON_done) { TimeablePanel.__f_NOTIFY_ICON_done = true; TimeablePanel.__f_NOTIFY_ICON = new ImageIcon(ImageUtil.loadImageResource((TimeTrackingPlugin).class, "notify_icon.png")); }
    return TimeablePanel.__f_NOTIFY_ICON;
  }
  static set NOTIFY_ICON(v) { TimeablePanel.__f_NOTIFY_ICON = v; TimeablePanel.__f_NOTIFY_ICON_done = true; }
  static __f_NOTIFY_SELECTED_ICON_done = false;
  static get NOTIFY_SELECTED_ICON() {
    if (!TimeablePanel.__f_NOTIFY_SELECTED_ICON_done) { TimeablePanel.__f_NOTIFY_SELECTED_ICON_done = true; TimeablePanel.__f_NOTIFY_SELECTED_ICON = new ImageIcon(ImageUtil.loadImageResource((TimeTrackingPlugin).class, "notify_selected_icon.png")); }
    return TimeablePanel.__f_NOTIFY_SELECTED_ICON;
  }
  static set NOTIFY_SELECTED_ICON(v) { TimeablePanel.__f_NOTIFY_SELECTED_ICON = v; TimeablePanel.__f_NOTIFY_SELECTED_ICON_done = true; }
  static __f_OVERLAY_ICON_BOUNDS;
  static get OVERLAY_ICON_BOUNDS() {
    TimeablePanel.__clinit();
    return TimeablePanel.__f_OVERLAY_ICON_BOUNDS;
  }
  static set OVERLAY_ICON_BOUNDS(v) { TimeablePanel.__clinit(); TimeablePanel.__f_OVERLAY_ICON_BOUNDS = v; }
  timeable;
  icon = new JLabel();
  overlayIcon = new JLabel();
  farmingContractIcon = new JLabel();
  notifyButton = new JToggleButton();
  estimate = new JLabel();
  progress = new ThinProgressBar();
  text;

  getTimeable() {
    return this.timeable;
  }

  setTimeable(v) {
    this.timeable = v;
  }

  getIcon() {
    return this.icon;
  }

  setIcon(v) {
    this.icon = v;
  }

  getOverlayIcon() {
    return this.overlayIcon;
  }

  setOverlayIcon(v) {
    this.overlayIcon = v;
  }

  getFarmingContractIcon() {
    return this.farmingContractIcon;
  }

  setFarmingContractIcon(v) {
    this.farmingContractIcon = v;
  }

  getNotifyButton() {
    return this.notifyButton;
  }

  setNotifyButton(v) {
    this.notifyButton = v;
  }

  getEstimate() {
    return this.estimate;
  }

  setEstimate(v) {
    this.estimate = v;
  }

  getProgress() {
    return this.progress;
  }

  setProgress(v) {
    this.progress = v;
  }

  getText() {
    return this.text;
  }

  setText(v) {
    this.text = v;
  }

  static __ctorParams = {
    3: [{ type: "T" }, { type: "String", ctor: () => String }, { type: "int" }],
  };

  constructor(timeable, title, maximumProgressValue) {
    super(...arguments);
    (this.timeable = timeable);
    setLayout(new BorderLayout());
    setBorder(new EmptyBorder(7, 0, 0, 0));
    let topContainer = new JPanel();
    topContainer.setBorder(new EmptyBorder(7, 7, 6, 0));
    topContainer.setLayout(new BorderLayout());
    topContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.icon.setMinimumSize(new Dimension(Constants.ITEM_SPRITE_WIDTH, Constants.ITEM_SPRITE_HEIGHT));
    this.overlayIcon.setMinimumSize(TimeablePanel.OVERLAY_ICON_BOUNDS.getSize());
    this.farmingContractIcon.setMinimumSize(new Dimension(Constants.ITEM_SPRITE_WIDTH, Constants.ITEM_SPRITE_HEIGHT));
    let infoPanel = new JPanel();
    infoPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    infoPanel.setLayout(new GridLayout(2, 1));
    infoPanel.setBorder(new EmptyBorder(4, 4, 4, 0));
    (this.text = new JShadowedLabel(title));
    this.text.setFont(FontManager.getRunescapeSmallFont());
    this.text.setForeground(Color.WHITE);
    this.estimate.setFont(FontManager.getRunescapeSmallFont());
    this.estimate.setForeground(Color.GRAY);
    infoPanel.add(this.text);
    infoPanel.add(this.estimate);
    this.notifyButton.setPreferredSize(new Dimension(30, 16));
    this.notifyButton.setBorder(new EmptyBorder(0, 0, 0, 10));
    this.notifyButton.setIcon(TimeablePanel.NOTIFY_ICON);
    this.notifyButton.setSelectedIcon(TimeablePanel.NOTIFY_SELECTED_ICON);
    SwingUtil.removeButtonDecorations(this.notifyButton);
    SwingUtil.addModalTooltip(this.notifyButton, "Disable notifications", "Enable notifications");
    let notifyPanel = new JPanel();
    notifyPanel.setLayout(new BorderLayout());
    notifyPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    notifyPanel.add(this.notifyButton, BorderLayout.CENTER);
    let iconPanel = new JPanel();
    iconPanel.setLayout(new BorderLayout());
    iconPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    iconPanel.add(notifyPanel, BorderLayout.EAST);
    iconPanel.add(this.farmingContractIcon, BorderLayout.WEST);
    let layeredIconPane = new JLayeredPane();
    layeredIconPane.setPreferredSize(new Dimension(Constants.ITEM_SPRITE_WIDTH, Constants.ITEM_SPRITE_HEIGHT));
    layeredIconPane.add(this.icon, 0);
    layeredIconPane.add(this.overlayIcon, 1);
    this.icon.setBounds(0, 0, Constants.ITEM_SPRITE_WIDTH, Constants.ITEM_SPRITE_HEIGHT);
    this.overlayIcon.setBounds(TimeablePanel.OVERLAY_ICON_BOUNDS);
    topContainer.add(iconPanel, BorderLayout.EAST);
    topContainer.add(layeredIconPane, BorderLayout.WEST);
    topContainer.add(infoPanel, BorderLayout.CENTER);
    this.progress.setValue(0);
    this.progress.setMaximumValue(maximumProgressValue);
    add(topContainer, BorderLayout.NORTH);
    add(this.progress, BorderLayout.SOUTH);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimeablePanel.__clinitDone) return;
    TimeablePanel.__clinitDone = true;
    let width = (Math.trunc((Constants.ITEM_SPRITE_WIDTH * 2) / 3));
    let height = (Math.trunc((Constants.ITEM_SPRITE_HEIGHT * 2) / 3));
    let x = (Constants.ITEM_SPRITE_WIDTH - width);
    let y = (Constants.ITEM_SPRITE_HEIGHT - height);
    (TimeablePanel.OVERLAY_ICON_BOUNDS = new Rectangle(x, y, width, height));
  }

  setOverlayIconImage(overlayImg) {
    if ((overlayImg == null))
    {
      this.overlayIcon.setIcon(null);
      return;
    }
    if (((TimeablePanel.OVERLAY_ICON_BOUNDS.width != overlayImg.getWidth()) || (TimeablePanel.OVERLAY_ICON_BOUNDS.height != overlayImg.getHeight())))
    {
      (overlayImg = ImageUtil.resizeImage(overlayImg, TimeablePanel.OVERLAY_ICON_BOUNDS.width, TimeablePanel.OVERLAY_ICON_BOUNDS.height));
    }
    this.overlayIcon.setIcon(new ImageIcon(overlayImg));
  }

}

