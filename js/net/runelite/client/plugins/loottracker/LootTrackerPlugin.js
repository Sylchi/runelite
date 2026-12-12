import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ConfigLoot } from './ConfigLoot.js';
import { LootReceived } from './LootReceived.js';
import { LootTrackerConfig } from './LootTrackerConfig.js';
import { LootTrackerItem } from './LootTrackerItem.js';
import { LootTrackerPanel } from './LootTrackerPanel.js';
import { LootTrackerPriceType } from './LootTrackerPriceType.js';
import { LootTrackerRecord } from './LootTrackerRecord.js';
import { NpcMetadata } from './NpcMetadata.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { ImmutableMultimap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMultimap.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Multimap } from '../../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { GameState } from '../../../api/GameState.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { ParamID } from '../../../api/ParamID.js';
import { Player } from '../../../api/Player.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { Skill } from '../../../api/Skill.js';
import { WorldType } from '../../../api/WorldType.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { PostClientTick } from '../../../api/events/PostClientTick.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { AccountSession } from '../../account/AccountSession.js';
import { SessionManager } from '../../account/SessionManager.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ClientShutdown } from '../../events/ClientShutdown.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ConfigSync } from '../../events/ConfigSync.js';
import { PlayerLootReceived } from '../../events/PlayerLootReceived.js';
import { RuneScapeProfileChanged } from '../../events/RuneScapeProfileChanged.js';
import { ServerNpcLoot } from '../../events/ServerNpcLoot.js';
import { SessionClose } from '../../events/SessionClose.js';
import { SessionOpen } from '../../events/SessionOpen.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemStack } from '../../game/ItemStack.js';
import { LootManager } from '../../game/LootManager.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { Plugin } from '../Plugin.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { Text } from '../../util/Text.js';
import { Character } from '../../../../../../tools/runtime/java/lang/Character.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { LootTrackerClient } from './LootTrackerClient.js';
import { PluginLootReceived } from './PluginLootReceived.js';

export class LootTrackerPlugin extends Plugin {
  static __f_MAX_DROPS_done = false;
  static get MAX_DROPS() {
    if (!LootTrackerPlugin.__f_MAX_DROPS_done) { LootTrackerPlugin.__f_MAX_DROPS_done = true; LootTrackerPlugin.__f_MAX_DROPS = 1024; }
    return LootTrackerPlugin.__f_MAX_DROPS;
  }
  static set MAX_DROPS(v) { LootTrackerPlugin.__f_MAX_DROPS = v; LootTrackerPlugin.__f_MAX_DROPS_done = true; }
  static __f_MAX_AGE_done = false;
  static get MAX_AGE() {
    if (!LootTrackerPlugin.__f_MAX_AGE_done) { LootTrackerPlugin.__f_MAX_AGE_done = true; LootTrackerPlugin.__f_MAX_AGE = Duration.ofDays(365); }
    return LootTrackerPlugin.__f_MAX_AGE;
  }
  static set MAX_AGE(v) { LootTrackerPlugin.__f_MAX_AGE = v; LootTrackerPlugin.__f_MAX_AGE_done = true; }
  static __f_INVCHANGE_TIMEOUT_done = false;
  static get INVCHANGE_TIMEOUT() {
    if (!LootTrackerPlugin.__f_INVCHANGE_TIMEOUT_done) { LootTrackerPlugin.__f_INVCHANGE_TIMEOUT_done = true; LootTrackerPlugin.__f_INVCHANGE_TIMEOUT = 10; }
    return LootTrackerPlugin.__f_INVCHANGE_TIMEOUT;
  }
  static set INVCHANGE_TIMEOUT(v) { LootTrackerPlugin.__f_INVCHANGE_TIMEOUT = v; LootTrackerPlugin.__f_INVCHANGE_TIMEOUT_done = true; }
  static __f_CLUE_SCROLL_PATTERN_done = false;
  static get CLUE_SCROLL_PATTERN() {
    if (!LootTrackerPlugin.__f_CLUE_SCROLL_PATTERN_done) { LootTrackerPlugin.__f_CLUE_SCROLL_PATTERN_done = true; LootTrackerPlugin.__f_CLUE_SCROLL_PATTERN = Pattern.compile("You have completed [0-9]+ ([a-z]+) Treasure Trails?\\."); }
    return LootTrackerPlugin.__f_CLUE_SCROLL_PATTERN;
  }
  static set CLUE_SCROLL_PATTERN(v) { LootTrackerPlugin.__f_CLUE_SCROLL_PATTERN = v; LootTrackerPlugin.__f_CLUE_SCROLL_PATTERN_done = true; }
  static __f_THEATRE_OF_BLOOD_REGION_done = false;
  static get THEATRE_OF_BLOOD_REGION() {
    if (!LootTrackerPlugin.__f_THEATRE_OF_BLOOD_REGION_done) { LootTrackerPlugin.__f_THEATRE_OF_BLOOD_REGION_done = true; LootTrackerPlugin.__f_THEATRE_OF_BLOOD_REGION = 12867; }
    return LootTrackerPlugin.__f_THEATRE_OF_BLOOD_REGION;
  }
  static set THEATRE_OF_BLOOD_REGION(v) { LootTrackerPlugin.__f_THEATRE_OF_BLOOD_REGION = v; LootTrackerPlugin.__f_THEATRE_OF_BLOOD_REGION_done = true; }
  static __f_THEATRE_OF_BLOOD_LOBBY_done = false;
  static get THEATRE_OF_BLOOD_LOBBY() {
    if (!LootTrackerPlugin.__f_THEATRE_OF_BLOOD_LOBBY_done) { LootTrackerPlugin.__f_THEATRE_OF_BLOOD_LOBBY_done = true; LootTrackerPlugin.__f_THEATRE_OF_BLOOD_LOBBY = 14642; }
    return LootTrackerPlugin.__f_THEATRE_OF_BLOOD_LOBBY;
  }
  static set THEATRE_OF_BLOOD_LOBBY(v) { LootTrackerPlugin.__f_THEATRE_OF_BLOOD_LOBBY = v; LootTrackerPlugin.__f_THEATRE_OF_BLOOD_LOBBY_done = true; }
  static __f_BA_LOBBY_REGION_done = false;
  static get BA_LOBBY_REGION() {
    if (!LootTrackerPlugin.__f_BA_LOBBY_REGION_done) { LootTrackerPlugin.__f_BA_LOBBY_REGION_done = true; LootTrackerPlugin.__f_BA_LOBBY_REGION = 10039; }
    return LootTrackerPlugin.__f_BA_LOBBY_REGION;
  }
  static set BA_LOBBY_REGION(v) { LootTrackerPlugin.__f_BA_LOBBY_REGION = v; LootTrackerPlugin.__f_BA_LOBBY_REGION_done = true; }
  static __f_PVP_LOOT_KEY_CONTAINERS_done = false;
  static get PVP_LOOT_KEY_CONTAINERS() {
    if (!LootTrackerPlugin.__f_PVP_LOOT_KEY_CONTAINERS_done) { LootTrackerPlugin.__f_PVP_LOOT_KEY_CONTAINERS_done = true; LootTrackerPlugin.__f_PVP_LOOT_KEY_CONTAINERS = List.of_(InventoryID.DEADMAN_LOOT_INV0, InventoryID.DEADMAN_LOOT_INV1, InventoryID.DEADMAN_LOOT_INV2, InventoryID.DEADMAN_LOOT_INV3, InventoryID.DEADMAN_LOOT_INV4); }
    return LootTrackerPlugin.__f_PVP_LOOT_KEY_CONTAINERS;
  }
  static set PVP_LOOT_KEY_CONTAINERS(v) { LootTrackerPlugin.__f_PVP_LOOT_KEY_CONTAINERS = v; LootTrackerPlugin.__f_PVP_LOOT_KEY_CONTAINERS_done = true; }
  static __f_PVP_LOOT_KEYS_done = false;
  static get PVP_LOOT_KEYS() {
    if (!LootTrackerPlugin.__f_PVP_LOOT_KEYS_done) { LootTrackerPlugin.__f_PVP_LOOT_KEYS_done = true; LootTrackerPlugin.__f_PVP_LOOT_KEYS = List.of_(ItemID.WILDY_LOOT_KEY0, ItemID.WILDY_LOOT_KEY1, ItemID.WILDY_LOOT_KEY2, ItemID.WILDY_LOOT_KEY3, ItemID.WILDY_LOOT_KEY4); }
    return LootTrackerPlugin.__f_PVP_LOOT_KEYS;
  }
  static set PVP_LOOT_KEYS(v) { LootTrackerPlugin.__f_PVP_LOOT_KEYS = v; LootTrackerPlugin.__f_PVP_LOOT_KEYS_done = true; }
  static __f_COURIER_TASK_REWARD_EVENT_done = false;
  static get COURIER_TASK_REWARD_EVENT() {
    if (!LootTrackerPlugin.__f_COURIER_TASK_REWARD_EVENT_done) { LootTrackerPlugin.__f_COURIER_TASK_REWARD_EVENT_done = true; LootTrackerPlugin.__f_COURIER_TASK_REWARD_EVENT = "Courier tasks"; }
    return LootTrackerPlugin.__f_COURIER_TASK_REWARD_EVENT;
  }
  static set COURIER_TASK_REWARD_EVENT(v) { LootTrackerPlugin.__f_COURIER_TASK_REWARD_EVENT = v; LootTrackerPlugin.__f_COURIER_TASK_REWARD_EVENT_done = true; }
  static __f_COURIER_TASK_COMPLETE_MESSAGE_done = false;
  static get COURIER_TASK_COMPLETE_MESSAGE() {
    if (!LootTrackerPlugin.__f_COURIER_TASK_COMPLETE_MESSAGE_done) { LootTrackerPlugin.__f_COURIER_TASK_COMPLETE_MESSAGE_done = true; LootTrackerPlugin.__f_COURIER_TASK_COMPLETE_MESSAGE = "and complete your courier task!"; }
    return LootTrackerPlugin.__f_COURIER_TASK_COMPLETE_MESSAGE;
  }
  static set COURIER_TASK_COMPLETE_MESSAGE(v) { LootTrackerPlugin.__f_COURIER_TASK_COMPLETE_MESSAGE = v; LootTrackerPlugin.__f_COURIER_TASK_COMPLETE_MESSAGE_done = true; }
  static __f_HERBIBOAR_LOOTED_MESSAGE_done = false;
  static get HERBIBOAR_LOOTED_MESSAGE() {
    if (!LootTrackerPlugin.__f_HERBIBOAR_LOOTED_MESSAGE_done) { LootTrackerPlugin.__f_HERBIBOAR_LOOTED_MESSAGE_done = true; LootTrackerPlugin.__f_HERBIBOAR_LOOTED_MESSAGE = "You harvest herbs from the herbiboar, whereupon it escapes."; }
    return LootTrackerPlugin.__f_HERBIBOAR_LOOTED_MESSAGE;
  }
  static set HERBIBOAR_LOOTED_MESSAGE(v) { LootTrackerPlugin.__f_HERBIBOAR_LOOTED_MESSAGE = v; LootTrackerPlugin.__f_HERBIBOAR_LOOTED_MESSAGE_done = true; }
  static __f_HERBIBOAR_EVENT_done = false;
  static get HERBIBOAR_EVENT() {
    if (!LootTrackerPlugin.__f_HERBIBOAR_EVENT_done) { LootTrackerPlugin.__f_HERBIBOAR_EVENT_done = true; LootTrackerPlugin.__f_HERBIBOAR_EVENT = "Herbiboar"; }
    return LootTrackerPlugin.__f_HERBIBOAR_EVENT;
  }
  static set HERBIBOAR_EVENT(v) { LootTrackerPlugin.__f_HERBIBOAR_EVENT = v; LootTrackerPlugin.__f_HERBIBOAR_EVENT_done = true; }
  static __f_HERBIBOAR_HERB_SACK_PATTERN_done = false;
  static get HERBIBOAR_HERB_SACK_PATTERN() {
    if (!LootTrackerPlugin.__f_HERBIBOAR_HERB_SACK_PATTERN_done) { LootTrackerPlugin.__f_HERBIBOAR_HERB_SACK_PATTERN_done = true; LootTrackerPlugin.__f_HERBIBOAR_HERB_SACK_PATTERN = Pattern.compile(".+(Grimy .+?) herb.+"); }
    return LootTrackerPlugin.__f_HERBIBOAR_HERB_SACK_PATTERN;
  }
  static set HERBIBOAR_HERB_SACK_PATTERN(v) { LootTrackerPlugin.__f_HERBIBOAR_HERB_SACK_PATTERN = v; LootTrackerPlugin.__f_HERBIBOAR_HERB_SACK_PATTERN_done = true; }
  static __f_ZOMBIE_PIRATE_LOCKER_EVENT_done = false;
  static get ZOMBIE_PIRATE_LOCKER_EVENT() {
    if (!LootTrackerPlugin.__f_ZOMBIE_PIRATE_LOCKER_EVENT_done) { LootTrackerPlugin.__f_ZOMBIE_PIRATE_LOCKER_EVENT_done = true; LootTrackerPlugin.__f_ZOMBIE_PIRATE_LOCKER_EVENT = "Zombie Pirate's Locker"; }
    return LootTrackerPlugin.__f_ZOMBIE_PIRATE_LOCKER_EVENT;
  }
  static set ZOMBIE_PIRATE_LOCKER_EVENT(v) { LootTrackerPlugin.__f_ZOMBIE_PIRATE_LOCKER_EVENT = v; LootTrackerPlugin.__f_ZOMBIE_PIRATE_LOCKER_EVENT_done = true; }
  static __f_ZOMBIE_PIRATE_LOCKER_PATTERN_done = false;
  static get ZOMBIE_PIRATE_LOCKER_PATTERN() {
    if (!LootTrackerPlugin.__f_ZOMBIE_PIRATE_LOCKER_PATTERN_done) { LootTrackerPlugin.__f_ZOMBIE_PIRATE_LOCKER_PATTERN_done = true; LootTrackerPlugin.__f_ZOMBIE_PIRATE_LOCKER_PATTERN = Pattern.compile("You loot the locker and receive <col=[\\da-f]{6}>(?<qty>[\\d,]+) x (?<item>.+)</col>\\."); }
    return LootTrackerPlugin.__f_ZOMBIE_PIRATE_LOCKER_PATTERN;
  }
  static set ZOMBIE_PIRATE_LOCKER_PATTERN(v) { LootTrackerPlugin.__f_ZOMBIE_PIRATE_LOCKER_PATTERN = v; LootTrackerPlugin.__f_ZOMBIE_PIRATE_LOCKER_PATTERN_done = true; }
  static __f_SALVAGE_PATTERN_done = false;
  static get SALVAGE_PATTERN() {
    if (!LootTrackerPlugin.__f_SALVAGE_PATTERN_done) { LootTrackerPlugin.__f_SALVAGE_PATTERN_done = true; LootTrackerPlugin.__f_SALVAGE_PATTERN = Pattern.compile("You sort through the\\s+(?<tier>\\S+)\\s+salvage.*"); }
    return LootTrackerPlugin.__f_SALVAGE_PATTERN;
  }
  static set SALVAGE_PATTERN(v) { LootTrackerPlugin.__f_SALVAGE_PATTERN = v; LootTrackerPlugin.__f_SALVAGE_PATTERN_done = true; }
  static __f_GOLEM_CRAFTING_PATTERN_done = false;
  static get GOLEM_CRAFTING_PATTERN() {
    if (!LootTrackerPlugin.__f_GOLEM_CRAFTING_PATTERN_done) { LootTrackerPlugin.__f_GOLEM_CRAFTING_PATTERN_done = true; LootTrackerPlugin.__f_GOLEM_CRAFTING_PATTERN = Pattern.compile("As you complete the golem it leaves a gift (?:on the ground|in your gem (?:bag|sack)) for you: 1 x (?<item>Uncut diamond|Uncut emerald|Uncut ruby|Uncut sapphire|Jeweller's chisel)\\.?$"); }
    return LootTrackerPlugin.__f_GOLEM_CRAFTING_PATTERN;
  }
  static set GOLEM_CRAFTING_PATTERN(v) { LootTrackerPlugin.__f_GOLEM_CRAFTING_PATTERN = v; LootTrackerPlugin.__f_GOLEM_CRAFTING_PATTERN_done = true; }
  static __f_GOLEM_CRAFTING_EVENT_done = false;
  static get GOLEM_CRAFTING_EVENT() {
    if (!LootTrackerPlugin.__f_GOLEM_CRAFTING_EVENT_done) { LootTrackerPlugin.__f_GOLEM_CRAFTING_EVENT_done = true; LootTrackerPlugin.__f_GOLEM_CRAFTING_EVENT = "Golem Crafting"; }
    return LootTrackerPlugin.__f_GOLEM_CRAFTING_EVENT;
  }
  static set GOLEM_CRAFTING_EVENT(v) { LootTrackerPlugin.__f_GOLEM_CRAFTING_EVENT = v; LootTrackerPlugin.__f_GOLEM_CRAFTING_EVENT_done = true; }
  static __f_GOLEM_CRAFTING_REWARDS_done = false;
  static get GOLEM_CRAFTING_REWARDS() {
    if (!LootTrackerPlugin.__f_GOLEM_CRAFTING_REWARDS_done) { LootTrackerPlugin.__f_GOLEM_CRAFTING_REWARDS_done = true; LootTrackerPlugin.__f_GOLEM_CRAFTING_REWARDS = Map.of_("Uncut diamond", ItemID.UNCUT_DIAMOND, "Uncut emerald", ItemID.UNCUT_EMERALD, "Uncut ruby", ItemID.UNCUT_RUBY, "Uncut sapphire", ItemID.UNCUT_SAPPHIRE, "Jeweller's chisel", ItemID.JEWELLERS_CHISEL); }
    return LootTrackerPlugin.__f_GOLEM_CRAFTING_REWARDS;
  }
  static set GOLEM_CRAFTING_REWARDS(v) { LootTrackerPlugin.__f_GOLEM_CRAFTING_REWARDS = v; LootTrackerPlugin.__f_GOLEM_CRAFTING_REWARDS_done = true; }
  static __f_SEEDPACK_EVENT_done = false;
  static get SEEDPACK_EVENT() {
    if (!LootTrackerPlugin.__f_SEEDPACK_EVENT_done) { LootTrackerPlugin.__f_SEEDPACK_EVENT_done = true; LootTrackerPlugin.__f_SEEDPACK_EVENT = "Seed pack"; }
    return LootTrackerPlugin.__f_SEEDPACK_EVENT;
  }
  static set SEEDPACK_EVENT(v) { LootTrackerPlugin.__f_SEEDPACK_EVENT = v; LootTrackerPlugin.__f_SEEDPACK_EVENT_done = true; }
  static __f_CHEST_LOOTED_MESSAGE_done = false;
  static get CHEST_LOOTED_MESSAGE() {
    if (!LootTrackerPlugin.__f_CHEST_LOOTED_MESSAGE_done) { LootTrackerPlugin.__f_CHEST_LOOTED_MESSAGE_done = true; LootTrackerPlugin.__f_CHEST_LOOTED_MESSAGE = "You find some treasure in the chest!"; }
    return LootTrackerPlugin.__f_CHEST_LOOTED_MESSAGE;
  }
  static set CHEST_LOOTED_MESSAGE(v) { LootTrackerPlugin.__f_CHEST_LOOTED_MESSAGE = v; LootTrackerPlugin.__f_CHEST_LOOTED_MESSAGE_done = true; }
  static __f_ROGUES_CHEST_PATTERN_done = false;
  static get ROGUES_CHEST_PATTERN() {
    if (!LootTrackerPlugin.__f_ROGUES_CHEST_PATTERN_done) { LootTrackerPlugin.__f_ROGUES_CHEST_PATTERN_done = true; LootTrackerPlugin.__f_ROGUES_CHEST_PATTERN = Pattern.compile("You find (a|some)([a-z\\s]*) inside."); }
    return LootTrackerPlugin.__f_ROGUES_CHEST_PATTERN;
  }
  static set ROGUES_CHEST_PATTERN(v) { LootTrackerPlugin.__f_ROGUES_CHEST_PATTERN = v; LootTrackerPlugin.__f_ROGUES_CHEST_PATTERN_done = true; }
  static __f_LARRAN_LOOTED_PATTERN_done = false;
  static get LARRAN_LOOTED_PATTERN() {
    if (!LootTrackerPlugin.__f_LARRAN_LOOTED_PATTERN_done) { LootTrackerPlugin.__f_LARRAN_LOOTED_PATTERN_done = true; LootTrackerPlugin.__f_LARRAN_LOOTED_PATTERN = Pattern.compile("You have opened Larran's (big|small) chest .*"); }
    return LootTrackerPlugin.__f_LARRAN_LOOTED_PATTERN;
  }
  static set LARRAN_LOOTED_PATTERN(v) { LootTrackerPlugin.__f_LARRAN_LOOTED_PATTERN = v; LootTrackerPlugin.__f_LARRAN_LOOTED_PATTERN_done = true; }
  static __f_ALCHEMIST_SIGNET_CHEST_MESSAGE_done = false;
  static get ALCHEMIST_SIGNET_CHEST_MESSAGE() {
    if (!LootTrackerPlugin.__f_ALCHEMIST_SIGNET_CHEST_MESSAGE_done) { LootTrackerPlugin.__f_ALCHEMIST_SIGNET_CHEST_MESSAGE_done = true; LootTrackerPlugin.__f_ALCHEMIST_SIGNET_CHEST_MESSAGE = "You take some loot from inside."; }
    return LootTrackerPlugin.__f_ALCHEMIST_SIGNET_CHEST_MESSAGE;
  }
  static set ALCHEMIST_SIGNET_CHEST_MESSAGE(v) { LootTrackerPlugin.__f_ALCHEMIST_SIGNET_CHEST_MESSAGE = v; LootTrackerPlugin.__f_ALCHEMIST_SIGNET_CHEST_MESSAGE_done = true; }
  static __f_OTHER_CHEST_LOOTED_MESSAGE_done = false;
  static get OTHER_CHEST_LOOTED_MESSAGE() {
    if (!LootTrackerPlugin.__f_OTHER_CHEST_LOOTED_MESSAGE_done) { LootTrackerPlugin.__f_OTHER_CHEST_LOOTED_MESSAGE_done = true; LootTrackerPlugin.__f_OTHER_CHEST_LOOTED_MESSAGE = "You steal some loot from the chest."; }
    return LootTrackerPlugin.__f_OTHER_CHEST_LOOTED_MESSAGE;
  }
  static set OTHER_CHEST_LOOTED_MESSAGE(v) { LootTrackerPlugin.__f_OTHER_CHEST_LOOTED_MESSAGE = v; LootTrackerPlugin.__f_OTHER_CHEST_LOOTED_MESSAGE_done = true; }
  static __f_DORGESH_KAAN_CHEST_LOOTED_MESSAGE_done = false;
  static get DORGESH_KAAN_CHEST_LOOTED_MESSAGE() {
    if (!LootTrackerPlugin.__f_DORGESH_KAAN_CHEST_LOOTED_MESSAGE_done) { LootTrackerPlugin.__f_DORGESH_KAAN_CHEST_LOOTED_MESSAGE_done = true; LootTrackerPlugin.__f_DORGESH_KAAN_CHEST_LOOTED_MESSAGE = "You find treasure inside!"; }
    return LootTrackerPlugin.__f_DORGESH_KAAN_CHEST_LOOTED_MESSAGE;
  }
  static set DORGESH_KAAN_CHEST_LOOTED_MESSAGE(v) { LootTrackerPlugin.__f_DORGESH_KAAN_CHEST_LOOTED_MESSAGE = v; LootTrackerPlugin.__f_DORGESH_KAAN_CHEST_LOOTED_MESSAGE_done = true; }
  static __f_GRUBBY_CHEST_LOOTED_MESSAGE_done = false;
  static get GRUBBY_CHEST_LOOTED_MESSAGE() {
    if (!LootTrackerPlugin.__f_GRUBBY_CHEST_LOOTED_MESSAGE_done) { LootTrackerPlugin.__f_GRUBBY_CHEST_LOOTED_MESSAGE_done = true; LootTrackerPlugin.__f_GRUBBY_CHEST_LOOTED_MESSAGE = Pattern.compile("You find treasure(?: and supplies|, supplies, and a weirdly coloured egg sac) within the chest."); }
    return LootTrackerPlugin.__f_GRUBBY_CHEST_LOOTED_MESSAGE;
  }
  static set GRUBBY_CHEST_LOOTED_MESSAGE(v) { LootTrackerPlugin.__f_GRUBBY_CHEST_LOOTED_MESSAGE = v; LootTrackerPlugin.__f_GRUBBY_CHEST_LOOTED_MESSAGE_done = true; }
  static __f_ANCIENT_CHEST_LOOTED_MESSAGE_done = false;
  static get ANCIENT_CHEST_LOOTED_MESSAGE() {
    if (!LootTrackerPlugin.__f_ANCIENT_CHEST_LOOTED_MESSAGE_done) { LootTrackerPlugin.__f_ANCIENT_CHEST_LOOTED_MESSAGE_done = true; LootTrackerPlugin.__f_ANCIENT_CHEST_LOOTED_MESSAGE = "You open the chest and find"; }
    return LootTrackerPlugin.__f_ANCIENT_CHEST_LOOTED_MESSAGE;
  }
  static set ANCIENT_CHEST_LOOTED_MESSAGE(v) { LootTrackerPlugin.__f_ANCIENT_CHEST_LOOTED_MESSAGE = v; LootTrackerPlugin.__f_ANCIENT_CHEST_LOOTED_MESSAGE_done = true; }
  static __f_HAM_CHEST_LOOTED_PATTERN_done = false;
  static get HAM_CHEST_LOOTED_PATTERN() {
    if (!LootTrackerPlugin.__f_HAM_CHEST_LOOTED_PATTERN_done) { LootTrackerPlugin.__f_HAM_CHEST_LOOTED_PATTERN_done = true; LootTrackerPlugin.__f_HAM_CHEST_LOOTED_PATTERN = Pattern.compile("Your (?<key>[a-z]+) key breaks in the lock.*"); }
    return LootTrackerPlugin.__f_HAM_CHEST_LOOTED_PATTERN;
  }
  static set HAM_CHEST_LOOTED_PATTERN(v) { LootTrackerPlugin.__f_HAM_CHEST_LOOTED_PATTERN = v; LootTrackerPlugin.__f_HAM_CHEST_LOOTED_PATTERN_done = true; }
  static __f_HAM_STOREROOM_REGION_done = false;
  static get HAM_STOREROOM_REGION() {
    if (!LootTrackerPlugin.__f_HAM_STOREROOM_REGION_done) { LootTrackerPlugin.__f_HAM_STOREROOM_REGION_done = true; LootTrackerPlugin.__f_HAM_STOREROOM_REGION = 10321; }
    return LootTrackerPlugin.__f_HAM_STOREROOM_REGION;
  }
  static set HAM_STOREROOM_REGION(v) { LootTrackerPlugin.__f_HAM_STOREROOM_REGION = v; LootTrackerPlugin.__f_HAM_STOREROOM_REGION_done = true; }
  static __f_LAVA_MAZE_NORTH_EAST_REGION_done = false;
  static get LAVA_MAZE_NORTH_EAST_REGION() {
    if (!LootTrackerPlugin.__f_LAVA_MAZE_NORTH_EAST_REGION_done) { LootTrackerPlugin.__f_LAVA_MAZE_NORTH_EAST_REGION_done = true; LootTrackerPlugin.__f_LAVA_MAZE_NORTH_EAST_REGION = 12348; }
    return LootTrackerPlugin.__f_LAVA_MAZE_NORTH_EAST_REGION;
  }
  static set LAVA_MAZE_NORTH_EAST_REGION(v) { LootTrackerPlugin.__f_LAVA_MAZE_NORTH_EAST_REGION = v; LootTrackerPlugin.__f_LAVA_MAZE_NORTH_EAST_REGION_done = true; }
  static __f_CHEST_EVENT_TYPES_done = false;
  static get CHEST_EVENT_TYPES() {
    if (!LootTrackerPlugin.__f_CHEST_EVENT_TYPES_done) { LootTrackerPlugin.__f_CHEST_EVENT_TYPES_done = true; LootTrackerPlugin.__f_CHEST_EVENT_TYPES = new ImmutableMap.Builder().put(5179, "Brimstone Chest").put(11573, "Crystal Chest").put(12093, "Larran's big chest").put(13113, "Larran's small chest").put(13151, "Elven Crystal Chest").put(5277, "Stone chest").put(10835, "Dorgesh-Kaan Chest").put(10834, "Dorgesh-Kaan Chest").put(7323, "Grubby Chest").put(8593, "Isle of Souls Chest").put(7827, "Dark Chest").put(13117, "Rogues' Chest").put(13156, "Chest (Ancient Vault)").put(LootTrackerPlugin.LAVA_MAZE_NORTH_EAST_REGION, "Muddy Chest").put(5422, "Chest (Aldarin Villas)").put(6550, "Chest (Moon key)").put(5521, "Chest (Alchemist's signet)").put(12073, "Rusty chest").put(7470, "Rusty chest").put(6187, "Tarnished chest").put(6953, "Tarnished chest").put(7743, "Reinforced chest").put(8758, "Reinforced chest").build(); }
    return LootTrackerPlugin.__f_CHEST_EVENT_TYPES;
  }
  static set CHEST_EVENT_TYPES(v) { LootTrackerPlugin.__f_CHEST_EVENT_TYPES = v; LootTrackerPlugin.__f_CHEST_EVENT_TYPES_done = true; }
  static __f_SLAYER_CHEST_EVENT_TYPES_done = false;
  static get SLAYER_CHEST_EVENT_TYPES() {
    if (!LootTrackerPlugin.__f_SLAYER_CHEST_EVENT_TYPES_done) { LootTrackerPlugin.__f_SLAYER_CHEST_EVENT_TYPES_done = true; LootTrackerPlugin.__f_SLAYER_CHEST_EVENT_TYPES = ImmutableSet.of_("Brimstone Chest", "Larran's big chest", "Larran's small chest"); }
    return LootTrackerPlugin.__f_SLAYER_CHEST_EVENT_TYPES;
  }
  static set SLAYER_CHEST_EVENT_TYPES(v) { LootTrackerPlugin.__f_SLAYER_CHEST_EVENT_TYPES = v; LootTrackerPlugin.__f_SLAYER_CHEST_EVENT_TYPES_done = true; }
  static __f_SHADE_CHEST_NO_KEY_PATTERN_done = false;
  static get SHADE_CHEST_NO_KEY_PATTERN() {
    if (!LootTrackerPlugin.__f_SHADE_CHEST_NO_KEY_PATTERN_done) { LootTrackerPlugin.__f_SHADE_CHEST_NO_KEY_PATTERN_done = true; LootTrackerPlugin.__f_SHADE_CHEST_NO_KEY_PATTERN = Pattern.compile("You need a [a-z]+ key with a [a-z]+ trim to open this chest .*"); }
    return LootTrackerPlugin.__f_SHADE_CHEST_NO_KEY_PATTERN;
  }
  static set SHADE_CHEST_NO_KEY_PATTERN(v) { LootTrackerPlugin.__f_SHADE_CHEST_NO_KEY_PATTERN = v; LootTrackerPlugin.__f_SHADE_CHEST_NO_KEY_PATTERN_done = true; }
  static __f_SHADE_CHEST_OBJECTS_done = false;
  static get SHADE_CHEST_OBJECTS() {
    if (!LootTrackerPlugin.__f_SHADE_CHEST_OBJECTS_done) { LootTrackerPlugin.__f_SHADE_CHEST_OBJECTS_done = true; LootTrackerPlugin.__f_SHADE_CHEST_OBJECTS = new ImmutableMap.Builder().put(ObjectID.SHADECHEST_BRONZE_BLOODRED, "Bronze key red").put(ObjectID.SHADECHEST_BRONZE_BROWN, "Bronze key brown").put(ObjectID.SHADECHEST_BRONZE_CRIMSON, "Bronze key crimson").put(ObjectID.SHADECHEST_BRONZE_BLACK, "Bronze key black").put(ObjectID.SHADECHEST_BRONZE_PURPLE, "Bronze key purple").put(ObjectID.SHADECHEST_STEEL_BLOODRED, "Steel key red").put(ObjectID.SHADECHEST_STEEL_BROWN, "Steel key brown").put(ObjectID.SHADECHEST_STEEL_CRIMSON, "Steel key crimson").put(ObjectID.SHADECHEST_STEEL_BLACK, "Steel key black").put(ObjectID.SHADECHEST_STEEL_PURPLE, "Steel key purple").put(ObjectID.SHADECHEST_BLACK_BLOODRED, "Black key red").put(ObjectID.SHADECHEST_BLACK_BROWN, "Black key brown").put(ObjectID.SHADECHEST_BLACK_CRIMSON, "Black key crimson").put(ObjectID.SHADECHEST_BLACK_BLACK, "Black key black").put(ObjectID.SHADECHEST_BLACK_PURPLE, "Black key purple").put(ObjectID.SHADECHEST_SILVER_BLOODRED, "Silver key red").put(ObjectID.SHADECHEST_SILVER_BROWN, "Silver key brown").put(ObjectID.SHADECHEST_SILVER_CRIMSON, "Silver key crimson").put(ObjectID.SHADECHEST_SILVER_BLACK, "Silver key black").put(ObjectID.SHADECHEST_SILVER_PURPLE, "Silver key purple").put(ObjectID.SHADECHEST_GOLD_BLOODRED, "Gold key red").put(ObjectID.SHADECHEST_GOLD_BROWN, "Gold key brown").put(ObjectID.SHADECHEST_GOLD_CRIMSON, "Gold key crimson").put(ObjectID.SHADECHEST_GOLD_BLACK, "Gold key black").put(ObjectID.SHADECHEST_GOLD_PURPLE, "Gold key purple").build(); }
    return LootTrackerPlugin.__f_SHADE_CHEST_OBJECTS;
  }
  static set SHADE_CHEST_OBJECTS(v) { LootTrackerPlugin.__f_SHADE_CHEST_OBJECTS = v; LootTrackerPlugin.__f_SHADE_CHEST_OBJECTS_done = true; }
  static __f_HALLOWED_SACK_EVENT_done = false;
  static get HALLOWED_SACK_EVENT() {
    if (!LootTrackerPlugin.__f_HALLOWED_SACK_EVENT_done) { LootTrackerPlugin.__f_HALLOWED_SACK_EVENT_done = true; LootTrackerPlugin.__f_HALLOWED_SACK_EVENT = "Hallowed Sack"; }
    return LootTrackerPlugin.__f_HALLOWED_SACK_EVENT;
  }
  static set HALLOWED_SACK_EVENT(v) { LootTrackerPlugin.__f_HALLOWED_SACK_EVENT = v; LootTrackerPlugin.__f_HALLOWED_SACK_EVENT_done = true; }
  static __f_LAST_MAN_STANDING_REGIONS_done = false;
  static get LAST_MAN_STANDING_REGIONS() {
    if (!LootTrackerPlugin.__f_LAST_MAN_STANDING_REGIONS_done) { LootTrackerPlugin.__f_LAST_MAN_STANDING_REGIONS_done = true; LootTrackerPlugin.__f_LAST_MAN_STANDING_REGIONS = ImmutableSet.of_(13658, 13659, 13660, 13914, 13915, 13916, 13918, 13919, 13920, 14174, 14175, 14176, 14430, 14431, 14432); }
    return LootTrackerPlugin.__f_LAST_MAN_STANDING_REGIONS;
  }
  static set LAST_MAN_STANDING_REGIONS(v) { LootTrackerPlugin.__f_LAST_MAN_STANDING_REGIONS = v; LootTrackerPlugin.__f_LAST_MAN_STANDING_REGIONS_done = true; }
  static __f_PICKPOCKET_REGEX_done = false;
  static get PICKPOCKET_REGEX() {
    if (!LootTrackerPlugin.__f_PICKPOCKET_REGEX_done) { LootTrackerPlugin.__f_PICKPOCKET_REGEX_done = true; LootTrackerPlugin.__f_PICKPOCKET_REGEX = Pattern.compile("You pick (the )?(?<target>.+)'s? pocket.*"); }
    return LootTrackerPlugin.__f_PICKPOCKET_REGEX;
  }
  static set PICKPOCKET_REGEX(v) { LootTrackerPlugin.__f_PICKPOCKET_REGEX = v; LootTrackerPlugin.__f_PICKPOCKET_REGEX_done = true; }
  static __f_BIRDNEST_EVENT_done = false;
  static get BIRDNEST_EVENT() {
    if (!LootTrackerPlugin.__f_BIRDNEST_EVENT_done) { LootTrackerPlugin.__f_BIRDNEST_EVENT_done = true; LootTrackerPlugin.__f_BIRDNEST_EVENT = "Bird nest"; }
    return LootTrackerPlugin.__f_BIRDNEST_EVENT;
  }
  static set BIRDNEST_EVENT(v) { LootTrackerPlugin.__f_BIRDNEST_EVENT = v; LootTrackerPlugin.__f_BIRDNEST_EVENT_done = true; }
  static __f_BIRDNEST_IDS_done = false;
  static get BIRDNEST_IDS() {
    if (!LootTrackerPlugin.__f_BIRDNEST_IDS_done) { LootTrackerPlugin.__f_BIRDNEST_IDS_done = true; LootTrackerPlugin.__f_BIRDNEST_IDS = ImmutableSet.of_(ItemID.BIRD_NEST_EGG_RED, ItemID.BIRD_NEST_EGG_GREEN, ItemID.BIRD_NEST_EGG_BLUE, ItemID.BIRD_NEST_SEEDS, ItemID.BIRD_NEST_RING, ItemID.BIRD_NEST_CHEAPSEEDS, ItemID.BIRD_NEST_DECENTSEEDS, ItemID.BIRD_NEST_SEEDS_JAN2019, ItemID.BIRD_NEST_DECENTSEEDS_JAN2019); }
    return LootTrackerPlugin.__f_BIRDNEST_IDS;
  }
  static set BIRDNEST_IDS(v) { LootTrackerPlugin.__f_BIRDNEST_IDS = v; LootTrackerPlugin.__f_BIRDNEST_IDS_done = true; }
  static __f_BIRDHOUSE_PATTERN_done = false;
  static get BIRDHOUSE_PATTERN() {
    if (!LootTrackerPlugin.__f_BIRDHOUSE_PATTERN_done) { LootTrackerPlugin.__f_BIRDHOUSE_PATTERN_done = true; LootTrackerPlugin.__f_BIRDHOUSE_PATTERN = Pattern.compile("You dismantle and discard the trap, retrieving (?:(?:a|\\d{1,2}) nests?, )?10 dead birds, \\d{1,3} feathers and (\\d,?\\d{1,3}) Hunter XP\\."); }
    return LootTrackerPlugin.__f_BIRDHOUSE_PATTERN;
  }
  static set BIRDHOUSE_PATTERN(v) { LootTrackerPlugin.__f_BIRDHOUSE_PATTERN = v; LootTrackerPlugin.__f_BIRDHOUSE_PATTERN_done = true; }
  static __f_BIRDHOUSE_XP_TO_TYPE_done = false;
  static get BIRDHOUSE_XP_TO_TYPE() {
    if (!LootTrackerPlugin.__f_BIRDHOUSE_XP_TO_TYPE_done) { LootTrackerPlugin.__f_BIRDHOUSE_XP_TO_TYPE_done = true; LootTrackerPlugin.__f_BIRDHOUSE_XP_TO_TYPE = new ImmutableMap.Builder().put(112, "Regular Bird House").put(168, "Oak Bird House").put(224, "Willow Bird House").put(280, "Teak Bird House").put(369, "Maple Bird House").put(480, "Mahogany Bird House").put(612, "Yew Bird House").put(969, "Magic Bird House").put(1200, "Redwood Bird House").build(); }
    return LootTrackerPlugin.__f_BIRDHOUSE_XP_TO_TYPE;
  }
  static set BIRDHOUSE_XP_TO_TYPE(v) { LootTrackerPlugin.__f_BIRDHOUSE_XP_TO_TYPE = v; LootTrackerPlugin.__f_BIRDHOUSE_XP_TO_TYPE_done = true; }
  static __f_PICKPOCKET_DISAMBIGUATION_MAP_done = false;
  static get PICKPOCKET_DISAMBIGUATION_MAP() {
    if (!LootTrackerPlugin.__f_PICKPOCKET_DISAMBIGUATION_MAP_done) { LootTrackerPlugin.__f_PICKPOCKET_DISAMBIGUATION_MAP_done = true; LootTrackerPlugin.__f_PICKPOCKET_DISAMBIGUATION_MAP = ImmutableMultimap.of_("H.A.M. Member", "Man", "H.A.M. Member", "Woman"); }
    return LootTrackerPlugin.__f_PICKPOCKET_DISAMBIGUATION_MAP;
  }
  static set PICKPOCKET_DISAMBIGUATION_MAP(v) { LootTrackerPlugin.__f_PICKPOCKET_DISAMBIGUATION_MAP = v; LootTrackerPlugin.__f_PICKPOCKET_DISAMBIGUATION_MAP_done = true; }
  static __f_CASKET_EVENT_done = false;
  static get CASKET_EVENT() {
    if (!LootTrackerPlugin.__f_CASKET_EVENT_done) { LootTrackerPlugin.__f_CASKET_EVENT_done = true; LootTrackerPlugin.__f_CASKET_EVENT = "Casket"; }
    return LootTrackerPlugin.__f_CASKET_EVENT;
  }
  static set CASKET_EVENT(v) { LootTrackerPlugin.__f_CASKET_EVENT = v; LootTrackerPlugin.__f_CASKET_EVENT_done = true; }
  static __f_ORE_PACK_VM_EVENT_done = false;
  static get ORE_PACK_VM_EVENT() {
    if (!LootTrackerPlugin.__f_ORE_PACK_VM_EVENT_done) { LootTrackerPlugin.__f_ORE_PACK_VM_EVENT_done = true; LootTrackerPlugin.__f_ORE_PACK_VM_EVENT = "Ore Pack (Volcanic Mine)"; }
    return LootTrackerPlugin.__f_ORE_PACK_VM_EVENT;
  }
  static set ORE_PACK_VM_EVENT(v) { LootTrackerPlugin.__f_ORE_PACK_VM_EVENT = v; LootTrackerPlugin.__f_ORE_PACK_VM_EVENT_done = true; }
  static __f_WINTERTODT_SUPPLY_CRATE_EVENT_done = false;
  static get WINTERTODT_SUPPLY_CRATE_EVENT() {
    if (!LootTrackerPlugin.__f_WINTERTODT_SUPPLY_CRATE_EVENT_done) { LootTrackerPlugin.__f_WINTERTODT_SUPPLY_CRATE_EVENT_done = true; LootTrackerPlugin.__f_WINTERTODT_SUPPLY_CRATE_EVENT = "Supply crate (Wintertodt)"; }
    return LootTrackerPlugin.__f_WINTERTODT_SUPPLY_CRATE_EVENT;
  }
  static set WINTERTODT_SUPPLY_CRATE_EVENT(v) { LootTrackerPlugin.__f_WINTERTODT_SUPPLY_CRATE_EVENT = v; LootTrackerPlugin.__f_WINTERTODT_SUPPLY_CRATE_EVENT_done = true; }
  static __f_WINTERTODT_REWARD_CART_EVENT_done = false;
  static get WINTERTODT_REWARD_CART_EVENT() {
    if (!LootTrackerPlugin.__f_WINTERTODT_REWARD_CART_EVENT_done) { LootTrackerPlugin.__f_WINTERTODT_REWARD_CART_EVENT_done = true; LootTrackerPlugin.__f_WINTERTODT_REWARD_CART_EVENT = "Reward cart (Wintertodt)"; }
    return LootTrackerPlugin.__f_WINTERTODT_REWARD_CART_EVENT;
  }
  static set WINTERTODT_REWARD_CART_EVENT(v) { LootTrackerPlugin.__f_WINTERTODT_REWARD_CART_EVENT = v; LootTrackerPlugin.__f_WINTERTODT_REWARD_CART_EVENT_done = true; }
  static __f_WINTERTODT_LOOT_STRING_done = false;
  static get WINTERTODT_LOOT_STRING() {
    if (!LootTrackerPlugin.__f_WINTERTODT_LOOT_STRING_done) { LootTrackerPlugin.__f_WINTERTODT_LOOT_STRING_done = true; LootTrackerPlugin.__f_WINTERTODT_LOOT_STRING = "You found some loot: "; }
    return LootTrackerPlugin.__f_WINTERTODT_LOOT_STRING;
  }
  static set WINTERTODT_LOOT_STRING(v) { LootTrackerPlugin.__f_WINTERTODT_LOOT_STRING = v; LootTrackerPlugin.__f_WINTERTODT_LOOT_STRING_done = true; }
  static __f_WINTERTODT_REGION_done = false;
  static get WINTERTODT_REGION() {
    if (!LootTrackerPlugin.__f_WINTERTODT_REGION_done) { LootTrackerPlugin.__f_WINTERTODT_REGION_done = true; LootTrackerPlugin.__f_WINTERTODT_REGION = 6461; }
    return LootTrackerPlugin.__f_WINTERTODT_REGION;
  }
  static set WINTERTODT_REGION(v) { LootTrackerPlugin.__f_WINTERTODT_REGION = v; LootTrackerPlugin.__f_WINTERTODT_REGION_done = true; }
  static __f_BAG_FULL_OF_GEMS_PERCY_EVENT_done = false;
  static get BAG_FULL_OF_GEMS_PERCY_EVENT() {
    if (!LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_PERCY_EVENT_done) { LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_PERCY_EVENT_done = true; LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_PERCY_EVENT = "Bag full of gems (Percy)"; }
    return LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_PERCY_EVENT;
  }
  static set BAG_FULL_OF_GEMS_PERCY_EVENT(v) { LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_PERCY_EVENT = v; LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_PERCY_EVENT_done = true; }
  static __f_BAG_FULL_OF_GEMS_BELONA_EVENT_done = false;
  static get BAG_FULL_OF_GEMS_BELONA_EVENT() {
    if (!LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_BELONA_EVENT_done) { LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_BELONA_EVENT_done = true; LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_BELONA_EVENT = "Bag full of gems (Belona)"; }
    return LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_BELONA_EVENT;
  }
  static set BAG_FULL_OF_GEMS_BELONA_EVENT(v) { LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_BELONA_EVENT = v; LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_BELONA_EVENT_done = true; }
  static __f_BAG_FULL_OF_GEMS_DUSURI_EVENT_done = false;
  static get BAG_FULL_OF_GEMS_DUSURI_EVENT() {
    if (!LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_DUSURI_EVENT_done) { LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_DUSURI_EVENT_done = true; LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_DUSURI_EVENT = "Bag full of gems (Dusuri)"; }
    return LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_DUSURI_EVENT;
  }
  static set BAG_FULL_OF_GEMS_DUSURI_EVENT(v) { LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_DUSURI_EVENT = v; LootTrackerPlugin.__f_BAG_FULL_OF_GEMS_DUSURI_EVENT_done = true; }
  static __f_SPOILS_OF_WAR_EVENT_done = false;
  static get SPOILS_OF_WAR_EVENT() {
    if (!LootTrackerPlugin.__f_SPOILS_OF_WAR_EVENT_done) { LootTrackerPlugin.__f_SPOILS_OF_WAR_EVENT_done = true; LootTrackerPlugin.__f_SPOILS_OF_WAR_EVENT = "Spoils of war"; }
    return LootTrackerPlugin.__f_SPOILS_OF_WAR_EVENT;
  }
  static set SPOILS_OF_WAR_EVENT(v) { LootTrackerPlugin.__f_SPOILS_OF_WAR_EVENT = v; LootTrackerPlugin.__f_SPOILS_OF_WAR_EVENT_done = true; }
  static __f_SOUL_WARS_REGIONS_done = false;
  static get SOUL_WARS_REGIONS() {
    if (!LootTrackerPlugin.__f_SOUL_WARS_REGIONS_done) { LootTrackerPlugin.__f_SOUL_WARS_REGIONS_done = true; LootTrackerPlugin.__f_SOUL_WARS_REGIONS = ImmutableSet.of_(8493, 8749, 9005); }
    return LootTrackerPlugin.__f_SOUL_WARS_REGIONS;
  }
  static set SOUL_WARS_REGIONS(v) { LootTrackerPlugin.__f_SOUL_WARS_REGIONS = v; LootTrackerPlugin.__f_SOUL_WARS_REGIONS_done = true; }
  static __f_TEMPOROSS_EVENT_done = false;
  static get TEMPOROSS_EVENT() {
    if (!LootTrackerPlugin.__f_TEMPOROSS_EVENT_done) { LootTrackerPlugin.__f_TEMPOROSS_EVENT_done = true; LootTrackerPlugin.__f_TEMPOROSS_EVENT = "Reward pool (Tempoross)"; }
    return LootTrackerPlugin.__f_TEMPOROSS_EVENT;
  }
  static set TEMPOROSS_EVENT(v) { LootTrackerPlugin.__f_TEMPOROSS_EVENT = v; LootTrackerPlugin.__f_TEMPOROSS_EVENT_done = true; }
  static __f_TEMPOROSS_CASKET_EVENT_done = false;
  static get TEMPOROSS_CASKET_EVENT() {
    if (!LootTrackerPlugin.__f_TEMPOROSS_CASKET_EVENT_done) { LootTrackerPlugin.__f_TEMPOROSS_CASKET_EVENT_done = true; LootTrackerPlugin.__f_TEMPOROSS_CASKET_EVENT = "Casket (Tempoross)"; }
    return LootTrackerPlugin.__f_TEMPOROSS_CASKET_EVENT;
  }
  static set TEMPOROSS_CASKET_EVENT(v) { LootTrackerPlugin.__f_TEMPOROSS_CASKET_EVENT = v; LootTrackerPlugin.__f_TEMPOROSS_CASKET_EVENT_done = true; }
  static __f_TEMPOROSS_LOOT_STRING_done = false;
  static get TEMPOROSS_LOOT_STRING() {
    if (!LootTrackerPlugin.__f_TEMPOROSS_LOOT_STRING_done) { LootTrackerPlugin.__f_TEMPOROSS_LOOT_STRING_done = true; LootTrackerPlugin.__f_TEMPOROSS_LOOT_STRING = "You found some loot: "; }
    return LootTrackerPlugin.__f_TEMPOROSS_LOOT_STRING;
  }
  static set TEMPOROSS_LOOT_STRING(v) { LootTrackerPlugin.__f_TEMPOROSS_LOOT_STRING = v; LootTrackerPlugin.__f_TEMPOROSS_LOOT_STRING_done = true; }
  static __f_TEMPOROSS_REGION_done = false;
  static get TEMPOROSS_REGION() {
    if (!LootTrackerPlugin.__f_TEMPOROSS_REGION_done) { LootTrackerPlugin.__f_TEMPOROSS_REGION_done = true; LootTrackerPlugin.__f_TEMPOROSS_REGION = 12588; }
    return LootTrackerPlugin.__f_TEMPOROSS_REGION;
  }
  static set TEMPOROSS_REGION(v) { LootTrackerPlugin.__f_TEMPOROSS_REGION = v; LootTrackerPlugin.__f_TEMPOROSS_REGION_done = true; }
  static __f_GUARDIANS_OF_THE_RIFT_EVENT_done = false;
  static get GUARDIANS_OF_THE_RIFT_EVENT() {
    if (!LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_EVENT_done) { LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_EVENT_done = true; LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_EVENT = "Guardians of the Rift"; }
    return LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_EVENT;
  }
  static set GUARDIANS_OF_THE_RIFT_EVENT(v) { LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_EVENT = v; LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_EVENT_done = true; }
  static __f_GUARDIANS_OF_THE_RIFT_LOOT_STRING_done = false;
  static get GUARDIANS_OF_THE_RIFT_LOOT_STRING() {
    if (!LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_LOOT_STRING_done) { LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_LOOT_STRING_done = true; LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_LOOT_STRING = "You found some loot: "; }
    return LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_LOOT_STRING;
  }
  static set GUARDIANS_OF_THE_RIFT_LOOT_STRING(v) { LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_LOOT_STRING = v; LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_LOOT_STRING_done = true; }
  static __f_GUARDIANS_OF_THE_RIFT_REGION_done = false;
  static get GUARDIANS_OF_THE_RIFT_REGION() {
    if (!LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_REGION_done) { LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_REGION_done = true; LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_REGION = 14484; }
    return LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_REGION;
  }
  static set GUARDIANS_OF_THE_RIFT_REGION(v) { LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_REGION = v; LootTrackerPlugin.__f_GUARDIANS_OF_THE_RIFT_REGION_done = true; }
  static __f_MAHOGANY_CRATE_EVENT_done = false;
  static get MAHOGANY_CRATE_EVENT() {
    if (!LootTrackerPlugin.__f_MAHOGANY_CRATE_EVENT_done) { LootTrackerPlugin.__f_MAHOGANY_CRATE_EVENT_done = true; LootTrackerPlugin.__f_MAHOGANY_CRATE_EVENT = "Supply crate (Mahogany Homes)"; }
    return LootTrackerPlugin.__f_MAHOGANY_CRATE_EVENT;
  }
  static set MAHOGANY_CRATE_EVENT(v) { LootTrackerPlugin.__f_MAHOGANY_CRATE_EVENT = v; LootTrackerPlugin.__f_MAHOGANY_CRATE_EVENT_done = true; }
  static __f_CHAMBERS_OF_XERIC_done = false;
  static get CHAMBERS_OF_XERIC() {
    if (!LootTrackerPlugin.__f_CHAMBERS_OF_XERIC_done) { LootTrackerPlugin.__f_CHAMBERS_OF_XERIC_done = true; LootTrackerPlugin.__f_CHAMBERS_OF_XERIC = "Chambers of Xeric"; }
    return LootTrackerPlugin.__f_CHAMBERS_OF_XERIC;
  }
  static set CHAMBERS_OF_XERIC(v) { LootTrackerPlugin.__f_CHAMBERS_OF_XERIC = v; LootTrackerPlugin.__f_CHAMBERS_OF_XERIC_done = true; }
  static __f_THEATRE_OF_BLOOD_done = false;
  static get THEATRE_OF_BLOOD() {
    if (!LootTrackerPlugin.__f_THEATRE_OF_BLOOD_done) { LootTrackerPlugin.__f_THEATRE_OF_BLOOD_done = true; LootTrackerPlugin.__f_THEATRE_OF_BLOOD = "Theatre of Blood"; }
    return LootTrackerPlugin.__f_THEATRE_OF_BLOOD;
  }
  static set THEATRE_OF_BLOOD(v) { LootTrackerPlugin.__f_THEATRE_OF_BLOOD = v; LootTrackerPlugin.__f_THEATRE_OF_BLOOD_done = true; }
  static __f_TOMBS_OF_AMASCUT_done = false;
  static get TOMBS_OF_AMASCUT() {
    if (!LootTrackerPlugin.__f_TOMBS_OF_AMASCUT_done) { LootTrackerPlugin.__f_TOMBS_OF_AMASCUT_done = true; LootTrackerPlugin.__f_TOMBS_OF_AMASCUT = "Tombs of Amascut"; }
    return LootTrackerPlugin.__f_TOMBS_OF_AMASCUT;
  }
  static set TOMBS_OF_AMASCUT(v) { LootTrackerPlugin.__f_TOMBS_OF_AMASCUT = v; LootTrackerPlugin.__f_TOMBS_OF_AMASCUT_done = true; }
  static __f_THE_FRACTURED_ARCHIVE_done = false;
  static get THE_FRACTURED_ARCHIVE() {
    if (!LootTrackerPlugin.__f_THE_FRACTURED_ARCHIVE_done) { LootTrackerPlugin.__f_THE_FRACTURED_ARCHIVE_done = true; LootTrackerPlugin.__f_THE_FRACTURED_ARCHIVE = "Fractured Archive"; }
    return LootTrackerPlugin.__f_THE_FRACTURED_ARCHIVE;
  }
  static set THE_FRACTURED_ARCHIVE(v) { LootTrackerPlugin.__f_THE_FRACTURED_ARCHIVE = v; LootTrackerPlugin.__f_THE_FRACTURED_ARCHIVE_done = true; }
  static __f_FONT_OF_CONSUMPTION_REGION_done = false;
  static get FONT_OF_CONSUMPTION_REGION() {
    if (!LootTrackerPlugin.__f_FONT_OF_CONSUMPTION_REGION_done) { LootTrackerPlugin.__f_FONT_OF_CONSUMPTION_REGION_done = true; LootTrackerPlugin.__f_FONT_OF_CONSUMPTION_REGION = 12106; }
    return LootTrackerPlugin.__f_FONT_OF_CONSUMPTION_REGION;
  }
  static set FONT_OF_CONSUMPTION_REGION(v) { LootTrackerPlugin.__f_FONT_OF_CONSUMPTION_REGION = v; LootTrackerPlugin.__f_FONT_OF_CONSUMPTION_REGION_done = true; }
  static __f_FONT_OF_CONSUMPTION_USE_MESSAGE_done = false;
  static get FONT_OF_CONSUMPTION_USE_MESSAGE() {
    if (!LootTrackerPlugin.__f_FONT_OF_CONSUMPTION_USE_MESSAGE_done) { LootTrackerPlugin.__f_FONT_OF_CONSUMPTION_USE_MESSAGE_done = true; LootTrackerPlugin.__f_FONT_OF_CONSUMPTION_USE_MESSAGE = "You place the Unsired into the Font of Consumption..."; }
    return LootTrackerPlugin.__f_FONT_OF_CONSUMPTION_USE_MESSAGE;
  }
  static set FONT_OF_CONSUMPTION_USE_MESSAGE(v) { LootTrackerPlugin.__f_FONT_OF_CONSUMPTION_USE_MESSAGE = v; LootTrackerPlugin.__f_FONT_OF_CONSUMPTION_USE_MESSAGE_done = true; }
  static __f_BA_HIGH_GAMBLE_done = false;
  static get BA_HIGH_GAMBLE() {
    if (!LootTrackerPlugin.__f_BA_HIGH_GAMBLE_done) { LootTrackerPlugin.__f_BA_HIGH_GAMBLE_done = true; LootTrackerPlugin.__f_BA_HIGH_GAMBLE = "Barbarian Assault high gamble"; }
    return LootTrackerPlugin.__f_BA_HIGH_GAMBLE;
  }
  static set BA_HIGH_GAMBLE(v) { LootTrackerPlugin.__f_BA_HIGH_GAMBLE = v; LootTrackerPlugin.__f_BA_HIGH_GAMBLE_done = true; }
  static __f_DOM_done = false;
  static get DOM() {
    if (!LootTrackerPlugin.__f_DOM_done) { LootTrackerPlugin.__f_DOM_done = true; LootTrackerPlugin.__f_DOM = "Doom of Mokhaiotl"; }
    return LootTrackerPlugin.__f_DOM;
  }
  static set DOM(v) { LootTrackerPlugin.__f_DOM = v; LootTrackerPlugin.__f_DOM_done = true; }
  static __f_MAGGOT_KING_done = false;
  static get MAGGOT_KING() {
    if (!LootTrackerPlugin.__f_MAGGOT_KING_done) { LootTrackerPlugin.__f_MAGGOT_KING_done = true; LootTrackerPlugin.__f_MAGGOT_KING = "Maggot King"; }
    return LootTrackerPlugin.__f_MAGGOT_KING;
  }
  static set MAGGOT_KING(v) { LootTrackerPlugin.__f_MAGGOT_KING = v; LootTrackerPlugin.__f_MAGGOT_KING_done = true; }
  static __f_MAGGOT_KING_TAKE_EGGS_SUPPLY_MESSAGE_done = false;
  static get MAGGOT_KING_TAKE_EGGS_SUPPLY_MESSAGE() {
    if (!LootTrackerPlugin.__f_MAGGOT_KING_TAKE_EGGS_SUPPLY_MESSAGE_done) { LootTrackerPlugin.__f_MAGGOT_KING_TAKE_EGGS_SUPPLY_MESSAGE_done = true; LootTrackerPlugin.__f_MAGGOT_KING_TAKE_EGGS_SUPPLY_MESSAGE = "A pile of half digested food spills out as you try to take the eggs."; }
    return LootTrackerPlugin.__f_MAGGOT_KING_TAKE_EGGS_SUPPLY_MESSAGE;
  }
  static set MAGGOT_KING_TAKE_EGGS_SUPPLY_MESSAGE(v) { LootTrackerPlugin.__f_MAGGOT_KING_TAKE_EGGS_SUPPLY_MESSAGE = v; LootTrackerPlugin.__f_MAGGOT_KING_TAKE_EGGS_SUPPLY_MESSAGE_done = true; }
  static __f_MAGGOT_KING_TAKE_EGGS_NO_LOOT_MESSAGE_done = false;
  static get MAGGOT_KING_TAKE_EGGS_NO_LOOT_MESSAGE() {
    if (!LootTrackerPlugin.__f_MAGGOT_KING_TAKE_EGGS_NO_LOOT_MESSAGE_done) { LootTrackerPlugin.__f_MAGGOT_KING_TAKE_EGGS_NO_LOOT_MESSAGE_done = true; LootTrackerPlugin.__f_MAGGOT_KING_TAKE_EGGS_NO_LOOT_MESSAGE = "The eggs pop as you try to take them."; }
    return LootTrackerPlugin.__f_MAGGOT_KING_TAKE_EGGS_NO_LOOT_MESSAGE;
  }
  static set MAGGOT_KING_TAKE_EGGS_NO_LOOT_MESSAGE(v) { LootTrackerPlugin.__f_MAGGOT_KING_TAKE_EGGS_NO_LOOT_MESSAGE = v; LootTrackerPlugin.__f_MAGGOT_KING_TAKE_EGGS_NO_LOOT_MESSAGE_done = true; }
  static __f_MAGGOT_KING_POP_EGG_NO_LOOT_MESSAGE_done = false;
  static get MAGGOT_KING_POP_EGG_NO_LOOT_MESSAGE() {
    if (!LootTrackerPlugin.__f_MAGGOT_KING_POP_EGG_NO_LOOT_MESSAGE_done) { LootTrackerPlugin.__f_MAGGOT_KING_POP_EGG_NO_LOOT_MESSAGE_done = true; LootTrackerPlugin.__f_MAGGOT_KING_POP_EGG_NO_LOOT_MESSAGE = "The egg pops and reveals a dead maggot."; }
    return LootTrackerPlugin.__f_MAGGOT_KING_POP_EGG_NO_LOOT_MESSAGE;
  }
  static set MAGGOT_KING_POP_EGG_NO_LOOT_MESSAGE(v) { LootTrackerPlugin.__f_MAGGOT_KING_POP_EGG_NO_LOOT_MESSAGE = v; LootTrackerPlugin.__f_MAGGOT_KING_POP_EGG_NO_LOOT_MESSAGE_done = true; }
  static __f_TARNISHED_PATTERN_done = false;
  static get TARNISHED_PATTERN() {
    if (!LootTrackerPlugin.__f_TARNISHED_PATTERN_done) { LootTrackerPlugin.__f_TARNISHED_PATTERN_done = true; LootTrackerPlugin.__f_TARNISHED_PATTERN = Pattern.compile("You rub the tarnished (?<type>.+) on your clothes.*"); }
    return LootTrackerPlugin.__f_TARNISHED_PATTERN;
  }
  static set TARNISHED_PATTERN(v) { LootTrackerPlugin.__f_TARNISHED_PATTERN = v; LootTrackerPlugin.__f_TARNISHED_PATTERN_done = true; }
  static __f_VOWELS_done = false;
  static get VOWELS() {
    if (!LootTrackerPlugin.__f_VOWELS_done) { LootTrackerPlugin.__f_VOWELS_done = true; LootTrackerPlugin.__f_VOWELS = ImmutableSet.of_(97, 101, 105, 111, 117); }
    return LootTrackerPlugin.__f_VOWELS;
  }
  static set VOWELS(v) { LootTrackerPlugin.__f_VOWELS = v; LootTrackerPlugin.__f_VOWELS_done = true; }
  clientToolbar;
  itemManager;
  spriteManager;
  config;
  client;
  clientThread;
  sessionManager;
  executor;
  eventBus;
  chatMessageManager;
  lootManager;
  configManager;
  gson;
  lootTrackerClient;
  panel;
  navButton;
  chestLooted;
  pvpKeysLooted;
  lastLoadingIntoInstance;
  lastPickpocketTarget;
  ignorePickpocketLoot = 0;
  lastMaggotEggPopped = 0;
  ignoredItems = new ArrayList();
  ignoredEvents = new ArrayList();
  inventoryId = (-1);
  inventorySnapshot;
  inventorySnapshotCb;
  inventoryTimeout = 0;
  queuedLoots = new ArrayList();
  profileKey;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    spriteManager: { type: "SpriteManager", anns: ["Inject"], ctor: () => SpriteManager },
    config: { type: "LootTrackerConfig", anns: ["Inject"] },
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    sessionManager: { type: "SessionManager", anns: ["Inject"], ctor: () => SessionManager },
    executor: { type: "ScheduledExecutorService", anns: ["Inject"] },
    eventBus: { type: "EventBus", anns: ["Inject"], ctor: () => EventBus },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
    lootManager: { type: "LootManager", anns: ["Inject"], ctor: () => LootManager },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    gson: { type: "Gson", anns: ["Inject"] },
    lootTrackerClient: { type: "LootTrackerClient", anns: ["Getter(AccessLevel.PACKAGE)","Inject"], ctor: () => LootTrackerClient },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LootTrackerPlugin.__clinitDone) return;
    LootTrackerPlugin.__clinitDone = true;
  }

  static stack(items) {
    LootTrackerPlugin.__clinit();
    let list = new ArrayList();
    for (const item of items)
    {
      let quantity = 0;
      for (const i of list)
      {
        if ((i.getId() == item.getId()))
        {
          (quantity = i.getQuantity());
          list.remove(i);
          break;
        }
      }
      if ((quantity > 0))
      {
        list.add(new ItemStack(item.getId(), (item.getQuantity() + quantity)));
      }
      else
      {
        list.add(item);
      }
    }
    return list;
  }

  provideConfig(configManager) {
    return configManager.getConfig((LootTrackerConfig).class);
  }

  onSessionOpen(sessionOpen) {
    let accountSession = this.sessionManager.getAccountSession();
    if ((accountSession.getUuid() != null))
    {
      this.lootTrackerClient.setUuid(accountSession.getUuid());
    }
    else
    {
      this.lootTrackerClient.setUuid(null);
    }
  }

  onSessionClose(sessionClose) {
    this.lootTrackerClient.setUuid(null);
  }

  onConfigSync(configSync) {
    this.submitLoot();
  }

  onRuneScapeProfileChanged(e) {
    let profileKey = this.configManager.getRSProfileKey();
    if ((profileKey == null))
    {
      return;
    }
    if (__eq(profileKey, this.profileKey))
    {
      return;
    }
    this.switchProfile(profileKey);
  }

  switchProfile(profileKey) {
    this.executor.execute(() => {
      this.submitLoot();
      (this.profileKey = profileKey);
      LootTrackerPlugin.log.debug("Switched to profile {}", profileKey);
      if ((!this.config.rememberLoot()))
      {
        return;
      }
      let drops = 0;
      let loots = new ArrayList();
      let old = Instant.now().minus(LootTrackerPlugin.MAX_AGE);
      for (const key of this.configManager.getRSProfileConfigurationKeys(LootTrackerConfig.GROUP, profileKey, "drops_"))
      {
        let json = this.configManager.getConfiguration(LootTrackerConfig.GROUP, profileKey, key);
        let configLoot;
        try {
          (configLoot = this.gson.fromJson(json, (ConfigLoot).class));
        }
        catch (ex)
        {
          LootTrackerPlugin.log.warn("Removing loot with malformed json: {}", json, ex);
          this.configManager.unsetConfiguration(LootTrackerConfig.GROUP, profileKey, key);
          continue;
        }
        if (configLoot.last.isBefore(old))
        {
          LootTrackerPlugin.log.debug("Removing old loot for {} {}", configLoot.type, configLoot.name);
          this.configManager.unsetConfiguration(LootTrackerConfig.GROUP, profileKey, key);
          continue;
        }
        if ((((drops >= LootTrackerPlugin.MAX_DROPS) && (!__isEmpty(loots))) && loots.get_(0).last.isAfter(configLoot.last)))
        {
          continue;
        }
        LootTrackerPlugin.sortedInsert(loots, configLoot, Comparator.comparing(__mref(ConfigLoot, "getLast")));
        (drops += configLoot.numDrops());
        if ((drops >= LootTrackerPlugin.MAX_DROPS))
        {
          let top = loots.remove(0);
          (drops -= top.numDrops());
        }
      }
      LootTrackerPlugin.log.debug("Loaded {} records", loots.size());
      this.clientThread.invokeLater(() => {
        if ((this.client.getGameState().getState() < GameState.LOGIN_SCREEN.getState()))
        {
          return false;
        }
        let records = loots.stream().map(__mref(this, "convertToLootTrackerRecord")).collect(Collectors.toList());
        SwingUtilities.invokeLater(() => {
          this.panel.clearRecords();
          this.panel.addRecords(records);
    });
        return true;
  });
});
  }

  static sortedInsert(list, value_, c) {
    LootTrackerPlugin.__clinit();
    let idx = Collections.binarySearch(list, value_, c);
    list.add(((idx < 0) ? ((-idx) - 1) : idx), value_);
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), LootTrackerConfig.GROUP))
    {
      if ((__eq("ignoredItems", event.getKey()) || __eq("ignoredEvents", event.getKey())))
      {
        (this.ignoredItems = Text.fromCSV(this.config.getIgnoredItems()));
        (this.ignoredEvents = Text.fromCSV(this.config.getIgnoredEvents()));
        SwingUtilities.invokeLater(__mref(this.panel, "updateIgnoredRecords"));
      }
      else
      if ((__eq("priceType", event.getKey()) || __eq("showPriceType", event.getKey())))
      {
        SwingUtilities.invokeLater(__mref(this.panel, "rebuild"));
      }
    }
  }

  startUp() {
    (profileKey = null);
    (this.ignoredItems = Text.fromCSV(this.config.getIgnoredItems()));
    (this.ignoredEvents = Text.fromCSV(this.config.getIgnoredEvents()));
    (this.panel = new LootTrackerPanel(this, this.itemManager, this.config));
    this.spriteManager.getSpriteAsync(SpriteID.SideIcons.INVENTORY, 0, __mref(this.panel, "loadHeaderIcon"));
    let icon = ImageUtil.loadImageResource(getClass(), "panel_icon.png");
    (this.navButton = NavigationButton.builder().tooltip("Loot Tracker").icon(icon).priority(5).panel(this.panel).build());
    this.clientToolbar.addNavigation(this.navButton);
    let accountSession = this.sessionManager.getAccountSession();
    if ((accountSession != null))
    {
      this.lootTrackerClient.setUuid(accountSession.getUuid());
    }
    let profileKey = this.configManager.getRSProfileKey();
    if ((profileKey != null))
    {
      this.switchProfile(profileKey);
    }
  }

  shutDown() {
    this.submitLoot();
    this.clientToolbar.removeNavigation(this.navButton);
    this.lootTrackerClient.setUuid(null);
    (this.chestLooted = false);
  }

  onClientShutdown(event) {
    let future = this.submitLoot();
    if ((future != null))
    {
      event.waitFor(future);
    }
  }

  onGameStateChanged(event) {
    let inInstancedRegion = this.client.isInInstancedRegion();
    if (((event.getGameState() == GameState.LOADING) && (inInstancedRegion != this.lastLoadingIntoInstance)))
    {
      (this.lastLoadingIntoInstance = inInstancedRegion);
      (this.chestLooted = false);
    }
  }

  initLoot(type, name) {
    if ((this.panel.hasRecord(type, name) || (!this.config.rememberLoot())))
    {
      return;
    }
    let loot = this.getLootConfig(type, name);
    if ((loot == null))
    {
      return;
    }
    LootTrackerPlugin.log.debug("Loaded {} records for {} {}", loot.numDrops(), type, name);
    let record = this.convertToLootTrackerRecord(loot);
    SwingUtilities.invokeLater(() => this.panel.addRecords(Collections.singleton(record)));
  }

  addLoot(...__args) {
    if (__args.length === 5) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'number' && __args[4] instanceof Collection) return this.addLoot$5(...__args);
    }
    if (__args.length === 6) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'number' && __args[4] instanceof Collection && typeof __args[5] === 'number') return this.addLoot$6(...__args);
    }
  }

  addLoot$5(name, combatLevel, type, metadata, items) {
    this.addLoot(name, combatLevel, type, metadata, items, 1);
  }

  addLoot$6(name, combatLevel, type, metadata, items, amount) {
    if ((!__isEmpty(items)))
    {
      this.initLoot(type, name);
      let entries = this.buildEntries(LootTrackerPlugin.stack(items));
      SwingUtilities.invokeLater(() => this.panel.add(name, type, combatLevel, entries, amount));
    }
    let lootRecord = new LootRecord(name, type, metadata, LootTrackerPlugin.toGameItems(items), Instant.now(), this.getLootWorldId(), amount, null);
    {
      this.queuedLoots.add(lootRecord);
    }
    this.eventBus.post(new LootReceived(name, combatLevel, type, items, amount, metadata));
  }

  getLootWorldId() {
    let worldType = this.client.getWorldType();
    return (((worldType.contains(WorldType.SEASONAL) || worldType.contains(WorldType.TOURNAMENT_WORLD)) || worldType.contains(WorldType.BETA_WORLD)) ? this.client.getWorld() : null);
  }

  onPostClientTick(postClientTick) {
    if ((this.inventoryTimeout > 0))
    {
      if (((this.inventoryTimeout--) == 0))
      {
        LootTrackerPlugin.log.debug("Inventory snapshot: Loot timeout");
        this.resetEvent();
      }
    }
  }

  buildNpcMetadata(npc) {
    if (this.client.getWorldType().contains(WorldType.SEASONAL))
    {
      let md = new NpcMetadata();
      md.setId(npc.getId());
      md.setR1(this.client.getVarbitValue(VarbitID.LEAGUE_RELIC_SELECTION_0));
      md.setR2(this.client.getVarbitValue(VarbitID.LEAGUE_RELIC_SELECTION_1));
      md.setR3(this.client.getVarbitValue(VarbitID.LEAGUE_RELIC_SELECTION_2));
      md.setR4(this.client.getVarbitValue(VarbitID.LEAGUE_RELIC_SELECTION_3));
      md.setR5(this.client.getVarbitValue(VarbitID.LEAGUE_RELIC_SELECTION_4));
      md.setR6(this.client.getVarbitValue(VarbitID.LEAGUE_RELIC_SELECTION_5));
      md.setR7(this.client.getVarbitValue(VarbitID.LEAGUE_RELIC_SELECTION_6));
      md.setR8(this.client.getVarbitValue(VarbitID.LEAGUE_RELIC_SELECTION_7));
      return md;
    }
    else
    if (((npc.getName() != null) && __eq(npc.getName(), "Cave horror")))
    {
      let location = this.client.getLocalPlayer().getWorldLocation();
      return Map.of_("id", npc.getId(), "x", location.getX(), "y", location.getY(), "plane", location.getPlane(), "world", this.client.getWorld());
    }
    else
    if (((npc.getName() != null) && __eq(npc.getName(), LootTrackerPlugin.MAGGOT_KING)))
    {
      return Map.of_("item", this.lastMaggotEggPopped);
    }
    else
    {
      return npc.getId();
    }
  }

  onServerNpcLoot(event) {
    let npc = event.getComposition();
    let items = event.getItems();
    let name = Text.removeTags(npc.getName());
    let combat = npc.getCombatLevel();
    if ((this.ignorePickpocketLoot == this.client.getTickCount()))
    {
      return;
    }
    this.addLoot(name, combat, LootRecordType.NPC, this.buildNpcMetadata(npc), items);
    if (this.config.npcKillChatMessage())
    {
      let prefix = (LootTrackerPlugin.VOWELS.contains(Character.toLowerCase(name.charCodeAt(0))) ? "an" : "a");
      this.lootReceivedChatMessage(items, ((prefix + 32) + name));
    }
  }

  onPluginLootReceived(event) {
    LootTrackerPlugin.log.debug("Plugin loot received from {}: {}", event.getSource().getName(), event.getItems());
    this.addLoot(event.getName(), event.getCombatLevel(), event.getType(), event.getItems(), event.getItems());
  }

  onPlayerLootReceived(playerLootReceived) {
    if ((this.isPlayerWithinMapRegion(LootTrackerPlugin.LAST_MAN_STANDING_REGIONS) || this.isPlayerWithinMapRegion(LootTrackerPlugin.SOUL_WARS_REGIONS)))
    {
      return;
    }
    let player = playerLootReceived.getPlayer();
    let items = playerLootReceived.getItems();
    let name = player.getName();
    let combat = player.getCombatLevel();
    this.addLoot(name, combat, LootRecordType.PLAYER, null, items);
    if (this.config.pvpKillChatMessage())
    {
      this.lootReceivedChatMessage(items, name);
    }
  }

  onWidgetLoaded(widgetLoaded) {
    let event;
    let metadata = null;
    let container;
    switch (widgetLoaded.getGroupId()) {
      case InterfaceID.BARROWS_REWARD:
      case InterfaceID.RAIDS_REWARDS:
      case InterfaceID.TOB_CHESTS:
      case InterfaceID.TOA_CHESTS:
      case InterfaceID.TFA_CHESTS:
      case InterfaceID.MISC_COLLECTION:
      case InterfaceID.TRAWLER_REWARD:
      case InterfaceID.FOSSIL_DRIFTNET:
      case InterfaceID.WILDY_LOOT_CHEST:
      case InterfaceID.PMOON_REWARD:
      case InterfaceID.COLOSSEUM_REWARD_CHEST_2:
      default:
    }
    if ((container == null))
    {
      return;
    }
    let items = LootTrackerPlugin.toItemStacks(container);
    if ((this.config.showRaidsLootValue() && (((__eq(event, LootTrackerPlugin.THEATRE_OF_BLOOD) || __eq(event, LootTrackerPlugin.CHAMBERS_OF_XERIC)) || __eq(event, LootTrackerPlugin.TOMBS_OF_AMASCUT)) || __eq(event, LootTrackerPlugin.THE_FRACTURED_ARCHIVE))))
    {
      let totalValue = items.stream().filter((item) => (item.getId() > (-1))).mapToLong((item) => ((this.config.priceType() == LootTrackerPriceType.GRAND_EXCHANGE) ? (this.itemManager.getItemPrice(item.getId()) * item.getQuantity()) : (this.itemManager.getItemComposition(item.getId()).getHaPrice() * item.getQuantity()))).sum();
      let chatMessage = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Your loot is worth around ").append(ChatColorType.HIGHLIGHT).append(QuantityFormatter.formatNumber(totalValue)).append(ChatColorType.NORMAL).append(" coins.").build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.FRIENDSCHATNOTIFICATION).runeLiteFormattedMessage(chatMessage).build());
    }
    if (__isEmpty(items))
    {
      LootTrackerPlugin.log.debug("No items to find for Event: {} | Container: {}", event, container);
      return;
    }
    this.addLoot(event, (-1), LootRecordType.EVENT, metadata, items);
  }

  addPvpChestLoot() {
    let recordedLoot = false;
    for (const containerId of LootTrackerPlugin.PVP_LOOT_KEY_CONTAINERS)
    {
      let items = LootTrackerPlugin.toItemStacks(this.client.getItemContainer(containerId));
      if (__isEmpty(items))
      {
        continue;
      }
      this.addLoot("Loot Chest", (-1), LootRecordType.EVENT, null, items);
      (recordedLoot = true);
    }
    return recordedLoot;
  }

  static toItemStacks(container) {
    LootTrackerPlugin.__clinit();
    if ((container == null))
    {
      return Collections.emptyList();
    }
    return Arrays.stream(container.getItems()).filter((item) => (item.getId() > (-1))).map((item) => new ItemStack(item.getId(), item.getQuantity())).collect(Collectors.toList());
  }

  onScriptPreFired(event) {
    if ((event.getScriptId() == ScriptID.DOM_LOOT_CLAIM))
    {
      let items = LootTrackerPlugin.toItemStacks(this.client.getItemContainer(InventoryID.DOM_LOOTPILE));
      let title = this.client.getWidget(InterfaceID.DomEndLevelUi.FRAME).getChild(1).getText();
      let level = Integer.parseInt(title.split(" ")[1]);
      this.addLoot(LootTrackerPlugin.DOM, (-1), LootRecordType.EVENT, level, items);
    }
  }

  onChatMessage(event) {
    let chatType = event.getType();
    if ((((chatType != ChatMessageType.GAMEMESSAGE) && (chatType != ChatMessageType.SPAM)) && (chatType != ChatMessageType.MESBOX)))
    {
      return;
    }
    let message = event.getMessage();
    if ((((((((__eq(message, LootTrackerPlugin.CHEST_LOOTED_MESSAGE) || __eq(message, LootTrackerPlugin.OTHER_CHEST_LOOTED_MESSAGE)) || __eq(message, LootTrackerPlugin.DORGESH_KAAN_CHEST_LOOTED_MESSAGE)) || __eq(message, LootTrackerPlugin.ALCHEMIST_SIGNET_CHEST_MESSAGE)) || LootTrackerPlugin.GRUBBY_CHEST_LOOTED_MESSAGE.matcher(message).matches()) || message.startsWith(LootTrackerPlugin.ANCIENT_CHEST_LOOTED_MESSAGE)) || LootTrackerPlugin.LARRAN_LOOTED_PATTERN.matcher(message).matches()) || LootTrackerPlugin.ROGUES_CHEST_PATTERN.matcher(message).matches()))
    {
      let regionID = this.client.getLocalPlayer().getWorldLocation().getRegionID();
      LootTrackerPlugin.log.debug("Chest loot matched '{}' region {}", message, regionID);
      if ((!LootTrackerPlugin.CHEST_EVENT_TYPES.containsKey(regionID)))
      {
        return;
      }
      if ((regionID == LootTrackerPlugin.LAVA_MAZE_NORTH_EAST_REGION))
      {
        this.onInvChange(this.collectInvAndGroundItems(LootRecordType.EVENT, LootTrackerPlugin.CHEST_EVENT_TYPES.get_(regionID), this.client.getWorld()));
        return;
      }
      if (LootTrackerPlugin.SLAYER_CHEST_EVENT_TYPES.contains(LootTrackerPlugin.CHEST_EVENT_TYPES.get_(regionID)))
      {
        this.onInvChange(this.collectInvAndGroundItems(LootRecordType.EVENT, LootTrackerPlugin.CHEST_EVENT_TYPES.get_(regionID), this.client.getBoostedSkillLevel(Skill.FISHING)));
        return;
      }
      this.onInvChange(this.collectInvAndGroundItems(LootRecordType.EVENT, LootTrackerPlugin.CHEST_EVENT_TYPES.get_(regionID)));
      return;
    }
    let zombiePirateLockerMatcher = LootTrackerPlugin.ZOMBIE_PIRATE_LOCKER_PATTERN.matcher(message);
    if (zombiePirateLockerMatcher.matches())
    {
      this.processZombiePirateLockerLoot(zombiePirateLockerMatcher);
    }
    let shipwreckSalvagingMatcher = LootTrackerPlugin.SALVAGE_PATTERN.matcher(message);
    if (shipwreckSalvagingMatcher.matches())
    {
      let tier = shipwreckSalvagingMatcher.group("tier");
      let eventName = (WordUtils.capitalizeFully(tier) + " salvage");
      this.onInvChange(this.collectInvItems(LootRecordType.EVENT, eventName));
      return;
    }
    let golemCraftingMatcher = LootTrackerPlugin.GOLEM_CRAFTING_PATTERN.matcher(Text.removeTags(message));
    if (golemCraftingMatcher.find())
    {
      let itemName = golemCraftingMatcher.group("item");
      let itemId = LootTrackerPlugin.GOLEM_CRAFTING_REWARDS.get_(itemName);
      if ((itemId != null))
      {
        this.addLoot(LootTrackerPlugin.GOLEM_CRAFTING_EVENT, (-1), LootRecordType.EVENT, null, List.of_(new ItemStack(itemId, 1)));
      }
      return;
    }
    if (message.endsWith(LootTrackerPlugin.COURIER_TASK_COMPLETE_MESSAGE))
    {
      this.onInvChange((invItems, groundItems, removedItems) => {
        let cnt = invItems.stream().filter((item) => (item.getId() != ItemID.SAILING_PAINT_SHARK)).mapToInt(__mref(ItemStack, "getQuantity")).sum();
        if ((cnt > 0))
        {
          this.addLoot(LootTrackerPlugin.COURIER_TASK_REWARD_EVENT, (-1), LootRecordType.EVENT, null, invItems, cnt);
        }
});
    }
    if (__eq(message, LootTrackerPlugin.HERBIBOAR_LOOTED_MESSAGE))
    {
      if (this.processHerbiboarHerbSackLoot(event.getTimestamp()))
      {
        return;
      }
      this.onInvChange(this.collectInvAndGroundItems(LootRecordType.EVENT, LootTrackerPlugin.HERBIBOAR_EVENT, this.client.getBoostedSkillLevel(Skill.HERBLORE)));
      return;
    }
    let regionID = this.client.getLocalPlayer().getWorldLocation().getRegionID();
    let hamStoreroomMatcher = LootTrackerPlugin.HAM_CHEST_LOOTED_PATTERN.matcher(message);
    if ((hamStoreroomMatcher.matches() && (regionID == LootTrackerPlugin.HAM_STOREROOM_REGION)))
    {
      let keyType = hamStoreroomMatcher.group("key");
      this.onInvChange(this.collectInvAndGroundItems(LootRecordType.EVENT, String.format("H.A.M. chest (%s)", keyType)));
      return;
    }
    let pickpocketMatcher = LootTrackerPlugin.PICKPOCKET_REGEX.matcher(message);
    if (pickpocketMatcher.matches())
    {
      let pickpocketTarget = WordUtils.capitalize(pickpocketMatcher.group("target"));
      if (LootTrackerPlugin.PICKPOCKET_DISAMBIGUATION_MAP.get_(this.lastPickpocketTarget).contains(pickpocketTarget))
      {
        (pickpocketTarget = this.lastPickpocketTarget);
      }
      (this.ignorePickpocketLoot = this.client.getTickCount());
      this.onInvChange(this.collectInvAndGroundItems(LootRecordType.PICKPOCKET, pickpocketTarget));
      return;
    }
    let m = LootTrackerPlugin.CLUE_SCROLL_PATTERN.matcher(Text.removeTags(message));
    if (m.find())
    {
      let type = m.group(1).toLowerCase();
      let eventType;
      switch (type) {
        case "beginner":
        case "easy":
        case "medium":
        case "hard":
        case "elite":
        case "master":
        default:
      }
      this.onInvChange(InventoryID.TRAIL_REWARDINV, this.collectInvItems(LootRecordType.EVENT, eventType));
      return;
    }
    if (LootTrackerPlugin.SHADE_CHEST_NO_KEY_PATTERN.matcher(message).matches())
    {
      this.resetEvent();
      return;
    }
    let matcher = LootTrackerPlugin.BIRDHOUSE_PATTERN.matcher(message);
    if (matcher.matches())
    {
      let xp = Integer.parseInt(matcher.group(1));
      let type = LootTrackerPlugin.BIRDHOUSE_XP_TO_TYPE.get_(xp);
      if ((type == null))
      {
        LootTrackerPlugin.log.debug("Unknown bird house type {}", xp);
        return;
      }
      this.onInvChange(this.collectInvAndGroundItems(LootRecordType.EVENT, type, this.client.getBoostedSkillLevel(Skill.HUNTER)));
      return;
    }
    let tarnishedMatcher = LootTrackerPlugin.TARNISHED_PATTERN.matcher(message);
    if (tarnishedMatcher.matches())
    {
      let type = tarnishedMatcher.group("type").toLowerCase();
      let eventType;
      switch (type) {
        case "2h sword":
        case "amulet":
        case "battleaxe":
        case "halberd":
        case "longsword":
        case "necklace":
        case "ring":
        case "spear":
        case "bracelet":
        default:
      }
      this.onInvChange(this.collectInvItems(LootRecordType.EVENT, eventType, this.client.getBoostedSkillLevel(Skill.CRAFTING)));
      return;
    }
    if (((regionID == LootTrackerPlugin.TEMPOROSS_REGION) && message.startsWith(LootTrackerPlugin.TEMPOROSS_LOOT_STRING)))
    {
      this.onInvChange(this.collectInvItems(LootRecordType.EVENT, LootTrackerPlugin.TEMPOROSS_EVENT, this.client.getBoostedSkillLevel(Skill.FISHING)));
      return;
    }
    if (((regionID == LootTrackerPlugin.GUARDIANS_OF_THE_RIFT_REGION) && message.startsWith(LootTrackerPlugin.GUARDIANS_OF_THE_RIFT_LOOT_STRING)))
    {
      this.onInvChange(this.collectInvItems(LootRecordType.EVENT, LootTrackerPlugin.GUARDIANS_OF_THE_RIFT_EVENT, this.client.getBoostedSkillLevel(Skill.RUNECRAFT)));
      return;
    }
    if (((regionID == LootTrackerPlugin.WINTERTODT_REGION) && message.contains(LootTrackerPlugin.WINTERTODT_LOOT_STRING)))
    {
      this.onInvChange(this.collectInvItems(LootRecordType.EVENT, LootTrackerPlugin.WINTERTODT_REWARD_CART_EVENT, this.client.getBoostedSkillLevel(Skill.FIREMAKING)));
      return;
    }
    if (((regionID == LootTrackerPlugin.FONT_OF_CONSUMPTION_REGION) && __eq(message, LootTrackerPlugin.FONT_OF_CONSUMPTION_USE_MESSAGE)))
    {
      this.onInvChange(this.collectInvItems(LootRecordType.EVENT, "Unsired"));
    }
    if (((regionID == LootTrackerPlugin.BA_LOBBY_REGION) && (chatType == ChatMessageType.MESBOX)))
    {
      if (message.contains("High level gamble count:"))
      {
        this.onInvChange(this.collectInvAndGroundItems(LootRecordType.EVENT, LootTrackerPlugin.BA_HIGH_GAMBLE));
      }
    }
    if (message.startsWith("You rummage through the offerings"))
    {
      this.countChangedItems(ItemID.ENT_TOTEMS_LOOT, this.client.getBoostedSkillLevel(Skill.FLETCHING));
    }
    else
    if (__eq(message, "You clean a batch of arrowtips."))
    {
      this.countChangedItems(ItemID.DIRTY_ARROWTIPS, this.client.getBoostedSkillLevel(Skill.FLETCHING));
    }
    else
    if (__eq(message, "You crack open the rubium geode and obtain some rubium splinters."))
    {
      this.countChangedItems(ItemID.RUBIUM_GEODE, this.client.getBoostedSkillLevel(Skill.MINING));
    }
    else
    if ((__eq(message, LootTrackerPlugin.MAGGOT_KING_TAKE_EGGS_SUPPLY_MESSAGE) || __eq(message, LootTrackerPlugin.MAGGOT_KING_TAKE_EGGS_NO_LOOT_MESSAGE)))
    {
      this.addLoot(LootTrackerPlugin.MAGGOT_KING, (-1), LootRecordType.UNKNOWN, Map.of_("message", message), Collections.emptyList(), 1);
    }
    else
    if (__eq(message, LootTrackerPlugin.MAGGOT_KING_POP_EGG_NO_LOOT_MESSAGE))
    {
      this.addLoot(LootTrackerPlugin.MAGGOT_KING, (-1), LootRecordType.UNKNOWN, Map.of_("message", message, "item", this.lastMaggotEggPopped), Collections.emptyList(), 1);
    }
  }

  countChangedItems(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number') return this.countChangedItems$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[2] === 'string') return this.countChangedItems$3(...__args);
    }
  }

  countChangedItems$2(itemId, metadata) {
    this.countChangedItems(itemId, metadata, null);
  }

  countChangedItems$3(itemId, metadata, nameOverride) {
    this.onInvChange((invItems, groundItems, removedItems) => {
      let cnt = removedItems.count(itemId);
      if ((cnt > 0))
      {
        let name = ((nameOverride != null) ? nameOverride : this.itemManager.getItemComposition(itemId).getMembersName());
        let combined = new ArrayList();
        combined.addAll(invItems);
        combined.addAll(groundItems);
        this.addLoot(name, (-1), LootRecordType.EVENT, metadata, combined, cnt);
      }
});
  }

  onItemContainerChanged(event) {
    if ((this.pvpKeysLooted && (event.getContainerId() == InventoryID.INV)))
    {
      let inventory = this.client.getItemContainer(InventoryID.INV);
      (this.pvpKeysLooted = LootTrackerPlugin.PVP_LOOT_KEYS.stream().anyMatch((lootKeyId) => inventory.contains(lootKeyId)));
    }
    if (((this.inventoryId == (-1)) || (event.getContainerId() != this.inventoryId)))
    {
      return;
    }
    let inventoryContainer = event.getItemContainer();
    let currentInventory = HashMultiset.create();
    Arrays.stream(inventoryContainer.getItems()).forEach((item) => currentInventory.add(item.getId(), item.getQuantity()));
    let playerLocation = this.client.getLocalPlayer().getWorldLocation();
    let groundItems = this.lootManager.getItemSpawns(playerLocation);
    let diff = Multisets.difference(currentInventory, this.inventorySnapshot);
    let diffr = Multisets.difference(this.inventorySnapshot, currentInventory);
    let items = diff.entrySet().stream().map((e) => new ItemStack(e.getElement(), e.getCount())).collect(Collectors.toList());
    LootTrackerPlugin.log.debug("Inv change: {} Ground items: {}", items, groundItems);
    if ((this.inventorySnapshotCb != null))
    {
      this.inventorySnapshotCb.accept(items, groundItems, diffr);
    }
    this.resetEvent();
  }

  onMenuOptionClicked(event) {
    if (LootTrackerPlugin.isNPCOp(event.getMenuAction()))
    {
      if (__eq(event.getMenuOption(), "Pickpocket"))
      {
        (this.lastPickpocketTarget = Text.removeTags(event.getMenuTarget()));
      }
    }
    else
    if (((LootTrackerPlugin.isObjectOp(event.getMenuAction()) && __eq(event.getMenuOption(), "Open")) && LootTrackerPlugin.SHADE_CHEST_OBJECTS.containsKey(event.getId())))
    {
      this.onInvChange(this.collectInvAndGroundItems(LootRecordType.EVENT, LootTrackerPlugin.SHADE_CHEST_OBJECTS.get_(event.getId())));
    }
    else
    if (event.isItemOp())
    {
      if (((event.getItemId() == ItemID.SEEDBOX) && (__eq(event.getMenuOption(), "Take") || __eq(event.getMenuOption(), "Take-all"))))
      {
        this.onInvChange(this.collectInvItems(LootRecordType.EVENT, LootTrackerPlugin.SEEDPACK_EVENT));
      }
      else
      if ((__eq(event.getMenuOption(), "Search") && LootTrackerPlugin.BIRDNEST_IDS.contains(event.getItemId())))
      {
        this.onInvChange(this.collectInvItems(LootRecordType.EVENT, LootTrackerPlugin.BIRDNEST_EVENT));
      }
      else
      if (__eq(event.getMenuOption(), "Open"))
      {
        switch (event.getItemId()) {
          case ItemID.CASKET:
          case ItemID.REWARD_GEM_BAG:
          case ItemID.REWARD_GEM_BAG_GUILD:
          case ItemID.STAR_REWARD_GEM_BAG:
          case ItemID.WINT_REWARD_BOX:
          case ItemID.WINT_REROLL_BOX:
          case ItemID.SOUL_WARS_SPOILS:
          case ItemID.TEMPOROSS_REWARD_CASKET:
          case ItemID.CAMDOZAAL_VAULT_CHEST_LOW:
          case ItemID.CAMDOZAAL_VAULT_CHEST_MID:
          case ItemID.CAMDOZAAL_VAULT_CHEST_HIGH:
          case ItemID.TOA_RUNE_CACHE:
          case ItemID.GOTR_INTRICATE_POUCH:
          case ItemID.FROZEN_CACHE:
          case ItemID.BH_EP_CRATE_2:
          case ItemID.BH_EP_CRATE_3:
          case ItemID.BH_EP_CRATE_4:
          case ItemID.BH_EP_CRATE_5:
          case ItemID.BH_EP_CRATE_6:
          case ItemID.BH_EP_CRATE_7:
          case ItemID.BH_EP_CRATE_8:
          case ItemID.BH_EP_CRATE_9:
          case ItemID.BH_EP_CRATE_10:
          case ItemID.MM_POTION_PACK_LOW:
          case ItemID.MM_POTION_PACK_MED:
          case ItemID.MM_POTION_PACK_HIGH:
          case ItemID.CASTLEWARS_CRATE:
          case ItemID.FORGOTTEN_LOCKBOX:
          case ItemID.YAMA_DOSSIER:
          case ItemID.CONSTRUCTION_SUPPLY_CRATE:
          case ItemID.HALLOWED_SACK:
          case ItemID.WBR_VM_OREPACK:
          case ItemID.HG_LOOTSACK_DROPTRACKING:
          case ItemID.HG_LOOTSACK_T0:
          case ItemID.HG_LOOTSACK_T1:
          case ItemID.HG_LOOTSACK_T2:
          case ItemID.HG_LOOTSACK_T3:
          default:
        }
      }
      else
      if (__eq(event.getMenuOption(), "Pop"))
      {
        switch (event.getItemId()) {
          case ItemID.MAGGOT_EGG:
          case ItemID.SICKLY_MAGGOT_EGG:
          case ItemID.WARM_MAGGOT_EGG:
          case ItemID.PULSATING_MAGGOT_EGG:
          case ItemID.WRIGGLING_MAGGOT_EGG:
          case ItemID.WRITHING_MAGGOT_EGG:
        }
      }
    }
  }

  static isNPCOp(menuAction) {
    LootTrackerPlugin.__clinit();
    let id = menuAction.getId();
    return ((id >= MenuAction.NPC_FIRST_OPTION.getId()) && (id <= MenuAction.NPC_FIFTH_OPTION.getId()));
  }

  static isObjectOp(menuAction) {
    LootTrackerPlugin.__clinit();
    let id = menuAction.getId();
    return (((id >= MenuAction.GAME_OBJECT_FIRST_OPTION.getId()) && (id <= MenuAction.GAME_OBJECT_FOURTH_OPTION.getId())) || (id == MenuAction.GAME_OBJECT_FIFTH_OPTION.getId()));
  }

  submitLoot() {
    let copy;
    {
      if (__isEmpty(this.queuedLoots))
      {
        return null;
      }
      (copy = new ArrayList(this.queuedLoots));
      this.queuedLoots.clear();
    }
    this.saveLoot(copy);
    if ((this.client.getEnvironment() != 0))
    {
      return null;
    }
    LootTrackerPlugin.log.debug("Submitting {} loot records", copy.size());
    return this.lootTrackerClient.submit(copy);
  }

  combine(records) {
    let map = new HashMap();
    for (const record of records)
    {
      if (__isEmpty(record.getDrops()))
      {
        continue;
      }
      let key = new ConfigLoot(record.getType(), record.getEventId());
      let loot = map.computeIfAbsent(key, (k) => key);
      (loot.kills += record.getAmount());
      for (const item of record.getDrops())
      {
        loot.add(item.getId(), item.getQty());
      }
    }
    return map.values();
  }

  saveLoot(records) {
    let now = Instant.now();
    let combinedRecords = this.combine(records);
    for (const record of combinedRecords)
    {
      let lootConfig = this.getLootConfig(record.type, record.name);
      if ((lootConfig == null))
      {
        (lootConfig = record);
      }
      else
      {
        (lootConfig.kills += record.kills);
        for (let i = 0; (i < record.drops.length); (i += 2))
        {
          lootConfig.add(record.drops[i], record.drops[(i + 1)]);
        }
      }
      (lootConfig.last = now);
      this.setLootConfig(lootConfig.type, lootConfig.name, lootConfig);
    }
  }

  resetEvent() {
    (this.inventoryId = (-1));
    (this.inventorySnapshot = null);
    (this.inventorySnapshotCb = null);
    (this.inventoryTimeout = 0);
  }

  collectInvItems(...__args) {
    if (__args.length === 2) {
      if (typeof __args[1] === 'string') return this.collectInvItems$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[1] === 'string') return this.collectInvItems$3(...__args);
    }
  }

  collectInvItems$2(type, event) {
    return this.collectInvItems(type, event, null);
  }

  collectInvItems$3(type, event, metadata) {
    return (invItems, groundItems, removedItems) => this.addLoot(event, (-1), type, metadata, invItems);
  }

  collectInvAndGroundItems(...__args) {
    if (__args.length === 2) {
      if (typeof __args[1] === 'string') return this.collectInvAndGroundItems$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[1] === 'string') return this.collectInvAndGroundItems$3(...__args);
    }
  }

  collectInvAndGroundItems$2(type, event) {
    return this.collectInvAndGroundItems(type, event, null);
  }

  collectInvAndGroundItems$3(type, event, metadata) {
    return (invItems, groundItems, removedItems) => {
      let combined = new ArrayList();
      combined.addAll(invItems);
      combined.addAll(groundItems);
      this.addLoot(event, (-1), type, metadata, combined);
};
  }

  onInvChange(...__args) {
    if (__args.length === 1) {
      return this.onInvChange$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number') return this.onInvChange$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[2] === 'number') return this.onInvChange$3(...__args);
    }
  }

  onInvChange$1(cb) {
    this.onInvChange(InventoryID.INV, cb);
  }

  onInvChange$2(inv, cb) {
    this.onInvChange(inv, cb, LootTrackerPlugin.INVCHANGE_TIMEOUT);
  }

  onInvChange$3(inv, cb, timeout) {
    (this.inventoryId = inv);
    (this.inventorySnapshot = HashMultiset.create());
    (this.inventorySnapshotCb = cb);
    (this.inventoryTimeout = (Math.trunc((timeout * Constants.GAME_TICK_LENGTH) / Constants.CLIENT_TICK_LENGTH)));
    let itemContainer = this.client.getItemContainer(inv);
    if ((itemContainer != null))
    {
      Arrays.stream(itemContainer.getItems()).forEach((item) => this.inventorySnapshot.add(item.getId(), item.getQuantity()));
    }
  }

  processHerbiboarHerbSackLoot(timestamp) {
    let herbs = new ArrayList();
    for (const messageNode of this.client.getMessages())
    {
      if (((messageNode.getTimestamp() != timestamp) || (messageNode.getType() != ChatMessageType.SPAM)))
      {
        continue;
      }
      let matcher = LootTrackerPlugin.HERBIBOAR_HERB_SACK_PATTERN.matcher(messageNode.getValue());
      if (matcher.matches())
      {
        herbs.add(new ItemStack(this.itemManager.search(matcher.group(1)).get_(0).getId(), 1));
      }
    }
    if (__isEmpty(herbs))
    {
      return false;
    }
    let herbloreLevel = this.client.getBoostedSkillLevel(Skill.HERBLORE);
    this.addLoot(LootTrackerPlugin.HERBIBOAR_EVENT, (-1), LootRecordType.EVENT, herbloreLevel, herbs);
    return true;
  }

  processZombiePirateLockerLoot(matcher) {
    let quantity = Integer.parseInt(matcher.group("qty").replaceAll(",", ""));
    let itemName = matcher.group("item");
    let itemId = (__eq("Coins", itemName) ? ItemID.COINS : this.itemManager.search(itemName).get_(0).getId());
    this.addLoot(LootTrackerPlugin.ZOMBIE_PIRATE_LOCKER_EVENT, (-1), LootRecordType.EVENT, null, List.of_(new ItemStack(itemId, quantity)));
  }

  inTobChestRegion() {
    let region = WorldPoint.fromLocalInstance(this.client, this.client.getLocalPlayer().getLocalLocation()).getRegionID();
    return ((region == LootTrackerPlugin.THEATRE_OF_BLOOD_REGION) || (region == LootTrackerPlugin.THEATRE_OF_BLOOD_LOBBY));
  }

  toggleItem(name, ignore) {
    let ignoredItemSet = new LinkedHashSet(this.ignoredItems);
    if (ignore)
    {
      ignoredItemSet.add(name);
    }
    else
    {
      ignoredItemSet.remove(name);
    }
    this.config.setIgnoredItems(Text.toCSV(ignoredItemSet));
  }

  isIgnored(name) {
    return this.ignoredItems.contains(name);
  }

  toggleEvent(name, ignore) {
    let ignoredSet = new LinkedHashSet(this.ignoredEvents);
    if (ignore)
    {
      ignoredSet.add(name);
    }
    else
    {
      ignoredSet.remove(name);
    }
    this.config.setIgnoredEvents(Text.toCSV(ignoredSet));
  }

  isEventIgnored(name) {
    return this.ignoredEvents.contains(name);
  }

  buildLootTrackerItem(itemId, quantity) {
    let itemComposition = this.itemManager.getItemComposition(itemId);
    let gePrice = this.itemManager.getItemPrice(itemId);
    let haPrice = itemComposition.getHaPrice();
    let ignored = this.ignoredItems.contains(itemComposition.getMembersName());
    return new LootTrackerItem(itemId, itemComposition.getMembersName(), quantity, gePrice, haPrice, ignored);
  }

  buildEntries(itemStacks) {
    return itemStacks.stream().map((itemStack) => this.buildLootTrackerItem(itemStack.getId(), itemStack.getQuantity())).toArray(__mref(LootTrackerItem, "new"));
  }

  static toGameItems(items) {
    LootTrackerPlugin.__clinit();
    return items.stream().map((item) => new GameItem(item.getId(), item.getQuantity())).collect(Collectors.toList());
  }

  convertToLootTrackerRecord(configLoot) {
    let items = new Array((Math.trunc(configLoot.drops.length / 2)));
    for (let i = 0; (i < configLoot.drops.length); (i += 2))
    {
      let id = configLoot.drops[i];
      let qty = configLoot.drops[(i + 1)];
      (items[(i >> 1)] = this.buildLootTrackerItem(id, qty));
    }
    return new LootTrackerRecord(configLoot.name, "", configLoot.type, items, configLoot.kills);
  }

  isPlayerWithinMapRegion(definedMapRegions) {
    let mapRegions = this.client.getMapRegions();
    for (const region of mapRegions)
    {
      if (definedMapRegions.contains(region))
      {
        return true;
      }
    }
    return false;
  }

  lootReceivedChatMessage(items, name) {
    let totalPrice = items.stream().mapToLong((item) => ((this.config.priceType() == LootTrackerPriceType.GRAND_EXCHANGE) ? (this.itemManager.getItemPrice(item.getId()) * item.getQuantity()) : (this.itemManager.getItemComposition(item.getId()).getHaPrice() * item.getQuantity()))).sum();
    let message = new ChatMessageBuilder().append(ChatColorType.HIGHLIGHT).append("You've killed ").append(name).append(" for ").append(QuantityFormatter.quantityToStackSize(totalPrice)).append(" loot.").build();
    this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
  }

  getLootConfig(type, name) {
    let profile = this.profileKey;
    if (Strings.isNullOrEmpty(profile))
    {
      LootTrackerPlugin.log.debug("Trying to get loot with no profile!");
      return null;
    }
    let json = this.configManager.getConfiguration(LootTrackerConfig.GROUP, profile, ((("drops_" + type) + "_") + name));
    if ((json == null))
    {
      return null;
    }
    return this.gson.fromJson(json, (ConfigLoot).class);
  }

  setLootConfig(type, name, loot) {
    let profile = this.profileKey;
    if (Strings.isNullOrEmpty(profile))
    {
      LootTrackerPlugin.log.debug("Trying to set loot with no profile!");
      return;
    }
    let json = this.gson.toJson(loot);
    this.configManager.setConfiguration(LootTrackerConfig.GROUP, profile, ((("drops_" + type) + "_") + name), json);
  }

  removeLootConfig(type, name) {
    let profile = this.profileKey;
    if (Strings.isNullOrEmpty(profile))
    {
      LootTrackerPlugin.log.debug("Trying to remove loot with no profile!");
      return;
    }
    this.configManager.unsetConfiguration(LootTrackerConfig.GROUP, profile, ((("drops_" + type) + "_") + name));
  }

  removeAllLoot() {
    let profile = this.profileKey;
    if (Strings.isNullOrEmpty(profile))
    {
      LootTrackerPlugin.log.debug("Trying to clear loot with no profile!");
      return;
    }
    for (const key of this.configManager.getRSProfileConfigurationKeys(LootTrackerConfig.GROUP, profile, "drops_"))
    {
      this.configManager.unsetConfiguration(LootTrackerConfig.GROUP, profile, key);
    }
  }

}


export class InvChangeCallback {
  static __clinitDone = false;
  static __clinit() {
    if (InvChangeCallback.__clinitDone) return;
    InvChangeCallback.__clinitDone = true;
  }

  accept(invItems, groundItems, removedItems) {
  }

}

export const GOLEM_CRAFTING_EVENT = LootTrackerPlugin.GOLEM_CRAFTING_EVENT;
export const ZOMBIE_PIRATE_LOCKER_EVENT = LootTrackerPlugin.ZOMBIE_PIRATE_LOCKER_EVENT;

