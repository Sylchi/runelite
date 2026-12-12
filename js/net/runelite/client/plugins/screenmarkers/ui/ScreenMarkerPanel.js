import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { KeyEvent } from '../../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { JLabel } from '../../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ScreenMarkerOverlay } from '../ScreenMarkerOverlay.js';
import { ScreenMarkerPlugin } from '../ScreenMarkerPlugin.js';
import { ColorScheme } from '../../../ui/ColorScheme.js';
import { FontManager } from '../../../ui/FontManager.js';
import { FlatTextField } from '../../../ui/components/FlatTextField.js';
import { RuneliteColorPicker } from '../../../ui/components/colorpicker/RuneliteColorPicker.js';
import { ColorUtil } from '../../../util/ColorUtil.js';
import { ImageUtil } from '../../../util/ImageUtil.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';

export class ScreenMarkerPanel extends JPanel {
  static __f_DEFAULT_FILL_OPACITY_done = false;
  static get DEFAULT_FILL_OPACITY() {
    if (!ScreenMarkerPanel.__f_DEFAULT_FILL_OPACITY_done) { ScreenMarkerPanel.__f_DEFAULT_FILL_OPACITY_done = true; ScreenMarkerPanel.__f_DEFAULT_FILL_OPACITY = 75; }
    return ScreenMarkerPanel.__f_DEFAULT_FILL_OPACITY;
  }
  static set DEFAULT_FILL_OPACITY(v) { ScreenMarkerPanel.__f_DEFAULT_FILL_OPACITY = v; ScreenMarkerPanel.__f_DEFAULT_FILL_OPACITY_done = true; }
  static __f_NAME_BOTTOM_BORDER_done = false;
  static get NAME_BOTTOM_BORDER() {
    if (!ScreenMarkerPanel.__f_NAME_BOTTOM_BORDER_done) { ScreenMarkerPanel.__f_NAME_BOTTOM_BORDER_done = true; ScreenMarkerPanel.__f_NAME_BOTTOM_BORDER = new CompoundBorder(BorderFactory.createMatteBorder(0, 0, 1, 0, ColorScheme.DARK_GRAY_COLOR), BorderFactory.createLineBorder(ColorScheme.DARKER_GRAY_COLOR)); }
    return ScreenMarkerPanel.__f_NAME_BOTTOM_BORDER;
  }
  static set NAME_BOTTOM_BORDER(v) { ScreenMarkerPanel.__f_NAME_BOTTOM_BORDER = v; ScreenMarkerPanel.__f_NAME_BOTTOM_BORDER_done = true; }
  static __f_BORDER_COLOR_ICON;
  static get BORDER_COLOR_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_BORDER_COLOR_ICON;
  }
  static set BORDER_COLOR_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_BORDER_COLOR_ICON = v; }
  static __f_BORDER_COLOR_HOVER_ICON;
  static get BORDER_COLOR_HOVER_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_BORDER_COLOR_HOVER_ICON;
  }
  static set BORDER_COLOR_HOVER_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_BORDER_COLOR_HOVER_ICON = v; }
  static __f_NO_BORDER_COLOR_ICON;
  static get NO_BORDER_COLOR_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_NO_BORDER_COLOR_ICON;
  }
  static set NO_BORDER_COLOR_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_NO_BORDER_COLOR_ICON = v; }
  static __f_NO_BORDER_COLOR_HOVER_ICON;
  static get NO_BORDER_COLOR_HOVER_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_NO_BORDER_COLOR_HOVER_ICON;
  }
  static set NO_BORDER_COLOR_HOVER_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_NO_BORDER_COLOR_HOVER_ICON = v; }
  static __f_FILL_COLOR_ICON;
  static get FILL_COLOR_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_FILL_COLOR_ICON;
  }
  static set FILL_COLOR_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_FILL_COLOR_ICON = v; }
  static __f_FILL_COLOR_HOVER_ICON;
  static get FILL_COLOR_HOVER_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_FILL_COLOR_HOVER_ICON;
  }
  static set FILL_COLOR_HOVER_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_FILL_COLOR_HOVER_ICON = v; }
  static __f_NO_FILL_COLOR_ICON;
  static get NO_FILL_COLOR_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_NO_FILL_COLOR_ICON;
  }
  static set NO_FILL_COLOR_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_NO_FILL_COLOR_ICON = v; }
  static __f_NO_FILL_COLOR_HOVER_ICON;
  static get NO_FILL_COLOR_HOVER_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_NO_FILL_COLOR_HOVER_ICON;
  }
  static set NO_FILL_COLOR_HOVER_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_NO_FILL_COLOR_HOVER_ICON = v; }
  static __f_LABEL_ICON;
  static get LABEL_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_LABEL_ICON;
  }
  static set LABEL_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_LABEL_ICON = v; }
  static __f_LABEL_HOVER_ICON;
  static get LABEL_HOVER_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_LABEL_HOVER_ICON;
  }
  static set LABEL_HOVER_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_LABEL_HOVER_ICON = v; }
  static __f_NO_LABEL_ICON;
  static get NO_LABEL_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_NO_LABEL_ICON;
  }
  static set NO_LABEL_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_NO_LABEL_ICON = v; }
  static __f_NO_LABEL_HOVER_ICON;
  static get NO_LABEL_HOVER_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_NO_LABEL_HOVER_ICON;
  }
  static set NO_LABEL_HOVER_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_NO_LABEL_HOVER_ICON = v; }
  static __f_VISIBLE_ICON;
  static get VISIBLE_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_VISIBLE_ICON;
  }
  static set VISIBLE_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_VISIBLE_ICON = v; }
  static __f_VISIBLE_HOVER_ICON;
  static get VISIBLE_HOVER_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_VISIBLE_HOVER_ICON;
  }
  static set VISIBLE_HOVER_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_VISIBLE_HOVER_ICON = v; }
  static __f_INVISIBLE_ICON;
  static get INVISIBLE_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_INVISIBLE_ICON;
  }
  static set INVISIBLE_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_INVISIBLE_ICON = v; }
  static __f_INVISIBLE_HOVER_ICON;
  static get INVISIBLE_HOVER_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_INVISIBLE_HOVER_ICON;
  }
  static set INVISIBLE_HOVER_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_INVISIBLE_HOVER_ICON = v; }
  static __f_DELETE_ICON;
  static get DELETE_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_DELETE_ICON;
  }
  static set DELETE_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_DELETE_ICON = v; }
  static __f_DELETE_HOVER_ICON;
  static get DELETE_HOVER_ICON() {
    ScreenMarkerPanel.__clinit();
    return ScreenMarkerPanel.__f_DELETE_HOVER_ICON;
  }
  static set DELETE_HOVER_ICON(v) { ScreenMarkerPanel.__clinit(); ScreenMarkerPanel.__f_DELETE_HOVER_ICON = v; }
  plugin;
  marker;
  borderColorIndicator = new JLabel();
  fillColorIndicator = new JLabel();
  labelIndicator = new JLabel();
  visibilityLabel = new JLabel();
  deleteLabel = new JLabel();
  nameInput = new FlatTextField();
  save = new JLabel("Save");
  cancel = new JLabel("Cancel");
  rename = new JLabel("Rename");
  spinnerModel = new SpinnerNumberModel(5, 0, Integer.MAX_VALUE, 1);
  thicknessSpinner = new JSpinner(this.spinnerModel);
  visible;
  showLabel;

  static __ctorParams = {
    2: [{ type: "ScreenMarkerPlugin", ctor: () => ScreenMarkerPlugin }, { type: "ScreenMarkerOverlay", ctor: () => ScreenMarkerOverlay }],
  };

  constructor(plugin, marker) {
    super(...arguments);
    (this.plugin = plugin);
    (this.marker = marker);
    (this.visible = marker.getMarker().isVisible());
    (this.showLabel = marker.getMarker().isLabelled());
    setLayout(new BorderLayout());
    setBackground(ColorScheme.DARKER_GRAY_COLOR);
    let nameWrapper = new JPanel(new BorderLayout());
    nameWrapper.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    nameWrapper.setBorder(ScreenMarkerPanel.NAME_BOTTOM_BORDER);
    let nameActions = new JPanel(new BorderLayout(3, 0));
    nameActions.setBorder(new EmptyBorder(0, 0, 0, 8));
    nameActions.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.save.setVisible(false);
    this.save.setFont(FontManager.getRunescapeSmallFont());
    this.save.setForeground(ColorScheme.PROGRESS_COMPLETE_COLOR);
    this.save.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      this.save();
}
mouseEntered(mouseEvent) {
      this.save.setForeground(ColorScheme.PROGRESS_COMPLETE_COLOR.darker());
}
mouseExited(mouseEvent) {
      this.save.setForeground(ColorScheme.PROGRESS_COMPLETE_COLOR);
}
 })());
    this.cancel.setVisible(false);
    this.cancel.setFont(FontManager.getRunescapeSmallFont());
    this.cancel.setForeground(ColorScheme.PROGRESS_ERROR_COLOR);
    this.cancel.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      this.cancel();
}
mouseEntered(mouseEvent) {
      this.cancel.setForeground(ColorScheme.PROGRESS_ERROR_COLOR.darker());
}
mouseExited(mouseEvent) {
      this.cancel.setForeground(ColorScheme.PROGRESS_ERROR_COLOR);
}
 })());
    this.rename.setFont(FontManager.getRunescapeSmallFont());
    this.rename.setForeground(ColorScheme.LIGHT_GRAY_COLOR.darker());
    this.rename.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      this.nameInput.setEditable(true);
      this.updateNameActions(true);
}
mouseEntered(mouseEvent) {
      this.rename.setForeground(ColorScheme.LIGHT_GRAY_COLOR.darker().darker());
}
mouseExited(mouseEvent) {
      this.rename.setForeground(ColorScheme.LIGHT_GRAY_COLOR.darker());
}
 })());
    nameActions.add(this.save, BorderLayout.EAST);
    nameActions.add(this.cancel, BorderLayout.WEST);
    nameActions.add(this.rename, BorderLayout.CENTER);
    this.nameInput.setText(marker.getMarker().getName());
    this.nameInput.setBorder(null);
    this.nameInput.setEditable(false);
    this.nameInput.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.nameInput.setPreferredSize(new Dimension(0, 24));
    this.nameInput.getTextField().setForeground(Color.WHITE);
    this.nameInput.getTextField().setBorder(new EmptyBorder(0, 8, 0, 0));
    this.nameInput.addKeyListener(new (class extends KeyAdapter { keyPressed(e) {
      if ((e.getKeyCode() == KeyEvent.VK_ENTER))
      {
        this.save();
      }
      else
      if ((e.getKeyCode() == KeyEvent.VK_ESCAPE))
      {
        this.cancel();
      }
}
 })());
    this.nameInput.getTextField().addMouseListener(new (class extends MouseAdapter { mouseEntered(mouseEvent) {
      this.preview(true);
}
mouseExited(mouseEvent) {
      this.preview(false);
}
 })());
    nameWrapper.add(this.nameInput, BorderLayout.CENTER);
    nameWrapper.add(nameActions, BorderLayout.EAST);
    let bottomContainer = new JPanel(new BorderLayout());
    bottomContainer.setBorder(new EmptyBorder(8, 0, 8, 0));
    bottomContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    let leftActions = new JPanel(new FlowLayout(FlowLayout.LEFT, 8, 0));
    leftActions.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.borderColorIndicator.setToolTipText("Edit border color");
    this.borderColorIndicator.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      this.openBorderColorPicker();
}
mouseEntered(mouseEvent) {
      this.borderColorIndicator.setIcon(((marker.getMarker().getBorderThickness() == 0) ? ScreenMarkerPanel.NO_BORDER_COLOR_HOVER_ICON : ScreenMarkerPanel.BORDER_COLOR_HOVER_ICON));
}
mouseExited(mouseEvent) {
      this.borderColorIndicator.setIcon(((marker.getMarker().getBorderThickness() == 0) ? ScreenMarkerPanel.NO_BORDER_COLOR_ICON : ScreenMarkerPanel.BORDER_COLOR_ICON));
}
 })());
    this.fillColorIndicator.setToolTipText("Edit fill color");
    this.fillColorIndicator.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      this.openFillColorPicker();
}
mouseEntered(mouseEvent) {
      this.fillColorIndicator.setIcon(((marker.getMarker().getFill().getAlpha() == 0) ? ScreenMarkerPanel.NO_FILL_COLOR_HOVER_ICON : ScreenMarkerPanel.FILL_COLOR_HOVER_ICON));
}
mouseExited(mouseEvent) {
      this.fillColorIndicator.setIcon(((marker.getMarker().getFill().getAlpha() == 0) ? ScreenMarkerPanel.NO_FILL_COLOR_ICON : ScreenMarkerPanel.FILL_COLOR_ICON));
}
 })());
    this.thicknessSpinner.setValue(marker.getMarker().getBorderThickness());
    this.thicknessSpinner.setPreferredSize(new Dimension(50, 20));
    this.thicknessSpinner.addChangeListener((ce) => this.updateThickness(true));
    this.thicknessSpinner.setToolTipText("Border thickness");
    this.labelIndicator.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      this.toggleLabelling((!this.showLabel));
}
mouseEntered(mouseEvent) {
      this.labelIndicator.setIcon((this.showLabel ? ScreenMarkerPanel.LABEL_HOVER_ICON : ScreenMarkerPanel.NO_LABEL_HOVER_ICON));
}
mouseExited(mouseEvent) {
      this.labelIndicator.setIcon((this.showLabel ? ScreenMarkerPanel.LABEL_ICON : ScreenMarkerPanel.NO_LABEL_ICON));
}
 })());
    leftActions.add(this.borderColorIndicator);
    leftActions.add(this.fillColorIndicator);
    leftActions.add(this.labelIndicator);
    leftActions.add(this.thicknessSpinner);
    let rightActions = new JPanel(new FlowLayout(FlowLayout.RIGHT, 8, 0));
    rightActions.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.visibilityLabel.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      this.toggle((!this.visible));
}
mouseEntered(mouseEvent) {
      this.visibilityLabel.setIcon((this.visible ? ScreenMarkerPanel.VISIBLE_HOVER_ICON : ScreenMarkerPanel.INVISIBLE_HOVER_ICON));
}
mouseExited(mouseEvent) {
      this.updateVisibility();
}
 })());
    this.deleteLabel.setIcon(ScreenMarkerPanel.DELETE_ICON);
    this.deleteLabel.setToolTipText("Delete screen marker");
    this.deleteLabel.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      let confirm = JOptionPane.showConfirmDialog(ScreenMarkerPanel.this_, "Are you sure you want to permanently delete this screen marker?", "Warning", JOptionPane.OK_CANCEL_OPTION);
      if ((confirm == 0))
      {
        plugin.deleteMarker(marker);
      }
}
mouseEntered(mouseEvent) {
      this.deleteLabel.setIcon(ScreenMarkerPanel.DELETE_HOVER_ICON);
}
mouseExited(mouseEvent) {
      this.deleteLabel.setIcon(ScreenMarkerPanel.DELETE_ICON);
}
 })());
    rightActions.add(this.visibilityLabel);
    rightActions.add(this.deleteLabel);
    bottomContainer.add(leftActions, BorderLayout.WEST);
    bottomContainer.add(rightActions, BorderLayout.EAST);
    add(nameWrapper, BorderLayout.NORTH);
    add(bottomContainer, BorderLayout.CENTER);
    this.updateVisibility();
    this.updateFill();
    this.updateBorder();
    this.updateBorder();
    this.updateLabelling();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScreenMarkerPanel.__clinitDone) return;
    ScreenMarkerPanel.__clinitDone = true;
    let borderImg = ImageUtil.loadImageResource((ScreenMarkerPlugin).class, "border_color_icon.png");
    let borderImgHover = ImageUtil.luminanceOffset(borderImg, (-150));
    (ScreenMarkerPanel.BORDER_COLOR_ICON = new ImageIcon(borderImg));
    (ScreenMarkerPanel.BORDER_COLOR_HOVER_ICON = new ImageIcon(borderImgHover));
    (ScreenMarkerPanel.NO_BORDER_COLOR_ICON = new ImageIcon(borderImgHover));
    (ScreenMarkerPanel.NO_BORDER_COLOR_HOVER_ICON = new ImageIcon(ImageUtil.alphaOffset(borderImgHover, (-100))));
    let fillImg = ImageUtil.loadImageResource((ScreenMarkerPlugin).class, "fill_color_icon.png");
    let fillImgHover = ImageUtil.luminanceOffset(fillImg, (-150));
    (ScreenMarkerPanel.FILL_COLOR_ICON = new ImageIcon(fillImg));
    (ScreenMarkerPanel.FILL_COLOR_HOVER_ICON = new ImageIcon(fillImgHover));
    (ScreenMarkerPanel.NO_FILL_COLOR_ICON = new ImageIcon(fillImgHover));
    (ScreenMarkerPanel.NO_FILL_COLOR_HOVER_ICON = new ImageIcon(ImageUtil.alphaOffset(fillImgHover, (-100))));
    let labelImg = ImageUtil.loadImageResource((ScreenMarkerPlugin).class, "label_icon.png");
    let labelImgHover = ImageUtil.luminanceOffset(labelImg, (-150));
    (ScreenMarkerPanel.LABEL_ICON = new ImageIcon(labelImg));
    (ScreenMarkerPanel.LABEL_HOVER_ICON = new ImageIcon(labelImgHover));
    (ScreenMarkerPanel.NO_LABEL_ICON = new ImageIcon(labelImgHover));
    (ScreenMarkerPanel.NO_LABEL_HOVER_ICON = new ImageIcon(ImageUtil.alphaOffset(labelImgHover, (-100))));
    let visibleImg = ImageUtil.loadImageResource((ScreenMarkerPlugin).class, "visible_icon.png");
    (ScreenMarkerPanel.VISIBLE_ICON = new ImageIcon(visibleImg));
    (ScreenMarkerPanel.VISIBLE_HOVER_ICON = new ImageIcon(ImageUtil.alphaOffset(visibleImg, (-100))));
    let invisibleImg = ImageUtil.loadImageResource((ScreenMarkerPlugin).class, "invisible_icon.png");
    (ScreenMarkerPanel.INVISIBLE_ICON = new ImageIcon(invisibleImg));
    (ScreenMarkerPanel.INVISIBLE_HOVER_ICON = new ImageIcon(ImageUtil.alphaOffset(invisibleImg, (-100))));
    let deleteImg = ImageUtil.loadImageResource((ScreenMarkerPlugin).class, "delete_icon.png");
    (ScreenMarkerPanel.DELETE_ICON = new ImageIcon(deleteImg));
    (ScreenMarkerPanel.DELETE_HOVER_ICON = new ImageIcon(ImageUtil.alphaOffset(deleteImg, (-100))));
  }

  preview(on) {
    if (this.visible)
    {
      return;
    }
    this.marker.getMarker().setVisible(on);
  }

  toggle(on) {
    (this.visible = on);
    this.marker.getMarker().setVisible(this.visible);
    this.plugin.updateConfig();
    this.updateVisibility();
  }

  toggleLabelling(on) {
    (this.showLabel = on);
    this.marker.getMarker().setLabelled(this.showLabel);
    this.plugin.updateConfig();
    this.updateLabelling();
  }

  save() {
    this.marker.getMarker().setName(this.nameInput.getText());
    this.plugin.updateConfig();
    this.nameInput.setEditable(false);
    this.updateNameActions(false);
    requestFocusInWindow();
  }

  cancel() {
    this.nameInput.setEditable(false);
    this.nameInput.setText(this.marker.getMarker().getName());
    this.updateNameActions(false);
    requestFocusInWindow();
  }

  updateNameActions(saveAndCancel) {
    this.save.setVisible(saveAndCancel);
    this.cancel.setVisible(saveAndCancel);
    this.rename.setVisible((!saveAndCancel));
    if (saveAndCancel)
    {
      this.nameInput.getTextField().requestFocusInWindow();
      this.nameInput.getTextField().selectAll();
    }
  }

  updateThickness(save) {
    this.marker.getMarker().setBorderThickness(this.thicknessSpinner.getValue());
    this.updateBorder();
    if (save)
    {
      this.plugin.updateConfig();
    }
  }

  updateVisibility() {
    this.visibilityLabel.setIcon((this.visible ? ScreenMarkerPanel.VISIBLE_ICON : ScreenMarkerPanel.INVISIBLE_ICON));
    this.visibilityLabel.setToolTipText((this.visible ? "Hide screen marker" : "Show screen marker"));
  }

  updateLabelling() {
    this.labelIndicator.setIcon((this.showLabel ? ScreenMarkerPanel.LABEL_ICON : ScreenMarkerPanel.NO_LABEL_ICON));
    this.labelIndicator.setToolTipText((this.showLabel ? "Hide label" : "Show label"));
  }

  updateFill() {
    let isFullyTransparent = (this.marker.getMarker().getFill().getAlpha() == 0);
    if (isFullyTransparent)
    {
      this.fillColorIndicator.setBorder(null);
    }
    else
    {
      let color = this.marker.getMarker().getFill();
      let fullColor = new Color(color.getRed(), color.getGreen(), color.getBlue());
      this.fillColorIndicator.setBorder(new MatteBorder(0, 0, 3, 0, fullColor));
    }
    this.fillColorIndicator.setIcon((isFullyTransparent ? ScreenMarkerPanel.NO_FILL_COLOR_ICON : ScreenMarkerPanel.FILL_COLOR_ICON));
  }

  updateBorder() {
    if ((this.marker.getMarker().getBorderThickness() == 0))
    {
      this.borderColorIndicator.setBorder(null);
    }
    else
    {
      let color = this.marker.getMarker().getColor();
      this.borderColorIndicator.setBorder(new MatteBorder(0, 0, 3, 0, color));
    }
    this.borderColorIndicator.setIcon(((this.marker.getMarker().getBorderThickness() == 0) ? ScreenMarkerPanel.NO_BORDER_COLOR_ICON : ScreenMarkerPanel.BORDER_COLOR_ICON));
  }

  openFillColorPicker() {
    let fillColor = this.marker.getMarker().getFill();
    let colorPicker = this.plugin.getColorPickerManager().create(this, ((fillColor.getAlpha() == 0) ? ColorUtil.colorWithAlpha(fillColor, ScreenMarkerPanel.DEFAULT_FILL_OPACITY) : fillColor), (this.marker.getMarker().getName() + " Fill"), false);
    colorPicker.setLocationRelativeTo(this);
    colorPicker.setOnColorChange((c) => {
      this.marker.getMarker().setFill(c);
      this.updateFill();
});
    colorPicker.setOnClose((c) => this.plugin.updateConfig());
    colorPicker.setVisible(true);
  }

  openBorderColorPicker() {
    let colorPicker = this.plugin.getColorPickerManager().create(this, this.marker.getMarker().getColor(), (this.marker.getMarker().getName() + " Border"), false);
    colorPicker.setLocationRelativeTo(this);
    colorPicker.setOnColorChange((c) => {
      this.marker.getMarker().setColor(c);
      this.updateBorder();
});
    colorPicker.setOnClose((c) => this.plugin.updateConfig());
    colorPicker.setVisible(true);
  }

}

