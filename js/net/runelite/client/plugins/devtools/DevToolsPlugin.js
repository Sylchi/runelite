import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DevToolsButton } from './DevToolsButton.js';
import { DevToolsConfig } from './DevToolsConfig.js';
import { DevToolsPanel } from './DevToolsPanel.js';
import { FlatInspector } from '../../../../../../tools/runtime/com/formdev/flatlaf/extras/FlatInspector.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { ImmutableMap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { Ints } from '../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { min } from '../../../../../../tools/runtime/java/lang/Math.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Experience } from '../../../api/Experience.js';
import { IndexedSprite } from '../../../api/IndexedSprite.js';
import { Menu } from '../../../api/Menu.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { PlayerComposition } from '../../../api/PlayerComposition.js';
import { Skill } from '../../../api/Skill.js';
import { VarbitComposition } from '../../../api/VarbitComposition.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ClientTick } from '../../../api/events/ClientTick.js';
import { CommandExecuted } from '../../../api/events/CommandExecuted.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { KitType } from '../../../api/kit/KitType.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { Plugin } from '../Plugin.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { FontManager } from '../../ui/FontManager.js';
import { JagexColors } from '../../ui/JagexColors.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { HotkeyListener } from '../../util/HotkeyListener.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { LoggerFactory } from '../../../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { Class } from '../../../../../../tools/runtime/java/lang/Class.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { CameraOverlay } from './CameraOverlay.js';
import { DevToolsOverlay } from './DevToolsOverlay.js';
import { LocationOverlay } from './LocationOverlay.js';
import { SceneOverlay } from './SceneOverlay.js';
import { SoundEffectOverlay } from './SoundEffectOverlay.js';
import { WorldMapLocationOverlay } from './WorldMapLocationOverlay.js';
import { WorldMapRegionOverlay } from './WorldMapRegionOverlay.js';

export class DevToolsPlugin extends Plugin {
  static __f_PANEL_ICON_done = false;
  static get PANEL_ICON() {
    if (!DevToolsPlugin.__f_PANEL_ICON_done) { DevToolsPlugin.__f_PANEL_ICON_done = true; DevToolsPlugin.__f_PANEL_ICON = ImageUtil.loadImageResource((DevToolsPlugin).class, "devtools_icon.png"); }
    return DevToolsPlugin.__f_PANEL_ICON;
  }
  static set PANEL_ICON(v) { DevToolsPlugin.__f_PANEL_ICON = v; DevToolsPlugin.__f_PANEL_ICON_done = true; }
  static __f_EXAMINE_MENU_ACTIONS_done = false;
  static get EXAMINE_MENU_ACTIONS() {
    if (!DevToolsPlugin.__f_EXAMINE_MENU_ACTIONS_done) { DevToolsPlugin.__f_EXAMINE_MENU_ACTIONS_done = true; DevToolsPlugin.__f_EXAMINE_MENU_ACTIONS = ImmutableList.of_(MenuAction.EXAMINE_ITEM, MenuAction.EXAMINE_ITEM_GROUND, MenuAction.EXAMINE_NPC, MenuAction.EXAMINE_OBJECT); }
    return DevToolsPlugin.__f_EXAMINE_MENU_ACTIONS;
  }
  static set EXAMINE_MENU_ACTIONS(v) { DevToolsPlugin.__f_EXAMINE_MENU_ACTIONS = v; DevToolsPlugin.__f_EXAMINE_MENU_ACTIONS_done = true; }
  client;
  clientToolbar;
  overlayManager;
  overlay;
  locationOverlay;
  sceneOverlay;
  cameraOverlay;
  worldMapLocationOverlay;
  mapRegionOverlay;
  soundEffectOverlay;
  eventBus;
  configManager;
  chatMessageManager;
  config;
  players;
  npcs;
  groundItems;
  groundObjects;
  gameObjects;
  graphicsObjects;
  walls;
  decorations;
  projectiles;
  location;
  zoneBorders;
  mapSquares;
  loadingLines;
  validMovement;
  movementFlags;
  lineOfSight;
  cameraPosition;
  worldMapLocation;
  tileLocation;
  interacting;
  examine;
  detachedCamera;
  widgetInspector;
  varInspector;
  soundEffects;
  scriptInspector;
  inventoryInspector;
  tileFlags;
  shell;
  menus;
  uiDefaultsInspector;
  worldEntities;
  navButton;
  testPanels = new HashMap();
  swingInspectorHotkeyListener = new (class extends HotkeyListener { hotkeyPressed() {
    let window = KeyboardFocusManager.getCurrentKeyboardFocusManager().getActiveWindow();
    try {
      if ((inspector == null))
      {
        let rootPane = window.getRootPane();
        let fi = new FlatInspector(rootPane);
        fi.setEnabled(true);
        (inspector = fi);
        fi.addPropertyChangeListener((ev) => {
          if (((__eq("enabled", ev.getPropertyName()) && (!fi.isEnabled())) && (inspector == ev.getSource())))
          {
            (inspector = null);
          }
  });
      }
      else
      {
        inspector.setEnabled(false);
      }
    }
    catch (__e)
    {
      DevToolsPlugin.log.warn("unable to open swing inspector", e);
      JOptionPane.showMessageDialog(window, "The swing inspector is not available.");
    }
}
 })(() => this.config.swingInspectorHotkey());
  swingInspectorKeyListener = (rawEv) => {
    if ((rawEv instanceof KeyEvent))
    {
      let kev = rawEv;
      if ((kev.getID() == KeyEvent.KEY_PRESSED))
      {
        this.swingInspectorHotkeyListener.keyPressed(kev);
      }
      else
      if ((kev.getID() == KeyEvent.KEY_RELEASED))
      {
        this.swingInspectorHotkeyListener.keyReleased(kev);
      }
    }
};

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  getClient() {
    return this.client;
  }

  setClient(v) {
    this.client = v;
  }

  getClientToolbar() {
    return this.clientToolbar;
  }

  setClientToolbar(v) {
    this.clientToolbar = v;
  }

  getOverlayManager() {
    return this.overlayManager;
  }

  setOverlayManager(v) {
    this.overlayManager = v;
  }

  getOverlay() {
    return this.overlay;
  }

  setOverlay(v) {
    this.overlay = v;
  }

  getLocationOverlay() {
    return this.locationOverlay;
  }

  setLocationOverlay(v) {
    this.locationOverlay = v;
  }

  getSceneOverlay() {
    return this.sceneOverlay;
  }

  setSceneOverlay(v) {
    this.sceneOverlay = v;
  }

  getCameraOverlay() {
    return this.cameraOverlay;
  }

  setCameraOverlay(v) {
    this.cameraOverlay = v;
  }

  getWorldMapLocationOverlay() {
    return this.worldMapLocationOverlay;
  }

  setWorldMapLocationOverlay(v) {
    this.worldMapLocationOverlay = v;
  }

  getMapRegionOverlay() {
    return this.mapRegionOverlay;
  }

  setMapRegionOverlay(v) {
    this.mapRegionOverlay = v;
  }

  getSoundEffectOverlay() {
    return this.soundEffectOverlay;
  }

  setSoundEffectOverlay(v) {
    this.soundEffectOverlay = v;
  }

  getEventBus() {
    return this.eventBus;
  }

  setEventBus(v) {
    this.eventBus = v;
  }

  getConfigManager() {
    return this.configManager;
  }

  setConfigManager(v) {
    this.configManager = v;
  }

  getChatMessageManager() {
    return this.chatMessageManager;
  }

  setChatMessageManager(v) {
    this.chatMessageManager = v;
  }

  getConfig() {
    return this.config;
  }

  setConfig(v) {
    this.config = v;
  }

  getPlayers() {
    return this.players;
  }

  setPlayers(v) {
    this.players = v;
  }

  getNpcs() {
    return this.npcs;
  }

  setNpcs(v) {
    this.npcs = v;
  }

  getGroundItems() {
    return this.groundItems;
  }

  setGroundItems(v) {
    this.groundItems = v;
  }

  getGroundObjects() {
    return this.groundObjects;
  }

  setGroundObjects(v) {
    this.groundObjects = v;
  }

  getGameObjects() {
    return this.gameObjects;
  }

  setGameObjects(v) {
    this.gameObjects = v;
  }

  getGraphicsObjects() {
    return this.graphicsObjects;
  }

  setGraphicsObjects(v) {
    this.graphicsObjects = v;
  }

  getWalls() {
    return this.walls;
  }

  setWalls(v) {
    this.walls = v;
  }

  getDecorations() {
    return this.decorations;
  }

  setDecorations(v) {
    this.decorations = v;
  }

  getProjectiles() {
    return this.projectiles;
  }

  setProjectiles(v) {
    this.projectiles = v;
  }

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  getZoneBorders() {
    return this.zoneBorders;
  }

  setZoneBorders(v) {
    this.zoneBorders = v;
  }

  getMapSquares() {
    return this.mapSquares;
  }

  setMapSquares(v) {
    this.mapSquares = v;
  }

  getLoadingLines() {
    return this.loadingLines;
  }

  setLoadingLines(v) {
    this.loadingLines = v;
  }

  getValidMovement() {
    return this.validMovement;
  }

  setValidMovement(v) {
    this.validMovement = v;
  }

  getMovementFlags() {
    return this.movementFlags;
  }

  setMovementFlags(v) {
    this.movementFlags = v;
  }

  getLineOfSight() {
    return this.lineOfSight;
  }

  setLineOfSight(v) {
    this.lineOfSight = v;
  }

  getCameraPosition() {
    return this.cameraPosition;
  }

  setCameraPosition(v) {
    this.cameraPosition = v;
  }

  getWorldMapLocation() {
    return this.worldMapLocation;
  }

  setWorldMapLocation(v) {
    this.worldMapLocation = v;
  }

  getTileLocation() {
    return this.tileLocation;
  }

  setTileLocation(v) {
    this.tileLocation = v;
  }

  getInteracting() {
    return this.interacting;
  }

  setInteracting(v) {
    this.interacting = v;
  }

  getExamine() {
    return this.examine;
  }

  setExamine(v) {
    this.examine = v;
  }

  getDetachedCamera() {
    return this.detachedCamera;
  }

  setDetachedCamera(v) {
    this.detachedCamera = v;
  }

  getWidgetInspector() {
    return this.widgetInspector;
  }

  setWidgetInspector(v) {
    this.widgetInspector = v;
  }

  getVarInspector() {
    return this.varInspector;
  }

  setVarInspector(v) {
    this.varInspector = v;
  }

  getSoundEffects() {
    return this.soundEffects;
  }

  setSoundEffects(v) {
    this.soundEffects = v;
  }

  getScriptInspector() {
    return this.scriptInspector;
  }

  setScriptInspector(v) {
    this.scriptInspector = v;
  }

  getInventoryInspector() {
    return this.inventoryInspector;
  }

  setInventoryInspector(v) {
    this.inventoryInspector = v;
  }

  getTileFlags() {
    return this.tileFlags;
  }

  setTileFlags(v) {
    this.tileFlags = v;
  }

  getShell() {
    return this.shell;
  }

  setShell(v) {
    this.shell = v;
  }

  getMenus() {
    return this.menus;
  }

  setMenus(v) {
    this.menus = v;
  }

  getUiDefaultsInspector() {
    return this.uiDefaultsInspector;
  }

  setUiDefaultsInspector(v) {
    this.uiDefaultsInspector = v;
  }

  getWorldEntities() {
    return this.worldEntities;
  }

  setWorldEntities(v) {
    this.worldEntities = v;
  }

  getNavButton() {
    return this.navButton;
  }

  setNavButton(v) {
    this.navButton = v;
  }

  getTestPanels() {
    return this.testPanels;
  }

  setTestPanels(v) {
    this.testPanels = v;
  }

  getSwingInspectorHotkeyListener() {
    return this.swingInspectorHotkeyListener;
  }

  setSwingInspectorHotkeyListener(v) {
    this.swingInspectorHotkeyListener = v;
  }

  getSwingInspectorKeyListener() {
    return this.swingInspectorKeyListener;
  }

  setSwingInspectorKeyListener(v) {
    this.swingInspectorKeyListener = v;
  }

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "DevToolsOverlay", anns: ["Inject"], ctor: () => DevToolsOverlay },
    locationOverlay: { type: "LocationOverlay", anns: ["Inject"], ctor: () => LocationOverlay },
    sceneOverlay: { type: "SceneOverlay", anns: ["Inject"], ctor: () => SceneOverlay },
    cameraOverlay: { type: "CameraOverlay", anns: ["Inject"], ctor: () => CameraOverlay },
    worldMapLocationOverlay: { type: "WorldMapLocationOverlay", anns: ["Inject"], ctor: () => WorldMapLocationOverlay },
    mapRegionOverlay: { type: "WorldMapRegionOverlay", anns: ["Inject"], ctor: () => WorldMapRegionOverlay },
    soundEffectOverlay: { type: "SoundEffectOverlay", anns: ["Inject"], ctor: () => SoundEffectOverlay },
    eventBus: { type: "EventBus", anns: ["Inject"], ctor: () => EventBus },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
    config: { type: "DevToolsConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DevToolsPlugin.__clinitDone) return;
    DevToolsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((DevToolsConfig).class);
  }

  startUp() {
    (this.players = new DevToolsButton("Players"));
    (this.npcs = new DevToolsButton("NPCs"));
    (this.groundItems = new DevToolsButton("Ground Items"));
    (this.groundObjects = new DevToolsButton("Ground Objects"));
    (this.gameObjects = new DevToolsButton("Game Objects"));
    (this.graphicsObjects = new DevToolsButton("Graphics Objects"));
    (this.walls = new DevToolsButton("Walls"));
    (this.decorations = new DevToolsButton("Decorations"));
    (this.projectiles = new DevToolsButton("Projectiles"));
    (this.location = new DevToolsButton("Location"));
    (this.worldMapLocation = new DevToolsButton("World Map Location"));
    (this.tileLocation = new DevToolsButton("Tile Location"));
    (this.cameraPosition = new DevToolsButton("Camera Position"));
    (this.zoneBorders = new DevToolsButton("Zone Borders"));
    (this.mapSquares = new DevToolsButton("Map Squares"));
    (this.loadingLines = new DevToolsButton("Loading Lines"));
    (this.lineOfSight = new DevToolsButton("Line Of Sight"));
    (this.validMovement = new DevToolsButton("Valid Movement"));
    (this.movementFlags = new DevToolsButton("Movement Flags"));
    (this.interacting = new DevToolsButton("Interacting"));
    (this.examine = new DevToolsButton("Examine"));
    (this.detachedCamera = new DevToolsButton("Detached Camera"));
    (this.widgetInspector = new DevToolsButton("Widget Inspector"));
    (this.varInspector = new DevToolsButton("Var Inspector"));
    (this.soundEffects = new DevToolsButton("Sound Effects"));
    (this.scriptInspector = new DevToolsButton("Script Inspector"));
    (this.inventoryInspector = new DevToolsButton("Inventory Inspector"));
    (this.tileFlags = new DevToolsButton("Tile flags"));
    (this.shell = new DevToolsButton("Shell"));
    (this.menus = new DevToolsButton("Menus"));
    (this.uiDefaultsInspector = new DevToolsButton("Swing Defaults"));
    (this.worldEntities = new DevToolsButton("World Entities"));
    this.overlayManager.add(this.overlay);
    this.overlayManager.add(this.locationOverlay);
    this.overlayManager.add(this.sceneOverlay);
    this.overlayManager.add(this.cameraOverlay);
    this.overlayManager.add(this.worldMapLocationOverlay);
    this.overlayManager.add(this.mapRegionOverlay);
    this.overlayManager.add(this.soundEffectOverlay);
    let panel = injector.getInstance((DevToolsPanel).class);
    (this.navButton = NavigationButton.builder().tooltip("Developer Tools").icon(DevToolsPlugin.PANEL_ICON).priority(1).panel(panel).popup(Map.of_("Add panel", __mref(this, "addTestPanel"))).build());
    this.clientToolbar.addNavigation(this.navButton);
    this.eventBus.register(this.soundEffectOverlay);
    Toolkit.getDefaultToolkit().addAWTEventListener(this.swingInspectorKeyListener, AWTEvent.KEY_EVENT_MASK);
  }

  shutDown() {
    this.eventBus.unregister(this.soundEffectOverlay);
    this.overlayManager.remove(this.overlay);
    this.overlayManager.remove(this.locationOverlay);
    this.overlayManager.remove(this.sceneOverlay);
    this.overlayManager.remove(this.cameraOverlay);
    this.overlayManager.remove(this.worldMapLocationOverlay);
    this.overlayManager.remove(this.mapRegionOverlay);
    this.overlayManager.remove(this.soundEffectOverlay);
    this.clientToolbar.removeNavigation(this.navButton);
    Toolkit.getDefaultToolkit().removeAWTEventListener(this.swingInspectorKeyListener);
    for (const tp of this.testPanels.values())
    {
      this.clientToolbar.removeNavigation(tp.navBtn);
    }
    this.testPanels.clear();
  }

  onCommandExecuted(commandExecuted) {
    let args = commandExecuted.getArguments();
    switch (commandExecuted.getCommand().toLowerCase()) {
      case "logger":
      case "getvarp":
      case "setvarp":
      case "getvarb":
      case "setvarb":
      case "addxp":
      case "setstat":
      case "anim":
      case "gfx":
      case "transform":
      case "wear":
      case "tex":
      case "alpha":
      case "zsort":
      case "sound":
      case "msg":
      case "setconf":
      case "getconf":
      case "modicons":
    }
  }

  onMenuEntryAdded(event) {
    if ((!this.examine.isActive()))
    {
      return;
    }
    let action = MenuAction.of_(event.getType());
    if (DevToolsPlugin.EXAMINE_MENU_ACTIONS.contains(action))
    {
      let entry = event.getMenuEntry();
      let identifier = event.getIdentifier();
      let info = "ID: ";
      if ((action == MenuAction.EXAMINE_NPC))
      {
        let npc = entry.getNpc();
        (npc != null);
        (info += npc.getId());
      }
      else
      {
        (info += identifier);
        if ((action == MenuAction.EXAMINE_OBJECT))
        {
          let point = WorldPoint.fromScene(this.client, entry.getParam0(), entry.getParam1(), this.client.getPlane());
          (info += (((" X: " + point.getX()) + " Y: ") + point.getY()));
        }
      }
      entry.setTarget(((entry.getTarget() + " ") + ColorUtil.prependColorTag((("(" + info) + ")"), JagexColors.MENU_TARGET)));
    }
  }

  onScriptCallbackEvent(ev) {
    if (__eq("devtoolsEnabled", ev.getEventName()))
    {
      (this.client.getIntStack()[(this.client.getIntStackSize() - 1)] = 1);
    }
  }

  onClientTick(clientTick) {
    if ((this.menus.isActive() && (!this.client.isMenuOpen())))
    {
      for (let i = 0; (i < 100); (i++))
      {
        let i_ = i;
        if (((i % 30) == 0))
        {
          let parent = this.client.createMenuEntry(1).setOption(("pmenu" + i)).setTarget((((i % 60) == 0) ? "devtools devtools devtools devtools" : "devtools")).setType(MenuAction.RUNELITE);
          let submenu = parent.createSubMenu();
          for (let j = 0; (j < 4); (j++))
          {
            let j_ = j;
            submenu.createMenuEntry(0).setOption(("submenu" + j)).setTarget("devtools").setType(MenuAction.RUNELITE).onClick((c) => this.client.addChatMessage(ChatMessageType.GAMEMESSAGE, "", ((("menu " + i_) + " sub ") + j_), null));
          }
          continue;
        }
        this.client.createMenuEntry(1).setOption(("menu" + i)).setTarget("devtools").setType(MenuAction.RUNELITE).onClick((c) => this.client.addChatMessage(ChatMessageType.GAMEMESSAGE, "", ("menu " + i_), null));
      }
    }
  }

  addTestPanel() {
    let id = 0;
    while (this.testPanels.containsKey(id))
    {
      (id++);
    }
    this.clientToolbar.addNavigation(new TestPanel(id, DevToolsPlugin.PANEL_ICON).navBtn);
  }

  static loadFieldNames(clazz) {
    DevToolsPlugin.__clinit();
    let map = ImmutableMap.builder();
    try {
      for (const f of clazz.getDeclaredFields())
      {
        map.put(f.getInt(null), f.getName());
      }
    }
    catch (e)
    {
      DevToolsPlugin.log.debug("Failed to load fields", e);
    }
    return map.build();
  }

}


export class TestPanel extends PluginPanel {
  id = 0;
  navBtn;

  static __ctorParams = {
    2: [{ type: "int" }, { type: "BufferedImage", ctor: () => BufferedImage }],
  };

  constructor(id, icon) {
    super(...arguments);
    (this.id = id);
    testPanels.put(id, this);
    add(new JLabel(("Test panel " + id)));
    let out = new BufferedImage(icon.getWidth(), icon.getHeight(), BufferedImage.TYPE_INT_ARGB);
    let g2d = out.createGraphics();
    g2d.drawImage(icon, 0, 0, null);
    g2d.setColor(Color.RED);
    g2d.setFont(FontManager.getRunescapeBoldFont());
    g2d.drawString(("" + id), 0, icon.getHeight());
    g2d.dispose();
    (this.navBtn = NavigationButton.builder().tooltip("Test Panel").icon(out).priority(1).id(("devtools" + id)).panel(this).popup(Map.of_("remove", __mref(this, "remove"))).build());
  }

  static __clinitDone = false;
  static __clinit() {
    if (TestPanel.__clinitDone) return;
    TestPanel.__clinitDone = true;
  }

  remove() {
    clientToolbar.removeNavigation(this.navBtn);
    testPanels.remove(this.id);
  }

}

