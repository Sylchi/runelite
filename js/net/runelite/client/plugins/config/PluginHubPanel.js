import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FixedWidthPanel } from './FixedWidthPanel.js';
import { PluginSearch } from './PluginSearch.js';
import { SearchablePlugin } from './SearchablePlugin.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { HashMultimap } from '../../../../../../tools/runtime/com/google/common/collect/HashMultimap.js';
import { ImmutableMap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { Multimap } from '../../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { Sets } from '../../../../../../tools/runtime/com/google/common/collect/Sets.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Config } from '../../config/Config.js';
import { ExternalPluginsChanged } from '../../events/ExternalPluginsChanged.js';
import { ExternalPluginClient } from '../../externalplugins/ExternalPluginClient.js';
import { ExternalPluginManager } from '../../externalplugins/ExternalPluginManager.js';
import { PluginHubManifest } from '../../externalplugins/PluginHubManifest.js';
import { Plugin } from '../Plugin.js';
import { PluginManager } from '../PluginManager.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../ui/DynamicGridLayout.js';
import { FontManager } from '../../ui/FontManager.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { IconTextField } from '../../ui/components/IconTextField.js';
import { VirtualList } from '../../ui/components/VirtualList.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { LinkBrowser } from '../../util/LinkBrowser.js';
import { SwingUtil } from '../../util/SwingUtil.js';
import { Class } from '../../../../../../tools/runtime/java/lang/Class.js';
import { Short } from '../../../../../../tools/runtime/java/lang/Short.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { TopLevelConfigPanel } from './TopLevelConfigPanel.js';

export class PluginHubPanel extends PluginPanel {
  static __f_LIST_BORDER_done = false;
  static get LIST_BORDER() {
    if (!PluginHubPanel.__f_LIST_BORDER_done) { PluginHubPanel.__f_LIST_BORDER_done = true; PluginHubPanel.__f_LIST_BORDER = 7; }
    return PluginHubPanel.__f_LIST_BORDER;
  }
  static set LIST_BORDER(v) { PluginHubPanel.__f_LIST_BORDER = v; PluginHubPanel.__f_LIST_BORDER_done = true; }
  static __f_MISSING_ICON;
  static get MISSING_ICON() {
    PluginHubPanel.__clinit();
    return PluginHubPanel.__f_MISSING_ICON;
  }
  static set MISSING_ICON(v) { PluginHubPanel.__clinit(); PluginHubPanel.__f_MISSING_ICON = v; }
  static __f_HELP_ICON;
  static get HELP_ICON() {
    PluginHubPanel.__clinit();
    return PluginHubPanel.__f_HELP_ICON;
  }
  static set HELP_ICON(v) { PluginHubPanel.__clinit(); PluginHubPanel.__f_HELP_ICON = v; }
  static __f_CONFIGURE_ICON;
  static get CONFIGURE_ICON() {
    PluginHubPanel.__clinit();
    return PluginHubPanel.__f_CONFIGURE_ICON;
  }
  static set CONFIGURE_ICON(v) { PluginHubPanel.__clinit(); PluginHubPanel.__f_CONFIGURE_ICON = v; }
  static __f_PLUGIN_UNAVAILABLE_ICON;
  static get PLUGIN_UNAVAILABLE_ICON() {
    PluginHubPanel.__clinit();
    return PluginHubPanel.__f_PLUGIN_UNAVAILABLE_ICON;
  }
  static set PLUGIN_UNAVAILABLE_ICON(v) { PluginHubPanel.__clinit(); PluginHubPanel.__f_PLUGIN_UNAVAILABLE_ICON = v; }
  static __f_SPACES_done = false;
  static get SPACES() {
    if (!PluginHubPanel.__f_SPACES_done) { PluginHubPanel.__f_SPACES_done = true; PluginHubPanel.__f_SPACES = Pattern.compile(" +"); }
    return PluginHubPanel.__f_SPACES;
  }
  static set SPACES(v) { PluginHubPanel.__f_SPACES = v; PluginHubPanel.__f_SPACES_done = true; }
  topLevelConfigPanel;
  externalPluginManager;
  pluginManager;
  externalPluginClient;
  executor;
  iconLoadQueue = new ArrayDeque();
  searchBar;
  error = new JPanel();
  refreshing;
  list = new (class extends VirtualList { getIndexNearPosition(y) {
    return (Math.trunc(y / (PluginView.HEIGHT + PluginView.SEPARATOR)));
}
getItemPosition(index) {
    return new Rectangle(PluginHubPanel.LIST_BORDER, (index * (PluginView.HEIGHT + PluginView.SEPARATOR)), (getWidth() - (PluginHubPanel.LIST_BORDER * 2)), PluginView.HEIGHT);
}
createView(recycle, item) {
    if ((recycle == null))
    {
      (recycle = new PluginView());
    }
    recycle.setItem(item);
    return recycle;
}
 })();
  plugins = null;
  lastManifest;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    5: [{ type: "TopLevelConfigPanel", ctor: () => TopLevelConfigPanel }, { type: "ExternalPluginManager", ctor: () => ExternalPluginManager }, { type: "PluginManager", ctor: () => PluginManager }, { type: "ExternalPluginClient", ctor: () => ExternalPluginClient }, { type: "ScheduledExecutorService" }],
  };

  constructor(topLevelConfigPanel, externalPluginManager, pluginManager, externalPluginClient, executor) {
    super(false);
    (this.topLevelConfigPanel = topLevelConfigPanel);
    (this.externalPluginManager = externalPluginManager);
    (this.pluginManager = pluginManager);
    (this.externalPluginClient = externalPluginClient);
    (this.executor = executor);
    {
      let refresh = "this could just be a lambda, but no, it has to be abstracted";
      getInputMap(WHEN_ANCESTOR_OF_FOCUSED_COMPONENT).put(KeyStroke.getKeyStroke(KeyEvent.VK_F5, 0), refresh);
      getActionMap().put(refresh, new (class extends AbstractAction { actionPerformed(e) {
        this.reloadPluginList();
}
 })());
    }
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    (this.searchBar = new IconTextField());
    this.searchBar.setIcon(IconTextField.Icon.SEARCH);
    this.searchBar.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.searchBar.setHoverBackgroundColor(ColorScheme.DARK_GRAY_HOVER_COLOR);
    this.searchBar.getDocument().addDocumentListener(new (class extends DocumentListener { insertUpdate(e) {
      executor.execute(__mref(PluginHubPanel.this_, "filter"));
}
removeUpdate(e) {
      executor.execute(__mref(PluginHubPanel.this_, "filter"));
}
changedUpdate(e) {
      executor.execute(__mref(PluginHubPanel.this_, "filter"));
}
 })());
    let externalPluginWarning = new JLabel("<html>Plugin Hub plugins are provided by third parties not affiliated with RuneLite. <u>Click here to learn more.</u></html>");
    externalPluginWarning.setBorder(new EmptyBorder(5, 5, 5, 5));
    externalPluginWarning.setOpaque(true);
    externalPluginWarning.addMouseListener(new (class extends MouseAdapter { mouseClicked(e) {
      LinkBrowser.browse("https://github.com/runelite/runelite/wiki/Plugin-Hub-Review");
}
 })());
    (this.refreshing = new JLabel("Loading..."));
    this.refreshing.setHorizontalAlignment(JLabel.CENTER);
    let mainPanelWrapper = new FixedWidthPanel();
    mainPanelWrapper.setLayout(new BorderLayout());
    let northPanel = new JPanel();
    northPanel.setLayout(new FlowLayout(FlowLayout.CENTER, 0, 0));
    northPanel.add(this.refreshing);
    northPanel.add(this.error);
    mainPanelWrapper.add(northPanel, BorderLayout.NORTH);
    mainPanelWrapper.add(this.list, BorderLayout.CENTER);
    this.error.setVisible(false);
    this.error.setLayout(new DynamicGridLayout(0, 1));
    this.error.add(new JLabel("Downloading the plugin manifest failed"));
    let retry = new JButton("Retry");
    retry.addActionListener((l) => this.reloadPluginList());
    this.error.add(retry);
    let scrollPane = new JScrollPane();
    scrollPane.setHorizontalScrollBarPolicy(ScrollPaneConstants.HORIZONTAL_SCROLLBAR_NEVER);
    scrollPane.setPreferredSize(new Dimension(28672, 28672));
    scrollPane.setViewportView(mainPanelWrapper);
    {
      let layout = new GroupLayout(this);
      setLayout(layout);
      layout.setVerticalGroup(layout.createSequentialGroup().addGap(10).addComponent(externalPluginWarning).addGap(7).addComponent(this.searchBar, 30, 30, 30).addGap(10).addComponent(scrollPane));
      layout.setHorizontalGroup(layout.createParallelGroup().addGroup(layout.createSequentialGroup().addGap(10).addComponent(externalPluginWarning).addGap(10)).addGroup(layout.createSequentialGroup().addGap(10).addComponent(this.searchBar).addGap(10)).addComponent(scrollPane));
    }
    revalidate();
    this.refreshing.setVisible(false);
    this.reloadPluginList();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginHubPanel.__clinitDone) return;
    PluginHubPanel.__clinitDone = true;
    let missingIcon = ImageUtil.loadImageResource((PluginHubPanel).class, "pluginhub_missingicon.png");
    (PluginHubPanel.MISSING_ICON = new ImageIcon(missingIcon));
    let helpIcon = ImageUtil.loadImageResource((PluginHubPanel).class, "pluginhub_help.png");
    (PluginHubPanel.HELP_ICON = new ImageIcon(helpIcon));
    let configureIcon = ImageUtil.loadImageResource((PluginHubPanel).class, "pluginhub_configure.png");
    (PluginHubPanel.CONFIGURE_ICON = new ImageIcon(configureIcon));
    (PluginHubPanel.PLUGIN_UNAVAILABLE_ICON = new ImageIcon(ImageUtil.loadImageResource((PluginHubPanel).class, "mdi_alert.png")));
  }

  pumpIconQueue() {
    let pi;
    do
    {
      {
        (pi = this.iconLoadQueue.poll());
        if ((pi == null))
        {
          return;
        }
        (pi.queued = false);
      }
    }
    while (pi.load());
    {
      if (__isEmpty(this.iconLoadQueue))
      {
        return;
      }
    }
    this.executor.submit(__mref(this, "pumpIconQueue"));
  }

  reloadPluginList(...__args) {
    if (__args.length === 0) {
      return this.reloadPluginList$0(...__args);
    }
    if (__args.length === 2) {
      return this.reloadPluginList$2(...__args);
    }
  }

  reloadPluginList$0() {
    if (this.refreshing.isVisible())
    {
      return;
    }
    this.refreshing.setVisible(true);
    this.error.setVisible(false);
    this.list.setModel(null);
    this.executor.submit(() => {
      let manifest;
      try {
        (manifest = this.externalPluginClient.downloadManifestFull());
      }
      catch (__e)
      {
        PluginHubPanel.log.error("", e);
        SwingUtilities.invokeLater(() => {
          this.refreshing.setVisible(false);
          this.error.setVisible(true);
  });
        return;
      }
      let pluginCounts = Collections.emptyMap();
      try {
        (pluginCounts = this.externalPluginClient.getPluginCounts());
      }
      catch (e)
      {
        PluginHubPanel.log.warn("unable to download plugin counts", e);
      }
      this.reloadPluginList(manifest, pluginCounts);
});
  }

  reloadPluginList$2(manifest, pluginCounts) {
    (this.lastManifest = manifest);
    let display = manifest.getDisplay().stream().collect(ImmutableMap.toImmutableMap(__mref(PluginHubManifest.DisplayData, "getInternalName"), Function.identity()));
    let jars = manifest.getJars().stream().collect(ImmutableMap.toImmutableMap(__mref(PluginHubManifest.JarData, "getInternalName"), Function.identity()));
    let loadedPlugins = HashMultimap.create();
    for (const p of this.pluginManager.getPlugins())
    {
      let clazz = p.getClass();
      let iname = ExternalPluginManager.getInternalName(clazz);
      if ((iname != null))
      {
        loadedPlugins.put(iname, p);
      }
    }
    let installed = new HashSet(this.externalPluginManager.getInstalledExternalPlugins());
    (this.plugins = Sets.union(display.keySet(), loadedPlugins.keySet()).stream().map((id) => new PluginItem(display.get_(id), jars.get_(id), loadedPlugins.get_(id), pluginCounts.getOrDefault(id, (-1)), installed.contains(id))).collect(Collectors.toList()));
    SwingUtilities.invokeLater(() => {
      if ((!this.refreshing.isVisible()))
      {
        return;
      }
      this.refreshing.setVisible(false);
      this.refreshing.getParent().revalidate();
      this.executor.execute(__mref(PluginHubPanel.this_, "filter"));
});
  }

  filter() {
    if ((this.refreshing.isVisible() || (this.plugins == null)))
    {
      return;
    }
    let query = this.searchBar.getText();
    let isSearching = ((query != null) && (!__isEmpty(query.trim())));
    let pluginItems;
    if (isSearching)
    {
      (pluginItems = PluginSearch.search(this.plugins, query));
    }
    else
    {
      (pluginItems = this.plugins.stream().filter((p) => (p.isInstalled() || (p.getJarData() != null))).sorted(Comparator.comparing((PluginItem, p) => (p.getJarData() == null)).thenComparing(__mref(PluginItem, "isInstalled")).thenComparingInt(__mref(PluginItem, "getUserCount")).reversed().thenComparing((p) => p.manifest.getDisplayName())).collect(Collectors.toList()));
    }
    SwingUtilities.invokeLater(() => {
      this.list.setModel(pluginItems);
});
  }

  onActivate() {
    revalidate();
    this.reloadPluginList();
    this.searchBar.setText("");
    this.searchBar.requestFocusInWindow();
  }

  onDeactivate() {
    this.list.setModel(null);
    this.refreshing.setVisible(false);
    (this.plugins = null);
    (this.lastManifest = null);
    {
      for (let pi = undefined; ((pi = this.iconLoadQueue.poll()) != null); )
      {
        (pi.queued = false);
      }
    }
  }

  onExternalPluginsChanged(ev) {
    if (((!this.refreshing.isVisible()) && (this.lastManifest != null)))
    {
      this.refreshing.setVisible(true);
      let pluginCounts = ((this.plugins == null) ? Collections.emptyMap() : this.plugins.stream().collect(Collectors.toMap((pi) => pi.manifest.getInternalName(), __mref(PluginItem, "getUserCount"))));
      this.executor.submit(() => this.reloadPluginList(this.lastManifest, pluginCounts));
    }
  }

}


export class PluginIcon extends JLabel {
  manifest;
  queued;

  static __fieldAnns = {
    manifest: { type: "PluginHubManifest.DisplayData", anns: ["Nullable"] },
  };

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setIcon(MISSING_ICON);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginIcon.__clinitDone) return;
    PluginIcon.__clinitDone = true;
  }

  setManifest(manifest) {
    (this.manifest = (manifest.hasIcon() ? manifest : null));
    setIcon(MISSING_ICON);
    this.enqueue();
  }

  enqueue() {
    if ((this.manifest != null))
    {
      {
        if ((!this.queued))
        {
          (this.queued = true);
          iconLoadQueue.add(this);
          if ((iconLoadQueue.size() == 1))
          {
            executor.submit(__mref(PluginHubPanel.this_, "pumpIconQueue"));
          }
        }
      }
    }
  }

  load() {
    let m = this.manifest;
    if ((m == null))
    {
      return true;
    }
    try {
      let img = externalPluginClient.downloadIcon(m);
      SwingUtilities.invokeLater(() => {
        if ((this.manifest == m))
        {
          setIcon(new ImageIcon(img));
        }
        else
        {
          this.enqueue();
        }
});
    }
    catch (e)
    {
      log.info("Cannot download icon for plugin \"{}\"", m.getInternalName(), e);
    }
    return false;
  }

}


export class PluginItem {
  manifest;
  jarData;
  loadedPlugins;
  keywords = new ArrayList();
  userCount = 0;
  installed;

  static __fieldAnns = {
    jarData: { type: "PluginHubManifest.JarData", anns: ["Getter","Nullable"] },
    keywords: { type: "List", anns: ["Getter"], ctor: () => List },
    userCount: { type: "int", anns: ["Getter"] },
    installed: { type: "boolean", anns: ["Getter"] },
  };

  static __ctorParams = {
    5: [{ type: "DisplayData" }, { type: "JarData" }, { type: "Collection", ctor: () => Collection }, { type: "int" }, { type: "boolean" }],
  };

  constructor(newManifest, jarData, loadedPlugins, userCount, installed) {
    if ((newManifest != null))
    {
      (this.manifest = newManifest);
    }
    else
    {
      (this.manifest = ExternalPluginManager.getDisplayData(loadedPlugins.iterator().next().getClass()));
    }
    (this.jarData = jarData);
    (this.userCount = userCount);
    (this.installed = installed);
    (this.loadedPlugins = loadedPlugins);
    Collections.addAll(this.keywords, SPACES.split(this.manifest.getDisplayName().toLowerCase()));
    if ((this.manifest.getDescription() != null))
    {
      Collections.addAll(this.keywords, SPACES.split(this.manifest.getDescription().toLowerCase()));
    }
    Collections.addAll(this.keywords, this.manifest.getAuthor().toLowerCase());
    if ((this.manifest.getTags() != null))
    {
      Collections.addAll(this.keywords, this.manifest.getTags());
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginItem.__clinitDone) return;
    PluginItem.__clinitDone = true;
  }

  getSearchableName() {
    return this.manifest.getDisplayName();
  }

  installs() {
    return this.userCount;
  }

}


export class PluginView extends JPanel {
  static __f_SEPARATOR_done = false;
  static get SEPARATOR() {
    if (!PluginView.__f_SEPARATOR_done) { PluginView.__f_SEPARATOR_done = true; PluginView.__f_SEPARATOR = 5; }
    return PluginView.__f_SEPARATOR;
  }
  static set SEPARATOR(v) { PluginView.__f_SEPARATOR = v; PluginView.__f_SEPARATOR_done = true; }
  static __f_HEIGHT_done = false;
  static get HEIGHT() {
    if (!PluginView.__f_HEIGHT_done) { PluginView.__f_HEIGHT_done = true; PluginView.__f_HEIGHT = 86; }
    return PluginView.__f_HEIGHT;
  }
  static set HEIGHT(v) { PluginView.__f_HEIGHT = v; PluginView.__f_HEIGHT_done = true; }
  static __f_ICON_WIDTH_done = false;
  static get ICON_WIDTH() {
    if (!PluginView.__f_ICON_WIDTH_done) { PluginView.__f_ICON_WIDTH_done = true; PluginView.__f_ICON_WIDTH = 48; }
    return PluginView.__f_ICON_WIDTH;
  }
  static set ICON_WIDTH(v) { PluginView.__f_ICON_WIDTH = v; PluginView.__f_ICON_WIDTH_done = true; }
  static __f_BOTTOM_LINE_HEIGHT_done = false;
  static get BOTTOM_LINE_HEIGHT() {
    if (!PluginView.__f_BOTTOM_LINE_HEIGHT_done) { PluginView.__f_BOTTOM_LINE_HEIGHT_done = true; PluginView.__f_BOTTOM_LINE_HEIGHT = 16; }
    return PluginView.__f_BOTTOM_LINE_HEIGHT;
  }
  static set BOTTOM_LINE_HEIGHT(v) { PluginView.__f_BOTTOM_LINE_HEIGHT = v; PluginView.__f_BOTTOM_LINE_HEIGHT_done = true; }
  item;
  pluginName = new JLabel();
  author = new JLabel();
  version = new JLabel();
  description = new JLabel();
  icon = new PluginIcon();
  badge = new JLabel();
  configure = new JButton(CONFIGURE_ICON);
  addrm = new JButton();
  addrmListener;

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setBackground(ColorScheme.DARKER_GRAY_COLOR);
    setOpaque(true);
    let layout = new GroupLayout(this);
    setLayout(layout);
    this.pluginName.setFont(FontManager.getRunescapeBoldFont());
    this.author.setFont(FontManager.getRunescapeSmallFont());
    this.version.setFont(FontManager.getRunescapeSmallFont());
    this.description.setVerticalAlignment(JLabel.TOP);
    this.icon.setHorizontalAlignment(JLabel.CENTER);
    let help = new JButton(HELP_ICON);
    SwingUtil.removeButtonDecorations(help);
    help.setBorder(null);
    help.setToolTipText("Open help");
    help.addActionListener((ev) => LinkBrowser.browse(("https://runelite.net/plugin-hub/show/" + this.item.manifest.getInternalName())));
    SwingUtil.removeButtonDecorations(this.configure);
    this.configure.setToolTipText("Configure");
    this.configure.setBorder(null);
    this.configure.addActionListener((e) => {
      if ((this.item.loadedPlugins.size() == 1))
      {
        let plugin = this.item.loadedPlugins.iterator().next();
        let cfg = pluginManager.getPluginConfigProxy(plugin);
        if ((cfg != null))
        {
          topLevelConfigPanel.openConfigurationPanel(plugin);
          return;
        }
      }
      topLevelConfigPanel.openWithFilter(this.item.manifest.getInternalName());
});
    this.addrm.setFocusPainted(false);
    this.addrm.addActionListener((ev) => this.addrmListener.actionPerformed(ev));
    layout.setHorizontalGroup(layout.createSequentialGroup().addGroup(layout.createParallelGroup().addComponent(this.badge, GroupLayout.Alignment.TRAILING).addComponent(this.icon, PluginView.ICON_WIDTH, PluginView.ICON_WIDTH, PluginView.ICON_WIDTH)).addGap(5).addGroup(layout.createParallelGroup().addGroup(layout.createSequentialGroup().addComponent(this.pluginName, 0, GroupLayout.PREFERRED_SIZE, Short.MAX_VALUE).addPreferredGap(LayoutStyle.ComponentPlacement.RELATED, GroupLayout.PREFERRED_SIZE, Short.MAX_VALUE).addComponent(this.author, 0, GroupLayout.PREFERRED_SIZE, Short.MAX_VALUE)).addComponent(this.description, 0, GroupLayout.PREFERRED_SIZE, Short.MAX_VALUE).addGroup(layout.createSequentialGroup().addComponent(this.version, 0, GroupLayout.PREFERRED_SIZE, Short.MAX_VALUE).addPreferredGap(LayoutStyle.ComponentPlacement.RELATED, GroupLayout.PREFERRED_SIZE, 100).addComponent(help, 0, 24, 24).addComponent(this.configure, 0, 24, 24).addComponent(this.addrm, 0, 57, GroupLayout.PREFERRED_SIZE).addGap(5))));
    let lineHeight = this.description.getFontMetrics(this.description.getFont()).getHeight();
    layout.setVerticalGroup(layout.createParallelGroup().addComponent(this.badge, GroupLayout.Alignment.TRAILING).addComponent(this.icon, PluginView.HEIGHT, GroupLayout.DEFAULT_SIZE, PluginView.HEIGHT).addGroup(layout.createSequentialGroup().addGap(5).addGroup(layout.createParallelGroup(GroupLayout.Alignment.BASELINE).addComponent(this.pluginName).addComponent(this.author)).addPreferredGap(LayoutStyle.ComponentPlacement.RELATED, GroupLayout.PREFERRED_SIZE, Short.MAX_VALUE).addComponent(this.description, lineHeight, GroupLayout.PREFERRED_SIZE, (lineHeight * 2)).addPreferredGap(LayoutStyle.ComponentPlacement.RELATED, GroupLayout.PREFERRED_SIZE, Short.MAX_VALUE).addGroup(layout.createParallelGroup(GroupLayout.Alignment.BASELINE).addComponent(this.version, PluginView.BOTTOM_LINE_HEIGHT, PluginView.BOTTOM_LINE_HEIGHT, PluginView.BOTTOM_LINE_HEIGHT).addComponent(help, PluginView.BOTTOM_LINE_HEIGHT, PluginView.BOTTOM_LINE_HEIGHT, PluginView.BOTTOM_LINE_HEIGHT).addComponent(this.configure, PluginView.BOTTOM_LINE_HEIGHT, PluginView.BOTTOM_LINE_HEIGHT, PluginView.BOTTOM_LINE_HEIGHT).addComponent(this.addrm, PluginView.BOTTOM_LINE_HEIGHT, PluginView.BOTTOM_LINE_HEIGHT, PluginView.BOTTOM_LINE_HEIGHT)).addGap(5)));
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginView.__clinitDone) return;
    PluginView.__clinitDone = true;
  }

  setItem(item) {
    (this.item = item);
    let manifest = item.manifest;
    this.pluginName.setText(manifest.getDisplayName());
    this.pluginName.setToolTipText(manifest.getDisplayName());
    this.author.setText(manifest.getAuthor());
    this.author.setToolTipText(manifest.getAuthor());
    this.version.setText(manifest.getVersion());
    this.version.setToolTipText(manifest.getVersion());
    let descriptionText = manifest.getDescription();
    if ((item.jarData == null))
    {
      if ((!Strings.isNullOrEmpty(manifest.getUnavailableReason())))
      {
        (descriptionText = manifest.getUnavailableReason());
      }
      else
      {
        (descriptionText = "Plugin is incompatible, requires update by its author");
      }
    }
    if ((descriptionText == null))
    {
      (descriptionText = "");
    }
    if ((!descriptionText.startsWith("<html>")))
    {
      (descriptionText = (("<html>" + HtmlEscapers.htmlEscaper().escape(descriptionText)) + "</html>"));
    }
    this.description.setText(descriptionText);
    this.description.setToolTipText(descriptionText);
    this.icon.setManifest(manifest);
    if ((item.jarData == null))
    {
      this.badge.setIcon(PLUGIN_UNAVAILABLE_ICON);
      this.badge.setToolTipText(descriptionText);
    }
    else
    {
      this.badge.setIcon(null);
      this.badge.setToolTipText(null);
    }
    this.configure.setVisible((!__isEmpty(item.loadedPlugins)));
    let install = ((!item.installed) && (item.jarData != null));
    let update = (((item.jarData != null) && (!__isEmpty(item.loadedPlugins))) && (!__eq(item.jarData, ExternalPluginManager.getJarData(item.loadedPlugins.iterator().next().getClass()))));
    let remove = (item.installed && (!update));
    if (install)
    /* unhandled stmt lambda */;
    else
    if (remove)
    /* unhandled stmt lambda */;
    else
    if (update)
    /* unhandled stmt lambda */;
    else
    /* unhandled stmt lambda */;
    this.addrm.setBorder(new LineBorder(this.addrm.getBackground().darker()));
  }

}

