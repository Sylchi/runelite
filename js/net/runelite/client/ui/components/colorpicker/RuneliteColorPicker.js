import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ColorPanel } from './ColorPanel.js';
import { ColorValuePanel } from './ColorValuePanel.js';
import { HuePanel } from './HuePanel.js';
import { PreviewPanel } from './PreviewPanel.js';
import { RecentColors } from './RecentColors.js';
import { Strings } from '../../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Component } from '../../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../../tools/runtime/java/awt/GridLayout.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { KeyEvent } from '../../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { Objects } from '../../../../../../../tools/runtime/java/util/Objects.js';
import { JDialog } from '../../../../../../../tools/runtime/javax/swing/JDialog.js';
import { JFrame } from '../../../../../../../tools/runtime/javax/swing/JFrame.js';
import { JLabel } from '../../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { ClientUI } from '../../ClientUI.js';
import { ColorScheme } from '../../ColorScheme.js';
import { ColorUtil } from '../../../util/ColorUtil.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { ColorPickerManager } from './ColorPickerManager.js';

export class RuneliteColorPicker extends JDialog {
  static __f_CONFIG_GROUP_done = false;
  static get CONFIG_GROUP() {
    if (!RuneliteColorPicker.__f_CONFIG_GROUP_done) { RuneliteColorPicker.__f_CONFIG_GROUP_done = true; RuneliteColorPicker.__f_CONFIG_GROUP = "colorpicker"; }
    return RuneliteColorPicker.__f_CONFIG_GROUP;
  }
  static set CONFIG_GROUP(v) { RuneliteColorPicker.__f_CONFIG_GROUP = v; RuneliteColorPicker.__f_CONFIG_GROUP_done = true; }
  static __f_FRAME_WIDTH_done = false;
  static get FRAME_WIDTH() {
    if (!RuneliteColorPicker.__f_FRAME_WIDTH_done) { RuneliteColorPicker.__f_FRAME_WIDTH_done = true; RuneliteColorPicker.__f_FRAME_WIDTH = 410; }
    return RuneliteColorPicker.__f_FRAME_WIDTH;
  }
  static set FRAME_WIDTH(v) { RuneliteColorPicker.__f_FRAME_WIDTH = v; RuneliteColorPicker.__f_FRAME_WIDTH_done = true; }
  static __f_FRAME_HEIGHT_done = false;
  static get FRAME_HEIGHT() {
    if (!RuneliteColorPicker.__f_FRAME_HEIGHT_done) { RuneliteColorPicker.__f_FRAME_HEIGHT_done = true; RuneliteColorPicker.__f_FRAME_HEIGHT = 380; }
    return RuneliteColorPicker.__f_FRAME_HEIGHT;
  }
  static set FRAME_HEIGHT(v) { RuneliteColorPicker.__f_FRAME_HEIGHT = v; RuneliteColorPicker.__f_FRAME_HEIGHT_done = true; }
  static __f_TONE_PANEL_SIZE_done = false;
  static get TONE_PANEL_SIZE() {
    if (!RuneliteColorPicker.__f_TONE_PANEL_SIZE_done) { RuneliteColorPicker.__f_TONE_PANEL_SIZE_done = true; RuneliteColorPicker.__f_TONE_PANEL_SIZE = 160; }
    return RuneliteColorPicker.__f_TONE_PANEL_SIZE;
  }
  static set TONE_PANEL_SIZE(v) { RuneliteColorPicker.__f_TONE_PANEL_SIZE = v; RuneliteColorPicker.__f_TONE_PANEL_SIZE_done = true; }
  static __f_BLANK_HEX_done = false;
  static get BLANK_HEX() {
    if (!RuneliteColorPicker.__f_BLANK_HEX_done) { RuneliteColorPicker.__f_BLANK_HEX_done = true; RuneliteColorPicker.__f_BLANK_HEX = "#000"; }
    return RuneliteColorPicker.__f_BLANK_HEX;
  }
  static set BLANK_HEX(v) { RuneliteColorPicker.__f_BLANK_HEX = v; RuneliteColorPicker.__f_BLANK_HEX_done = true; }
  colorPanel = new ColorPanel(RuneliteColorPicker.TONE_PANEL_SIZE);
  huePanel = new HuePanel(RuneliteColorPicker.TONE_PANEL_SIZE);
  afterPanel = new PreviewPanel();
  redSlider = new ColorValuePanel("Red");
  greenSlider = new ColorValuePanel("Green");
  blueSlider = new ColorValuePanel("Blue");
  alphaSlider = new ColorValuePanel("Opacity");
  hexInput = new JTextField();
  alphaHidden;
  selectedColor;
  onColorChange;
  onClose;

  static __fieldAnns = {
    selectedColor: { type: "Color", anns: ["Getter"], ctor: () => Color },
    onColorChange: { type: "Consumer", anns: ["Setter"] },
    onClose: { type: "Consumer", anns: ["Setter"] },
  };

  static __ctorParams = {
    6: [{ type: "Window" }, { type: "Color", ctor: () => Color }, { type: "String", ctor: () => String }, { type: "boolean" }, { type: "ConfigManager", ctor: () => ConfigManager }, { type: "ColorPickerManager", ctor: () => ColorPickerManager }],
  };

  constructor(parent, previousColor, title, alphaHidden, configManager, colorPickerManager) {
    super(parent, ("RuneLite Color Picker - " + title), ModalityType.MODELESS);
    (this.selectedColor = previousColor);
    (this.alphaHidden = alphaHidden);
    let recentColors = new RecentColors(configManager);
    setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
    setResizable(false);
    setSize(RuneliteColorPicker.FRAME_WIDTH, RuneliteColorPicker.FRAME_HEIGHT);
    setDefaultCloseOperation(DISPOSE_ON_CLOSE);
    setIconImages(Arrays.asList(ClientUI.ICON_128, ClientUI.ICON_16));
    let content = new JPanel(new BorderLayout());
    content.setBorder(new EmptyBorder(15, 15, 15, 15));
    let colorSelection = new JPanel(new BorderLayout(15, 0));
    let leftPanel = new JPanel(new BorderLayout(15, 0));
    leftPanel.add(this.huePanel, BorderLayout.WEST);
    leftPanel.add(this.colorPanel, BorderLayout.CENTER);
    let rightPanel = new JPanel();
    rightPanel.setLayout(new GridBagLayout());
    let cx = new GridBagConstraints();
    (cx.insets = new Insets(0, 0, 0, 0));
    let old = new JLabel("Previous");
    old.setHorizontalAlignment(JLabel.CENTER);
    let next = new JLabel(" Current ");
    next.setHorizontalAlignment(JLabel.CENTER);
    let beforePanel = new PreviewPanel();
    beforePanel.setColor(previousColor);
    this.afterPanel.setColor(previousColor);
    let hexContainer = new JPanel(new GridBagLayout());
    let hexLabel = new JLabel("#");
    this.hexInput.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    let label = new JLabel("Hex color");
    label.setVerticalAlignment(JLabel.BOTTOM);
    (cx.weightx = 0);
    (cx.fill = GridBagConstraints.BOTH);
    (cx.insets = new Insets(0, 1, 0, 1));
    hexContainer.add(hexLabel, cx);
    (cx.weightx = 1);
    (cx.fill = GridBagConstraints.HORIZONTAL);
    (cx.gridwidth = GridBagConstraints.REMAINDER);
    hexContainer.add(this.hexInput, cx);
    (cx.fill = GridBagConstraints.BOTH);
    (cx.weightx = 1);
    (cx.weighty = 1);
    (cx.gridy = 0);
    (cx.gridx = 0);
    let recentColorsContainer = recentColors.build((c) => {
      if ((!alphaHidden))
      {
        this.alphaSlider.update(c.getAlpha());
      }
      this.colorChange(c);
      this.updatePanels();
}, alphaHidden);
    rightPanel.add(recentColorsContainer, cx);
    (cx.gridwidth = GridBagConstraints.RELATIVE);
    (cx.gridy++);
    rightPanel.add(old, cx);
    (cx.gridx++);
    rightPanel.add(next, cx);
    (cx.gridx = 0);
    (cx.gridy++);
    (cx.gridwidth = GridBagConstraints.RELATIVE);
    (cx.fill = GridBagConstraints.BOTH);
    rightPanel.add(beforePanel, cx);
    (cx.gridx++);
    rightPanel.add(this.afterPanel, cx);
    (cx.gridwidth = GridBagConstraints.REMAINDER);
    (cx.gridx = 0);
    (cx.gridy++);
    rightPanel.add(label, cx);
    (cx.gridy++);
    (cx.fill = GridBagConstraints.HORIZONTAL);
    rightPanel.add(hexContainer, cx);
    let slidersContainer = new JPanel(new GridLayout(4, 1, 0, 10));
    slidersContainer.setBorder(new EmptyBorder(15, 0, 0, 0));
    slidersContainer.add(this.redSlider);
    slidersContainer.add(this.greenSlider);
    slidersContainer.add(this.blueSlider);
    slidersContainer.add(this.alphaSlider);
    if (alphaHidden)
    {
      this.alphaSlider.setVisible(false);
      setSize(RuneliteColorPicker.FRAME_WIDTH, (RuneliteColorPicker.FRAME_HEIGHT - 40));
    }
    colorSelection.add(leftPanel, BorderLayout.WEST);
    colorSelection.add(rightPanel, BorderLayout.CENTER);
    colorSelection.add(slidersContainer, BorderLayout.SOUTH);
    content.add(colorSelection, BorderLayout.NORTH);
    setContentPane(content);
    beforePanel.addMouseListener(new (class extends MouseAdapter { mousePressed(e) {
      if ((!alphaHidden))
      {
        this.alphaSlider.update(beforePanel.getColor().getAlpha());
      }
      this.colorChange(beforePanel.getColor());
      this.updatePanels();
}
 })());
    this.huePanel.setOnColorChange((y) => {
      this.colorPanel.setBaseColor(y);
      this.updateText();
});
    this.colorPanel.setOnColorChange(__mref(this, "colorChange"));
    this.hexInput.getDocument().setDocumentFilter(new (class extends DocumentFilter { replace(fb, offset, length, str, attrs) {
      (str = str.replaceAll("#|0x", ""));
      let text = RuneliteColorPicker.getReplacedText(fb, offset, length, str);
      if ((!ColorUtil.isHex(text)))
      {
        Toolkit.getDefaultToolkit().beep();
        return;
      }
      super.replace(fb, offset, length, str, attrs);
}
 })());
    this.hexInput.addFocusListener(new (class extends FocusAdapter { focusLost(e) {
      this.updateHex();
}
 })());
    this.hexInput.addActionListener((ActionEvent, e) => this.updateHex());
    this.redSlider.setOnValueChanged((i) => {
      this.colorChange(new Color(i, this.selectedColor.getGreen(), this.selectedColor.getBlue()));
      this.updatePanels();
});
    this.greenSlider.setOnValueChanged((i) => {
      this.colorChange(new Color(this.selectedColor.getRed(), i, this.selectedColor.getBlue()));
      this.updatePanels();
});
    this.blueSlider.setOnValueChanged((i) => {
      this.colorChange(new Color(this.selectedColor.getRed(), this.selectedColor.getGreen(), i));
      this.updatePanels();
});
    this.alphaSlider.setOnValueChanged((i) => this.colorChange(new Color(this.selectedColor.getRed(), this.selectedColor.getGreen(), this.selectedColor.getBlue(), i)));
    this.updatePanels();
    this.updateText();
    addWindowListener(new (class extends WindowAdapter { windowClosing(e) {
      this.updateHex();
      if ((this.onClose != null))
      {
        this.onClose.accept(this.selectedColor);
      }
      if ((!__eq(Objects, previousColor, this.selectedColor)))
      {
        recentColors.add((this.selectedColor.getRGB() + ""));
      }
      let cp = colorPickerManager.getCurrentPicker();
      if (__eq(Objects, cp, RuneliteColorPicker.this_))
      {
        colorPickerManager.setCurrentPicker(null);
      }
}
 })());
    getRootPane().registerKeyboardAction((_ev) => this.dispatchEvent(new WindowEvent(this, WindowEvent.WINDOW_CLOSING)), KeyStroke.getKeyStroke(KeyEvent.VK_ESCAPE, 0), JComponent.WHEN_IN_FOCUSED_WINDOW);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneliteColorPicker.__clinitDone) return;
    RuneliteColorPicker.__clinitDone = true;
  }

  updatePanels() {
    this.huePanel.select(this.selectedColor);
    this.colorPanel.moveToClosestColor(this.huePanel.getSelectedY(), this.selectedColor);
  }

  updateText() {
    let hex = (this.alphaHidden ? ColorUtil.colorToHexCode(this.getSelectedColor()) : ColorUtil.colorToAlphaHexCode(this.getSelectedColor()));
    this.hexInput.setText(hex.toUpperCase());
    this.afterPanel.setColor(this.selectedColor);
    this.redSlider.update(this.selectedColor.getRed());
    this.greenSlider.update(this.selectedColor.getGreen());
    this.blueSlider.update(this.selectedColor.getBlue());
    if ((!this.alphaHidden))
    {
      this.alphaSlider.update(this.selectedColor.getAlpha());
    }
  }

  colorChange(newColor) {
    if ((newColor == this.selectedColor))
    {
      return;
    }
    (this.selectedColor = newColor);
    if ((this.selectedColor.getAlpha() != this.alphaSlider.getValue()))
    {
      (this.selectedColor = new Color(this.selectedColor.getRed(), this.selectedColor.getGreen(), this.selectedColor.getBlue(), this.alphaSlider.getValue()));
    }
    this.updateText();
    if ((this.onColorChange != null))
    {
      this.onColorChange.accept(this.selectedColor);
    }
  }

  updateHex() {
    let hex = this.hexInput.getText();
    if (Strings.isNullOrEmpty(hex))
    {
      (hex = RuneliteColorPicker.BLANK_HEX);
    }
    let color = ColorUtil.fromHex(hex);
    if ((color == null))
    {
      return;
    }
    if (((!this.alphaHidden) && ColorUtil.isAlphaHex(hex)))
    {
      this.alphaSlider.update(color.getAlpha());
    }
    this.colorChange(color);
    this.updatePanels();
  }

  setLocationRelativeTo(c) {
    if ((this.getOwner() == null))
    {
      super.setLocationRelativeTo(c);
      return;
    }
    let gc = this.getOwner().getGraphicsConfiguration();
    let insets = Toolkit.getDefaultToolkit().getScreenInsets(gc);
    let gcBounds = gc.getBounds();
    gcBounds.setRect((gcBounds.x + insets.left), (gcBounds.y + insets.top), ((gcBounds.width - insets.left) - insets.right), ((gcBounds.height - insets.top) - insets.bottom));
    let compSize = c.getSize();
    let compLocation = c.getLocationOnScreen();
    let windowSize = getSize();
    let dx = (compLocation.x + (Math.trunc((compSize.width - windowSize.width) / 2)));
    let dy = (compLocation.y + (Math.trunc((compSize.height - windowSize.height) / 2)));
    if (((dy + windowSize.height) > (gcBounds.y + gcBounds.height)))
    {
      (dy = ((gcBounds.y + gcBounds.height) - windowSize.height));
    }
    if ((dy < gcBounds.y))
    {
      (dy = gcBounds.y);
    }
    if (((dx + windowSize.width) > (gcBounds.x + gcBounds.width)))
    {
      (dx = ((gcBounds.x + gcBounds.width) - windowSize.width));
    }
    if ((dx < gcBounds.x))
    {
      (dx = gcBounds.x);
    }
    setLocation(dx, dy);
  }

  static getReplacedText(fb, offset, length, str) {
    RuneliteColorPicker.__clinit();
    let doc = fb.getDocument();
    let sb = new StringBuilder(doc.getText(0, doc.getLength()));
    sb.replace(offset, (offset + length), str);
    return sb.toString();
  }

}

export const CONFIG_GROUP = RuneliteColorPicker.CONFIG_GROUP;

