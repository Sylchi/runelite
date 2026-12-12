import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ConfigPanel } from './ConfigPanel.js';
import { FixedWidthPanel } from './FixedWidthPanel.js';
import { Ints } from '../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ConfigDescriptor } from '../../config/ConfigDescriptor.js';
import { ConfigItemDescriptor } from '../../config/ConfigItemDescriptor.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { FontType } from '../../config/FontType.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../ui/DynamicGridLayout.js';
import { FontManager } from '../../ui/FontManager.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { UnitFormatterFactory } from '../../ui/UnitFormatterFactory.js';
import { SwingUtil } from '../../util/SwingUtil.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PluginListPanel } from './PluginListPanel.js';

export class TruncatedListCellRenderer extends DefaultListCellRenderer {
  maxLength = 0;

  constructor(a0) {
    super(...arguments);
    this.maxLength = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (TruncatedListCellRenderer.__clinitDone) return;
    TruncatedListCellRenderer.__clinitDone = true;
  }

  truncateValue(value_) {
    if ((value_.length > this.maxLength))
    {
      return (value_.substring(0, this.maxLength) + "…");
    }
    return value_;
  }

  getListCellRendererComponent(list, value_, index, isSelected, cellHasFocus) {
    if (__eq(value_, "---"))
    {
      return new JSeparator(JSeparator.HORIZONTAL);
    }
    let text = this.truncateValue(value_.toString());
    return super.getListCellRendererComponent(list, text, index, isSelected, cellHasFocus);
  }

}

export class FontPanel extends PluginPanel {
  configManager;
  title;
  mainPanel;
  configDescriptor;
  configItemDescriptor;

  static __ctorParams = {
    2: [{ type: "ConfigManager", ctor: () => ConfigManager }, { type: "PluginListPanel", ctor: () => PluginListPanel }],
  };

  constructor(configManager, pluginList) {
    super(false);
    (this.configManager = configManager);
    setLayout(new BorderLayout());
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    let topPanel = new JPanel();
    topPanel.setBorder(new EmptyBorder(10, 10, 10, 10));
    topPanel.setLayout(new BorderLayout(0, BORDER_OFFSET));
    add(topPanel, BorderLayout.NORTH);
    (this.mainPanel = new FixedWidthPanel());
    this.mainPanel.setBorder(new EmptyBorder(8, 10, 10, 10));
    this.mainPanel.setLayout(new DynamicGridLayout(0, 1, 0, 5));
    this.mainPanel.setAlignmentX(Component.LEFT_ALIGNMENT);
    let contentsPanel = new FixedWidthPanel();
    contentsPanel.setLayout(new BorderLayout());
    contentsPanel.add(this.mainPanel, BorderLayout.NORTH);
    let scrollPane = new JScrollPane(contentsPanel);
    scrollPane.setHorizontalScrollBarPolicy(ScrollPaneConstants.HORIZONTAL_SCROLLBAR_NEVER);
    add(scrollPane, BorderLayout.CENTER);
    let topPanelBackButton = new JButton(ConfigPanel.BACK_ICON);
    SwingUtil.removeButtonDecorations(topPanelBackButton);
    topPanelBackButton.setPreferredSize(new Dimension(22, 0));
    topPanelBackButton.setBorder(new EmptyBorder(0, 0, 0, 5));
    topPanelBackButton.addActionListener((e) => pluginList.getMuxer().popState());
    topPanelBackButton.setToolTipText("Back");
    topPanel.add(topPanelBackButton, BorderLayout.WEST);
    (this.title = new JLabel());
    this.title.setForeground(Color.WHITE);
    topPanel.add(this.title, BorderLayout.CENTER);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FontPanel.__clinitDone) return;
    FontPanel.__clinitDone = true;
  }

  item(name, description, component) {
    let item = new JPanel();
    item.setLayout(new BorderLayout());
    item.setMinimumSize(new Dimension(PANEL_WIDTH, 0));
    let configEntryName = new JLabel(name);
    configEntryName.setForeground(Color.WHITE);
    if ((!__eq("", description)))
    {
      configEntryName.setToolTipText((((("<html>" + name) + ":<br>") + description) + "</html>"));
    }
    item.add(configEntryName, BorderLayout.CENTER);
    item.add(component, BorderLayout.EAST);
    this.mainPanel.add(item);
  }

  checkbox(selected) {
    let checkbox = new JCheckBox();
    checkbox.setSelected(selected);
    return checkbox;
  }

  combobox(options, value_) {
    let box = new JComboBox(options);
    box.setRenderer(new TruncatedListCellRenderer(23));
    box.setPreferredSize(new Dimension(box.getPreferredSize().width, 22));
    box.setSelectedItem(value_);
    box.setToolTipText(value_.toString());
    box.addItemListener((e) => {
      if ((e.getStateChange() == ItemEvent.SELECTED))
      {
        box.setToolTipText(box.getSelectedItem().toString());
      }
});
    return box;
  }

  createIntSpinner(min, max, value_, unit) {
    (value_ = Ints.constrainToRange(value_, min, max));
    let model = new SpinnerNumberModel(value_, min, max, 1);
    let spinner = new JSpinner(model);
    let editor = spinner.getEditor();
    let spinnerTextField = editor.getTextField();
    spinnerTextField.setColumns(6);
    spinnerTextField.setFormatterFactory(new UnitFormatterFactory(spinnerTextField.getFormatterFactory(), unit));
    return spinner;
  }

  init(cd, cid) {
    this.title.setText(cid.name());
    (this.configDescriptor = cd);
    (this.configItemDescriptor = cid);
    let fontType = this.loadRuneLiteFont();
    this.rebuild(fontType);
  }

  rebuild(fontType) {
    this.mainPanel.removeAll();
    let fontOptions = new ArrayList();
    fontOptions.addAll(FontManager.getBuiltInFonts());
    fontOptions.add("---");
    fontOptions.addAll(FontManager.getCustomFonts());
    fontOptions.add("---");
    fontOptions.addAll(FontManager.getSystemFonts());
    let comboboxFont = this.combobox(fontOptions.toArray(), fontType.getFamily());
    comboboxFont.addItemListener((e) => {
      if ((e.getStateChange() == ItemEvent.SELECTED))
      {
        let f = this.loadRuneLiteFont();
        this.saveRuneLiteFont(f.withFamily(comboboxFont.getSelectedItem()));
      }
});
    this.item("Font", "Configures the font.", comboboxFont);
    let spinnerSize = this.createIntSpinner(1, Integer.MAX_VALUE, fontType.getSize(), "pt");
    spinnerSize.addChangeListener((ce) => {
      let f = this.loadRuneLiteFont();
      this.saveRuneLiteFont(f.withSize(((spinnerSize.getValue()) | 0)));
});
    this.item("Size", "Configures the font size.", spinnerSize);
    let checkboxBold = this.checkbox(fontType.isBold());
    checkboxBold.addActionListener((ae) => {
      let f = this.loadRuneLiteFont();
      this.saveRuneLiteFont(f.withBold(checkboxBold.isSelected()));
});
    this.item("Bold", "Toggle bold styling for the font.", checkboxBold);
    let checkboxItalic = this.checkbox(fontType.isItalic());
    checkboxItalic.addActionListener((ae) => {
      let f = this.loadRuneLiteFont();
      this.saveRuneLiteFont(f.withItalic(checkboxItalic.isSelected()));
});
    this.item("Italic", "Toggle italic styling for the font.", checkboxItalic);
  }

  loadRuneLiteFont() {
    return this.configManager.getConfiguration(this.configDescriptor.getGroup().value_(), this.configItemDescriptor.getItem().keyName(), (FontType).class);
  }

  saveRuneLiteFont(fontType) {
    this.configManager.setConfiguration(this.configDescriptor.getGroup().value_(), this.configItemDescriptor.getItem().keyName(), fontType);
  }

}

