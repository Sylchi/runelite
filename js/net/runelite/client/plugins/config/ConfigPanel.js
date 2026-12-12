import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FixedWidthPanel } from './FixedWidthPanel.js';
import { HotkeyButton } from './HotkeyButton.js';
import { PluginListItem } from './PluginListItem.js';
import { PluginToggleButton } from './PluginToggleButton.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Sets } from '../../../../../../tools/runtime/com/google/common/collect/Sets.js';
import { Ints } from '../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ConfigDescriptor } from '../../config/ConfigDescriptor.js';
import { ConfigItemDescriptor } from '../../config/ConfigItemDescriptor.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigSectionDescriptor } from '../../config/ConfigSectionDescriptor.js';
import { FontType } from '../../config/FontType.js';
import { Keybind } from '../../config/Keybind.js';
import { ModifierlessKeybind } from '../../config/ModifierlessKeybind.js';
import { Notification } from '../../config/Notification.js';
import { ExternalPluginsChanged } from '../../events/ExternalPluginsChanged.js';
import { PluginChanged } from '../../events/PluginChanged.js';
import { ProfileChanged } from '../../events/ProfileChanged.js';
import { ExternalPluginManager } from '../../externalplugins/ExternalPluginManager.js';
import { Plugin } from '../Plugin.js';
import { PluginManager } from '../PluginManager.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../ui/DynamicGridLayout.js';
import { FontManager } from '../../ui/FontManager.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { UnitFormatterFactory } from '../../ui/UnitFormatterFactory.js';
import { ColorJButton } from '../../ui/components/ColorJButton.js';
import { TitleCaseListCellRenderer } from '../../ui/components/TitleCaseListCellRenderer.js';
import { ColorPickerManager } from '../../ui/components/colorpicker/ColorPickerManager.js';
import { RuneliteColorPicker } from '../../ui/components/colorpicker/RuneliteColorPicker.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { SwingUtil } from '../../util/SwingUtil.js';
import { Text } from '../../util/Text.js';
import { ArrayUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { Class } from '../../../../../../tools/runtime/java/lang/Class.js';
import { Double } from '../../../../../../tools/runtime/java/lang/Double.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PluginConfigurationDescriptor } from './PluginConfigurationDescriptor.js';
import { PluginListPanel } from './PluginListPanel.js';

export class ConfigPanel extends PluginPanel {
  static __f_SPINNER_FIELD_WIDTH_done = false;
  static get SPINNER_FIELD_WIDTH() {
    if (!ConfigPanel.__f_SPINNER_FIELD_WIDTH_done) { ConfigPanel.__f_SPINNER_FIELD_WIDTH_done = true; ConfigPanel.__f_SPINNER_FIELD_WIDTH = 6; }
    return ConfigPanel.__f_SPINNER_FIELD_WIDTH;
  }
  static set SPINNER_FIELD_WIDTH(v) { ConfigPanel.__f_SPINNER_FIELD_WIDTH = v; ConfigPanel.__f_SPINNER_FIELD_WIDTH_done = true; }
  static __f_SECTION_EXPAND_ICON;
  static get SECTION_EXPAND_ICON() {
    ConfigPanel.__clinit();
    return ConfigPanel.__f_SECTION_EXPAND_ICON;
  }
  static set SECTION_EXPAND_ICON(v) { ConfigPanel.__clinit(); ConfigPanel.__f_SECTION_EXPAND_ICON = v; }
  static __f_SECTION_RETRACT_ICON;
  static get SECTION_RETRACT_ICON() {
    ConfigPanel.__clinit();
    return ConfigPanel.__f_SECTION_RETRACT_ICON;
  }
  static set SECTION_RETRACT_ICON(v) { ConfigPanel.__clinit(); ConfigPanel.__f_SECTION_RETRACT_ICON = v; }
  static __f_CONFIG_ICON;
  static get CONFIG_ICON() {
    ConfigPanel.__clinit();
    return ConfigPanel.__f_CONFIG_ICON;
  }
  static set CONFIG_ICON(v) { ConfigPanel.__clinit(); ConfigPanel.__f_CONFIG_ICON = v; }
  static __f_BACK_ICON;
  static get BACK_ICON() {
    ConfigPanel.__clinit();
    return ConfigPanel.__f_BACK_ICON;
  }
  static set BACK_ICON(v) { ConfigPanel.__clinit(); ConfigPanel.__f_BACK_ICON = v; }
  static __f_sectionExpandStates_done = false;
  static get sectionExpandStates() {
    if (!ConfigPanel.__f_sectionExpandStates_done) { ConfigPanel.__f_sectionExpandStates_done = true; ConfigPanel.__f_sectionExpandStates = new HashMap(); }
    return ConfigPanel.__f_sectionExpandStates;
  }
  static set sectionExpandStates(v) { ConfigPanel.__f_sectionExpandStates = v; ConfigPanel.__f_sectionExpandStates_done = true; }
  pluginList;
  configManager;
  pluginManager;
  externalPluginManager;
  colorPickerManager;
  notificationPanelProvider;
  fontPanelProvider;
  listCellRenderer = new TitleCaseListCellRenderer();
  mainPanel;
  title;
  pluginToggle;
  pluginConfig = null;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    7: [{ type: "PluginListPanel", ctor: () => PluginListPanel }, { type: "ConfigManager", ctor: () => ConfigManager }, { type: "PluginManager", ctor: () => PluginManager }, { type: "ExternalPluginManager", ctor: () => ExternalPluginManager }, { type: "ColorPickerManager", ctor: () => ColorPickerManager }, { type: "Provider" }, { type: "Provider" }],
  };

  constructor(pluginList, configManager, pluginManager, externalPluginManager, colorPickerManager, notificationPanelProvider, fontPanelProvider) {
    super(false);
    (this.pluginList = pluginList);
    (this.configManager = configManager);
    (this.pluginManager = pluginManager);
    (this.externalPluginManager = externalPluginManager);
    (this.colorPickerManager = colorPickerManager);
    (this.notificationPanelProvider = notificationPanelProvider);
    (this.fontPanelProvider = fontPanelProvider);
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
    let northPanel = new FixedWidthPanel();
    northPanel.setLayout(new BorderLayout());
    northPanel.add(this.mainPanel, BorderLayout.NORTH);
    let scrollPane = new JScrollPane(northPanel);
    scrollPane.setHorizontalScrollBarPolicy(ScrollPaneConstants.HORIZONTAL_SCROLLBAR_NEVER);
    add(scrollPane, BorderLayout.CENTER);
    let topPanelBackButton = new JButton(ConfigPanel.BACK_ICON);
    SwingUtil.removeButtonDecorations(topPanelBackButton);
    topPanelBackButton.setPreferredSize(new Dimension(22, 0));
    topPanelBackButton.setBorder(new EmptyBorder(0, 0, 0, 5));
    topPanelBackButton.addActionListener((e) => pluginList.getMuxer().popState());
    topPanelBackButton.setToolTipText("Back");
    topPanel.add(topPanelBackButton, BorderLayout.WEST);
    (this.pluginToggle = new PluginToggleButton());
    topPanel.add(this.pluginToggle, BorderLayout.EAST);
    (this.title = new JLabel());
    this.title.setForeground(Color.WHITE);
    topPanel.add(this.title);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ConfigPanel.__clinitDone) return;
    ConfigPanel.__clinitDone = true;
    let backIcon = ImageUtil.loadImageResource((ConfigPanel).class, "config_back_icon.png");
    (ConfigPanel.BACK_ICON = new ImageIcon(backIcon));
    let sectionRetractIcon = ImageUtil.loadImageResource((ConfigPanel).class, "/util/arrow_right.png");
    (sectionRetractIcon = ImageUtil.luminanceOffset(sectionRetractIcon, (-121)));
    (ConfigPanel.SECTION_EXPAND_ICON = new ImageIcon(sectionRetractIcon));
    let sectionExpandIcon = ImageUtil.rotateImage(sectionRetractIcon, (Math.PI / 2));
    (ConfigPanel.SECTION_RETRACT_ICON = new ImageIcon(sectionExpandIcon));
    let configIcon = ImageUtil.loadImageResource((ConfigPanel).class, "config_edit_icon.png");
    (ConfigPanel.CONFIG_ICON = new ImageIcon(configIcon));
  }

  init(pluginConfig) {
    (this.pluginConfig == null);
    (this.pluginConfig = pluginConfig);
    let name = pluginConfig.getName();
    this.title.setText(name);
    this.title.setForeground(Color.WHITE);
    this.title.setToolTipText((((("<html>" + name) + ":<br>") + pluginConfig.getDescription()) + "</html>"));
    let iname = pluginConfig.getInternalPluginHubName();
    let uninstallItem = null;
    if ((iname != null))
    {
      (uninstallItem = new JMenuItem("Uninstall"));
      uninstallItem.addActionListener((ev) => this.externalPluginManager.remove(iname));
    }
    PluginListItem.addLabelPopupMenu(this.title, pluginConfig.createSupportMenuItem(), uninstallItem);
    if ((pluginConfig.getPlugin() != null))
    {
      this.pluginToggle.setConflicts(pluginConfig.getConflicts());
      this.pluginToggle.setSelected(this.pluginManager.isPluginActive(pluginConfig.getPlugin()));
      this.pluginToggle.addItemListener((i) => {
        if (this.pluginToggle.isSelected())
        {
          this.pluginList.startPlugin(pluginConfig.getPlugin());
        }
        else
        {
          this.pluginList.stopPlugin(pluginConfig.getPlugin());
        }
});
    }
    else
    {
      this.pluginToggle.setVisible(false);
    }
    this.rebuild();
  }

  toggleSection(csd, button, contents) {
    let newState = (!contents.isVisible());
    contents.setVisible(newState);
    button.setIcon((newState ? ConfigPanel.SECTION_RETRACT_ICON : ConfigPanel.SECTION_EXPAND_ICON));
    button.setToolTipText((newState ? "Retract" : "Expand"));
    ConfigPanel.sectionExpandStates.put(csd, newState);
    SwingUtilities.invokeLater(__mref(contents, "revalidate"));
  }

  rebuild() {
    this.mainPanel.removeAll();
    let cd = this.pluginConfig.getConfigDescriptor();
    let sectionWidgets = new HashMap();
    let topLevelPanels = new TreeMap((a, b) => ComparisonChain.start().compare(a.position(), b.position()).compare(a.name(), b.name()).result());
    for (const csd of cd.getSections())
    {
      let cs = csd.getSection();
      let isOpen = ConfigPanel.sectionExpandStates.getOrDefault(csd, (!cs.closedByDefault()));
      let section = new JPanel();
      section.setLayout(new BoxLayout(section, BoxLayout.Y_AXIS));
      section.setMinimumSize(new Dimension(PANEL_WIDTH, 0));
      let sectionHeader = new JPanel();
      sectionHeader.setLayout(new BorderLayout());
      sectionHeader.setMinimumSize(new Dimension(PANEL_WIDTH, 0));
      sectionHeader.setBorder(new CompoundBorder(new MatteBorder(0, 0, 1, 0, ColorScheme.MEDIUM_GRAY_COLOR), new EmptyBorder(0, 0, 3, 1)));
      section.add(sectionHeader, BorderLayout.NORTH);
      let sectionToggle = new JButton((isOpen ? ConfigPanel.SECTION_RETRACT_ICON : ConfigPanel.SECTION_EXPAND_ICON));
      sectionToggle.setPreferredSize(new Dimension(18, 0));
      sectionToggle.setBorder(new EmptyBorder(0, 0, 0, 5));
      sectionToggle.setToolTipText((isOpen ? "Retract" : "Expand"));
      SwingUtil.removeButtonDecorations(sectionToggle);
      sectionHeader.add(sectionToggle, BorderLayout.WEST);
      let name = cs.name();
      let sectionName = new JLabel(name);
      sectionName.setForeground(ColorScheme.BRAND_ORANGE);
      sectionName.setFont(FontManager.getRunescapeBoldFont());
      sectionName.setToolTipText((((("<html>" + name) + ":<br>") + cs.description()) + "</html>"));
      sectionHeader.add(sectionName, BorderLayout.CENTER);
      let sectionContents = new JPanel();
      sectionContents.setLayout(new DynamicGridLayout(0, 1, 0, 5));
      sectionContents.setMinimumSize(new Dimension(PANEL_WIDTH, 0));
      sectionContents.setBorder(new CompoundBorder(new MatteBorder(0, 0, 1, 0, ColorScheme.MEDIUM_GRAY_COLOR), new EmptyBorder(BORDER_OFFSET, 0, BORDER_OFFSET, 0)));
      sectionContents.setVisible(isOpen);
      section.add(sectionContents, BorderLayout.SOUTH);
      let adapter = new (class extends MouseAdapter { mouseClicked(e) {
        this.toggleSection(csd, sectionToggle, sectionContents);
}
 })();
      sectionToggle.addActionListener((actionEvent) => this.toggleSection(csd, sectionToggle, sectionContents));
      sectionName.addMouseListener(adapter);
      sectionHeader.addMouseListener(adapter);
      sectionWidgets.put(csd.getKey(), sectionContents);
      topLevelPanels.put(csd, section);
    }
    for (const cid of cd.getItems())
    {
      if (cid.getItem().hidden())
      {
        continue;
      }
      let item = new JPanel();
      item.setLayout(new BorderLayout());
      item.setMinimumSize(new Dimension(PANEL_WIDTH, 0));
      let name = cid.getItem().name();
      let configEntryName = new JLabel(name);
      configEntryName.setForeground(Color.WHITE);
      let description = cid.getItem().description();
      if ((!__eq("", description)))
      {
        configEntryName.setToolTipText((((("<html>" + name) + ":<br>") + description) + "</html>"));
      }
      PluginListItem.addLabelPopupMenu(configEntryName, this.createResetMenuItem(this.pluginConfig, cid));
      item.add(configEntryName, BorderLayout.CENTER);
      if ((cid.getType() == (boolean_).class))
      {
        item.add(this.createCheckbox(cd, cid), BorderLayout.EAST);
      }
      else
      if ((cid.getType() == (int_).class))
      {
        item.add(this.createIntSpinner(cd, cid), BorderLayout.EAST);
      }
      else
      if ((cid.getType() == (double_).class))
      {
        item.add(this.createDoubleSpinner(cd, cid), BorderLayout.EAST);
      }
      else
      if ((cid.getType() == (String).class))
      {
        item.add(this.createTextField(cd, cid), BorderLayout.SOUTH);
      }
      else
      if ((cid.getType() == (Color).class))
      {
        item.add(this.createColorPicker(cd, cid), BorderLayout.EAST);
      }
      else
      if ((cid.getType() == (Dimension).class))
      {
        item.add(this.createDimension(cd, cid), BorderLayout.EAST);
      }
      else
      if (((cid.getType() instanceof Class) && cid.getType().isEnum()))
      {
        item.add(this.createComboBox(cd, cid), BorderLayout.EAST);
      }
      else
      if (((cid.getType() == (Keybind).class) || (cid.getType() == (ModifierlessKeybind).class)))
      {
        item.add(this.createKeybind(cd, cid), BorderLayout.EAST);
      }
      else
      if ((cid.getType() == (Notification).class))
      {
        item.add(this.createNotification(cd, cid), BorderLayout.EAST);
      }
      else
      if ((cid.getType() == (FontType).class))
      {
        item.add(this.createFont(cd, cid), BorderLayout.EAST);
      }
      else
      if ((cid.getType() instanceof ParameterizedType))
      {
        let parameterizedType = cid.getType();
        if ((parameterizedType.getRawType() == (Set).class))
        {
          item.add(this.createList(cd, cid), BorderLayout.EAST);
        }
      }
      let section = sectionWidgets.get_(cid.getItem().section());
      if ((section == null))
      {
        topLevelPanels.put(cid, item);
      }
      else
      {
        section.add(item);
      }
    }
    topLevelPanels.values().forEach(__mref(this.mainPanel, "add"));
    let resetButton = new JButton("Reset");
    resetButton.addActionListener((e) => {
      let result = JOptionPane.showOptionDialog(resetButton, "Are you sure you want to reset this plugin's configuration?", "Are you sure?", JOptionPane.YES_NO_OPTION, JOptionPane.WARNING_MESSAGE, null, ["Yes", "No"], "No");
      if ((result == JOptionPane.YES_OPTION))
      {
        this.configManager.setDefaultConfiguration(this.pluginConfig.getConfig(), true);
        let plugin = this.pluginConfig.getPlugin();
        if ((plugin != null))
        {
          plugin.resetConfiguration();
        }
        this.rebuild();
      }
});
    this.mainPanel.add(resetButton);
    let backButton = new JButton("Back");
    backButton.addActionListener((e) => this.pluginList.getMuxer().popState());
    this.mainPanel.add(backButton);
    revalidate();
  }

  createCheckbox(cd, cid) {
    let checkbox = new JCheckBox();
    checkbox.setSelected(Boolean.parseBoolean(this.configManager.getConfiguration(cd.getGroup().value_(), cid.getItem().keyName())));
    checkbox.addActionListener((ae) => this.changeConfiguration(checkbox, cd, cid));
    return checkbox;
  }

  createIntSpinner(cd, cid) {
    let value_ = MoreObjects.firstNonNull(this.configManager.getConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), (int_).class), 0);
    let range = cid.getRange();
    let min = 0;
    let max = Integer.MAX_VALUE;
    if ((range != null))
    {
      (min = range.min());
      (max = range.max());
    }
    (value_ = Ints.constrainToRange(value_, min, max));
    let model = new SpinnerNumberModel(value_, min, max, 1);
    let spinner = new JSpinner(model);
    let editor = spinner.getEditor();
    let spinnerTextField = editor.getTextField();
    spinnerTextField.setColumns(ConfigPanel.SPINNER_FIELD_WIDTH);
    spinner.addChangeListener((ce) => this.changeConfiguration(spinner, cd, cid));
    let units = cid.getUnits();
    if ((units != null))
    {
      let delegate = spinnerTextField.getFormatterFactory();
      spinnerTextField.setFormatterFactory(new UnitFormatterFactory(delegate, units.value_()));
    }
    return spinner;
  }

  createDoubleSpinner(cd, cid) {
    let value_ = MoreObjects.firstNonNull(this.configManager.getConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), (double_).class), 0);
    let model = new SpinnerNumberModel(value_, 0, Double.MAX_VALUE, 0.1);
    let spinner = new JSpinner(model);
    let editor = spinner.getEditor();
    let spinnerTextField = editor.getTextField();
    spinnerTextField.setColumns(ConfigPanel.SPINNER_FIELD_WIDTH);
    spinner.addChangeListener((ce) => this.changeConfiguration(spinner, cd, cid));
    let units = cid.getUnits();
    if ((units != null))
    {
      let delegate = spinnerTextField.getFormatterFactory();
      spinnerTextField.setFormatterFactory(new UnitFormatterFactory(delegate, units.value_()));
    }
    return spinner;
  }

  createTextField(cd, cid) {
    let textField;
    if (cid.getItem().secret())
    {
      (textField = new JPasswordField());
    }
    else
    {
      let textArea = new JTextArea();
      textArea.setLineWrap(true);
      textArea.setWrapStyleWord(true);
      (textField = textArea);
    }
    textField.setBorder(BorderFactory.createEmptyBorder(5, 5, 5, 5));
    textField.setText(this.configManager.getConfiguration(cd.getGroup().value_(), cid.getItem().keyName()));
    textField.addFocusListener(new (class extends FocusAdapter { focusLost(e) {
      this.changeConfiguration(textField, cd, cid);
}
 })());
    return textField;
  }

  createColorPicker(cd, cid) {
    let existing = this.configManager.getConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), (Color).class);
    let colorPickerBtn;
    let alphaHidden = (cid.getAlpha() == null);
    if ((existing == null))
    {
      (colorPickerBtn = new ColorJButton("Pick a color", Color.BLACK));
    }
    else
    {
      let colorHex = ("#" + (alphaHidden ? ColorUtil.colorToHexCode(existing) : ColorUtil.colorToAlphaHexCode(existing)).toUpperCase());
      (colorPickerBtn = new ColorJButton(colorHex, existing));
    }
    colorPickerBtn.setFocusable(false);
    colorPickerBtn.addMouseListener(new (class extends MouseAdapter { mouseClicked(e) {
      let colorPicker = this.colorPickerManager.create(ConfigPanel.this_, colorPickerBtn.getColor(), cid.getItem().name(), alphaHidden);
      colorPicker.setLocationRelativeTo(colorPickerBtn);
      colorPicker.setOnColorChange((c) => {
        colorPickerBtn.setColor(c);
        colorPickerBtn.setText(("#" + (alphaHidden ? ColorUtil.colorToHexCode(c) : ColorUtil.colorToAlphaHexCode(c)).toUpperCase()));
  });
      colorPicker.setOnClose((c) => this.changeConfiguration(colorPicker, cd, cid));
      colorPicker.setVisible(true);
}
 })());
    return colorPickerBtn;
  }

  createDimension(cd, cid) {
    let dimensionPanel = new JPanel();
    dimensionPanel.setLayout(new BorderLayout());
    let dimension = MoreObjects.firstNonNull(this.configManager.getConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), (Dimension).class), new Dimension());
    let width = dimension.width;
    let height = dimension.height;
    let widthModel = new SpinnerNumberModel(width, 0, Integer.MAX_VALUE, 1);
    let widthSpinner = new JSpinner(widthModel);
    let widthEditor = widthSpinner.getEditor();
    let widthSpinnerTextField = widthEditor.getTextField();
    widthSpinnerTextField.setColumns(4);
    let heightModel = new SpinnerNumberModel(height, 0, Integer.MAX_VALUE, 1);
    let heightSpinner = new JSpinner(heightModel);
    let heightEditor = heightSpinner.getEditor();
    let heightSpinnerTextField = heightEditor.getTextField();
    heightSpinnerTextField.setColumns(4);
    let listener = (e) => this.configManager.setConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), ((widthSpinner.getValue() + "x") + heightSpinner.getValue()));
    widthSpinner.addChangeListener(listener);
    heightSpinner.addChangeListener(listener);
    dimensionPanel.add(widthSpinner, BorderLayout.WEST);
    dimensionPanel.add(new JLabel(" x "), BorderLayout.CENTER);
    dimensionPanel.add(heightSpinner, BorderLayout.EAST);
    return dimensionPanel;
  }

  createComboBox(cd, cid) {
    let type = cid.getType();
    let box = new JComboBox(type.getEnumConstants());
    box.setRenderer(this.listCellRenderer);
    box.setPreferredSize(new Dimension(box.getPreferredSize().width, 22));
    try {
      let selectedItem = Enum.valueOf(type, this.configManager.getConfiguration(cd.getGroup().value_(), cid.getItem().keyName()));
      box.setSelectedItem(selectedItem);
      box.setToolTipText(Text.titleCase(selectedItem));
    }
    catch (ex)
    {
      ConfigPanel.log.debug("invalid selected item", ex);
    }
    box.addItemListener((e) => {
      if ((e.getStateChange() == ItemEvent.SELECTED))
      {
        this.changeConfiguration(box, cd, cid);
        box.setToolTipText(Text.titleCase(box.getSelectedItem()));
      }
});
    return box;
  }

  createKeybind(cd, cid) {
    let startingValue = this.configManager.getConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), cid.getType());
    let button = new HotkeyButton(startingValue, (cid.getType() == (ModifierlessKeybind).class));
    button.addFocusListener(new (class extends FocusAdapter { focusLost(e) {
      this.changeConfiguration(button, cd, cid);
}
 })());
    return button;
  }

  createNotification(cd, cid) {
    let panel = new JPanel();
    panel.setLayout(new BorderLayout());
    let button = new JButton(ConfigPanel.CONFIG_ICON);
    SwingUtil.removeButtonDecorations(button);
    button.setPreferredSize(new Dimension(25, 0));
    button.addActionListener((l) => {
      let muxer = this.pluginList.getMuxer();
      let notifPanel = this.notificationPanelProvider.get_();
      notifPanel.init(cd, cid);
      muxer.pushState(notifPanel);
});
    panel.add(button, BorderLayout.WEST);
    let checkbox = new JCheckBox();
    {
      let notif = this.configManager.getConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), (Notification).class);
      checkbox.setSelected(notif.isEnabled());
    }
    checkbox.addActionListener((ae) => {
      button.setVisible(checkbox.isSelected());
      let notif = this.configManager.getConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), (Notification).class);
      this.configManager.setConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), notif.withEnabled(checkbox.isSelected()));
});
    checkbox.setBackground(ColorScheme.LIGHT_GRAY_COLOR);
    panel.add(checkbox, BorderLayout.EAST);
    button.setVisible(checkbox.isSelected());
    return panel;
  }

  createFont(cd, cid) {
    let panel = new JPanel();
    panel.setLayout(new BorderLayout());
    let button = new JButton(ConfigPanel.CONFIG_ICON);
    SwingUtil.removeButtonDecorations(button);
    button.setPreferredSize(new Dimension(25, 0));
    button.addActionListener((l) => {
      let muxer = this.pluginList.getMuxer();
      let fontPanel = this.fontPanelProvider.get_();
      fontPanel.init(cd, cid);
      muxer.pushState(fontPanel);
});
    panel.add(button, BorderLayout.WEST);
    button.setVisible(true);
    return panel;
  }

  createList(cd, cid) {
    let parameterizedType = cid.getType();
    let type = parameterizedType.getActualTypeArguments()[0];
    let set_ = this.configManager.getConfiguration(cd.getGroup().value_(), null, cid.getItem().keyName(), parameterizedType);
    let list = new JList(type.getEnumConstants());
    list.setCellRenderer(this.listCellRenderer);
    list.setSelectionMode(ListSelectionModel.MULTIPLE_INTERVAL_SELECTION);
    list.setLayoutOrientation(JList.VERTICAL);
    list.setSelectedIndices(MoreObjects.firstNonNull(set_, Collections.emptySet()).stream().mapToInt((e) => ArrayUtils.indexOf(type.getEnumConstants(), e)).toArray());
    list.addFocusListener(new (class extends FocusAdapter { focusLost(e) {
      this.changeConfiguration(list, cd, cid);
}
 })());
    return list;
  }

  changeConfiguration(component, cd, cid) {
    let configItem = cid.getItem();
    if ((!Strings.isNullOrEmpty(configItem.warning())))
    {
      let result = JOptionPane.showOptionDialog(component, configItem.warning(), "Are you sure?", JOptionPane.YES_NO_OPTION, JOptionPane.WARNING_MESSAGE, null, ["Yes", "No"], "No");
      if ((result != JOptionPane.YES_OPTION))
      {
        this.rebuild();
        return;
      }
    }
    if ((component instanceof JCheckBox))
    {
      let checkbox = component;
      this.configManager.setConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), ("" + checkbox.isSelected()));
    }
    else
    if ((component instanceof JSpinner))
    {
      let spinner = component;
      this.configManager.setConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), ("" + spinner.getValue()));
    }
    else
    if ((component instanceof JTextComponent))
    {
      let textField = component;
      this.configManager.setConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), textField.getText());
    }
    else
    if ((component instanceof RuneliteColorPicker))
    {
      let colorPicker = component;
      this.configManager.setConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), (colorPicker.getSelectedColor().getRGB() + ""));
    }
    else
    if ((component instanceof JComboBox))
    {
      let jComboBox = component;
      this.configManager.setConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), jComboBox.getSelectedItem().name());
    }
    else
    if ((component instanceof HotkeyButton))
    {
      let hotkeyButton = component;
      this.configManager.setConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), hotkeyButton.getValue());
    }
    else
    if ((component instanceof JList))
    {
      let list = component;
      let selectedValues = list.getSelectedValuesList();
      this.configManager.setConfiguration(cd.getGroup().value_(), cid.getItem().keyName(), Sets.newHashSet(selectedValues));
    }
  }

  getPreferredSize() {
    return new Dimension((PANEL_WIDTH + SCROLLBAR_WIDTH), super.getPreferredSize().height);
  }

  onPluginChanged(event) {
    if ((event.getPlugin() == this.pluginConfig.getPlugin()))
    {
      SwingUtilities.invokeLater(() => this.pluginToggle.setSelected(event.isLoaded()));
    }
  }

  onExternalPluginsChanged(ev) {
    if (this.pluginManager.getPlugins().stream().noneMatch((p) => (p == this.pluginConfig.getPlugin())))
    {
      this.pluginList.getMuxer().popState();
    }
    SwingUtilities.invokeLater(__mref(this, "rebuild"));
  }

  onProfileChanged(profileChanged) {
    SwingUtilities.invokeLater(__mref(this, "rebuild"));
  }

  createResetMenuItem(pluginConfig, configItemDescriptor) {
    let menuItem = new JMenuItem("Reset");
    menuItem.addActionListener((e) => {
      let configDescriptor = pluginConfig.getConfigDescriptor();
      let configGroup = configDescriptor.getGroup();
      let configItem = configItemDescriptor.getItem();
      this.configManager.unsetConfiguration(configGroup.value_(), configItem.keyName());
      this.configManager.setDefaultConfiguration(pluginConfig.getConfig(), false);
      this.rebuild();
});
    return menuItem;
  }

}

