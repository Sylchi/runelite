import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { SlayerConfig } from './SlayerConfig.js';
import { SlayerPluginService } from './SlayerPluginService.js';
import { Task } from './Task.js';
import { TaskCounter } from './TaskCounter.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { CommandExecuted } from '../../../api/events/CommandExecuted.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { DBTableID } from '../../../api/gameval/DBTableID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatClient } from '../../chat/ChatClient.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatCommandManager } from '../../chat/ChatCommandManager.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ChatInput } from '../../events/ChatInput.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemVariationMapping } from '../../game/ItemVariationMapping.js';
import { HighlightedNpc } from '../../game/npcoverlay/HighlightedNpc.js';
import { NpcOverlayService } from '../../game/npcoverlay/NpcOverlayService.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { Text } from '../../util/Text.js';
import { ArrayUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { Exception } from '../../../../../../tools/runtime/java/lang/Exception.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { SlayerOverlay } from './SlayerOverlay.js';
import { SlayerPluginServiceImpl } from './SlayerPluginServiceImpl.js';
import { TargetWeaknessOverlay } from './TargetWeaknessOverlay.js';

export class SlayerPlugin extends Plugin {
  static __f_CHAT_SUPERIOR_MESSAGE_done = false;
  static get CHAT_SUPERIOR_MESSAGE() {
    if (!SlayerPlugin.__f_CHAT_SUPERIOR_MESSAGE_done) { SlayerPlugin.__f_CHAT_SUPERIOR_MESSAGE_done = true; SlayerPlugin.__f_CHAT_SUPERIOR_MESSAGE = "A superior foe has appeared..."; }
    return SlayerPlugin.__f_CHAT_SUPERIOR_MESSAGE;
  }
  static set CHAT_SUPERIOR_MESSAGE(v) { SlayerPlugin.__f_CHAT_SUPERIOR_MESSAGE = v; SlayerPlugin.__f_CHAT_SUPERIOR_MESSAGE_done = true; }
  static __f_TASK_COMMAND_STRING_done = false;
  static get TASK_COMMAND_STRING() {
    if (!SlayerPlugin.__f_TASK_COMMAND_STRING_done) { SlayerPlugin.__f_TASK_COMMAND_STRING_done = true; SlayerPlugin.__f_TASK_COMMAND_STRING = "!task"; }
    return SlayerPlugin.__f_TASK_COMMAND_STRING;
  }
  static set TASK_COMMAND_STRING(v) { SlayerPlugin.__f_TASK_COMMAND_STRING = v; SlayerPlugin.__f_TASK_COMMAND_STRING_done = true; }
  static __f_TASK_STRING_VALIDATION_done = false;
  static get TASK_STRING_VALIDATION() {
    if (!SlayerPlugin.__f_TASK_STRING_VALIDATION_done) { SlayerPlugin.__f_TASK_STRING_VALIDATION_done = true; SlayerPlugin.__f_TASK_STRING_VALIDATION = Pattern.compile("[^a-zA-Z0-9' -]"); }
    return SlayerPlugin.__f_TASK_STRING_VALIDATION;
  }
  static set TASK_STRING_VALIDATION(v) { SlayerPlugin.__f_TASK_STRING_VALIDATION = v; SlayerPlugin.__f_TASK_STRING_VALIDATION_done = true; }
  static __f_TASK_STRING_MAX_LENGTH_done = false;
  static get TASK_STRING_MAX_LENGTH() {
    if (!SlayerPlugin.__f_TASK_STRING_MAX_LENGTH_done) { SlayerPlugin.__f_TASK_STRING_MAX_LENGTH_done = true; SlayerPlugin.__f_TASK_STRING_MAX_LENGTH = 50; }
    return SlayerPlugin.__f_TASK_STRING_MAX_LENGTH;
  }
  static set TASK_STRING_MAX_LENGTH(v) { SlayerPlugin.__f_TASK_STRING_MAX_LENGTH = v; SlayerPlugin.__f_TASK_STRING_MAX_LENGTH_done = true; }
  static __f_KRYSTILIA_SLAYER_MASTER_done = false;
  static get KRYSTILIA_SLAYER_MASTER() {
    if (!SlayerPlugin.__f_KRYSTILIA_SLAYER_MASTER_done) { SlayerPlugin.__f_KRYSTILIA_SLAYER_MASTER_done = true; SlayerPlugin.__f_KRYSTILIA_SLAYER_MASTER = 7; }
    return SlayerPlugin.__f_KRYSTILIA_SLAYER_MASTER;
  }
  static set KRYSTILIA_SLAYER_MASTER(v) { SlayerPlugin.__f_KRYSTILIA_SLAYER_MASTER = v; SlayerPlugin.__f_KRYSTILIA_SLAYER_MASTER_done = true; }
  static __f_MORTIMER_SLAYER_MASTER_done = false;
  static get MORTIMER_SLAYER_MASTER() {
    if (!SlayerPlugin.__f_MORTIMER_SLAYER_MASTER_done) { SlayerPlugin.__f_MORTIMER_SLAYER_MASTER_done = true; SlayerPlugin.__f_MORTIMER_SLAYER_MASTER = 10; }
    return SlayerPlugin.__f_MORTIMER_SLAYER_MASTER;
  }
  static set MORTIMER_SLAYER_MASTER(v) { SlayerPlugin.__f_MORTIMER_SLAYER_MASTER = v; SlayerPlugin.__f_MORTIMER_SLAYER_MASTER_done = true; }
  client;
  config;
  configManager;
  overlayManager;
  overlay;
  infoBoxManager;
  itemManager;
  notifier;
  clientThread;
  targetWeaknessOverlay;
  chatCommandManager;
  executor;
  chatClient;
  npcOverlayService;
  slayerPluginService;
  targets = new ArrayList();
  developerMode;
  amount = 0;
  initialAmount = 0;
  taskLocation;
  taskName;
  counter;
  infoTimer;
  loginFlag;
  targetNames = new ArrayList();
  taskLocations;
  isTarget = (n) => {
    if ((((this.config.highlightHull() || this.config.highlightTile()) || this.config.highlightOutline()) && this.targets.contains(n)))
    {
      let color = this.config.getTargetColor();
      return HighlightedNpc.builder().npc(n).highlightColor(color).fillColor(ColorUtil.colorWithAlpha(color, (Math.trunc(color.getAlpha() / 12)))).hull(this.config.highlightHull()).tile(this.config.highlightTile()).outline(this.config.highlightOutline()).build();
    }
    return null;
};

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "SlayerConfig", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "SlayerOverlay", anns: ["Inject"], ctor: () => SlayerOverlay },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    targetWeaknessOverlay: { type: "TargetWeaknessOverlay", anns: ["Inject"], ctor: () => TargetWeaknessOverlay },
    chatCommandManager: { type: "ChatCommandManager", anns: ["Inject"], ctor: () => ChatCommandManager },
    executor: { type: "ScheduledExecutorService", anns: ["Inject"] },
    chatClient: { type: "ChatClient", anns: ["Inject"], ctor: () => ChatClient },
    npcOverlayService: { type: "NpcOverlayService", anns: ["Inject"], ctor: () => NpcOverlayService },
    slayerPluginService: { type: "SlayerPluginServiceImpl", anns: ["Inject"], ctor: () => SlayerPluginServiceImpl },
    targets: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    developerMode: { type: "boolean", anns: ["Inject","Named(developerMode)"] },
    amount: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
    initialAmount: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
    taskLocation: { type: "String", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"], ctor: () => String },
    taskName: { type: "String", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (SlayerPlugin.__clinitDone) return;
    SlayerPlugin.__clinitDone = true;
  }

  getPublicModule() {
    return (b) => b.bind((SlayerPluginService).class).toProvider(Providers.of_(this.slayerPluginService));
  }

  startUp() {
    this.chatCommandManager.registerCommandAsync(SlayerPlugin.TASK_COMMAND_STRING, __mref(this, "taskLookup"), __mref(this, "taskSubmit"));
    this.npcOverlayService.registerHighlighter(this.isTarget);
    this.overlayManager.add(this.overlay);
    this.overlayManager.add(this.targetWeaknessOverlay);
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      (this.loginFlag = true);
      this.clientThread.invoke(__mref(this, "updateTask"));
    }
    this.clientThread.invoke(() => {
      if ((this.client.getGameState().getState() < GameState.LOGIN_SCREEN.getState()))
      {
        return false;
      }
      (this.taskLocations = this.client.getDBTableRows(DBTableID.SlayerArea.ID).stream().map((row) => this.client.getDBTableField(row, DBTableID.SlayerArea.COL_AREA_NAME_IN_HELPER, 0)[0]).toArray(__mref(String, "new")));
      return true;
});
  }

  shutDown() {
    this.chatCommandManager.unregisterCommand(SlayerPlugin.TASK_COMMAND_STRING);
    this.npcOverlayService.unregisterHighlighter(this.isTarget);
    this.overlayManager.remove(this.overlay);
    this.overlayManager.remove(this.targetWeaknessOverlay);
    this.removeCounter();
    this.targets.clear();
    (this.taskLocations = null);
  }

  provideSlayerConfig(configManager) {
    return configManager.getConfig((SlayerConfig).class);
  }

  onGameStateChanged(event) {
    switch (event.getGameState()) {
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
      case (typeof LOGGING_IN === 'undefined' ? null : LOGGING_IN):
      case (typeof CONNECTION_LOST === 'undefined' ? null : CONNECTION_LOST):
    }
  }

  onCommandExecuted(commandExecuted) {
    if ((this.developerMode && __eqIgnoreCase(commandExecuted.getCommand(), "task")))
    {
      let task = String.join(" ", commandExecuted.getArguments());
      this.setTask(task, 42, 42);
      SlayerPlugin.log.debug("Set task to {}", task);
    }
  }

  setProfileConfig(key, value_) {
    if ((value_ != null))
    {
      this.configManager.setRSProfileConfiguration(SlayerConfig.GROUP_NAME, key, value_);
    }
    else
    {
      this.configManager.unsetRSProfileConfiguration(SlayerConfig.GROUP_NAME, key);
    }
  }

  save() {
    this.setProfileConfig(SlayerConfig.AMOUNT_KEY, this.amount);
    this.setProfileConfig(SlayerConfig.INIT_AMOUNT_KEY, this.initialAmount);
    this.setProfileConfig(SlayerConfig.TASK_NAME_KEY, this.taskName);
    this.setProfileConfig(SlayerConfig.TASK_LOC_KEY, this.taskLocation);
  }

  onNpcSpawned(npcSpawned) {
    let npc = npcSpawned.getNpc();
    if (this.isTarget(npc))
    {
      this.targets.add(npc);
    }
  }

  onNpcDespawned(npcDespawned) {
    let npc = npcDespawned.getNpc();
    this.targets.remove(npc);
  }

  onVarbitChanged(varbitChanged) {
    let varpId = varbitChanged.getVarpId();
    let varbitId = varbitChanged.getVarbitId();
    if (((((((((varpId == VarPlayerID.SLAYER_COUNT) || (varpId == VarPlayerID.SLAYER_AREA)) || (varpId == VarPlayerID.SLAYER_TARGET)) || (varbitId == VarbitID.SLAYER_TARGET_BOSSID)) || (varpId == VarPlayerID.SLAYER_COUNT_ORIGINAL)) || (varbitId == VarbitID.SLAYER_MODIFIER_ID)) || (varbitId == VarbitID.SLAYER_MODIFIER_VALUE)) || (varbitId == VarbitID.SLAYER_MODIFIER_NEGATIVE)))
    {
      this.clientThread.invokeLater(__mref(this, "updateTask"));
    }
    else
    if ((varbitId == VarbitID.SLAYER_POINTS))
    {
      this.setProfileConfig(SlayerConfig.POINTS_KEY, varbitChanged.getValue());
      if ((this.counter != null))
      {
        this.removeCounter();
        this.addCounter();
      }
    }
    else
    if ((((varbitId == VarbitID.SLAYER_TASKS_COMPLETED) || (varbitId == VarbitID.SLAYER_WILDERNESS_TASKS_COMPLETED)) || (varpId == VarPlayerID.SLAYER_MORTIMER_TASKS_COMPLETED)))
    {
      this.setProfileConfig(SlayerConfig.STREAK_KEY, varbitChanged.getValue());
      if ((this.counter != null))
      {
        this.removeCounter();
        this.addCounter();
      }
    }
  }

  updateTask() {
    let amount = this.client.getVarpValue(VarPlayerID.SLAYER_COUNT);
    if ((amount > 0))
    {
      let taskId = this.client.getVarpValue(VarPlayerID.SLAYER_TARGET);
      let taskDBRow;
      if ((taskId == 98))
      {
        let bossRows = this.client.getDBRowsByValue(DBTableID.SlayerTaskSublist.ID, DBTableID.SlayerTaskSublist.COL_TASK_SUBTABLE_ID, 0, this.client.getVarbitValue(VarbitID.SLAYER_TARGET_BOSSID));
        if (__isEmpty(bossRows))
        {
          return;
        }
        (taskDBRow = this.client.getDBTableField(bossRows.get_(0), DBTableID.SlayerTaskSublist.COL_TASK, 0)[0]);
      }
      else
      {
        let taskRows = this.client.getDBRowsByValue(DBTableID.SlayerTask.ID, DBTableID.SlayerTask.COL_ID, 0, taskId);
        if (__isEmpty(taskRows))
        {
          return;
        }
        (taskDBRow = taskRows.get_(0));
      }
      let taskName = this.client.getDBTableField(taskDBRow, DBTableID.SlayerTask.COL_NAME_UPPERCASE, 0)[0];
      let areaId = this.client.getVarpValue(VarPlayerID.SLAYER_AREA);
      let taskLocation = null;
      if ((areaId > 0))
      {
        let areaRows = this.client.getDBRowsByValue(DBTableID.SlayerArea.ID, DBTableID.SlayerArea.COL_AREA_ID, 0, areaId);
        if (__isEmpty(areaRows))
        {
          return;
        }
        (taskLocation = this.client.getDBTableField(areaRows.get_(0), DBTableID.SlayerArea.COL_AREA_NAME_IN_HELPER, 0)[0]);
      }
      let initialAmount = this.client.getVarpValue(VarPlayerID.SLAYER_COUNT_ORIGINAL);
      if ((this.client.getVarbitValue(VarbitID.SLAYER_MODIFIER_ID) == 2))
      {
        let isNegative = (this.client.getVarbitValue(VarbitID.SLAYER_MODIFIER_NEGATIVE) == 1);
        let modifierValue = this.client.getVarbitValue(VarbitID.SLAYER_MODIFIER_VALUE);
        (initialAmount += (isNegative ? (-modifierValue) : modifierValue));
      }
      if (this.loginFlag)
      {
        SlayerPlugin.log.debug("Sync slayer task: {}x {} at {}", amount, taskName, taskLocation);
        this.setTask(taskName, amount, initialAmount, taskLocation, false);
        this.setProfileConfig(SlayerConfig.POINTS_KEY, this.client.getVarbitValue(VarbitID.SLAYER_POINTS));
        this.setProfileConfig(SlayerConfig.STREAK_KEY, this.client.getVarbitValue(VarbitID.SLAYER_TASKS_COMPLETED));
      }
      else
      if (((!__eq(Objects, taskName, this.taskName)) || (!__eq(Objects, taskLocation, this.taskLocation))))
      {
        SlayerPlugin.log.debug("Task change: {}x {} at {}", amount, taskName, taskLocation);
        this.setTask(taskName, amount, initialAmount, taskLocation, true);
      }
      else
      if ((amount != this.amount))
      {
        SlayerPlugin.log.debug("Amount change: {} -> {}", this.amount, amount);
        (this.amount = amount);
        this.setProfileConfig(SlayerConfig.AMOUNT_KEY, amount);
        if (this.config.showInfobox())
        {
          this.addCounter();
          this.counter.setCount(amount);
          (this.infoTimer = Instant.now());
        }
      }
    }
    else
    if ((this.amount > 0))
    {
      SlayerPlugin.log.debug("Task complete");
      this.setTask("", 0, 0);
    }
  }

  onGameTick(tick) {
    if (((this.infoTimer != null) && (this.config.statTimeout() != 0)))
    {
      let timeSinceInfobox = Duration.between(this.infoTimer, Instant.now());
      let statTimeout = Duration.ofMinutes(this.config.statTimeout());
      if ((__cmp(timeSinceInfobox, statTimeout) >= 0))
      {
        this.removeCounter();
      }
    }
    (this.loginFlag = false);
  }

  onChatMessage(event) {
    if (((event.getType() != ChatMessageType.GAMEMESSAGE) && (event.getType() != ChatMessageType.SPAM)))
    {
      return;
    }
    let msg = event.getMessage();
    if (msg.contains(SlayerPlugin.CHAT_SUPERIOR_MESSAGE))
    {
      this.notifier.notify(this.config.showSuperiorNotification(), SlayerPlugin.CHAT_SUPERIOR_MESSAGE);
    }
  }

  onConfigChanged(event) {
    if ((!__eq(event.getGroup(), SlayerConfig.GROUP_NAME)))
    {
      return;
    }
    if (__eq(event.getKey(), "infobox"))
    {
      if (this.config.showInfobox())
      {
        this.clientThread.invoke(__mref(this, "addCounter"));
      }
      else
      {
        this.removeCounter();
      }
    }
    else
    {
      this.npcOverlayService.rebuild();
    }
  }

  onMenuOptionClicked(menuOptionClicked) {
    if ((((menuOptionClicked.getMenuAction() == MenuAction.CC_OP) || (menuOptionClicked.getMenuAction() == MenuAction.CC_OP_LOW_PRIORITY)) && __eq(menuOptionClicked.getMenuOption(), "Check")))
    {
      let w = this.client.getWidget(menuOptionClicked.getParam1());
      if ((w == null))
      {
        return;
      }
      if ((menuOptionClicked.getParam0() != (-1)))
      {
        (w = w.getChild(menuOptionClicked.getParam0()));
        if ((w == null))
        {
          return;
        }
      }
      let itemId = w.getItemId();
      for (const child of w.getDynamicChildren())
      {
        if ((itemId == (-1)))
        {
          (itemId = child.getItemId());
        }
      }
      (itemId = ItemVariationMapping.map(itemId));
      if ((((itemId == ItemID.SLAYER_HELM) || (itemId == ItemID.SLAYER_RING_8)) || (itemId == ItemID.SLAYER_GEM)))
      {
        SlayerPlugin.log.debug("Checked slayer task");
        (this.infoTimer = Instant.now());
        this.addCounter();
      }
    }
  }

  isTarget(npc) {
    if (__isEmpty(this.targetNames))
    {
      return false;
    }
    let composition = npc.getTransformedComposition();
    if ((composition == null))
    {
      return false;
    }
    let name = composition.getName().replace(160, 32).toLowerCase();
    for (const target of this.targetNames)
    {
      let targetMatcher = target.matcher(name);
      if ((targetMatcher.find() && (ArrayUtils.contains(composition.getActions(), "Attack") || ArrayUtils.contains(composition.getActions(), "Pick"))))
      {
        return true;
      }
    }
    return false;
  }

  rebuildTargetNames(task) {
    this.targetNames.clear();
    if ((task != null))
    {
      Arrays.stream(task.getTargetNames()).map(__mref(SlayerPlugin, "targetNamePattern")).forEach(__mref(this.targetNames, "add"));
      this.targetNames.add(SlayerPlugin.targetNamePattern(this.taskName.replaceAll("s$", "")));
    }
  }

  static targetNamePattern(targetName) {
    SlayerPlugin.__clinit();
    return Pattern.compile((("(?:\\s|^)" + targetName) + "(?:\\s|$)"), Pattern.CASE_INSENSITIVE);
  }

  rebuildTargetList() {
    this.targets.clear();
    for (const npc of this.client.getNpcs())
    {
      if (this.isTarget(npc))
      {
        this.targets.add(npc);
      }
    }
  }

  setTask(...__args) {
    if (__args.length === 3) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.setTask$3(...__args);
    }
    if (__args.length === 5) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'string' && typeof __args[4] === 'boolean') return this.setTask$5(...__args);
    }
  }

  setTask$3(name, amt, initAmt) {
    this.setTask(name, amt, initAmt, null, true);
  }

  setTask$5(name, amt, initAmt, location, addCounter) {
    (this.taskName = name);
    (this.amount = amt);
    (this.initialAmount = initAmt);
    (this.taskLocation = location);
    this.save();
    this.removeCounter();
    if (addCounter)
    {
      (this.infoTimer = Instant.now());
      addCounter();
    }
    let task = Task.getTask(name);
    this.rebuildTargetNames(task);
    this.rebuildTargetList();
    this.npcOverlayService.rebuild();
  }

  addCounter() {
    if ((((!this.config.showInfobox()) || (this.counter != null)) || Strings.isNullOrEmpty(this.taskName)))
    {
      return;
    }
    let task = Task.getTask(this.taskName);
    let itemSpriteId = ItemID.SLAYER_GEM;
    if ((task != null))
    {
      (itemSpriteId = task.getItemSpriteId());
    }
    let taskImg = this.itemManager.getImage(itemSpriteId);
    let taskTooltip = (ColorUtil.wrapWithColorTag("%s", new Color(255, 119, 0)) + "</br>");
    if (((this.taskLocation != null) && (!__isEmpty(this.taskLocation))))
    {
      (taskTooltip += (this.taskLocation + "</br>"));
    }
    (taskTooltip += ColorUtil.wrapWithColorTag("Pts:", Color.YELLOW));
    " %s</br>";
    ColorUtil.wrapWithColorTag("Streak:", Color.YELLOW);
    " %s";
    if ((this.initialAmount > 0))
    {
      (taskTooltip += "</br>");
      ColorUtil.wrapWithColorTag("Start:", Color.YELLOW);
      (" " + this.initialAmount);
    }
    let streak;
    switch (this.client.getVarbitValue(VarbitID.SLAYER_MASTER)) {
      case (typeof KRYSTILIA_SLAYER_MASTER === 'undefined' ? null : KRYSTILIA_SLAYER_MASTER):
      case (typeof MORTIMER_SLAYER_MASTER === 'undefined' ? null : MORTIMER_SLAYER_MASTER):
      default:
    }
    (this.counter = new TaskCounter(taskImg, this, this.amount));
    this.counter.setTooltip(String.format(taskTooltip, SlayerPlugin.capsString(this.taskName), this.client.getVarbitValue(VarbitID.SLAYER_POINTS), streak));
    this.infoBoxManager.addInfoBox(this.counter);
  }

  removeCounter() {
    if ((this.counter == null))
    {
      return;
    }
    this.infoBoxManager.removeInfoBox(this.counter);
    (this.counter = null);
  }

  taskLookup(chatMessage, message) {
    if ((!this.config.taskCommand()))
    {
      return;
    }
    let type = chatMessage.getType();
    let player;
    if (__eq(type, ChatMessageType.PRIVATECHATOUT))
    {
      (player = this.client.getLocalPlayer().getName());
    }
    else
    {
      (player = Text.removeTags(chatMessage.getName()).replace(160, 32));
    }
    let task;
    try {
      (task = this.chatClient.get_(player, "task", (TaskData).class));
    }
    catch (ex)
    {
      SlayerPlugin.log.debug("unable to lookup slayer task", ex);
      return;
    }
    if ((((((SlayerPlugin.TASK_STRING_VALIDATION.matcher(task.task).find() || (task.task.length > SlayerPlugin.TASK_STRING_MAX_LENGTH)) || SlayerPlugin.TASK_STRING_VALIDATION.matcher(task.location).find()) || (task.location.length > SlayerPlugin.TASK_STRING_MAX_LENGTH)) || (Task.getTask(task.task) == null)) || (!this.isValidLocation(task.location))))
    {
      SlayerPlugin.log.debug("Validation failed for task name or location: {}", task);
      return;
    }
    let killed = (task.initialAmount - task.amount);
    let sb = new StringBuilder();
    sb.append(task.task);
    if ((!Strings.isNullOrEmpty(task.location)))
    {
      sb.append(" (").append(task.location).append(41);
    }
    sb.append(": ");
    if ((killed < 0))
    {
      sb.append(task.amount).append(" left");
    }
    else
    {
      sb.append(killed).append(47).append(task.initialAmount).append(" killed");
    }
    let response = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Slayer Task: ").append(ChatColorType.HIGHLIGHT).append(sb.toString()).build();
    let messageNode = chatMessage.getMessageNode();
    messageNode.setRuneLiteFormatMessage(response);
    this.client.refreshChat();
  }

  taskSubmit(chatInput, value_) {
    if (Strings.isNullOrEmpty(this.taskName))
    {
      return false;
    }
    let playerName = this.client.getLocalPlayer().getName();
    this.executor.execute(() => {
      try {
        let t = new TaskData();
        (t.task = SlayerPlugin.capsString(this.taskName));
        (t.amount = this.amount);
        (t.initialAmount = this.initialAmount);
        (t.location = ((this.taskLocation != null) ? this.taskLocation : ""));
        this.chatClient.submit(playerName, "task", t);
      }
      catch (ex)
      {
        SlayerPlugin.log.warn("unable to submit slayer task", ex);
      }
      finally
      {
        chatInput.resume();
      }
});
    return true;
  }

  isValidLocation(location) {
    if (((location == null) || __isEmpty(location)))
    {
      return true;
    }
    if ((this.taskLocations != null))
    {
      for (const l of this.taskLocations)
      {
        if (__eqIgnoreCase(l, location))
        {
          return true;
        }
      }
    }
    return false;
  }

  static capsString(str) {
    SlayerPlugin.__clinit();
    return (str.substring(0, 1).toUpperCase() + str.substring(1));
  }

}


export class TaskData {
  task;
  amount = 0;
  initialAmount = 0;
  location;

  static __clinitDone = false;
  static __clinit() {
    if (TaskData.__clinitDone) return;
    TaskData.__clinitDone = true;
  }

}

