import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GameTimer } from './GameTimer.js';
import { TimerTimer } from './TimerTimer.js';
import { TimersAndBuffsConfig } from './TimersAndBuffsConfig.js';
import { TimersAndBuffsPlugin } from './TimersAndBuffsPlugin.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Skill } from '../../../api/Skill.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { InfoBox } from '../../ui/overlay/infobox/InfoBox.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { RSTimeUnit } from '../../util/RSTimeUnit.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { ArgumentCaptor } from '../../../../../../tools/runtime/org/mockito/ArgumentCaptor.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { nullable } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { doAnswer } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { spy } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { times } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { ElapsedTimer } from './ElapsedTimer.js';

export class TimersAndBuffsPluginTest {
  timersAndBuffsPlugin;
  timersAndBuffsConfig;
  client;
  itemManager;
  spriteManager;
  infoBoxManager;

  static __fieldAnns = {
    timersAndBuffsPlugin: { type: "TimersAndBuffsPlugin", anns: ["Inject"], ctor: () => TimersAndBuffsPlugin },
    timersAndBuffsConfig: { type: "TimersAndBuffsConfig", anns: ["Mock","Bind"] },
    client: { type: "Client", anns: ["Mock","Bind"] },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    spriteManager: { type: "SpriteManager", anns: ["Mock","Bind"], ctor: () => SpriteManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Mock","Bind"], ctor: () => InfoBoxManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (TimersAndBuffsPluginTest.__clinitDone) return;
    TimersAndBuffsPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  removeTimersOnConfigChanged() {
    (this.timersAndBuffsPlugin = spy(this.timersAndBuffsPlugin));
    let configChanged = new ConfigChanged();
    configChanged.setGroup(TimersAndBuffsConfig.GROUP);
    this.timersAndBuffsPlugin.onConfigChanged(configChanged);
    for (const timer of GameTimer.values())
    {
      verify(this.timersAndBuffsPlugin).removeGameTimer(timer);
    }
  }

  testDivineRanging() {
    when(this.timersAndBuffsConfig.showDivine()).thenReturn(true);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.DIVINERANGE_POTION_TIME);
    varbitChanged.setValue(500);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.DIVINE_RANGING, infoBox.getTimer());
  }

  testDivineBastion() {
    when(this.timersAndBuffsConfig.showDivine()).thenReturn(true);
    let rangingVarbitChanged = new VarbitChanged();
    rangingVarbitChanged.setVarbitId(VarbitID.DIVINERANGE_POTION_TIME);
    rangingVarbitChanged.setValue(500);
    this.timersAndBuffsPlugin.onVarbitChanged(rangingVarbitChanged);
    when(this.client.getVarbitValue(VarbitID.DIVINERANGE_POTION_TIME)).thenReturn(500);
    let superDefenceVarbitChanged = new VarbitChanged();
    superDefenceVarbitChanged.setVarbitId(VarbitID.DIVINEDEFENCE_POTION_TIME);
    superDefenceVarbitChanged.setValue(500);
    this.timersAndBuffsPlugin.onVarbitChanged(superDefenceVarbitChanged);
    when(this.client.getVarbitValue(VarbitID.DIVINEDEFENCE_POTION_TIME)).thenReturn(500);
    let bastionVarbitChanged = new VarbitChanged();
    bastionVarbitChanged.setVarbitId(VarbitID.DIVINEBASTION_POTION_TIME);
    bastionVarbitChanged.setValue(500);
    this.timersAndBuffsPlugin.onVarbitChanged(bastionVarbitChanged);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager, times(3)).addInfoBox(captor.capture());
    let infoBoxes = captor.getAllValues();
    let prcaptor = ArgumentCaptor.forClass((Predicate).class);
    verify(this.infoBoxManager, times(6)).removeIf(prcaptor.capture());
    let filters = prcaptor.getAllValues();
    assertEquals(infoBoxes.get_(0).getTimer(), GameTimer.DIVINE_RANGING);
    assertEquals(infoBoxes.get_(1).getTimer(), GameTimer.DIVINE_SUPER_DEFENCE);
    assertEquals(infoBoxes.get_(2).getTimer(), GameTimer.DIVINE_BASTION);
    assertTrue(filters.get_(0).test(infoBoxes.get_(0)));
    assertTrue(filters.get_(2).test(infoBoxes.get_(1)));
    assertTrue(filters.get_(3).test(infoBoxes.get_(0)));
    assertTrue(filters.get_(4).test(infoBoxes.get_(1)));
    assertTrue(filters.get_(5).test(infoBoxes.get_(2)));
  }

  testDivineRangingAfterBastion() {
    when(this.timersAndBuffsConfig.showDivine()).thenReturn(true);
    when(this.client.getVarbitValue(VarbitID.DIVINEBASTION_POTION_TIME)).thenReturn(400);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.DIVINERANGE_POTION_TIME);
    varbitChanged.setValue(500);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.DIVINE_RANGING, infoBox.getTimer());
  }

  testStamina() {
    when(this.timersAndBuffsConfig.showStamina()).thenReturn(true);
    when(this.client.getVarbitValue(VarbitID.STAMINA_ACTIVE)).thenReturn(1);
    when(this.client.getVarbitValue(VarbitID.STAMINA_DURATION)).thenReturn(20);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.STAMINA_ACTIVE);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.STAMINA, infoBox.getTimer());
    assertEquals(Duration.ofMinutes(2), infoBox.getDuration());
  }

  testSireStunTimer() {
    when(this.timersAndBuffsConfig.showAbyssalSireStun()).thenReturn(true);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "The Sire has been disorientated temporarily.", "", 0);
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.ABYSSAL_SIRE_STUN, infoBox.getTimer());
    assertEquals(Duration.of_(46, RSTimeUnit.GAME_TICKS), infoBox.getDuration());
  }

  testFreezeTimerOldFormat() {
    when(this.timersAndBuffsConfig.showFreezes()).thenReturn(true);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "<col=ef1020>You have been frozen!</col>", "", 0);
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.ICEBARRAGE, infoBox.getTimer());
  }

  testFreezeTimerNewFormat() {
    when(this.timersAndBuffsConfig.showFreezes()).thenReturn(true);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "@mes_hl_red@You have been frozen!</col>", "", 0);
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.ICEBARRAGE, infoBox.getTimer());
  }

  testTzhaarTimer() {
    when(this.timersAndBuffsConfig.showTzhaarTimers()).thenReturn(true);
    when(this.client.getMapRegions()).thenReturn([TimersAndBuffsPlugin.FIGHT_CAVES_REGION_ID]);
    let startTime = new InstantRef();
    when(this.timersAndBuffsConfig.tzhaarStartTime()).then((a) => startTime.i);
    doAnswer((invocationOnMock) => {
      let argument = invocationOnMock.getArguments()[0];
      (startTime.i = argument);
      return null;
}).when(this.timersAndBuffsConfig).tzhaarStartTime(nullable((Instant).class));
    let lastTime = new InstantRef();
    when(this.timersAndBuffsConfig.tzhaarLastTime()).then((a) => lastTime.i);
    doAnswer((invocationOnMock) => {
      let argument = invocationOnMock.getArguments()[0];
      (lastTime.i = argument);
      return null;
}).when(this.timersAndBuffsConfig).tzhaarLastTime(nullable((Instant).class));
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "<col=ef1020>Wave: 1</col>", "", 0);
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager, times(1)).addInfoBox(captor.capture());
    assertTrue((captor.getValue() instanceof ElapsedTimer));
    (chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "<col=ef1020>The Inferno has been paused. You may now log out.", "", 0));
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    verify(this.infoBoxManager, times(1)).removeInfoBox(captor.capture());
    verify(this.infoBoxManager, times(2)).addInfoBox(captor.capture());
    assertTrue((captor.getValue() instanceof ElapsedTimer));
    let timer = captor.getValue();
    assertNotEquals(timer.getLastTime(), null);
    let oldTime = captor.getValue().getStartTime();
    (chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "<col=ef1020>Wave: 2</col>", "", 0));
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    verify(this.infoBoxManager, times(2)).removeInfoBox(captor.capture());
    verify(this.infoBoxManager, times(3)).addInfoBox(captor.capture());
    assertTrue((captor.getValue() instanceof ElapsedTimer));
    (timer = captor.getValue());
    assertNull(timer.getLastTime());
    (chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "You have been defeated!", "", 0));
    let gameStateChanged = new GameStateChanged();
    gameStateChanged.setGameState(GameState.LOADING);
    when(this.client.getMapRegions()).thenReturn(new Int32Array(0));
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    this.timersAndBuffsPlugin.onGameStateChanged(gameStateChanged);
    verify(this.infoBoxManager, times(3)).removeInfoBox(captor.capture());
    verify(this.infoBoxManager, times(3)).addInfoBox(captor.capture());
  }

  testInfernoTimerStartOffset() {
    when(this.timersAndBuffsConfig.showTzhaarTimers()).thenReturn(true);
    when(this.client.getMapRegions()).thenReturn([TimersAndBuffsPlugin.INFERNO_REGION_ID]);
    let startTime = new InstantRef();
    when(this.timersAndBuffsConfig.tzhaarStartTime()).then((a) => startTime.i);
    doAnswer((invocationOnMock) => {
      let argument = invocationOnMock.getArguments()[0];
      (startTime.i = argument);
      return null;
}).when(this.timersAndBuffsConfig).tzhaarStartTime(nullable((Instant).class));
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "<col=ef1020>Wave: 1</col>", "", 0);
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager, times(1)).addInfoBox(captor.capture());
    assertTrue((captor.getValue() instanceof ElapsedTimer));
    let timer = captor.getValue();
    assertEquals("00:06", timer.getText());
  }

  testDeathChargeCast() {
    when(this.timersAndBuffsConfig.showArceuus()).thenReturn(true);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.ARCEUUS_DEATH_CHARGE_ACTIVE);
    varbitChanged.setValue(1);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let ibcaptor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(ibcaptor.capture());
    let infoBox = ibcaptor.getValue();
    assertEquals(GameTimer.DEATH_CHARGE, infoBox.getTimer());
  }

  testImprovedDeathChargeCast() {
    when(this.timersAndBuffsConfig.showArceuus()).thenReturn(true);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.ARCEUUS_DEATH_CHARGE_ACTIVE);
    varbitChanged.setValue(2);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let ibcaptor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(ibcaptor.capture());
    let infoBox = ibcaptor.getValue();
    assertEquals(GameTimer.DEATH_CHARGE, infoBox.getTimer());
  }

  testDeathChargeCooldown() {
    when(this.timersAndBuffsConfig.showArceuusCooldown()).thenReturn(true);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.ARCEUUS_DEATH_CHARGE_COOLDOWN);
    varbitChanged.setValue(1);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let ibcaptor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(ibcaptor.capture());
    let infoBox = ibcaptor.getValue();
    assertEquals(GameTimer.DEATH_CHARGE_COOLDOWN, infoBox.getTimer());
  }

  testArceuusWard() {
    when(this.timersAndBuffsConfig.showArceuus()).thenReturn(true);
    when(this.client.getRealSkillLevel(Skill.MAGIC)).thenReturn(57);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "@mes_hl_blu@Your defence against Arceuus magic has been strengthened.</col>", "", 0);
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.WARD_OF_ARCEUUS, infoBox.getTimer());
    assertEquals(Duration.of_(57, RSTimeUnit.GAME_TICKS), infoBox.getDuration());
  }

  testArceuusWardCooldown() {
    when(this.timersAndBuffsConfig.showArceuusCooldown()).thenReturn(true);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.ARCEUUS_WARD_COOLDOWN);
    varbitChanged.setValue(1);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.WARD_OF_ARCEUUS_COOLDOWN, infoBox.getTimer());
  }

  testCorruptionCooldown() {
    when(this.timersAndBuffsConfig.showArceuusCooldown()).thenReturn(true);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.ARCEUUS_CORRUPTION_COOLDOWN);
    varbitChanged.setValue(1);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.CORRUPTION_COOLDOWN, infoBox.getTimer());
  }

  testShadowVeil() {
    when(this.timersAndBuffsConfig.showArceuus()).thenReturn(true);
    when(this.client.getRealSkillLevel(Skill.MAGIC)).thenReturn(57);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "@mes_hl_pur@Your thieving abilities have been enhanced.</col>", "", 0);
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.SHADOW_VEIL, infoBox.getTimer());
  }

  testShadowVeilCooldown() {
    when(this.timersAndBuffsConfig.showArceuusCooldown()).thenReturn(true);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.ARCEUUS_SHADOW_VEIL_COOLDOWN);
    varbitChanged.setValue(1);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.SHADOW_VEIL_COOLDOWN, infoBox.getTimer());
  }

  testThrall() {
    when(this.timersAndBuffsConfig.showArceuus()).thenReturn(true);
    when(this.client.getBoostedSkillLevel(Skill.MAGIC)).thenReturn(60);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "@mes_hl_mag@You resurrect a greater zombified thrall.</col>", "", 0);
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    let ibcaptor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(ibcaptor.capture());
    let infoBox = ibcaptor.getValue();
    assertEquals(GameTimer.RESURRECT_THRALL, infoBox.getTimer());
    assertEquals(Duration.of_(60, RSTimeUnit.GAME_TICKS), infoBox.getDuration());
  }

  testThrallCooldown() {
    when(this.timersAndBuffsConfig.showArceuusCooldown()).thenReturn(true);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.ARCEUUS_RESURRECTION_COOLDOWN);
    varbitChanged.setValue(1);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let ibcaptor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(ibcaptor.capture());
    let infoBox = ibcaptor.getValue();
    assertEquals(GameTimer.RESURRECT_THRALL_COOLDOWN, infoBox.getTimer());
  }

  testMarkOfDarkness() {
    when(this.timersAndBuffsConfig.showArceuus()).thenReturn(true);
    when(this.client.getRealSkillLevel(Skill.MAGIC)).thenReturn(61);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "@mes_hl_pur@You have placed a Mark of Darkness upon yourself.</col>", "", 0);
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.MARK_OF_DARKNESS, infoBox.getTimer());
    assertEquals(Duration.of_(183, RSTimeUnit.GAME_TICKS), infoBox.getDuration());
  }

  testMarkOfDarknessCooldown() {
    when(this.timersAndBuffsConfig.showArceuusCooldown()).thenReturn(true);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "@mes_hl_pur@You have placed a Mark of Darkness upon yourself.</col>", "", 0);
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.MARK_OF_DARKNESS_COOLDOWN, infoBox.getTimer());
    assertEquals(Duration.of_(10, RSTimeUnit.GAME_TICKS), infoBox.getDuration());
  }

  testImbuedHeartStart() {
    when(this.timersAndBuffsConfig.showImbuedHeart()).thenReturn(true);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.IMBUED_HEART_TIMER);
    varbitChanged.setValue(70);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.IMBUEDHEART, infoBox.getTimer());
    assertEquals(Duration.ofMinutes(7), infoBox.getDuration());
  }

  testImbuedHeartEnd() {
    when(this.timersAndBuffsConfig.showImbuedHeart()).thenReturn(true);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.IMBUED_HEART_TIMER);
    varbitChanged.setValue(70);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let prcaptor = ArgumentCaptor.forClass((Predicate).class);
    let imbuedHeartInfoBox = new TimerTimer(GameTimer.IMBUEDHEART, Duration.ofSeconds(420), this.timersAndBuffsPlugin);
    verify(this.infoBoxManager, times(1)).addInfoBox(any());
    verify(this.infoBoxManager, times(1)).removeIf(prcaptor.capture());
    let pred = prcaptor.getValue();
    assertTrue(pred.test(imbuedHeartInfoBox));
    (varbitChanged = new VarbitChanged());
    varbitChanged.setVarbitId(VarbitID.IMBUED_HEART_TIMER);
    varbitChanged.setValue(0);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    verify(this.infoBoxManager, times(1)).addInfoBox(any());
    verify(this.infoBoxManager, times(2)).removeIf(prcaptor.capture());
    (pred = prcaptor.getValue());
    assertTrue(pred.test(imbuedHeartInfoBox));
  }

  testMartinPickpocket() {
    when(this.timersAndBuffsConfig.showPickpocketStun()).thenReturn(true);
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "You fail to pick Martin's pocket.", "", 0);
    this.timersAndBuffsPlugin.onChatMessage(chatMessage);
    let captor = ArgumentCaptor.forClass((InfoBox).class);
    verify(this.infoBoxManager).addInfoBox(captor.capture());
    let infoBox = captor.getValue();
    assertEquals(GameTimer.PICKPOCKET_STUN, infoBox.getTimer());
    assertEquals(Duration.ofSeconds(5), infoBox.getDuration());
  }

  testCoXOverload() {
    when(this.timersAndBuffsConfig.showOverload()).thenReturn(true);
    let prcaptor = ArgumentCaptor.forClass((Predicate).class);
    when(this.client.getVarbitValue(VarbitID.RAIDS_CLIENT_INDUNGEON)).thenReturn(1);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.RAIDS_OVERLOAD_TIMER);
    varbitChanged.setValue(15);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let overloadInfobox = new TimerTimer(GameTimer.OVERLOAD_RAID, Duration.ofSeconds(225), this.timersAndBuffsPlugin);
    verify(this.infoBoxManager).addInfoBox(any());
    verify(this.infoBoxManager).removeIf(prcaptor.capture());
    let pred = prcaptor.getValue();
    assertTrue(pred.test(overloadInfobox));
    varbitChanged.setValue(0);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    verify(this.infoBoxManager).addInfoBox(any());
    verify(this.infoBoxManager, times(2)).removeIf(any());
  }

  testNMZOverload() {
    when(this.timersAndBuffsConfig.showOverload()).thenReturn(true);
    let prcaptor = ArgumentCaptor.forClass((Predicate).class);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.NZONE_OVERLOAD_POTION_EFFECTS);
    varbitChanged.setValue(9);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    let overloadInfobox = new TimerTimer(GameTimer.OVERLOAD, Duration.ofSeconds(135), this.timersAndBuffsPlugin);
    verify(this.infoBoxManager).addInfoBox(any());
    verify(this.infoBoxManager).removeIf(prcaptor.capture());
    let pred = prcaptor.getValue();
    assertTrue(pred.test(overloadInfobox));
    varbitChanged.setValue(0);
    this.timersAndBuffsPlugin.onVarbitChanged(varbitChanged);
    verify(this.infoBoxManager).addInfoBox(any());
    verify(this.infoBoxManager, times(2)).removeIf(any());
  }

}

