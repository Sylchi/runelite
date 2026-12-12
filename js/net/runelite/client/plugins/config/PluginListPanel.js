import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FixedWidthPanel } from './FixedWidthPanel.js';
import { PluginConfigurationDescriptor } from './PluginConfigurationDescriptor.js';
import { PluginListItem } from './PluginListItem.js';
import { PluginSearch } from './PluginSearch.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Config } from '../../config/Config.js';
import { ConfigDescriptor } from '../../config/ConfigDescriptor.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ExternalPluginsChanged } from '../../events/ExternalPluginsChanged.js';
import { PluginChanged } from '../../events/PluginChanged.js';
import { ProfileChanged } from '../../events/ProfileChanged.js';
import { ExternalPluginManager } from '../../externalplugins/ExternalPluginManager.js';
import { Plugin } from '../Plugin.js';
import { PluginInstantiationException } from '../PluginInstantiationException.js';
import { PluginManager } from '../PluginManager.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../ui/DynamicGridLayout.js';
import { MultiplexingPluginPanel } from '../../ui/MultiplexingPluginPanel.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { IconTextField } from '../../ui/components/IconTextField.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ConfigPanel } from './ConfigPanel.js';

export class PluginListPanel extends PluginPanel {
  static __f_RUNELITE_GROUP_NAME_done = false;
  static get RUNELITE_GROUP_NAME() {
    if (!PluginListPanel.__f_RUNELITE_GROUP_NAME_done) { PluginListPanel.__f_RUNELITE_GROUP_NAME_done = true; PluginListPanel.__f_RUNELITE_GROUP_NAME = (RuneLiteConfig).class.getAnnotation((ConfigGroup).class).value_(); }
    return PluginListPanel.__f_RUNELITE_GROUP_NAME;
  }
  static set RUNELITE_GROUP_NAME(v) { PluginListPanel.__f_RUNELITE_GROUP_NAME = v; PluginListPanel.__f_RUNELITE_GROUP_NAME_done = true; }
  static __f_PINNED_PLUGINS_CONFIG_KEY_done = false;
  static get PINNED_PLUGINS_CONFIG_KEY() {
    if (!PluginListPanel.__f_PINNED_PLUGINS_CONFIG_KEY_done) { PluginListPanel.__f_PINNED_PLUGINS_CONFIG_KEY_done = true; PluginListPanel.__f_PINNED_PLUGINS_CONFIG_KEY = "pinnedPlugins"; }
    return PluginListPanel.__f_PINNED_PLUGINS_CONFIG_KEY;
  }
  static set PINNED_PLUGINS_CONFIG_KEY(v) { PluginListPanel.__f_PINNED_PLUGINS_CONFIG_KEY = v; PluginListPanel.__f_PINNED_PLUGINS_CONFIG_KEY_done = true; }
  static __f_CATEGORY_TAGS_done = false;
  static get CATEGORY_TAGS() {
    if (!PluginListPanel.__f_CATEGORY_TAGS_done) { PluginListPanel.__f_CATEGORY_TAGS_done = true; PluginListPanel.__f_CATEGORY_TAGS = ImmutableList.of_("Combat", "Chat", "Item", "Minigame", "Notification", "Plugin Hub", "Skilling", "XP"); }
    return PluginListPanel.__f_CATEGORY_TAGS;
  }
  static set CATEGORY_TAGS(v) { PluginListPanel.__f_CATEGORY_TAGS = v; PluginListPanel.__f_CATEGORY_TAGS_done = true; }
  configManager;
  pluginManager;
  configPanelProvider;
  fakePlugins = new ArrayList();
  externalPluginManager;
  muxer;
  searchBar;
  scrollPane;
  mainPanel;
  pluginList;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    externalPluginManager: { type: "ExternalPluginManager", anns: ["Getter"], ctor: () => ExternalPluginManager },
    muxer: { type: "MultiplexingPluginPanel", anns: ["Getter"], ctor: () => MultiplexingPluginPanel },
  };

  static __ctorParams = {
    5: [{ type: "ConfigManager", ctor: () => ConfigManager }, { type: "PluginManager", ctor: () => PluginManager }, { type: "ExternalPluginManager", ctor: () => ExternalPluginManager }, { type: "EventBus", ctor: () => EventBus }, { type: "Provider" }],
  };

  constructor(configManager, pluginManager, externalPluginManager, eventBus, configPanelProvider) {
    super(false);
    (this.configManager = configManager);
    (this.pluginManager = pluginManager);
    (this.externalPluginManager = externalPluginManager);
    (this.configPanelProvider = configPanelProvider);
    (this.muxer = new (class extends MultiplexingPluginPanel { onAdd(p) {
      eventBus.register(p);
}
onRemove(p) {
      eventBus.unregister(p);
}
 })(this));
    (this.searchBar = new IconTextField());
    this.searchBar.setIcon(IconTextField.Icon.SEARCH);
    this.searchBar.setPreferredSize(new Dimension((PluginPanel.PANEL_WIDTH - 20), 30));
    this.searchBar.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.searchBar.setHoverBackgroundColor(ColorScheme.DARK_GRAY_HOVER_COLOR);
    this.searchBar.getDocument().addDocumentListener(new (class extends DocumentListener { insertUpdate(e) {
      this.onSearchBarChanged();
}
removeUpdate(e) {
      this.onSearchBarChanged();
}
changedUpdate(e) {
      this.onSearchBarChanged();
}
 })());
    PluginListPanel.CATEGORY_TAGS.forEach(__mref(this.searchBar.getSuggestionListModel(), "addElement"));
    setLayout(new BorderLayout());
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    let topPanel = new JPanel();
    topPanel.setBorder(new EmptyBorder(10, 10, 10, 10));
    topPanel.setLayout(new BorderLayout(0, BORDER_OFFSET));
    topPanel.add(this.searchBar, BorderLayout.CENTER);
    add(topPanel, BorderLayout.NORTH);
    (this.mainPanel = new FixedWidthPanel());
    this.mainPanel.setBorder(new EmptyBorder(8, 10, 10, 10));
    this.mainPanel.setLayout(new DynamicGridLayout(0, 1, 0, 5));
    this.mainPanel.setAlignmentX(Component.LEFT_ALIGNMENT);
    let northPanel = new FixedWidthPanel();
    northPanel.setLayout(new BorderLayout());
    northPanel.add(this.mainPanel, BorderLayout.NORTH);
    (this.scrollPane = new JScrollPane(northPanel));
    this.scrollPane.setHorizontalScrollBarPolicy(ScrollPaneConstants.HORIZONTAL_SCROLLBAR_NEVER);
    add(this.scrollPane, BorderLayout.CENTER);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginListPanel.__clinitDone) return;
    PluginListPanel.__clinitDone = true;
  }

  rebuildPluginList() {
    let pinnedPlugins = this.getPinnedPluginNames();
    (this.pluginList = Stream.concat(this.fakePlugins.stream(), this.pluginManager.getPlugins().stream().filter((plugin) => (!plugin.getClass().getAnnotation((PluginDescriptor).class).hidden())).map((plugin) => {
      let descriptor = plugin.getClass().getAnnotation((PluginDescriptor).class);
      let config = this.pluginManager.getPluginConfigProxy(plugin);
      let configDescriptor = ((config == null) ? null : this.configManager.getConfigDescriptor(config));
      let conflicts = this.pluginManager.conflictsForPlugin(plugin).stream().map(__mref(Plugin, "getName")).collect(Collectors.toList());
      return new PluginConfigurationDescriptor(descriptor.name(), descriptor.description(), descriptor.tags(), plugin, config, configDescriptor, conflicts);
})).map((desc) => {
      let listItem = new PluginListItem(this, desc);
      listItem.setPinned(pinnedPlugins.contains(desc.getName().replace(",", "")));
      return listItem;
}).sorted(Comparator.comparing((p) => p.getPluginConfig().getName())).collect(Collectors.toList()));
    this.mainPanel.removeAll();
    this.refresh();
  }

  addFakePlugin(descriptor) {
    Collections.addAll(this.fakePlugins, descriptor);
  }

  refresh() {
    this.pluginList.forEach((listItem) => {
      let plugin = listItem.getPluginConfig().getPlugin();
      if ((plugin != null))
      {
        listItem.setPluginEnabled(this.pluginManager.isPluginActive(plugin));
      }
});
    let scrollBarPosition = this.scrollPane.getVerticalScrollBar().getValue();
    this.onSearchBarChanged();
    this.searchBar.requestFocusInWindow();
    validate();
    this.scrollPane.getVerticalScrollBar().setValue(scrollBarPosition);
  }

  openWithFilter(filter) {
    this.searchBar.setText(filter);
    this.onSearchBarChanged();
    this.muxer.pushState(this);
  }

  onSearchBarChanged() {
    let text = this.searchBar.getText();
    this.pluginList.forEach(__mref(this.mainPanel, "remove"));
    PluginSearch.search(this.pluginList, text).forEach(__mref(this.mainPanel, "add"));
    revalidate();
  }

  openConfigurationPanel(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.openConfigurationPanel$1(...__args);
      if (__args[0] instanceof Plugin) return this.openConfigurationPanel$1(...__args);
      if (__args[0] instanceof PluginConfigurationDescriptor) return this.openConfigurationPanel$1(...__args);
    }
  }

  openConfigurationPanel$1(configGroup) {
    for (const pluginListItem of this.pluginList)
    {
      if (__eq(pluginListItem.getPluginConfig().getName(), configGroup))
      {
        this.openConfigurationPanel(pluginListItem.getPluginConfig());
        break;
      }
    }
  }

  openConfigurationPanel$1(plugin) {
    for (const pluginListItem of this.pluginList)
    {
      if ((pluginListItem.getPluginConfig().getPlugin() == plugin))
      {
        this.openConfigurationPanel(pluginListItem.getPluginConfig());
        break;
      }
    }
  }

  openConfigurationPanel$1(plugin) {
    let panel = this.configPanelProvider.get_();
    panel.init(plugin);
    this.muxer.pushState(this);
    this.muxer.pushState(panel);
  }

  startPlugin(plugin) {
    this.pluginManager.setPluginEnabled(plugin, true);
    try {
      this.pluginManager.startPlugin(plugin);
    }
    catch (ex)
    {
      PluginListPanel.log.warn("Error when starting plugin {}", plugin.getClass().getSimpleName(), ex);
    }
  }

  stopPlugin(plugin) {
    this.pluginManager.setPluginEnabled(plugin, false);
    try {
      this.pluginManager.stopPlugin(plugin);
    }
    catch (ex)
    {
      PluginListPanel.log.warn("Error when stopping plugin {}", plugin.getClass().getSimpleName(), ex);
    }
  }

  getPinnedPluginNames() {
    let config = this.configManager.getConfiguration(PluginListPanel.RUNELITE_GROUP_NAME, PluginListPanel.PINNED_PLUGINS_CONFIG_KEY);
    if ((config == null))
    {
      return Collections.emptyList();
    }
    return Text.fromCSV(config);
  }

  savePinnedPlugins() {
    let value_ = this.pluginList.stream().filter(__mref(PluginListItem, "isPinned")).map((p) => p.getPluginConfig().getName().replace(",", "")).collect(Collectors.joining(","));
    this.configManager.setConfiguration(PluginListPanel.RUNELITE_GROUP_NAME, PluginListPanel.PINNED_PLUGINS_CONFIG_KEY, value_);
  }

  onPluginChanged(event) {
    SwingUtilities.invokeLater(__mref(this, "refresh"));
  }

  getPreferredSize() {
    return new Dimension((PANEL_WIDTH + SCROLLBAR_WIDTH), super.getPreferredSize().height);
  }

  onActivate() {
    super.onActivate();
    if ((this.searchBar.getParent() != null))
    {
      this.searchBar.requestFocusInWindow();
    }
  }

  onExternalPluginsChanged(ev) {
    SwingUtilities.invokeLater(__mref(this, "rebuildPluginList"));
  }

  onProfileChanged(ev) {
    SwingUtilities.invokeLater(__mref(this, "rebuildPluginList"));
  }

}

