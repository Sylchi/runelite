import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BuffCounter } from './BuffCounter.js';
import { ElapsedTimer } from './ElapsedTimer.js';
import { GameCounter } from './GameCounter.js';
import { GameTimer } from './GameTimer.js';
import { TimerTimer } from './TimerTimer.js';
import { TimersAndBuffsConfig } from './TimersAndBuffsConfig.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { EnumMap } from '../../../../../../tools/runtime/java/util/EnumMap.js';
import { IntUnaryOperator } from '../../../../../../tools/runtime/java/util/function/IntUnaryOperator.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Actor } from '../../../api/Actor.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../api/EquipmentInventorySlot.js';
import { GameState } from '../../../api/GameState.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { Skill } from '../../../api/Skill.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ActorDeath } from '../../../api/events/ActorDeath.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { GraphicChanged } from '../../../api/events/GraphicChanged.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { NpcChanged } from '../../../api/events/NpcChanged.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemVariationMapping } from '../../game/ItemVariationMapping.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { Plugin } from '../Plugin.js';
import { BURN_DAMAGE_ACCUMULATED } from './GameCounter.js';
import { BURN_DAMAGE_NEXT_HIT } from './GameCounter.js';
import { COLOSSEUM_DOOM } from './GameCounter.js';
import { CURSE_OF_THE_MOONS_BLUE } from './GameCounter.js';
import { CURSE_OF_THE_MOONS_ECLIPSE } from './GameCounter.js';
import { STONE_OF_JAS_EMPOWERMENT } from './GameCounter.js';
import { VENGEANCE_ACTIVE } from './GameCounter.js';
import { STAMINA } from './GameTimer.js';
import { ANTIFIRE } from './GameTimer.js';
import { OVERLOAD } from './GameTimer.js';
import { CANNON } from './GameTimer.js';
import { CANNON_REPAIR } from './GameTimer.js';
import { MAGICIMBUE } from './GameTimer.js';
import { SUPERANTIFIRE } from './GameTimer.js';
import { BIND } from './GameTimer.js';
import { SNARE } from './GameTimer.js';
import { ENTANGLE } from './GameTimer.js';
import { ICERUSH } from './GameTimer.js';
import { ICEBURST } from './GameTimer.js';
import { ICEBLITZ } from './GameTimer.js';
import { ICEBARRAGE } from './GameTimer.js';
import { IMBUEDHEART } from './GameTimer.js';
import { VENGEANCE } from './GameTimer.js';
import { HEAL_GROUP } from './GameTimer.js';
import { OVERLOAD_RAID } from './GameTimer.js';
import { PRAYER_ENHANCE } from './GameTimer.js';
import { GOD_WARS_ALTAR } from './GameTimer.js';
import { SCURRIUS_FOOD_PILE } from './GameTimer.js';
import { CHARGE } from './GameTimer.js';
import { STAFF_OF_THE_DEAD } from './GameTimer.js';
import { ABYSSAL_SIRE_STUN } from './GameTimer.js';
import { HOME_TELEPORT } from './GameTimer.js';
import { MINIGAME_TELEPORT } from './GameTimer.js';
import { DRAGON_FIRE_SHIELD } from './GameTimer.js';
import { DIVINE_SUPER_ATTACK } from './GameTimer.js';
import { DIVINE_SUPER_STRENGTH } from './GameTimer.js';
import { DIVINE_SUPER_DEFENCE } from './GameTimer.js';
import { DIVINE_SUPER_COMBAT } from './GameTimer.js';
import { DIVINE_RANGING } from './GameTimer.js';
import { DIVINE_MAGIC } from './GameTimer.js';
import { DIVINE_BASTION } from './GameTimer.js';
import { DIVINE_BATTLEMAGE } from './GameTimer.js';
import { MOONLIGHT_POTION } from './GameTimer.js';
import { ANTIPOISON } from './GameTimer.js';
import { ANTIVENOM } from './GameTimer.js';
import { TELEBLOCK } from './GameTimer.js';
import { SHADOW_VEIL } from './GameTimer.js';
import { RESURRECT_THRALL } from './GameTimer.js';
import { WARD_OF_ARCEUUS } from './GameTimer.js';
import { DEATH_CHARGE } from './GameTimer.js';
import { MARK_OF_DARKNESS } from './GameTimer.js';
import { SHADOW_VEIL_COOLDOWN } from './GameTimer.js';
import { RESURRECT_THRALL_COOLDOWN } from './GameTimer.js';
import { WARD_OF_ARCEUUS_COOLDOWN } from './GameTimer.js';
import { DEATH_CHARGE_COOLDOWN } from './GameTimer.js';
import { CORRUPTION_COOLDOWN } from './GameTimer.js';
import { MARK_OF_DARKNESS_COOLDOWN } from './GameTimer.js';
import { PICKPOCKET_STUN } from './GameTimer.js';
import { FARMERS_AFFINITY } from './GameTimer.js';
import { SMELLING_SALTS } from './GameTimer.js';
import { MENAPHITE_REMEDY } from './GameTimer.js';
import { LIQUID_ADRENALINE } from './GameTimer.js';
import { SILK_DRESSING } from './GameTimer.js';
import { BLESSED_CRYSTAL_SCARAB } from './GameTimer.js';
import { SPELLBOOK_SWAP } from './GameTimer.js';
import { SMOULDERING_HEART } from './GameTimer.js';
import { SMOULDERING_GLAND } from './GameTimer.js';
import { GOADING } from './GameTimer.js';
import { PRAYER_REGENERATION } from './GameTimer.js';
import { SURGE_POTION } from './GameTimer.js';
import { BLIGHTED_OVERLOAD } from './GameTimer.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { RSTimeUnit } from '../../util/RSTimeUnit.js';
import { ArrayUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TimersAndBuffsPlugin extends Plugin {
  static __f_ABYSSAL_SIRE_STUN_MESSAGE_done = false;
  static get ABYSSAL_SIRE_STUN_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_ABYSSAL_SIRE_STUN_MESSAGE_done) { TimersAndBuffsPlugin.__f_ABYSSAL_SIRE_STUN_MESSAGE_done = true; TimersAndBuffsPlugin.__f_ABYSSAL_SIRE_STUN_MESSAGE = "The Sire has been disorientated temporarily."; }
    return TimersAndBuffsPlugin.__f_ABYSSAL_SIRE_STUN_MESSAGE;
  }
  static set ABYSSAL_SIRE_STUN_MESSAGE(v) { TimersAndBuffsPlugin.__f_ABYSSAL_SIRE_STUN_MESSAGE = v; TimersAndBuffsPlugin.__f_ABYSSAL_SIRE_STUN_MESSAGE_done = true; }
  static __f_CANNON_BASE_MESSAGE_done = false;
  static get CANNON_BASE_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_CANNON_BASE_MESSAGE_done) { TimersAndBuffsPlugin.__f_CANNON_BASE_MESSAGE_done = true; TimersAndBuffsPlugin.__f_CANNON_BASE_MESSAGE = "You place the cannon base on the ground."; }
    return TimersAndBuffsPlugin.__f_CANNON_BASE_MESSAGE;
  }
  static set CANNON_BASE_MESSAGE(v) { TimersAndBuffsPlugin.__f_CANNON_BASE_MESSAGE = v; TimersAndBuffsPlugin.__f_CANNON_BASE_MESSAGE_done = true; }
  static __f_CANNON_STAND_MESSAGE_done = false;
  static get CANNON_STAND_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_CANNON_STAND_MESSAGE_done) { TimersAndBuffsPlugin.__f_CANNON_STAND_MESSAGE_done = true; TimersAndBuffsPlugin.__f_CANNON_STAND_MESSAGE = "You add the stand."; }
    return TimersAndBuffsPlugin.__f_CANNON_STAND_MESSAGE;
  }
  static set CANNON_STAND_MESSAGE(v) { TimersAndBuffsPlugin.__f_CANNON_STAND_MESSAGE = v; TimersAndBuffsPlugin.__f_CANNON_STAND_MESSAGE_done = true; }
  static __f_CANNON_BARRELS_MESSAGE_done = false;
  static get CANNON_BARRELS_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_CANNON_BARRELS_MESSAGE_done) { TimersAndBuffsPlugin.__f_CANNON_BARRELS_MESSAGE_done = true; TimersAndBuffsPlugin.__f_CANNON_BARRELS_MESSAGE = "You add the barrels."; }
    return TimersAndBuffsPlugin.__f_CANNON_BARRELS_MESSAGE;
  }
  static set CANNON_BARRELS_MESSAGE(v) { TimersAndBuffsPlugin.__f_CANNON_BARRELS_MESSAGE = v; TimersAndBuffsPlugin.__f_CANNON_BARRELS_MESSAGE_done = true; }
  static __f_CANNON_FURNACE_MESSAGE_done = false;
  static get CANNON_FURNACE_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_CANNON_FURNACE_MESSAGE_done) { TimersAndBuffsPlugin.__f_CANNON_FURNACE_MESSAGE_done = true; TimersAndBuffsPlugin.__f_CANNON_FURNACE_MESSAGE = "You add the furnace."; }
    return TimersAndBuffsPlugin.__f_CANNON_FURNACE_MESSAGE;
  }
  static set CANNON_FURNACE_MESSAGE(v) { TimersAndBuffsPlugin.__f_CANNON_FURNACE_MESSAGE = v; TimersAndBuffsPlugin.__f_CANNON_FURNACE_MESSAGE_done = true; }
  static __f_CANNON_PICKUP_MESSAGE_done = false;
  static get CANNON_PICKUP_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_CANNON_PICKUP_MESSAGE_done) { TimersAndBuffsPlugin.__f_CANNON_PICKUP_MESSAGE_done = true; TimersAndBuffsPlugin.__f_CANNON_PICKUP_MESSAGE = "You pick up the cannon. It's really heavy."; }
    return TimersAndBuffsPlugin.__f_CANNON_PICKUP_MESSAGE;
  }
  static set CANNON_PICKUP_MESSAGE(v) { TimersAndBuffsPlugin.__f_CANNON_PICKUP_MESSAGE = v; TimersAndBuffsPlugin.__f_CANNON_PICKUP_MESSAGE_done = true; }
  static __f_CANNON_REPAIR_MESSAGE_done = false;
  static get CANNON_REPAIR_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_CANNON_REPAIR_MESSAGE_done) { TimersAndBuffsPlugin.__f_CANNON_REPAIR_MESSAGE_done = true; TimersAndBuffsPlugin.__f_CANNON_REPAIR_MESSAGE = "You repair your cannon, restoring it to working order."; }
    return TimersAndBuffsPlugin.__f_CANNON_REPAIR_MESSAGE;
  }
  static set CANNON_REPAIR_MESSAGE(v) { TimersAndBuffsPlugin.__f_CANNON_REPAIR_MESSAGE = v; TimersAndBuffsPlugin.__f_CANNON_REPAIR_MESSAGE_done = true; }
  static __f_CANNON_DESTROYED_MESSAGE_done = false;
  static get CANNON_DESTROYED_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_CANNON_DESTROYED_MESSAGE_done) { TimersAndBuffsPlugin.__f_CANNON_DESTROYED_MESSAGE_done = true; TimersAndBuffsPlugin.__f_CANNON_DESTROYED_MESSAGE = "Your cannon has been destroyed!"; }
    return TimersAndBuffsPlugin.__f_CANNON_DESTROYED_MESSAGE;
  }
  static set CANNON_DESTROYED_MESSAGE(v) { TimersAndBuffsPlugin.__f_CANNON_DESTROYED_MESSAGE = v; TimersAndBuffsPlugin.__f_CANNON_DESTROYED_MESSAGE_done = true; }
  static __f_CANNON_BROKEN_MESSAGE_done = false;
  static get CANNON_BROKEN_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_CANNON_BROKEN_MESSAGE_done) { TimersAndBuffsPlugin.__f_CANNON_BROKEN_MESSAGE_done = true; TimersAndBuffsPlugin.__f_CANNON_BROKEN_MESSAGE = "<col=ef1020>Your cannon has broken!"; }
    return TimersAndBuffsPlugin.__f_CANNON_BROKEN_MESSAGE;
  }
  static set CANNON_BROKEN_MESSAGE(v) { TimersAndBuffsPlugin.__f_CANNON_BROKEN_MESSAGE = v; TimersAndBuffsPlugin.__f_CANNON_BROKEN_MESSAGE_done = true; }
  static __f_FROZEN_MESSAGE_done = false;
  static get FROZEN_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_FROZEN_MESSAGE_done) { TimersAndBuffsPlugin.__f_FROZEN_MESSAGE_done = true; TimersAndBuffsPlugin.__f_FROZEN_MESSAGE = "You have been frozen!</col>"; }
    return TimersAndBuffsPlugin.__f_FROZEN_MESSAGE;
  }
  static set FROZEN_MESSAGE(v) { TimersAndBuffsPlugin.__f_FROZEN_MESSAGE = v; TimersAndBuffsPlugin.__f_FROZEN_MESSAGE_done = true; }
  static __f_STAFF_OF_THE_DEAD_SPEC_EXPIRED_MESSAGE_done = false;
  static get STAFF_OF_THE_DEAD_SPEC_EXPIRED_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_STAFF_OF_THE_DEAD_SPEC_EXPIRED_MESSAGE_done) { TimersAndBuffsPlugin.__f_STAFF_OF_THE_DEAD_SPEC_EXPIRED_MESSAGE_done = true; TimersAndBuffsPlugin.__f_STAFF_OF_THE_DEAD_SPEC_EXPIRED_MESSAGE = "Your protection fades away"; }
    return TimersAndBuffsPlugin.__f_STAFF_OF_THE_DEAD_SPEC_EXPIRED_MESSAGE;
  }
  static set STAFF_OF_THE_DEAD_SPEC_EXPIRED_MESSAGE(v) { TimersAndBuffsPlugin.__f_STAFF_OF_THE_DEAD_SPEC_EXPIRED_MESSAGE = v; TimersAndBuffsPlugin.__f_STAFF_OF_THE_DEAD_SPEC_EXPIRED_MESSAGE_done = true; }
  static __f_STAFF_OF_THE_DEAD_SPEC_MESSAGE_done = false;
  static get STAFF_OF_THE_DEAD_SPEC_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_STAFF_OF_THE_DEAD_SPEC_MESSAGE_done) { TimersAndBuffsPlugin.__f_STAFF_OF_THE_DEAD_SPEC_MESSAGE_done = true; TimersAndBuffsPlugin.__f_STAFF_OF_THE_DEAD_SPEC_MESSAGE = "Spirits of deceased evildoers offer you their protection"; }
    return TimersAndBuffsPlugin.__f_STAFF_OF_THE_DEAD_SPEC_MESSAGE;
  }
  static set STAFF_OF_THE_DEAD_SPEC_MESSAGE(v) { TimersAndBuffsPlugin.__f_STAFF_OF_THE_DEAD_SPEC_MESSAGE = v; TimersAndBuffsPlugin.__f_STAFF_OF_THE_DEAD_SPEC_MESSAGE_done = true; }
  static __f_PRAYER_ENHANCE_EXPIRED_done = false;
  static get PRAYER_ENHANCE_EXPIRED() {
    if (!TimersAndBuffsPlugin.__f_PRAYER_ENHANCE_EXPIRED_done) { TimersAndBuffsPlugin.__f_PRAYER_ENHANCE_EXPIRED_done = true; TimersAndBuffsPlugin.__f_PRAYER_ENHANCE_EXPIRED = "<col=ff0000>Your prayer enhance effect has worn off.</col>"; }
    return TimersAndBuffsPlugin.__f_PRAYER_ENHANCE_EXPIRED;
  }
  static set PRAYER_ENHANCE_EXPIRED(v) { TimersAndBuffsPlugin.__f_PRAYER_ENHANCE_EXPIRED = v; TimersAndBuffsPlugin.__f_PRAYER_ENHANCE_EXPIRED_done = true; }
  static __f_SHADOW_VEIL_MESSAGE_done = false;
  static get SHADOW_VEIL_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_SHADOW_VEIL_MESSAGE_done) { TimersAndBuffsPlugin.__f_SHADOW_VEIL_MESSAGE_done = true; TimersAndBuffsPlugin.__f_SHADOW_VEIL_MESSAGE = "Your thieving abilities have been enhanced.</col>"; }
    return TimersAndBuffsPlugin.__f_SHADOW_VEIL_MESSAGE;
  }
  static set SHADOW_VEIL_MESSAGE(v) { TimersAndBuffsPlugin.__f_SHADOW_VEIL_MESSAGE = v; TimersAndBuffsPlugin.__f_SHADOW_VEIL_MESSAGE_done = true; }
  static __f_RESURRECT_THRALL_MESSAGE_START_done = false;
  static get RESURRECT_THRALL_MESSAGE_START() {
    if (!TimersAndBuffsPlugin.__f_RESURRECT_THRALL_MESSAGE_START_done) { TimersAndBuffsPlugin.__f_RESURRECT_THRALL_MESSAGE_START_done = true; TimersAndBuffsPlugin.__f_RESURRECT_THRALL_MESSAGE_START = "You resurrect a "; }
    return TimersAndBuffsPlugin.__f_RESURRECT_THRALL_MESSAGE_START;
  }
  static set RESURRECT_THRALL_MESSAGE_START(v) { TimersAndBuffsPlugin.__f_RESURRECT_THRALL_MESSAGE_START = v; TimersAndBuffsPlugin.__f_RESURRECT_THRALL_MESSAGE_START_done = true; }
  static __f_RESURRECT_THRALL_MESSAGE_END_done = false;
  static get RESURRECT_THRALL_MESSAGE_END() {
    if (!TimersAndBuffsPlugin.__f_RESURRECT_THRALL_MESSAGE_END_done) { TimersAndBuffsPlugin.__f_RESURRECT_THRALL_MESSAGE_END_done = true; TimersAndBuffsPlugin.__f_RESURRECT_THRALL_MESSAGE_END = " thrall.</col>"; }
    return TimersAndBuffsPlugin.__f_RESURRECT_THRALL_MESSAGE_END;
  }
  static set RESURRECT_THRALL_MESSAGE_END(v) { TimersAndBuffsPlugin.__f_RESURRECT_THRALL_MESSAGE_END = v; TimersAndBuffsPlugin.__f_RESURRECT_THRALL_MESSAGE_END_done = true; }
  static __f_WARD_OF_ARCEUUS_MESSAGE_done = false;
  static get WARD_OF_ARCEUUS_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_WARD_OF_ARCEUUS_MESSAGE_done) { TimersAndBuffsPlugin.__f_WARD_OF_ARCEUUS_MESSAGE_done = true; TimersAndBuffsPlugin.__f_WARD_OF_ARCEUUS_MESSAGE = "Your defence against Arceuus magic has been strengthened.</col>"; }
    return TimersAndBuffsPlugin.__f_WARD_OF_ARCEUUS_MESSAGE;
  }
  static set WARD_OF_ARCEUUS_MESSAGE(v) { TimersAndBuffsPlugin.__f_WARD_OF_ARCEUUS_MESSAGE = v; TimersAndBuffsPlugin.__f_WARD_OF_ARCEUUS_MESSAGE_done = true; }
  static __f_MARK_OF_DARKNESS_MESSAGE_done = false;
  static get MARK_OF_DARKNESS_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_MARK_OF_DARKNESS_MESSAGE_done) { TimersAndBuffsPlugin.__f_MARK_OF_DARKNESS_MESSAGE_done = true; TimersAndBuffsPlugin.__f_MARK_OF_DARKNESS_MESSAGE = "You have placed a Mark of Darkness upon yourself.</col>"; }
    return TimersAndBuffsPlugin.__f_MARK_OF_DARKNESS_MESSAGE;
  }
  static set MARK_OF_DARKNESS_MESSAGE(v) { TimersAndBuffsPlugin.__f_MARK_OF_DARKNESS_MESSAGE = v; TimersAndBuffsPlugin.__f_MARK_OF_DARKNESS_MESSAGE_done = true; }
  static __f_PICKPOCKET_FAILURE_MESSAGE_done = false;
  static get PICKPOCKET_FAILURE_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_PICKPOCKET_FAILURE_MESSAGE_done) { TimersAndBuffsPlugin.__f_PICKPOCKET_FAILURE_MESSAGE_done = true; TimersAndBuffsPlugin.__f_PICKPOCKET_FAILURE_MESSAGE = "You fail to pick "; }
    return TimersAndBuffsPlugin.__f_PICKPOCKET_FAILURE_MESSAGE;
  }
  static set PICKPOCKET_FAILURE_MESSAGE(v) { TimersAndBuffsPlugin.__f_PICKPOCKET_FAILURE_MESSAGE = v; TimersAndBuffsPlugin.__f_PICKPOCKET_FAILURE_MESSAGE_done = true; }
  static __f_DODGY_NECKLACE_PROTECTION_MESSAGE_done = false;
  static get DODGY_NECKLACE_PROTECTION_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_DODGY_NECKLACE_PROTECTION_MESSAGE_done) { TimersAndBuffsPlugin.__f_DODGY_NECKLACE_PROTECTION_MESSAGE_done = true; TimersAndBuffsPlugin.__f_DODGY_NECKLACE_PROTECTION_MESSAGE = "Your dodgy necklace protects you."; }
    return TimersAndBuffsPlugin.__f_DODGY_NECKLACE_PROTECTION_MESSAGE;
  }
  static set DODGY_NECKLACE_PROTECTION_MESSAGE(v) { TimersAndBuffsPlugin.__f_DODGY_NECKLACE_PROTECTION_MESSAGE = v; TimersAndBuffsPlugin.__f_DODGY_NECKLACE_PROTECTION_MESSAGE_done = true; }
  static __f_SHADOW_VEIL_PROTECTION_MESSAGE_done = false;
  static get SHADOW_VEIL_PROTECTION_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_SHADOW_VEIL_PROTECTION_MESSAGE_done) { TimersAndBuffsPlugin.__f_SHADOW_VEIL_PROTECTION_MESSAGE_done = true; TimersAndBuffsPlugin.__f_SHADOW_VEIL_PROTECTION_MESSAGE = "Your attempt to steal goes unnoticed."; }
    return TimersAndBuffsPlugin.__f_SHADOW_VEIL_PROTECTION_MESSAGE;
  }
  static set SHADOW_VEIL_PROTECTION_MESSAGE(v) { TimersAndBuffsPlugin.__f_SHADOW_VEIL_PROTECTION_MESSAGE = v; TimersAndBuffsPlugin.__f_SHADOW_VEIL_PROTECTION_MESSAGE_done = true; }
  static __f_SILK_DRESSING_MESSAGE_done = false;
  static get SILK_DRESSING_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_SILK_DRESSING_MESSAGE_done) { TimersAndBuffsPlugin.__f_SILK_DRESSING_MESSAGE_done = true; TimersAndBuffsPlugin.__f_SILK_DRESSING_MESSAGE = "You quickly apply the dressing to your wounds."; }
    return TimersAndBuffsPlugin.__f_SILK_DRESSING_MESSAGE;
  }
  static set SILK_DRESSING_MESSAGE(v) { TimersAndBuffsPlugin.__f_SILK_DRESSING_MESSAGE = v; TimersAndBuffsPlugin.__f_SILK_DRESSING_MESSAGE_done = true; }
  static __f_BLESSED_CRYSTAL_SCARAB_MESSAGE_done = false;
  static get BLESSED_CRYSTAL_SCARAB_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_BLESSED_CRYSTAL_SCARAB_MESSAGE_done) { TimersAndBuffsPlugin.__f_BLESSED_CRYSTAL_SCARAB_MESSAGE_done = true; TimersAndBuffsPlugin.__f_BLESSED_CRYSTAL_SCARAB_MESSAGE = "You crack the crystal in your hand."; }
    return TimersAndBuffsPlugin.__f_BLESSED_CRYSTAL_SCARAB_MESSAGE;
  }
  static set BLESSED_CRYSTAL_SCARAB_MESSAGE(v) { TimersAndBuffsPlugin.__f_BLESSED_CRYSTAL_SCARAB_MESSAGE = v; TimersAndBuffsPlugin.__f_BLESSED_CRYSTAL_SCARAB_MESSAGE_done = true; }
  static __f_LIQUID_ADRENALINE_MESSAGE_done = false;
  static get LIQUID_ADRENALINE_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_LIQUID_ADRENALINE_MESSAGE_done) { TimersAndBuffsPlugin.__f_LIQUID_ADRENALINE_MESSAGE_done = true; TimersAndBuffsPlugin.__f_LIQUID_ADRENALINE_MESSAGE = "You drink some of the potion, reducing the energy cost of your special attacks.</col>"; }
    return TimersAndBuffsPlugin.__f_LIQUID_ADRENALINE_MESSAGE;
  }
  static set LIQUID_ADRENALINE_MESSAGE(v) { TimersAndBuffsPlugin.__f_LIQUID_ADRENALINE_MESSAGE = v; TimersAndBuffsPlugin.__f_LIQUID_ADRENALINE_MESSAGE_done = true; }
  static __f_STAVES_OF_THE_DEAD_done = false;
  static get STAVES_OF_THE_DEAD() {
    if (!TimersAndBuffsPlugin.__f_STAVES_OF_THE_DEAD_done) { TimersAndBuffsPlugin.__f_STAVES_OF_THE_DEAD_done = true; TimersAndBuffsPlugin.__f_STAVES_OF_THE_DEAD = new ImmutableSet.Builder().addAll(ItemVariationMapping.getVariations(ItemID.SOTD)).addAll(ItemVariationMapping.getVariations(ItemID.TOXIC_SOTD)).add(ItemID.STAFF_OF_LIGHT).add(ItemID.STAFF_OF_BALANCE).build(); }
    return TimersAndBuffsPlugin.__f_STAVES_OF_THE_DEAD;
  }
  static set STAVES_OF_THE_DEAD(v) { TimersAndBuffsPlugin.__f_STAVES_OF_THE_DEAD = v; TimersAndBuffsPlugin.__f_STAVES_OF_THE_DEAD_done = true; }
  static __f_VENOM_VALUE_CUTOFF_done = false;
  static get VENOM_VALUE_CUTOFF() {
    if (!TimersAndBuffsPlugin.__f_VENOM_VALUE_CUTOFF_done) { TimersAndBuffsPlugin.__f_VENOM_VALUE_CUTOFF_done = true; TimersAndBuffsPlugin.__f_VENOM_VALUE_CUTOFF = (-38); }
    return TimersAndBuffsPlugin.__f_VENOM_VALUE_CUTOFF;
  }
  static set VENOM_VALUE_CUTOFF(v) { TimersAndBuffsPlugin.__f_VENOM_VALUE_CUTOFF = v; TimersAndBuffsPlugin.__f_VENOM_VALUE_CUTOFF_done = true; }
  static __f_POISON_TICK_LENGTH_done = false;
  static get POISON_TICK_LENGTH() {
    if (!TimersAndBuffsPlugin.__f_POISON_TICK_LENGTH_done) { TimersAndBuffsPlugin.__f_POISON_TICK_LENGTH_done = true; TimersAndBuffsPlugin.__f_POISON_TICK_LENGTH = 30; }
    return TimersAndBuffsPlugin.__f_POISON_TICK_LENGTH;
  }
  static set POISON_TICK_LENGTH(v) { TimersAndBuffsPlugin.__f_POISON_TICK_LENGTH = v; TimersAndBuffsPlugin.__f_POISON_TICK_LENGTH_done = true; }
  static __f_OVERLOAD_TICK_LENGTH_done = false;
  static get OVERLOAD_TICK_LENGTH() {
    if (!TimersAndBuffsPlugin.__f_OVERLOAD_TICK_LENGTH_done) { TimersAndBuffsPlugin.__f_OVERLOAD_TICK_LENGTH_done = true; TimersAndBuffsPlugin.__f_OVERLOAD_TICK_LENGTH = 25; }
    return TimersAndBuffsPlugin.__f_OVERLOAD_TICK_LENGTH;
  }
  static set OVERLOAD_TICK_LENGTH(v) { TimersAndBuffsPlugin.__f_OVERLOAD_TICK_LENGTH = v; TimersAndBuffsPlugin.__f_OVERLOAD_TICK_LENGTH_done = true; }
  static __f_ANTIFIRE_TICK_LENGTH_done = false;
  static get ANTIFIRE_TICK_LENGTH() {
    if (!TimersAndBuffsPlugin.__f_ANTIFIRE_TICK_LENGTH_done) { TimersAndBuffsPlugin.__f_ANTIFIRE_TICK_LENGTH_done = true; TimersAndBuffsPlugin.__f_ANTIFIRE_TICK_LENGTH = 30; }
    return TimersAndBuffsPlugin.__f_ANTIFIRE_TICK_LENGTH;
  }
  static set ANTIFIRE_TICK_LENGTH(v) { TimersAndBuffsPlugin.__f_ANTIFIRE_TICK_LENGTH = v; TimersAndBuffsPlugin.__f_ANTIFIRE_TICK_LENGTH_done = true; }
  static __f_SUPERANTIFIRE_TICK_LENGTH_done = false;
  static get SUPERANTIFIRE_TICK_LENGTH() {
    if (!TimersAndBuffsPlugin.__f_SUPERANTIFIRE_TICK_LENGTH_done) { TimersAndBuffsPlugin.__f_SUPERANTIFIRE_TICK_LENGTH_done = true; TimersAndBuffsPlugin.__f_SUPERANTIFIRE_TICK_LENGTH = 20; }
    return TimersAndBuffsPlugin.__f_SUPERANTIFIRE_TICK_LENGTH;
  }
  static set SUPERANTIFIRE_TICK_LENGTH(v) { TimersAndBuffsPlugin.__f_SUPERANTIFIRE_TICK_LENGTH = v; TimersAndBuffsPlugin.__f_SUPERANTIFIRE_TICK_LENGTH_done = true; }
  static __f_FIGHT_CAVES_REGION_ID_done = false;
  static get FIGHT_CAVES_REGION_ID() {
    if (!TimersAndBuffsPlugin.__f_FIGHT_CAVES_REGION_ID_done) { TimersAndBuffsPlugin.__f_FIGHT_CAVES_REGION_ID_done = true; TimersAndBuffsPlugin.__f_FIGHT_CAVES_REGION_ID = 9551; }
    return TimersAndBuffsPlugin.__f_FIGHT_CAVES_REGION_ID;
  }
  static set FIGHT_CAVES_REGION_ID(v) { TimersAndBuffsPlugin.__f_FIGHT_CAVES_REGION_ID = v; TimersAndBuffsPlugin.__f_FIGHT_CAVES_REGION_ID_done = true; }
  static __f_INFERNO_REGION_ID_done = false;
  static get INFERNO_REGION_ID() {
    if (!TimersAndBuffsPlugin.__f_INFERNO_REGION_ID_done) { TimersAndBuffsPlugin.__f_INFERNO_REGION_ID_done = true; TimersAndBuffsPlugin.__f_INFERNO_REGION_ID = 9043; }
    return TimersAndBuffsPlugin.__f_INFERNO_REGION_ID;
  }
  static set INFERNO_REGION_ID(v) { TimersAndBuffsPlugin.__f_INFERNO_REGION_ID = v; TimersAndBuffsPlugin.__f_INFERNO_REGION_ID_done = true; }
  static __f_TZHAAR_WAVE_MESSAGE_done = false;
  static get TZHAAR_WAVE_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_TZHAAR_WAVE_MESSAGE_done) { TimersAndBuffsPlugin.__f_TZHAAR_WAVE_MESSAGE_done = true; TimersAndBuffsPlugin.__f_TZHAAR_WAVE_MESSAGE = Pattern.compile("Wave: (\\d+)"); }
    return TimersAndBuffsPlugin.__f_TZHAAR_WAVE_MESSAGE;
  }
  static set TZHAAR_WAVE_MESSAGE(v) { TimersAndBuffsPlugin.__f_TZHAAR_WAVE_MESSAGE = v; TimersAndBuffsPlugin.__f_TZHAAR_WAVE_MESSAGE_done = true; }
  static __f_TZHAAR_PAUSED_MESSAGE_done = false;
  static get TZHAAR_PAUSED_MESSAGE() {
    if (!TimersAndBuffsPlugin.__f_TZHAAR_PAUSED_MESSAGE_done) { TimersAndBuffsPlugin.__f_TZHAAR_PAUSED_MESSAGE_done = true; TimersAndBuffsPlugin.__f_TZHAAR_PAUSED_MESSAGE = Pattern.compile("The (?:Inferno|Fight Cave) has been paused. You may now log out."); }
    return TimersAndBuffsPlugin.__f_TZHAAR_PAUSED_MESSAGE;
  }
  static set TZHAAR_PAUSED_MESSAGE(v) { TimersAndBuffsPlugin.__f_TZHAAR_PAUSED_MESSAGE = v; TimersAndBuffsPlugin.__f_TZHAAR_PAUSED_MESSAGE_done = true; }
  freezeTimer;
  freezeTime = (-1);
  varTimers = new EnumMap((GameTimer).class);
  nextPoisonTick = 0;
  nextOverloadRefreshTick = 0;
  nextAntifireTick = 0;
  nextSuperAntifireTick = 0;
  lastPoint;
  tzhaarTimer;
  lastDeathChargeVarb = 0;
  varCounters = new EnumMap((GameCounter).class);
  static __f_ECLIPSE_MOON_REGION_ID_done = false;
  static get ECLIPSE_MOON_REGION_ID() {
    if (!TimersAndBuffsPlugin.__f_ECLIPSE_MOON_REGION_ID_done) { TimersAndBuffsPlugin.__f_ECLIPSE_MOON_REGION_ID_done = true; TimersAndBuffsPlugin.__f_ECLIPSE_MOON_REGION_ID = 6038; }
    return TimersAndBuffsPlugin.__f_ECLIPSE_MOON_REGION_ID;
  }
  static set ECLIPSE_MOON_REGION_ID(v) { TimersAndBuffsPlugin.__f_ECLIPSE_MOON_REGION_ID = v; TimersAndBuffsPlugin.__f_ECLIPSE_MOON_REGION_ID_done = true; }
  itemManager;
  spriteManager;
  client;
  config;
  infoBoxManager;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    spriteManager: { type: "SpriteManager", anns: ["Inject"], ctor: () => SpriteManager },
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "TimersAndBuffsConfig", anns: ["Inject"] },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimersAndBuffsPlugin.__clinitDone) return;
    TimersAndBuffsPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((TimersAndBuffsConfig).class);
  }

  startUp() {
    if ((this.config.showHomeMinigameTeleports() && (this.client.getGameState() == GameState.LOGGED_IN)))
    {
      this.checkTeleport(VarPlayerID.AIDE_TELE_TIMER);
      this.checkTeleport(VarPlayerID.SLUG2_REGIONUID);
    }
  }

  shutDown() {
    this.infoBoxManager.removeIf((t) => (t instanceof TimerTimer));
    (this.lastPoint = null);
    (this.nextPoisonTick = 0);
    (this.nextOverloadRefreshTick = 0);
    (this.nextAntifireTick = 0);
    (this.nextSuperAntifireTick = 0);
    (this.lastDeathChargeVarb = 0);
    this.removeTzhaarTimer();
    this.varTimers.clear();
    this.infoBoxManager.removeIf((buffCounter) => (buffCounter instanceof BuffCounter));
    this.varCounters.clear();
  }

  onVarbitChanged(event) {
    if ((event.getVarbitId() == VarbitID.RAIDS_CLIENT_INDUNGEON))
    {
      this.removeVarTimer(OVERLOAD_RAID);
      this.removeGameTimer(PRAYER_ENHANCE);
    }
    if (((event.getVarbitId() == VarbitID.VENGEANCE_TIMELIMIT) && this.config.showVengeance()))
    {
      if ((event.getValue() == 1))
      {
        this.createGameTimer(VENGEANCE);
      }
      else
      {
        this.removeGameTimer(VENGEANCE);
      }
    }
    if (((event.getVarbitId() == VarbitID.LUNAR_SPELLBOOK_CHANGE) && this.config.showSpellbookSwap()))
    {
      if ((event.getValue() == 1))
      {
        this.createGameTimer(SPELLBOOK_SWAP);
      }
      else
      {
        this.removeGameTimer(SPELLBOOK_SWAP);
      }
    }
    if (((event.getVarbitId() == VarbitID.HEAL_GROUP_TIMELIMIT) && this.config.showHealGroup()))
    {
      if ((event.getValue() == 1))
      {
        this.createGameTimer(HEAL_GROUP);
      }
      else
      {
        this.removeGameTimer(HEAL_GROUP);
      }
    }
    if (((event.getVarbitId() == VarbitID.ARCEUUS_DEATH_CHARGE_COOLDOWN) && this.config.showArceuusCooldown()))
    {
      if ((event.getValue() == 1))
      {
        this.createGameTimer(DEATH_CHARGE_COOLDOWN);
      }
      else
      {
        this.removeGameTimer(DEATH_CHARGE_COOLDOWN);
      }
    }
    if (((event.getVarbitId() == VarbitID.ARCEUUS_CORRUPTION_COOLDOWN) && this.config.showArceuusCooldown()))
    {
      if ((event.getValue() == 1))
      {
        this.createGameTimer(CORRUPTION_COOLDOWN);
      }
      else
      {
        this.removeGameTimer(CORRUPTION_COOLDOWN);
      }
    }
    if (((event.getVarbitId() == VarbitID.ARCEUUS_RESURRECTION_COOLDOWN) && this.config.showArceuusCooldown()))
    {
      if ((event.getValue() == 1))
      {
        this.createGameTimer(RESURRECT_THRALL_COOLDOWN);
      }
      else
      {
        this.removeGameTimer(RESURRECT_THRALL_COOLDOWN);
      }
    }
    if (((event.getVarbitId() == VarbitID.ARCEUUS_SHADOW_VEIL_COOLDOWN) && this.config.showArceuusCooldown()))
    {
      if ((event.getValue() == 1))
      {
        this.createGameTimer(SHADOW_VEIL_COOLDOWN);
      }
      else
      {
        this.removeGameTimer(SHADOW_VEIL_COOLDOWN);
      }
    }
    if (((event.getVarbitId() == VarbitID.ARCEUUS_WARD_COOLDOWN) && this.config.showArceuusCooldown()))
    {
      if ((event.getValue() == 1))
      {
        this.createGameTimer(WARD_OF_ARCEUUS_COOLDOWN);
      }
      else
      {
        this.removeGameTimer(WARD_OF_ARCEUUS_COOLDOWN);
      }
    }
    if (((event.getVarbitId() == VarbitID.VENGEANCE_REBOUND) && this.config.showVengeanceActive()))
    {
      this.updateVarCounter(VENGEANCE_ACTIVE, event.getValue());
    }
    if (((event.getVarbitId() == VarbitID.ARCEUUS_DEATH_CHARGE_ACTIVE) && this.config.showArceuus()))
    {
      let deathChargeVarb = event.getValue();
      switch (deathChargeVarb) {
        case 2:
        case 1:
        case 0:
      }
      (this.lastDeathChargeVarb = deathChargeVarb);
    }
    if ((((event.getVarbitId() == VarbitID.ARCEUUS_RESURRECTION_ACTIVE) && (event.getValue() == 0)) && this.config.showArceuus()))
    {
      this.removeGameTimer(RESURRECT_THRALL);
    }
    if ((((event.getVarbitId() == VarbitID.ARCEUUS_SHADOW_VEIL_ACTIVE) && (event.getValue() == 0)) && this.config.showArceuus()))
    {
      this.removeGameTimer(SHADOW_VEIL);
    }
    if (((event.getVarpId() == VarPlayerID.POISON) && this.config.showAntiPoison()))
    {
      let poisonVarp = event.getValue();
      let tickCount = this.client.getTickCount();
      if ((poisonVarp == 0))
      {
        (this.nextPoisonTick = (-1));
      }
      else
      if (((this.nextPoisonTick - tickCount) <= 0))
      {
        (this.nextPoisonTick = (tickCount + TimersAndBuffsPlugin.POISON_TICK_LENGTH));
      }
      this.updateVarTimer(ANTIPOISON, event.getValue(), (i) => ((i >= 0) || (i < TimersAndBuffsPlugin.VENOM_VALUE_CUTOFF)), (i) => ((this.nextPoisonTick - tickCount) + Math.abs(((i + 1) * TimersAndBuffsPlugin.POISON_TICK_LENGTH))));
      this.updateVarTimer(ANTIVENOM, event.getValue(), (i) => (i >= TimersAndBuffsPlugin.VENOM_VALUE_CUTOFF), (i) => ((this.nextPoisonTick - tickCount) + Math.abs((((i + 1) - TimersAndBuffsPlugin.VENOM_VALUE_CUTOFF) * TimersAndBuffsPlugin.POISON_TICK_LENGTH))));
    }
    if (((((event.getVarbitId() == VarbitID.NZONE_OVERLOAD_POTION_EFFECTS) || (event.getVarbitId() == VarbitID.RAIDS_OVERLOAD_TIMER)) || (event.getVarbitId() == VarbitID.DEADMAN_OVERLOAD_POTION_EFFECTS)) && this.config.showOverload()))
    {
      let overloadVarb = event.getValue();
      let tickCount = this.client.getTickCount();
      if ((overloadVarb <= 0))
      {
        (this.nextOverloadRefreshTick = (-1));
      }
      else
      if (((this.nextOverloadRefreshTick - tickCount) <= 0))
      {
        (this.nextOverloadRefreshTick = (tickCount + TimersAndBuffsPlugin.OVERLOAD_TICK_LENGTH));
      }
      let overloadTimer;
      if ((event.getVarbitId() == VarbitID.DEADMAN_OVERLOAD_POTION_EFFECTS))
      {
        (overloadTimer = BLIGHTED_OVERLOAD);
      }
      else
      {
        (overloadTimer = ((this.client.getVarbitValue(VarbitID.RAIDS_CLIENT_INDUNGEON) == 1) ? OVERLOAD_RAID : OVERLOAD));
      }
      this.updateVarTimer(overloadTimer, overloadVarb, (i) => ((this.nextOverloadRefreshTick - tickCount) + ((i - 1) * TimersAndBuffsPlugin.OVERLOAD_TICK_LENGTH)));
    }
    if (((event.getVarbitId() == VarbitID.TELEBLOCK_CYCLES) && this.config.showTeleblock()))
    {
      this.updateVarTimer(TELEBLOCK, (event.getValue() - 100), (i) => (i <= 0), IntUnaryOperator.identity());
    }
    if (((event.getVarpId() == VarPlayerID.MAGEARENA_CHARGE) && this.config.showCharge()))
    {
      this.updateVarTimer(CHARGE, event.getValue(), (i) => (i * 2));
    }
    if (((event.getVarbitId() == VarbitID.IMBUED_HEART_TIMER) && this.config.showImbuedHeart()))
    {
      this.updateVarTimer(IMBUEDHEART, event.getValue(), (i) => (i * 10));
    }
    if (((event.getVarbitId() == VarbitID.DRAGONFIRE_SHIELD_RECHARGE) && this.config.showDFSSpecial()))
    {
      this.updateVarTimer(DRAGON_FIRE_SHIELD, event.getValue(), (i) => (i * 8));
    }
    if (((event.getVarpId() == VarPlayerID.AIDE_TELE_TIMER) && this.config.showHomeMinigameTeleports()))
    {
      this.checkTeleport(VarPlayerID.AIDE_TELE_TIMER);
    }
    if (((event.getVarpId() == VarPlayerID.SLUG2_REGIONUID) && this.config.showHomeMinigameTeleports()))
    {
      this.checkTeleport(VarPlayerID.SLUG2_REGIONUID);
    }
    if (((event.getVarbitId() == VarbitID.STAMINA_ACTIVE) || (event.getVarbitId() == VarbitID.STAMINA_DURATION)))
    {
      let staminaEffectActive = this.client.getVarbitValue(VarbitID.STAMINA_ACTIVE);
      let totalStaminaEffect = this.client.getVarbitValue(VarbitID.STAMINA_DURATION);
      if (((staminaEffectActive == 1) && this.config.showStamina()))
      {
        this.updateVarTimer(STAMINA, totalStaminaEffect, (i) => (i * 10));
      }
    }
    if (((event.getVarbitId() == VarbitID.ANTIFIRE_POTION) && this.config.showAntiFire()))
    {
      let antifireVarb = event.getValue();
      let tickCount = this.client.getTickCount();
      if ((antifireVarb == 0))
      {
        (this.nextAntifireTick = (-1));
      }
      else
      if (((this.nextAntifireTick - tickCount) <= 0))
      {
        (this.nextAntifireTick = (tickCount + TimersAndBuffsPlugin.ANTIFIRE_TICK_LENGTH));
      }
      this.updateVarTimer(ANTIFIRE, antifireVarb, (i) => ((this.nextAntifireTick - tickCount) + ((i - 1) * TimersAndBuffsPlugin.ANTIFIRE_TICK_LENGTH)));
    }
    if (((event.getVarbitId() == VarbitID.SUPER_ANTIFIRE_POTION) && this.config.showAntiFire()))
    {
      let superAntifireVarb = event.getValue();
      let tickCount = this.client.getTickCount();
      if ((superAntifireVarb == 0))
      {
        (this.nextSuperAntifireTick = (-1));
      }
      else
      if (((this.nextSuperAntifireTick - tickCount) <= 0))
      {
        (this.nextSuperAntifireTick = (tickCount + TimersAndBuffsPlugin.SUPERANTIFIRE_TICK_LENGTH));
      }
      this.updateVarTimer(SUPERANTIFIRE, event.getValue(), (i) => ((this.nextSuperAntifireTick - tickCount) + ((i - 1) * TimersAndBuffsPlugin.SUPERANTIFIRE_TICK_LENGTH)));
    }
    if (((event.getVarbitId() == VarbitID.MAGIC_IMBUE_ACTIVE) && this.config.showMagicImbue()))
    {
      this.updateVarTimer(MAGICIMBUE, event.getValue(), (i) => (i * 10));
    }
    if (((event.getVarbitId() == VarbitID.DIVINEATTACK_POTION_TIME) && this.config.showDivine()))
    {
      if ((this.client.getVarbitValue(VarbitID.DIVINECOMBAT_POTION_TIME) > event.getValue()))
      {
        return;
      }
      this.updateVarTimer(DIVINE_SUPER_ATTACK, event.getValue(), IntUnaryOperator.identity());
    }
    if (((event.getVarbitId() == VarbitID.DIVINESTRENGTH_POTION_TIME) && this.config.showDivine()))
    {
      if ((this.client.getVarbitValue(VarbitID.DIVINECOMBAT_POTION_TIME) > event.getValue()))
      {
        return;
      }
      this.updateVarTimer(DIVINE_SUPER_STRENGTH, event.getValue(), IntUnaryOperator.identity());
    }
    if (((event.getVarbitId() == VarbitID.DIVINEDEFENCE_POTION_TIME) && this.config.showDivine()))
    {
      if (((((this.client.getVarbitValue(VarbitID.DIVINECOMBAT_POTION_TIME) > event.getValue()) || (this.client.getVarbitValue(VarbitID.DIVINEBASTION_POTION_TIME) > event.getValue())) || (this.client.getVarbitValue(VarbitID.DIVINEBATTLEMAGE_POTION_TIME) > event.getValue())) || (this.client.getVarbitValue(VarbitID.MOONLIGHT_POTION_TIME) >= event.getValue())))
      {
        return;
      }
      if ((this.client.getVarbitValue(VarbitID.MOONLIGHT_POTION_TIME) < event.getValue()))
      {
        this.removeVarTimer(MOONLIGHT_POTION);
      }
      this.updateVarTimer(DIVINE_SUPER_DEFENCE, event.getValue(), IntUnaryOperator.identity());
    }
    if (((event.getVarbitId() == VarbitID.DIVINERANGE_POTION_TIME) && this.config.showDivine()))
    {
      if ((this.client.getVarbitValue(VarbitID.DIVINEBASTION_POTION_TIME) > event.getValue()))
      {
        return;
      }
      this.updateVarTimer(DIVINE_RANGING, event.getValue(), IntUnaryOperator.identity());
    }
    if (((event.getVarbitId() == VarbitID.DIVINEMAGIC_POTION_TIME) && this.config.showDivine()))
    {
      if ((this.client.getVarbitValue(VarbitID.DIVINEBATTLEMAGE_POTION_TIME) > event.getValue()))
      {
        return;
      }
      this.updateVarTimer(DIVINE_MAGIC, event.getValue(), IntUnaryOperator.identity());
    }
    if (((event.getVarbitId() == VarbitID.DIVINECOMBAT_POTION_TIME) && this.config.showDivine()))
    {
      if ((this.client.getVarbitValue(VarbitID.DIVINEATTACK_POTION_TIME) == event.getValue()))
      {
        this.removeVarTimer(DIVINE_SUPER_ATTACK);
      }
      if ((this.client.getVarbitValue(VarbitID.DIVINESTRENGTH_POTION_TIME) == event.getValue()))
      {
        this.removeVarTimer(DIVINE_SUPER_STRENGTH);
      }
      if ((this.client.getVarbitValue(VarbitID.DIVINEDEFENCE_POTION_TIME) == event.getValue()))
      {
        this.removeVarTimer(DIVINE_SUPER_DEFENCE);
      }
      this.updateVarTimer(DIVINE_SUPER_COMBAT, event.getValue(), IntUnaryOperator.identity());
    }
    if (((event.getVarbitId() == VarbitID.DIVINEBASTION_POTION_TIME) && this.config.showDivine()))
    {
      if ((this.client.getVarbitValue(VarbitID.DIVINERANGE_POTION_TIME) == event.getValue()))
      {
        this.removeVarTimer(DIVINE_RANGING);
      }
      if ((this.client.getVarbitValue(VarbitID.DIVINEDEFENCE_POTION_TIME) == event.getValue()))
      {
        this.removeVarTimer(DIVINE_SUPER_DEFENCE);
      }
      this.updateVarTimer(DIVINE_BASTION, event.getValue(), IntUnaryOperator.identity());
    }
    if (((event.getVarbitId() == VarbitID.DIVINEBATTLEMAGE_POTION_TIME) && this.config.showDivine()))
    {
      if ((this.client.getVarbitValue(VarbitID.DIVINEMAGIC_POTION_TIME) == event.getValue()))
      {
        this.removeVarTimer(DIVINE_MAGIC);
      }
      if ((this.client.getVarbitValue(VarbitID.DIVINEDEFENCE_POTION_TIME) == event.getValue()))
      {
        this.removeVarTimer(DIVINE_SUPER_DEFENCE);
      }
      this.updateVarTimer(DIVINE_BATTLEMAGE, event.getValue(), IntUnaryOperator.identity());
    }
    if (((event.getVarbitId() == VarbitID.TOA_MIDRAIDLOOT_STATS_TIMER) && this.config.showOverload()))
    {
      this.updateVarTimer(SMELLING_SALTS, event.getValue(), (i) => (i * 25));
    }
    if (((event.getVarbitId() == VarbitID.STATRENEWAL_POTION_TIMER) && this.config.showMenaphiteRemedy()))
    {
      this.updateVarTimer(MENAPHITE_REMEDY, event.getValue(), (i) => (i * 25));
    }
    if ((((event.getVarbitId() == VarbitID.TOA_MIDRAIDLOOT_ENERGY_ACTIVE) && (event.getValue() == 0)) && this.config.showLiquidAdrenaline()))
    {
      this.removeGameTimer(LIQUID_ADRENALINE);
    }
    if (((event.getVarbitId() == VarbitID.II_AFFINITY_TIME_LEFT) && this.config.showFarmersAffinity()))
    {
      this.updateVarTimer(FARMERS_AFFINITY, event.getValue(), (i) => (i * 20));
    }
    if (((event.getVarbitId() == VarbitID.GODWARS_ALTAR_DELAY) && this.config.showGodWarsAltar()))
    {
      this.updateVarTimer(GOD_WARS_ALTAR, event.getValue(), (i) => (i * 100));
    }
    if (((event.getVarbitId() == VarbitID.PMOON_BOSS_CONDITION) && this.config.showCurseOfTheMoons()))
    {
      let regionID = WorldPoint.fromLocal(this.client, this.client.getLocalPlayer().getLocalLocation()).getRegionID();
      if ((regionID == TimersAndBuffsPlugin.ECLIPSE_MOON_REGION_ID))
      {
        this.updateVarCounter(CURSE_OF_THE_MOONS_ECLIPSE, event.getValue());
      }
      else
      {
        this.updateVarCounter(CURSE_OF_THE_MOONS_BLUE, event.getValue());
      }
    }
    if (((event.getVarbitId() == VarbitID.COLOSSEUM_DOOM_STACKS_CLIENT) && this.config.showColosseumDoom()))
    {
      this.updateVarCounter(COLOSSEUM_DOOM, event.getValue());
    }
    if (((event.getVarbitId() == VarbitID.MOONLIGHT_POTION_TIME) && this.config.showMoonlightPotion()))
    {
      let moonlightValue = event.getValue();
      if ((this.client.getVarbitValue(VarbitID.DIVINEDEFENCE_POTION_TIME) == (moonlightValue + 1)))
      {
        (moonlightValue++);
      }
      this.updateVarTimer(MOONLIGHT_POTION, moonlightValue, IntUnaryOperator.identity());
    }
    if (((event.getVarbitId() == VarbitID.WGS_STONE_OF_JAS_BOOST) && this.config.showTormentedDemonBuffs()))
    {
      this.updateVarCounter(STONE_OF_JAS_EMPOWERMENT, event.getValue());
    }
    if (((event.getVarbitId() == VarbitID.PLAYER_OWN_BURN_DAMAGE_TOTAL) && this.config.showBurnDamageAccumulated()))
    {
      this.updateVarCounter(BURN_DAMAGE_ACCUMULATED, event.getValue());
    }
    if (((event.getVarbitId() == VarbitID.PLAYER_OWN_BURN_DAMAGE_HITSPLAT_SIZE) && this.config.showBurnDamageNextHit()))
    {
      this.updateVarCounter(BURN_DAMAGE_NEXT_HIT, event.getValue());
    }
    if (((event.getVarbitId() == VarbitID.WGS_SMOULDERING_HEART_TIMER) && this.config.showTormentedDemonBuffs()))
    {
      this.updateVarTimer(SMOULDERING_HEART, event.getValue(), (i) => (i * 25));
    }
    if (((event.getVarbitId() == VarbitID.WGS_SMOULDERING_GLAND_TIMER) && this.config.showTormentedDemonBuffs()))
    {
      this.updateVarTimer(SMOULDERING_GLAND, event.getValue(), (i) => (i * 4));
    }
    if (((event.getVarbitId() == VarbitID.GOADING_POTION_TIMER) && this.config.showGoading()))
    {
      this.updateVarTimer(GOADING, event.getValue(), (i) => (i * 6));
    }
    if (((event.getVarbitId() == VarbitID.PRAYER_REGENERATION_POTION_TIMER) && this.config.showPrayerRegneration()))
    {
      this.updateVarTimer(PRAYER_REGENERATION, event.getValue(), (i) => (i * 12));
    }
    if (((event.getVarbitId() == VarbitID.RAT_BOSS_FOOD_PILE_PLAYER_EAT_DELAY) && this.config.showScurriusFoodPile()))
    {
      this.updateVarTimer(SCURRIUS_FOOD_PILE, event.getValue(), (i) => (i * 100));
    }
    if (((event.getVarbitId() == VarbitID.SURGE_POTION_TIMER) && this.config.showSurge()))
    {
      this.updateVarTimer(SURGE_POTION, event.getValue(), (i) => (i * 10));
    }
  }

  onConfigChanged(event) {
    if ((!__eq(event.getGroup(), TimersAndBuffsConfig.GROUP)))
    {
      return;
    }
    if ((!this.config.showHomeMinigameTeleports()))
    {
      this.removeGameTimer(HOME_TELEPORT);
      this.removeGameTimer(MINIGAME_TELEPORT);
    }
    else
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.checkTeleport(VarPlayerID.AIDE_TELE_TIMER);
      this.checkTeleport(VarPlayerID.SLUG2_REGIONUID);
    }
    if ((!this.config.showAntiFire()))
    {
      this.removeVarTimer(ANTIFIRE);
      this.removeVarTimer(SUPERANTIFIRE);
    }
    if ((!this.config.showStamina()))
    {
      this.removeVarTimer(STAMINA);
    }
    if ((!this.config.showOverload()))
    {
      this.removeGameTimer(OVERLOAD);
      this.removeGameTimer(OVERLOAD_RAID);
      this.removeGameTimer(BLIGHTED_OVERLOAD);
      this.removeGameTimer(SMELLING_SALTS);
    }
    if ((!this.config.showTormentedDemonBuffs()))
    {
      this.removeVarCounter(STONE_OF_JAS_EMPOWERMENT);
      this.removeGameTimer(SMOULDERING_HEART);
      this.removeGameTimer(SMOULDERING_GLAND);
    }
    if ((!this.config.showPrayerEnhance()))
    {
      this.removeGameTimer(PRAYER_ENHANCE);
    }
    if ((!this.config.showDivine()))
    {
      this.removeVarTimer(DIVINE_SUPER_ATTACK);
      this.removeVarTimer(DIVINE_SUPER_STRENGTH);
      this.removeVarTimer(DIVINE_SUPER_DEFENCE);
      this.removeVarTimer(DIVINE_RANGING);
      this.removeVarTimer(DIVINE_MAGIC);
      this.removeVarTimer(DIVINE_SUPER_COMBAT);
      this.removeVarTimer(DIVINE_BASTION);
      this.removeVarTimer(DIVINE_BATTLEMAGE);
    }
    if ((!this.config.showCannon()))
    {
      this.removeGameTimer(CANNON);
      this.removeGameTimer(CANNON_REPAIR);
    }
    if ((!this.config.showMagicImbue()))
    {
      this.removeVarTimer(MAGICIMBUE);
    }
    if ((!this.config.showCharge()))
    {
      this.removeGameTimer(CHARGE);
    }
    if ((!this.config.showImbuedHeart()))
    {
      this.removeVarTimer(IMBUEDHEART);
    }
    if ((!this.config.showDFSSpecial()))
    {
      this.removeVarTimer(DRAGON_FIRE_SHIELD);
    }
    if ((!this.config.showStaffOfTheDead()))
    {
      this.removeGameTimer(STAFF_OF_THE_DEAD);
    }
    if ((!this.config.showVengeance()))
    {
      this.removeGameTimer(VENGEANCE);
    }
    if ((!this.config.showHealGroup()))
    {
      this.removeGameTimer(HEAL_GROUP);
    }
    if ((!this.config.showVengeanceActive()))
    {
      this.removeVarCounter(VENGEANCE_ACTIVE);
    }
    if ((!this.config.showTeleblock()))
    {
      this.removeGameTimer(TELEBLOCK);
    }
    if ((!this.config.showFreezes()))
    {
      this.removeGameTimer(BIND);
      this.removeGameTimer(SNARE);
      this.removeGameTimer(ENTANGLE);
      this.removeGameTimer(ICERUSH);
      this.removeGameTimer(ICEBURST);
      this.removeGameTimer(ICEBLITZ);
      this.removeGameTimer(ICEBARRAGE);
    }
    if ((!this.config.showArceuus()))
    {
      this.removeGameTimer(DEATH_CHARGE);
      this.removeGameTimer(RESURRECT_THRALL);
      this.removeGameTimer(SHADOW_VEIL);
      this.removeGameTimer(WARD_OF_ARCEUUS);
      this.removeGameTimer(MARK_OF_DARKNESS);
    }
    if ((!this.config.showArceuusCooldown()))
    {
      this.removeGameTimer(DEATH_CHARGE_COOLDOWN);
      this.removeGameTimer(RESURRECT_THRALL_COOLDOWN);
      this.removeGameTimer(SHADOW_VEIL_COOLDOWN);
      this.removeGameTimer(WARD_OF_ARCEUUS_COOLDOWN);
      this.removeGameTimer(CORRUPTION_COOLDOWN);
      this.removeGameTimer(MARK_OF_DARKNESS_COOLDOWN);
    }
    if ((!this.config.showAntiPoison()))
    {
      this.removeGameTimer(ANTIPOISON);
      this.removeGameTimer(ANTIVENOM);
    }
    if ((!this.config.showTzhaarTimers()))
    {
      this.removeTzhaarTimer();
    }
    else
    {
      this.createTzhaarTimer();
    }
    if ((!this.config.showFarmersAffinity()))
    {
      this.removeVarTimer(FARMERS_AFFINITY);
    }
    if ((!this.config.showGodWarsAltar()))
    {
      this.removeVarTimer(GOD_WARS_ALTAR);
    }
    if ((!this.config.showLiquidAdrenaline()))
    {
      this.removeGameTimer(LIQUID_ADRENALINE);
    }
    if ((!this.config.showMenaphiteRemedy()))
    {
      this.removeVarTimer(MENAPHITE_REMEDY);
    }
    if ((!this.config.showSilkDressing()))
    {
      this.removeGameTimer(SILK_DRESSING);
    }
    if ((!this.config.showBlessedCrystalScarab()))
    {
      this.removeGameTimer(BLESSED_CRYSTAL_SCARAB);
    }
    if ((!this.config.showAbyssalSireStun()))
    {
      this.removeGameTimer(ABYSSAL_SIRE_STUN);
    }
    if ((!this.config.showPickpocketStun()))
    {
      this.removeGameTimer(PICKPOCKET_STUN);
    }
    if ((!this.config.showSpellbookSwap()))
    {
      this.removeGameTimer(SPELLBOOK_SWAP);
    }
    if ((!this.config.showCurseOfTheMoons()))
    {
      this.removeVarCounter(CURSE_OF_THE_MOONS_BLUE);
      this.removeVarCounter(CURSE_OF_THE_MOONS_ECLIPSE);
    }
    if ((!this.config.showColosseumDoom()))
    {
      this.removeVarCounter(COLOSSEUM_DOOM);
    }
    if ((!this.config.showMoonlightPotion()))
    {
      this.removeVarTimer(MOONLIGHT_POTION);
    }
    if ((!this.config.showBurnDamageAccumulated()))
    {
      this.removeVarCounter(BURN_DAMAGE_ACCUMULATED);
    }
    if ((!this.config.showBurnDamageNextHit()))
    {
      this.removeVarCounter(BURN_DAMAGE_NEXT_HIT);
    }
    if ((!this.config.showGoading()))
    {
      this.removeVarTimer(GOADING);
    }
    if ((!this.config.showPrayerRegneration()))
    {
      this.removeVarTimer(PRAYER_REGENERATION);
    }
    if ((!this.config.showScurriusFoodPile()))
    {
      this.removeVarTimer(SCURRIUS_FOOD_PILE);
    }
    if ((!this.config.showSurge()))
    {
      this.removeVarTimer(SURGE_POTION);
    }
  }

  onChatMessage(event) {
    let message = event.getMessage();
    if (((event.getType() != ChatMessageType.SPAM) && (event.getType() != ChatMessageType.GAMEMESSAGE)))
    {
      return;
    }
    if ((message.contains(TimersAndBuffsPlugin.DODGY_NECKLACE_PROTECTION_MESSAGE) || message.contains(TimersAndBuffsPlugin.SHADOW_VEIL_PROTECTION_MESSAGE)))
    {
      this.removeGameTimer(PICKPOCKET_STUN);
    }
    if (((message.contains(TimersAndBuffsPlugin.PICKPOCKET_FAILURE_MESSAGE) && this.config.showPickpocketStun()) && message.contains("pocket")))
    {
      if ((message.contains("hero") || message.contains("elf")))
      {
        this.createGameTimer(PICKPOCKET_STUN, Duration.ofSeconds(6));
      }
      else
      {
        this.createGameTimer(PICKPOCKET_STUN, Duration.ofSeconds(5));
      }
    }
    if ((__eq(message, TimersAndBuffsPlugin.ABYSSAL_SIRE_STUN_MESSAGE) && this.config.showAbyssalSireStun()))
    {
      this.createGameTimer(ABYSSAL_SIRE_STUN);
    }
    if (((((__eq(message, TimersAndBuffsPlugin.CANNON_BASE_MESSAGE) || __eq(message, TimersAndBuffsPlugin.CANNON_STAND_MESSAGE)) || __eq(message, TimersAndBuffsPlugin.CANNON_BARRELS_MESSAGE)) || __eq(message, TimersAndBuffsPlugin.CANNON_FURNACE_MESSAGE)) || message.contains(TimersAndBuffsPlugin.CANNON_REPAIR_MESSAGE)))
    {
      this.removeGameTimer(CANNON_REPAIR);
      if (this.config.showCannon())
      {
        let cannonTimer = this.createGameTimer(CANNON);
        cannonTimer.setTooltip(((cannonTimer.getTooltip() + " - World ") + this.client.getWorld()));
      }
    }
    else
    if (__eq(message, TimersAndBuffsPlugin.CANNON_BROKEN_MESSAGE))
    {
      this.removeGameTimer(CANNON);
      if (this.config.showCannon())
      {
        let cannonTimer = this.createGameTimer(CANNON_REPAIR);
        cannonTimer.setTooltip(((cannonTimer.getTooltip() + " - World ") + this.client.getWorld()));
      }
    }
    else
    if ((__eq(message, TimersAndBuffsPlugin.CANNON_PICKUP_MESSAGE) || __eq(message, TimersAndBuffsPlugin.CANNON_DESTROYED_MESSAGE)))
    {
      this.removeGameTimer(CANNON);
      this.removeGameTimer(CANNON_REPAIR);
    }
    if (((message.startsWith("You drink some of your") && message.contains("prayer enhance")) && this.config.showPrayerEnhance()))
    {
      this.createGameTimer(PRAYER_ENHANCE);
    }
    if ((__eq(message, TimersAndBuffsPlugin.PRAYER_ENHANCE_EXPIRED) && this.config.showPrayerEnhance()))
    {
      this.removeGameTimer(PRAYER_ENHANCE);
    }
    if ((message.contains(TimersAndBuffsPlugin.STAFF_OF_THE_DEAD_SPEC_MESSAGE) && this.config.showStaffOfTheDead()))
    {
      this.createGameTimer(STAFF_OF_THE_DEAD);
    }
    if ((message.contains(TimersAndBuffsPlugin.STAFF_OF_THE_DEAD_SPEC_EXPIRED_MESSAGE) && this.config.showStaffOfTheDead()))
    {
      this.removeGameTimer(STAFF_OF_THE_DEAD);
    }
    if ((message.endsWith(TimersAndBuffsPlugin.FROZEN_MESSAGE) && this.config.showFreezes()))
    {
      (this.freezeTimer = this.createGameTimer(ICEBARRAGE));
      (this.freezeTime = this.client.getTickCount());
    }
    if (this.config.showArceuus())
    {
      let magicLevel = this.client.getRealSkillLevel(Skill.MAGIC);
      if (message.endsWith(TimersAndBuffsPlugin.SHADOW_VEIL_MESSAGE))
      {
        this.createGameTimer(SHADOW_VEIL, Duration.of_(magicLevel, RSTimeUnit.GAME_TICKS));
      }
      else
      if (message.endsWith(TimersAndBuffsPlugin.WARD_OF_ARCEUUS_MESSAGE))
      {
        this.createGameTimer(WARD_OF_ARCEUUS, Duration.of_(magicLevel, RSTimeUnit.GAME_TICKS));
      }
      else
      if (message.endsWith(TimersAndBuffsPlugin.MARK_OF_DARKNESS_MESSAGE))
      {
        this.createGameTimer(MARK_OF_DARKNESS, this.getMarkOfDarknessDuration(magicLevel));
      }
      else
      if ((message.contains(TimersAndBuffsPlugin.RESURRECT_THRALL_MESSAGE_START) && message.endsWith(TimersAndBuffsPlugin.RESURRECT_THRALL_MESSAGE_END)))
      {
        let t = this.client.getBoostedSkillLevel(Skill.MAGIC);
        if ((this.client.getVarbitValue(VarbitID.CA_TIER_STATUS_MASTER) == 2))
        {
          (t += t);
        }
        this.createGameTimer(RESURRECT_THRALL, Duration.of_(t, RSTimeUnit.GAME_TICKS));
      }
    }
    if ((message.endsWith(TimersAndBuffsPlugin.MARK_OF_DARKNESS_MESSAGE) && this.config.showArceuusCooldown()))
    {
      this.createGameTimer(MARK_OF_DARKNESS_COOLDOWN);
    }
    if (TimersAndBuffsPlugin.TZHAAR_PAUSED_MESSAGE.matcher(message).find())
    {
      TimersAndBuffsPlugin.log.debug("Pausing tzhaar timer");
      this.config.tzhaarLastTime(Instant.now());
      if (this.config.showTzhaarTimers())
      {
        this.createTzhaarTimer();
      }
      return;
    }
    let matcher = TimersAndBuffsPlugin.TZHAAR_WAVE_MESSAGE.matcher(message);
    if (matcher.find())
    {
      let wave = Integer.parseInt(matcher.group(1));
      if ((wave == 1))
      {
        TimersAndBuffsPlugin.log.debug("Starting tzhaar timer");
        let now = Instant.now();
        if (this.isInInferno())
        {
          this.config.tzhaarStartTime(now.minus(Duration.ofSeconds(6)));
        }
        else
        {
          this.config.tzhaarStartTime(now);
        }
        this.config.tzhaarLastTime(null);
        if (this.config.showTzhaarTimers())
        {
          this.createTzhaarTimer();
        }
      }
      else
      if (((this.config.tzhaarStartTime() != null) && (this.config.tzhaarLastTime() != null)))
      {
        TimersAndBuffsPlugin.log.debug("Unpausing tzhaar timer");
        let tzhaarStartTime = this.config.tzhaarStartTime();
        (tzhaarStartTime = tzhaarStartTime.plus(Duration.between(this.config.tzhaarLastTime(), Instant.now())));
        this.config.tzhaarStartTime(tzhaarStartTime);
        this.config.tzhaarLastTime(null);
        if (this.config.showTzhaarTimers())
        {
          this.createTzhaarTimer();
        }
      }
    }
    if ((__eq(message, TimersAndBuffsPlugin.SILK_DRESSING_MESSAGE) && this.config.showSilkDressing()))
    {
      this.createGameTimer(SILK_DRESSING);
    }
    if ((__eq(message, TimersAndBuffsPlugin.BLESSED_CRYSTAL_SCARAB_MESSAGE) && this.config.showBlessedCrystalScarab()))
    {
      this.createGameTimer(BLESSED_CRYSTAL_SCARAB);
    }
    if ((__eq(message, TimersAndBuffsPlugin.LIQUID_ADRENALINE_MESSAGE) && this.config.showLiquidAdrenaline()))
    {
      this.createGameTimer(LIQUID_ADRENALINE);
    }
  }

  getMarkOfDarknessDuration(magicLevel) {
    let markOfDarknessDuration = Duration.of_((magicLevel * 3), RSTimeUnit.GAME_TICKS);
    let container = this.client.getItemContainer(InventoryID.WORN);
    if ((container != null))
    {
      let weapon = container.getItem(EquipmentInventorySlot.WEAPON.getSlotIdx());
      if (((weapon != null) && (weapon.getId() == ItemID.PURGING_STAFF)))
      {
        return markOfDarknessDuration.multipliedBy(5);
      }
    }
    return markOfDarknessDuration;
  }

  isInFightCaves() {
    return ((this.client.getMapRegions() != null) && ArrayUtils.contains(this.client.getMapRegions(), TimersAndBuffsPlugin.FIGHT_CAVES_REGION_ID));
  }

  isInInferno() {
    return ((this.client.getMapRegions() != null) && ArrayUtils.contains(this.client.getMapRegions(), TimersAndBuffsPlugin.INFERNO_REGION_ID));
  }

  createTzhaarTimer() {
    this.removeTzhaarTimer();
    let imageItem = (this.isInFightCaves() ? ItemID.TZHAAR_CAPE_FIRE : (this.isInInferno() ? ItemID.INFERNAL_CAPE : (-1)));
    if ((imageItem == (-1)))
    {
      return;
    }
    (this.tzhaarTimer = new ElapsedTimer(this.itemManager.getImage(imageItem), this, this.config.tzhaarStartTime(), this.config.tzhaarLastTime()));
    this.infoBoxManager.addInfoBox(this.tzhaarTimer);
  }

  removeTzhaarTimer() {
    if ((this.tzhaarTimer != null))
    {
      this.infoBoxManager.removeInfoBox(this.tzhaarTimer);
      (this.tzhaarTimer = null);
    }
  }

  checkTeleport(varPlayer) {
    let teleport;
    switch (varPlayer) {
      case VarPlayerID.AIDE_TELE_TIMER:
      case VarPlayerID.SLUG2_REGIONUID:
      default:
    }
    let lastTeleport = this.client.getVarpValue(varPlayer);
    let lastTeleportSeconds = (lastTeleport * 60);
    let teleportExpireInstant = Instant.ofEpochSecond(lastTeleportSeconds).plus(teleport.getDuration());
    let remainingTime = Duration.between(Instant.now(), teleportExpireInstant);
    if ((remainingTime.getSeconds() > 0))
    {
      this.createGameTimer(teleport, remainingTime);
    }
    else
    {
      this.removeGameTimer(teleport);
    }
  }

  onGameTick(event) {
    let player = this.client.getLocalPlayer();
    if ((player == null))
    {
      return;
    }
    let currentWorldPoint = player.getWorldLocation();
    if ((this.freezeTimer != null))
    {
      if (((this.freezeTime != this.client.getTickCount()) && (!__eq(currentWorldPoint, this.lastPoint))))
      {
        this.removeGameTimer(this.freezeTimer.getTimer());
        (this.freezeTimer = null);
      }
    }
    (this.lastPoint = currentWorldPoint);
  }

  onGameStateChanged(gameStateChanged) {
    switch (gameStateChanged.getGameState()) {
      case (typeof LOADING === 'undefined' ? null : LOADING):
      case (typeof LOGIN_SCREEN === 'undefined' ? null : LOGIN_SCREEN):
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
    }
  }

  onGraphicChanged(event) {
    let actor = event.getActor();
    if ((actor != this.client.getLocalPlayer()))
    {
      return;
    }
    if (((actor.getGraphic() == BIND.getGraphicId()) && this.config.showFreezes()))
    {
      (this.freezeTimer = this.createGameTimer(BIND));
      (this.freezeTime = this.client.getTickCount());
    }
    if (((actor.getGraphic() == SNARE.getGraphicId()) && this.config.showFreezes()))
    {
      (this.freezeTimer = this.createGameTimer(SNARE));
      (this.freezeTime = this.client.getTickCount());
    }
    if (((actor.getGraphic() == ENTANGLE.getGraphicId()) && this.config.showFreezes()))
    {
      (this.freezeTimer = this.createGameTimer(ENTANGLE));
      (this.freezeTime = this.client.getTickCount());
    }
    if (((this.freezeTime == this.client.getTickCount()) && this.config.showFreezes()))
    {
      if ((actor.getGraphic() == ICERUSH.getGraphicId()))
      {
        this.removeGameTimer(ICEBARRAGE);
        (this.freezeTimer = this.createGameTimer(ICERUSH));
      }
      if ((actor.getGraphic() == ICEBURST.getGraphicId()))
      {
        this.removeGameTimer(ICEBARRAGE);
        (this.freezeTimer = this.createGameTimer(ICEBURST));
      }
      if ((actor.getGraphic() == ICEBLITZ.getGraphicId()))
      {
        this.removeGameTimer(ICEBARRAGE);
        (this.freezeTimer = this.createGameTimer(ICEBLITZ));
      }
    }
  }

  onItemContainerChanged(itemContainerChanged) {
    if ((itemContainerChanged.getContainerId() != InventoryID.WORN))
    {
      return;
    }
    let container = itemContainerChanged.getItemContainer();
    let weapon = container.getItem(EquipmentInventorySlot.WEAPON.getSlotIdx());
    if (((weapon == null) || (!TimersAndBuffsPlugin.STAVES_OF_THE_DEAD.contains(weapon.getId()))))
    {
      this.removeGameTimer(STAFF_OF_THE_DEAD);
    }
  }

  onNpcDespawned(npcDespawned) {
    let npc = npcDespawned.getNpc();
    if ((!npc.isDead()))
    {
      return;
    }
    let npcId = npc.getId();
    if (((npcId == NpcID.VORKATH_SPAWN_QUEST) || (npcId == NpcID.VORKATH_SPAWN)))
    {
      this.removeGameTimer(ICEBARRAGE);
    }
  }

  onNpcSpawned(event) {
    let npc = event.getNpc();
    if ((npc.getId() == NpcID.ABYSSALSIRE_SIRE_PUPPET))
    {
      this.removeGameTimer(ABYSSAL_SIRE_STUN);
    }
  }

  onNpcChanged(event) {
    let npc = event.getNpc();
    if ((npc.getId() == NpcID.ABYSSALSIRE_SIRE_PUPPET))
    {
      this.removeGameTimer(ABYSSAL_SIRE_STUN);
    }
  }

  onActorDeath(actorDeath) {
    if ((actorDeath.getActor() == this.client.getLocalPlayer()))
    {
      this.infoBoxManager.removeIf((t) => ((t instanceof TimerTimer) && t.getTimer().isRemovedOnDeath()));
    }
  }

  createGameTimer(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof GameTimer) return this.createGameTimer$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof GameTimer && __args[1] instanceof Duration) return this.createGameTimer$2(...__args);
    }
  }

  createGameTimer$1(timer) {
    if ((timer.getDuration() == null))
    {
      throw new IllegalArgumentException("Timer with no duration");
    }
    return this.createGameTimer(timer, timer.getDuration());
  }

  createGameTimer$2(timer, duration) {
    this.removeGameTimer(timer);
    let t = new TimerTimer(timer, duration, this);
    switch (timer.getImageType()) {
      case (typeof SPRITE === 'undefined' ? null : SPRITE):
      case (typeof ITEM === 'undefined' ? null : ITEM):
    }
    t.setTooltip(timer.getDescription());
    this.infoBoxManager.addInfoBox(t);
    return t;
  }

  removeGameTimer(timer) {
    this.infoBoxManager.removeIf((t) => ((t instanceof TimerTimer) && (t.getTimer() == timer)));
  }

  updateVarTimer(...__args) {
    if (__args.length === 3) {
      if (__args[0] instanceof GameTimer && typeof __args[1] === 'number' && __args[2] instanceof IntUnaryOperator) return this.updateVarTimer$3(...__args);
    }
    if (__args.length === 4) {
      if (__args[0] instanceof GameTimer && typeof __args[1] === 'number' && __args[3] instanceof IntUnaryOperator) return this.updateVarTimer$4(...__args);
    }
  }

  updateVarTimer$3(gameTimer, varValue, tickDuration) {
    this.updateVarTimer(gameTimer, varValue, (i) => (i == 0), tickDuration);
  }

  updateVarTimer$4(gameTimer, varValue, removeTimerCheck, tickDuration) {
    let timer = this.varTimers.get_(gameTimer);
    let ticks = tickDuration.applyAsInt(varValue);
    let duration = Duration.of_(ticks, RSTimeUnit.GAME_TICKS);
    if (removeTimerCheck.test(varValue))
    {
      this.removeVarTimer(gameTimer);
    }
    else
    if (((timer == null) || (ticks > timer.ticks)))
    {
      (timer = this.createGameTimer(gameTimer, duration));
      (timer.ticks = ticks);
      this.varTimers.put(gameTimer, timer);
    }
    else
    {
      (timer.ticks = ticks);
      timer.updateDuration(duration);
    }
  }

  removeVarTimer(gameTimer) {
    this.removeGameTimer(gameTimer);
    this.varTimers.remove(gameTimer);
  }

  updateVarCounter(gameCounter, varValue) {
    let buffCounter = this.varCounters.get_(gameCounter);
    if ((varValue == 0))
    {
      this.removeVarCounter(gameCounter);
    }
    else
    if ((buffCounter == null))
    {
      (buffCounter = this.createBuffCounter(gameCounter, varValue));
      this.varCounters.put(gameCounter, buffCounter);
    }
    else
    {
      buffCounter.setCount(varValue);
    }
  }

  createBuffCounter(gameCounter, count) {
    this.removeBuffCounter(gameCounter);
    let buffCounter = new BuffCounter(this, gameCounter, count);
    switch (gameCounter.getImageType()) {
      case (typeof SPRITE === 'undefined' ? null : SPRITE):
      case (typeof ITEM === 'undefined' ? null : ITEM):
    }
    buffCounter.setTooltip(gameCounter.getDescription());
    this.infoBoxManager.addInfoBox(buffCounter);
    return buffCounter;
  }

  removeVarCounter(gameCounter) {
    this.removeBuffCounter(gameCounter);
    this.varCounters.remove(gameCounter);
  }

  removeBuffCounter(gameCounter) {
    this.infoBoxManager.removeIf((b) => ((b instanceof BuffCounter) && (b.getGameCounter() == gameCounter)));
  }

}

