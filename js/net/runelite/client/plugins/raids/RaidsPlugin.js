import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Raid } from './Raid.js';
import { RaidRoom } from './RaidRoom.js';
import { RaidsConfig } from './RaidsConfig.js';
import { RaidsOverlay } from './RaidsOverlay.js';
import { RaidsTimer } from './RaidsTimer.js';
import { RoomType } from './RoomType.js';
import { RotationSolver } from './RotationSolver.js';
import { Joiner } from '../../../../../../tools/runtime/com/google/common/base/Joiner.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { GameState } from '../../../api/GameState.js';
import { InstanceTemplates } from '../../../api/InstanceTemplates.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { SCENE_SIZE } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { Tile } from '../../../api/Tile.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatClient } from '../../chat/ChatClient.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatCommandManager } from '../../chat/ChatCommandManager.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ChatInput } from '../../events/ChatInput.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { KeyManager } from '../../input/KeyManager.js';
import { Plugin } from '../Plugin.js';
import { RaidReset } from './events/RaidReset.js';
import { RaidScouted } from './events/RaidScouted.js';
import { Layout } from './solver/Layout.js';
import { LayoutSolver } from './solver/LayoutSolver.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { HotkeyListener } from '../../util/HotkeyListener.js';
import { ImageCapture } from '../../util/ImageCapture.js';
import { Text } from '../../util/Text.js';
import { sanitize } from '../../util/Text.js';
import { Exception } from '../../../../../../tools/runtime/java/lang/Exception.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class RaidsPlugin extends Plugin {
  static __f_LOBBY_PLANE_done = false;
  static get LOBBY_PLANE() {
    if (!RaidsPlugin.__f_LOBBY_PLANE_done) { RaidsPlugin.__f_LOBBY_PLANE_done = true; RaidsPlugin.__f_LOBBY_PLANE = 3; }
    return RaidsPlugin.__f_LOBBY_PLANE;
  }
  static set LOBBY_PLANE(v) { RaidsPlugin.__f_LOBBY_PLANE = v; RaidsPlugin.__f_LOBBY_PLANE_done = true; }
  static __f_SECOND_FLOOR_PLANE_done = false;
  static get SECOND_FLOOR_PLANE() {
    if (!RaidsPlugin.__f_SECOND_FLOOR_PLANE_done) { RaidsPlugin.__f_SECOND_FLOOR_PLANE_done = true; RaidsPlugin.__f_SECOND_FLOOR_PLANE = 2; }
    return RaidsPlugin.__f_SECOND_FLOOR_PLANE;
  }
  static set SECOND_FLOOR_PLANE(v) { RaidsPlugin.__f_SECOND_FLOOR_PLANE = v; RaidsPlugin.__f_SECOND_FLOOR_PLANE_done = true; }
  static __f_ROOMS_PER_PLANE_done = false;
  static get ROOMS_PER_PLANE() {
    if (!RaidsPlugin.__f_ROOMS_PER_PLANE_done) { RaidsPlugin.__f_ROOMS_PER_PLANE_done = true; RaidsPlugin.__f_ROOMS_PER_PLANE = 8; }
    return RaidsPlugin.__f_ROOMS_PER_PLANE;
  }
  static set ROOMS_PER_PLANE(v) { RaidsPlugin.__f_ROOMS_PER_PLANE = v; RaidsPlugin.__f_ROOMS_PER_PLANE_done = true; }
  static __f_AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE_done = false;
  static get AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE() {
    if (!RaidsPlugin.__f_AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE_done) { RaidsPlugin.__f_AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE_done = true; RaidsPlugin.__f_AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE = 4; }
    return RaidsPlugin.__f_AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE;
  }
  static set AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE(v) { RaidsPlugin.__f_AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE = v; RaidsPlugin.__f_AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE_done = true; }
  static __f_RAID_START_MESSAGE_done = false;
  static get RAID_START_MESSAGE() {
    if (!RaidsPlugin.__f_RAID_START_MESSAGE_done) { RaidsPlugin.__f_RAID_START_MESSAGE_done = true; RaidsPlugin.__f_RAID_START_MESSAGE = "The raid has begun!"; }
    return RaidsPlugin.__f_RAID_START_MESSAGE;
  }
  static set RAID_START_MESSAGE(v) { RaidsPlugin.__f_RAID_START_MESSAGE = v; RaidsPlugin.__f_RAID_START_MESSAGE_done = true; }
  static __f_LEVEL_COMPLETE_MESSAGE_done = false;
  static get LEVEL_COMPLETE_MESSAGE() {
    if (!RaidsPlugin.__f_LEVEL_COMPLETE_MESSAGE_done) { RaidsPlugin.__f_LEVEL_COMPLETE_MESSAGE_done = true; RaidsPlugin.__f_LEVEL_COMPLETE_MESSAGE = "level complete!"; }
    return RaidsPlugin.__f_LEVEL_COMPLETE_MESSAGE;
  }
  static set LEVEL_COMPLETE_MESSAGE(v) { RaidsPlugin.__f_LEVEL_COMPLETE_MESSAGE = v; RaidsPlugin.__f_LEVEL_COMPLETE_MESSAGE_done = true; }
  static __f_RAID_COMPLETE_MESSAGE_done = false;
  static get RAID_COMPLETE_MESSAGE() {
    if (!RaidsPlugin.__f_RAID_COMPLETE_MESSAGE_done) { RaidsPlugin.__f_RAID_COMPLETE_MESSAGE_done = true; RaidsPlugin.__f_RAID_COMPLETE_MESSAGE = "Congratulations - your raid is complete!"; }
    return RaidsPlugin.__f_RAID_COMPLETE_MESSAGE;
  }
  static set RAID_COMPLETE_MESSAGE(v) { RaidsPlugin.__f_RAID_COMPLETE_MESSAGE = v; RaidsPlugin.__f_RAID_COMPLETE_MESSAGE_done = true; }
  static __f_DECIMAL_FORMAT_done = false;
  static get DECIMAL_FORMAT() {
    if (!RaidsPlugin.__f_DECIMAL_FORMAT_done) { RaidsPlugin.__f_DECIMAL_FORMAT_done = true; RaidsPlugin.__f_DECIMAL_FORMAT = new DecimalFormat("###.##"); }
    return RaidsPlugin.__f_DECIMAL_FORMAT;
  }
  static set DECIMAL_FORMAT(v) { RaidsPlugin.__f_DECIMAL_FORMAT = v; RaidsPlugin.__f_DECIMAL_FORMAT_done = true; }
  static __f_POINTS_FORMAT_done = false;
  static get POINTS_FORMAT() {
    if (!RaidsPlugin.__f_POINTS_FORMAT_done) { RaidsPlugin.__f_POINTS_FORMAT_done = true; RaidsPlugin.__f_POINTS_FORMAT = new DecimalFormat("#,###"); }
    return RaidsPlugin.__f_POINTS_FORMAT;
  }
  static set POINTS_FORMAT(v) { RaidsPlugin.__f_POINTS_FORMAT = v; RaidsPlugin.__f_POINTS_FORMAT_done = true; }
  static __f_LAYOUT_COMMAND_done = false;
  static get LAYOUT_COMMAND() {
    if (!RaidsPlugin.__f_LAYOUT_COMMAND_done) { RaidsPlugin.__f_LAYOUT_COMMAND_done = true; RaidsPlugin.__f_LAYOUT_COMMAND = "!layout"; }
    return RaidsPlugin.__f_LAYOUT_COMMAND;
  }
  static set LAYOUT_COMMAND(v) { RaidsPlugin.__f_LAYOUT_COMMAND = v; RaidsPlugin.__f_LAYOUT_COMMAND_done = true; }
  static __f_MAX_LAYOUT_LEN_done = false;
  static get MAX_LAYOUT_LEN() {
    if (!RaidsPlugin.__f_MAX_LAYOUT_LEN_done) { RaidsPlugin.__f_MAX_LAYOUT_LEN_done = true; RaidsPlugin.__f_MAX_LAYOUT_LEN = 300; }
    return RaidsPlugin.__f_MAX_LAYOUT_LEN;
  }
  static set MAX_LAYOUT_LEN(v) { RaidsPlugin.__f_MAX_LAYOUT_LEN = v; RaidsPlugin.__f_MAX_LAYOUT_LEN_done = true; }
  runeLiteConfig;
  chatMessageManager;
  infoBoxManager;
  client;
  config;
  overlayManager;
  overlay;
  layoutSolver;
  spriteManager;
  clientThread;
  chatCommandManager;
  chatClient;
  scheduledExecutorService;
  keyManager;
  imageCapture;
  eventBus;
  roomWhitelist = new HashSet();
  roomBlacklist = new HashSet();
  rotationWhitelist = new HashSet();
  layoutWhitelist = new HashSet();
  raid;
  inRaidChambers;
  raidPartyID = 0;
  timer;
  screenshotHotkeyListener = new (class extends HotkeyListener { hotkeyPressed() {
    this.clientThread.invoke(__mref(RaidsPlugin.this_, "screenshotScoutOverlay"));
}
 })(() => this.config.screenshotHotkey());

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    runeLiteConfig: { type: "RuneLiteConfig", anns: ["Inject"] },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "RaidsConfig", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "RaidsOverlay", anns: ["Inject"], ctor: () => RaidsOverlay },
    layoutSolver: { type: "LayoutSolver", anns: ["Inject"], ctor: () => LayoutSolver },
    spriteManager: { type: "SpriteManager", anns: ["Inject"], ctor: () => SpriteManager },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    chatCommandManager: { type: "ChatCommandManager", anns: ["Inject"], ctor: () => ChatCommandManager },
    chatClient: { type: "ChatClient", anns: ["Inject"], ctor: () => ChatClient },
    scheduledExecutorService: { type: "ScheduledExecutorService", anns: ["Inject"] },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
    imageCapture: { type: "ImageCapture", anns: ["Inject"], ctor: () => ImageCapture },
    eventBus: { type: "EventBus", anns: ["Inject"], ctor: () => EventBus },
    roomWhitelist: { type: "Set", anns: ["Getter"] },
    roomBlacklist: { type: "Set", anns: ["Getter"] },
    rotationWhitelist: { type: "Set", anns: ["Getter"] },
    layoutWhitelist: { type: "Set", anns: ["Getter"] },
    raid: { type: "Raid", anns: ["Setter(AccessLevel.PACKAGE)","Getter"], ctor: () => Raid },
    inRaidChambers: { type: "boolean", anns: ["Getter"] },
    raidPartyID: { type: "int", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RaidsPlugin.__clinitDone) return;
    RaidsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((RaidsConfig).class);
  }

  configure(binder) {
    binder.bind((RaidsOverlay).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.updateLists();
    this.clientThread.invokeLater(__mref(this, "scoutRaid"));
    this.chatCommandManager.registerCommandAsync(RaidsPlugin.LAYOUT_COMMAND, __mref(this, "lookupRaid"), __mref(this, "submitRaid"));
    this.keyManager.registerKeyListener(this.screenshotHotkeyListener);
  }

  shutDown() {
    this.chatCommandManager.unregisterCommand(RaidsPlugin.LAYOUT_COMMAND);
    this.overlayManager.remove(this.overlay);
    this.infoBoxManager.removeInfoBox(this.timer);
    (this.timer = null);
    (this.inRaidChambers = false);
    this.reset();
    this.keyManager.unregisterKeyListener(this.screenshotHotkeyListener);
  }

  onConfigChanged(event) {
    if ((!__eq(event.getGroup(), "raids")))
    {
      return;
    }
    if (__eq(event.getKey(), "raidsTimer"))
    {
      this.updateInfoBoxState();
      return;
    }
    this.updateLists();
  }

  onVarbitChanged(event) {
    if ((event.getVarpId() == VarPlayerID.RAIDS_PARTY_GROUPHOLDER))
    {
      let inRaid = this.inRaidChambers;
      let prevRaidID = this.raidPartyID;
      (this.raidPartyID = event.getValue());
      if ((this.client.getGameState() == GameState.LOGGED_IN))
      {
        if (((!inRaid) || (((prevRaidID != (-1)) && (this.raidPartyID != (-1))) && (prevRaidID != this.raidPartyID))))
        {
          RaidsPlugin.log.debug("Raid party has been dissolved");
          this.reset();
        }
      }
    }
    if ((event.getVarbitId() == VarbitID.RAIDS_CLIENT_INDUNGEON))
    {
      let inRaid = (event.getValue() == 1);
      (this.inRaidChambers = inRaid);
      if ((this.client.getGameState() == GameState.LOGGED_IN))
      {
        if (inRaid)
        {
          this.scoutRaid();
        }
        else
        if ((this.raidPartyID == (-1)))
        {
          RaidsPlugin.log.debug("Raid has ended");
          this.reset();
        }
      }
    }
  }

  onChatMessage(event) {
    if ((this.inRaidChambers && (event.getType() == ChatMessageType.FRIENDSCHATNOTIFICATION)))
    {
      let message = Text.removeTags(event.getMessage());
      if ((this.config.raidsTimer() && message.startsWith(RaidsPlugin.RAID_START_MESSAGE)))
      {
        (this.timer = new RaidsTimer(this, Instant.now(), this.config));
        this.spriteManager.getSpriteAsync(SpriteID.SideiconsInterface.RAIDING_PARTY, 0, this.timer);
        this.infoBoxManager.addInfoBox(this.timer);
      }
      if (((this.timer != null) && message.contains(RaidsPlugin.LEVEL_COMPLETE_MESSAGE)))
      {
        this.timer.timeFloor();
      }
      if (message.startsWith(RaidsPlugin.RAID_COMPLETE_MESSAGE))
      {
        if ((this.timer != null))
        {
          this.timer.timeOlm();
          this.timer.setStopped(true);
        }
        if (this.config.pointsMessage())
        {
          let totalPoints = this.client.getVarbitValue(VarbitID.RAIDS_CLIENT_PARTYSCORE);
          let personalPoints = this.client.getVarpValue(VarPlayerID.RAIDS_PLAYERSCORE);
          let percentage = (personalPoints / (totalPoints / 100));
          let chatMessage = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Total points: ").append(ChatColorType.HIGHLIGHT).append(RaidsPlugin.POINTS_FORMAT.format(totalPoints)).append(ChatColorType.NORMAL).append(", Personal points: ").append(ChatColorType.HIGHLIGHT).append(RaidsPlugin.POINTS_FORMAT.format(personalPoints)).append(ChatColorType.NORMAL).append(" (").append(ChatColorType.HIGHLIGHT).append(RaidsPlugin.DECIMAL_FORMAT.format(percentage)).append(ChatColorType.NORMAL).append("%)").build();
          this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.FRIENDSCHATNOTIFICATION).runeLiteFormattedMessage(chatMessage).build());
        }
      }
    }
  }

  onGameStateChanged(event) {
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.scoutRaid();
    }
  }

  scoutRaid() {
    if ((this.client.getGameState() != GameState.LOGGED_IN))
    {
      return;
    }
    (this.inRaidChambers = (this.client.getVarbitValue(VarbitID.RAIDS_CLIENT_INDUNGEON) == 1));
    if ((!this.inRaidChambers))
    {
      return;
    }
    let firstSolve = (this.raid == null);
    (this.raid = this.buildRaid(this.raid));
    if ((this.raid == null))
    {
      RaidsPlugin.log.debug("Failed to build raid");
      return;
    }
    if ((this.raid.getLayout() == null))
    {
      let layout = this.layoutSolver.findLayout(this.raid.toCode());
      if ((layout == null))
      {
        RaidsPlugin.log.debug("Could not find layout match");
        (this.raid = null);
        return;
      }
      this.raid.updateLayout(layout);
    }
    let rooms = this.raid.getCombatRooms();
    RotationSolver.solve(rooms);
    this.raid.setCombatRooms(rooms);
    if ((this.config.layoutMessage() && firstSolve))
    {
      this.sendRaidLayoutMessage();
    }
    this.eventBus.post(new RaidScouted(this.raid, firstSolve));
  }

  sendRaidLayoutMessage() {
    let layout = getRaid().getLayout().toCodeString();
    let rooms = getRaid().toRoomString();
    let raidData = ((("[" + layout) + "]: ") + rooms);
    let layoutMessage = new ChatMessageBuilder().append(ChatColorType.HIGHLIGHT).append("Layout: ").append(ChatColorType.NORMAL).append(raidData).build();
    this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.FRIENDSCHATNOTIFICATION).runeLiteFormattedMessage(layoutMessage).build());
  }

  updateInfoBoxState() {
    if (((this.timer != null) && (!this.inRaidChambers)))
    {
      this.infoBoxManager.removeInfoBox(this.timer);
      (this.timer = null);
    }
  }

  updateLists() {
    this.updateList(this.roomWhitelist, this.config.whitelistedRooms());
    this.updateList(this.roomBlacklist, this.config.blacklistedRooms());
    this.updateList(this.layoutWhitelist, this.config.whitelistedLayouts());
    this.rotationWhitelist.clear();
    for (const line of this.config.whitelistedRotations().split("\\n"))
    {
      this.rotationWhitelist.add(line.toLowerCase().replace(" ", ""));
    }
  }

  updateList(list, input) {
    list.clear();
    for (const s of Text.fromCSV(input.toLowerCase()))
    {
      if (__eq(s, "unknown"))
      {
        list.add("unknown (combat)");
        list.add("unknown (puzzle)");
      }
      else
      {
        list.add(s);
      }
    }
  }

  getRotationMatches() {
    let combatRooms = this.raid.getCombatRooms();
    let rotation = Arrays.stream(combatRooms).map(__mref(RaidRoom, "getName")).map(__mref(String, "toLowerCase")).collect(Collectors.joining(","));
    return this.rotationWhitelist.contains(rotation);
  }

  findLobbyBase() {
    let tiles = this.client.getScene().getTiles()[RaidsPlugin.LOBBY_PLANE];
    for (let x = 0; (x < SCENE_SIZE); (x++))
    {
      for (let y = 0; (y < SCENE_SIZE); (y++))
      {
        if (((tiles[x][y] == null) || (tiles[x][y].getWallObject() == null)))
        {
          continue;
        }
        if ((tiles[x][y].getWallObject().getId() == ObjectID.BLACK_WALL))
        {
          return tiles[x][y].getSceneLocation();
        }
      }
    }
    return null;
  }

  buildRaid(from) {
    let raid = from;
    if ((raid == null))
    {
      let gridBase = this.findLobbyBase();
      if ((gridBase == null))
      {
        return null;
      }
      let lobbyIndex = this.findLobbyIndex(gridBase);
      if ((lobbyIndex == null))
      {
        return null;
      }
      (raid = new Raid(new WorldPoint((this.client.getBaseX() + gridBase.getX()), (this.client.getBaseY() + gridBase.getY()), RaidsPlugin.LOBBY_PLANE), lobbyIndex));
    }
    let baseX = (raid.getLobbyIndex() % RaidsPlugin.AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE);
    let baseY = (((raid.getLobbyIndex() % RaidsPlugin.ROOMS_PER_PLANE) > (RaidsPlugin.AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE - 1)) ? 1 : 0);
    for (let i = 0; (i < raid.getRooms().length); (i++))
    {
      let x = (i % RaidsPlugin.AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE);
      let y = (((i % RaidsPlugin.ROOMS_PER_PLANE) > (RaidsPlugin.AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE - 1)) ? 1 : 0);
      let plane = ((i > (RaidsPlugin.ROOMS_PER_PLANE - 1)) ? RaidsPlugin.SECOND_FLOOR_PLANE : RaidsPlugin.LOBBY_PLANE);
      (x = (x - baseX));
      (y = (y - baseY));
      (x = (raid.getGridBase().getX() + (x * RaidRoom.ROOM_MAX_SIZE)));
      (y = (raid.getGridBase().getY() - (y * RaidRoom.ROOM_MAX_SIZE)));
      (x = (x - this.client.getBaseX()));
      (y = (y - this.client.getBaseY()));
      if (((x < (1 - RaidRoom.ROOM_MAX_SIZE)) || (x >= SCENE_SIZE)))
      {
        continue;
      }
      else
      if ((x < 1))
      {
        (x = 1);
      }
      if ((y < 1))
      {
        (y = 1);
      }
      let tile = this.client.getScene().getTiles()[plane][x][y];
      if ((tile == null))
      {
        continue;
      }
      let room = this.determineRoom(tile);
      raid.setRoom(room, i);
    }
    return raid;
  }

  determineRoom(base) {
    let chunkData = this.client.getInstanceTemplateChunks()[base.getPlane()][(Math.trunc(base.getSceneLocation().getX() / 8))][(Math.trunc(base.getSceneLocation().getY() / 8))];
    let template = InstanceTemplates.findMatch(chunkData);
    if ((template == null))
    {
      return RaidRoom.EMPTY;
    }
    switch (template) {
      case (typeof RAIDS_LOBBY === 'undefined' ? null : RAIDS_LOBBY):
      case (typeof RAIDS_START === 'undefined' ? null : RAIDS_START):
      case (typeof RAIDS_END === 'undefined' ? null : RAIDS_END):
      case (typeof RAIDS_SCAVENGERS === 'undefined' ? null : RAIDS_SCAVENGERS):
      case (typeof RAIDS_SCAVENGERS2 === 'undefined' ? null : RAIDS_SCAVENGERS2):
      case (typeof RAIDS_SHAMANS === 'undefined' ? null : RAIDS_SHAMANS):
      case (typeof RAIDS_VASA === 'undefined' ? null : RAIDS_VASA):
      case (typeof RAIDS_VANGUARDS === 'undefined' ? null : RAIDS_VANGUARDS):
      case (typeof RAIDS_ICE_DEMON === 'undefined' ? null : RAIDS_ICE_DEMON):
      case (typeof RAIDS_THIEVING === 'undefined' ? null : RAIDS_THIEVING):
      case (typeof RAIDS_FARMING === 'undefined' ? null : RAIDS_FARMING):
      case (typeof RAIDS_FARMING2 === 'undefined' ? null : RAIDS_FARMING2):
      case (typeof RAIDS_MUTTADILES === 'undefined' ? null : RAIDS_MUTTADILES):
      case (typeof RAIDS_MYSTICS === 'undefined' ? null : RAIDS_MYSTICS):
      case (typeof RAIDS_TEKTON === 'undefined' ? null : RAIDS_TEKTON):
      case (typeof RAIDS_TIGHTROPE === 'undefined' ? null : RAIDS_TIGHTROPE):
      case (typeof RAIDS_GUARDIANS === 'undefined' ? null : RAIDS_GUARDIANS):
      case (typeof RAIDS_CRABS === 'undefined' ? null : RAIDS_CRABS):
      case (typeof RAIDS_VESPULA === 'undefined' ? null : RAIDS_VESPULA):
      default:
    }
  }

  lookupRaid(chatMessage, s) {
    let type = chatMessage.getType();
    let player;
    if (__eq(type, ChatMessageType.PRIVATECHATOUT))
    {
      (player = this.client.getLocalPlayer().getName());
    }
    else
    {
      (player = sanitize(chatMessage.getName()));
    }
    let layoutData;
    try {
      (layoutData = this.chatClient.get_(player, "layout", (LayoutData).class));
    }
    catch (ex)
    {
      RaidsPlugin.log.debug("unable to lookup layout", ex);
      return;
    }
    let layout = layoutData.rooms;
    if (((layout == null) || (layout.length == 0)))
    {
      return;
    }
    let layoutMessage = Joiner.on(", ").join(Arrays.stream(layout).filter((room) => ((room.getType() == RoomType.COMBAT) || (room.getType() == RoomType.PUZZLE))).map(__mref(RaidRoom, "getName")).toArray());
    if ((layoutMessage.length > RaidsPlugin.MAX_LAYOUT_LEN))
    {
      RaidsPlugin.log.debug("layout message too long! {}", layoutMessage.length);
      return;
    }
    let response = new ChatMessageBuilder().append(ChatColorType.HIGHLIGHT).append("Layout: ").append(ChatColorType.NORMAL).append(layoutMessage).build();
    RaidsPlugin.log.debug("Setting response {}", response);
    let messageNode = chatMessage.getMessageNode();
    messageNode.setRuneLiteFormatMessage(response);
    this.client.refreshChat();
  }

  submitRaid(chatInput, s) {
    if ((this.raid == null))
    {
      return false;
    }
    let playerName = this.client.getLocalPlayer().getName();
    let orderedRooms = this.raid.getOrderedRooms();
    this.scheduledExecutorService.execute(() => {
      try {
        let layoutData = new LayoutData();
        (layoutData.rooms = orderedRooms.toArray(new Array(0)));
        this.chatClient.submit(playerName, "layout", layoutData);
      }
      catch (ex)
      {
        RaidsPlugin.log.warn("unable to submit layout", ex);
      }
      finally
      {
        chatInput.resume();
      }
});
    return true;
  }

  screenshotScoutOverlay() {
    if ((!this.overlay.isScoutOverlayShown()))
    {
      return;
    }
    let overlayDimensions = this.overlay.getBounds();
    let overlayImage = new BufferedImage(overlayDimensions.width, overlayDimensions.height, BufferedImage.TYPE_INT_ARGB);
    let graphic = overlayImage.createGraphics();
    graphic.setFont(this.runeLiteConfig.interfaceFont().getFont());
    graphic.setColor(Color.BLACK);
    graphic.fillRect(0, 0, overlayDimensions.width, overlayDimensions.height);
    this.overlay.render(graphic);
    this.imageCapture.saveScreenshot(overlayImage, "CoX_scout", null, false, this.config.copyToClipboard());
    graphic.dispose();
  }

  findLobbyIndex(gridBase) {
    if (((Constants.SCENE_SIZE <= (gridBase.getX() + RaidRoom.ROOM_MAX_SIZE)) || (Constants.SCENE_SIZE <= (gridBase.getY() + RaidRoom.ROOM_MAX_SIZE))))
    {
      return null;
    }
    let x;
    let y;
    let tiles = this.client.getScene().getTiles()[RaidsPlugin.LOBBY_PLANE];
    if ((tiles[gridBase.getX()][(gridBase.getY() + RaidRoom.ROOM_MAX_SIZE)] == null))
    {
      (y = 0);
    }
    else
    {
      (y = 1);
    }
    if ((tiles[(gridBase.getX() + RaidRoom.ROOM_MAX_SIZE)][gridBase.getY()] == null))
    {
      (x = 3);
    }
    else
    {
      for ((x = 0); (x < 3); (x++))
      {
        let sceneX = ((gridBase.getX() - 1) - (RaidRoom.ROOM_MAX_SIZE * x));
        if (((sceneX < 0) || (tiles[sceneX][gridBase.getY()] == null)))
        {
          break;
        }
      }
    }
    return (x + (y * RaidsPlugin.AMOUNT_OF_ROOMS_PER_X_AXIS_PER_PLANE));
  }

  reset() {
    (this.raid = null);
    this.updateInfoBoxState();
    this.eventBus.post(new RaidReset());
  }

}


export class LayoutData {
  rooms;

  static __clinitDone = false;
  static __clinit() {
    if (LayoutData.__clinitDone) return;
    LayoutData.__clinitDone = true;
  }

}

