import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ScreenshotConfig } from './ScreenshotConfig.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { ImmutableMap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ConcurrentLinkedQueue } from '../../../../../../tools/runtime/java/util/concurrent/ConcurrentLinkedQueue.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Actor } from '../../../api/Actor.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Player } from '../../../api/Player.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { ActorDeath } from '../../../api/events/ActorDeath.js';
import { AnimationChanged } from '../../../api/events/AnimationChanged.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { PostClientTick } from '../../../api/events/PostClientTick.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { AnimationID } from '../../../api/gameval/AnimationID.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { SCREENSHOT_DIR } from '../../RuneLite.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { PlayerLootReceived } from '../../events/PlayerLootReceived.js';
import { KeyManager } from '../../input/KeyManager.js';
import { Plugin } from '../Plugin.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { DrawManager } from '../../ui/DrawManager.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { HotkeyListener } from '../../util/HotkeyListener.js';
import { ImageCapture } from '../../util/ImageCapture.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { LinkBrowser } from '../../util/LinkBrowser.js';
import { Text } from '../../util/Text.js';
import { StringUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/StringUtils.js';
import { Character } from '../../../../../../tools/runtime/java/lang/Character.js';
import { IllegalStateException } from '../../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ScreenshotPlugin extends Plugin {
  static __f_DATE_FORMAT_done = false;
  static get DATE_FORMAT() {
    if (!ScreenshotPlugin.__f_DATE_FORMAT_done) { ScreenshotPlugin.__f_DATE_FORMAT_done = true; ScreenshotPlugin.__f_DATE_FORMAT = new SimpleDateFormat("MMM. dd, yyyy"); }
    return ScreenshotPlugin.__f_DATE_FORMAT;
  }
  static set DATE_FORMAT(v) { ScreenshotPlugin.__f_DATE_FORMAT = v; ScreenshotPlugin.__f_DATE_FORMAT_done = true; }
  static __f_COLLECTION_LOG_TEXT_done = false;
  static get COLLECTION_LOG_TEXT() {
    if (!ScreenshotPlugin.__f_COLLECTION_LOG_TEXT_done) { ScreenshotPlugin.__f_COLLECTION_LOG_TEXT_done = true; ScreenshotPlugin.__f_COLLECTION_LOG_TEXT = "New item added to your collection log: "; }
    return ScreenshotPlugin.__f_COLLECTION_LOG_TEXT;
  }
  static set COLLECTION_LOG_TEXT(v) { ScreenshotPlugin.__f_COLLECTION_LOG_TEXT = v; ScreenshotPlugin.__f_COLLECTION_LOG_TEXT_done = true; }
  static __f_CHEST_LOOTED_MESSAGE_done = false;
  static get CHEST_LOOTED_MESSAGE() {
    if (!ScreenshotPlugin.__f_CHEST_LOOTED_MESSAGE_done) { ScreenshotPlugin.__f_CHEST_LOOTED_MESSAGE_done = true; ScreenshotPlugin.__f_CHEST_LOOTED_MESSAGE = "You find some treasure in the chest!"; }
    return ScreenshotPlugin.__f_CHEST_LOOTED_MESSAGE;
  }
  static set CHEST_LOOTED_MESSAGE(v) { ScreenshotPlugin.__f_CHEST_LOOTED_MESSAGE = v; ScreenshotPlugin.__f_CHEST_LOOTED_MESSAGE_done = true; }
  static __f_CHEST_LOOT_EVENTS_done = false;
  static get CHEST_LOOT_EVENTS() {
    if (!ScreenshotPlugin.__f_CHEST_LOOT_EVENTS_done) { ScreenshotPlugin.__f_CHEST_LOOT_EVENTS_done = true; ScreenshotPlugin.__f_CHEST_LOOT_EVENTS = ImmutableMap.of_(12127, "The Gauntlet"); }
    return ScreenshotPlugin.__f_CHEST_LOOT_EVENTS;
  }
  static set CHEST_LOOT_EVENTS(v) { ScreenshotPlugin.__f_CHEST_LOOT_EVENTS = v; ScreenshotPlugin.__f_CHEST_LOOT_EVENTS_done = true; }
  static __f_GAUNTLET_REGION_done = false;
  static get GAUNTLET_REGION() {
    if (!ScreenshotPlugin.__f_GAUNTLET_REGION_done) { ScreenshotPlugin.__f_GAUNTLET_REGION_done = true; ScreenshotPlugin.__f_GAUNTLET_REGION = 7512; }
    return ScreenshotPlugin.__f_GAUNTLET_REGION;
  }
  static set GAUNTLET_REGION(v) { ScreenshotPlugin.__f_GAUNTLET_REGION = v; ScreenshotPlugin.__f_GAUNTLET_REGION_done = true; }
  static __f_CORRUPTED_GAUNTLET_REGION_done = false;
  static get CORRUPTED_GAUNTLET_REGION() {
    if (!ScreenshotPlugin.__f_CORRUPTED_GAUNTLET_REGION_done) { ScreenshotPlugin.__f_CORRUPTED_GAUNTLET_REGION_done = true; ScreenshotPlugin.__f_CORRUPTED_GAUNTLET_REGION = 7768; }
    return ScreenshotPlugin.__f_CORRUPTED_GAUNTLET_REGION;
  }
  static set CORRUPTED_GAUNTLET_REGION(v) { ScreenshotPlugin.__f_CORRUPTED_GAUNTLET_REGION = v; ScreenshotPlugin.__f_CORRUPTED_GAUNTLET_REGION_done = true; }
  static __f_NUMBER_PATTERN_done = false;
  static get NUMBER_PATTERN() {
    if (!ScreenshotPlugin.__f_NUMBER_PATTERN_done) { ScreenshotPlugin.__f_NUMBER_PATTERN_done = true; ScreenshotPlugin.__f_NUMBER_PATTERN = Pattern.compile("([,0-9]+)"); }
    return ScreenshotPlugin.__f_NUMBER_PATTERN;
  }
  static set NUMBER_PATTERN(v) { ScreenshotPlugin.__f_NUMBER_PATTERN = v; ScreenshotPlugin.__f_NUMBER_PATTERN_done = true; }
  static __f_LEVEL_UP_PATTERN_done = false;
  static get LEVEL_UP_PATTERN() {
    if (!ScreenshotPlugin.__f_LEVEL_UP_PATTERN_done) { ScreenshotPlugin.__f_LEVEL_UP_PATTERN_done = true; ScreenshotPlugin.__f_LEVEL_UP_PATTERN = Pattern.compile(".*Your ([a-zA-Z]+) (?:level is|are)? now (\\d+)\\."); }
    return ScreenshotPlugin.__f_LEVEL_UP_PATTERN;
  }
  static set LEVEL_UP_PATTERN(v) { ScreenshotPlugin.__f_LEVEL_UP_PATTERN = v; ScreenshotPlugin.__f_LEVEL_UP_PATTERN_done = true; }
  static __f_LEVEL_UP_MESSAGE_PATTERN_done = false;
  static get LEVEL_UP_MESSAGE_PATTERN() {
    if (!ScreenshotPlugin.__f_LEVEL_UP_MESSAGE_PATTERN_done) { ScreenshotPlugin.__f_LEVEL_UP_MESSAGE_PATTERN_done = true; ScreenshotPlugin.__f_LEVEL_UP_MESSAGE_PATTERN = Pattern.compile("Congratulations, you've (just advanced your (?<skill>[a-zA-Z]+) level\\. You are now level (?<level>\\d+)|reached the highest possible (?<skill99>[a-zA-Z]+) level of 99)\\."); }
    return ScreenshotPlugin.__f_LEVEL_UP_MESSAGE_PATTERN;
  }
  static set LEVEL_UP_MESSAGE_PATTERN(v) { ScreenshotPlugin.__f_LEVEL_UP_MESSAGE_PATTERN = v; ScreenshotPlugin.__f_LEVEL_UP_MESSAGE_PATTERN_done = true; }
  static __f_BOSSKILL_MESSAGE_PATTERN_done = false;
  static get BOSSKILL_MESSAGE_PATTERN() {
    if (!ScreenshotPlugin.__f_BOSSKILL_MESSAGE_PATTERN_done) { ScreenshotPlugin.__f_BOSSKILL_MESSAGE_PATTERN_done = true; ScreenshotPlugin.__f_BOSSKILL_MESSAGE_PATTERN = Pattern.compile("Your (.+) (?:kill|success) count is: ?<col=[0-9a-f]{6}>([0-9,]+)</col>"); }
    return ScreenshotPlugin.__f_BOSSKILL_MESSAGE_PATTERN;
  }
  static set BOSSKILL_MESSAGE_PATTERN(v) { ScreenshotPlugin.__f_BOSSKILL_MESSAGE_PATTERN = v; ScreenshotPlugin.__f_BOSSKILL_MESSAGE_PATTERN_done = true; }
  static __f_VALUABLE_DROP_PATTERN_done = false;
  static get VALUABLE_DROP_PATTERN() {
    if (!ScreenshotPlugin.__f_VALUABLE_DROP_PATTERN_done) { ScreenshotPlugin.__f_VALUABLE_DROP_PATTERN_done = true; ScreenshotPlugin.__f_VALUABLE_DROP_PATTERN = Pattern.compile(".*Valuable drop: ([^<>]+?\\(((?:\\d+,?)+) coins\\))(?:</col>)?"); }
    return ScreenshotPlugin.__f_VALUABLE_DROP_PATTERN;
  }
  static set VALUABLE_DROP_PATTERN(v) { ScreenshotPlugin.__f_VALUABLE_DROP_PATTERN = v; ScreenshotPlugin.__f_VALUABLE_DROP_PATTERN_done = true; }
  static __f_UNTRADEABLE_DROP_PATTERN_done = false;
  static get UNTRADEABLE_DROP_PATTERN() {
    if (!ScreenshotPlugin.__f_UNTRADEABLE_DROP_PATTERN_done) { ScreenshotPlugin.__f_UNTRADEABLE_DROP_PATTERN_done = true; ScreenshotPlugin.__f_UNTRADEABLE_DROP_PATTERN = Pattern.compile(".*Untradeable drop: ([^<>]+)(?:</col>)?"); }
    return ScreenshotPlugin.__f_UNTRADEABLE_DROP_PATTERN;
  }
  static set UNTRADEABLE_DROP_PATTERN(v) { ScreenshotPlugin.__f_UNTRADEABLE_DROP_PATTERN = v; ScreenshotPlugin.__f_UNTRADEABLE_DROP_PATTERN_done = true; }
  static __f_DUEL_END_PATTERN_done = false;
  static get DUEL_END_PATTERN() {
    if (!ScreenshotPlugin.__f_DUEL_END_PATTERN_done) { ScreenshotPlugin.__f_DUEL_END_PATTERN_done = true; ScreenshotPlugin.__f_DUEL_END_PATTERN = Pattern.compile("You have now (won|lost) ([0-9,]+) duels?\\."); }
    return ScreenshotPlugin.__f_DUEL_END_PATTERN;
  }
  static set DUEL_END_PATTERN(v) { ScreenshotPlugin.__f_DUEL_END_PATTERN = v; ScreenshotPlugin.__f_DUEL_END_PATTERN_done = true; }
  static __f_QUEST_PATTERN_1_done = false;
  static get QUEST_PATTERN_1() {
    if (!ScreenshotPlugin.__f_QUEST_PATTERN_1_done) { ScreenshotPlugin.__f_QUEST_PATTERN_1_done = true; ScreenshotPlugin.__f_QUEST_PATTERN_1 = Pattern.compile(".+?ve\\.*? (?<verb>been|rebuilt|.+?ed)? ?(?:the )?'?(?<quest>.+?)'?(?: [Qq]uest)?[!.]?$"); }
    return ScreenshotPlugin.__f_QUEST_PATTERN_1;
  }
  static set QUEST_PATTERN_1(v) { ScreenshotPlugin.__f_QUEST_PATTERN_1 = v; ScreenshotPlugin.__f_QUEST_PATTERN_1_done = true; }
  static __f_QUEST_PATTERN_2_done = false;
  static get QUEST_PATTERN_2() {
    if (!ScreenshotPlugin.__f_QUEST_PATTERN_2_done) { ScreenshotPlugin.__f_QUEST_PATTERN_2_done = true; ScreenshotPlugin.__f_QUEST_PATTERN_2 = Pattern.compile("'?(?<quest>.+?)'?(?: [Qq]uest)? (?<verb>[a-z]\\w+?ed)?(?: f.*?)?[!.]?$"); }
    return ScreenshotPlugin.__f_QUEST_PATTERN_2;
  }
  static set QUEST_PATTERN_2(v) { ScreenshotPlugin.__f_QUEST_PATTERN_2 = v; ScreenshotPlugin.__f_QUEST_PATTERN_2_done = true; }
  static __f_COMBAT_ACHIEVEMENTS_PATTERN_done = false;
  static get COMBAT_ACHIEVEMENTS_PATTERN() {
    if (!ScreenshotPlugin.__f_COMBAT_ACHIEVEMENTS_PATTERN_done) { ScreenshotPlugin.__f_COMBAT_ACHIEVEMENTS_PATTERN_done = true; ScreenshotPlugin.__f_COMBAT_ACHIEVEMENTS_PATTERN = Pattern.compile("Congratulations, you've completed an? (?<tier>\\w+) combat task: @.+?@(?<task>(.+))</col>"); }
    return ScreenshotPlugin.__f_COMBAT_ACHIEVEMENTS_PATTERN;
  }
  static set COMBAT_ACHIEVEMENTS_PATTERN(v) { ScreenshotPlugin.__f_COMBAT_ACHIEVEMENTS_PATTERN = v; ScreenshotPlugin.__f_COMBAT_ACHIEVEMENTS_PATTERN_done = true; }
  static __f_RFD_TAGS_done = false;
  static get RFD_TAGS() {
    if (!ScreenshotPlugin.__f_RFD_TAGS_done) { ScreenshotPlugin.__f_RFD_TAGS_done = true; ScreenshotPlugin.__f_RFD_TAGS = ImmutableList.of_("Another Cook", "freed", "defeated", "saved"); }
    return ScreenshotPlugin.__f_RFD_TAGS;
  }
  static set RFD_TAGS(v) { ScreenshotPlugin.__f_RFD_TAGS = v; ScreenshotPlugin.__f_RFD_TAGS_done = true; }
  static __f_WORD_QUEST_IN_NAME_TAGS_done = false;
  static get WORD_QUEST_IN_NAME_TAGS() {
    if (!ScreenshotPlugin.__f_WORD_QUEST_IN_NAME_TAGS_done) { ScreenshotPlugin.__f_WORD_QUEST_IN_NAME_TAGS_done = true; ScreenshotPlugin.__f_WORD_QUEST_IN_NAME_TAGS = ImmutableList.of_("Another Cook", "Doric", "Heroes", "Legends", "Observatory", "Olaf", "Waterfall"); }
    return ScreenshotPlugin.__f_WORD_QUEST_IN_NAME_TAGS;
  }
  static set WORD_QUEST_IN_NAME_TAGS(v) { ScreenshotPlugin.__f_WORD_QUEST_IN_NAME_TAGS = v; ScreenshotPlugin.__f_WORD_QUEST_IN_NAME_TAGS_done = true; }
  static __f_PET_MESSAGES_done = false;
  static get PET_MESSAGES() {
    if (!ScreenshotPlugin.__f_PET_MESSAGES_done) { ScreenshotPlugin.__f_PET_MESSAGES_done = true; ScreenshotPlugin.__f_PET_MESSAGES = ImmutableList.of_("You have a funny feeling like you're being followed", "You feel something weird sneaking into your backpack", "You have a funny feeling like you would have been followed"); }
    return ScreenshotPlugin.__f_PET_MESSAGES;
  }
  static set PET_MESSAGES(v) { ScreenshotPlugin.__f_PET_MESSAGES = v; ScreenshotPlugin.__f_PET_MESSAGES_done = true; }
  static __f_BA_HIGH_GAMBLE_REWARD_PATTERN_done = false;
  static get BA_HIGH_GAMBLE_REWARD_PATTERN() {
    if (!ScreenshotPlugin.__f_BA_HIGH_GAMBLE_REWARD_PATTERN_done) { ScreenshotPlugin.__f_BA_HIGH_GAMBLE_REWARD_PATTERN_done = true; ScreenshotPlugin.__f_BA_HIGH_GAMBLE_REWARD_PATTERN = Pattern.compile("(?<reward>.+)!<br>High level gamble count: <col=7f0000>(?<gambleCount>.+)</col>"); }
    return ScreenshotPlugin.__f_BA_HIGH_GAMBLE_REWARD_PATTERN;
  }
  static set BA_HIGH_GAMBLE_REWARD_PATTERN(v) { ScreenshotPlugin.__f_BA_HIGH_GAMBLE_REWARD_PATTERN = v; ScreenshotPlugin.__f_BA_HIGH_GAMBLE_REWARD_PATTERN_done = true; }
  static __f_REPORT_BUTTON_TLIS_done = false;
  static get REPORT_BUTTON_TLIS() {
    if (!ScreenshotPlugin.__f_REPORT_BUTTON_TLIS_done) { ScreenshotPlugin.__f_REPORT_BUTTON_TLIS_done = true; ScreenshotPlugin.__f_REPORT_BUTTON_TLIS = ImmutableSet.of_(InterfaceID.TOPLEVEL, InterfaceID.TOPLEVEL_OSRS_STRETCH, InterfaceID.TOPLEVEL_PRE_EOC); }
    return ScreenshotPlugin.__f_REPORT_BUTTON_TLIS;
  }
  static set REPORT_BUTTON_TLIS(v) { ScreenshotPlugin.__f_REPORT_BUTTON_TLIS = v; ScreenshotPlugin.__f_REPORT_BUTTON_TLIS_done = true; }
  static __f_SD_KINGDOM_REWARDS_done = false;
  static get SD_KINGDOM_REWARDS() {
    if (!ScreenshotPlugin.__f_SD_KINGDOM_REWARDS_done) { ScreenshotPlugin.__f_SD_KINGDOM_REWARDS_done = true; ScreenshotPlugin.__f_SD_KINGDOM_REWARDS = "Kingdom Rewards"; }
    return ScreenshotPlugin.__f_SD_KINGDOM_REWARDS;
  }
  static set SD_KINGDOM_REWARDS(v) { ScreenshotPlugin.__f_SD_KINGDOM_REWARDS = v; ScreenshotPlugin.__f_SD_KINGDOM_REWARDS_done = true; }
  static __f_SD_BOSS_KILLS_done = false;
  static get SD_BOSS_KILLS() {
    if (!ScreenshotPlugin.__f_SD_BOSS_KILLS_done) { ScreenshotPlugin.__f_SD_BOSS_KILLS_done = true; ScreenshotPlugin.__f_SD_BOSS_KILLS = "Boss Kills"; }
    return ScreenshotPlugin.__f_SD_BOSS_KILLS;
  }
  static set SD_BOSS_KILLS(v) { ScreenshotPlugin.__f_SD_BOSS_KILLS = v; ScreenshotPlugin.__f_SD_BOSS_KILLS_done = true; }
  static __f_SD_CLUE_SCROLL_REWARDS_done = false;
  static get SD_CLUE_SCROLL_REWARDS() {
    if (!ScreenshotPlugin.__f_SD_CLUE_SCROLL_REWARDS_done) { ScreenshotPlugin.__f_SD_CLUE_SCROLL_REWARDS_done = true; ScreenshotPlugin.__f_SD_CLUE_SCROLL_REWARDS = "Clue Scroll Rewards"; }
    return ScreenshotPlugin.__f_SD_CLUE_SCROLL_REWARDS;
  }
  static set SD_CLUE_SCROLL_REWARDS(v) { ScreenshotPlugin.__f_SD_CLUE_SCROLL_REWARDS = v; ScreenshotPlugin.__f_SD_CLUE_SCROLL_REWARDS_done = true; }
  static __f_SD_FRIENDS_CHAT_KICKS_done = false;
  static get SD_FRIENDS_CHAT_KICKS() {
    if (!ScreenshotPlugin.__f_SD_FRIENDS_CHAT_KICKS_done) { ScreenshotPlugin.__f_SD_FRIENDS_CHAT_KICKS_done = true; ScreenshotPlugin.__f_SD_FRIENDS_CHAT_KICKS = "Friends Chat Kicks"; }
    return ScreenshotPlugin.__f_SD_FRIENDS_CHAT_KICKS;
  }
  static set SD_FRIENDS_CHAT_KICKS(v) { ScreenshotPlugin.__f_SD_FRIENDS_CHAT_KICKS = v; ScreenshotPlugin.__f_SD_FRIENDS_CHAT_KICKS_done = true; }
  static __f_SD_PETS_done = false;
  static get SD_PETS() {
    if (!ScreenshotPlugin.__f_SD_PETS_done) { ScreenshotPlugin.__f_SD_PETS_done = true; ScreenshotPlugin.__f_SD_PETS = "Pets"; }
    return ScreenshotPlugin.__f_SD_PETS;
  }
  static set SD_PETS(v) { ScreenshotPlugin.__f_SD_PETS = v; ScreenshotPlugin.__f_SD_PETS_done = true; }
  static __f_SD_CHEST_LOOT_done = false;
  static get SD_CHEST_LOOT() {
    if (!ScreenshotPlugin.__f_SD_CHEST_LOOT_done) { ScreenshotPlugin.__f_SD_CHEST_LOOT_done = true; ScreenshotPlugin.__f_SD_CHEST_LOOT = "Chest Loot"; }
    return ScreenshotPlugin.__f_SD_CHEST_LOOT;
  }
  static set SD_CHEST_LOOT(v) { ScreenshotPlugin.__f_SD_CHEST_LOOT = v; ScreenshotPlugin.__f_SD_CHEST_LOOT_done = true; }
  static __f_SD_VALUABLE_DROPS_done = false;
  static get SD_VALUABLE_DROPS() {
    if (!ScreenshotPlugin.__f_SD_VALUABLE_DROPS_done) { ScreenshotPlugin.__f_SD_VALUABLE_DROPS_done = true; ScreenshotPlugin.__f_SD_VALUABLE_DROPS = "Valuable Drops"; }
    return ScreenshotPlugin.__f_SD_VALUABLE_DROPS;
  }
  static set SD_VALUABLE_DROPS(v) { ScreenshotPlugin.__f_SD_VALUABLE_DROPS = v; ScreenshotPlugin.__f_SD_VALUABLE_DROPS_done = true; }
  static __f_SD_UNTRADEABLE_DROPS_done = false;
  static get SD_UNTRADEABLE_DROPS() {
    if (!ScreenshotPlugin.__f_SD_UNTRADEABLE_DROPS_done) { ScreenshotPlugin.__f_SD_UNTRADEABLE_DROPS_done = true; ScreenshotPlugin.__f_SD_UNTRADEABLE_DROPS = "Untradeable Drops"; }
    return ScreenshotPlugin.__f_SD_UNTRADEABLE_DROPS;
  }
  static set SD_UNTRADEABLE_DROPS(v) { ScreenshotPlugin.__f_SD_UNTRADEABLE_DROPS = v; ScreenshotPlugin.__f_SD_UNTRADEABLE_DROPS_done = true; }
  static __f_SD_DUELS_done = false;
  static get SD_DUELS() {
    if (!ScreenshotPlugin.__f_SD_DUELS_done) { ScreenshotPlugin.__f_SD_DUELS_done = true; ScreenshotPlugin.__f_SD_DUELS = "Duels"; }
    return ScreenshotPlugin.__f_SD_DUELS;
  }
  static set SD_DUELS(v) { ScreenshotPlugin.__f_SD_DUELS = v; ScreenshotPlugin.__f_SD_DUELS_done = true; }
  static __f_SD_COLLECTION_LOG_done = false;
  static get SD_COLLECTION_LOG() {
    if (!ScreenshotPlugin.__f_SD_COLLECTION_LOG_done) { ScreenshotPlugin.__f_SD_COLLECTION_LOG_done = true; ScreenshotPlugin.__f_SD_COLLECTION_LOG = "Collection Log"; }
    return ScreenshotPlugin.__f_SD_COLLECTION_LOG;
  }
  static set SD_COLLECTION_LOG(v) { ScreenshotPlugin.__f_SD_COLLECTION_LOG = v; ScreenshotPlugin.__f_SD_COLLECTION_LOG_done = true; }
  static __f_SD_PVP_KILLS_done = false;
  static get SD_PVP_KILLS() {
    if (!ScreenshotPlugin.__f_SD_PVP_KILLS_done) { ScreenshotPlugin.__f_SD_PVP_KILLS_done = true; ScreenshotPlugin.__f_SD_PVP_KILLS = "PvP Kills"; }
    return ScreenshotPlugin.__f_SD_PVP_KILLS;
  }
  static set SD_PVP_KILLS(v) { ScreenshotPlugin.__f_SD_PVP_KILLS = v; ScreenshotPlugin.__f_SD_PVP_KILLS_done = true; }
  static __f_SD_DEATHS_done = false;
  static get SD_DEATHS() {
    if (!ScreenshotPlugin.__f_SD_DEATHS_done) { ScreenshotPlugin.__f_SD_DEATHS_done = true; ScreenshotPlugin.__f_SD_DEATHS = "Deaths"; }
    return ScreenshotPlugin.__f_SD_DEATHS;
  }
  static set SD_DEATHS(v) { ScreenshotPlugin.__f_SD_DEATHS = v; ScreenshotPlugin.__f_SD_DEATHS_done = true; }
  static __f_SD_COMBAT_ACHIEVEMENTS_done = false;
  static get SD_COMBAT_ACHIEVEMENTS() {
    if (!ScreenshotPlugin.__f_SD_COMBAT_ACHIEVEMENTS_done) { ScreenshotPlugin.__f_SD_COMBAT_ACHIEVEMENTS_done = true; ScreenshotPlugin.__f_SD_COMBAT_ACHIEVEMENTS = "Combat Achievements"; }
    return ScreenshotPlugin.__f_SD_COMBAT_ACHIEVEMENTS;
  }
  static set SD_COMBAT_ACHIEVEMENTS(v) { ScreenshotPlugin.__f_SD_COMBAT_ACHIEVEMENTS = v; ScreenshotPlugin.__f_SD_COMBAT_ACHIEVEMENTS_done = true; }
  static __f_SD_WILDERNESS_LOOT_CHEST_done = false;
  static get SD_WILDERNESS_LOOT_CHEST() {
    if (!ScreenshotPlugin.__f_SD_WILDERNESS_LOOT_CHEST_done) { ScreenshotPlugin.__f_SD_WILDERNESS_LOOT_CHEST_done = true; ScreenshotPlugin.__f_SD_WILDERNESS_LOOT_CHEST = "Wilderness Loot Chest"; }
    return ScreenshotPlugin.__f_SD_WILDERNESS_LOOT_CHEST;
  }
  static set SD_WILDERNESS_LOOT_CHEST(v) { ScreenshotPlugin.__f_SD_WILDERNESS_LOOT_CHEST = v; ScreenshotPlugin.__f_SD_WILDERNESS_LOOT_CHEST_done = true; }
  static __f_SD_LEVELS_done = false;
  static get SD_LEVELS() {
    if (!ScreenshotPlugin.__f_SD_LEVELS_done) { ScreenshotPlugin.__f_SD_LEVELS_done = true; ScreenshotPlugin.__f_SD_LEVELS = "Levels"; }
    return ScreenshotPlugin.__f_SD_LEVELS;
  }
  static set SD_LEVELS(v) { ScreenshotPlugin.__f_SD_LEVELS = v; ScreenshotPlugin.__f_SD_LEVELS_done = true; }
  static __f_SD_LEAGUE_TASKS_done = false;
  static get SD_LEAGUE_TASKS() {
    if (!ScreenshotPlugin.__f_SD_LEAGUE_TASKS_done) { ScreenshotPlugin.__f_SD_LEAGUE_TASKS_done = true; ScreenshotPlugin.__f_SD_LEAGUE_TASKS = "League Tasks"; }
    return ScreenshotPlugin.__f_SD_LEAGUE_TASKS;
  }
  static set SD_LEAGUE_TASKS(v) { ScreenshotPlugin.__f_SD_LEAGUE_TASKS = v; ScreenshotPlugin.__f_SD_LEAGUE_TASKS_done = true; }
  clueType;
  clueNumber;
  killType;
  killCountNumber;
  shouldTakeScreenshot;
  notificationStarted;
  config;
  client;
  clientToolbar;
  drawManager;
  executor;
  keyManager;
  imageCapture;
  clientThread;
  titleBarButton;
  kickPlayerName;
  consumers = new ConcurrentLinkedQueue();
  reportButtonText;
  hotkeyListener = new (class extends HotkeyListener { hotkeyPressed() {
    this.manualScreenshot();
}
 })(() => this.config.hotkey());

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    config: { type: "ScreenshotConfig", anns: ["Inject"] },
    client: { type: "Client", anns: ["Inject"] },
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    drawManager: { type: "DrawManager", anns: ["Inject"], ctor: () => DrawManager },
    executor: { type: "ScheduledExecutorService", anns: ["Inject"] },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
    imageCapture: { type: "ImageCapture", anns: ["Inject"], ctor: () => ImageCapture },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScreenshotPlugin.__clinitDone) return;
    ScreenshotPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((ScreenshotConfig).class);
  }

  startUp() {
    SCREENSHOT_DIR.mkdirs();
    this.keyManager.registerKeyListener(this.hotkeyListener);
    let iconImage = ImageUtil.loadImageResource(getClass(), "screenshot.png");
    (this.titleBarButton = NavigationButton.builder().tooltip("Take screenshot").icon(iconImage).onClick(__mref(this, "manualScreenshot")).popup(ImmutableMap.builder().put("Open screenshot folder...", () => {
      LinkBrowser.open(SCREENSHOT_DIR.toString());
}).build()).build());
    this.clientToolbar.addNavigation(this.titleBarButton);
  }

  shutDown() {
    this.clientToolbar.removeNavigation(this.titleBarButton);
    this.keyManager.unregisterKeyListener(this.hotkeyListener);
    (this.kickPlayerName = null);
    (this.notificationStarted = false);
  }

  onGameTick(event) {
    if ((!this.shouldTakeScreenshot))
    {
      return;
    }
    (this.shouldTakeScreenshot = false);
    let screenshotSubDir = null;
    let fileName = null;
    if ((this.client.getWidget(InterfaceID.LevelupDisplay.TEXT2) != null))
    {
      (fileName = this.parseLevelUpWidget(InterfaceID.LevelupDisplay.TEXT2));
      (screenshotSubDir = ScreenshotPlugin.SD_LEVELS);
    }
    else
    if ((this.client.getWidget(InterfaceID.Objectbox.TEXT) != null))
    {
      let text = this.client.getWidget(InterfaceID.Objectbox.TEXT).getText();
      if (Text.removeTags(text).contains("High level gamble"))
      {
        if (this.config.screenshotHighGamble())
        {
          (fileName = ScreenshotPlugin.parseBAHighGambleWidget(text));
          (screenshotSubDir = "BA High Gambles");
        }
      }
      else
      {
        if (this.config.screenshotLevels())
        {
          (fileName = this.parseLevelUpWidget(InterfaceID.Objectbox.TEXT));
          (screenshotSubDir = ScreenshotPlugin.SD_LEVELS);
        }
      }
    }
    else
    if ((this.client.getWidget(InterfaceID.Questscroll.QUEST_TITLE) != null))
    {
      let text = this.client.getWidget(InterfaceID.Questscroll.QUEST_TITLE).getText();
      (fileName = ScreenshotPlugin.parseQuestCompletedWidget(text));
      (screenshotSubDir = "Quests");
    }
    if ((fileName != null))
    {
      this.takeScreenshot(fileName, screenshotSubDir);
    }
  }

  onActorDeath(actorDeath) {
    let actor = actorDeath.getActor();
    if ((actor instanceof Player))
    {
      let player = actor;
      if (((player == this.client.getLocalPlayer()) && this.config.screenshotPlayerDeath()))
      {
        this.takeScreenshot("Death", ScreenshotPlugin.SD_DEATHS);
      }
      else
      if ((((player != this.client.getLocalPlayer()) && (player.getCanvasTilePoly() != null)) && (((player.isFriendsChatMember() || player.isFriend()) && this.config.screenshotFriendDeath()) || (player.isClanMember() && this.config.screenshotClanDeath()))))
      {
        this.takeScreenshot(("Death " + player.getName()), ScreenshotPlugin.SD_DEATHS);
      }
    }
  }

  onAnimationChanged(animationChanged) {
    let actor = animationChanged.getActor();
    if ((((actor == this.client.getLocalPlayer()) && (actor.getAnimation() == AnimationID.HUMAN_DOOM_SCORPION_01_PLAYER_DEATH_01)) && this.config.screenshotPlayerDeath()))
    {
      this.takeScreenshot("Doom Death", ScreenshotPlugin.SD_DEATHS);
    }
  }

  onPlayerLootReceived(playerLootReceived) {
    if (this.config.screenshotKills())
    {
      let player = playerLootReceived.getPlayer();
      let name = player.getName();
      let fileName = ("Kill " + name);
      this.takeScreenshot(fileName, ScreenshotPlugin.SD_PVP_KILLS);
    }
  }

  onScriptCallbackEvent(e) {
    if ((!__eq("confirmFriendsChatKick", e.getEventName())))
    {
      return;
    }
    let objectStack = this.client.getObjectStack();
    let objectStackSize = this.client.getObjectStackSize();
    (this.kickPlayerName = objectStack[(objectStackSize - 1)]);
  }

  onChatMessage(event) {
    if (((((event.getType() != ChatMessageType.GAMEMESSAGE) && (event.getType() != ChatMessageType.SPAM)) && (event.getType() != ChatMessageType.TRADE)) && (event.getType() != ChatMessageType.FRIENDSCHATNOTIFICATION)))
    {
      return;
    }
    let chatMessage = event.getMessage();
    if ((chatMessage.contains("You have completed") && chatMessage.contains("Treasure")))
    {
      let m = ScreenshotPlugin.NUMBER_PATTERN.matcher(Text.removeTags(chatMessage));
      if (m.find())
      {
        (this.clueNumber = Integer.valueOf(m.group().replace(",", "")));
        (this.clueType = chatMessage.substring(((chatMessage.lastIndexOf(m.group()) + m.group().length) + 1), (chatMessage.indexOf("Treasure") - 1)));
        return;
      }
    }
    if (chatMessage.startsWith("Your Barrows chest count is"))
    {
      let m = ScreenshotPlugin.NUMBER_PATTERN.matcher(Text.removeTags(chatMessage));
      if (m.find())
      {
        (this.killType = KillType.BARROWS);
        (this.killCountNumber = Integer.valueOf(m.group().replace(",", "")));
        return;
      }
    }
    if (chatMessage.startsWith("Your completed Chambers of Xeric count is:"))
    {
      let m = ScreenshotPlugin.NUMBER_PATTERN.matcher(Text.removeTags(chatMessage));
      if (m.find())
      {
        (this.killType = KillType.COX);
        (this.killCountNumber = Integer.valueOf(m.group().replace(",", "")));
        return;
      }
    }
    if (chatMessage.startsWith("Your completed Chambers of Xeric Challenge Mode count is:"))
    {
      let m = ScreenshotPlugin.NUMBER_PATTERN.matcher(Text.removeTags(chatMessage));
      if (m.find())
      {
        (this.killType = KillType.COX_CM);
        (this.killCountNumber = Integer.valueOf(m.group().replace(",", "")));
        return;
      }
    }
    if (chatMessage.startsWith("Your completed Theatre of Blood"))
    {
      let m = ScreenshotPlugin.NUMBER_PATTERN.matcher(Text.removeTags(chatMessage));
      if (m.find())
      {
        (this.killType = (chatMessage.contains("Hard Mode") ? KillType.TOB_HM : (chatMessage.contains("Story Mode") ? KillType.TOB_SM : KillType.TOB)));
        (this.killCountNumber = Integer.valueOf(m.group().replace(",", "")));
        return;
      }
    }
    if (chatMessage.startsWith("Your completed Tombs of Amascut"))
    {
      let m = ScreenshotPlugin.NUMBER_PATTERN.matcher(Text.removeTags(chatMessage));
      if (m.find())
      {
        (this.killType = (chatMessage.contains("Expert Mode") ? KillType.TOA_EXPERT_MODE : (chatMessage.contains("Entry Mode") ? KillType.TOA_ENTRY_MODE : KillType.TOA)));
        (this.killCountNumber = Integer.valueOf(m.group().replace(",", "")));
        return;
      }
    }
    if (chatMessage.startsWith("Your completed Fractured Archive count is"))
    {
      let m = ScreenshotPlugin.NUMBER_PATTERN.matcher(Text.removeTags(chatMessage));
      if (m.find())
      {
        (this.killType = KillType.TFA);
        (this.killCountNumber = Integer.valueOf(m.group().replace(",", "")));
        return;
      }
    }
    if (chatMessage.startsWith("Your Lunar Chest count is"))
    {
      let m = ScreenshotPlugin.NUMBER_PATTERN.matcher(Text.removeTags(chatMessage));
      if (m.find())
      {
        (this.killType = KillType.MOONS_OF_PERIL);
        (this.killCountNumber = Integer.valueOf(m.group().replace(",", "")));
        return;
      }
    }
    if (chatMessage.contains("Search the chest nearby to retrieve your earned rewards!"))
    {
      (this.killType = KillType.FORTIS_COLOSSEUM);
      return;
    }
    if ((__eq(chatMessage, "Your request to kick/ban this user was successful.") && this.config.screenshotKick()))
    {
      if ((this.kickPlayerName == null))
      {
        return;
      }
      this.takeScreenshot(("Kick " + this.kickPlayerName), ScreenshotPlugin.SD_FRIENDS_CHAT_KICKS);
      (this.kickPlayerName = null);
    }
    if ((ScreenshotPlugin.PET_MESSAGES.stream().anyMatch(__mref(chatMessage, "contains")) && this.config.screenshotPet()))
    {
      let fileName = "Pet";
      this.takeScreenshot(fileName, ScreenshotPlugin.SD_PETS);
    }
    if (this.config.screenshotBossKills())
    {
      let m = ScreenshotPlugin.BOSSKILL_MESSAGE_PATTERN.matcher(chatMessage);
      if (m.find())
      {
        let bossName = Text.removeTags(m.group(1));
        let bossKillcount = m.group(2).replace(",", "");
        let fileName = (((bossName + "(") + bossKillcount) + ")");
        this.takeScreenshot(fileName, ScreenshotPlugin.SD_BOSS_KILLS);
      }
    }
    if ((__eq(chatMessage, ScreenshotPlugin.CHEST_LOOTED_MESSAGE) && this.config.screenshotRewards()))
    {
      let regionID = this.client.getLocalPlayer().getWorldLocation().getRegionID();
      let eventName = ScreenshotPlugin.CHEST_LOOT_EVENTS.get_(regionID);
      if ((eventName != null))
      {
        this.takeScreenshot(eventName, ScreenshotPlugin.SD_CHEST_LOOT);
      }
    }
    if (this.config.screenshotValuableDrop())
    {
      let m = ScreenshotPlugin.VALUABLE_DROP_PATTERN.matcher(chatMessage);
      if (m.matches())
      {
        let valuableDropValue = Integer.parseInt(m.group(2).replace(",", ""));
        if ((valuableDropValue >= this.config.valuableDropThreshold()))
        {
          let valuableDropName = m.group(1);
          let fileName = ("Valuable drop " + valuableDropName);
          this.takeScreenshot(fileName, ScreenshotPlugin.SD_VALUABLE_DROPS);
        }
      }
    }
    if ((this.config.screenshotUntradeableDrop() && (!this.isInsideGauntlet())))
    {
      let m = ScreenshotPlugin.UNTRADEABLE_DROP_PATTERN.matcher(chatMessage);
      if (m.matches())
      {
        let untradeableDropName = m.group(1);
        let fileName = ("Untradeable drop " + untradeableDropName);
        this.takeScreenshot(fileName, ScreenshotPlugin.SD_UNTRADEABLE_DROPS);
      }
    }
    if (this.config.screenshotDuels())
    {
      let m = ScreenshotPlugin.DUEL_END_PATTERN.matcher(chatMessage);
      if (m.find())
      {
        let result = m.group(1);
        let count = m.group(2).replace(",", "");
        let fileName = (((("Duel " + result) + " (") + count) + ")");
        this.takeScreenshot(fileName, ScreenshotPlugin.SD_DUELS);
      }
    }
    if (((chatMessage.startsWith(ScreenshotPlugin.COLLECTION_LOG_TEXT) && (this.client.getVarbitValue(VarbitID.OPTION_COLLECTION_NEW_ITEM) == 1)) && this.config.screenshotCollectionLogEntries()))
    {
      let entry = Text.removeTags(chatMessage).substring(ScreenshotPlugin.COLLECTION_LOG_TEXT.length);
      let fileName = (("Collection log (" + entry) + ")");
      this.takeScreenshot(fileName, ScreenshotPlugin.SD_COLLECTION_LOG);
    }
    if (((chatMessage.contains("combat task") && this.config.screenshotCombatAchievements()) && (this.client.getVarbitValue(VarbitID.CA_TASK_POPUP) == 1)))
    {
      let fileName = ScreenshotPlugin.parseCombatAchievementWidget(chatMessage);
      if ((!__isEmpty(fileName)))
      {
        this.takeScreenshot(fileName, ScreenshotPlugin.SD_COMBAT_ACHIEVEMENTS);
      }
    }
    if (((this.client.getVarbitValue(VarbitID.OPTION_LEVEL_UP_MESSAGE_DISABLED) == 1) && this.config.screenshotLevels()))
    {
      let m = ScreenshotPlugin.LEVEL_UP_MESSAGE_PATTERN.matcher(chatMessage);
      if (m.matches())
      {
        let skillName = StringUtils.capitalize(((m.group("skill") != null) ? m.group("skill") : m.group("skill99")));
        let skillLevel = ((m.group("level") != null) ? m.group("level") : "99");
        let fileName = (((skillName + "(") + skillLevel) + ")");
        this.takeScreenshot(fileName, ScreenshotPlugin.SD_LEVELS);
      }
    }
  }

  onWidgetLoaded(event) {
    let fileName;
    let screenshotSubDir;
    let groupId = event.getGroupId();
    switch (groupId) {
      case InterfaceID.QUESTSCROLL:
      case InterfaceID.TRAIL_REWARDSCREEN:
      case InterfaceID.RAIDS_REWARDS:
      case InterfaceID.TOB_CHESTS:
      case InterfaceID.TOA_CHESTS:
      case InterfaceID.TFA_CHESTS:
      case InterfaceID.BARROWS_REWARD:
      case InterfaceID.PMOON_REWARD:
      case InterfaceID.COLOSSEUM_REWARD_CHEST_2:
      case InterfaceID.LEVELUP_DISPLAY:
      case InterfaceID.OBJECTBOX:
      case InterfaceID.MISC_COLLECTION:
      case InterfaceID.WILDY_LOOT_CHEST:
    }
    switch (groupId) {
      case InterfaceID.MISC_COLLECTION:
      case InterfaceID.RAIDS_REWARDS:
      case InterfaceID.TOB_CHESTS:
      case InterfaceID.TOA_CHESTS:
      case InterfaceID.TFA_CHESTS:
      case InterfaceID.BARROWS_REWARD:
      case InterfaceID.PMOON_REWARD:
      case InterfaceID.LEVELUP_DISPLAY:
      case InterfaceID.OBJECTBOX:
      case InterfaceID.QUESTSCROLL:
      case InterfaceID.TRAIL_REWARDSCREEN:
      case InterfaceID.WILDY_LOOT_CHEST:
      case InterfaceID.COLOSSEUM_REWARD_CHEST_2:
      default:
    }
    this.takeScreenshot(fileName, screenshotSubDir);
  }

  onScriptPreFired(scriptPreFired) {
    switch (scriptPreFired.getScriptId()) {
      case ScriptID.NOTIFICATION_START:
      case ScriptID.NOTIFICATION_DELAY:
    }
  }

  onScriptPostFired(e) {
    if ((e.getScriptId() == ScriptID.DOM_LOOT_CLAIM))
    {
      if (this.config.screenshotRewards())
      {
        this.takeScreenshot("Doom of Mokhaiotl", ScreenshotPlugin.SD_CHEST_LOOT);
      }
    }
  }

  onPostClientTick(e) {
    if ((!__isEmpty(this.consumers)))
    {
      let reportButtonTextWidget = this.client.getWidget(InterfaceID.Chatbox.REPORTABUSE_TEXT1);
      if ((reportButtonTextWidget != null))
      {
        if ((this.reportButtonText == null))
        {
          (this.reportButtonText = reportButtonTextWidget.getText());
        }
        reportButtonTextWidget.setText(ScreenshotPlugin.DATE_FORMAT.format(new Date()));
      }
      let consumer;
      while (((consumer = this.consumers.poll()) != null))
      {
        this.drawManager.requestNextFrameListener(consumer);
      }
    }
  }

  manualScreenshot() {
    this.takeScreenshot("", null);
  }

  parseLevelUpWidget(levelUpLevel) {
    let levelChild = this.client.getWidget(levelUpLevel);
    if ((levelChild == null))
    {
      return null;
    }
    let m = ScreenshotPlugin.LEVEL_UP_PATTERN.matcher(levelChild.getText());
    if ((!m.matches()))
    {
      return null;
    }
    let skillName = m.group(1);
    let skillLevel = m.group(2);
    return (((skillName + "(") + skillLevel) + ")");
  }

  static parseQuestCompletedWidget(text) {
    ScreenshotPlugin.__clinit();
    let questMatch1 = ScreenshotPlugin.QUEST_PATTERN_1.matcher(text);
    let questMatch2 = ScreenshotPlugin.QUEST_PATTERN_2.matcher(text);
    let questMatchFinal = (questMatch1.matches() ? questMatch1 : questMatch2);
    if ((!questMatchFinal.matches()))
    {
      return "Quest(quest not found)";
    }
    let quest = questMatchFinal.group("quest");
    let verb = ((questMatchFinal.group("verb") != null) ? questMatchFinal.group("verb") : "");
    if (verb.contains("kind of"))
    {
      (quest += " partial completion");
    }
    else
    if (verb.contains("completely"))
    {
      (quest += " II");
    }
    if (ScreenshotPlugin.RFD_TAGS.stream().anyMatch(__mref((quest + verb), "contains")))
    {
      (quest = ("Recipe for Disaster - " + quest));
    }
    if (ScreenshotPlugin.WORD_QUEST_IN_NAME_TAGS.stream().anyMatch(__mref(quest, "contains")))
    {
      (quest += " Quest");
    }
    return (("Quest(" + quest) + 41);
  }

  static parseBAHighGambleWidget(text) {
    ScreenshotPlugin.__clinit();
    let highGambleMatch = ScreenshotPlugin.BA_HIGH_GAMBLE_REWARD_PATTERN.matcher(text);
    if (highGambleMatch.find())
    {
      let gambleCount = highGambleMatch.group("gambleCount");
      return String.format("High Gamble(%s)", gambleCount);
    }
    return "High Gamble(count not found)";
  }

  static parseCombatAchievementWidget(text) {
    ScreenshotPlugin.__clinit();
    let m = ScreenshotPlugin.COMBAT_ACHIEVEMENTS_PATTERN.matcher(text);
    if (m.find())
    {
      let task = m.group("task").replaceAll("[:?]", "");
      return (("Combat task (" + task) + ")");
    }
    return "";
  }

  takeScreenshot(fileName, subDir) {
    if ((this.client.getGameState() == GameState.LOGIN_SCREEN))
    {
      ScreenshotPlugin.log.info("Login screenshot prevented");
      return;
    }
    let imageCallback = (img) => {
      this.executor.submit(() => {
        this.saveScreenshot(fileName, subDir, img);
        if ((this.reportButtonText != null))
        {
          this.clientThread.invokeLater(() => {
            let reportButtonTextWidget = this.client.getWidget(InterfaceID.Chatbox.REPORTABUSE_TEXT1);
            if ((reportButtonTextWidget != null))
            {
              reportButtonTextWidget.setText(this.reportButtonText);
            }
            (this.reportButtonText = null);
    });
        }
  });
};
    if ((this.config.displayDate() && ScreenshotPlugin.REPORT_BUTTON_TLIS.contains(this.client.getTopLevelInterfaceId())))
    {
      this.queueForTimestamp(imageCallback);
    }
    else
    {
      this.drawManager.requestNextFrameListener(imageCallback);
    }
  }

  queueForTimestamp(screenshotConsumer) {
    this.consumers.add(screenshotConsumer);
  }

  saveScreenshot(fileName, subDir, image) {
    let screenshot;
    if ((!this.config.includeFrame()))
    {
      (screenshot = ImageUtil.bufferedImageFromImage(image));
    }
    else
    {
      (screenshot = this.imageCapture.addClientFrame(image));
    }
    this.imageCapture.saveScreenshot(screenshot, fileName, subDir, this.config.notifyWhenTaken(), this.config.copyToClipboard());
  }

  isInsideGauntlet() {
    return ((this.client.isInInstancedRegion() && (this.client.getMapRegions().length > 0)) && ((this.client.getMapRegions()[0] == ScreenshotPlugin.GAUNTLET_REGION) || (this.client.getMapRegions()[0] == ScreenshotPlugin.CORRUPTED_GAUNTLET_REGION)));
  }

  getClueNumber() {
    return this.clueNumber;
  }

  getClueType() {
    return this.clueType;
  }

  getKillType() {
    return this.killType;
  }

  getKillCountNumber() {
    return this.killCountNumber;
  }

}


export class KillType {
  static BARROWS = Object.assign(new KillType(), { __enumName: "BARROWS" });
  static COX = Object.assign(new KillType(), { __enumName: "COX" });
  static COX_CM = Object.assign(new KillType(), { __enumName: "COX_CM" });
  static MOONS_OF_PERIL = Object.assign(new KillType(), { __enumName: "MOONS_OF_PERIL" });
  static TOB = Object.assign(new KillType(), { __enumName: "TOB" });
  static TOB_SM = Object.assign(new KillType(), { __enumName: "TOB_SM" });
  static TOB_HM = Object.assign(new KillType(), { __enumName: "TOB_HM" });
  static TOA_ENTRY_MODE = Object.assign(new KillType(), { __enumName: "TOA_ENTRY_MODE" });
  static TOA = Object.assign(new KillType(), { __enumName: "TOA" });
  static TOA_EXPERT_MODE = Object.assign(new KillType(), { __enumName: "TOA_EXPERT_MODE" });
  static FORTIS_COLOSSEUM = Object.assign(new KillType(), { __enumName: "FORTIS_COLOSSEUM" });
  static TFA = Object.assign(new KillType(), { __enumName: "TFA" });
  name() { return this.__enumName; }
  static values() { return [KillType.BARROWS, KillType.COX, KillType.COX_CM, KillType.MOONS_OF_PERIL, KillType.TOB, KillType.TOB_SM, KillType.TOB_HM, KillType.TOA_ENTRY_MODE, KillType.TOA, KillType.TOA_EXPERT_MODE, KillType.FORTIS_COLOSSEUM, KillType.TFA]; }

  static __clinitDone = false;
  static __clinit() {
    if (KillType.__clinitDone) return;
    KillType.__clinitDone = true;
  }

}

