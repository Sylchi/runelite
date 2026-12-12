import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PluginConfigurationDescriptor } from './PluginConfigurationDescriptor.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { ChatColorConfig } from '../../config/ChatColorConfig.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { OverlayMenuClicked } from '../../events/OverlayMenuClicked.js';
import { Plugin } from '../Plugin.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayMenuEntry } from '../../ui/overlay/OverlayMenuEntry.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PluginListPanel } from './PluginListPanel.js';
import { TopLevelConfigPanel } from './TopLevelConfigPanel.js';

export class ConfigPlugin extends Plugin {
  clientToolbar;
  pluginListPanelProvider;
  topLevelConfigPanelProvider;
  configManager;
  runeLiteConfig;
  chatColorConfig;
  topLevelConfigPanel;
  navButton;

  static __fieldAnns = {
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    pluginListPanelProvider: { type: "Provider", anns: ["Inject"] },
    topLevelConfigPanelProvider: { type: "Provider", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    runeLiteConfig: { type: "RuneLiteConfig", anns: ["Inject"] },
    chatColorConfig: { type: "ChatColorConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ConfigPlugin.__clinitDone) return;
    ConfigPlugin.__clinitDone = true;
  }

  startUp() {
    let pluginListPanel = this.pluginListPanelProvider.get_();
    pluginListPanel.addFakePlugin(new PluginConfigurationDescriptor("RuneLite", "RuneLite client settings", ["client", "notification", "size", "position", "window", "chrome", "focus", "font", "overlay", "tooltip", "infobox"], this.runeLiteConfig, this.configManager.getConfigDescriptor(this.runeLiteConfig)), new PluginConfigurationDescriptor("Chat Color", "Recolor chat text", ["colour", "messages"], this.chatColorConfig, this.configManager.getConfigDescriptor(this.chatColorConfig)));
    pluginListPanel.rebuildPluginList();
    (this.topLevelConfigPanel = this.topLevelConfigPanelProvider.get_());
    let icon = ImageUtil.loadImageResource(getClass(), "config_icon.png");
    (this.navButton = NavigationButton.builder().tooltip("Configuration").icon(icon).priority(0).panel(this.topLevelConfigPanel).build());
    this.clientToolbar.addNavigation(this.navButton);
  }

  shutDown() {
    this.clientToolbar.removeNavigation(this.navButton);
  }

  onOverlayMenuClicked(overlayMenuClicked) {
    let overlayMenuEntry = overlayMenuClicked.getEntry();
    if ((overlayMenuEntry.getMenuAction() == MenuAction.RUNELITE_OVERLAY_CONFIG))
    {
      let overlay = overlayMenuClicked.getOverlay();
      let plugin = overlay.getPlugin();
      if ((plugin == null))
      {
        return;
      }
      SwingUtilities.invokeLater(() => {
        this.clientToolbar.openPanel(this.navButton);
        this.topLevelConfigPanel.openConfigurationPanel(plugin.getName());
});
    }
  }

}

