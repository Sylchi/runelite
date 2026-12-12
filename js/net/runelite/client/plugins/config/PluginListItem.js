import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ConfigPanel } from './ConfigPanel.js';
import { PluginToggleButton } from './PluginToggleButton.js';
import { SearchablePlugin } from './SearchablePlugin.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { SwingUtil } from '../../util/SwingUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PluginConfigurationDescriptor } from './PluginConfigurationDescriptor.js';
import { PluginListPanel } from './PluginListPanel.js';

export class PluginListItem extends JPanel {
  static __f_ON_STAR;
  static get ON_STAR() {
    PluginListItem.__clinit();
    return PluginListItem.__f_ON_STAR;
  }
  static set ON_STAR(v) { PluginListItem.__clinit(); PluginListItem.__f_ON_STAR = v; }
  static __f_OFF_STAR;
  static get OFF_STAR() {
    PluginListItem.__clinit();
    return PluginListItem.__f_OFF_STAR;
  }
  static set OFF_STAR(v) { PluginListItem.__clinit(); PluginListItem.__f_OFF_STAR = v; }
  pluginListPanel;
  pluginConfig;
  keywords = new ArrayList();
  pinButton;
  onOffToggle;

  static __fieldAnns = {
    pluginConfig: { type: "PluginConfigurationDescriptor", anns: ["Getter"], ctor: () => PluginConfigurationDescriptor },
    keywords: { type: "List", anns: ["Getter"], ctor: () => List },
  };

  static __ctorParams = {
    2: [{ type: "PluginListPanel", ctor: () => PluginListPanel }, { type: "PluginConfigurationDescriptor", ctor: () => PluginConfigurationDescriptor }],
  };

  constructor(pluginListPanel, pluginConfig) {
    super(...arguments);
    (this.pluginListPanel = pluginListPanel);
    (this.pluginConfig = pluginConfig);
    Collections.addAll(this.keywords, pluginConfig.getName().toLowerCase().split(" "));
    Collections.addAll(this.keywords, pluginConfig.getDescription().toLowerCase().split(" "));
    Collections.addAll(this.keywords, pluginConfig.getTags());
    let internalName = pluginConfig.getInternalPluginHubName();
    if ((internalName != null))
    {
      this.keywords.add("pluginhub");
      this.keywords.add(internalName);
    }
    else
    {
      this.keywords.add("plugin");
    }
    setLayout(new BorderLayout(3, 0));
    setPreferredSize(new Dimension(PluginPanel.PANEL_WIDTH, 20));
    let nameLabel = new JLabel(pluginConfig.getName());
    nameLabel.setForeground(Color.WHITE);
    if ((!__isEmpty(pluginConfig.getDescription())))
    {
      nameLabel.setToolTipText((((("<html>" + pluginConfig.getName()) + ":<br>") + pluginConfig.getDescription()) + "</html>"));
    }
    (this.pinButton = new JToggleButton(PluginListItem.OFF_STAR));
    this.pinButton.setSelectedIcon(PluginListItem.ON_STAR);
    SwingUtil.removeButtonDecorations(this.pinButton);
    SwingUtil.addModalTooltip(this.pinButton, "Unpin plugin", "Pin plugin");
    this.pinButton.setPreferredSize(new Dimension(21, 0));
    add(this.pinButton, BorderLayout.LINE_START);
    this.pinButton.addActionListener((e) => {
      pluginListPanel.savePinnedPlugins();
      pluginListPanel.refresh();
});
    let buttonPanel = new JPanel();
    buttonPanel.setLayout(new GridLayout(1, 2));
    add(buttonPanel, BorderLayout.LINE_END);
    let configMenuItem = null;
    if ((pluginConfig.getConfigDescriptor() != null))
    {
      let configButton = new JButton(ConfigPanel.CONFIG_ICON);
      SwingUtil.removeButtonDecorations(configButton);
      configButton.setPreferredSize(new Dimension(25, 0));
      configButton.setVisible(false);
      buttonPanel.add(configButton);
      configButton.addActionListener((e) => {
        configButton.setIcon(ConfigPanel.CONFIG_ICON);
        this.openGroupConfigPanel();
});
      configButton.setVisible(true);
      configButton.setToolTipText("Edit plugin configuration");
      (configMenuItem = new JMenuItem("Configure"));
      configMenuItem.addActionListener((e) => this.openGroupConfigPanel());
    }
    let uninstallItem = null;
    if ((internalName != null))
    {
      (uninstallItem = new JMenuItem("Uninstall"));
      uninstallItem.addActionListener((ev) => pluginListPanel.getExternalPluginManager().remove(internalName));
    }
    PluginListItem.addLabelPopupMenu(nameLabel, configMenuItem, pluginConfig.createSupportMenuItem(), uninstallItem);
    add(nameLabel, BorderLayout.CENTER);
    (this.onOffToggle = new PluginToggleButton());
    this.onOffToggle.setConflicts(pluginConfig.getConflicts());
    buttonPanel.add(this.onOffToggle);
    if ((pluginConfig.getPlugin() != null))
    {
      this.onOffToggle.addActionListener((i) => {
        if (this.onOffToggle.isSelected())
        {
          pluginListPanel.startPlugin(pluginConfig.getPlugin());
        }
        else
        {
          pluginListPanel.stopPlugin(pluginConfig.getPlugin());
        }
});
    }
    else
    {
      this.onOffToggle.setVisible(false);
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginListItem.__clinitDone) return;
    PluginListItem.__clinitDone = true;
    let onStar = ImageUtil.loadImageResource((ConfigPanel).class, "star_on.png");
    (PluginListItem.ON_STAR = new ImageIcon(onStar));
    let offStar = ImageUtil.luminanceScale(ImageUtil.grayscaleImage(onStar), 0.77);
    (PluginListItem.OFF_STAR = new ImageIcon(offStar));
  }

  getSearchableName() {
    return this.pluginConfig.getName();
  }

  isPinned() {
    return this.pinButton.isSelected();
  }

  setPinned(pinned) {
    this.pinButton.setSelected(pinned);
  }

  setPluginEnabled(enabled) {
    this.onOffToggle.setSelected(enabled);
  }

  openGroupConfigPanel() {
    this.pluginListPanel.openConfigurationPanel(this.pluginConfig);
  }

  static addLabelPopupMenu(label, menuItems) {
    PluginListItem.__clinit();
    let menu = new JPopupMenu();
    let labelForeground = label.getForeground();
    menu.setBorder(new EmptyBorder(5, 5, 5, 5));
    for (const menuItem of menuItems)
    {
      if ((menuItem == null))
      {
        continue;
      }
      menuItem.addActionListener((e) => label.setForeground(labelForeground));
      menu.add(menuItem);
    }
    label.addMouseListener(new (class extends MouseAdapter { mouseClicked(mouseEvent) {
      let source = mouseEvent.getSource();
      let location = MouseInfo.getPointerInfo().getLocation();
      SwingUtilities.convertPointFromScreen(location, source);
      menu.show(source, location.x, location.y);
}
mouseEntered(mouseEvent) {
      (lastForeground = label.getForeground());
      label.setForeground(ColorScheme.BRAND_ORANGE);
}
mouseExited(mouseEvent) {
      label.setForeground(lastForeground);
}
 })());
  }

}

