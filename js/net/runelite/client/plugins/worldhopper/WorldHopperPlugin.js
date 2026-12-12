import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RegionFilterMode } from './RegionFilterMode.js';
import { WorldHopperConfig } from './WorldHopperConfig.js';
import { WorldSwitcherPanel } from './WorldSwitcherPanel.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { EnumSet } from '../../../../../../tools/runtime/java/util/EnumSet.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { ChatPlayer } from '../../../api/ChatPlayer.js';
import { Client } from '../../../api/Client.js';
import { EnumID } from '../../../api/EnumID.js';
import { FriendsChatManager } from '../../../api/FriendsChatManager.js';
import { FriendsChatMember } from '../../../api/FriendsChatMember.js';
import { GameState } from '../../../api/GameState.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { NameableContainer } from '../../../api/NameableContainer.js';
import { Skill } from '../../../api/Skill.js';
import { ClanChannel } from '../../../api/clan/ClanChannel.js';
import { ClanChannelMember } from '../../../api/clan/ClanChannelMember.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { CommandExecuted } from '../../../api/events/CommandExecuted.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { WorldListLoad } from '../../../api/events/WorldListLoad.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { WorldsFetch } from '../../events/WorldsFetch.js';
import { WorldService } from '../../game/WorldService.js';
import { KeyManager } from '../../input/KeyManager.js';
import { Plugin } from '../Plugin.js';
import { Ping } from './ping/Ping.js';
import { RetransmitCalculator } from './ping/RetransmitCalculator.js';
import { TCPInfo } from './ping/TCPInfo.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ExecutorServiceExceptionLogger } from '../../util/ExecutorServiceExceptionLogger.js';
import { HotkeyListener } from '../../util/HotkeyListener.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Text } from '../../util/Text.js';
import { WorldUtil } from '../../util/WorldUtil.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { NumberFormatException } from '../../../../../../tools/runtime/java/lang/NumberFormatException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { WorldHopperPingOverlay } from './WorldHopperPingOverlay.js';

export class WorldHopperPlugin extends Plugin {
  static __f_REFRESH_THROTTLE_done = false;
  static get REFRESH_THROTTLE() {
    if (!WorldHopperPlugin.__f_REFRESH_THROTTLE_done) { WorldHopperPlugin.__f_REFRESH_THROTTLE_done = true; WorldHopperPlugin.__f_REFRESH_THROTTLE = 60000; }
    return WorldHopperPlugin.__f_REFRESH_THROTTLE;
  }
  static set REFRESH_THROTTLE(v) { WorldHopperPlugin.__f_REFRESH_THROTTLE = v; WorldHopperPlugin.__f_REFRESH_THROTTLE_done = true; }
  static __f_MAX_PLAYER_COUNT_done = false;
  static get MAX_PLAYER_COUNT() {
    if (!WorldHopperPlugin.__f_MAX_PLAYER_COUNT_done) { WorldHopperPlugin.__f_MAX_PLAYER_COUNT_done = true; WorldHopperPlugin.__f_MAX_PLAYER_COUNT = 1950; }
    return WorldHopperPlugin.__f_MAX_PLAYER_COUNT;
  }
  static set MAX_PLAYER_COUNT(v) { WorldHopperPlugin.__f_MAX_PLAYER_COUNT = v; WorldHopperPlugin.__f_MAX_PLAYER_COUNT_done = true; }
  static __f_DISPLAY_SWITCHER_MAX_ATTEMPTS_done = false;
  static get DISPLAY_SWITCHER_MAX_ATTEMPTS() {
    if (!WorldHopperPlugin.__f_DISPLAY_SWITCHER_MAX_ATTEMPTS_done) { WorldHopperPlugin.__f_DISPLAY_SWITCHER_MAX_ATTEMPTS_done = true; WorldHopperPlugin.__f_DISPLAY_SWITCHER_MAX_ATTEMPTS = 3; }
    return WorldHopperPlugin.__f_DISPLAY_SWITCHER_MAX_ATTEMPTS;
  }
  static set DISPLAY_SWITCHER_MAX_ATTEMPTS(v) { WorldHopperPlugin.__f_DISPLAY_SWITCHER_MAX_ATTEMPTS = v; WorldHopperPlugin.__f_DISPLAY_SWITCHER_MAX_ATTEMPTS_done = true; }
  static __f_HOP_TO_done = false;
  static get HOP_TO() {
    if (!WorldHopperPlugin.__f_HOP_TO_done) { WorldHopperPlugin.__f_HOP_TO_done = true; WorldHopperPlugin.__f_HOP_TO = "Hop-to"; }
    return WorldHopperPlugin.__f_HOP_TO;
  }
  static set HOP_TO(v) { WorldHopperPlugin.__f_HOP_TO = v; WorldHopperPlugin.__f_HOP_TO_done = true; }
  static __f_KICK_OPTION_done = false;
  static get KICK_OPTION() {
    if (!WorldHopperPlugin.__f_KICK_OPTION_done) { WorldHopperPlugin.__f_KICK_OPTION_done = true; WorldHopperPlugin.__f_KICK_OPTION = "Kick"; }
    return WorldHopperPlugin.__f_KICK_OPTION;
  }
  static set KICK_OPTION(v) { WorldHopperPlugin.__f_KICK_OPTION = v; WorldHopperPlugin.__f_KICK_OPTION_done = true; }
  static __f_BEFORE_OPTIONS_done = false;
  static get BEFORE_OPTIONS() {
    if (!WorldHopperPlugin.__f_BEFORE_OPTIONS_done) { WorldHopperPlugin.__f_BEFORE_OPTIONS_done = true; WorldHopperPlugin.__f_BEFORE_OPTIONS = ImmutableList.of_("Add friend", "Remove friend", WorldHopperPlugin.KICK_OPTION); }
    return WorldHopperPlugin.__f_BEFORE_OPTIONS;
  }
  static set BEFORE_OPTIONS(v) { WorldHopperPlugin.__f_BEFORE_OPTIONS = v; WorldHopperPlugin.__f_BEFORE_OPTIONS_done = true; }
  static __f_AFTER_OPTIONS_done = false;
  static get AFTER_OPTIONS() {
    if (!WorldHopperPlugin.__f_AFTER_OPTIONS_done) { WorldHopperPlugin.__f_AFTER_OPTIONS_done = true; WorldHopperPlugin.__f_AFTER_OPTIONS = ImmutableList.of_("Message"); }
    return WorldHopperPlugin.__f_AFTER_OPTIONS;
  }
  static set AFTER_OPTIONS(v) { WorldHopperPlugin.__f_AFTER_OPTIONS = v; WorldHopperPlugin.__f_AFTER_OPTIONS_done = true; }
  client;
  clientThread;
  configManager;
  clientToolbar;
  keyManager;
  chatMessageManager;
  config;
  overlayManager;
  worldHopperOverlay;
  worldService;
  hopperExecutorService;
  navButton;
  panel;
  quickHopTargetWorld;
  displaySwitcherAttempts = 0;
  lastWorld = 0;
  favoriteWorld1 = 0;
  favoriteWorld1 = 0;
  pingFuture;
  pingFuture;
  currentWorld = 0;
  lastFetch;
  currentPing = 0;
  storedPings = new HashMap();
  retransmitCalculator = new RetransmitCalculator();
  previousKeyListener = new (class extends HotkeyListener { hotkeyPressed() {
    this.clientThread.invoke(() => this.hop(true));
}
 })(() => this.config.previousKey());
  nextKeyListener = new (class extends HotkeyListener { hotkeyPressed() {
    this.clientThread.invoke(() => this.hop(false));
}
 })(() => this.config.nextKey());

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
    config: { type: "WorldHopperConfig", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    worldHopperOverlay: { type: "WorldHopperPingOverlay", anns: ["Inject"], ctor: () => WorldHopperPingOverlay },
    worldService: { type: "WorldService", anns: ["Inject"], ctor: () => WorldService },
    lastWorld: { type: "int", anns: ["Getter"] },
    currentPing: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldHopperPlugin.__clinitDone) return;
    WorldHopperPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((WorldHopperConfig).class);
  }

  startUp() {
    (this.currentPing = (-1));
    this.keyManager.registerKeyListener(this.previousKeyListener);
    this.keyManager.registerKeyListener(this.nextKeyListener);
    (this.panel = new WorldSwitcherPanel(this));
    let icon = ImageUtil.loadImageResource((WorldHopperPlugin).class, "icon.png");
    (this.navButton = NavigationButton.builder().tooltip("World Switcher").icon(icon).priority(3).panel(this.panel).build());
    if (this.config.showSidebar())
    {
      this.clientToolbar.addNavigation(this.navButton);
    }
    this.overlayManager.add(this.worldHopperOverlay);
    this.panel.setSubscriptionFilterMode(this.config.subscriptionFilter());
    this.panel.setRegionFilterMode(this.config.regionFilter());
    this.panel.setWorldTypeFilters(this.config.worldTypeFilter());
    (this.hopperExecutorService = new ExecutorServiceExceptionLogger(Executors.newSingleThreadScheduledExecutor()));
    this.hopperExecutorService.execute(__mref(this, "updateList"));
    this.hopperExecutorService.execute(__mref(this, "pingInitialWorlds"));
    (this.pingFuture = this.hopperExecutorService.scheduleWithFixedDelay(__mref(this, "pingNextWorld"), 15, 3, TimeUnit.SECONDS));
    (currPingFuture = this.hopperExecutorService.scheduleWithFixedDelay(__mref(this, "pingCurrentWorld"), 15, 1, TimeUnit.SECONDS));
  }

  shutDown() {
    this.pingFuture.cancel(true);
    (this.pingFuture = null);
    currPingFuture.cancel(true);
    (currPingFuture = null);
    this.overlayManager.remove(this.worldHopperOverlay);
    this.keyManager.unregisterKeyListener(this.previousKeyListener);
    this.keyManager.unregisterKeyListener(this.nextKeyListener);
    this.clientToolbar.removeNavigation(this.navButton);
    this.hopperExecutorService.shutdown();
    (this.hopperExecutorService = null);
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), WorldHopperConfig.GROUP))
    {
      switch (event.getKey()) {
        case "showSidebar":
        case "ping":
        case "subscriptionFilter":
        case "regionFilter":
        case "worldTypeFilter":
      }
    }
  }

  onCommandExecuted(commandExecuted) {
    if (__eqIgnoreCase("hop", commandExecuted.getCommand()))
    {
      let worldNumber;
      try {
        let arguments_ = commandExecuted.getArguments();
        (worldNumber = Integer.parseInt(arguments_[0]));
      }
      catch (__e)
      {
        this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).value_("Usage: ::hop world").build());
        return;
      }
      let world = this.worldService.getWorlds().findWorld(worldNumber);
      if ((world == null))
      {
        this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).value_(("Unknown world " + worldNumber)).build());
        return;
      }
      this.hop(world);
    }
  }

  setFavoriteConfig(world) {
    this.configManager.setConfiguration(WorldHopperConfig.GROUP, ("favorite_" + world), true);
  }

  isFavoriteConfig(world) {
    let favorite = this.configManager.getConfiguration(WorldHopperConfig.GROUP, ("favorite_" + world), (Boolean).class);
    return ((favorite != null) && favorite);
  }

  clearFavoriteConfig(world) {
    this.configManager.unsetConfiguration(WorldHopperConfig.GROUP, ("favorite_" + world));
  }

  isFavorite(world) {
    let id = world.getId();
    return (((id == this.favoriteWorld1) || (id == favoriteWorld2)) || this.isFavoriteConfig(id));
  }

  getCurrentWorld() {
    return this.client.getWorld();
  }

  addToFavorites(world) {
    WorldHopperPlugin.log.debug("Adding world {} to favorites", world.getId());
    this.setFavoriteConfig(world.getId());
    this.panel.updateFavoriteMenu(world.getId(), true);
  }

  removeFromFavorites(world) {
    WorldHopperPlugin.log.debug("Removing world {} from favorites", world.getId());
    this.clearFavoriteConfig(world.getId());
    this.panel.updateFavoriteMenu(world.getId(), false);
  }

  onVarbitChanged(varbitChanged) {
    if (((varbitChanged.getVarbitId() == VarbitID.WORLDSWITCHER_FAVOURITE_1) || (varbitChanged.getVarbitId() == VarbitID.WORLDSWITCHER_FAVOURITE_2)))
    {
      (this.favoriteWorld1 = this.client.getVarbitValue(VarbitID.WORLDSWITCHER_FAVOURITE_1));
      (favoriteWorld2 = this.client.getVarbitValue(VarbitID.WORLDSWITCHER_FAVOURITE_2));
      SwingUtilities.invokeLater(__mref(this.panel, "updateList"));
    }
  }

  onMenuEntryAdded(event) {
    if ((!this.config.menuOption()))
    {
      return;
    }
    let componentId = event.getActionParam1();
    let groupId = WidgetUtil.componentToInterface(componentId);
    let option = event.getOption();
    if (((((groupId == InterfaceID.FRIENDS) || (groupId == InterfaceID.CHATCHANNEL_CURRENT)) || (componentId == InterfaceID.ClansSidepanel.PLAYERLIST)) || (componentId == InterfaceID.ClansGuestSidepanel.PLAYERLIST)))
    {
      let after;
      if (WorldHopperPlugin.AFTER_OPTIONS.contains(option))
      {
        (after = true);
      }
      else
      if (WorldHopperPlugin.BEFORE_OPTIONS.contains(option))
      {
        (after = false);
      }
      else
      {
        return;
      }
      let player = this.getChatPlayerFromName(event.getTarget());
      let worldResult = this.worldService.getWorlds();
      if (((((player == null) || (player.getWorld() == 0)) || (player.getWorld() == this.client.getWorld())) || (worldResult == null)))
      {
        return;
      }
      let currentWorld = worldResult.findWorld(this.client.getWorld());
      let targetWorld = worldResult.findWorld(player.getWorld());
      if ((((targetWorld == null) || (currentWorld == null)) || ((!currentWorld.getTypes().contains(WorldType.PVP)) && targetWorld.getTypes().contains(WorldType.PVP))))
      {
        return;
      }
      this.client.createMenuEntry((after ? (-2) : (-1))).setOption(WorldHopperPlugin.HOP_TO).setTarget(event.getTarget()).setType(MenuAction.RUNELITE).onClick((e) => {
        let p = this.getChatPlayerFromName(e.getTarget());
        if ((p != null))
        {
          this.hop(p.getWorld());
        }
});
    }
  }

  onGameStateChanged(gameStateChanged) {
    if ((gameStateChanged.getGameState() == GameState.LOGGED_IN))
    {
      if ((this.lastWorld != this.client.getWorld()))
      {
        let newWorld = this.client.getWorld();
        if (this.config.showSidebar())
        {
          this.panel.switchCurrentHighlight(newWorld, this.lastWorld);
        }
        (this.currentPing = (-1));
        (this.lastWorld = newWorld);
      }
    }
  }

  onWorldListLoad(worldListLoad) {
    if ((!this.config.showSidebar()))
    {
      return;
    }
    let worldData = new HashMap();
    for (const w of worldListLoad.getWorlds())
    {
      worldData.put(w.getId(), w.getPlayerCount());
    }
    this.panel.updateListData(worldData);
    (this.lastFetch = Instant.now());
  }

  refresh() {
    let now = Instant.now();
    if (((this.lastFetch != null) && ((now.toEpochMilli() - this.lastFetch.toEpochMilli()) < WorldHopperPlugin.REFRESH_THROTTLE)))
    {
      WorldHopperPlugin.log.debug("Throttling world refresh");
      return;
    }
    (this.lastFetch = now);
    this.worldService.refresh();
  }

  onWorldsFetch(worldsFetch) {
    this.updateList();
  }

  updateList() {
    let worldResult = this.worldService.getWorlds();
    if ((worldResult != null))
    {
      this.clientThread.invokeLater(() => {
        if ((this.client.getGameState().getState() < GameState.LOGIN_SCREEN.getState()))
        {
          return false;
        }
        let locationEnum = this.client.getEnum(EnumID.WORLD_LOCATIONS);
        SwingUtilities.invokeLater(() => this.panel.populate(worldResult.getWorlds(), locationEnum));
        return true;
});
    }
  }

  hop(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'boolean') return this.hop$1(...__args);
      if (typeof __args[0] === 'number') return this.hop$1(...__args);
      return this.hop$1(...__args);
    }
  }

  hop$1(previous) {
    let worldResult = this.worldService.getWorlds();
    if (((worldResult == null) || (this.client.getGameState() != GameState.LOGGED_IN)))
    {
      return;
    }
    let currentWorld = worldResult.findWorld(this.client.getWorld());
    if ((currentWorld == null))
    {
      return;
    }
    let currentWorldTypes = currentWorld.getTypes().clone();
    if (this.config.quickhopOutOfDanger())
    {
      currentWorldTypes.remove(WorldType.PVP);
      currentWorldTypes.remove(WorldType.HIGH_RISK);
    }
    currentWorldTypes.remove(WorldType.BOUNTY);
    currentWorldTypes.remove(WorldType.SKILL_TOTAL);
    currentWorldTypes.remove(WorldType.LAST_MAN_STANDING);
    let worlds = worldResult.getWorlds();
    let worldIdx = worlds.indexOf(currentWorld);
    let totalLevel = this.client.getTotalLevel();
    let f2pTotalLevel = Arrays.stream(Skill.values()).filter((skill) => (!skill.isMembers())).mapToInt(__mref(this.client, "getRealSkillLevel")).sum();
    let regionFilter = this.config.regionFilter();
    let world;
    do
    {
      if (previous)
      {
        (worldIdx--);
        if ((worldIdx < 0))
        {
          (worldIdx = (worlds.size() - 1));
        }
      }
      else
      {
        (worldIdx++);
        if ((worldIdx >= worlds.size()))
        {
          (worldIdx = 0);
        }
      }
      (world = worlds.get_(worldIdx));
      if ((((!__isEmpty(regionFilter)) && (world.getRegion() != null)) && (!regionFilter.contains(RegionFilterMode.of_(world.getRegion())))))
      {
        continue;
      }
      let types = world.getTypes().clone();
      types.remove(WorldType.BOUNTY);
      types.remove(WorldType.LAST_MAN_STANDING);
      if (types.contains(WorldType.SKILL_TOTAL))
      {
        try {
          let totalRequirement = Integer.parseInt(world.getActivity().substring(0, world.getActivity().indexOf(" ")));
          let effectiveTotalLevel = (types.contains(WorldType.MEMBERS) ? totalLevel : f2pTotalLevel);
          if ((effectiveTotalLevel >= totalRequirement))
          {
            types.remove(WorldType.SKILL_TOTAL);
          }
        }
        catch (ex)
        {
          WorldHopperPlugin.log.warn("Failed to parse total level requirement for target world", ex);
        }
      }
      if ((world.getPlayers() >= WorldHopperPlugin.MAX_PLAYER_COUNT))
      {
        continue;
      }
      if ((world.getPlayers() < 0))
      {
        continue;
      }
      if (__eq(currentWorldTypes, types))
      {
        break;
      }
    }
    while ((world != currentWorld));
    if ((world == currentWorld))
    {
      let chatMessage = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Couldn't find a world to quick-hop to.").build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(chatMessage).build());
    }
    else
    {
      this.hop(world.getId());
    }
  }

  hop$1(worldId) {
    let worldResult = this.worldService.getWorlds();
    let world = worldResult.findWorld(worldId);
    if ((world == null))
    {
      return;
    }
    this.hop(world);
  }

  hop$1(world) {
    this.client.isClientThread();
    let rsWorld = this.client.createWorld();
    rsWorld.setActivity(world.getActivity());
    rsWorld.setAddress(world.getAddress());
    rsWorld.setId(world.getId());
    rsWorld.setPlayerCount(world.getPlayers());
    rsWorld.setLocation(world.getRegion().getId());
    rsWorld.setTypes(WorldUtil.toWorldTypes(world.getTypes()));
    if ((this.client.getGameState() == GameState.LOGIN_SCREEN))
    {
      this.client.changeWorld(rsWorld);
      return;
    }
    if (this.config.showWorldHopMessage())
    {
      let chatMessage = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Quick-hopping to World ").append(ChatColorType.HIGHLIGHT).append(Integer.toString(world.getId())).append(ChatColorType.NORMAL).append("..").build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(chatMessage).build());
    }
    (this.quickHopTargetWorld = rsWorld);
    (this.displaySwitcherAttempts = 0);
  }

  hopTo(world) {
    this.clientThread.invoke(() => this.hop(world));
  }

  onGameTick(event) {
    if ((this.quickHopTargetWorld == null))
    {
      return;
    }
    if ((this.client.getWidget(InterfaceID.Worldswitcher.BUTTONS) == null))
    {
      this.client.openWorldHopper();
      if (((this.displaySwitcherAttempts++) >= WorldHopperPlugin.DISPLAY_SWITCHER_MAX_ATTEMPTS))
      {
        let chatMessage = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Failed to quick-hop after ").append(ChatColorType.HIGHLIGHT).append(Integer.toString(this.displaySwitcherAttempts)).append(ChatColorType.NORMAL).append(" attempts.").build();
        this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(chatMessage).build());
        this.resetQuickHopper();
      }
    }
    else
    {
      this.client.hopToWorld(this.quickHopTargetWorld);
      this.resetQuickHopper();
    }
  }

  onChatMessage(event) {
    if ((event.getType() != ChatMessageType.GAMEMESSAGE))
    {
      return;
    }
    if (__eq(event.getMessage(), "Please finish what you're doing before using the World Switcher."))
    {
      this.resetQuickHopper();
    }
  }

  resetQuickHopper() {
    (this.displaySwitcherAttempts = 0);
    (this.quickHopTargetWorld = null);
  }

  getChatPlayerFromName(name) {
    let cleanName = Text.removeTags(name);
    let friendsChatManager = this.client.getFriendsChatManager();
    if ((friendsChatManager != null))
    {
      let member = friendsChatManager.findByName(cleanName);
      if ((member != null))
      {
        return member;
      }
    }
    let clanChannel = this.client.getClanChannel();
    if ((clanChannel != null))
    {
      let member = clanChannel.findMember(cleanName);
      if ((member != null))
      {
        return member;
      }
    }
    (clanChannel = this.client.getGuestClanChannel());
    if ((clanChannel != null))
    {
      let member = clanChannel.findMember(cleanName);
      if ((member != null))
      {
        return member;
      }
    }
    let friendContainer = this.client.getFriendContainer();
    if ((friendContainer != null))
    {
      return friendContainer.findByName(cleanName);
    }
    return null;
  }

  pingInitialWorlds() {
    let worldResult = this.worldService.getWorlds();
    if ((((worldResult == null) || (!this.config.showSidebar())) || (!this.config.ping())))
    {
      return;
    }
    let stopwatch = Stopwatch.createStarted();
    for (const world of worldResult.getWorlds())
    {
      let ping = ping(world, false);
      SwingUtilities.invokeLater(() => this.panel.updatePing(world.getId(), ping));
    }
    stopwatch.stop();
    WorldHopperPlugin.log.debug("Done pinging worlds in {}", stopwatch.elapsed());
  }

  pingNextWorld() {
    let worldResult = this.worldService.getWorlds();
    if ((((worldResult == null) || (!this.config.showSidebar())) || (!this.config.ping())))
    {
      return;
    }
    let worlds = worldResult.getWorlds();
    if (__isEmpty(worlds))
    {
      return;
    }
    if ((this.currentWorld >= worlds.size()))
    {
      (this.currentWorld = 0);
    }
    let world = worlds.get_((this.currentWorld++));
    let displayPing = (this.config.displayPing() && (this.client.getGameState() == GameState.LOGGED_IN));
    if ((displayPing && (this.client.getWorld() == world.getId())))
    {
      return;
    }
    let ping = ping(world, false);
    WorldHopperPlugin.log.trace("Ping for world {} is: {}", world.getId(), ping);
    if (this.panel.isActive())
    {
      SwingUtilities.invokeLater(() => this.panel.updatePing(world.getId(), ping));
    }
  }

  pingCurrentWorld() {
    let worldResult = this.worldService.getWorlds();
    if ((((worldResult == null) || (!this.config.displayPing())) || (this.client.getGameState() != GameState.LOGGED_IN)))
    {
      return;
    }
    let currentWorld = worldResult.findWorld(this.client.getWorld());
    if ((currentWorld == null))
    {
      WorldHopperPlugin.log.trace("unable to find current world: {}", this.client.getWorld());
      return;
    }
    let ping = ping(currentWorld, true);
    WorldHopperPlugin.log.trace("Ping for current world is: {}", ping);
    let fd = this.client.getSocketFD();
    let rtt = (-1);
    if ((fd != null))
    {
      let tcpInfo = Ping.getTCPInfo(fd);
      if ((tcpInfo != null))
      {
        (rtt = (((Math.trunc(tcpInfo.getRTT() / 1000))) | 0));
        this.retransmitCalculator.record(tcpInfo);
      }
    }
    if ((ping < 0))
    {
      (ping = rtt);
      this.storedPings.put(currentWorld.getId(), rtt);
    }
    if ((ping < 0))
    {
      return;
    }
    (this.currentPing = ping);
    if (this.panel.isActive())
    {
      SwingUtilities.invokeLater(() => this.panel.updatePing(currentWorld.getId(), this.currentPing));
    }
  }

  getStoredPing(world) {
    if ((!this.config.ping()))
    {
      return null;
    }
    return this.storedPings.get_(world.getId());
  }

  ping(world, isCurrentWorld) {
    let ping = Ping.ping(world, (!isCurrentWorld));
    this.storedPings.put(world.getId(), ping);
    return ping;
  }

}

