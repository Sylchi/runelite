import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ScreenshotPlugin } from './ScreenshotPlugin.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { GAMEMESSAGE } from '../../../api/ChatMessageType.js';
import { TRADE } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Player } from '../../../api/Player.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { AnimationChanged } from '../../../api/events/AnimationChanged.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { AnimationID } from '../../../api/gameval/AnimationID.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { DrawManager } from '../../ui/DrawManager.js';
import { ImageCapture } from '../../util/ImageCapture.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { anyString } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { never } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { reset } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { spy } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ScreenshotConfig } from './ScreenshotConfig.js';

export class ScreenshotPluginTest {
  static __f_CLUE_SCROLL_done = false;
  static get CLUE_SCROLL() {
    if (!ScreenshotPluginTest.__f_CLUE_SCROLL_done) { ScreenshotPluginTest.__f_CLUE_SCROLL_done = true; ScreenshotPluginTest.__f_CLUE_SCROLL = "<col=3300ff>You have completed 2,823 medium Treasure Trails</col>"; }
    return ScreenshotPluginTest.__f_CLUE_SCROLL;
  }
  static set CLUE_SCROLL(v) { ScreenshotPluginTest.__f_CLUE_SCROLL = v; ScreenshotPluginTest.__f_CLUE_SCROLL_done = true; }
  static __f_BARROWS_CHEST_done = false;
  static get BARROWS_CHEST() {
    if (!ScreenshotPluginTest.__f_BARROWS_CHEST_done) { ScreenshotPluginTest.__f_BARROWS_CHEST_done = true; ScreenshotPluginTest.__f_BARROWS_CHEST = "Your Barrows chest count is <col=ff0000>310</col>"; }
    return ScreenshotPluginTest.__f_BARROWS_CHEST;
  }
  static set BARROWS_CHEST(v) { ScreenshotPluginTest.__f_BARROWS_CHEST = v; ScreenshotPluginTest.__f_BARROWS_CHEST_done = true; }
  static __f_CHAMBERS_OF_XERIC_CHEST_done = false;
  static get CHAMBERS_OF_XERIC_CHEST() {
    if (!ScreenshotPluginTest.__f_CHAMBERS_OF_XERIC_CHEST_done) { ScreenshotPluginTest.__f_CHAMBERS_OF_XERIC_CHEST_done = true; ScreenshotPluginTest.__f_CHAMBERS_OF_XERIC_CHEST = "Your completed Chambers of Xeric count is: <col=ff0000>489</col>."; }
    return ScreenshotPluginTest.__f_CHAMBERS_OF_XERIC_CHEST;
  }
  static set CHAMBERS_OF_XERIC_CHEST(v) { ScreenshotPluginTest.__f_CHAMBERS_OF_XERIC_CHEST = v; ScreenshotPluginTest.__f_CHAMBERS_OF_XERIC_CHEST_done = true; }
  static __f_THEATRE_OF_BLOOD_CHEST_done = false;
  static get THEATRE_OF_BLOOD_CHEST() {
    if (!ScreenshotPluginTest.__f_THEATRE_OF_BLOOD_CHEST_done) { ScreenshotPluginTest.__f_THEATRE_OF_BLOOD_CHEST_done = true; ScreenshotPluginTest.__f_THEATRE_OF_BLOOD_CHEST = "Your completed Theatre of Blood count is: <col=ff0000>73</col>."; }
    return ScreenshotPluginTest.__f_THEATRE_OF_BLOOD_CHEST;
  }
  static set THEATRE_OF_BLOOD_CHEST(v) { ScreenshotPluginTest.__f_THEATRE_OF_BLOOD_CHEST = v; ScreenshotPluginTest.__f_THEATRE_OF_BLOOD_CHEST_done = true; }
  static __f_THREATRE_OF_BLOOD_SM_CHEST_done = false;
  static get THREATRE_OF_BLOOD_SM_CHEST() {
    if (!ScreenshotPluginTest.__f_THREATRE_OF_BLOOD_SM_CHEST_done) { ScreenshotPluginTest.__f_THREATRE_OF_BLOOD_SM_CHEST_done = true; ScreenshotPluginTest.__f_THREATRE_OF_BLOOD_SM_CHEST = "Your completed Theatre of Blood: Story Mode count is: <col=ff0000>73</col>."; }
    return ScreenshotPluginTest.__f_THREATRE_OF_BLOOD_SM_CHEST;
  }
  static set THREATRE_OF_BLOOD_SM_CHEST(v) { ScreenshotPluginTest.__f_THREATRE_OF_BLOOD_SM_CHEST = v; ScreenshotPluginTest.__f_THREATRE_OF_BLOOD_SM_CHEST_done = true; }
  static __f_THREATRE_OF_BLOOD_HM_CHEST_done = false;
  static get THREATRE_OF_BLOOD_HM_CHEST() {
    if (!ScreenshotPluginTest.__f_THREATRE_OF_BLOOD_HM_CHEST_done) { ScreenshotPluginTest.__f_THREATRE_OF_BLOOD_HM_CHEST_done = true; ScreenshotPluginTest.__f_THREATRE_OF_BLOOD_HM_CHEST = "Your completed Theatre of Blood: Hard Mode count is: <col=ff0000>73</col>."; }
    return ScreenshotPluginTest.__f_THREATRE_OF_BLOOD_HM_CHEST;
  }
  static set THREATRE_OF_BLOOD_HM_CHEST(v) { ScreenshotPluginTest.__f_THREATRE_OF_BLOOD_HM_CHEST = v; ScreenshotPluginTest.__f_THREATRE_OF_BLOOD_HM_CHEST_done = true; }
  static __f_NOT_SO_VALUABLE_DROP_done = false;
  static get NOT_SO_VALUABLE_DROP() {
    if (!ScreenshotPluginTest.__f_NOT_SO_VALUABLE_DROP_done) { ScreenshotPluginTest.__f_NOT_SO_VALUABLE_DROP_done = true; ScreenshotPluginTest.__f_NOT_SO_VALUABLE_DROP = "<col=ef1020>Valuable drop: 6 x Bronze arrow (42 coins)</col>"; }
    return ScreenshotPluginTest.__f_NOT_SO_VALUABLE_DROP;
  }
  static set NOT_SO_VALUABLE_DROP(v) { ScreenshotPluginTest.__f_NOT_SO_VALUABLE_DROP = v; ScreenshotPluginTest.__f_NOT_SO_VALUABLE_DROP_done = true; }
  static __f_VALUABLE_DROP_done = false;
  static get VALUABLE_DROP() {
    if (!ScreenshotPluginTest.__f_VALUABLE_DROP_done) { ScreenshotPluginTest.__f_VALUABLE_DROP_done = true; ScreenshotPluginTest.__f_VALUABLE_DROP = "<col=ef1020>Valuable drop: Rune scimitar (25,600 coins)</col>"; }
    return ScreenshotPluginTest.__f_VALUABLE_DROP;
  }
  static set VALUABLE_DROP(v) { ScreenshotPluginTest.__f_VALUABLE_DROP = v; ScreenshotPluginTest.__f_VALUABLE_DROP_done = true; }
  static __f_UNTRADEABLE_DROP_done = false;
  static get UNTRADEABLE_DROP() {
    if (!ScreenshotPluginTest.__f_UNTRADEABLE_DROP_done) { ScreenshotPluginTest.__f_UNTRADEABLE_DROP_done = true; ScreenshotPluginTest.__f_UNTRADEABLE_DROP = "<col=ef1020>Untradeable drop: Rusty sword"; }
    return ScreenshotPluginTest.__f_UNTRADEABLE_DROP;
  }
  static set UNTRADEABLE_DROP(v) { ScreenshotPluginTest.__f_UNTRADEABLE_DROP = v; ScreenshotPluginTest.__f_UNTRADEABLE_DROP_done = true; }
  static __f_BA_HIGH_GAMBLE_REWARD_done = false;
  static get BA_HIGH_GAMBLE_REWARD() {
    if (!ScreenshotPluginTest.__f_BA_HIGH_GAMBLE_REWARD_done) { ScreenshotPluginTest.__f_BA_HIGH_GAMBLE_REWARD_done = true; ScreenshotPluginTest.__f_BA_HIGH_GAMBLE_REWARD = "Raw shark (x 300)!<br>High level gamble count: <col=7f0000>100</col>"; }
    return ScreenshotPluginTest.__f_BA_HIGH_GAMBLE_REWARD;
  }
  static set BA_HIGH_GAMBLE_REWARD(v) { ScreenshotPluginTest.__f_BA_HIGH_GAMBLE_REWARD = v; ScreenshotPluginTest.__f_BA_HIGH_GAMBLE_REWARD_done = true; }
  static __f_HUNTER_LEVEL_2_TEXT_done = false;
  static get HUNTER_LEVEL_2_TEXT() {
    if (!ScreenshotPluginTest.__f_HUNTER_LEVEL_2_TEXT_done) { ScreenshotPluginTest.__f_HUNTER_LEVEL_2_TEXT_done = true; ScreenshotPluginTest.__f_HUNTER_LEVEL_2_TEXT = "<col=000080>Congratulations, you've just advanced a Hunter level.<col=000000><br><br>Your Hunter level is now 2."; }
    return ScreenshotPluginTest.__f_HUNTER_LEVEL_2_TEXT;
  }
  static set HUNTER_LEVEL_2_TEXT(v) { ScreenshotPluginTest.__f_HUNTER_LEVEL_2_TEXT = v; ScreenshotPluginTest.__f_HUNTER_LEVEL_2_TEXT_done = true; }
  static __f_CRAFTING_LEVEL_96_MESSAGE_done = false;
  static get CRAFTING_LEVEL_96_MESSAGE() {
    if (!ScreenshotPluginTest.__f_CRAFTING_LEVEL_96_MESSAGE_done) { ScreenshotPluginTest.__f_CRAFTING_LEVEL_96_MESSAGE_done = true; ScreenshotPluginTest.__f_CRAFTING_LEVEL_96_MESSAGE = "Congratulations, you've just advanced your Crafting level. You are now level 96."; }
    return ScreenshotPluginTest.__f_CRAFTING_LEVEL_96_MESSAGE;
  }
  static set CRAFTING_LEVEL_96_MESSAGE(v) { ScreenshotPluginTest.__f_CRAFTING_LEVEL_96_MESSAGE = v; ScreenshotPluginTest.__f_CRAFTING_LEVEL_96_MESSAGE_done = true; }
  static __f_STRENGTH_LEVEL_99_MESSAGE_done = false;
  static get STRENGTH_LEVEL_99_MESSAGE() {
    if (!ScreenshotPluginTest.__f_STRENGTH_LEVEL_99_MESSAGE_done) { ScreenshotPluginTest.__f_STRENGTH_LEVEL_99_MESSAGE_done = true; ScreenshotPluginTest.__f_STRENGTH_LEVEL_99_MESSAGE = "Congratulations, you've reached the highest possible Strength level of 99."; }
    return ScreenshotPluginTest.__f_STRENGTH_LEVEL_99_MESSAGE;
  }
  static set STRENGTH_LEVEL_99_MESSAGE(v) { ScreenshotPluginTest.__f_STRENGTH_LEVEL_99_MESSAGE = v; ScreenshotPluginTest.__f_STRENGTH_LEVEL_99_MESSAGE_done = true; }
  static __f_COLLECTION_LOG_CHAT_done = false;
  static get COLLECTION_LOG_CHAT() {
    if (!ScreenshotPluginTest.__f_COLLECTION_LOG_CHAT_done) { ScreenshotPluginTest.__f_COLLECTION_LOG_CHAT_done = true; ScreenshotPluginTest.__f_COLLECTION_LOG_CHAT = "New item added to your collection log: <col=ef1020>Chompy bird hat</col>"; }
    return ScreenshotPluginTest.__f_COLLECTION_LOG_CHAT;
  }
  static set COLLECTION_LOG_CHAT(v) { ScreenshotPluginTest.__f_COLLECTION_LOG_CHAT = v; ScreenshotPluginTest.__f_COLLECTION_LOG_CHAT_done = true; }
  client;
  screenshotPlugin;
  screenshotConfig;
  clientToolbar;
  drawManager;
  config;
  service;
  imageCapture;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    screenshotPlugin: { type: "ScreenshotPlugin", anns: ["Inject"], ctor: () => ScreenshotPlugin },
    screenshotConfig: { type: "ScreenshotConfig", anns: ["Mock","Bind"], ctor: () => ScreenshotConfig },
    clientToolbar: { type: "ClientToolbar", anns: ["Mock","Bind"], ctor: () => ClientToolbar },
    drawManager: { type: "DrawManager", anns: ["Mock","Bind"], ctor: () => DrawManager },
    config: { type: "RuneLiteConfig", anns: ["Mock","Bind"] },
    service: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    imageCapture: { type: "ImageCapture", anns: ["Mock","Bind"], ctor: () => ImageCapture },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ScreenshotPluginTest.__clinitDone) return;
    ScreenshotPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    (this.screenshotPlugin = spy(this.screenshotPlugin));
    when(this.screenshotConfig.screenshotLevels()).thenReturn(true);
    when(this.screenshotConfig.screenshotValuableDrop()).thenReturn(true);
    when(this.screenshotConfig.valuableDropThreshold()).thenReturn(1000);
    when(this.screenshotConfig.screenshotUntradeableDrop()).thenReturn(true);
    when(this.screenshotConfig.screenshotCollectionLogEntries()).thenReturn(true);
    when(this.screenshotConfig.screenshotDuels()).thenReturn(true);
  }

  testClueScroll() {
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "Seth", ScreenshotPluginTest.CLUE_SCROLL, null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    assertEquals("medium", this.screenshotPlugin.getClueType());
    assertEquals(2823, this.screenshotPlugin.getClueNumber());
  }

  testBarrowsChest() {
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "Seth", ScreenshotPluginTest.BARROWS_CHEST, null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    assertEquals(310, this.screenshotPlugin.getKillCountNumber());
  }

  testChambersOfXericChest() {
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "Seth", ScreenshotPluginTest.CHAMBERS_OF_XERIC_CHEST, null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    assertEquals(489, this.screenshotPlugin.getKillCountNumber());
  }

  testDelveLootClaimed() {
    when(this.screenshotConfig.screenshotRewards()).thenReturn(true);
    let scriptPostFiredEvent = new ScriptPostFired(ScriptID.DOM_LOOT_CLAIM);
    this.screenshotPlugin.onScriptPostFired(scriptPostFiredEvent);
    verify(this.screenshotPlugin).takeScreenshot("Doom of Mokhaiotl", "Chest Loot");
  }

  testTheatreOfBloodChest() {
    when(this.screenshotConfig.screenshotRewards()).thenReturn(true);
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "Magic fTail", ScreenshotPluginTest.THEATRE_OF_BLOOD_CHEST, null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    assertEquals(73, this.screenshotPlugin.getKillCountNumber());
    assertEquals(ScreenshotPlugin.KillType.TOB, this.screenshotPlugin.getKillType());
    let widgetLoaded = new WidgetLoaded();
    widgetLoaded.setGroupId(InterfaceID.TOB_CHESTS);
    this.screenshotPlugin.onWidgetLoaded(widgetLoaded);
    verify(this.screenshotPlugin).takeScreenshot("Theatre of Blood(73)", "Boss Kills");
  }

  testTheatreOfBloodSmChest() {
    when(this.screenshotConfig.screenshotRewards()).thenReturn(true);
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "Magic fTail", ScreenshotPluginTest.THREATRE_OF_BLOOD_SM_CHEST, null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    assertEquals(73, this.screenshotPlugin.getKillCountNumber());
    assertEquals(ScreenshotPlugin.KillType.TOB_SM, this.screenshotPlugin.getKillType());
    let widgetLoaded = new WidgetLoaded();
    widgetLoaded.setGroupId(InterfaceID.TOB_CHESTS);
    this.screenshotPlugin.onWidgetLoaded(widgetLoaded);
    verify(this.screenshotPlugin).takeScreenshot("Theatre of Blood Story Mode(73)", "Boss Kills");
  }

  testTheatreOfBloodHmChest() {
    when(this.screenshotConfig.screenshotRewards()).thenReturn(true);
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "Magic fTail", ScreenshotPluginTest.THREATRE_OF_BLOOD_HM_CHEST, null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    assertEquals(73, this.screenshotPlugin.getKillCountNumber());
    assertEquals(ScreenshotPlugin.KillType.TOB_HM, this.screenshotPlugin.getKillType());
    let widgetLoaded = new WidgetLoaded();
    widgetLoaded.setGroupId(InterfaceID.TOB_CHESTS);
    this.screenshotPlugin.onWidgetLoaded(widgetLoaded);
    verify(this.screenshotPlugin).takeScreenshot("Theatre of Blood Hard Mode(73)", "Boss Kills");
  }

  testNotSoValuableDrop() {
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "", ScreenshotPluginTest.NOT_SO_VALUABLE_DROP, null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin, never()).takeScreenshot(anyString(), anyString());
    when(this.screenshotConfig.valuableDropThreshold()).thenReturn(0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin).takeScreenshot("Valuable drop 6 x Bronze arrow (42 coins)", "Valuable Drops");
  }

  testValuableDrop() {
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "", ScreenshotPluginTest.VALUABLE_DROP, null, 0);
    when(this.screenshotConfig.valuableDropThreshold()).thenReturn(100000);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin, never()).takeScreenshot(anyString(), anyString());
    when(this.screenshotConfig.valuableDropThreshold()).thenReturn(1000);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin).takeScreenshot("Valuable drop Rune scimitar (25,600 coins)", "Valuable Drops");
  }

  testUntradeableDrop() {
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "", ScreenshotPluginTest.UNTRADEABLE_DROP, null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin).takeScreenshot("Untradeable drop Rusty sword", "Untradeable Drops");
  }

  testHitpointsLevel99() {
    let levelChild = mock((Widget).class);
    when(this.client.getWidget(InterfaceID.LevelupDisplay.TEXT2)).thenReturn(levelChild);
    when(levelChild.getText()).thenReturn("Your Hitpoints are now 99.");
    assertEquals("Hitpoints(99)", this.screenshotPlugin.parseLevelUpWidget(InterfaceID.LevelupDisplay.TEXT2));
    let event = new WidgetLoaded();
    event.setGroupId(InterfaceID.LEVELUP_DISPLAY);
    this.screenshotPlugin.onWidgetLoaded(event);
    let tick = new GameTick();
    this.screenshotPlugin.onGameTick(tick);
    verify(this.screenshotPlugin).takeScreenshot("Hitpoints(99)", "Levels");
  }

  testFiremakingLevel9() {
    let levelChild = mock((Widget).class);
    when(this.client.getWidget(InterfaceID.LevelupDisplay.TEXT2)).thenReturn(levelChild);
    when(levelChild.getText()).thenReturn("Your Firemaking level is now 9.");
    assertEquals("Firemaking(9)", this.screenshotPlugin.parseLevelUpWidget(InterfaceID.LevelupDisplay.TEXT2));
    let event = new WidgetLoaded();
    event.setGroupId(InterfaceID.LEVELUP_DISPLAY);
    this.screenshotPlugin.onWidgetLoaded(event);
    let tick = new GameTick();
    this.screenshotPlugin.onGameTick(tick);
    verify(this.screenshotPlugin).takeScreenshot("Firemaking(9)", "Levels");
  }

  testAttackLevel70() {
    let levelChild = mock((Widget).class);
    when(this.client.getWidget(InterfaceID.LevelupDisplay.TEXT2)).thenReturn(levelChild);
    when(levelChild.getText()).thenReturn("Your Attack level is now 70.");
    assertEquals("Attack(70)", this.screenshotPlugin.parseLevelUpWidget(InterfaceID.LevelupDisplay.TEXT2));
    let event = new WidgetLoaded();
    event.setGroupId(InterfaceID.LEVELUP_DISPLAY);
    this.screenshotPlugin.onWidgetLoaded(event);
    let tick = new GameTick();
    this.screenshotPlugin.onGameTick(tick);
    verify(this.screenshotPlugin).takeScreenshot("Attack(70)", "Levels");
  }

  testHunterLevel2() {
    let levelChild = mock((Widget).class);
    when(this.client.getWidget(InterfaceID.Objectbox.TEXT)).thenReturn(levelChild);
    when(levelChild.getText()).thenReturn(ScreenshotPluginTest.HUNTER_LEVEL_2_TEXT);
    assertEquals("Hunter(2)", this.screenshotPlugin.parseLevelUpWidget(InterfaceID.Objectbox.TEXT));
    let event = new WidgetLoaded();
    event.setGroupId(InterfaceID.OBJECTBOX);
    this.screenshotPlugin.onWidgetLoaded(event);
    let tick = new GameTick();
    this.screenshotPlugin.onGameTick(tick);
    verify(this.screenshotPlugin).takeScreenshot("Hunter(2)", "Levels");
  }

  testCraftingLevel96NoInterface() {
    when(this.client.getVarbitValue(VarbitID.OPTION_LEVEL_UP_MESSAGE_DISABLED)).thenReturn(1);
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "", ScreenshotPluginTest.CRAFTING_LEVEL_96_MESSAGE, null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin).takeScreenshot("Crafting(96)", "Levels");
    reset(this.screenshotPlugin);
    when(this.client.getVarbitValue(VarbitID.OPTION_LEVEL_UP_MESSAGE_DISABLED)).thenReturn(0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin, never()).takeScreenshot(anyString(), anyString());
  }

  testStrengthLevel99NoInterface() {
    when(this.client.getVarbitValue(VarbitID.OPTION_LEVEL_UP_MESSAGE_DISABLED)).thenReturn(1);
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "", ScreenshotPluginTest.STRENGTH_LEVEL_99_MESSAGE, null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin).takeScreenshot("Strength(99)", "Levels");
    reset(this.screenshotPlugin);
    when(this.client.getVarbitValue(VarbitID.OPTION_LEVEL_UP_MESSAGE_DISABLED)).thenReturn(0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin, never()).takeScreenshot(anyString(), anyString());
  }

  testQuestParsing() {
    assertEquals("Quest(The Corsair Curse)", ScreenshotPlugin.parseQuestCompletedWidget("You have completed The Corsair Curse!"));
    assertEquals("Quest(One Small Favour)", ScreenshotPlugin.parseQuestCompletedWidget("'One Small Favour' completed!"));
    assertEquals("Quest(Hazeel Cult partial completion)", ScreenshotPlugin.parseQuestCompletedWidget("You have... kind of... completed the Hazeel Cult Quest!"));
    assertEquals("Quest(Rag and Bone Man II)", ScreenshotPlugin.parseQuestCompletedWidget("You have completely completed Rag and Bone Man!"));
    assertEquals("Quest(Recipe for Disaster - Culinaromancer)", ScreenshotPlugin.parseQuestCompletedWidget("Congratulations! You have defeated the Culinaromancer!"));
    assertEquals("Quest(Recipe for Disaster - Another Cook's Quest)", ScreenshotPlugin.parseQuestCompletedWidget("You have completed Another Cook's Quest!"));
    assertEquals("Quest(Doric's Quest)", ScreenshotPlugin.parseQuestCompletedWidget("You have completed Doric's Quest!"));
    assertEquals("Quest(quest not found)", ScreenshotPlugin.parseQuestCompletedWidget("Sins of the Father forgiven!"));
  }

  testCombatAchievementsParsing() {
    assertEquals("Combat task (Into the Den of Giants)", ScreenshotPlugin.parseCombatAchievementWidget("Congratulations, you've completed an easy combat task: @ach_comp@Into the Den of Giants</col>."));
    assertEquals("Combat task (I'd Rather Not Learn)", ScreenshotPlugin.parseCombatAchievementWidget("Congratulations, you've completed a medium combat task: @ach_comp@I'd Rather Not Learn</col>."));
    assertEquals("Combat task (Why Cook)", ScreenshotPlugin.parseCombatAchievementWidget("Congratulations, you've completed a hard combat task: @ach_comp@Why Cook?</col>."));
    assertEquals("Combat task (From Dusk...)", ScreenshotPlugin.parseCombatAchievementWidget("Congratulations, you've completed an elite combat task: @ach_comp@From Dusk...</col>."));
    assertEquals("Combat task (Perfect Olm (Trio))", ScreenshotPlugin.parseCombatAchievementWidget("Congratulations, you've completed a master combat task: @ach_comp@Perfect Olm (Trio)</col>."));
    assertEquals("Combat task (Chambers of Xeric CM (5-Scale) Speed-Runner)", ScreenshotPlugin.parseCombatAchievementWidget("Congratulations, you've completed a grandmaster combat task: @ach_comp@Chambers of Xeric: CM (5-Scale) Speed-Runner</col>."));
  }

  testBAHighGambleRewardParsing() {
    assertEquals("High Gamble(100)", ScreenshotPlugin.parseBAHighGambleWidget(ScreenshotPluginTest.BA_HIGH_GAMBLE_REWARD));
  }

  testLevelUpScreenshotsDisabled() {
    when(this.screenshotConfig.screenshotLevels()).thenReturn(false);
    when(this.screenshotConfig.screenshotHighGamble()).thenReturn(true);
    let dialogChild = mock((Widget).class);
    when(dialogChild.getText()).thenReturn(ScreenshotPluginTest.HUNTER_LEVEL_2_TEXT);
    when(this.client.getWidget(InterfaceID.Objectbox.TEXT)).thenReturn(dialogChild);
    let event = new WidgetLoaded();
    event.setGroupId(InterfaceID.OBJECTBOX);
    this.screenshotPlugin.onWidgetLoaded(event);
    this.screenshotPlugin.onGameTick(new GameTick());
    verify(this.screenshotPlugin, never()).takeScreenshot(anyString(), anyString());
  }

  testBAHighGambleScreenshotsDisabled() {
    when(this.screenshotConfig.screenshotLevels()).thenReturn(true);
    when(this.screenshotConfig.screenshotHighGamble()).thenReturn(false);
    let dialogChild = mock((Widget).class);
    when(dialogChild.getText()).thenReturn(ScreenshotPluginTest.BA_HIGH_GAMBLE_REWARD);
    when(this.client.getWidget(InterfaceID.Objectbox.TEXT)).thenReturn(dialogChild);
    let event = new WidgetLoaded();
    event.setGroupId(InterfaceID.OBJECTBOX);
    this.screenshotPlugin.onWidgetLoaded(event);
    this.screenshotPlugin.onGameTick(new GameTick());
    verify(this.screenshotPlugin, never()).takeScreenshot(anyString(), anyString());
  }

  testCollectionLogPopup() {
    let notificationStart = new ScriptPreFired(ScriptID.NOTIFICATION_START);
    this.screenshotPlugin.onScriptPreFired(notificationStart);
    when(this.client.getVarcStrValue(VarClientID.NOTIFICATION_TITLE)).thenReturn("Collection log");
    when(this.client.getVarcStrValue(VarClientID.NOTIFICATION_MAIN)).thenReturn("New item:<br><br><col=ffffff>Chompy bird hat</col>");
    let notificationDelay = new ScriptPreFired(ScriptID.NOTIFICATION_DELAY);
    this.screenshotPlugin.onScriptPreFired(notificationDelay);
    verify(this.screenshotPlugin).takeScreenshot("Collection log (Chompy bird hat)", "Collection Log");
  }

  testCollectionLogChat() {
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "", ScreenshotPluginTest.COLLECTION_LOG_CHAT, null, 0);
    when(this.client.getVarbitValue(VarbitID.OPTION_COLLECTION_NEW_ITEM)).thenReturn(1);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin).takeScreenshot("Collection log (Chompy bird hat)", "Collection Log");
    reset(this.screenshotPlugin);
    when(this.client.getVarbitValue(VarbitID.OPTION_COLLECTION_NEW_ITEM)).thenReturn(3);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin, never()).takeScreenshot(anyString(), anyString());
  }

  testDuelWin() {
    let chatMessageEvent = new ChatMessage(null, TRADE, "", "You won! You have now won 1,909 duels.", null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin).takeScreenshot("Duel won (1909)", "Duels");
    reset(this.screenshotPlugin);
    (chatMessageEvent = new ChatMessage(null, TRADE, "", "You have lost 145 duels.", null, 0));
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin, never()).takeScreenshot(anyString(), anyString());
  }

  testDuelLoss() {
    let chatMessageEvent = new ChatMessage(null, TRADE, "", "You were defeated! You have won 1,909 duels.", null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin, never()).takeScreenshot(anyString(), anyString());
    (chatMessageEvent = new ChatMessage(null, TRADE, "", "You have now lost 1,909 duels.", null, 0));
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin).takeScreenshot("Duel lost (1909)", "Duels");
  }

  testCombatAchievementsPopup() {
    when(this.screenshotConfig.screenshotCombatAchievements()).thenReturn(true);
    let notificationStart = new ScriptPreFired(ScriptID.NOTIFICATION_START);
    this.screenshotPlugin.onScriptPreFired(notificationStart);
    when(this.client.getVarcStrValue(VarClientID.NOTIFICATION_TITLE)).thenReturn("Combat Task Completed!");
    when(this.client.getVarcStrValue(VarClientID.NOTIFICATION_MAIN)).thenReturn("Task Completed: <col=ffffff>Handyman</col> (6 points)");
    let notificationDelay = new ScriptPreFired(ScriptID.NOTIFICATION_DELAY);
    this.screenshotPlugin.onScriptPreFired(notificationDelay);
    verify(this.screenshotPlugin).takeScreenshot("Combat task (Handyman)", "Combat Achievements");
  }

  testCombatAchievementsChat() {
    when(this.screenshotConfig.screenshotCombatAchievements()).thenReturn(true);
    when(this.client.getVarbitValue(VarbitID.CA_TASK_POPUP)).thenReturn(1);
    let chatMessageEvent = new ChatMessage(null, GAMEMESSAGE, "", "Congratulations, you've completed a grandmaster combat task: @ach_comp@Egniol Diet II</col> (6 points).", null, 0);
    this.screenshotPlugin.onChatMessage(chatMessageEvent);
    verify(this.screenshotPlugin).takeScreenshot("Combat task (Egniol Diet II)", "Combat Achievements");
  }

  testWildernessLootChest() {
    when(this.screenshotConfig.screenshotWildernessLootChest()).thenReturn(true);
    let widgetLoaded = new WidgetLoaded();
    widgetLoaded.setGroupId(InterfaceID.WILDY_LOOT_CHEST);
    this.screenshotPlugin.onWidgetLoaded(widgetLoaded);
    verify(this.screenshotPlugin).takeScreenshot("Loot key", "Wilderness Loot Chest");
  }

  testDoomDeath() {
    when(this.screenshotConfig.screenshotPlayerDeath()).thenReturn(true);
    let player = mock((Player).class);
    when(player.getAnimation()).thenReturn(AnimationID.HUMAN_DOOM_SCORPION_01_PLAYER_DEATH_01);
    when(this.client.getLocalPlayer()).thenReturn(player);
    let animationChanged = new AnimationChanged();
    animationChanged.setActor(player);
    this.screenshotPlugin.onAnimationChanged(animationChanged);
    verify(this.screenshotPlugin).takeScreenshot("Doom Death", "Deaths");
  }

  testBossKillCount() {
    when(this.screenshotConfig.screenshotBossKills()).thenReturn(true);
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Nightmare kill count is: <col=ff0000>1,130</col>", null, 0);
    this.screenshotPlugin.onChatMessage(chatMessage);
    verify(this.screenshotPlugin).takeScreenshot("Nightmare(1130)", "Boss Kills");
  }

  testYamaKillCount() {
    when(this.screenshotConfig.screenshotBossKills()).thenReturn(true);
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your Yama success count is: <col=ff0000>227</col>", null, 0);
    this.screenshotPlugin.onChatMessage(chatMessage);
    verify(this.screenshotPlugin).takeScreenshot("Yama(227)", "Boss Kills");
  }

  testEchoBossKillCount() {
    when(this.screenshotConfig.screenshotBossKills()).thenReturn(true);
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your <col=6800bf>Kalphite Queen (Echo)</col> kill count is:<col=e00a19>1</col>", null, 1);
    this.screenshotPlugin.onChatMessage(chatMessage);
    verify(this.screenshotPlugin).takeScreenshot("Kalphite Queen (Echo)(1)", "Boss Kills");
  }

  testEchoGauntletKillCount() {
    when(this.screenshotConfig.screenshotBossKills()).thenReturn(true);
    let chatMessage = new ChatMessage(null, GAMEMESSAGE, "", "Your <col=a53fff>Corrupted Hunllef (Echo)</col> kill count is: <col=ff3045>31</col>", null, 0);
    this.screenshotPlugin.onChatMessage(chatMessage);
    verify(this.screenshotPlugin).takeScreenshot("Corrupted Hunllef (Echo)(31)", "Boss Kills");
  }

}

