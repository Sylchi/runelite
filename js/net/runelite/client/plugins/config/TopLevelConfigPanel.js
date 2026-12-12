import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { Plugin } from '../Plugin.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { MaterialTab } from '../../ui/components/materialtabs/MaterialTab.js';
import { MaterialTabGroup } from '../../ui/components/materialtabs/MaterialTabGroup.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PluginListPanel } from './PluginListPanel.js';
import { ProfilePanel } from './ProfilePanel.js';

export class TopLevelConfigPanel extends PluginPanel {
  tabGroup;
  layout;
  content;
  eventBus;
  pluginListPanel;
  pluginListPanelTab;
  active = false;
  current;
  removeOnTabChange;

  static __ctorParams = {
    4: [{ type: "EventBus", ctor: () => EventBus }, { type: "PluginListPanel", ctor: () => PluginListPanel }, { type: "ProfilePanel", ctor: () => ProfilePanel }, { type: "Provider" }],
  };

  constructor(eventBus, pluginListPanel, profilePanel, pluginHubPanelProvider) {
    super(false);
    (this.eventBus = eventBus);
    (this.tabGroup = new MaterialTabGroup());
    this.tabGroup.setLayout(new GridLayout(1, 0, 7, 7));
    this.tabGroup.setBorder(new EmptyBorder(10, 10, 0, 10));
    (this.content = new JPanel());
    (this.layout = new CardLayout());
    this.content.setLayout(this.layout);
    setLayout(new BorderLayout());
    add(this.tabGroup, BorderLayout.NORTH);
    add(this.content, BorderLayout.CENTER);
    (this.pluginListPanel = pluginListPanel);
    (this.pluginListPanelTab = this.addTab(pluginListPanel.getMuxer(), "config_icon_lg.png", "Configuration"));
    this.addTab(profilePanel, "profile_icon.png", "Profiles");
    this.addTab(pluginHubPanelProvider, "plugin_hub_icon.png", "Plugin Hub");
    this.tabGroup.select(this.pluginListPanelTab);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TopLevelConfigPanel.__clinitDone) return;
    TopLevelConfigPanel.__clinitDone = true;
  }

  addTab(...__args) {
    if (__args.length === 3) {
      if (__args[0] instanceof PluginPanel && typeof __args[1] === 'string' && typeof __args[2] === 'string') return this.addTab$3(...__args);
      if (typeof __args[1] === 'string' && typeof __args[2] === 'string') return this.addTab$3(...__args);
    }
  }

  addTab$3(panel, image, tooltip) {
    let mt = new MaterialTab(new ImageIcon(ImageUtil.loadImageResource((TopLevelConfigPanel).class, image)), this.tabGroup, null);
    mt.setToolTipText(tooltip);
    this.tabGroup.addTab(mt);
    this.content.add(image, panel.getWrappedPanel());
    this.eventBus.register(panel);
    mt.setOnSelectEvent(() => {
      this.switchTo(image, panel, false);
      return true;
});
    return mt;
  }

  addTab$3(panelProvider, image, tooltip) {
    let mt = new MaterialTab(new ImageIcon(ImageUtil.loadImageResource((TopLevelConfigPanel).class, image)), this.tabGroup, null);
    mt.setToolTipText(tooltip);
    this.tabGroup.addTab(mt);
    mt.setOnSelectEvent(() => {
      let panel = panelProvider.get_();
      this.content.add(image, panel.getWrappedPanel());
      this.eventBus.register(panel);
      this.switchTo(image, panel, true);
      return true;
});
    return mt;
  }

  switchTo(cardName, panel, removeOnTabChange) {
    let doRemove = this.removeOnTabChange;
    let prevPanel = this.current;
    if (this.active)
    {
      prevPanel.onDeactivate();
      panel.onActivate();
    }
    (this.current = panel);
    (this.removeOnTabChange = removeOnTabChange);
    this.layout.show(this.content, cardName);
    if (doRemove)
    {
      this.content.remove(prevPanel.getWrappedPanel());
      this.eventBus.unregister(prevPanel);
    }
    this.content.revalidate();
  }

  onActivate() {
    (this.active = true);
    this.current.onActivate();
  }

  onDeactivate() {
    (this.active = false);
    this.current.onDeactivate();
  }

  openConfigurationPanel(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.openConfigurationPanel$1(...__args);
      if (__args[0] instanceof Plugin) return this.openConfigurationPanel$1(...__args);
    }
  }

  openConfigurationPanel$1(name) {
    this.tabGroup.select(this.pluginListPanelTab);
    this.pluginListPanel.openConfigurationPanel(name);
  }

  openConfigurationPanel$1(plugin) {
    this.tabGroup.select(this.pluginListPanelTab);
    this.pluginListPanel.openConfigurationPanel(plugin);
  }

  openWithFilter(filter) {
    this.tabGroup.select(this.pluginListPanelTab);
    this.pluginListPanel.openWithFilter(filter);
  }

}

