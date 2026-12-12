import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MinimapConfig } from './MinimapConfig.js';
import { MinimapDot } from './MinimapDot.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { SpritePixels } from '../../../api/SpritePixels.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';
import { Double } from '../../../../../../tools/runtime/java/lang/Double.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class MinimapPlugin extends Plugin {
  static __f_DOT_ITEM_done = false;
  static get DOT_ITEM() {
    if (!MinimapPlugin.__f_DOT_ITEM_done) { MinimapPlugin.__f_DOT_ITEM_done = true; MinimapPlugin.__f_DOT_ITEM = 0; }
    return MinimapPlugin.__f_DOT_ITEM;
  }
  static set DOT_ITEM(v) { MinimapPlugin.__f_DOT_ITEM = v; MinimapPlugin.__f_DOT_ITEM_done = true; }
  static __f_DOT_NPC_done = false;
  static get DOT_NPC() {
    if (!MinimapPlugin.__f_DOT_NPC_done) { MinimapPlugin.__f_DOT_NPC_done = true; MinimapPlugin.__f_DOT_NPC = 1; }
    return MinimapPlugin.__f_DOT_NPC;
  }
  static set DOT_NPC(v) { MinimapPlugin.__f_DOT_NPC = v; MinimapPlugin.__f_DOT_NPC_done = true; }
  static __f_DOT_PLAYER_done = false;
  static get DOT_PLAYER() {
    if (!MinimapPlugin.__f_DOT_PLAYER_done) { MinimapPlugin.__f_DOT_PLAYER_done = true; MinimapPlugin.__f_DOT_PLAYER = 2; }
    return MinimapPlugin.__f_DOT_PLAYER;
  }
  static set DOT_PLAYER(v) { MinimapPlugin.__f_DOT_PLAYER = v; MinimapPlugin.__f_DOT_PLAYER_done = true; }
  static __f_DOT_FRIEND_done = false;
  static get DOT_FRIEND() {
    if (!MinimapPlugin.__f_DOT_FRIEND_done) { MinimapPlugin.__f_DOT_FRIEND_done = true; MinimapPlugin.__f_DOT_FRIEND = 3; }
    return MinimapPlugin.__f_DOT_FRIEND;
  }
  static set DOT_FRIEND(v) { MinimapPlugin.__f_DOT_FRIEND = v; MinimapPlugin.__f_DOT_FRIEND_done = true; }
  static __f_DOT_TEAM_done = false;
  static get DOT_TEAM() {
    if (!MinimapPlugin.__f_DOT_TEAM_done) { MinimapPlugin.__f_DOT_TEAM_done = true; MinimapPlugin.__f_DOT_TEAM = 4; }
    return MinimapPlugin.__f_DOT_TEAM;
  }
  static set DOT_TEAM(v) { MinimapPlugin.__f_DOT_TEAM = v; MinimapPlugin.__f_DOT_TEAM_done = true; }
  static __f_DOT_FRIENDSCHAT_done = false;
  static get DOT_FRIENDSCHAT() {
    if (!MinimapPlugin.__f_DOT_FRIENDSCHAT_done) { MinimapPlugin.__f_DOT_FRIENDSCHAT_done = true; MinimapPlugin.__f_DOT_FRIENDSCHAT = 5; }
    return MinimapPlugin.__f_DOT_FRIENDSCHAT;
  }
  static set DOT_FRIENDSCHAT(v) { MinimapPlugin.__f_DOT_FRIENDSCHAT = v; MinimapPlugin.__f_DOT_FRIENDSCHAT_done = true; }
  static __f_DOT_CLAN_done = false;
  static get DOT_CLAN() {
    if (!MinimapPlugin.__f_DOT_CLAN_done) { MinimapPlugin.__f_DOT_CLAN_done = true; MinimapPlugin.__f_DOT_CLAN = 6; }
    return MinimapPlugin.__f_DOT_CLAN;
  }
  static set DOT_CLAN(v) { MinimapPlugin.__f_DOT_CLAN = v; MinimapPlugin.__f_DOT_CLAN_done = true; }
  client;
  config;
  clientThread;
  configManager;
  originalDotSprites;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "MinimapConfig", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MinimapPlugin.__clinitDone) return;
    MinimapPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((MinimapConfig).class);
  }

  startUp() {
    this.clientThread.invokeLater(() => this.updateMinimapWidgetVisibility(this.config.hideMinimap()));
    this.storeOriginalDots();
    this.replaceMapDots();
    this.client.setMinimapZoom(this.config.zoom());
    let zoomLevel = this.configManager.getConfiguration(MinimapConfig.GROUP, "zoomLevel", (double_).class);
    if (((zoomLevel != null) && (zoomLevel > 0)))
    {
      this.client.setMinimapZoom(zoomLevel);
    }
  }

  shutDown() {
    this.clientThread.invokeLater(() => this.updateMinimapWidgetVisibility(false));
    this.restoreOriginalDots();
    this.client.setMinimapZoom(false);
  }

  onGameStateChanged(event) {
    let state = event.getGameState();
    if ((state == GameState.STARTING))
    {
      (this.originalDotSprites = null);
    }
    else
    if (((state == GameState.LOGIN_SCREEN) && (this.originalDotSprites == null)))
    {
      this.storeOriginalDots();
      this.replaceMapDots();
    }
  }

  onConfigChanged(event) {
    if ((!__eq(event.getGroup(), MinimapConfig.GROUP)))
    {
      return;
    }
    if (__eq(event.getKey(), "hideMinimap"))
    {
      this.clientThread.invokeLater(() => this.updateMinimapWidgetVisibility(this.config.hideMinimap()));
      return;
    }
    else
    if (__eq(event.getKey(), "zoom"))
    {
      this.client.setMinimapZoom(this.config.zoom());
      return;
    }
    this.restoreOriginalDots();
    this.replaceMapDots();
  }

  saveZoom() {
    let zoom = this.client.getMinimapZoom();
    this.configManager.setConfiguration(MinimapConfig.GROUP, "zoomLevel", zoom);
  }

  onScriptPostFired(scriptPostFired) {
    if (((scriptPostFired.getScriptId() == ScriptID.TOPLEVEL_REDRAW) || (scriptPostFired.getScriptId() == ScriptID.TOPLEVEL_RESIZE_CUSTOMISE)))
    {
      this.updateMinimapWidgetVisibility(this.config.hideMinimap());
    }
  }

  updateMinimapWidgetVisibility(hide) {
    if ((this.client.getGameState() != GameState.LOGGED_IN))
    {
      return;
    }
    let vanillaHideMinimap = (this.client.getVarbitValue(VarbitID.MINIMAP_TOGGLE) == 1);
    this.setHidden(InterfaceID.ToplevelOsrsStretch.MAP_MINIMAP, (hide || vanillaHideMinimap));
    this.setHidden(InterfaceID.ToplevelOsrsStretch.ORBS, hide);
    this.setHidden(InterfaceID.ToplevelPreEoc.MAP_MINIMAP, (hide || vanillaHideMinimap));
    this.setHidden(InterfaceID.ToplevelPreEoc.ORBS, hide);
  }

  setHidden(widget, hide) {
    let w = this.client.getWidget(widget);
    if ((w != null))
    {
      w.setHidden(hide);
    }
  }

  replaceMapDots() {
    let mapDots = this.client.getMapDots();
    if ((mapDots == null))
    {
      return;
    }
    this.applyDot(mapDots, MinimapPlugin.DOT_ITEM, this.config.itemColor());
    this.applyDot(mapDots, MinimapPlugin.DOT_NPC, this.config.npcColor());
    this.applyDot(mapDots, MinimapPlugin.DOT_PLAYER, this.config.playerColor());
    this.applyDot(mapDots, MinimapPlugin.DOT_FRIEND, this.config.friendColor());
    this.applyDot(mapDots, MinimapPlugin.DOT_TEAM, this.config.teamColor());
    this.applyDot(mapDots, MinimapPlugin.DOT_FRIENDSCHAT, this.config.friendsChatColor());
    this.applyDot(mapDots, MinimapPlugin.DOT_CLAN, this.config.clanChatColor());
  }

  applyDot(mapDots, id, color) {
    if (((id < mapDots.length) && (color != null)))
    {
      (mapDots[id] = MinimapDot.create(this.client, color));
    }
  }

  storeOriginalDots() {
    let originalDots = this.client.getMapDots();
    if ((originalDots == null))
    {
      return;
    }
    (this.originalDotSprites = Arrays.copyOf(originalDots, originalDots.length));
  }

  restoreOriginalDots() {
    let mapDots = this.client.getMapDots();
    if (((this.originalDotSprites == null) || (mapDots == null)))
    {
      return;
    }
    System.arraycopy(this.originalDotSprites, 0, mapDots, 0, mapDots.length);
  }

}

