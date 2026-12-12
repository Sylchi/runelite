import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatCommandsPlugin } from './ChatCommandsPlugin.js';
import { ImmutableMap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { Sets } from '../../../../../../tools/runtime/com/google/common/collect/Sets.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { FRIENDSCHATNOTIFICATION } from '../../../api/ChatMessageType.js';
import { GAMEMESSAGE } from '../../../api/ChatMessageType.js';
import { TRADE } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { EnumComposition } from '../../../api/EnumComposition.js';
import { EnumID } from '../../../api/EnumID.js';
import { GameState } from '../../../api/GameState.js';
import { IndexedSprite } from '../../../api/IndexedSprite.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { Player } from '../../../api/Player.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatClient } from '../../chat/ChatClient.js';
import { ChatCommandManager } from '../../chat/ChatCommandManager.js';
import { ChatColorConfig } from '../../config/ChatColorConfig.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { ItemManager } from '../../game/ItemManager.js';
import { HiscoreClient } from '../../hiscore/HiscoreClient.js';
import { HiscoreEndpoint } from '../../hiscore/HiscoreEndpoint.js';
import { HiscoreResult } from '../../hiscore/HiscoreResult.js';
import { HiscoreSkill } from '../../hiscore/HiscoreSkill.js';
import { Skill } from '../../hiscore/Skill.js';
import { AsyncBufferedImage } from '../../util/AsyncBufferedImage.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { ArgumentCaptor } from '../../../../../../tools/runtime/org/mockito/ArgumentCaptor.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyInt } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyString } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { eq } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { nullable } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { atLeastOnce } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { doAnswer } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { lenient } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { never } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ChatCommandsConfig } from './ChatCommandsConfig.js';

export class ChatCommandsPluginTest {
  static __f_PLAYER_NAME_done = false;
  static get PLAYER_NAME() {
    if (!ChatCommandsPluginTest.__f_PLAYER_NAME_done) { ChatCommandsPluginTest.__f_PLAYER_NAME_done = true; ChatCommandsPluginTest.__f_PLAYER_NAME = "Adam"; }
    return ChatCommandsPluginTest.__f_PLAYER_NAME;
  }
  static set PLAYER_NAME(v) { ChatCommandsPluginTest.__f_PLAYER_NAME = v; ChatCommandsPluginTest.__f_PLAYER_NAME_done = true; }
  client;
  clientThread;
  configManager;
  scheduledExecutorService;
  chatColorConfig;
  chatCommandManager;
  hiscoreClient;
  chatClient;
  runeLiteConfig;
  itemManager;
  chatCommandsConfig;
  chatCommandsPlugin;
  gson;
  modIcons;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    clientThread: { type: "ClientThread", anns: ["Mock","Bind"], ctor: () => ClientThread },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    scheduledExecutorService: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    chatColorConfig: { type: "ChatColorConfig", anns: ["Mock","Bind"] },
    chatCommandManager: { type: "ChatCommandManager", anns: ["Mock","Bind"], ctor: () => ChatCommandManager },
    hiscoreClient: { type: "HiscoreClient", anns: ["Mock","Bind"], ctor: () => HiscoreClient },
    chatClient: { type: "ChatClient", anns: ["Mock","Bind"], ctor: () => ChatClient },
    runeLiteConfig: { type: "RuneLiteConfig", anns: ["Mock","Bind"] },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    chatCommandsConfig: { type: "ChatCommandsConfig", anns: ["Mock","Bind"], ctor: () => ChatCommandsConfig },
    chatCommandsPlugin: { type: "ChatCommandsPlugin", anns: ["Inject"], ctor: () => ChatCommandsPlugin },
    gson: { type: "Gson", anns: ["Inject"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ChatCommandsPluginTest.__clinitDone) return;
    ChatCommandsPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    let player = mock((Player).class);
    when(player.getName()).thenReturn(ChatCommandsPluginTest.PLAYER_NAME);
    when(this.client.getLocalPlayer()).thenReturn(player);
    (this.modIcons = new Array(0));
    when(this.client.getModIcons()).thenAnswer((a) => this.modIcons);
    doAnswer((invocationOnMock) => {
      let argument = invocationOnMock.getArguments()[0];
      (this.modIcons = argument);
      return null;
}).when(this.client).setModIcons(any((IndexedSprite).class));
    when(this.client.getGameState()).thenReturn(GameState.LOGGED_IN);
    let enum_ = mock((EnumComposition).class);
    when(enum_.size()).thenReturn(1);
    when(enum_.getIntValue(0)).thenReturn(ItemID.CHOMPYBIRD_PET);
    when(this.client.getEnum(EnumID.PETS)).thenReturn(enum_);
    when(this.itemManager.getImage(anyInt())).thenReturn(new AsyncBufferedImage(this.clientThread, 1, 1, BufferedImage.TYPE_INT_ARGB));
    this.chatCommandsPlugin.startUp();
    let captor = ArgumentCaptor.forClass((Runnable).class);
    verify(this.clientThread).invoke(captor.capture());
    captor.getValue().run();
  }

  after() {
    this.chatCommandsPlugin.shutDown();
  }

  testStartupShutdown() {
    this.chatCommandsPlugin.shutDown();
    let registerCaptor = ArgumentCaptor.forClass((String).class);
    verify(this.chatCommandManager, atLeastOnce()).registerCommand(registerCaptor.capture(), any());
    verify(this.chatCommandManager, atLeastOnce()).registerCommandAsync(registerCaptor.capture(), any());
    verify(this.chatCommandManager, atLeastOnce()).registerCommandAsync(registerCaptor.capture(), any(), any());
    let unregisterCaptor = ArgumentCaptor.forClass((String).class);
    verify(this.chatCommandManager, atLeastOnce()).unregisterCommand(unregisterCaptor.capture());
    assertEquals(Sets.newHashSet(registerCaptor.getAllValues()), Sets.newHashSet(unregisterCaptor.getAllValues()));
    this.chatCommandsPlugin.startUp();
  }

  testCorporealBeastKill() {
    this.testKillCountChatMessage("corporeal beast", "Your Corporeal Beast kill count is: <col=ff0000>4</col>.", 4);
  }

  testTheatreOfBlood() {
    when(this.client.getVarbitValue(VarbitID.TOB_CLIENT_P0)).thenReturn(1);
    when(this.client.getVarbitValue(VarbitID.TOB_CLIENT_P1)).thenReturn(15);
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Wave 'The Final Challenge' (Normal Mode) complete!<br>Duration: <col=ff0000>2:42.0</col><br>Theatre of Blood completion time: <col=ff0000>17:00.20</col> (new personal best)", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Theatre of Blood total completion time: <col=ff0000>24:40.20</col>. Personal best: 20:45.00", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completed Theatre of Blood count is: <col=ff0000>73</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "theatre of blood", 73);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "theatre of blood", ((17 * 60) + 0.2));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "theatre of blood 2 players", ((17 * 60) + 0.2));
  }

  testTheatreOfBloodNoPb() {
    when(this.client.getVarbitValue(VarbitID.TOB_CLIENT_P0)).thenReturn(1);
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Wave 'The Final Challenge' (Normal Mode) complete!<br>Duration: <col=ff0000>2:42</col><br>Theatre of Blood completion time: <col=ff0000>17:00</col>. Personal best: 13:52.80", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Theatre of Blood total completion time: <col=ff0000>24:40.20</col>. Personal best: 20:45.00", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completed Theatre of Blood count is: <col=ff0000>73</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "theatre of blood", 73);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "theatre of blood", ((13 * 60) + 52.8));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "theatre of blood solo", ((13 * 60) + 52.8));
  }

  testTheatreOfBloodEntryMode() {
    when(this.client.getVarbitValue(VarbitID.TOB_CLIENT_P0)).thenReturn(1);
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Wave 'The Final Challenge' (Entry Mode) complete!<br>Duration: <col=ff0000>2:42</col><br>Theatre of Blood completion time: <col=ff0000>17:00</col> (new personal best)", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Theatre of Blood total completion time: <col=ff0000>24:40.20</col>. Personal best: 20:45.00", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completed Theatre of Blood: Entry Mode count is: <col=ff0000>73</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "theatre of blood entry mode", 73);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "theatre of blood entry mode", (17 * 60));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "theatre of blood entry mode solo", (17 * 60));
  }

  testWintertodt() {
    this.testKillCountChatMessage("wintertodt", "Your subdued Wintertodt count is: <col=ff0000>4</col>.", 4);
  }

  testKreearra() {
    this.testKillCountChatMessage("kree'arra", "Your Kree'arra kill count is: <col=ff0000>4</col>.", 4);
  }

  testBarrows() {
    this.testKillCountChatMessage("barrows chests", "Your Barrows chest count is: <col=ff0000>277</col>.", 277);
  }

  testHerbiboar() {
    this.testKillCountChatMessage("herbiboar", "Your herbiboar harvest count is: <col=ff0000>4091</col>.", 4091);
  }

  testGauntlet() {
    this.testKillCountChatMessage("gauntlet", "Your Gauntlet completion count is: <col=ff0000>123</col>.", 123);
  }

  testCorruptedGauntlet() {
    this.testKillCountChatMessage("corrupted gauntlet", "Your Corrupted Gauntlet completion count is: <col=ff0000>4729</col>.", 4729);
  }

  testHunllefEcho() {
    this.testKillCountChatMessage("corrupted hunllef (echo)", "Your <col=a53fff>Corrupted Hunllef (Echo)</col> kill count is: <col=ff3045>31</col>", 31);
  }

  testKalphiteEcho() {
    this.testKillCountChatMessage("kalphite queen (echo)", "Your <col=6800bf>Kalphite Queen (Echo)</col> kill count is:<col=e00a19>1</col>", 1);
  }

  testPersonalBest() {
    let FIGHT_DURATION = "Fight duration: <col=ff0000>2:06</col>. Personal best: 1:19.";
    let FIGHT_DURATION_PRECISE = "Fight duration: <col=ff0000>2:06.40</col>. Personal best: 1:19.20.";
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Kree'arra kill count is: <col=ff0000>4</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", FIGHT_DURATION, null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "kree'arra", 79);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", FIGHT_DURATION_PRECISE, null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "kree'arra", 79.2);
  }

  testPersonalBestNoTrailingPeriod() {
    let FIGHT_DURATION = "Fight duration: <col=ff0000>0:59</col>. Personal best: 0:55";
    let FIGHT_DURATION_PRECISE = "Fight duration: <col=ff0000>0:59.20</col>. Personal best: 0:55.40";
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Zulrah kill count is: <col=ff0000>4</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", FIGHT_DURATION, null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "zulrah", 55);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", FIGHT_DURATION_PRECISE, null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "zulrah", 55.4);
  }

  testNewPersonalBest() {
    let NEW_PB = "Fight duration: <col=ff0000>3:01</col> (new personal best).";
    let NEW_PB_PRECISE = "Fight duration: <col=ff0000>3:01.40</col> (new personal best).";
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Kree'arra kill count is: <col=ff0000>4</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", NEW_PB, null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "kree'arra", 181);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", NEW_PB_PRECISE, null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "kree'arra", 181.4);
  }

  testDuelArenaWin() {
    let chatMessageEvent = new ChatMessage(null, TRADE, "", "You won! You have now won 1,909 duels.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessageEvent);
    (chatMessageEvent = new ChatMessage(null, TRADE, "", "You have lost 1,999 duels.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessageEvent);
    verify(this.configManager).setRSProfileConfiguration("killcount", "duel arena wins", 1909);
    verify(this.configManager).setRSProfileConfiguration("killcount", "duel arena win streak", 1);
    verify(this.configManager).setRSProfileConfiguration("killcount", "duel arena losses", 1999);
  }

  testDuelArenaLoss() {
    let chatMessageEvent = new ChatMessage(null, TRADE, "", "You were defeated! You have won 1,909 duels.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessageEvent);
    (chatMessageEvent = new ChatMessage(null, TRADE, "", "You have now lost 1999 duels.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessageEvent);
    verify(this.configManager).setRSProfileConfiguration("killcount", "duel arena wins", 1909);
    verify(this.configManager).setRSProfileConfiguration("killcount", "duel arena losses", 1999);
  }

  testAgilityLap() {
    let NEW_PB = "Lap duration: @mes_hl_red@1:01</col> (new personal best).";
    let NEW_PB_PRECISE = "Lap duration: @mes_hl_red@1:01.20</col> (new personal best).";
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Prifddinas Agility Course lap count is: @mes_hl_red@2</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", NEW_PB, null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "prifddinas agility course", 61);
    verify(this.configManager).setRSProfileConfiguration("killcount", "prifddinas agility course", 2);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", NEW_PB_PRECISE, null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "prifddinas agility course", 61.2);
  }

  testShayzienAdvancedAgilityLap() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Shayzien Advanced Agility Course lap count is: @mes_hl_red@2</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Lap duration: @mes_hl_red@1:01</col> (new personal best).", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "shayzien advanced agility course", 61);
    verify(this.configManager).setRSProfileConfiguration("killcount", "shayzien advanced agility course", 2);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Lap duration: @mes_hl_red@1:01.20</col> (new personal best).", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "shayzien advanced agility course", 61.2);
  }

  testShayzienBasicAgilityLap() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Shayzien Basic Agility Course lap count is: @mes_hl_red@2</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Lap duration: @mes_hl_red@1:01</col> (new personal best).", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "shayzien basic agility course", 61);
    verify(this.configManager).setRSProfileConfiguration("killcount", "shayzien basic agility course", 2);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Lap duration: @mes_hl_red@1:01.20</col> (new personal best).", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "shayzien basic agility course", 61.2);
  }

  testZukNewPb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your TzKal-Zuk kill count is: <col=ff0000>2</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Duration: <col=ff0000>104:31</col> (new personal best)", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tzkal-zuk", ((104 * 60) + 31));
    verify(this.configManager).setRSProfileConfiguration("killcount", "tzkal-zuk", 2);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Duration: <col=ff0000>104:31.20</col> (new personal best)", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tzkal-zuk", ((104 * 60) + 31.2));
  }

  testZukKill() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your TzKal-Zuk kill count is: <col=ff0000>3</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Duration: <col=ff0000>172:18</col>. Personal best: 134:52", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tzkal-zuk", ((134 * 60) + 52));
    verify(this.configManager).setRSProfileConfiguration("killcount", "tzkal-zuk", 3);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Duration: <col=ff0000>172:18.40</col>. Personal best: 134:52.20", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tzkal-zuk", ((134 * 60) + 52.2));
  }

  testGgNewPb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Fight duration: <col=ff0000>1:36</col> (new personal best)", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Grotesque Guardians kill count is: <col=ff0000>179</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "grotesque guardians", 96);
    verify(this.configManager).setRSProfileConfiguration("killcount", "grotesque guardians", 179);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Fight duration: <col=ff0000>1:36.40</col> (new personal best)", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Grotesque Guardians kill count is: <col=ff0000>179</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "grotesque guardians", 96.4);
  }

  testGgKill() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Fight duration: <col=ff0000>2:41</col>. Personal best: 2:14", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Grotesque Guardians kill count is: <col=ff0000>32</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "grotesque guardians", ((2 * 60) + 14));
    verify(this.configManager).setRSProfileConfiguration("killcount", "grotesque guardians", 32);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Fight duration: <col=ff0000>2:41.40</col>. Personal best: 2:14.20", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Grotesque Guardians kill count is: <col=ff0000>32</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "grotesque guardians", ((2 * 60) + 14.2));
  }

  testGauntletPersonalBest() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Challenge duration: <col=ff0000>10:24</col>. Personal best: 7:59.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Gauntlet completion count is: <col=ff0000>124</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "gauntlet", 124);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "gauntlet", ((7 * 60) + 59));
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Challenge duration: <col=ff0000>10:24.20</col>. Personal best: 7:52.40.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Gauntlet completion count is: <col=ff0000>124</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "gauntlet", ((7 * 60) + 52.4));
  }

  testGauntletNewPersonalBest() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Challenge duration: <col=ff0000>10:24</col> (new personal best).", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Gauntlet completion count is: <col=ff0000>124</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "gauntlet", ((10 * 60) + 24));
    verify(this.configManager).setRSProfileConfiguration("killcount", "gauntlet", 124);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Challenge duration: <col=ff0000>10:24.40</col> (new personal best).", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Gauntlet completion count is: <col=ff0000>124</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "gauntlet", ((10 * 60) + 24.4));
  }

  testCoXKill() {
    let chatMessage = new ChatMessage(null, FRIENDSCHATNOTIFICATION, "", "<col=ef20ff>Congratulations - your raid is complete!</col><br>Team size: <col=ff0000>24+ players</col> Duration:</col> <col=ff0000>37:04.20</col> (new personal best)</col>>", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completed Chambers of Xeric count is: <col=ff0000>51</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "chambers of xeric", 51);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "chambers of xeric", ((37 * 60) + 4.2));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "chambers of xeric 24+ players", ((37 * 60) + 4.2));
  }

  testCoXKillNoPb() {
    let chatMessage = new ChatMessage(null, FRIENDSCHATNOTIFICATION, "", "<col=ef20ff>Congratulations - your raid is complete!</col><br>Team size: <col=ff0000>11-15 players</col> Duration:</col> <col=ff0000>23:25.40</col> Personal best: </col><col=ff0000>20:19.20</col>", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completed Chambers of Xeric count is: <col=ff0000>52</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "chambers of xeric", 52);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "chambers of xeric", ((20 * 60) + 19.2));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "chambers of xeric 11-15 players", ((20 * 60) + 19.2));
  }

  testCoxCmNoPb() {
    let chatMessage = new ChatMessage(null, FRIENDSCHATNOTIFICATION, "", "<col=ef20ff>Congratulations - your raid is complete!</col><br>Team size: <col=ff0000>3 players</col> Duration:</col> <col=ff0000>41:10</col> Personal best: </col><col=ff0000>40:03</col>", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completed Chambers of Xeric Challenge Mode count is: <col=ff0000>13</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "chambers of xeric challenge mode", 13);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "chambers of xeric challenge mode", ((40 * 60) + 3));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "chambers of xeric challenge mode 3 players", ((40 * 60) + 3));
  }

  testPlayerSkillLookup() {
    when(this.chatCommandsConfig.lvl()).thenReturn(true);
    let hiscoreResult = new HiscoreResult(ChatCommandsPluginTest.PLAYER_NAME, ImmutableMap.of_(HiscoreSkill.CHAMBERS_OF_XERIC_CHALLENGE_MODE, new Skill(10, 1000, (-1))));
    when(this.hiscoreClient.lookup(eq(ChatCommandsPluginTest.PLAYER_NAME), nullable((HiscoreEndpoint).class))).thenReturn(hiscoreResult);
    let messageNode = mock((MessageNode).class);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setName(ChatCommandsPluginTest.PLAYER_NAME);
    chatMessage.setMessageNode(messageNode);
    this.chatCommandsPlugin.playerSkillLookup(chatMessage, "!lvl cox cm");
    verify(messageNode).setRuneLiteFormatMessage("<colNORMAL>Level <colHIGHLIGHT>Chambers of Xeric: Challenge Mode: 1000<colNORMAL> Rank: <colHIGHLIGHT>10");
  }

  testKillCountLookup() {
    when(this.chatCommandsConfig.killcount()).thenReturn(true);
    when(this.chatClient.get_(ChatCommandsPluginTest.PLAYER_NAME, "kc.Kalphite Queen (Echo)")).thenReturn(1);
    let messageNode = mock((MessageNode).class);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.PUBLICCHAT);
    chatMessage.setName(ChatCommandsPluginTest.PLAYER_NAME);
    chatMessage.setMessageNode(messageNode);
    this.chatCommandsPlugin.killCountLookup(chatMessage, "!kc kq (echo)");
    verify(messageNode).setRuneLiteFormatMessage("<colHIGHLIGHT>Kalphite Queen (Echo)<colNORMAL> kill count: <colHIGHLIGHT>1");
  }

  testHsFloorNoPb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Floor 1 time: <col=ff0000>1:19</col>. Personal best: 0:28", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre floor 1", 28);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Floor 1 time: <col=ff0000>1:19.20</col>. Personal best: 0:28.40", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre floor 1", 28.4);
  }

  testHsFloorPb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Floor 2 time: <col=ff0000>0:47</col> (new personal best)", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre floor 2", 47);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Floor 2 time: <col=ff0000>0:47.20</col> (new personal best)", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre floor 2", 47.2);
  }

  testHsOverallPb_Pb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Floor 5 time: <col=ff0000>4:46</col> (new personal best)<br>Overall time: <col=ff0000>9:53</col> (new personal best)<br>", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre floor 5", ((4 * 60) + 46));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre", ((9 * 60) + 53));
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Floor 5 time: <col=ff0000>4:46.20</col> (new personal best)<br>Overall time: <col=ff0000>9:53.40</col> (new personal best)<br>", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre floor 5", ((4 * 60) + 46.2));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre", ((9 * 60) + 53.4));
  }

  testHsOverallPb_NoPb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Floor 5 time: <col=ff0000>3:26</col> (new personal best)<br>Overall time: <col=ff0000>9:17</col>. Personal best: 9:15<br>", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre floor 5", ((3 * 60) + 26));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre", ((9 * 60) + 15));
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Floor 5 time: <col=ff0000>3:26.20</col> (new personal best)<br>Overall time: <col=ff0000>9:17.00</col>. Personal best: 9:15.40<br>", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre floor 5", ((3 * 60) + 26.2));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre", ((9 * 60) + 15.4));
  }

  testHsOverallNoPb_NoPb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Floor 5 time: <col=ff0000>3:56</col>. Personal best: 3:05<br>Overall time: <col=ff0000>9:14</col>. Personal best: 7:49<br>", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre floor 5", ((3 * 60) + 5));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre", ((7 * 60) + 49));
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Floor 5 time: <col=ff0000>3:56.40</col>. Personal best: 3:05.20<br>Overall time: <col=ff0000>9:14.20</col>. Personal best: 7:49.20<br>", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre floor 5", ((3 * 60) + 5.2));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre", ((7 * 60) + 49.2));
  }

  testHsOverallNoPb_Pb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Floor 5 time: <col=ff0000>3:10</col>. Personal best: 3:04<br>Overall time: <col=ff0000>7:47</col> (new personal best)<br>", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre floor 5", ((3 * 60) + 4));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre", ((7 * 60) + 47));
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Floor 5 time: <col=ff0000>3:10.00</col>. Personal best: 3:04.40<br>Overall time: <col=ff0000>7:47.20</col> (new personal best)<br>", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre floor 5", ((3 * 60) + 4.4));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "hallowed sepulchre", ((7 * 60) + 47.2));
  }

  testHsFloorKc() {
    this.testKillCountChatMessage("hallowed sepulchre floor 5", "You have completed Floor 5 of the Hallowed Sepulchre! Total completions: <col=ff0000>1,114</col>.", 1114);
  }

  testHsGhcKc() {
    this.testKillCountChatMessage("hallowed sepulchre", "You have opened the Grand Hallowed Coffin <col=ff0000>1,542</col> times!", 1542);
  }

  testJadNewPbWithLeagueTask() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your TzTok-Jad kill count is: <col=ff0000>2</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Congratulations, you've completed a master task: <col=7f3700>Complete the Fight Caves in 25:00</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Duration: <col=ff0000>21:58</col> (new personal best)", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tztok-jad", ((21 * 60) + 58));
    verify(this.configManager).setRSProfileConfiguration("killcount", "tztok-jad", 2);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Duration: <col=ff0000>21:58.40</col> (new personal best)", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tztok-jad", ((21 * 60) + 58.4));
  }

  testJadChallengeNewPb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completion count for TzHaar-Ket-Rak's First Challenge is: <col=ff0000>1</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Challenge duration: <col=ff0000>1:46</col> (new personal best)", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "TzHaar-Ket-Rak's First Challenge".toLowerCase(), 1);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "TzHaar-Ket-Rak's First Challenge".toLowerCase(), (60 + 46));
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Challenge duration: <col=ff0000>1:46.40</col> (new personal best)", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "TzHaar-Ket-Rak's First Challenge".toLowerCase(), (60 + 46.4));
  }

  testJadChallengeNoPb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completion count for TzHaar-Ket-Rak's First Challenge is: <col=ff0000>3</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Challenge duration: <col=ff0000>1:10</col>. Personal best: <col=ff0000>0:59</col>", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "TzHaar-Ket-Rak's First Challenge".toLowerCase(), 3);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "TzHaar-Ket-Rak's First Challenge".toLowerCase(), 59);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Challenge duration: <col=ff0000>1:10.00</col>. Personal best: <col=ff0000>0:59.20</col>", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "TzHaar-Ket-Rak's First Challenge".toLowerCase(), 59.2);
  }

  testTemporossNewPb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Subdued in <col=ef1020>6:35</col> (new personal best).", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Tempoross kill count is: <col=ff0000>60</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "tempoross", 60);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tempoross", ((6 * 60) + 35));
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Subdued in <col=ef1020>5:20.60</col> (new personal best).", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Tempoross kill count is: <col=ff0000>60</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tempoross", ((5 * 60) + 20.6));
  }

  testTemporossNoPb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Subdued in <col=ef1020>7:40</col>. Personal best: 5:38.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Tempoross kill count is: <col=ff0000>55</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "tempoross", 55);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tempoross", ((5 * 60) + 38));
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Subdued in <col=ef1020>6:19.80</col>. Personal best: 5:42.60.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Tempoross kill count is: <col=ff0000>55</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tempoross", ((5 * 60) + 42.6));
  }

  testNightmarePb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Nightmare kill count is: <col=ff0000>1130</col>", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Team size: <col=ff0000>5 players</col> Fight duration: <col=ff0000>3:28</col> (new personal best)", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "nightmare", 1130);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "nightmare", ((3 * 60) + 28));
  }

  testNightmareNoPb() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Nightmare kill count is: <col=ff0000>1,130</col>", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Team size: <col=ff0000>Solo</col> Fight duration: <col=ff0000>10:47</col>. Personal best: 8:44", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "nightmare", 1130);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "nightmare", ((8 * 60) + 44));
  }

  testPlayerPetList() {
    let logEntryHeaderWidget = mock((Widget).class);
    when(this.client.getWidget(InterfaceID.Collection.HEADER_TEXT)).thenReturn(logEntryHeaderWidget);
    let logEntryHeaderItemsWidget = new Array(1);
    when(logEntryHeaderWidget.getChildren()).thenReturn(logEntryHeaderItemsWidget);
    let logEntryHeaderTitleWidget = mock((Widget).class);
    when(logEntryHeaderWidget.getChild(ChatCommandsPlugin.COL_LOG_ENTRY_HEADER_TITLE_INDEX)).thenReturn(logEntryHeaderTitleWidget);
    when(logEntryHeaderTitleWidget.getText()).thenReturn("All Pets");
    let logEntryItemsWidget = mock((Widget).class);
    when(this.client.getWidget(InterfaceID.Collection.ITEMS_CONTENTS)).thenReturn(logEntryItemsWidget);
    let logPetEntriesWidget = new Array(3);
    for (let i = 0; (i < 3); (i++))
    {
      (logPetEntriesWidget[i] = mock((Widget).class));
      when(logPetEntriesWidget[i].getOpacity()).thenReturn(175);
    }
    when(logPetEntriesWidget[1].getOpacity()).thenReturn(0);
    when(logPetEntriesWidget[1].getItemId()).thenReturn(ItemID.HYDRAPET);
    when(logEntryItemsWidget.getChildren()).thenReturn(logPetEntriesWidget);
    let scriptPostFired = new ScriptPostFired(ScriptID.COLLECTION_DRAW_LIST);
    this.chatCommandsPlugin.onScriptPostFired(scriptPostFired);
    this.chatCommandsPlugin.onGameTick(new GameTick());
    verify(this.configManager).setRSProfileConfiguration("chatcommands", "pets2", this.gson.toJson([ItemID.HYDRAPET]));
  }

  testEmptyPlayerPetList() {
    let logEntryHeaderWidget = mock((Widget).class);
    when(this.client.getWidget(InterfaceID.Collection.HEADER_TEXT)).thenReturn(logEntryHeaderWidget);
    let logEntryHeaderItemsWidget = new Array(1);
    when(logEntryHeaderWidget.getChildren()).thenReturn(logEntryHeaderItemsWidget);
    let logEntryHeaderTitleWidget = mock((Widget).class);
    when(logEntryHeaderWidget.getChild(ChatCommandsPlugin.COL_LOG_ENTRY_HEADER_TITLE_INDEX)).thenReturn(logEntryHeaderTitleWidget);
    when(logEntryHeaderTitleWidget.getText()).thenReturn("All Pets");
    let logEntryItemsWidget = mock((Widget).class);
    when(this.client.getWidget(InterfaceID.Collection.ITEMS_CONTENTS)).thenReturn(logEntryItemsWidget);
    let logPetEntriesWidget = new Array(3);
    for (let i = 0; (i < 3); (i++))
    {
      (logPetEntriesWidget[i] = mock((Widget).class));
      when(logPetEntriesWidget[i].getOpacity()).thenReturn(175);
    }
    when(logEntryItemsWidget.getChildren()).thenReturn(logPetEntriesWidget);
    let scriptPostFired = new ScriptPostFired(ScriptID.COLLECTION_DRAW_LIST);
    this.chatCommandsPlugin.onScriptPostFired(scriptPostFired);
    this.chatCommandsPlugin.onGameTick(new GameTick());
    verify(this.configManager).setRSProfileConfiguration("chatcommands", "pets2", this.gson.toJson(new Int32Array(0)));
  }

  testUpdatePlayerPetList() {
    let logEntryHeaderWidget = mock((Widget).class);
    when(this.client.getWidget(InterfaceID.Collection.HEADER_TEXT)).thenReturn(logEntryHeaderWidget);
    let logEntryHeaderItemsWidget = new Array(1);
    when(logEntryHeaderWidget.getChildren()).thenReturn(logEntryHeaderItemsWidget);
    let logEntryHeaderTitleWidget = mock((Widget).class);
    when(logEntryHeaderWidget.getChild(ChatCommandsPlugin.COL_LOG_ENTRY_HEADER_TITLE_INDEX)).thenReturn(logEntryHeaderTitleWidget);
    when(logEntryHeaderTitleWidget.getText()).thenReturn("All Pets");
    let logEntryItemsWidget = mock((Widget).class);
    when(this.client.getWidget(InterfaceID.Collection.ITEMS_CONTENTS)).thenReturn(logEntryItemsWidget);
    let logPetEntriesWidget = new Array(3);
    for (let i = 0; (i < 3); (i++))
    {
      (logPetEntriesWidget[i] = mock((Widget).class));
      when(logPetEntriesWidget[i].getOpacity()).thenReturn(175);
    }
    when(logPetEntriesWidget[1].getOpacity()).thenReturn(0);
    when(logPetEntriesWidget[1].getItemId()).thenReturn(ItemID.HYDRAPET);
    when(logEntryItemsWidget.getChildren()).thenReturn(logPetEntriesWidget);
    let scriptPostFired = new ScriptPostFired(ScriptID.COLLECTION_DRAW_LIST);
    this.chatCommandsPlugin.onScriptPostFired(scriptPostFired);
    this.chatCommandsPlugin.onGameTick(new GameTick());
    verify(this.configManager).setRSProfileConfiguration("chatcommands", "pets2", this.gson.toJson([ItemID.HYDRAPET]));
    let chompy = mock((ItemComposition).class);
    when(chompy.getId()).thenReturn(ItemID.CHOMPYBIRD_PET);
    when(chompy.getName()).thenReturn("Chompy chick");
    when(this.itemManager.getItemComposition(ItemID.CHOMPYBIRD_PET)).thenReturn(chompy);
    let chatMessage = new ChatMessage();
    chatMessage.setMessage("New item added to your collection log: Chompy chick");
    chatMessage.setType(GAMEMESSAGE);
    when(this.configManager.getRSProfileConfiguration("chatcommands", "pets2", (String).class)).thenReturn(this.gson.toJson([ItemID.HYDRAPET]));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("chatcommands", "pets2", this.gson.toJson([ItemID.HYDRAPET, ItemID.CHOMPYBIRD_PET]));
  }

  testTimeStringToSeconds() {
    let DELTA = 0.0001;
    assertEquals(55, ChatCommandsPlugin.timeStringToSeconds("55.00"), DELTA);
    assertEquals(((6 * 60) + 55.4), ChatCommandsPlugin.timeStringToSeconds("6:55.40"), DELTA);
    assertEquals((((2 * 3600) + (50 * 60)) + 30.2), ChatCommandsPlugin.timeStringToSeconds("2:50:30.20"), DELTA);
  }

  testSecondsToTimeString() {
    assertEquals("0:03.60", ChatCommandsPlugin.secondsToTimeString(3.6));
    assertEquals("0:03", ChatCommandsPlugin.secondsToTimeString(3));
    assertEquals("1:23:45.60", ChatCommandsPlugin.secondsToTimeString(5025.6));
    assertEquals("8:00:00", ChatCommandsPlugin.secondsToTimeString(((60 * 60) * 8)));
  }

  testCounters(...__args) {
    if (__args.length === 0) {
      return this.testCounters$0(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.testCounters$2(...__args);
    }
  }

  testCounters$0() {
    this.testCounters(InterfaceID.MENU, InterfaceID.Menu.LJ_LAYER2);
  }

  testCounters$2(menuGroupId, titleComponentId) {
    let log = ["Chompy Hunting", "Kills: <col=ffffff>1,003</col>", "Rank: <col=ffffff>Ogre Expert</col>", "", "Order of the White Knights", "Rank: <col=ffffff>Master</col>", "with a kill score of <col=ffffff>1,300</col>", "", "TzHaar Fight Cave", "Fastest run: <col=ffffff>33:53</col>", "", "Inferno", "Fastest run: <col=ffffff>2:02:20</col>", "", "Zulrah", "Fastest kill: <col=ffffff>0:47</col>", "", "Vorkath", "Fastest kill: <col=ffffff>1:04</col>", "", "Galvek", "Fastest kill: <col=ffffff>-</col>", "", "Grotesque Guardians", "Fastest kill: <col=ffffff>1:20</col>", "", "Alchemical Hydra", "Fastest kill: <col=ffffff>1:34</col>", "", "Hespori", "Fastest kill: <col=ffffff>1:24</col>", "", "Nightmare", "Fastest kill: <col=ffffff>-</col>", "", "The Nightmare", "Fastest kill - (Team size: 6+ players): <col=ffffff>3:22</col>", "", "The Nightmare", "Fastest kill - (Team size: 6+ players): <col=ffffff>3:22</col>", "", "Phosani's Nightmare", "Fastest kill: <col=ffffff>-</col>", "", "The Gauntlet", "Fastest run: <col=ffffff>-</col>", "", "The Corrupted Gauntlet", "Fastest run: <col=ffffff>-</col>", "", "Fragment of Seren", "Fastest kill: <col=ffffff>-</col>", "", "Chambers of Xeric", "Fastest run - (Team size: Solo): <col=ffffff>28:07</col>", "Fastest run - (Team size: 2 players): <col=ffffff>24:40</col>", "Fastest run - (Team size: 3 players): <col=ffffff>25:35</col>", "Fastest run - (Team size: 4 players): <col=ffffff>22:40</col>", "Fastest run - (Team size: 5 players): <col=ffffff>23:00</col>", "Fastest run - (Team size: 6 players): <col=ffffff>28:11</col>", "", "Chambers of Xeric - Challenge mode", "Fastest run - (Team size: 3 players): <col=ffffff>45:41</col>", "", "Theatre of Blood", "Fastest Room time (former): <col=ffffff>18:45</col>", "Fastest Wave time (former): <col=ffffff>22:01</col>", "Fastest Room time - (Team size: (1 player): <col=ffffff>1:01:57.00</col>", "Fastest Overall time - (Team size: 1 player): <col=ffffff>1:06:40.20</col>", "Fastest Room time - (Team size: (2 player): <col=ffffff>22:43.80</col>", "Fastest Overall time - (Team size: 2 player): <col=ffffff>27:36.60</col>", "Fastest Room time - (Team size: (3 player): <col=ffffff>19:50</col>", "Fastest Overall time - (Team size: 3 player): <col=ffffff>22:47</col>", "Fastest Room time - (Team size: (4 player): <col=ffffff>17:38</col>", "Fastest Overall time - (Team size: 4 player): <col=ffffff>20:31</col>", "Fastest Room time - (Team size: (5 player): <col=ffffff>18:45</col>", "Fastest Overall time - (Team size: 5 player): <col=ffffff>22:01</col>", "", "Tombs of Amascut - Entry", "Fastest Room time - (Team size: Solo): <col=ffffff>32:53</col>", "Fastest Overall time - (Team size: Solo): <col=ffffff>39:06</col>", "Fastest Room time - (Team size: (2 player): <col=ffffff>25:44</col>", "Fastest Overall time - (Team size: (2 player): <col=ffffff>34:36</col>", "Fastest Room time - (Team size: (3 player): <col=ffffff>28:32</col>", "Fastest Overall time - (Team size: (3 player): <col=ffffff>36:31</col>", "Fastest Room time - (Team size: (4 player): <col=ffffff>27:52</col>", "Fastest Overall time - (Team size: (4 player): <col=ffffff>49:06</col>", "Fastest Room time - (Team size: (5 player): <col=ffffff>39:38</col>", "Fastest Overall time - (Team size: (5 player): <col=ffffff>1:12:08</col>", "", "Tombs of Amascut", "Fastest Room time - (Team size: Solo): <col=ffffff>25:35</col>", "Fastest Overall time - (Team size: Solo): <col=ffffff>28:44</col>", "Fastest Room time - (Team size: (2 player): <col=ffffff>22:02</col>", "Fastest Overall time - (Team size: (2 player): <col=ffffff>24:23</col>", "Fastest Room time - (Team size: (3 player): <col=ffffff>25:25</col>", "Fastest Overall time - (Team size: (3 player): <col=ffffff>29:37</col>", "Fastest Room time - (Team size: (4 player): <col=ffffff>23:11</col>", "Fastest Overall time - (Team size: (4 player): <col=ffffff>27:26</col>", "Fastest Room time - (Team size: (5 player): <col=ffffff>30:36</col>", "Fastest Overall time - (Team size: (5 player): <col=ffffff>34:44</col>", "Fastest Room time - (Team size: (6 player): <col=ffffff>29:19</col>", "Fastest Overall time - (Team size: (6 player): <col=ffffff>33:54</col>", "Fastest Room time - (Team size: (7 player): <col=ffffff>25:27</col>", "Fastest Overall time - (Team size: (7 player): <col=ffffff>28:49</col>", "Fastest Room time - (Team size: (8 player): <col=ffffff>24:55</col>", "Fastest Overall time - (Team size: (8 player): <col=ffffff>28:04</col>", "", "Tombs of Amascut - Expert", "Fastest Room time - (Team size: Solo): <col=ffffff>37:43</col>", "Fastest Overall time - (Team size: Solo): <col=ffffff>46:19</col>", "Fastest Room time - (Team size: (2 player): <col=ffffff>28:53</col>", "Fastest Overall time - (Team size: (2 player): <col=ffffff>32:38</col>", "Fastest Room time - (Team size: (3 player): <col=ffffff>28:20</col>", "Fastest Overall time - (Team size: (3 player): <col=ffffff>31:40</col>", "Fastest Room time - (Team size: (4 player): <col=ffffff>29:04</col>", "Fastest Overall time - (Team size: (4 player): <col=ffffff>32:26</col>", "Fastest Room time - (Team size: (5 player): <col=ffffff>26:49</col>", "Fastest Overall time - (Team size: (5 player): <col=ffffff>30:07</col>", "Fastest Room time - (Team size: (6 player): <col=ffffff>23:14</col>", "Fastest Overall time - (Team size: (6 player): <col=ffffff>26:13</col>", "Fastest Room time - (Team size: (7 player): <col=ffffff>23:42</col>", "Fastest Overall time - (Team size: (7 player): <col=ffffff>26:58</col>", "Fastest Room time - (Team size: (8 player): <col=ffffff>23:07</col>", "Fastest Overall time - (Team size: (8 player): <col=ffffff>26:18</col>", "", "Tempoross", "Fastest run: <col=ffffff>3:54</col>", "", "Barbarian Assault", "High-level gambles: <col=ffffff>0</col>", "", "Fremennik spirits rested: <col=ffffff>0</col>"];
    let advLogWidget = mock((Widget).class);
    let advLogExploitsTextWidget = mock((Widget).class);
    when(advLogExploitsTextWidget.getText()).thenReturn(("The Exploits of " + ChatCommandsPluginTest.PLAYER_NAME));
    let advLogNonMatchingWidget = mock((Widget).class);
    when(advLogNonMatchingWidget.getText()).thenReturn("");
    let advLogDecoyWidget = mock((Widget).class);
    lenient().when(advLogDecoyWidget.getText()).thenReturn("The Exploits of Someone Else");
    when(advLogWidget.getChildren()).thenReturn([null, mock((Widget).class), advLogNonMatchingWidget, advLogExploitsTextWidget, advLogDecoyWidget]);
    when(this.client.getWidget(titleComponentId)).thenReturn(advLogWidget);
    when(this.client.getWidget(InterfaceID.Journalscroll.TEXTLAYER)).thenAnswer((a) => {
      let widget = mock((Widget).class);
      let children = Arrays.stream(log).map((s) => {
        let w = mock((Widget).class);
        when(w.getText()).thenReturn(s);
        return w;
  }).toArray(__mref(Widget, "new"));
      when(widget.getStaticChildren()).thenReturn(children);
      return widget;
});
    let advLogEvent = new WidgetLoaded();
    advLogEvent.setGroupId(menuGroupId);
    this.chatCommandsPlugin.onWidgetLoaded(advLogEvent);
    this.chatCommandsPlugin.onGameTick(new GameTick());
    let countersLogEvent = new WidgetLoaded();
    countersLogEvent.setGroupId(InterfaceID.JOURNALSCROLL);
    this.chatCommandsPlugin.onWidgetLoaded(countersLogEvent);
    this.chatCommandsPlugin.onGameTick(new GameTick());
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tztok-jad", 2033);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tempoross", 234);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "chambers of xeric solo", ((60 * 28) + 7));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "chambers of xeric 2 players", ((60 * 24) + 40));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "theatre of blood solo", ((3600 + 60) + 57));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "theatre of blood 3 players", ((19 * 60) + 50));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut entry mode solo", ((32 * 60) + 53));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut entry mode 2 players", ((25 * 60) + 44));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut solo", ((25 * 60) + 35));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut 8 players", ((24 * 60) + 55));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut expert mode solo", ((37 * 60) + 43));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut expert mode 4 players", ((29 * 60) + 4));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut expert mode 8 players", ((23 * 60) + 7));
  }

  testCountersNewMenu() {
    this.testCounters(InterfaceID.MENU_NEW, InterfaceID.MenuNew.TITLE);
  }

  testGuardiansOfTheRift() {
    this.testKillCountChatMessage("guardians of the rift", "Amount of rifts you have closed: <col=ff0000>1,627</col>.", 1627);
  }

  testBirdsEgg() {
    this.testKillCountChatMessage("bird's egg offerings", "You have made <col=ff0000>one</col> offering.", 1);
    this.testKillCountChatMessage("bird's egg offerings", "You have made <col=ff0000>420</col> offerings.", 420);
    this.testKillCountChatMessage("bird's egg offerings", "You have made <col=ff0000>10,000</col> offerings.", 10000);
  }

  testBrimstoneChest() {
    this.testKillCountChatMessage("brimstone chest", "You have opened the Brimstone chest 0 times.", 0);
    this.testKillCountChatMessage("brimstone chest", "You have opened the Brimstone chest once.", 1);
    this.testKillCountChatMessage("brimstone chest", "You have opened the Brimstone chest 2 times.", 2);
    this.testKillCountChatMessage("brimstone chest", "You have opened the Brimstone chest 1,234 times.", 1234);
  }

  testLarransChests() {
    this.testKillCountChatMessage("larran's small chest", "You have opened Larran's small chest 0 times.", 0);
    this.testKillCountChatMessage("larran's small chest", "You have opened Larran's small chest once.", 1);
    this.testKillCountChatMessage("larran's small chest", "You have opened Larran's small chest 2 times.", 2);
    this.testKillCountChatMessage("larran's big chest", "You have opened Larran's big chest 0 times.", 0);
    this.testKillCountChatMessage("larran's big chest", "You have opened Larran's big chest once.", 1);
    this.testKillCountChatMessage("larran's big chest", "You have opened Larran's big chest 26,644 times.", 26644);
  }

  testCrystalChest() {
    this.testKillCountChatMessage("crystal chest", "You have never opened the crystal chest.", 0);
    this.testKillCountChatMessage("crystal chest", "You have opened the crystal chest once.", 1);
    this.testKillCountChatMessage("crystal chest", "You have opened the crystal chest 172 times.", 172);
    this.testKillCountChatMessage("crystal chest", "You have opened the crystal chest 2,015 times.", 2015);
  }

  testHunterRumours() {
    this.testKillCountChatMessage("hunter rumours", "You have completed @mes_hl_red@77</col> rumours for the Hunter Guild.", 77);
    this.testKillCountChatMessage("hunter rumours", "You have completed @mes_hl_red@1</col> rumour for the Hunter Guild.", 1);
    this.testKillCountChatMessage("hunter rumours", "You have completed @mes_hl_red@2</col> rumours for the Hunter Guild.", 2);
    this.testKillCountChatMessage("hunter rumours", "You have completed @mes_hl_red@1,032</col> rumours for the Hunter Guild.", 1032);
  }

  testReward() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your reward is: <col=ff0000>1</col> x <col=ff0000>Kebab</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager, never()).setRSProfileConfiguration(anyString(), anyString(), anyInt());
  }

  testToaKc() {
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completed Tombs of Amascut: Expert Mode count is: <col=ff0000>1</col>.", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completed Tombs of Amascut count is: <col=ff0000>2</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completed Tombs of Amascut: Entry Mode count is: <col=ff0000>3</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "tombs of amascut expert mode", 1);
    verify(this.configManager).setRSProfileConfiguration("killcount", "tombs of amascut", 2);
    verify(this.configManager).setRSProfileConfiguration("killcount", "tombs of amascut entry mode", 3);
  }

  testToaPbNew() {
    when(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P1)).thenReturn(27);
    when(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P2)).thenReturn(30);
    when(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P3)).thenReturn(20);
    when(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P4)).thenReturn(13);
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Challenge complete: The Wardens. Duration: <col=ef1020>8:30</col><br>Tombs of Amascut challenge completion time: <col=ef1020>8:31</col> (new personal best)", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Tombs of Amascut total completion time: <col=ef1020>0:01</col> (new personal best)", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completed Tombs of Amascut count is: <col=ff0000>1</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "tombs of amascut", 1);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut", ((8 * 60) + 31));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut 4 players", ((8 * 60) + 31));
  }

  testToaPb() {
    when(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P1)).thenReturn(24);
    when(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P2)).thenReturn(15);
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Challenge complete: The Wardens. Duration: <col=ef1020>9:40</col><br>Tombs of Amascut: Expert Mode challenge completion time: <col=ef1020>9:40</col>. Personal best: 8:31", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Tombs of Amascut total completion time: <col=ef1020>0:01</col> (new personal best)", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completed Tombs of Amascut: Expert Mode count is: <col=ff0000>1</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "tombs of amascut expert mode", 1);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut expert mode", ((8 * 60) + 31));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut expert mode 2 players", ((8 * 60) + 31));
  }

  testToaPbEntry() {
    when(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P1)).thenReturn(24);
    when(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P2)).thenReturn(15);
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Challenge complete: The Wardens. Duration: <col=ef1020>9:40</col><br>Tombs of Amascut: Entry Mode challenge completion time: <col=ef1020>9:40</col>. Personal best: 20:31", null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Tombs of Amascut total completion time: <col=ef1020>0:01</col> (new personal best)", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    (chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your completed Tombs of Amascut: Entry Mode count is: <col=ff0000>9</col>.", null, 0));
    this.chatCommandsPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration("killcount", "tombs of amascut entry mode", 9);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut entry mode", ((20 * 60) + 31));
    verify(this.configManager).setRSProfileConfiguration("personalbest", "tombs of amascut entry mode 2 players", ((20 * 60) + 31));
  }

  testAgilityArena() {
    this.testKillCountChatMessage("agility arena", "Your Agility Arena Total Ticket count is: <col=ff0000>206</col>.", 206);
  }

  testKillCountChatMessage(key, message, kc) {
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "", message, null, 0);
    this.chatCommandsPlugin.onChatMessage(chatMessageEvent);
    verify(this.configManager).setRSProfileConfiguration("killcount", key, kc);
  }

  testTheFracturedArchive() {
    let msgs = ["Challenge complete: Ocellus. Duration: <col=ef1020>2:25.80</col>. Total: <col=ef1020>2:25.80</col> (new personal best)", "The Fractured Archive: Total completion time: <col=ef1020>2:25.80</col> (new personal best)", "Your completed Fractured Archive count is: <col=ff0000>1</col>."];
    for (const msg of msgs)
    {
      let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", msg, null, 0);
      this.chatCommandsPlugin.onChatMessage(chatMessage);
    }
    verify(this.configManager).setRSProfileConfiguration("killcount", "fractured archive", 1);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "fractured archive", ((2 * 60) + 25.8));
  }

  testTheFracturedArchiveNoPb() {
    let msgs = ["Challenge complete: Ocellus. Duration: <col=ef1020>2:54.60</col>. Total: <col=ef1020>2:54.60</col>. Personal best: 2:25.80", "The Fractured Archive: Total completion time: <col=ef1020>2:54.60</col>. Personal best: 0:00.60", "Your completed Fractured Archive count is: <col=ff0000>3</col>."];
    for (const msg of msgs)
    {
      let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", msg, null, 0);
      this.chatCommandsPlugin.onChatMessage(chatMessage);
    }
    verify(this.configManager).setRSProfileConfiguration("killcount", "fractured archive", 3);
    verify(this.configManager).setRSProfileConfiguration("personalbest", "fractured archive", 0.6);
  }

}

