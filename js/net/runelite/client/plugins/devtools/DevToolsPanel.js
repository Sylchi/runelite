import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DevToolsFrame } from './DevToolsFrame.js';
import { ShellFrame } from './ShellFrame.js';
import { FlatUIDefaultsInspector } from '../../../../../../tools/runtime/com/formdev/flatlaf/extras/FlatUIDefaultsInspector.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { OverlayMenuEntry } from '../../ui/overlay/OverlayMenuEntry.js';
import { Counter } from '../../ui/overlay/infobox/Counter.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Exception } from '../../../../../../tools/runtime/java/lang/Exception.js';
import { DevToolsButton } from './DevToolsButton.js';
import { DevToolsConfig } from './DevToolsConfig.js';
import { DevToolsPlugin } from './DevToolsPlugin.js';
import { InventoryInspector } from './InventoryInspector.js';
import { ScriptInspector } from './ScriptInspector.js';
import { VarInspector } from './VarInspector.js';
import { WidgetInspector } from './WidgetInspector.js';

export class DevToolsPanel extends PluginPanel {
  client;
  clientThread;
  notifier;
  plugin;
  config;
  widgetInspector;
  varInspector;
  scriptInspector;
  inventoryInspector;
  infoBoxManager;
  scheduledExecutorService;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    11: [{ type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "DevToolsPlugin", ctor: () => DevToolsPlugin }, { type: "DevToolsConfig", ctor: () => DevToolsConfig }, { type: "WidgetInspector", ctor: () => WidgetInspector }, { type: "VarInspector", ctor: () => VarInspector }, { type: "ScriptInspector", ctor: () => ScriptInspector }, { type: "InventoryInspector", ctor: () => InventoryInspector }, { type: "Notifier", ctor: () => Notifier }, { type: "InfoBoxManager", ctor: () => InfoBoxManager }, { type: "ScheduledExecutorService" }],
  };

  constructor(client, clientThread, plugin, config, widgetInspector, varInspector, scriptInspector, inventoryInspector, notifier, infoBoxManager, scheduledExecutorService) {
    super();
    (this.client = client);
    (this.clientThread = clientThread);
    (this.plugin = plugin);
    (this.config = config);
    (this.widgetInspector = widgetInspector);
    (this.varInspector = varInspector);
    (this.inventoryInspector = inventoryInspector);
    (this.scriptInspector = scriptInspector);
    (this.notifier = notifier);
    (this.infoBoxManager = infoBoxManager);
    (this.scheduledExecutorService = scheduledExecutorService);
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    add(this.createOptionsPanel());
  }

  static __clinitDone = false;
  static __clinit() {
    if (DevToolsPanel.__clinitDone) return;
    DevToolsPanel.__clinitDone = true;
  }

  createOptionsPanel() {
    let container = new JPanel();
    container.setBackground(ColorScheme.DARK_GRAY_COLOR);
    container.setLayout(new GridLayout(0, 2, 3, 3));
    container.add(this.plugin.getPlayers());
    container.add(this.plugin.getNpcs());
    container.add(this.plugin.getGroundItems());
    container.add(this.plugin.getGroundObjects());
    container.add(this.plugin.getGameObjects());
    container.add(this.plugin.getGraphicsObjects());
    container.add(this.plugin.getWalls());
    container.add(this.plugin.getDecorations());
    container.add(this.plugin.getProjectiles());
    container.add(this.plugin.getLocation());
    container.add(this.plugin.getWorldMapLocation());
    container.add(this.plugin.getTileLocation());
    container.add(this.plugin.getCameraPosition());
    container.add(this.plugin.getZoneBorders());
    container.add(this.plugin.getMapSquares());
    container.add(this.plugin.getLoadingLines());
    container.add(this.plugin.getLineOfSight());
    container.add(this.plugin.getValidMovement());
    container.add(this.plugin.getMovementFlags());
    container.add(this.plugin.getInteracting());
    container.add(this.plugin.getExamine());
    container.add(this.plugin.getDetachedCamera());
    this.plugin.getDetachedCamera().addActionListener((ev) => {
      this.client.setOculusOrbState(((!this.plugin.getDetachedCamera().isActive()) ? 1 : 0));
      this.client.setOculusOrbNormalSpeed(((!this.plugin.getDetachedCamera().isActive()) ? 36 : 12));
});
    container.add(this.plugin.getWidgetInspector());
    this.plugin.getWidgetInspector().addFrame(this.widgetInspector);
    container.add(this.plugin.getVarInspector());
    this.plugin.getVarInspector().addFrame(this.varInspector);
    container.add(this.plugin.getSoundEffects());
    let notificationBtn = new JButton("Notification");
    notificationBtn.addActionListener((e) => this.scheduledExecutorService.schedule(() => this.notifier.notify(this.config.notification(), "Wow!"), 3, TimeUnit.SECONDS));
    container.add(notificationBtn);
    container.add(this.plugin.getScriptInspector());
    this.plugin.getScriptInspector().addFrame(this.scriptInspector);
    let newInfoboxBtn = new JButton("Infobox");
    newInfoboxBtn.addActionListener((e) => {
      let counter = new (class extends Counter { getName() {
        return ("devtools-" + hashCode());
  }
   })(ImageUtil.loadImageResource(getClass(), "devtools_icon.png"), this.plugin, 42);
      counter.getMenuEntries().add(new OverlayMenuEntry(MenuAction.RUNELITE_INFOBOX, "Test", "DevTools"));
      this.infoBoxManager.addInfoBox(counter);
});
    container.add(newInfoboxBtn);
    let clearInfoboxBtn = new JButton("Clear Infobox");
    clearInfoboxBtn.addActionListener((e) => this.infoBoxManager.removeIf((i) => true));
    container.add(clearInfoboxBtn);
    container.add(this.plugin.getInventoryInspector());
    this.plugin.getInventoryInspector().addFrame(this.inventoryInspector);
    let disconnectBtn = new JButton("Disconnect");
    disconnectBtn.addActionListener((e) => this.clientThread.invoke(() => this.client.setGameState(GameState.CONNECTION_LOST)));
    container.add(disconnectBtn);
    container.add(this.plugin.getTileFlags());
    try {
      let sf = this.plugin.getInjector().getInstance((ShellFrame).class);
      container.add(this.plugin.getShell());
      this.plugin.getShell().addFrame(sf);
    }
    catch (__e) {
      if (true)
      {
        DevToolsPanel.log.debug("Shell is not supported", e);
      }
      else if (__e instanceof Exception)
      {
        const e = __e;
        DevToolsPanel.log.info("Shell couldn't be loaded", e);
      }
      else throw __e;
    }
    container.add(this.plugin.getMenus());
    try {
      (FlatUIDefaultsInspector).class.getName();
      let uiDefaultsBtn = this.plugin.getUiDefaultsInspector();
      uiDefaultsBtn.addFrame(new (class extends DevToolsFrame { static null$init() {
        getContentPane().add(FlatUIDefaultsInspector.createInspectorPanel(), BorderLayout.CENTER);
        pack();
}
 })());
      container.add(uiDefaultsBtn);
    }
    catch (e)
    {
    }
    container.add(this.plugin.getWorldEntities());
    return container;
  }

}

