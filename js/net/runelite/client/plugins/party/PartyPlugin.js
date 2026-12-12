import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PartyConfig } from './PartyConfig.js';
import { PartyPanel } from './PartyPanel.js';
import { PartyPluginService } from './PartyPluginService.js';
import { PartyPluginServiceImpl } from './PartyPluginServiceImpl.js';
import { PartyWorldMapPoint } from './PartyWorldMapPoint.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { Skill } from '../../../api/Skill.js';
import { Tile } from '../../../api/Tile.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { CommandExecuted } from '../../../api/events/CommandExecuted.js';
import { FocusChanged } from '../../../api/events/FocusChanged.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { SoundEffectID } from '../../../api/gameval/SoundEffectID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { PartyChanged } from '../../events/PartyChanged.js';
import { PartyMemberAvatar } from '../../events/PartyMemberAvatar.js';
import { KeyManager } from '../../input/KeyManager.js';
import { PartyDataService } from '../../party/PartyDataService.js';
import { PartyDataType } from '../../party/PartyDataType.js';
import { PartyMember } from '../../party/PartyMember.js';
import { PartyService } from '../../party/PartyService.js';
import { WSClient } from '../../party/WSClient.js';
import { UserJoin } from '../../party/events/UserJoin.js';
import { UserPart } from '../../party/events/UserPart.js';
import { PartyData } from '../../party/messages/PartyData.js';
import { UserSync } from '../../party/messages/UserSync.js';
import { Plugin } from '../Plugin.js';
import { PartyMemberData } from './data/PartyMemberData.js';
import { PartyTilePingData } from './data/PartyTilePingData.js';
import { MemberColorUpdate } from './messages/MemberColorUpdate.js';
import { TilePing } from './messages/TilePing.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { WorldMapPoint } from '../../ui/overlay/worldmap/WorldMapPoint.js';
import { WorldMapPointManager } from '../../ui/overlay/worldmap/WorldMapPointManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { HotkeyListener } from '../../util/HotkeyListener.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PartyPingOverlay } from './PartyPingOverlay.js';
import { PartyStatusOverlay } from './PartyStatusOverlay.js';

export class PartyPlugin extends Plugin {
  client;
  party;
  partyDataService;
  overlayManager;
  partyPingOverlay;
  partyStatusOverlay;
  wsClient;
  worldMapManager;
  config;
  chatMessageManager;
  clientThread;
  clientToolbar;
  keyManager;
  partyPluginService;
  developerMode;
  partyDataMap = Collections.synchronizedMap(new HashMap());
  pendingTilePings = Collections.synchronizedList(new ArrayList());
  lastLogout;
  panel;
  navButton;
  hotkeyListener = new (class extends HotkeyListener { hotkeyPressed() {
    (this.hotkeyPressed = true);
}
hotkeyReleased() {
    (this.hotkeyPressed = false);
}
 })(() => this.config.pingHotkey());
  hotkeyPressed = false;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    party: { type: "PartyService", anns: ["Inject"], ctor: () => PartyService },
    partyDataService: { type: "PartyDataService", anns: ["Inject"], ctor: () => PartyDataService },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    partyPingOverlay: { type: "PartyPingOverlay", anns: ["Inject"], ctor: () => PartyPingOverlay },
    partyStatusOverlay: { type: "PartyStatusOverlay", anns: ["Inject"], ctor: () => PartyStatusOverlay },
    wsClient: { type: "WSClient", anns: ["Inject"], ctor: () => WSClient },
    worldMapManager: { type: "WorldMapPointManager", anns: ["Inject"], ctor: () => WorldMapPointManager },
    config: { type: "PartyConfig", anns: ["Inject"] },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
    partyPluginService: { type: "PartyPluginService", anns: ["Inject"] },
    developerMode: { type: "boolean", anns: ["Inject","Named(developerMode)"] },
    partyDataMap: { type: "Map", anns: ["Getter"] },
    pendingTilePings: { type: "List", anns: ["Getter"], ctor: () => List },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyPlugin.__clinitDone) return;
    PartyPlugin.__clinitDone = true;
  }

  getPublicModule() {
    return (b) => b.bind((PartyPluginService).class).toProvider(Providers.of_(this.partyPluginService));
  }

  configure(binder) {
    binder.bind((PartyPluginService).class).to((PartyPluginServiceImpl).class);
  }

  startUp() {
    (this.lastLogout = Instant.now());
    (this.panel = injector.getInstance((PartyPanel).class));
    let icon = ImageUtil.loadImageResource((PartyPlugin).class, "panel_icon.png");
    (this.navButton = NavigationButton.builder().tooltip("Party").icon(icon).priority(9).panel(this.panel).build());
    this.clientToolbar.addNavigation(this.navButton);
    this.overlayManager.add(this.partyPingOverlay);
    this.overlayManager.add(this.partyStatusOverlay);
    this.keyManager.registerKeyListener(this.hotkeyListener);
    this.wsClient.registerMessage((TilePing).class);
    this.wsClient.registerMessage((MemberColorUpdate).class);
    this.partyDataService.subscribe(this, PartyDataType.CHARACTER_NAME, PartyDataType.COORD, PartyDataType.ENERGY, PartyDataType.SPEC, PartyDataType.VENGEANCE);
    this.partyDataService.subscribe(this, Skill.HITPOINTS, Skill.PRAYER);
    SwingUtilities.invokeLater(__mref(this, "requestSync"));
  }

  shutDown() {
    (this.lastLogout = null);
    this.clientToolbar.removeNavigation(this.navButton);
    (this.panel = null);
    this.partyDataMap.clear();
    this.pendingTilePings.clear();
    this.worldMapManager.removeIf(__mref((PartyWorldMapPoint).class, "isInstance"));
    this.overlayManager.remove(this.partyPingOverlay);
    this.overlayManager.remove(this.partyStatusOverlay);
    this.keyManager.unregisterKeyListener(this.hotkeyListener);
    this.partyDataService.unsubscribe(this, PartyDataType.values());
    this.partyDataService.unsubscribe(this, Skill.values());
    this.wsClient.unregisterMessage((TilePing).class);
    this.wsClient.unregisterMessage((MemberColorUpdate).class);
  }

  provideConfig(configManager) {
    return configManager.getConfig((PartyConfig).class);
  }

  onFocusChanged(focusChanged) {
    if ((!focusChanged.isFocused()))
    {
      (this.hotkeyPressed = false);
    }
  }

  leaveParty() {
    this.party.changeParty(null);
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), PartyConfig.GROUP))
    {
      this.partyStatusOverlay.updateConfig();
      SwingUtilities.invokeLater(__mref(this.panel, "updateAll"));
      if ((__eq("memberColor", event.getKey()) && (event.getOldValue() != null)))
      {
        this.requestSync();
      }
    }
  }

  onMenuOptionClicked(event) {
    if (((((!this.hotkeyPressed) || this.client.isMenuOpen()) || (!this.party.isInParty())) || (!this.config.pings())))
    {
      return;
    }
    let selectedSceneTile = this.client.getSelectedSceneTile();
    if ((selectedSceneTile == null))
    {
      return;
    }
    let isOnCanvas = false;
    for (const menuEntry of this.client.getMenuEntries())
    {
      if ((menuEntry == null))
      {
        continue;
      }
      if (__eqIgnoreCase("walk here", menuEntry.getOption()))
      {
        (isOnCanvas = true);
      }
    }
    if ((!isOnCanvas))
    {
      return;
    }
    event.consume();
    let tilePing = new TilePing(selectedSceneTile.getWorldLocation());
    this.party.send(tilePing);
  }

  onGameStateChanged(event) {
    if ((event.getGameState() == GameState.LOGIN_SCREEN))
    {
      (this.lastLogout = Instant.now());
    }
  }

  onTilePing(event) {
    if (this.config.pings())
    {
      let partyData = this.getPartyData(event.getMemberId());
      let color = ((partyData != null) ? partyData.getColor() : Color.RED);
      this.pendingTilePings.add(new PartyTilePingData(event.getPoint(), color));
    }
    if (this.config.sounds())
    {
      let point = event.getPoint();
      if (((point.getPlane() != this.client.getPlane()) || (!WorldPoint.isInScene(this.client, point.getX(), point.getY()))))
      {
        return;
      }
      this.clientThread.invoke(() => this.client.playSoundEffect(SoundEffectID.ANVIL_SINGLE_1));
    }
  }

  scheduledTick() {
    if ((this.client.getGameState() == GameState.LOGIN_SCREEN))
    {
      this.checkIdle();
    }
  }

  checkIdle() {
    if ((((this.lastLogout != null) && this.lastLogout.isBefore(Instant.now().minus(30, ChronoUnit.MINUTES))) && this.party.isInParty()))
    {
      PartyPlugin.log.info("Leaving party due to inactivity");
      this.party.changeParty(null);
    }
  }

  requestSync() {
    if (this.party.isInParty())
    {
      let userSync = new UserSync();
      this.party.send(userSync);
    }
  }

  onMemberColorUpdate(event) {
    let partyData = this.getPartyData(event.getMemberId());
    if ((partyData == null))
    {
      return;
    }
    partyData.setColor(event.getColor());
    SwingUtilities.invokeLater(() => this.panel.updateMember(event.getMemberId()));
  }

  onPartyData(event) {
    let member = this.party.getMemberById(event.getMemberId());
    let partyData = this.getPartyData(event.getMemberId());
    if (((member != null) && (partyData != null)))
    {
      partyData.getWorldMapPoint().setWorldPoint(member.getCoord());
    }
    SwingUtilities.invokeLater(() => this.panel.updateMember(event.getMemberId()));
  }

  onUserJoin(event) {
    this.getPartyData(event.getMemberId());
  }

  onUserSync(event) {
    let c = this.getLocalMemberColor();
    if ((c != null))
    {
      this.party.send(new MemberColorUpdate(c));
    }
  }

  onUserPart(event) {
    let removed = this.partyDataMap.remove(event.getMemberId());
    if ((removed != null))
    {
      this.worldMapManager.remove(removed.getWorldMapPoint());
      SwingUtilities.invokeLater(() => this.panel.removeMember(event.getMemberId()));
    }
  }

  onPartyChanged(event) {
    this.partyDataMap.clear();
    this.pendingTilePings.clear();
    this.worldMapManager.removeIf(__mref((PartyWorldMapPoint).class, "isInstance"));
    if ((event.getPartyId() != null))
    {
      this.config.setPreviousPartyId(event.getPassphrase());
    }
    SwingUtilities.invokeLater(__mref(this.panel, "removeAllMembers"));
  }

  onCommandExecuted(commandExecuted) {
    if (((!this.developerMode) || (!__eqIgnoreCase(commandExecuted.getCommand(), "partyinfo"))))
    {
      return;
    }
    this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.GAMEMESSAGE).value_(((("Party " + this.party.getPartyPassphrase()) + " ID ") + this.party.getPartyId())).build());
    this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.GAMEMESSAGE).value_(("Local ID " + this.party.getLocalMember().getMemberId())).build());
    for (const partyMember of this.party.getMembers())
    {
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.GAMEMESSAGE).value_(((("Member " + partyMember.getDisplayName()) + " ") + partyMember.getMemberId())).build());
    }
  }

  onPartyMemberAvatar(event) {
    SwingUtilities.invokeLater(() => this.panel.updateMember(event.getMemberId()));
  }

  getPartyData(uuid) {
    let memberById = this.party.getMemberById(uuid);
    if ((memberById == null))
    {
      return null;
    }
    return this.partyDataMap.computeIfAbsent(uuid, (u) => {
      let worldMapPoint = new PartyWorldMapPoint(new WorldPoint(0, 0, 0), memberById);
      let partyMember = this.party.getLocalMember();
      let isSelf = ((partyMember != null) && __eq(u, partyMember.getMemberId()));
      if ((!isSelf))
      {
        this.worldMapManager.add(worldMapPoint);
      }
      let partyData = new PartyMemberData(uuid, worldMapPoint);
      SwingUtilities.invokeLater(() => this.panel.addMember(partyData));
      return partyData;
});
  }

  getLocalMemberColor() {
    let memberColor = this.config.memberColor();
    if ((memberColor == null))
    {
      let local = this.party.getLocalMember();
      if ((local == null))
      {
        return null;
      }
      let localName = local.getDisplayName();
      (memberColor = ColorUtil.fromObject(localName));
      PartyPlugin.log.debug("Computed member color {} for {}", memberColor, localName);
      this.config.setMemberColor(memberColor);
    }
    return memberColor;
  }

}

