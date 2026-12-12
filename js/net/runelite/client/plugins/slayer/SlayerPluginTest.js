import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { SlayerPlugin } from './SlayerPlugin.js';
import { Task } from './Task.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { BooleanSupplier } from '../../../../../../tools/runtime/java/util/function/BooleanSupplier.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { GAMEMESSAGE } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { DBTableID } from '../../../api/gameval/DBTableID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatClient } from '../../chat/ChatClient.js';
import { ChatCommandManager } from '../../chat/ChatCommandManager.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Notification } from '../../config/Notification.js';
import { ItemManager } from '../../game/ItemManager.js';
import { NpcOverlayService } from '../../game/npcoverlay/NpcOverlayService.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertFalse } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyInt } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyString } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { eq } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { doAnswer } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { lenient } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { never } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { SlayerConfig } from './SlayerConfig.js';
import { SlayerOverlay } from './SlayerOverlay.js';
import { TargetWeaknessOverlay } from './TargetWeaknessOverlay.js';

export class SlayerPluginTest {
  client;
  configManager;
  slayerConfig;
  overlayManager;
  overlay;
  targetWeaknessOverlay;
  infoBoxManager;
  itemManager;
  notifier;
  chatCommandManager;
  executor;
  chatClient;
  developerMode;
  npcOverlayService;
  clientThread;
  slayerPlugin;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    slayerConfig: { type: "SlayerConfig", anns: ["Mock","Bind"], ctor: () => SlayerConfig },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    overlay: { type: "SlayerOverlay", anns: ["Mock","Bind"], ctor: () => SlayerOverlay },
    targetWeaknessOverlay: { type: "TargetWeaknessOverlay", anns: ["Mock","Bind"], ctor: () => TargetWeaknessOverlay },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Mock","Bind"], ctor: () => InfoBoxManager },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    chatCommandManager: { type: "ChatCommandManager", anns: ["Mock","Bind"], ctor: () => ChatCommandManager },
    executor: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    chatClient: { type: "ChatClient", anns: ["Mock","Bind"], ctor: () => ChatClient },
    developerMode: { type: "boolean", anns: ["Bind","Named(developerMode)"] },
    npcOverlayService: { type: "NpcOverlayService", anns: ["Mock","Bind"], ctor: () => NpcOverlayService },
    clientThread: { type: "ClientThread", anns: ["Mock","Bind"], ctor: () => ClientThread },
    slayerPlugin: { type: "SlayerPlugin", anns: ["Inject"], ctor: () => SlayerPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (SlayerPluginTest.__clinitDone) return;
    SlayerPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.client.getGameState()).thenReturn(GameState.LOGIN_SCREEN);
    doAnswer((a) => {
      let r = a.getArgument(0);
      r.run();
      return null;
}).when(this.clientThread).invokeLater(any((Runnable).class));
    doAnswer((a) => {
      let b = a.getArgument(0);
      return b.getAsBoolean();
}).when(this.clientThread).invoke(any((BooleanSupplier).class));
    when(this.client.getDBTableRows(DBTableID.SlayerArea.ID)).thenReturn(List.of_(1234));
    when(this.client.getDBTableField(1234, DBTableID.SlayerArea.COL_AREA_NAME_IN_HELPER, 0)).thenReturn(["The Abyss"]);
    this.slayerPlugin.startUp();
  }

  after() {
    this.slayerPlugin.shutDown();
  }

  testSuperiorNotification() {
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "Superior", "@mes_hl_red@A superior foe has appeared...</col>", null, 0);
    when(this.slayerConfig.showSuperiorNotification()).thenReturn(Notification.ON);
    this.slayerPlugin.onChatMessage(chatMessageEvent);
    verify(this.notifier).notify(Notification.ON, "A superior foe has appeared...");
  }

  testTaskLookup() {
    let task = new SlayerPlugin.TaskData();
    (task.task = "Abyssal demons");
    (task.location = "The Abyss");
    (task.amount = 42);
    (task.initialAmount = 42);
    when(this.slayerConfig.taskCommand()).thenReturn(true);
    when(this.chatClient.get_(anyString(), eq("task"), eq((SlayerPlugin.TaskData).class))).thenReturn(task);
    let messageNode = mock((MessageNode).class);
    let setMessage = new ChatMessage();
    setMessage.setType(ChatMessageType.PUBLICCHAT);
    setMessage.setName("Adam");
    setMessage.setMessageNode(messageNode);
    this.slayerPlugin.taskLookup(setMessage, "!task");
    verify(messageNode).setRuneLiteFormatMessage(anyString());
  }

  testTaskLookupInvalid() {
    let task = new SlayerPlugin.TaskData();
    (task.task = "task<");
    (task.location = "loc");
    (task.amount = 42);
    (task.initialAmount = 42);
    when(this.slayerConfig.taskCommand()).thenReturn(true);
    when(this.chatClient.get_(anyString(), eq("task"), eq((SlayerPlugin.TaskData).class))).thenReturn(task);
    let messageNode = mock((MessageNode).class);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setName("Adam");
    chatMessage.setMessageNode(messageNode);
    this.slayerPlugin.taskLookup(chatMessage, "!task");
    verify(messageNode, never()).setRuneLiteFormatMessage(anyString());
  }

  infoboxNotAddedOnLogin() {
    lenient().when(this.slayerConfig.showInfobox()).thenReturn(true);
    let loggingIn = new GameStateChanged();
    loggingIn.setGameState(GameState.LOGGING_IN);
    this.slayerPlugin.onGameStateChanged(loggingIn);
    let loggedIn = new GameStateChanged();
    loggedIn.setGameState(GameState.LOGGED_IN);
    this.slayerPlugin.onGameStateChanged(loggedIn);
    when(this.client.getVarpValue(VarPlayerID.SLAYER_COUNT)).thenReturn(42);
    when(this.client.getVarpValue(VarPlayerID.SLAYER_TARGET)).thenReturn(1);
    this.mockDBTable(113, 0, 10, "mocked npc");
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarpId(VarPlayerID.SLAYER_COUNT);
    this.slayerPlugin.onVarbitChanged(varbitChanged);
    (varbitChanged = new VarbitChanged());
    varbitChanged.setVarpId(VarPlayerID.SLAYER_TARGET);
    this.slayerPlugin.onVarbitChanged(varbitChanged);
    this.slayerPlugin.onGameTick(new GameTick());
    verify(this.infoBoxManager, never()).addInfoBox(any());
  }

  npcMatching() {
    assertTrue(this.matches("Abyssal Sire", Task.ABYSSAL_DEMONS));
    assertTrue(this.matches("Abyssal demon", Task.ABYSSAL_DEMONS));
    assertTrue(this.matches("Baby blue dragon", Task.BLUE_DRAGONS));
    assertTrue(this.matches("Vorkath", Task.BLUE_DRAGONS));
    assertTrue(this.matches("Brutal red dragon", Task.RED_DRAGONS));
    assertTrue(this.matches("Duck", Task.BIRDS));
    assertTrue(this.matches("Donny the Lad", Task.BANDITS));
    assertTrue(this.matches("Revenant Imp", Task.GHOSTS));
    assertTrue(this.matches("Sulphur lizard", Task.LIZARDS));
    assertTrue(this.matches("Spiked Turoth", Task.TUROTH));
    assertTrue(this.matches("Loar shade", Task.SHADES));
    assertTrue(this.matches("Loar shadow", Task.SHADES));
    assertTrue(this.matches("Urium shadow", Task.SHADES));
    assertTrue(this.matches("Juvenile custodian stalker", Task.CUSTODIAN_STALKERS));
    assertTrue(this.matches("Mature custodian stalker", Task.CUSTODIAN_STALKERS));
    assertTrue(this.matches("Elder custodian stalker", Task.CUSTODIAN_STALKERS));
    assertTrue(this.matches("Ancient Custodian", Task.CUSTODIAN_STALKERS));
    assertTrue(this.matches("Gryphon", Task.GRYPHONS));
    assertTrue(this.matches("Dire gryphon", Task.GRYPHONS));
    assertTrue(this.matches("The Shellbane Gryphon", Task.GRYPHONS));
    assertTrue(this.matches("The Shellbane Gryphon", Task.SHELLBANE_GRYPHON));
    assertTrue(this.matches("Lava Strykewyrm", Task.WYRMS));
    assertTrue(this.matches("Magma strykewyrm", Task.WYRMS));
    assertTrue(this.matches("Aquanite", Task.AQUANITES));
    assertTrue(this.matches("Elder Aquanite", Task.AQUANITES));
    assertTrue(this.matches("Frost dragon", Task.FROST_DRAGONS));
    assertFalse(this.matches("Rat", Task.PIRATES));
    assertFalse(this.matches("Wolf", Task.WEREWOLVES));
    assertFalse(this.matches("Scorpia's offspring", Task.SCORPIA));
    assertFalse(this.matches("Jonny the beard", Task.BEARS));
  }

  matches(npcName, task) {
    let npc = mock((NPC).class);
    let comp = mock((NPCComposition).class);
    when(npc.getTransformedComposition()).thenReturn(comp);
    when(comp.getName()).thenReturn(npcName);
    when(comp.getActions()).thenReturn(["Attack"]);
    this.slayerPlugin.setTask(task.getName(), 0, 0);
    return this.slayerPlugin.isTarget(npc);
  }

  testDisconnect() {
    when(this.client.getVarpValue(VarPlayerID.SLAYER_COUNT)).thenReturn(42);
    when(this.client.getVarpValue(VarPlayerID.SLAYER_TARGET)).thenReturn(1);
    this.mockDBTable(113, 0, 10, "mocked npc");
    this.slayerPlugin.setTaskName("mocked npc");
    this.slayerPlugin.setAmount(42);
    this.slayerPlugin.setInitialAmount(99);
    let connectionLost = new GameStateChanged();
    connectionLost.setGameState(GameState.CONNECTION_LOST);
    this.slayerPlugin.onGameStateChanged(connectionLost);
    let loggedIn = new GameStateChanged();
    loggedIn.setGameState(GameState.LOGGED_IN);
    this.slayerPlugin.onGameStateChanged(loggedIn);
    when(this.client.getVarpValue(VarPlayerID.SLAYER_COUNT)).thenReturn(0);
    when(this.client.getVarpValue(VarPlayerID.SLAYER_TARGET)).thenReturn(0);
    when(this.client.getVarpValue(VarPlayerID.SLAYER_COUNT_ORIGINAL)).thenReturn(0);
    let taskSizeChanged = new VarbitChanged();
    taskSizeChanged.setVarpId(VarPlayerID.SLAYER_COUNT);
    this.slayerPlugin.onVarbitChanged(taskSizeChanged);
    let taskCreatureChanged = new VarbitChanged();
    taskCreatureChanged.setVarpId(VarPlayerID.SLAYER_TARGET);
    this.slayerPlugin.onVarbitChanged(taskCreatureChanged);
    let taskOriginalAmountChanged = new VarbitChanged();
    taskOriginalAmountChanged.setVarpId(VarPlayerID.SLAYER_COUNT_ORIGINAL);
    this.slayerPlugin.onVarbitChanged(taskOriginalAmountChanged);
    when(this.client.getVarpValue(VarPlayerID.SLAYER_COUNT)).thenReturn(42);
    when(this.client.getVarpValue(VarPlayerID.SLAYER_TARGET)).thenReturn(1);
    when(this.client.getVarpValue(VarPlayerID.SLAYER_COUNT_ORIGINAL)).thenReturn(99);
    this.slayerPlugin.onVarbitChanged(taskSizeChanged);
    this.slayerPlugin.onVarbitChanged(taskCreatureChanged);
    this.slayerPlugin.onVarbitChanged(taskOriginalAmountChanged);
    assertEquals("mocked npc", this.slayerPlugin.getTaskName());
    assertEquals(42, this.slayerPlugin.getAmount());
    assertEquals(99, this.slayerPlugin.getInitialAmount());
  }

  mockDBTable(table, keycol, valcol, str) {
    let mockRow = ((table << 8) | keycol);
    when(this.client.getDBRowsByValue(eq(table), eq(keycol), eq(0), anyInt())).thenReturn(List.of_(mockRow));
    when(this.client.getDBTableField(mockRow, valcol, 0)).thenReturn([str]);
  }

}

