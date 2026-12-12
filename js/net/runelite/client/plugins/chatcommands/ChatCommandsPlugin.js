import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatCommandsConfig } from './ChatCommandsConfig.js';
import { Pet } from './Pet.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { ImmutableMap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { EnumSet } from '../../../../../../tools/runtime/java/util/EnumSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { EnumComposition } from '../../../api/EnumComposition.js';
import { EnumID } from '../../../api/EnumID.js';
import { Experience } from '../../../api/Experience.js';
import { GameState } from '../../../api/GameState.js';
import { IconID } from '../../../api/IconID.js';
import { IndexedSprite } from '../../../api/IndexedSprite.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { Player } from '../../../api/Player.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatClient } from '../../chat/ChatClient.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatCommandManager } from '../../chat/ChatCommandManager.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { ChatInput } from '../../events/ChatInput.js';
import { ItemManager } from '../../game/ItemManager.js';
import { HiscoreClient } from '../../hiscore/HiscoreClient.js';
import { HiscoreEndpoint } from '../../hiscore/HiscoreEndpoint.js';
import { HiscoreResult } from '../../hiscore/HiscoreResult.js';
import { HiscoreSkill } from '../../hiscore/HiscoreSkill.js';
import { Skill } from '../../hiscore/Skill.js';
import { KeyManager } from '../../input/KeyManager.js';
import { Plugin } from '../Plugin.js';
import { AsyncBufferedImage } from '../../util/AsyncBufferedImage.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { Text } from '../../util/Text.js';
import { Double } from '../../../../../../tools/runtime/java/lang/Double.js';
import { Exception } from '../../../../../../tools/runtime/java/lang/Exception.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ChatKeyboardListener } from './ChatKeyboardListener.js';

export class ChatCommandsPlugin extends Plugin {
  static __f_KILLCOUNT_PATTERN_done = false;
  static get KILLCOUNT_PATTERN() {
    if (!ChatCommandsPlugin.__f_KILLCOUNT_PATTERN_done) { ChatCommandsPlugin.__f_KILLCOUNT_PATTERN_done = true; ChatCommandsPlugin.__f_KILLCOUNT_PATTERN = Pattern.compile("Your (?<pre>completion count for |subdued |completed )?(?:<col=[0-9a-f]{6}>)?(?<boss>.+?)(?:</col>)? (?<post>(?:(?:kill|harvest|lap|completion|success|Total Ticket) )?(?:count )?)is: ?(?:<col=[0-9a-f]{6}>|@.+?@)(?<kc>[0-9,]+)</col>"); }
    return ChatCommandsPlugin.__f_KILLCOUNT_PATTERN;
  }
  static set KILLCOUNT_PATTERN(v) { ChatCommandsPlugin.__f_KILLCOUNT_PATTERN = v; ChatCommandsPlugin.__f_KILLCOUNT_PATTERN_done = true; }
  static __f_TEAM_SIZES_done = false;
  static get TEAM_SIZES() {
    if (!ChatCommandsPlugin.__f_TEAM_SIZES_done) { ChatCommandsPlugin.__f_TEAM_SIZES_done = true; ChatCommandsPlugin.__f_TEAM_SIZES = "(?<teamsize>\\d+(?:\\+|-\\d+)? players?|Solo)"; }
    return ChatCommandsPlugin.__f_TEAM_SIZES;
  }
  static set TEAM_SIZES(v) { ChatCommandsPlugin.__f_TEAM_SIZES = v; ChatCommandsPlugin.__f_TEAM_SIZES_done = true; }
  static __f_RAIDS_PB_PATTERN_done = false;
  static get RAIDS_PB_PATTERN() {
    if (!ChatCommandsPlugin.__f_RAIDS_PB_PATTERN_done) { ChatCommandsPlugin.__f_RAIDS_PB_PATTERN_done = true; ChatCommandsPlugin.__f_RAIDS_PB_PATTERN = Pattern.compile((("<col=ef20ff>Congratulations - your raid is complete!</col><br>Team size: <col=ff0000>" + ChatCommandsPlugin.TEAM_SIZES) + "</col> Duration:</col> <col=ff0000>(?<pb>[0-9:]+(?:\\.[0-9]+)?)</col> \\(new personal best\\)</col>")); }
    return ChatCommandsPlugin.__f_RAIDS_PB_PATTERN;
  }
  static set RAIDS_PB_PATTERN(v) { ChatCommandsPlugin.__f_RAIDS_PB_PATTERN = v; ChatCommandsPlugin.__f_RAIDS_PB_PATTERN_done = true; }
  static __f_RAIDS_DURATION_PATTERN_done = false;
  static get RAIDS_DURATION_PATTERN() {
    if (!ChatCommandsPlugin.__f_RAIDS_DURATION_PATTERN_done) { ChatCommandsPlugin.__f_RAIDS_DURATION_PATTERN_done = true; ChatCommandsPlugin.__f_RAIDS_DURATION_PATTERN = Pattern.compile((("<col=ef20ff>Congratulations - your raid is complete!</col><br>Team size: <col=ff0000>" + ChatCommandsPlugin.TEAM_SIZES) + "</col> Duration:</col> <col=ff0000>[0-9:.]+</col> Personal best: </col><col=ff0000>(?<pb>[0-9:]+(?:\\.[0-9]+)?)</col>")); }
    return ChatCommandsPlugin.__f_RAIDS_DURATION_PATTERN;
  }
  static set RAIDS_DURATION_PATTERN(v) { ChatCommandsPlugin.__f_RAIDS_DURATION_PATTERN = v; ChatCommandsPlugin.__f_RAIDS_DURATION_PATTERN_done = true; }
  static __f_KILL_DURATION_PATTERN_done = false;
  static get KILL_DURATION_PATTERN() {
    if (!ChatCommandsPlugin.__f_KILL_DURATION_PATTERN_done) { ChatCommandsPlugin.__f_KILL_DURATION_PATTERN_done = true; ChatCommandsPlugin.__f_KILL_DURATION_PATTERN = Pattern.compile("(?i)(?:(?:Fight |Lap |Challenge |Corrupted challenge )?duration:|Subdued in|(?<!total )completion time:|The Fractured Archive: Total completion time:) (?:<col=[0-9a-f]{6}>|@.+?@)[0-9:.]+</col>\\. Personal best: (?:<col=ff0000>|@.+?@)?(?<pb>[0-9:]+(?:\\.[0-9]+)?)"); }
    return ChatCommandsPlugin.__f_KILL_DURATION_PATTERN;
  }
  static set KILL_DURATION_PATTERN(v) { ChatCommandsPlugin.__f_KILL_DURATION_PATTERN = v; ChatCommandsPlugin.__f_KILL_DURATION_PATTERN_done = true; }
  static __f_NEW_PB_PATTERN_done = false;
  static get NEW_PB_PATTERN() {
    if (!ChatCommandsPlugin.__f_NEW_PB_PATTERN_done) { ChatCommandsPlugin.__f_NEW_PB_PATTERN_done = true; ChatCommandsPlugin.__f_NEW_PB_PATTERN = Pattern.compile("(?i)(?:(?:Fight |Lap |Challenge |Corrupted challenge )?duration:|Subdued in|(?<!total )completion time:|The Fractured Archive: Total completion time:) (?:<col=[0-9a-f]{6}>|@.+?@)(?<pb>[0-9:]+(?:\\.[0-9]+)?)</col> \\(new personal best\\)"); }
    return ChatCommandsPlugin.__f_NEW_PB_PATTERN;
  }
  static set NEW_PB_PATTERN(v) { ChatCommandsPlugin.__f_NEW_PB_PATTERN = v; ChatCommandsPlugin.__f_NEW_PB_PATTERN_done = true; }
  static __f_DUEL_ARENA_WINS_PATTERN_done = false;
  static get DUEL_ARENA_WINS_PATTERN() {
    if (!ChatCommandsPlugin.__f_DUEL_ARENA_WINS_PATTERN_done) { ChatCommandsPlugin.__f_DUEL_ARENA_WINS_PATTERN_done = true; ChatCommandsPlugin.__f_DUEL_ARENA_WINS_PATTERN = Pattern.compile("You (were defeated|won)! You have(?: now)? won ([\\d,]+|one) duels?"); }
    return ChatCommandsPlugin.__f_DUEL_ARENA_WINS_PATTERN;
  }
  static set DUEL_ARENA_WINS_PATTERN(v) { ChatCommandsPlugin.__f_DUEL_ARENA_WINS_PATTERN = v; ChatCommandsPlugin.__f_DUEL_ARENA_WINS_PATTERN_done = true; }
  static __f_DUEL_ARENA_LOSSES_PATTERN_done = false;
  static get DUEL_ARENA_LOSSES_PATTERN() {
    if (!ChatCommandsPlugin.__f_DUEL_ARENA_LOSSES_PATTERN_done) { ChatCommandsPlugin.__f_DUEL_ARENA_LOSSES_PATTERN_done = true; ChatCommandsPlugin.__f_DUEL_ARENA_LOSSES_PATTERN = Pattern.compile("You have(?: now)? lost ([\\d,]+|one) duels?"); }
    return ChatCommandsPlugin.__f_DUEL_ARENA_LOSSES_PATTERN;
  }
  static set DUEL_ARENA_LOSSES_PATTERN(v) { ChatCommandsPlugin.__f_DUEL_ARENA_LOSSES_PATTERN = v; ChatCommandsPlugin.__f_DUEL_ARENA_LOSSES_PATTERN_done = true; }
  static __f_ADVENTURE_LOG_TITLE_PATTERN_done = false;
  static get ADVENTURE_LOG_TITLE_PATTERN() {
    if (!ChatCommandsPlugin.__f_ADVENTURE_LOG_TITLE_PATTERN_done) { ChatCommandsPlugin.__f_ADVENTURE_LOG_TITLE_PATTERN_done = true; ChatCommandsPlugin.__f_ADVENTURE_LOG_TITLE_PATTERN = Pattern.compile("The Exploits of (.+)"); }
    return ChatCommandsPlugin.__f_ADVENTURE_LOG_TITLE_PATTERN;
  }
  static set ADVENTURE_LOG_TITLE_PATTERN(v) { ChatCommandsPlugin.__f_ADVENTURE_LOG_TITLE_PATTERN = v; ChatCommandsPlugin.__f_ADVENTURE_LOG_TITLE_PATTERN_done = true; }
  static __f_ADVENTURE_LOG_PB_PATTERN_done = false;
  static get ADVENTURE_LOG_PB_PATTERN() {
    if (!ChatCommandsPlugin.__f_ADVENTURE_LOG_PB_PATTERN_done) { ChatCommandsPlugin.__f_ADVENTURE_LOG_PB_PATTERN_done = true; ChatCommandsPlugin.__f_ADVENTURE_LOG_PB_PATTERN = Pattern.compile((("Fastest (?:kill|run|Room time)(?: - \\(Team size: \\(?" + ChatCommandsPlugin.TEAM_SIZES) + "\\)\\)?)?: (?<time>[0-9:]+(?:\\.[0-9]+)?)")); }
    return ChatCommandsPlugin.__f_ADVENTURE_LOG_PB_PATTERN;
  }
  static set ADVENTURE_LOG_PB_PATTERN(v) { ChatCommandsPlugin.__f_ADVENTURE_LOG_PB_PATTERN = v; ChatCommandsPlugin.__f_ADVENTURE_LOG_PB_PATTERN_done = true; }
  static __f_HS_PB_PATTERN_done = false;
  static get HS_PB_PATTERN() {
    if (!ChatCommandsPlugin.__f_HS_PB_PATTERN_done) { ChatCommandsPlugin.__f_HS_PB_PATTERN_done = true; ChatCommandsPlugin.__f_HS_PB_PATTERN = Pattern.compile("Floor (?<floor>\\d) time: <col=ff0000>(?<floortime>[0-9:]+(?:\\.[0-9]+)?)</col>(?: \\(new personal best\\)|. Personal best: (?<floorpb>[0-9:]+(?:\\.[0-9]+)?))(?:<br>Overall time: <col=ff0000>(?<otime>[0-9:]+(?:\\.[0-9]+)?)</col>(?: \\(new personal best\\)|. Personal best: (?<opb>[0-9:]+(?:\\.[0-9]+)?)))?"); }
    return ChatCommandsPlugin.__f_HS_PB_PATTERN;
  }
  static set HS_PB_PATTERN(v) { ChatCommandsPlugin.__f_HS_PB_PATTERN = v; ChatCommandsPlugin.__f_HS_PB_PATTERN_done = true; }
  static __f_HS_KC_FLOOR_PATTERN_done = false;
  static get HS_KC_FLOOR_PATTERN() {
    if (!ChatCommandsPlugin.__f_HS_KC_FLOOR_PATTERN_done) { ChatCommandsPlugin.__f_HS_KC_FLOOR_PATTERN_done = true; ChatCommandsPlugin.__f_HS_KC_FLOOR_PATTERN = Pattern.compile("You have completed Floor (\\d) of the Hallowed Sepulchre! Total completions: <col=ff0000>([0-9,]+)</col>\\."); }
    return ChatCommandsPlugin.__f_HS_KC_FLOOR_PATTERN;
  }
  static set HS_KC_FLOOR_PATTERN(v) { ChatCommandsPlugin.__f_HS_KC_FLOOR_PATTERN = v; ChatCommandsPlugin.__f_HS_KC_FLOOR_PATTERN_done = true; }
  static __f_HS_KC_GHC_PATTERN_done = false;
  static get HS_KC_GHC_PATTERN() {
    if (!ChatCommandsPlugin.__f_HS_KC_GHC_PATTERN_done) { ChatCommandsPlugin.__f_HS_KC_GHC_PATTERN_done = true; ChatCommandsPlugin.__f_HS_KC_GHC_PATTERN = Pattern.compile("You have opened the Grand Hallowed Coffin <col=ff0000>([0-9,]+)</col> times?!"); }
    return ChatCommandsPlugin.__f_HS_KC_GHC_PATTERN;
  }
  static set HS_KC_GHC_PATTERN(v) { ChatCommandsPlugin.__f_HS_KC_GHC_PATTERN = v; ChatCommandsPlugin.__f_HS_KC_GHC_PATTERN_done = true; }
  static __f_COLLECTION_LOG_ITEM_PATTERN_done = false;
  static get COLLECTION_LOG_ITEM_PATTERN() {
    if (!ChatCommandsPlugin.__f_COLLECTION_LOG_ITEM_PATTERN_done) { ChatCommandsPlugin.__f_COLLECTION_LOG_ITEM_PATTERN_done = true; ChatCommandsPlugin.__f_COLLECTION_LOG_ITEM_PATTERN = Pattern.compile("New item added to your collection log: (.*)"); }
    return ChatCommandsPlugin.__f_COLLECTION_LOG_ITEM_PATTERN;
  }
  static set COLLECTION_LOG_ITEM_PATTERN(v) { ChatCommandsPlugin.__f_COLLECTION_LOG_ITEM_PATTERN = v; ChatCommandsPlugin.__f_COLLECTION_LOG_ITEM_PATTERN_done = true; }
  static __f_GUARDIANS_OF_THE_RIFT_PATTERN_done = false;
  static get GUARDIANS_OF_THE_RIFT_PATTERN() {
    if (!ChatCommandsPlugin.__f_GUARDIANS_OF_THE_RIFT_PATTERN_done) { ChatCommandsPlugin.__f_GUARDIANS_OF_THE_RIFT_PATTERN_done = true; ChatCommandsPlugin.__f_GUARDIANS_OF_THE_RIFT_PATTERN = Pattern.compile("Amount of Rifts you have closed: <col=ff0000>([0-9,]+)</col>\\.", Pattern.CASE_INSENSITIVE); }
    return ChatCommandsPlugin.__f_GUARDIANS_OF_THE_RIFT_PATTERN;
  }
  static set GUARDIANS_OF_THE_RIFT_PATTERN(v) { ChatCommandsPlugin.__f_GUARDIANS_OF_THE_RIFT_PATTERN = v; ChatCommandsPlugin.__f_GUARDIANS_OF_THE_RIFT_PATTERN_done = true; }
  static __f_HUNTER_RUMOUR_KC_PATTERN_done = false;
  static get HUNTER_RUMOUR_KC_PATTERN() {
    if (!ChatCommandsPlugin.__f_HUNTER_RUMOUR_KC_PATTERN_done) { ChatCommandsPlugin.__f_HUNTER_RUMOUR_KC_PATTERN_done = true; ChatCommandsPlugin.__f_HUNTER_RUMOUR_KC_PATTERN = Pattern.compile("You have completed @.+?@([0-9,]+)</col> rumours? for the Hunter Guild\\."); }
    return ChatCommandsPlugin.__f_HUNTER_RUMOUR_KC_PATTERN;
  }
  static set HUNTER_RUMOUR_KC_PATTERN(v) { ChatCommandsPlugin.__f_HUNTER_RUMOUR_KC_PATTERN = v; ChatCommandsPlugin.__f_HUNTER_RUMOUR_KC_PATTERN_done = true; }
  static __f_BIRD_EGG_OFFERING_PATTERN_done = false;
  static get BIRD_EGG_OFFERING_PATTERN() {
    if (!ChatCommandsPlugin.__f_BIRD_EGG_OFFERING_PATTERN_done) { ChatCommandsPlugin.__f_BIRD_EGG_OFFERING_PATTERN_done = true; ChatCommandsPlugin.__f_BIRD_EGG_OFFERING_PATTERN = Pattern.compile("You have made <col=ff0000>(?<kc>[\\d,]+|one)</col> offerings?\\."); }
    return ChatCommandsPlugin.__f_BIRD_EGG_OFFERING_PATTERN;
  }
  static set BIRD_EGG_OFFERING_PATTERN(v) { ChatCommandsPlugin.__f_BIRD_EGG_OFFERING_PATTERN = v; ChatCommandsPlugin.__f_BIRD_EGG_OFFERING_PATTERN_done = true; }
  static __f_CHEST_OPENING_PATTERN_done = false;
  static get CHEST_OPENING_PATTERN() {
    if (!ChatCommandsPlugin.__f_CHEST_OPENING_PATTERN_done) { ChatCommandsPlugin.__f_CHEST_OPENING_PATTERN_done = true; ChatCommandsPlugin.__f_CHEST_OPENING_PATTERN = Pattern.compile("You have (?<never>never )?opened (the )?(?<chest>crystal chest|Larran's big chest|Larran's small chest|Brimstone chest)( (?<kc>[\\d,]+ times|once))?\\."); }
    return ChatCommandsPlugin.__f_CHEST_OPENING_PATTERN;
  }
  static set CHEST_OPENING_PATTERN(v) { ChatCommandsPlugin.__f_CHEST_OPENING_PATTERN = v; ChatCommandsPlugin.__f_CHEST_OPENING_PATTERN_done = true; }
  static __f_TOTAL_LEVEL_COMMAND_STRING_done = false;
  static get TOTAL_LEVEL_COMMAND_STRING() {
    if (!ChatCommandsPlugin.__f_TOTAL_LEVEL_COMMAND_STRING_done) { ChatCommandsPlugin.__f_TOTAL_LEVEL_COMMAND_STRING_done = true; ChatCommandsPlugin.__f_TOTAL_LEVEL_COMMAND_STRING = "!total"; }
    return ChatCommandsPlugin.__f_TOTAL_LEVEL_COMMAND_STRING;
  }
  static set TOTAL_LEVEL_COMMAND_STRING(v) { ChatCommandsPlugin.__f_TOTAL_LEVEL_COMMAND_STRING = v; ChatCommandsPlugin.__f_TOTAL_LEVEL_COMMAND_STRING_done = true; }
  static __f_PRICE_COMMAND_STRING_done = false;
  static get PRICE_COMMAND_STRING() {
    if (!ChatCommandsPlugin.__f_PRICE_COMMAND_STRING_done) { ChatCommandsPlugin.__f_PRICE_COMMAND_STRING_done = true; ChatCommandsPlugin.__f_PRICE_COMMAND_STRING = "!price"; }
    return ChatCommandsPlugin.__f_PRICE_COMMAND_STRING;
  }
  static set PRICE_COMMAND_STRING(v) { ChatCommandsPlugin.__f_PRICE_COMMAND_STRING = v; ChatCommandsPlugin.__f_PRICE_COMMAND_STRING_done = true; }
  static __f_LEVEL_COMMAND_STRING_done = false;
  static get LEVEL_COMMAND_STRING() {
    if (!ChatCommandsPlugin.__f_LEVEL_COMMAND_STRING_done) { ChatCommandsPlugin.__f_LEVEL_COMMAND_STRING_done = true; ChatCommandsPlugin.__f_LEVEL_COMMAND_STRING = "!lvl"; }
    return ChatCommandsPlugin.__f_LEVEL_COMMAND_STRING;
  }
  static set LEVEL_COMMAND_STRING(v) { ChatCommandsPlugin.__f_LEVEL_COMMAND_STRING = v; ChatCommandsPlugin.__f_LEVEL_COMMAND_STRING_done = true; }
  static __f_BOUNTY_HUNTER_HUNTER_COMMAND_done = false;
  static get BOUNTY_HUNTER_HUNTER_COMMAND() {
    if (!ChatCommandsPlugin.__f_BOUNTY_HUNTER_HUNTER_COMMAND_done) { ChatCommandsPlugin.__f_BOUNTY_HUNTER_HUNTER_COMMAND_done = true; ChatCommandsPlugin.__f_BOUNTY_HUNTER_HUNTER_COMMAND = "!bh"; }
    return ChatCommandsPlugin.__f_BOUNTY_HUNTER_HUNTER_COMMAND;
  }
  static set BOUNTY_HUNTER_HUNTER_COMMAND(v) { ChatCommandsPlugin.__f_BOUNTY_HUNTER_HUNTER_COMMAND = v; ChatCommandsPlugin.__f_BOUNTY_HUNTER_HUNTER_COMMAND_done = true; }
  static __f_BOUNTY_HUNTER_ROGUE_COMMAND_done = false;
  static get BOUNTY_HUNTER_ROGUE_COMMAND() {
    if (!ChatCommandsPlugin.__f_BOUNTY_HUNTER_ROGUE_COMMAND_done) { ChatCommandsPlugin.__f_BOUNTY_HUNTER_ROGUE_COMMAND_done = true; ChatCommandsPlugin.__f_BOUNTY_HUNTER_ROGUE_COMMAND = "!bhrogue"; }
    return ChatCommandsPlugin.__f_BOUNTY_HUNTER_ROGUE_COMMAND;
  }
  static set BOUNTY_HUNTER_ROGUE_COMMAND(v) { ChatCommandsPlugin.__f_BOUNTY_HUNTER_ROGUE_COMMAND = v; ChatCommandsPlugin.__f_BOUNTY_HUNTER_ROGUE_COMMAND_done = true; }
  static __f_CLUES_COMMAND_STRING_done = false;
  static get CLUES_COMMAND_STRING() {
    if (!ChatCommandsPlugin.__f_CLUES_COMMAND_STRING_done) { ChatCommandsPlugin.__f_CLUES_COMMAND_STRING_done = true; ChatCommandsPlugin.__f_CLUES_COMMAND_STRING = "!clues"; }
    return ChatCommandsPlugin.__f_CLUES_COMMAND_STRING;
  }
  static set CLUES_COMMAND_STRING(v) { ChatCommandsPlugin.__f_CLUES_COMMAND_STRING = v; ChatCommandsPlugin.__f_CLUES_COMMAND_STRING_done = true; }
  static __f_LAST_MAN_STANDING_COMMAND_done = false;
  static get LAST_MAN_STANDING_COMMAND() {
    if (!ChatCommandsPlugin.__f_LAST_MAN_STANDING_COMMAND_done) { ChatCommandsPlugin.__f_LAST_MAN_STANDING_COMMAND_done = true; ChatCommandsPlugin.__f_LAST_MAN_STANDING_COMMAND = "!lms"; }
    return ChatCommandsPlugin.__f_LAST_MAN_STANDING_COMMAND;
  }
  static set LAST_MAN_STANDING_COMMAND(v) { ChatCommandsPlugin.__f_LAST_MAN_STANDING_COMMAND = v; ChatCommandsPlugin.__f_LAST_MAN_STANDING_COMMAND_done = true; }
  static __f_KILLCOUNT_COMMAND_STRING_done = false;
  static get KILLCOUNT_COMMAND_STRING() {
    if (!ChatCommandsPlugin.__f_KILLCOUNT_COMMAND_STRING_done) { ChatCommandsPlugin.__f_KILLCOUNT_COMMAND_STRING_done = true; ChatCommandsPlugin.__f_KILLCOUNT_COMMAND_STRING = "!kc"; }
    return ChatCommandsPlugin.__f_KILLCOUNT_COMMAND_STRING;
  }
  static set KILLCOUNT_COMMAND_STRING(v) { ChatCommandsPlugin.__f_KILLCOUNT_COMMAND_STRING = v; ChatCommandsPlugin.__f_KILLCOUNT_COMMAND_STRING_done = true; }
  static __f_CMB_COMMAND_STRING_done = false;
  static get CMB_COMMAND_STRING() {
    if (!ChatCommandsPlugin.__f_CMB_COMMAND_STRING_done) { ChatCommandsPlugin.__f_CMB_COMMAND_STRING_done = true; ChatCommandsPlugin.__f_CMB_COMMAND_STRING = "!cmb"; }
    return ChatCommandsPlugin.__f_CMB_COMMAND_STRING;
  }
  static set CMB_COMMAND_STRING(v) { ChatCommandsPlugin.__f_CMB_COMMAND_STRING = v; ChatCommandsPlugin.__f_CMB_COMMAND_STRING_done = true; }
  static __f_QP_COMMAND_STRING_done = false;
  static get QP_COMMAND_STRING() {
    if (!ChatCommandsPlugin.__f_QP_COMMAND_STRING_done) { ChatCommandsPlugin.__f_QP_COMMAND_STRING_done = true; ChatCommandsPlugin.__f_QP_COMMAND_STRING = "!qp"; }
    return ChatCommandsPlugin.__f_QP_COMMAND_STRING;
  }
  static set QP_COMMAND_STRING(v) { ChatCommandsPlugin.__f_QP_COMMAND_STRING = v; ChatCommandsPlugin.__f_QP_COMMAND_STRING_done = true; }
  static __f_PB_COMMAND_done = false;
  static get PB_COMMAND() {
    if (!ChatCommandsPlugin.__f_PB_COMMAND_done) { ChatCommandsPlugin.__f_PB_COMMAND_done = true; ChatCommandsPlugin.__f_PB_COMMAND = "!pb"; }
    return ChatCommandsPlugin.__f_PB_COMMAND;
  }
  static set PB_COMMAND(v) { ChatCommandsPlugin.__f_PB_COMMAND = v; ChatCommandsPlugin.__f_PB_COMMAND_done = true; }
  static __f_GC_COMMAND_STRING_done = false;
  static get GC_COMMAND_STRING() {
    if (!ChatCommandsPlugin.__f_GC_COMMAND_STRING_done) { ChatCommandsPlugin.__f_GC_COMMAND_STRING_done = true; ChatCommandsPlugin.__f_GC_COMMAND_STRING = "!gc"; }
    return ChatCommandsPlugin.__f_GC_COMMAND_STRING;
  }
  static set GC_COMMAND_STRING(v) { ChatCommandsPlugin.__f_GC_COMMAND_STRING = v; ChatCommandsPlugin.__f_GC_COMMAND_STRING_done = true; }
  static __f_DUEL_ARENA_COMMAND_done = false;
  static get DUEL_ARENA_COMMAND() {
    if (!ChatCommandsPlugin.__f_DUEL_ARENA_COMMAND_done) { ChatCommandsPlugin.__f_DUEL_ARENA_COMMAND_done = true; ChatCommandsPlugin.__f_DUEL_ARENA_COMMAND = "!duels"; }
    return ChatCommandsPlugin.__f_DUEL_ARENA_COMMAND;
  }
  static set DUEL_ARENA_COMMAND(v) { ChatCommandsPlugin.__f_DUEL_ARENA_COMMAND = v; ChatCommandsPlugin.__f_DUEL_ARENA_COMMAND_done = true; }
  static __f_LEAGUE_POINTS_COMMAND_done = false;
  static get LEAGUE_POINTS_COMMAND() {
    if (!ChatCommandsPlugin.__f_LEAGUE_POINTS_COMMAND_done) { ChatCommandsPlugin.__f_LEAGUE_POINTS_COMMAND_done = true; ChatCommandsPlugin.__f_LEAGUE_POINTS_COMMAND = "!lp"; }
    return ChatCommandsPlugin.__f_LEAGUE_POINTS_COMMAND;
  }
  static set LEAGUE_POINTS_COMMAND(v) { ChatCommandsPlugin.__f_LEAGUE_POINTS_COMMAND = v; ChatCommandsPlugin.__f_LEAGUE_POINTS_COMMAND_done = true; }
  static __f_SOUL_WARS_ZEAL_COMMAND_done = false;
  static get SOUL_WARS_ZEAL_COMMAND() {
    if (!ChatCommandsPlugin.__f_SOUL_WARS_ZEAL_COMMAND_done) { ChatCommandsPlugin.__f_SOUL_WARS_ZEAL_COMMAND_done = true; ChatCommandsPlugin.__f_SOUL_WARS_ZEAL_COMMAND = "!sw"; }
    return ChatCommandsPlugin.__f_SOUL_WARS_ZEAL_COMMAND;
  }
  static set SOUL_WARS_ZEAL_COMMAND(v) { ChatCommandsPlugin.__f_SOUL_WARS_ZEAL_COMMAND = v; ChatCommandsPlugin.__f_SOUL_WARS_ZEAL_COMMAND_done = true; }
  static __f_PET_LIST_COMMAND_done = false;
  static get PET_LIST_COMMAND() {
    if (!ChatCommandsPlugin.__f_PET_LIST_COMMAND_done) { ChatCommandsPlugin.__f_PET_LIST_COMMAND_done = true; ChatCommandsPlugin.__f_PET_LIST_COMMAND = "!pets"; }
    return ChatCommandsPlugin.__f_PET_LIST_COMMAND;
  }
  static set PET_LIST_COMMAND(v) { ChatCommandsPlugin.__f_PET_LIST_COMMAND = v; ChatCommandsPlugin.__f_PET_LIST_COMMAND_done = true; }
  static __f_CA_COMMAND_done = false;
  static get CA_COMMAND() {
    if (!ChatCommandsPlugin.__f_CA_COMMAND_done) { ChatCommandsPlugin.__f_CA_COMMAND_done = true; ChatCommandsPlugin.__f_CA_COMMAND = "!ca"; }
    return ChatCommandsPlugin.__f_CA_COMMAND;
  }
  static set CA_COMMAND(v) { ChatCommandsPlugin.__f_CA_COMMAND = v; ChatCommandsPlugin.__f_CA_COMMAND_done = true; }
  static __f_CLOG_COMMAND_done = false;
  static get CLOG_COMMAND() {
    if (!ChatCommandsPlugin.__f_CLOG_COMMAND_done) { ChatCommandsPlugin.__f_CLOG_COMMAND_done = true; ChatCommandsPlugin.__f_CLOG_COMMAND = "!clog"; }
    return ChatCommandsPlugin.__f_CLOG_COMMAND;
  }
  static set CLOG_COMMAND(v) { ChatCommandsPlugin.__f_CLOG_COMMAND = v; ChatCommandsPlugin.__f_CLOG_COMMAND_done = true; }
  static __f_COL_LOG_ENTRY_HEADER_TITLE_INDEX_done = false;
  static get COL_LOG_ENTRY_HEADER_TITLE_INDEX() {
    if (!ChatCommandsPlugin.__f_COL_LOG_ENTRY_HEADER_TITLE_INDEX_done) { ChatCommandsPlugin.__f_COL_LOG_ENTRY_HEADER_TITLE_INDEX_done = true; ChatCommandsPlugin.__f_COL_LOG_ENTRY_HEADER_TITLE_INDEX = 0; }
    return ChatCommandsPlugin.__f_COL_LOG_ENTRY_HEADER_TITLE_INDEX;
  }
  static set COL_LOG_ENTRY_HEADER_TITLE_INDEX(v) { ChatCommandsPlugin.__f_COL_LOG_ENTRY_HEADER_TITLE_INDEX = v; ChatCommandsPlugin.__f_COL_LOG_ENTRY_HEADER_TITLE_INDEX_done = true; }
  static __f_KILLCOUNT_RENAMES_done = false;
  static get KILLCOUNT_RENAMES() {
    if (!ChatCommandsPlugin.__f_KILLCOUNT_RENAMES_done) { ChatCommandsPlugin.__f_KILLCOUNT_RENAMES_done = true; ChatCommandsPlugin.__f_KILLCOUNT_RENAMES = ImmutableMap.of_("Barrows chest", "Barrows Chests"); }
    return ChatCommandsPlugin.__f_KILLCOUNT_RENAMES;
  }
  static set KILLCOUNT_RENAMES(v) { ChatCommandsPlugin.__f_KILLCOUNT_RENAMES = v; ChatCommandsPlugin.__f_KILLCOUNT_RENAMES_done = true; }
  bossLogLoaded;
  advLogLoaded;
  scrollInterfaceLoaded;
  pohOwner;
  hiscoreEndpoint;
  lastBossKill;
  lastBossTime = (-1);
  lastPb = (-1);
  lastTeamSize;
  petsIconIdx = (-1);
  pets = 0;
  client;
  clientThread;
  config;
  configManager;
  itemManager;
  chatCommandManager;
  executor;
  keyManager;
  chatKeyboardListener;
  hiscoreClient;
  chatClient;
  runeLiteConfig;
  gson;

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
    config: { type: "ChatCommandsConfig", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    chatCommandManager: { type: "ChatCommandManager", anns: ["Inject"], ctor: () => ChatCommandManager },
    executor: { type: "ScheduledExecutorService", anns: ["Inject"] },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
    chatKeyboardListener: { type: "ChatKeyboardListener", anns: ["Inject"], ctor: () => ChatKeyboardListener },
    hiscoreClient: { type: "HiscoreClient", anns: ["Inject"], ctor: () => HiscoreClient },
    chatClient: { type: "ChatClient", anns: ["Inject"], ctor: () => ChatClient },
    runeLiteConfig: { type: "RuneLiteConfig", anns: ["Inject"] },
    gson: { type: "Gson", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatCommandsPlugin.__clinitDone) return;
    ChatCommandsPlugin.__clinitDone = true;
  }

  startUp() {
    this.keyManager.registerKeyListener(this.chatKeyboardListener);
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.TOTAL_LEVEL_COMMAND_STRING, __mref(this, "playerSkillLookup"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.CMB_COMMAND_STRING, __mref(this, "combatLevelLookup"));
    this.chatCommandManager.registerCommand(ChatCommandsPlugin.PRICE_COMMAND_STRING, __mref(this, "itemPriceLookup"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.LEVEL_COMMAND_STRING, __mref(this, "playerSkillLookup"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.BOUNTY_HUNTER_HUNTER_COMMAND, __mref(this, "bountyHunterHunterLookup"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.BOUNTY_HUNTER_ROGUE_COMMAND, __mref(this, "bountyHunterRogueLookup"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.CLUES_COMMAND_STRING, __mref(this, "clueLookup"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.LAST_MAN_STANDING_COMMAND, __mref(this, "lastManStandingLookup"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.LEAGUE_POINTS_COMMAND, __mref(this, "leaguePointsLookup"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.KILLCOUNT_COMMAND_STRING, __mref(this, "killCountLookup"), __mref(this, "killCountSubmit"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.QP_COMMAND_STRING, __mref(this, "questPointsLookup"), __mref(this, "questPointsSubmit"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.PB_COMMAND, __mref(this, "personalBestLookup"), __mref(this, "personalBestSubmit"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.GC_COMMAND_STRING, __mref(this, "gambleCountLookup"), __mref(this, "gambleCountSubmit"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.DUEL_ARENA_COMMAND, __mref(this, "duelArenaLookup"), __mref(this, "duelArenaSubmit"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.SOUL_WARS_ZEAL_COMMAND, __mref(this, "soulWarsZealLookup"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.PET_LIST_COMMAND, __mref(this, "petListLookup"), __mref(this, "petListSubmit"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.CA_COMMAND, __mref(this, "caLookup"), __mref(this, "caSubmit"));
    this.chatCommandManager.registerCommandAsync(ChatCommandsPlugin.CLOG_COMMAND, __mref(this, "clogLookup"), __mref(this, "clogSubmit"));
    this.clientThread.invoke(() => {
      if ((this.client.getGameState().getState() >= GameState.LOGIN_SCREEN.getState()))
      {
        if ((this.petsIconIdx == (-1)))
        {
          this.loadPets();
        }
      }
});
  }

  shutDown() {
    (this.pets = null);
    (this.lastBossKill = null);
    (this.lastBossTime = (-1));
    this.keyManager.unregisterKeyListener(this.chatKeyboardListener);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.TOTAL_LEVEL_COMMAND_STRING);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.CMB_COMMAND_STRING);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.PRICE_COMMAND_STRING);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.LEVEL_COMMAND_STRING);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.BOUNTY_HUNTER_HUNTER_COMMAND);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.BOUNTY_HUNTER_ROGUE_COMMAND);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.CLUES_COMMAND_STRING);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.LAST_MAN_STANDING_COMMAND);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.LEAGUE_POINTS_COMMAND);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.KILLCOUNT_COMMAND_STRING);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.QP_COMMAND_STRING);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.PB_COMMAND);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.GC_COMMAND_STRING);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.DUEL_ARENA_COMMAND);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.SOUL_WARS_ZEAL_COMMAND);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.PET_LIST_COMMAND);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.CA_COMMAND);
    this.chatCommandManager.unregisterCommand(ChatCommandsPlugin.CLOG_COMMAND);
  }

  provideConfig(configManager) {
    return configManager.getConfig((ChatCommandsConfig).class);
  }

  setKc(boss, killcount) {
    this.configManager.setRSProfileConfiguration("killcount", boss.toLowerCase(), killcount);
  }

  unsetKc(boss) {
    this.configManager.unsetRSProfileConfiguration("killcount", boss.toLowerCase());
  }

  getKc(boss) {
    let killCount = this.configManager.getRSProfileConfiguration("killcount", boss.toLowerCase(), (int_).class);
    return ((killCount == null) ? 0 : killCount);
  }

  setPb(boss, seconds) {
    this.configManager.setRSProfileConfiguration("personalbest", boss.toLowerCase(), seconds);
  }

  unsetPb(boss) {
    this.configManager.unsetRSProfileConfiguration("personalbest", boss.toLowerCase());
  }

  getPb(boss) {
    let personalBest = this.configManager.getRSProfileConfiguration("personalbest", boss.toLowerCase(), (double_).class);
    return ((personalBest == null) ? 0 : personalBest);
  }

  loadPets() {
    (this.petsIconIdx == (-1));
    let petsEnum = this.client.getEnum(EnumID.PETS);
    (this.pets = new Int32Array(petsEnum.size()));
    for (let i = 0; (i < petsEnum.size()); (i++))
    {
      (this.pets[i] = petsEnum.getIntValue(i));
    }
    let modIcons = this.client.getModIcons();
    (modIcons != null);
    let newModIcons = Arrays.copyOf(modIcons, (modIcons.length + this.pets.length));
    (this.petsIconIdx = modIcons.length);
    this.client.setModIcons(newModIcons);
    for (let i = 0; (i < this.pets.length); (i++))
    {
      let petId = this.pets[i];
      let abi = this.itemManager.getImage(petId);
      let idx = (this.petsIconIdx + i);
      abi.onLoaded(() => {
        let image = ImageUtil.resizeImage(abi, 18, 16);
        let sprite = ImageUtil.getImageIndexedSprite(image, this.client);
        (this.client.getModIcons()[idx] = sprite);
});
    }
  }

  setPetList(petList) {
    if ((petList == null))
    {
      return;
    }
    this.configManager.setRSProfileConfiguration("chatcommands", "pets2", this.gson.toJson(petList));
    this.configManager.unsetRSProfileConfiguration("chatcommands", "pets");
  }

  getPetListOld() {
    let petListJson = this.configManager.getRSProfileConfiguration("chatcommands", "pets", (String).class);
    let petList;
    try {
      (petList = this.gson.fromJson(petListJson, new TypeToken().getType()));
    }
    catch (ex)
    {
      return Collections.emptyList();
    }
    return ((petList != null) ? petList : Collections.emptyList());
  }

  getPetList() {
    let old = this.getPetListOld();
    if ((!__isEmpty(old)))
    {
      let l = old.stream().map(__mref(Pet, "getIconID")).collect(Collectors.toList());
      this.setPetList(l);
      return l;
    }
    let petListJson = this.configManager.getRSProfileConfiguration("chatcommands", "pets2", (String).class);
    let petList;
    try {
      (petList = this.gson.fromJson(petListJson, new TypeToken().getType()));
    }
    catch (ex)
    {
      return Collections.emptyList();
    }
    return ((petList != null) ? petList : Collections.emptyList());
  }

  onChatMessage(chatMessage) {
    if (((((chatMessage.getType() != ChatMessageType.TRADE) && (chatMessage.getType() != ChatMessageType.GAMEMESSAGE)) && (chatMessage.getType() != ChatMessageType.SPAM)) && (chatMessage.getType() != ChatMessageType.FRIENDSCHATNOTIFICATION)))
    {
      return;
    }
    let message = chatMessage.getMessage();
    let matcher = ChatCommandsPlugin.KILLCOUNT_PATTERN.matcher(message);
    if (matcher.find())
    {
      let boss = matcher.group("boss");
      let kc = Integer.parseInt(matcher.group("kc").replace(",", ""));
      let pre = matcher.group("pre");
      let post = matcher.group("post");
      if ((Strings.isNullOrEmpty(pre) && Strings.isNullOrEmpty(post)))
      {
        this.unsetKc(boss);
        return;
      }
      let renamedBoss = ChatCommandsPlugin.KILLCOUNT_RENAMES.getOrDefault(boss, boss).replace(":", "");
      if ((boss != renamedBoss))
      {
        this.unsetKc(boss);
        this.unsetPb(boss);
        this.unsetKc(boss.replace(":", "."));
        this.unsetPb(boss.replace(":", "."));
        this.unsetKc("Theatre of Blood Story Mode");
        this.unsetPb("Theatre of Blood Story Mode");
      }
      this.setKc(renamedBoss, kc);
      if ((this.lastPb > (-1)))
      {
        ChatCommandsPlugin.log.debug("Got out-of-order personal best for {}: {}", renamedBoss, this.lastPb);
        if (renamedBoss.contains("Theatre of Blood"))
        {
          let tobTeamSize = tobTeamSize();
          (this.lastTeamSize = ((tobTeamSize == 1) ? "Solo" : (tobTeamSize + " players")));
        }
        else
        if (renamedBoss.contains("Tombs of Amascut"))
        {
          let toaTeamSize = toaTeamSize();
          (this.lastTeamSize = ((toaTeamSize == 1) ? "Solo" : (toaTeamSize + " players")));
        }
        let pb = this.getPb(renamedBoss);
        if ((((this.lastTeamSize == null) || (pb == 0)) || (this.lastPb < pb)))
        {
          ChatCommandsPlugin.log.debug("Setting overall pb (old: {})", pb);
          this.setPb(renamedBoss, this.lastPb);
        }
        if ((this.lastTeamSize != null))
        {
          ChatCommandsPlugin.log.debug("Setting team size pb: {}", this.lastTeamSize);
          this.setPb(((renamedBoss + " ") + this.lastTeamSize), this.lastPb);
        }
        (this.lastPb = (-1));
        (this.lastTeamSize = null);
      }
      else
      {
        (this.lastBossKill = renamedBoss);
        (this.lastBossTime = this.client.getTickCount());
      }
      return;
    }
    (matcher = ChatCommandsPlugin.DUEL_ARENA_WINS_PATTERN.matcher(message));
    if (matcher.find())
    {
      let oldWins = this.getKc("Duel Arena Wins");
      let wins = (__eq(matcher.group(2), "one") ? 1 : Integer.parseInt(matcher.group(2).replace(",", "")));
      let result = matcher.group(1);
      let winningStreak = this.getKc("Duel Arena Win Streak");
      let losingStreak = this.getKc("Duel Arena Lose Streak");
      if ((__eq(result, "won") && (wins > oldWins)))
      {
        (losingStreak = 0);
        (winningStreak += 1);
      }
      else
      if (__eq(result, "were defeated"))
      {
        (losingStreak += 1);
        (winningStreak = 0);
      }
      else
      {
        ChatCommandsPlugin.log.warn("unrecognized duel streak chat message: {}", message);
      }
      this.setKc("Duel Arena Wins", wins);
      this.setKc("Duel Arena Win Streak", winningStreak);
      this.setKc("Duel Arena Lose Streak", losingStreak);
    }
    (matcher = ChatCommandsPlugin.DUEL_ARENA_LOSSES_PATTERN.matcher(message));
    if (matcher.find())
    {
      let losses = (__eq(matcher.group(1), "one") ? 1 : Integer.parseInt(matcher.group(1).replace(",", "")));
      this.setKc("Duel Arena Losses", losses);
    }
    (matcher = ChatCommandsPlugin.KILL_DURATION_PATTERN.matcher(message));
    if (matcher.find())
    {
      this.matchPb(matcher);
    }
    (matcher = ChatCommandsPlugin.NEW_PB_PATTERN.matcher(message));
    if (matcher.find())
    {
      this.matchPb(matcher);
    }
    (matcher = ChatCommandsPlugin.RAIDS_PB_PATTERN.matcher(message));
    if (matcher.find())
    {
      this.matchPb(matcher);
    }
    (matcher = ChatCommandsPlugin.RAIDS_DURATION_PATTERN.matcher(message));
    if (matcher.find())
    {
      this.matchPb(matcher);
    }
    (matcher = ChatCommandsPlugin.HS_PB_PATTERN.matcher(message));
    if (matcher.find())
    {
      let floor = Integer.parseInt(matcher.group("floor"));
      let floortime = matcher.group("floortime");
      let floorpb = matcher.group("floorpb");
      let otime = matcher.group("otime");
      let opb = matcher.group("opb");
      let pb = MoreObjects.firstNonNull(floorpb, floortime);
      this.setPb(("Hallowed Sepulchre Floor " + floor), ChatCommandsPlugin.timeStringToSeconds(pb));
      if ((otime != null))
      {
        (pb = MoreObjects.firstNonNull(opb, otime));
        this.setPb("Hallowed Sepulchre", ChatCommandsPlugin.timeStringToSeconds(pb));
      }
    }
    (matcher = ChatCommandsPlugin.HS_KC_FLOOR_PATTERN.matcher(message));
    if (matcher.find())
    {
      let floor = Integer.parseInt(matcher.group(1));
      let kc = Integer.parseInt(matcher.group(2).replace(",", ""));
      this.setKc(("Hallowed Sepulchre Floor " + floor), kc);
    }
    (matcher = ChatCommandsPlugin.HS_KC_GHC_PATTERN.matcher(message));
    if (matcher.find())
    {
      let kc = Integer.parseInt(matcher.group(1).replace(",", ""));
      this.setKc("Hallowed Sepulchre", kc);
    }
    (matcher = ChatCommandsPlugin.HUNTER_RUMOUR_KC_PATTERN.matcher(message));
    if (matcher.find())
    {
      let kc = Integer.parseInt(matcher.group(1).replace(",", ""));
      this.setKc("Hunter Rumours", kc);
    }
    if (((this.lastBossKill != null) && (this.lastBossTime != this.client.getTickCount())))
    {
      (this.lastBossKill = null);
      (this.lastBossTime = (-1));
    }
    (matcher = ChatCommandsPlugin.COLLECTION_LOG_ITEM_PATTERN.matcher(message));
    if (matcher.find())
    {
      let item = matcher.group(1);
      let petId = this.findPet(item);
      if ((petId != (-1)))
      {
        let petList = new ArrayList(this.getPetList());
        if ((!petList.contains(petId)))
        {
          ChatCommandsPlugin.log.debug("New pet added: {}/{}", item, petId);
          petList.add(petId);
          this.setPetList(petList);
        }
      }
    }
    (matcher = ChatCommandsPlugin.GUARDIANS_OF_THE_RIFT_PATTERN.matcher(message));
    if (matcher.find())
    {
      let kc = Integer.parseInt(matcher.group(1).replace(",", ""));
      this.setKc("Guardians of the Rift", kc);
    }
    (matcher = ChatCommandsPlugin.BIRD_EGG_OFFERING_PATTERN.matcher(message));
    if (matcher.find())
    {
      let kcString = matcher.group("kc");
      let kc = (__eq(kcString, "one") ? 1 : Integer.parseInt(kcString.replace(",", "")));
      this.setKc("Bird's egg offerings", kc);
    }
    (matcher = ChatCommandsPlugin.CHEST_OPENING_PATTERN.matcher(message));
    if (matcher.find())
    {
      let kc;
      if ((matcher.group("never") != null))
      {
        (kc = 0);
      }
      else
      {
        let kcString = matcher.group("kc");
        (kc = (__eq(kcString, "once") ? 1 : Integer.parseInt(kcString.split(" ")[0].replace(",", ""))));
      }
      let chest = matcher.group("chest");
      this.setKc(chest, kc);
    }
  }

  static timeStringToSeconds(timeString) {
    ChatCommandsPlugin.__clinit();
    let s = timeString.split(":");
    if ((s.length == 2))
    {
      return ((Integer.parseInt(s[0]) * 60) + Double.parseDouble(s[1]));
    }
    else
    if ((s.length == 3))
    {
      return ((((Integer.parseInt(s[0]) * 60) * 60) + (Integer.parseInt(s[1]) * 60)) + Double.parseDouble(s[2]));
    }
    return Double.parseDouble(timeString);
  }

  readAdventureLogOwner(...__args) {
    if (__args.length === 0) {
      return this.readAdventureLogOwner$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.readAdventureLogOwner$1(...__args);
    }
  }

  readAdventureLogOwner$0() {
    let owner = this.readAdventureLogOwner(InterfaceID.MenuNew.TITLE);
    return ((owner != null) ? owner : this.readAdventureLogOwner(InterfaceID.Menu.LJ_LAYER2));
  }

  readAdventureLogOwner$1(componentId) {
    let container = this.client.getWidget(componentId);
    if ((container == null))
    {
      return null;
    }
    let own = ChatCommandsPlugin.matchAdventureLogOwner(container.getText());
    if ((own != null))
    {
      return own;
    }
    let children = container.getChildren();
    if ((children == null))
    {
      return null;
    }
    for (const child of children)
    {
      if ((child == null))
      {
        continue;
      }
      let found = ChatCommandsPlugin.matchAdventureLogOwner(child.getText());
      if ((found != null))
      {
        return found;
      }
    }
    return null;
  }

  static matchAdventureLogOwner(text) {
    ChatCommandsPlugin.__clinit();
    if ((text == null))
    {
      return null;
    }
    let matcher = ChatCommandsPlugin.ADVENTURE_LOG_TITLE_PATTERN.matcher(Text.removeTags(text));
    return (matcher.find() ? matcher.group(1) : null);
  }

  static secondsToTimeString(seconds) {
    ChatCommandsPlugin.__clinit();
    let hours = (((Math.trunc(Math.floor(seconds) / 3600))) | 0);
    let minutes = (((Math.floor((Math.trunc(seconds / 60))) % 60)) | 0);
    (seconds = (seconds % 60));
    let timeString = ((hours > 0) ? String.format("%d:%02d:", hours, minutes) : String.format("%d:", minutes));
    return (timeString + ((Math.floor(seconds) == seconds) ? String.format("%02d", ((seconds) | 0)) : String.format("%05.2f", seconds)));
  }

  matchPb(matcher) {
    let seconds = ChatCommandsPlugin.timeStringToSeconds(matcher.group("pb"));
    if ((this.lastBossKill != null))
    {
      ChatCommandsPlugin.log.debug("Got personal best for {}: {}", this.lastBossKill, seconds);
      this.setPb(this.lastBossKill, seconds);
      (this.lastPb = (-1));
      (this.lastTeamSize = null);
    }
    else
    {
      (this.lastPb = seconds);
      try {
        (this.lastTeamSize = matcher.group("teamsize"));
      }
      catch (ex)
      {
        (this.lastTeamSize = null);
      }
    }
  }

  onGameTick(event) {
    if ((this.client.getLocalPlayer() == null))
    {
      return;
    }
    if (this.advLogLoaded)
    {
      (this.advLogLoaded = false);
      let owner = this.readAdventureLogOwner();
      if ((owner != null))
      {
        (this.pohOwner = owner);
      }
    }
    if ((this.bossLogLoaded && ((this.pohOwner == null) || __eq(this.pohOwner, this.client.getLocalPlayer().getName()))))
    {
      (this.bossLogLoaded = false);
      let title = this.client.getWidget(InterfaceID.KillLog.INTERFACE_TITLE);
      let bossMonster = this.client.getWidget(InterfaceID.KillLog.NAME);
      let bossKills = this.client.getWidget(InterfaceID.KillLog.KILL);
      if (((((title == null) || (bossMonster == null)) || (bossKills == null)) || (!__eq("Boss Kill Log", title.getText()))))
      {
        return;
      }
      let bossChildren = bossMonster.getChildren();
      let killsChildren = bossKills.getChildren();
      for (let i = 0; (i < bossChildren.length); (i++))
      {
        let boss = bossChildren[i];
        let kill = killsChildren[i];
        let bossName = boss.getText().replace(":", "");
        let kc = Integer.parseInt(kill.getText().replace(",", ""));
        if ((kc != this.getKc(ChatCommandsPlugin.longBossName(bossName))))
        {
          this.setKc(ChatCommandsPlugin.longBossName(bossName), kc);
        }
      }
    }
    if (this.scrollInterfaceLoaded)
    {
      (this.scrollInterfaceLoaded = false);
      if (__eq(this.client.getLocalPlayer().getName(), this.pohOwner))
      {
        let parent = this.client.getWidget(InterfaceID.Journalscroll.TEXTLAYER);
        let children = parent.getStaticChildren();
        let text = Arrays.stream(children).map(__mref(Widget, "getText")).map(__mref(Text, "removeTags")).toArray(__mref(String, "new"));
        for (let i = 0; (i < text.length); (i++))
        {
          let boss = ChatCommandsPlugin.longBossName(text[i]);
          for ((i = (i + 1)); (i < text.length); (i++))
          {
            let line = text[i];
            if (__isEmpty(line))
            {
              break;
            }
            let matcher = ChatCommandsPlugin.ADVENTURE_LOG_PB_PATTERN.matcher(line);
            if (matcher.find())
            {
              let s = ChatCommandsPlugin.timeStringToSeconds(matcher.group("time"));
              let teamSize = matcher.group("teamsize");
              if ((teamSize != null))
              {
                if (__eq(teamSize, "1 player"))
                {
                  (teamSize = "Solo");
                }
                else
                if (teamSize.endsWith("player"))
                {
                  (teamSize = (teamSize + "s"));
                }
                ChatCommandsPlugin.log.debug("Found team-size adventure log PB for {} {}: {}", boss, teamSize, s);
                this.setPb(((boss + " ") + teamSize), s);
              }
              else
              {
                ChatCommandsPlugin.log.debug("Found adventure log PB for {}: {}", boss, s);
                this.setPb(boss, s);
              }
            }
          }
        }
      }
    }
  }

  onScriptPostFired(scriptPostFired) {
    if ((scriptPostFired.getScriptId() != ScriptID.COLLECTION_DRAW_LIST))
    {
      return;
    }
    if (((this.pohOwner == null) || __eq(this.pohOwner, this.client.getLocalPlayer().getName())))
    {
      let collectionLogEntryHeader = this.client.getWidget(InterfaceID.Collection.HEADER_TEXT);
      if (((collectionLogEntryHeader != null) && (collectionLogEntryHeader.getChildren() != null)))
      {
        let entryTitle = collectionLogEntryHeader.getChild(ChatCommandsPlugin.COL_LOG_ENTRY_HEADER_TITLE_INDEX);
        if (__eq(entryTitle.getText(), "All Pets"))
        {
          let collectionLogEntryItems = this.client.getWidget(InterfaceID.Collection.ITEMS_CONTENTS);
          if (((collectionLogEntryItems != null) && (collectionLogEntryItems.getChildren() != null)))
          {
            let petList = new ArrayList();
            for (const child of collectionLogEntryItems.getChildren())
            {
              if ((child.getOpacity() == 0))
              {
                petList.add(child.getItemId());
              }
            }
            this.setPetList(petList);
            ChatCommandsPlugin.log.debug("Loaded {} pets", petList.size());
          }
        }
      }
    }
  }

  onWidgetLoaded(widget) {
    switch (widget.getGroupId()) {
      case InterfaceID.MENU:
      case InterfaceID.MENU_NEW:
      case InterfaceID.KILL_LOG:
      case InterfaceID.JOURNALSCROLL:
    }
  }

  onGameStateChanged(event) {
    switch (event.getGameState()) {
      case (typeof LOADING === 'undefined' ? null : LOADING):
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
      case (typeof STARTING === 'undefined' ? null : STARTING):
      case (typeof LOGIN_SCREEN === 'undefined' ? null : LOGIN_SCREEN):
    }
  }

  onVarbitChanged(event) {
    (this.hiscoreEndpoint = this.getLocalHiscoreEndpointType());
    if (((event.getVarpId() == VarPlayerID.DOM_LEVEL_HIGHSCORES) && (event.getValue() > 0)))
    {
      this.setKc("Doom of Mokhaiotl", event.getValue());
    }
  }

  killCountSubmit(chatInput, value_) {
    let idx = value_.indexOf(32);
    let boss = ChatCommandsPlugin.longBossName(value_.substring((idx + 1)));
    let kc = this.getKc(boss);
    if ((kc <= 0))
    {
      return false;
    }
    let playerName = this.client.getLocalPlayer().getName();
    this.executor.execute(() => {
      try {
        this.chatClient.submit(playerName, ("kc." + boss), kc);
      }
      catch (ex)
      {
        ChatCommandsPlugin.log.warn("unable to submit killcount", ex);
      }
      finally
      {
        chatInput.resume();
      }
});
    return true;
  }

  killCountLookup(chatMessage, message) {
    if ((!this.config.killcount()))
    {
      return;
    }
    if ((message.length <= ChatCommandsPlugin.KILLCOUNT_COMMAND_STRING.length))
    {
      return;
    }
    let type = chatMessage.getType();
    let search = message.substring((ChatCommandsPlugin.KILLCOUNT_COMMAND_STRING.length + 1));
    let player;
    if (__eq(type, ChatMessageType.PRIVATECHATOUT))
    {
      (player = this.client.getLocalPlayer().getName());
    }
    else
    {
      (player = Text.sanitize(chatMessage.getName()));
    }
    (search = ChatCommandsPlugin.longBossName(search));
    let kc;
    try {
      (kc = ((this.chatClient.get_(player, ("kc." + search))) | 0));
    }
    catch (ex)
    {
      ChatCommandsPlugin.log.debug("unable to lookup killcount", ex);
      return;
    }
    let response = new ChatMessageBuilder().append(ChatColorType.HIGHLIGHT).append(search).append(ChatColorType.NORMAL).append(" kill count: ").append(ChatColorType.HIGHLIGHT).append(String.format("%,d", kc)).build();
    ChatCommandsPlugin.log.debug("Setting response {}", response);
    let messageNode = chatMessage.getMessageNode();
    messageNode.setRuneLiteFormatMessage(response);
    this.client.refreshChat();
  }

  duelArenaSubmit(chatInput, value_) {
    let wins = this.getKc("Duel Arena Wins");
    let losses = this.getKc("Duel Arena Losses");
    let winningStreak = this.getKc("Duel Arena Win Streak");
    let losingStreak = this.getKc("Duel Arena Lose Streak");
    if (((((wins <= 0) && (losses <= 0)) && (winningStreak <= 0)) && (losingStreak <= 0)))
    {
      return false;
    }
    let playerName = this.client.getLocalPlayer().getName();
    this.executor.execute(() => {
      try {
        let duels = new Duels();
        duels.setWins(wins);
        duels.setLosses(losses);
        duels.setWinningStreak(winningStreak);
        duels.setLosingStreak(losingStreak);
        this.chatClient.submit(playerName, "duels", duels);
      }
      catch (ex)
      {
        ChatCommandsPlugin.log.warn("unable to submit duels", ex);
      }
      finally
      {
        chatInput.resume();
      }
});
    return true;
  }

  duelArenaLookup(chatMessage, message) {
    if ((!this.config.duels()))
    {
      return;
    }
    let type = chatMessage.getType();
    let player;
    if ((type == ChatMessageType.PRIVATECHATOUT))
    {
      (player = this.client.getLocalPlayer().getName());
    }
    else
    {
      (player = Text.sanitize(chatMessage.getName()));
    }
    let duels;
    try {
      (duels = this.chatClient.get_(player, "duels", (Duels).class));
    }
    catch (ex)
    {
      ChatCommandsPlugin.log.debug("unable to lookup duels", ex);
      return;
    }
    let wins = duels.getWins();
    let losses = duels.getLosses();
    let winningStreak = duels.getWinningStreak();
    let losingStreak = duels.getLosingStreak();
    let response = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Duel Arena wins: ").append(ChatColorType.HIGHLIGHT).append(String.format("%,d", wins)).append(ChatColorType.NORMAL).append("   losses: ").append(ChatColorType.HIGHLIGHT).append(String.format("%,d", losses)).append(ChatColorType.NORMAL).append("   streak: ").append(ChatColorType.HIGHLIGHT).append(String.format("%,d", ((winningStreak != 0) ? winningStreak : (-losingStreak)))).build();
    ChatCommandsPlugin.log.debug("Setting response {}", response);
    let messageNode = chatMessage.getMessageNode();
    messageNode.setRuneLiteFormatMessage(response);
    this.client.refreshChat();
  }

  questPointsLookup(chatMessage, message) {
    if ((!this.config.qp()))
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
      (player = Text.sanitize(chatMessage.getName()));
    }
    let qp;
    try {
      (qp = ((this.chatClient.get_(player, "qp")) | 0));
    }
    catch (ex)
    {
      ChatCommandsPlugin.log.debug("unable to lookup quest points", ex);
      return;
    }
    let response = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Quest points: ").append(ChatColorType.HIGHLIGHT).append(Integer.toString(qp)).build();
    ChatCommandsPlugin.log.debug("Setting response {}", response);
    let messageNode = chatMessage.getMessageNode();
    messageNode.setRuneLiteFormatMessage(response);
    this.client.refreshChat();
  }

  questPointsSubmit(chatInput, value_) {
    let qp = this.client.getVarpValue(VarPlayerID.QP);
    let playerName = this.client.getLocalPlayer().getName();
    this.executor.execute(() => {
      try {
        this.chatClient.submit(playerName, "qp", qp);
      }
      catch (ex)
      {
        ChatCommandsPlugin.log.warn("unable to submit quest points", ex);
      }
      finally
      {
        chatInput.resume();
      }
});
    return true;
  }

  personalBestLookup(chatMessage, message) {
    if ((!this.config.pb()))
    {
      return;
    }
    if ((message.length <= ChatCommandsPlugin.PB_COMMAND.length))
    {
      return;
    }
    let type = chatMessage.getType();
    let search = message.substring((ChatCommandsPlugin.PB_COMMAND.length + 1));
    let player;
    if (__eq(type, ChatMessageType.PRIVATECHATOUT))
    {
      (player = this.client.getLocalPlayer().getName());
    }
    else
    {
      (player = Text.sanitize(chatMessage.getName()));
    }
    (search = ChatCommandsPlugin.longBossName(search));
    let pb;
    try {
      (pb = this.chatClient.get_(player, ("pb." + search)));
    }
    catch (ex)
    {
      ChatCommandsPlugin.log.debug("unable to lookup personal best", ex);
      return;
    }
    let response = new ChatMessageBuilder().append(ChatColorType.HIGHLIGHT).append(search).append(ChatColorType.NORMAL).append(" personal best: ").append(ChatColorType.HIGHLIGHT).append(ChatCommandsPlugin.secondsToTimeString(pb)).build();
    ChatCommandsPlugin.log.debug("Setting response {}", response);
    let messageNode = chatMessage.getMessageNode();
    messageNode.setRuneLiteFormatMessage(response);
    this.client.refreshChat();
  }

  personalBestSubmit(chatInput, value_) {
    let idx = value_.indexOf(32);
    let boss = ChatCommandsPlugin.longBossName(value_.substring((idx + 1)));
    let pb = this.getPb(boss);
    if ((pb <= 0))
    {
      return false;
    }
    let playerName = this.client.getLocalPlayer().getName();
    this.executor.execute(() => {
      try {
        this.chatClient.submit(playerName, ("pb." + boss), pb);
      }
      catch (ex)
      {
        ChatCommandsPlugin.log.warn("unable to submit personal best", ex);
      }
      finally
      {
        chatInput.resume();
      }
});
    return true;
  }

  gambleCountLookup(chatMessage, message) {
    if ((!this.config.gc()))
    {
      return;
    }
    let type = chatMessage.getType();
    let player;
    if ((type == ChatMessageType.PRIVATECHATOUT))
    {
      (player = this.client.getLocalPlayer().getName());
    }
    else
    {
      (player = Text.sanitize(chatMessage.getName()));
    }
    let gc;
    try {
      (gc = ((this.chatClient.get_(player, "gc")) | 0));
    }
    catch (ex)
    {
      ChatCommandsPlugin.log.debug("unable to lookup gamble count", ex);
      return;
    }
    let response = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Barbarian Assault High-level gambles: ").append(ChatColorType.HIGHLIGHT).append(String.format("%,d", gc)).build();
    ChatCommandsPlugin.log.debug("Setting response {}", response);
    let messageNode = chatMessage.getMessageNode();
    messageNode.setRuneLiteFormatMessage(response);
    this.client.refreshChat();
  }

  gambleCountSubmit(chatInput, value_) {
    let gc = this.client.getVarbitValue(VarbitID.BARBASSAULT_GAMBLECOUNT);
    let playerName = this.client.getLocalPlayer().getName();
    this.executor.execute(() => {
      try {
        this.chatClient.submit(playerName, "gc", gc);
      }
      catch (ex)
      {
        ChatCommandsPlugin.log.warn("unable to submit gamble count", ex);
      }
      finally
      {
        chatInput.resume();
      }
});
    return true;
  }

  petListLookup(chatMessage, message) {
    if ((!this.config.pets()))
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
      (player = Text.sanitize(chatMessage.getName()));
    }
    let playerpets;
    try {
      (playerpets = this.chatClient.get_(player, "pets", (Pets).class));
    }
    catch (ex)
    {
      ChatCommandsPlugin.log.debug("unable to lookup pet list", ex);
      if (__eq(player, this.client.getLocalPlayer().getName()))
      {
        let response = "Open the 'All Pets' tab in the Collection Log to update your pet list";
        ChatCommandsPlugin.log.debug("Setting response {}", response);
        let messageNode = chatMessage.getMessageNode();
        messageNode.setValue(response);
        this.client.refreshChat();
      }
      return;
    }
    let responseBuilder = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Pets: ").append((("(" + playerpets.petList.size()) + ")"));
    for (let petIdx = 0; (petIdx < this.pets.length); (petIdx++))
    {
      let petId = this.pets[petIdx];
      if (playerpets.petList.contains(petId))
      {
        responseBuilder.append(" ").img((this.petsIconIdx + petIdx));
      }
    }
    let response = responseBuilder.build();
    ChatCommandsPlugin.log.debug("Setting response {}", response);
    let messageNode = chatMessage.getMessageNode();
    messageNode.setRuneLiteFormatMessage(response);
    this.client.refreshChat();
  }

  petListSubmit(chatInput, value_) {
    let playerName = this.client.getLocalPlayer().getName();
    this.executor.execute(() => {
      try {
        let petList = this.getPetList();
        if ((!__isEmpty(petList)))
        {
          let pets = new Pets();
          (pets.petList = petList);
          this.chatClient.submit(playerName, "pets", pets);
        }
      }
      catch (ex)
      {
        ChatCommandsPlugin.log.warn("unable to submit pet list", ex);
      }
      finally
      {
        chatInput.resume();
      }
});
    return true;
  }

  caLookup(chatMessage, message) {
    if ((!this.config.ca()))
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
      (player = Text.sanitize(chatMessage.getName()));
    }
    let num;
    try {
      (num = ((this.chatClient.get_(player, "cas")) | 0));
    }
    catch (ex)
    {
      ChatCommandsPlugin.log.debug("unable to lookup combat achievements");
      return;
    }
    let response = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Combat Achievements: ").append(ChatColorType.HIGHLIGHT).append(Integer.toString(num)).build();
    ChatCommandsPlugin.log.debug("Setting response {}", response);
    let messageNode = chatMessage.getMessageNode();
    messageNode.setRuneLiteFormatMessage(response);
    this.client.refreshChat();
  }

  caSubmit(chatInput, value_) {
    let tasks = (((((this.client.getVarbitValue(VarbitID.CA_TOTAL_TASKS_COMPLETED_EASY) + this.client.getVarbitValue(VarbitID.CA_TOTAL_TASKS_COMPLETED_MEDIUM)) + this.client.getVarbitValue(VarbitID.CA_TOTAL_TASKS_COMPLETED_HARD)) + this.client.getVarbitValue(VarbitID.CA_TOTAL_TASKS_COMPLETED_ELITE)) + this.client.getVarbitValue(VarbitID.CA_TOTAL_TASKS_COMPLETED_MASTER)) + this.client.getVarbitValue(VarbitID.CA_TOTAL_TASKS_COMPLETED_GRANDMASTER));
    let playerName = this.client.getLocalPlayer().getName();
    this.executor.execute(() => {
      try {
        this.chatClient.submit(playerName, "cas", tasks);
      }
      catch (ex)
      {
        ChatCommandsPlugin.log.warn("unable to submit combat achievements", ex);
      }
      finally
      {
        chatInput.resume();
      }
});
    return true;
  }

  clogLookup(chatMessage, message) {
    if ((!this.config.clog()))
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
      (player = Text.sanitize(chatMessage.getName()));
    }
    let num;
    try {
      (num = ((this.chatClient.get_(player, "clog")) | 0));
    }
    catch (ex)
    {
      ChatCommandsPlugin.log.debug("unable to lookup clog");
      return;
    }
    let response = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Collections Logged: ").append(ChatColorType.HIGHLIGHT).append(Integer.toString(num)).build();
    ChatCommandsPlugin.log.debug("Setting response {}", response);
    let messageNode = chatMessage.getMessageNode();
    messageNode.setRuneLiteFormatMessage(response);
    this.client.refreshChat();
  }

  clogSubmit(chatInput, value_) {
    let clog = this.client.getVarpValue(VarPlayerID.COLLECTION_COUNT);
    let playerName = this.client.getLocalPlayer().getName();
    this.executor.execute(() => {
      try {
        this.chatClient.submit(playerName, "clog", clog);
      }
      catch (ex)
      {
        ChatCommandsPlugin.log.warn("unable to submit clog", ex);
      }
      finally
      {
        chatInput.resume();
      }
});
    return true;
  }

  itemPriceLookup(chatMessage, message) {
    if ((!this.config.price()))
    {
      return;
    }
    if ((message.length <= ChatCommandsPlugin.PRICE_COMMAND_STRING.length))
    {
      return;
    }
    let messageNode = chatMessage.getMessageNode();
    let search = message.substring((ChatCommandsPlugin.PRICE_COMMAND_STRING.length + 1));
    let results = this.itemManager.search(search);
    if ((!__isEmpty(results)))
    {
      let item = this.retrieveFromList(results, search);
      let itemId = item.getId();
      let itemPrice = (this.runeLiteConfig.useWikiItemPrices() ? this.itemManager.getWikiPrice(item) : item.getPrice());
      let builder = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Price of ").append(ChatColorType.HIGHLIGHT).append(item.getName()).append(ChatColorType.NORMAL).append(": GE average ").append(ChatColorType.HIGHLIGHT).append(QuantityFormatter.formatNumber(itemPrice));
      let itemComposition = this.itemManager.getItemComposition(itemId);
      let alchPrice = itemComposition.getHaPrice();
      builder.append(ChatColorType.NORMAL).append(" HA value ").append(ChatColorType.HIGHLIGHT).append(QuantityFormatter.formatNumber(alchPrice));
      let response = builder.build();
      ChatCommandsPlugin.log.debug("Setting response {}", response);
      messageNode.setRuneLiteFormatMessage(response);
      this.client.refreshChat();
    }
  }

  playerSkillLookup(chatMessage, message) {
    if ((!this.config.lvl()))
    {
      return;
    }
    let search;
    if (__eqIgnoreCase(message, ChatCommandsPlugin.TOTAL_LEVEL_COMMAND_STRING))
    {
      (search = "total");
    }
    else
    {
      if ((message.length <= ChatCommandsPlugin.LEVEL_COMMAND_STRING.length))
      {
        return;
      }
      (search = message.substring((ChatCommandsPlugin.LEVEL_COMMAND_STRING.length + 1)));
    }
    let skill = ChatCommandsPlugin.findHiscoreSkill(search);
    if ((skill == null))
    {
      return;
    }
    let lookup = this.getCorrectLookupFor(chatMessage);
    try {
      let result = this.hiscoreClient.lookup(lookup.getName(), lookup.getEndpoint());
      if ((result == null))
      {
        ChatCommandsPlugin.log.warn("unable to look up skill {} for {}: not found", skill, search);
        return;
      }
      let hiscoreSkill = result.getSkill(skill);
      let chatMessageBuilder = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Level ").append(ChatColorType.HIGHLIGHT).append(skill.getName()).append(": ").append(((hiscoreSkill.getLevel() > (-1)) ? String.valueOf(hiscoreSkill.getLevel()) : "unranked")).append(ChatColorType.NORMAL);
      if ((hiscoreSkill.getExperience() != (-1)))
      {
        chatMessageBuilder.append(" Experience: ").append(ChatColorType.HIGHLIGHT).append(String.format("%,d", hiscoreSkill.getExperience())).append(ChatColorType.NORMAL);
      }
      if ((hiscoreSkill.getRank() != (-1)))
      {
        chatMessageBuilder.append(" Rank: ").append(ChatColorType.HIGHLIGHT).append(String.format("%,d", hiscoreSkill.getRank()));
      }
      let response = chatMessageBuilder.build();
      ChatCommandsPlugin.log.debug("Setting response {}", response);
      let messageNode = chatMessage.getMessageNode();
      messageNode.setRuneLiteFormatMessage(response);
      this.client.refreshChat();
    }
    catch (ex)
    {
      ChatCommandsPlugin.log.warn("unable to look up skill {} for {}", skill, search, ex);
    }
  }

  combatLevelLookup(chatMessage, message) {
    if ((!this.config.lvl()))
    {
      return;
    }
    let lookup = this.getCorrectLookupFor(chatMessage);
    try {
      let playerStats = this.hiscoreClient.lookup(lookup.getName(), lookup.getEndpoint());
      if ((playerStats == null))
      {
        ChatCommandsPlugin.log.warn("Error fetching hiscore data: not found");
        return;
      }
      let attack = playerStats.getSkill(HiscoreSkill.ATTACK).getLevel();
      let strength = playerStats.getSkill(HiscoreSkill.STRENGTH).getLevel();
      let defence = playerStats.getSkill(HiscoreSkill.DEFENCE).getLevel();
      let hitpoints = playerStats.getSkill(HiscoreSkill.HITPOINTS).getLevel();
      let ranged = playerStats.getSkill(HiscoreSkill.RANGED).getLevel();
      let prayer = playerStats.getSkill(HiscoreSkill.PRAYER).getLevel();
      let magic = playerStats.getSkill(HiscoreSkill.MAGIC).getLevel();
      let combatLevel = Experience.getCombatLevel(attack, strength, defence, hitpoints, magic, ranged, prayer);
      let response = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Combat Level: ").append(ChatColorType.HIGHLIGHT).append(String.valueOf(combatLevel)).append(ChatColorType.NORMAL).append(" A: ").append(ChatColorType.HIGHLIGHT).append(String.valueOf(attack)).append(ChatColorType.NORMAL).append(" S: ").append(ChatColorType.HIGHLIGHT).append(String.valueOf(strength)).append(ChatColorType.NORMAL).append(" D: ").append(ChatColorType.HIGHLIGHT).append(String.valueOf(defence)).append(ChatColorType.NORMAL).append(" H: ").append(ChatColorType.HIGHLIGHT).append(String.valueOf(hitpoints)).append(ChatColorType.NORMAL).append(" R: ").append(ChatColorType.HIGHLIGHT).append(String.valueOf(ranged)).append(ChatColorType.NORMAL).append(" P: ").append(ChatColorType.HIGHLIGHT).append(String.valueOf(prayer)).append(ChatColorType.NORMAL).append(" M: ").append(ChatColorType.HIGHLIGHT).append(String.valueOf(magic)).build();
      ChatCommandsPlugin.log.debug("Setting response {}", response);
      let messageNode = chatMessage.getMessageNode();
      messageNode.setRuneLiteFormatMessage(response);
      this.client.refreshChat();
    }
    catch (ex)
    {
      ChatCommandsPlugin.log.warn("Error fetching hiscore data", ex);
    }
  }

  leaguePointsLookup(chatMessage, message) {
    if ((!this.config.lp()))
    {
      return;
    }
    this.minigameLookup(chatMessage, HiscoreSkill.LEAGUE_POINTS);
  }

  bountyHunterHunterLookup(chatMessage, message) {
    if ((!this.config.bh()))
    {
      return;
    }
    this.minigameLookup(chatMessage, HiscoreSkill.BOUNTY_HUNTER_HUNTER);
  }

  bountyHunterRogueLookup(chatMessage, message) {
    if ((!this.config.bhRogue()))
    {
      return;
    }
    this.minigameLookup(chatMessage, HiscoreSkill.BOUNTY_HUNTER_ROGUE);
  }

  lastManStandingLookup(chatMessage, message) {
    if ((!this.config.lms()))
    {
      return;
    }
    this.minigameLookup(chatMessage, HiscoreSkill.LAST_MAN_STANDING);
  }

  soulWarsZealLookup(chatMessage, message) {
    if ((!this.config.sw()))
    {
      return;
    }
    this.minigameLookup(chatMessage, HiscoreSkill.SOUL_WARS_ZEAL);
  }

  minigameLookup(chatMessage, minigame) {
    try {
      let hiscoreSkill;
      let lookup = this.getCorrectLookupFor(chatMessage);
      let endPoint = ((minigame == HiscoreSkill.LEAGUE_POINTS) ? HiscoreEndpoint.SEASONAL : lookup.getEndpoint());
      let result = this.hiscoreClient.lookup(lookup.getName(), endPoint);
      if ((result == null))
      {
        ChatCommandsPlugin.log.warn("error looking up {} score: not found", minigame.getName().toLowerCase());
        return;
      }
      switch (minigame) {
        case (typeof BOUNTY_HUNTER_HUNTER === 'undefined' ? null : BOUNTY_HUNTER_HUNTER):
        case (typeof BOUNTY_HUNTER_ROGUE === 'undefined' ? null : BOUNTY_HUNTER_ROGUE):
        case (typeof LAST_MAN_STANDING === 'undefined' ? null : LAST_MAN_STANDING):
        case (typeof LEAGUE_POINTS === 'undefined' ? null : LEAGUE_POINTS):
        case (typeof SOUL_WARS_ZEAL === 'undefined' ? null : SOUL_WARS_ZEAL):
        default:
      }
      let score = hiscoreSkill.getLevel();
      if ((score == (-1)))
      {
        return;
      }
      let chatMessageBuilder = new ChatMessageBuilder().append(ChatColorType.NORMAL).append(minigame.getName()).append(" Score: ").append(ChatColorType.HIGHLIGHT).append(String.format("%,d", score));
      let rank = hiscoreSkill.getRank();
      if ((rank != (-1)))
      {
        chatMessageBuilder.append(ChatColorType.NORMAL).append(" Rank: ").append(ChatColorType.HIGHLIGHT).append(String.format("%,d", rank));
      }
      let response = chatMessageBuilder.build();
      ChatCommandsPlugin.log.debug("Setting response {}", response);
      let messageNode = chatMessage.getMessageNode();
      messageNode.setRuneLiteFormatMessage(response);
      this.client.refreshChat();
    }
    catch (ex)
    {
      ChatCommandsPlugin.log.warn("error looking up {}", minigame.getName().toLowerCase(), ex);
    }
  }

  clueLookup(chatMessage, message) {
    if ((!this.config.clue()))
    {
      return;
    }
    let search;
    if (__eqIgnoreCase(message, ChatCommandsPlugin.CLUES_COMMAND_STRING))
    {
      (search = "total");
    }
    else
    {
      (search = message.substring((ChatCommandsPlugin.CLUES_COMMAND_STRING.length + 1)));
    }
    try {
      let hiscoreSkill;
      let lookup = this.getCorrectLookupFor(chatMessage);
      let result = this.hiscoreClient.lookup(lookup.getName(), lookup.getEndpoint());
      if ((result == null))
      {
        ChatCommandsPlugin.log.warn("error looking up clues: not found");
        return;
      }
      let level = search.toLowerCase();
      switch (level) {
        case "beginner":
        case "easy":
        case "medium":
        case "hard":
        case "elite":
        case "master":
        case "total":
        default:
      }
      let quantity = hiscoreSkill.getLevel();
      let rank = hiscoreSkill.getRank();
      if ((quantity == (-1)))
      {
        return;
      }
      let chatMessageBuilder = new ChatMessageBuilder().append(ChatColorType.NORMAL).append((("Clue scroll (" + level) + ")")).append(": ").append(ChatColorType.HIGHLIGHT).append(String.format("%,d", quantity));
      if ((rank != (-1)))
      {
        chatMessageBuilder.append(ChatColorType.NORMAL).append(" Rank: ").append(ChatColorType.HIGHLIGHT).append(String.format("%,d", rank));
      }
      let response = chatMessageBuilder.build();
      ChatCommandsPlugin.log.debug("Setting response {}", response);
      let messageNode = chatMessage.getMessageNode();
      messageNode.setRuneLiteFormatMessage(response);
      this.client.refreshChat();
    }
    catch (ex)
    {
      ChatCommandsPlugin.log.warn("error looking up clues", ex);
    }
  }

  getCorrectLookupFor(chatMessage) {
    let localPlayer = this.client.getLocalPlayer();
    let player = Text.sanitize(chatMessage.getName());
    if ((__eq(chatMessage.getType(), ChatMessageType.PRIVATECHATOUT) || __eq(player, localPlayer.getName())))
    {
      return new HiscoreLookup(localPlayer.getName(), this.hiscoreEndpoint);
    }
    if (((chatMessage.getType() == ChatMessageType.PUBLICCHAT) || (chatMessage.getType() == ChatMessageType.MODCHAT)))
    {
      let endpoint = HiscoreEndpoint.fromWorldTypes(this.client.getWorldType());
      if ((endpoint != HiscoreEndpoint.NORMAL))
      {
        return new HiscoreLookup(player, endpoint);
      }
    }
    let endpoint = ChatCommandsPlugin.getHiscoreEndpointByName(chatMessage.getName());
    return new HiscoreLookup(player, endpoint);
  }

  retrieveFromList(items, originalInput) {
    let shortest = null;
    for (const item of items)
    {
      if (__eq(item.getName().toLowerCase(), originalInput.toLowerCase()))
      {
        return item;
      }
      if (((shortest == null) || (item.getName().length < shortest.getName().length)))
      {
        (shortest = item);
      }
    }
    return shortest;
  }

  getLocalHiscoreEndpointType() {
    let worldType = this.client.getWorldType();
    let endpoint = HiscoreEndpoint.fromWorldTypes(worldType);
    if ((endpoint != HiscoreEndpoint.NORMAL))
    {
      return endpoint;
    }
    return ChatCommandsPlugin.toEndPoint(this.client.getVarbitValue(VarbitID.IRONMAN));
  }

  static getHiscoreEndpointByName(name) {
    ChatCommandsPlugin.__clinit();
    if (name.contains(IconID.IRONMAN.toString()))
    {
      return HiscoreEndpoint.IRONMAN;
    }
    else
    if (name.contains(IconID.ULTIMATE_IRONMAN.toString()))
    {
      return HiscoreEndpoint.ULTIMATE_IRONMAN;
    }
    else
    if (name.contains(IconID.HARDCORE_IRONMAN.toString()))
    {
      return HiscoreEndpoint.HARDCORE_IRONMAN;
    }
    else
    if (name.contains(IconID.LEAGUE.toString()))
    {
      return HiscoreEndpoint.SEASONAL;
    }
    else
    if (name.contains(IconID.HARDCORE_MAIN.toString()))
    {
      return HiscoreEndpoint.HARDCORE_MAIN;
    }
    else
    {
      return HiscoreEndpoint.NORMAL;
    }
  }

  static toEndPoint(accountType) {
    ChatCommandsPlugin.__clinit();
    switch (accountType) {
      case 1:
      case 2:
      case 3:
      default:
    }
  }

  static longBossName(boss) {
    ChatCommandsPlugin.__clinit();
    let lowerBoss = boss.toLowerCase();
    if (lowerBoss.endsWith(" (echo)"))
    {
      let actualBoss = lowerBoss.substring(0, (lowerBoss.length - " (echo)".length));
      return (ChatCommandsPlugin.longBossName(actualBoss) + " (Echo)");
    }
    switch (lowerBoss) {
      case "corp":
      case "jad":
      case "tzhaar fight cave":
      case "kq":
      case "chaos ele":
      case "dusk":
      case "dawn":
      case "gargs":
      case "ggs":
      case "gg":
      case "crazy arch":
      case "deranged arch":
      case "mole":
      case "vetion":
      case "calvarion":
      case "calv":
      case "vene":
      case "kbd":
      case "vork":
      case "sire":
      case "smoke devil":
      case "thermy":
      case "cerb":
      case "zuk":
      case "inferno":
      case "hydra":
      case "sara":
      case "saradomin":
      case "zilyana":
      case "zily":
      case "zammy":
      case "zamorak":
      case "kril":
      case "kril tsutsaroth":
      case "arma":
      case "kree":
      case "kreearra":
      case "armadyl":
      case "bando":
      case "bandos":
      case "graardor":
      case "supreme":
      case "rex":
      case "prime":
      case "wt":
      case "barrows":
      case "herbi":
      case "cox":
      case "xeric":
      case "chambers":
      case "olm":
      case "raids":
      case "cox 1":
      case "cox solo":
      case "cox 2":
      case "cox duo":
      case "cox 3":
      case "cox 4":
      case "cox 5":
      case "cox 6":
      case "cox 7":
      case "cox 8":
      case "cox 9":
      case "cox 10":
      case "cox 11-15":
      case "cox 11":
      case "cox 12":
      case "cox 13":
      case "cox 14":
      case "cox 15":
      case "cox 16-23":
      case "cox 16":
      case "cox 17":
      case "cox 18":
      case "cox 19":
      case "cox 20":
      case "cox 21":
      case "cox 22":
      case "cox 23":
      case "cox 24":
      case "cox 24+":
      case "chambers of xeric: challenge mode":
      case "cox cm":
      case "xeric cm":
      case "chambers cm":
      case "olm cm":
      case "raids cm":
      case "chambers of xeric - challenge mode":
      case "cox cm 1":
      case "cox cm solo":
      case "cox cm 2":
      case "cox cm duo":
      case "cox cm 3":
      case "cox cm 4":
      case "cox cm 5":
      case "cox cm 6":
      case "cox cm 7":
      case "cox cm 8":
      case "cox cm 9":
      case "cox cm 10":
      case "cox cm 11-15":
      case "cox cm 11":
      case "cox cm 12":
      case "cox cm 13":
      case "cox cm 14":
      case "cox cm 15":
      case "cox cm 16-23":
      case "cox cm 16":
      case "cox cm 17":
      case "cox cm 18":
      case "cox cm 19":
      case "cox cm 20":
      case "cox cm 21":
      case "cox cm 22":
      case "cox cm 23":
      case "cox cm 24":
      case "cox cm 24+":
      case "tob":
      case "theatre":
      case "verzik":
      case "verzik vitur":
      case "raids 2":
      case "tob 1":
      case "tob solo":
      case "tob 2":
      case "tob duo":
      case "tob 3":
      case "tob 4":
      case "tob 5":
      case "theatre of blood: story mode":
      case "tob sm":
      case "tob story mode":
      case "tob story":
      case "theatre of blood: entry mode":
      case "tob em":
      case "tob entry mode":
      case "tob entry":
      case "theatre of blood: hard mode":
      case "tob cm":
      case "tob hm":
      case "tob hard mode":
      case "tob hard":
      case "hmt":
      case "hmt 1":
      case "hmt solo":
      case "hmt 2":
      case "hmt duo":
      case "hmt 3":
      case "hmt 4":
      case "hmt 5":
      case "toa":
      case "tombs":
      case "amascut":
      case "warden":
      case "wardens":
      case "raids 3":
      case "toa 1":
      case "toa solo":
      case "toa 2":
      case "toa duo":
      case "toa 3":
      case "toa 4":
      case "toa 5":
      case "toa 6":
      case "toa 7":
      case "toa 8":
      case "toa entry":
      case "tombs of amascut - entry":
      case "toa entry mode":
      case "toa entry 1":
      case "toa entry solo":
      case "toa entry 2":
      case "toa entry duo":
      case "toa entry 3":
      case "toa entry 4":
      case "toa entry 5":
      case "toa entry 6":
      case "toa entry 7":
      case "toa entry 8":
      case "tombs of amascut: expert mode":
      case "toa expert":
      case "tombs of amascut - expert":
      case "toa expert mode":
      case "toa expert 1":
      case "toa expert solo":
      case "toa expert 2":
      case "toa expert duo":
      case "toa expert 3":
      case "toa expert 4":
      case "toa expert 5":
      case "toa expert 6":
      case "toa expert 7":
      case "toa expert 8":
      case "the fractured archive":
      case "tfa":
      case "gaunt":
      case "gauntlet":
      case "the gauntlet":
      case "cgaunt":
      case "cgauntlet":
      case "the corrupted gauntlet":
      case "cg":
      case "nm":
      case "tnm":
      case "nmare":
      case "the nightmare":
      case "pnm":
      case "phosani":
      case "phosanis":
      case "phosani nm":
      case "phosani nightmare":
      case "phosanis nightmare":
      case "hs":
      case "sepulchre":
      case "ghc":
      case "hs1":
      case "hs 1":
      case "hs2":
      case "hs 2":
      case "hs3":
      case "hs 3":
      case "hs4":
      case "hs 4":
      case "hs5":
      case "hs 5":
      case "wbac":
      case "cwbac":
      case "wyrmb":
      case "wyrmbasic":
      case "wyrm basic":
      case "colossal basic":
      case "colossal wyrm basic":
      case "waac":
      case "cwaac":
      case "wyrma":
      case "wyrmadvanced":
      case "wyrm advanced":
      case "colossal advanced":
      case "colossal wyrm advanced":
      case "prif":
      case "prifddinas":
      case "shayb":
      case "sbac":
      case "shayzienbasic":
      case "shayzien basic":
      case "shaya":
      case "saac":
      case "shayadv":
      case "shayadvanced":
      case "shayzien advanced":
      case "aa":
      case "ape atoll":
      case "draynor":
      case "draynor agility":
      case "al kharid":
      case "al kharid agility":
      case "al-kharid":
      case "al-kharid agility":
      case "alkharid":
      case "alkharid agility":
      case "varrock":
      case "varrock agility":
      case "canifis":
      case "canifis agility":
      case "fally":
      case "fally agility":
      case "falador":
      case "falador agility":
      case "seers":
      case "seers agility":
      case "seers village":
      case "seers village agility":
      case "seers'":
      case "seers' agility":
      case "seers' village":
      case "seers' village agility":
      case "seer's":
      case "seer's agility":
      case "seer's village":
      case "seer's village agility":
      case "pollnivneach":
      case "pollnivneach agility":
      case "rellekka":
      case "rellekka agility":
      case "ardy":
      case "ardy agility":
      case "ardy rooftop":
      case "ardougne":
      case "ardougne agility":
      case "ap":
      case "pyramid":
      case "barb":
      case "barb outpost":
      case "brimhaven":
      case "brimhaven agility":
      case "dorg":
      case "dorgesh kaan":
      case "dorgesh-kaan":
      case "gnome stronghold":
      case "penguin":
      case "werewolf":
      case "skullball":
      case "wildy":
      case "wildy agility":
      case "jad 1":
      case "jad 2":
      case "jad 3":
      case "jad 4":
      case "jad 5":
      case "jad 6":
      case "gotr":
      case "runetodt":
      case "rifts closed":
      case "fishingtodt":
      case "fishtodt":
      case "phantom":
      case "muspah":
      case "pm":
      case "the leviathan":
      case "levi":
      case "duke":
      case "the whisperer":
      case "whisp":
      case "wisp":
      case "vard":
      case "leviathan awakened":
      case "the leviathan awakened":
      case "levi awakened":
      case "duke sucellus awakened":
      case "duke awakened":
      case "whisperer awakened":
      case "the whisperer awakened":
      case "whisp awakened":
      case "wisp awakened":
      case "vardorvis awakened":
      case "vard awakened":
      case "lunar chests":
      case "perilous moons":
      case "perilous moon":
      case "moons of peril":
      case "hunterrumour":
      case "hunter contract":
      case "hunter contracts":
      case "hunter tasks":
      case "hunter task":
      case "rumours":
      case "rumour":
      case "sol":
      case "colo":
      case "colosseum":
      case "fortis colosseum":
      case "glory":
      case "colo glory":
      case "bird egg":
      case "bird eggs":
      case "bird's egg":
      case "bird's eggs":
      case "amox":
      case "the hueycoatl":
      case "huey":
      case "crystal chest":
      case "larran small chest":
      case "larran's small chest":
      case "larran chest":
      case "larran's chest":
      case "larran big chest":
      case "larran's big chest":
      case "brimstone chest":
      case "dom":
      case "doom":
      default:
    }
  }

  static longSkillName(skill) {
    ChatCommandsPlugin.__clinit();
    switch (skill.toUpperCase()) {
      case "ATK":
      case "ATT":
      case "DEF":
      case "STR":
      case "HEALTH":
      case "HIT":
      case "HITPOINT":
      case "HP":
      case "RANGE":
      case "RANGING":
      case "RNG":
      case "PRAY":
      case "MAG":
      case "MAGE":
      case "COOK":
      case "WC":
      case "WOOD":
      case "WOODCUT":
      case "FLETCH":
      case "FISH":
      case "FM":
      case "FIRE":
      case "CRAFT":
      case "SMITH":
      case "MINE":
      case "HL":
      case "HERB":
      case "AGI":
      case "AGIL":
      case "THIEF":
      case "SLAY":
      case "FARM":
      case "RC":
      case "RUNE":
      case "RUNECRAFTING":
      case "HUNT":
      case "CON":
      case "CONSTRUCT":
      case "SAIL":
      case "ALL":
      case "TOTAL":
      default:
    }
  }

  static findHiscoreSkill(search) {
    ChatCommandsPlugin.__clinit();
    let s = ChatCommandsPlugin.longSkillName(search);
    if ((s == search))
    {
      (s = ChatCommandsPlugin.longBossName(search));
    }
    for (const skill of HiscoreSkill.values())
    {
      if (__eqIgnoreCase(ChatCommandsPlugin.longBossName(skill.getName()), s))
      {
        return skill;
      }
    }
    return null;
  }

  tobTeamSize() {
    return ((((Math.min(this.client.getVarbitValue(VarbitID.TOB_CLIENT_P0), 1) + Math.min(this.client.getVarbitValue(VarbitID.TOB_CLIENT_P1), 1)) + Math.min(this.client.getVarbitValue(VarbitID.TOB_CLIENT_P2), 1)) + Math.min(this.client.getVarbitValue(VarbitID.TOB_CLIENT_P3), 1)) + Math.min(this.client.getVarbitValue(VarbitID.TOB_CLIENT_P4), 1));
  }

  toaTeamSize() {
    return (((((((Math.min(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P0), 1) + Math.min(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P1), 1)) + Math.min(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P2), 1)) + Math.min(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P3), 1)) + Math.min(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P4), 1)) + Math.min(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P5), 1)) + Math.min(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P6), 1)) + Math.min(this.client.getVarbitValue(VarbitID.TOA_CLIENT_P7), 1));
  }

  findPet(name) {
    for (const petId of this.pets)
    {
      let item = this.itemManager.getItemComposition(petId);
      if (__eq(item.getName(), name))
      {
        return item.getId();
      }
    }
    return (-1);
  }

}


export class Duels {
  wins = 0;
  losses = 0;
  winningStreak = 0;
  losingStreak = 0;

  static __clinitDone = false;
  static __clinit() {
    if (Duels.__clinitDone) return;
    Duels.__clinitDone = true;
  }

}


export class Pets {
  petList;

  static __clinitDone = false;
  static __clinit() {
    if (Pets.__clinitDone) return;
    Pets.__clinitDone = true;
  }

}


export class HiscoreLookup {
  name;
  endpoint;

  static __clinitDone = false;
  static __clinit() {
    if (HiscoreLookup.__clinitDone) return;
    HiscoreLookup.__clinitDone = true;
  }

}

