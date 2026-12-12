import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillAction } from './SkillAction.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class MagicAction {
  static WIND_STRIKE = Object.assign(new MagicAction(), { __enumName: "WIND_STRIKE" });
  static CONFUSE = Object.assign(new MagicAction(), { __enumName: "CONFUSE" });
  static ENCHANT_OPAL_BOLT = Object.assign(new MagicAction(), { __enumName: "ENCHANT_OPAL_BOLT" });
  static WATER_STRIKE = Object.assign(new MagicAction(), { __enumName: "WATER_STRIKE" });
  static ARCEUUS_LIBRARY_TELEPORT = Object.assign(new MagicAction(), { __enumName: "ARCEUUS_LIBRARY_TELEPORT" });
  static ENCHANT_SAPPHIRE_BOLT = Object.assign(new MagicAction(), { __enumName: "ENCHANT_SAPPHIRE_BOLT" });
  static ENCHANT_SAPPHIRE_JEWELLERY = Object.assign(new MagicAction(), { __enumName: "ENCHANT_SAPPHIRE_JEWELLERY" });
  static EARTH_STRIKE = Object.assign(new MagicAction(), { __enumName: "EARTH_STRIKE" });
  static WEAKEN = Object.assign(new MagicAction(), { __enumName: "WEAKEN" });
  static FIRE_STRIKE = Object.assign(new MagicAction(), { __enumName: "FIRE_STRIKE" });
  static ENCHANT_JADE_BOLT = Object.assign(new MagicAction(), { __enumName: "ENCHANT_JADE_BOLT" });
  static BONES_TO_BANANAS = Object.assign(new MagicAction(), { __enumName: "BONES_TO_BANANAS" });
  static BASIC_REANIMATION = Object.assign(new MagicAction(), { __enumName: "BASIC_REANIMATION" });
  static WIND_BOLT = Object.assign(new MagicAction(), { __enumName: "WIND_BOLT" });
  static DRAYNOR_MANOR_TELEPORT = Object.assign(new MagicAction(), { __enumName: "DRAYNOR_MANOR_TELEPORT" });
  static CURSE = Object.assign(new MagicAction(), { __enumName: "CURSE" });
  static BIND = Object.assign(new MagicAction(), { __enumName: "BIND" });
  static LOW_LEVEL_ALCHEMY = Object.assign(new MagicAction(), { __enumName: "LOW_LEVEL_ALCHEMY" });
  static WATER_BOLT = Object.assign(new MagicAction(), { __enumName: "WATER_BOLT" });
  static ENCHANT_PEARL_BOLT = Object.assign(new MagicAction(), { __enumName: "ENCHANT_PEARL_BOLT" });
  static VARROCK_TELEPORT = Object.assign(new MagicAction(), { __enumName: "VARROCK_TELEPORT" });
  static ENCHANT_EMERALD_BOLT = Object.assign(new MagicAction(), { __enumName: "ENCHANT_EMERALD_BOLT" });
  static ENCHANT_EMERALD_JEWELLERY = Object.assign(new MagicAction(), { __enumName: "ENCHANT_EMERALD_JEWELLERY" });
  static MIND_ALTAR_TELEPORT = Object.assign(new MagicAction(), { __enumName: "MIND_ALTAR_TELEPORT" });
  static EARTH_BOLT = Object.assign(new MagicAction(), { __enumName: "EARTH_BOLT" });
  static ENCHANT_TOPAZ_BOLT = Object.assign(new MagicAction(), { __enumName: "ENCHANT_TOPAZ_BOLT" });
  static LUMBRIDGE_TELEPORT = Object.assign(new MagicAction(), { __enumName: "LUMBRIDGE_TELEPORT" });
  static TELEKINETIC_GRAB = Object.assign(new MagicAction(), { __enumName: "TELEKINETIC_GRAB" });
  static RESPAWN_TELEPORT = Object.assign(new MagicAction(), { __enumName: "RESPAWN_TELEPORT" });
  static FIRE_BOLT = Object.assign(new MagicAction(), { __enumName: "FIRE_BOLT" });
  static GHOSTLY_GRASP = Object.assign(new MagicAction(), { __enumName: "GHOSTLY_GRASP" });
  static FALADOR_TELEPORT = Object.assign(new MagicAction(), { __enumName: "FALADOR_TELEPORT" });
  static RESURRECT_LESSER_THRALL = Object.assign(new MagicAction(), { __enumName: "RESURRECT_LESSER_THRALL" });
  static CRUMBLE_UNDEAD = Object.assign(new MagicAction(), { __enumName: "CRUMBLE_UNDEAD" });
  static SALVE_GRAVEYARD_TELEPORT = Object.assign(new MagicAction(), { __enumName: "SALVE_GRAVEYARD_TELEPORT" });
  static TELEPORT_TO_HOUSE = Object.assign(new MagicAction(), { __enumName: "TELEPORT_TO_HOUSE" });
  static WIND_BLAST = Object.assign(new MagicAction(), { __enumName: "WIND_BLAST" });
  static ADEPT_REANIMATION = Object.assign(new MagicAction(), { __enumName: "ADEPT_REANIMATION" });
  static SUPERHEAT_ITEM = Object.assign(new MagicAction(), { __enumName: "SUPERHEAT_ITEM" });
  static INFERIOR_DEMONBANE = Object.assign(new MagicAction(), { __enumName: "INFERIOR_DEMONBANE" });
  static CAMELOT_TELEPORT = Object.assign(new MagicAction(), { __enumName: "CAMELOT_TELEPORT" });
  static WATER_BLAST = Object.assign(new MagicAction(), { __enumName: "WATER_BLAST" });
  static SHADOW_VEIL = Object.assign(new MagicAction(), { __enumName: "SHADOW_VEIL" });
  static FENKENSTRAINS_CASTLE_TELEPORT = Object.assign(new MagicAction(), { __enumName: "FENKENSTRAINS_CASTLE_TELEPORT" });
  static KOUREND_CASTLE_TELEPORT = Object.assign(new MagicAction(), { __enumName: "KOUREND_CASTLE_TELEPORT" });
  static ENCHANT_RUBY_BOLT = Object.assign(new MagicAction(), { __enumName: "ENCHANT_RUBY_BOLT" });
  static ENCHANT_RUBY_JEWELLERY = Object.assign(new MagicAction(), { __enumName: "ENCHANT_RUBY_JEWELLERY" });
  static IBAN_BLAST = Object.assign(new MagicAction(), { __enumName: "IBAN_BLAST" });
  static MAGIC_DART = Object.assign(new MagicAction(), { __enumName: "MAGIC_DART" });
  static SMOKE_RUSH = Object.assign(new MagicAction(), { __enumName: "SMOKE_RUSH" });
  static DARK_LURE = Object.assign(new MagicAction(), { __enumName: "DARK_LURE" });
  static SNARE = Object.assign(new MagicAction(), { __enumName: "SNARE" });
  static ARDOUGNE_TELEPORT = Object.assign(new MagicAction(), { __enumName: "ARDOUGNE_TELEPORT" });
  static SHADOW_RUSH = Object.assign(new MagicAction(), { __enumName: "SHADOW_RUSH" });
  static EARTH_BLAST = Object.assign(new MagicAction(), { __enumName: "EARTH_BLAST" });
  static CIVITAS_ILLA_FORTIS_TELEPORT = Object.assign(new MagicAction(), { __enumName: "CIVITAS_ILLA_FORTIS_TELEPORT" });
  static PADDEWWA_TELEPORT = Object.assign(new MagicAction(), { __enumName: "PADDEWWA_TELEPORT" });
  static HIGH_LEVEL_ALCHEMY = Object.assign(new MagicAction(), { __enumName: "HIGH_LEVEL_ALCHEMY" });
  static BLOOD_RUSH = Object.assign(new MagicAction(), { __enumName: "BLOOD_RUSH" });
  static SKELETAL_GRASP = Object.assign(new MagicAction(), { __enumName: "SKELETAL_GRASP" });
  static CHARGE_WATER_ORB = Object.assign(new MagicAction(), { __enumName: "CHARGE_WATER_ORB" });
  static ENCHANT_DIAMOND_BOLT = Object.assign(new MagicAction(), { __enumName: "ENCHANT_DIAMOND_BOLT" });
  static ENCHANT_DIAMOND_JEWELLERY = Object.assign(new MagicAction(), { __enumName: "ENCHANT_DIAMOND_JEWELLERY" });
  static RESURRECT_SUPERIOR_THRALL = Object.assign(new MagicAction(), { __enumName: "RESURRECT_SUPERIOR_THRALL" });
  static ICE_RUSH = Object.assign(new MagicAction(), { __enumName: "ICE_RUSH" });
  static WATCHTOWER_TELEPORT = Object.assign(new MagicAction(), { __enumName: "WATCHTOWER_TELEPORT" });
  static FIRE_BLAST = Object.assign(new MagicAction(), { __enumName: "FIRE_BLAST" });
  static MARK_OF_DARKNESS = Object.assign(new MagicAction(), { __enumName: "MARK_OF_DARKNESS" });
  static CLAWS_OF_GUTHIX = Object.assign(new MagicAction(), { __enumName: "CLAWS_OF_GUTHIX" });
  static FLAMES_OF_ZAMORAK = Object.assign(new MagicAction(), { __enumName: "FLAMES_OF_ZAMORAK" });
  static SARADOMIN_STRIKE = Object.assign(new MagicAction(), { __enumName: "SARADOMIN_STRIKE" });
  static BONES_TO_PEACHES = Object.assign(new MagicAction(), { __enumName: "BONES_TO_PEACHES" });
  static CHARGE_EARTH_ORB = Object.assign(new MagicAction(), { __enumName: "CHARGE_EARTH_ORB" });
  static SENNTISTEN_TELEPORT = Object.assign(new MagicAction(), { __enumName: "SENNTISTEN_TELEPORT" });
  static TROLLHEIM_TELEPORT = Object.assign(new MagicAction(), { __enumName: "TROLLHEIM_TELEPORT" });
  static WEST_ARDOUGNE_TELEPORT = Object.assign(new MagicAction(), { __enumName: "WEST_ARDOUGNE_TELEPORT" });
  static SMOKE_BURST = Object.assign(new MagicAction(), { __enumName: "SMOKE_BURST" });
  static SUPERIOR_DEMONBANE = Object.assign(new MagicAction(), { __enumName: "SUPERIOR_DEMONBANE" });
  static WIND_WAVE = Object.assign(new MagicAction(), { __enumName: "WIND_WAVE" });
  static CHARGE_FIRE_ORB = Object.assign(new MagicAction(), { __enumName: "CHARGE_FIRE_ORB" });
  static SHADOW_BURST = Object.assign(new MagicAction(), { __enumName: "SHADOW_BURST" });
  static TELEPORT_APE_ATOLL = Object.assign(new MagicAction(), { __enumName: "TELEPORT_APE_ATOLL" });
  static LESSER_CORRUPTION = Object.assign(new MagicAction(), { __enumName: "LESSER_CORRUPTION" });
  static WATER_WAVE = Object.assign(new MagicAction(), { __enumName: "WATER_WAVE" });
  static BAKE_PIE = Object.assign(new MagicAction(), { __enumName: "BAKE_PIE" });
  static GEOMANCY = Object.assign(new MagicAction(), { __enumName: "GEOMANCY" });
  static HARMONY_ISLAND_TELEPORT = Object.assign(new MagicAction(), { __enumName: "HARMONY_ISLAND_TELEPORT" });
  static CURE_PLANT = Object.assign(new MagicAction(), { __enumName: "CURE_PLANT" });
  static MONSTER_EXAMINE = Object.assign(new MagicAction(), { __enumName: "MONSTER_EXAMINE" });
  static CHARGE_AIR_ORB = Object.assign(new MagicAction(), { __enumName: "CHARGE_AIR_ORB" });
  static KHARYRLL_TELEPORT = Object.assign(new MagicAction(), { __enumName: "KHARYRLL_TELEPORT" });
  static VILE_VIGOUR = Object.assign(new MagicAction(), { __enumName: "VILE_VIGOUR" });
  static VULNERABILITY = Object.assign(new MagicAction(), { __enumName: "VULNERABILITY" });
  static NPC_CONTACT = Object.assign(new MagicAction(), { __enumName: "NPC_CONTACT" });
  static BLOOD_BURST = Object.assign(new MagicAction(), { __enumName: "BLOOD_BURST" });
  static CURE_OTHER = Object.assign(new MagicAction(), { __enumName: "CURE_OTHER" });
  static HUMIDIFY = Object.assign(new MagicAction(), { __enumName: "HUMIDIFY" });
  static ENCHANT_DRAGONSTONE_BOLT = Object.assign(new MagicAction(), { __enumName: "ENCHANT_DRAGONSTONE_BOLT" });
  static ENCHANT_DRAGONSTONE_JEWELLERY = Object.assign(new MagicAction(), { __enumName: "ENCHANT_DRAGONSTONE_JEWELLERY" });
  static MOONCLAN_TELEPORT = Object.assign(new MagicAction(), { __enumName: "MOONCLAN_TELEPORT" });
  static EARTH_WAVE = Object.assign(new MagicAction(), { __enumName: "EARTH_WAVE" });
  static ICE_BURST = Object.assign(new MagicAction(), { __enumName: "ICE_BURST" });
  static TELE_GROUP_MOONCLAN = Object.assign(new MagicAction(), { __enumName: "TELE_GROUP_MOONCLAN" });
  static DEGRIME = Object.assign(new MagicAction(), { __enumName: "DEGRIME" });
  static CURE_ME = Object.assign(new MagicAction(), { __enumName: "CURE_ME" });
  static OURANIA_TELEPORT = Object.assign(new MagicAction(), { __enumName: "OURANIA_TELEPORT" });
  static HUNTER_KIT = Object.assign(new MagicAction(), { __enumName: "HUNTER_KIT" });
  static CEMETERY_TELEPORT = Object.assign(new MagicAction(), { __enumName: "CEMETERY_TELEPORT" });
  static WATERBIRTH_TELEPORT = Object.assign(new MagicAction(), { __enumName: "WATERBIRTH_TELEPORT" });
  static LASSAR_TELEPORT = Object.assign(new MagicAction(), { __enumName: "LASSAR_TELEPORT" });
  static EXPERT_REANIMATION = Object.assign(new MagicAction(), { __enumName: "EXPERT_REANIMATION" });
  static TELE_GROUP_WATERBIRTH = Object.assign(new MagicAction(), { __enumName: "TELE_GROUP_WATERBIRTH" });
  static ENFEEBLE = Object.assign(new MagicAction(), { __enumName: "ENFEEBLE" });
  static WARD_OF_ARCEUUS = Object.assign(new MagicAction(), { __enumName: "WARD_OF_ARCEUUS" });
  static SMOKE_BLITZ = Object.assign(new MagicAction(), { __enumName: "SMOKE_BLITZ" });
  static CURE_GROUP = Object.assign(new MagicAction(), { __enumName: "CURE_GROUP" });
  static TELEOTHER_LUMBRIDGE = Object.assign(new MagicAction(), { __enumName: "TELEOTHER_LUMBRIDGE" });
  static FIRE_WAVE = Object.assign(new MagicAction(), { __enumName: "FIRE_WAVE" });
  static BARBARIAN_TELEPORT = Object.assign(new MagicAction(), { __enumName: "BARBARIAN_TELEPORT" });
  static STAT_SPY = Object.assign(new MagicAction(), { __enumName: "STAT_SPY" });
  static SHADOW_BLITZ = Object.assign(new MagicAction(), { __enumName: "SHADOW_BLITZ" });
  static SPIN_FLAX = Object.assign(new MagicAction(), { __enumName: "SPIN_FLAX" });
  static TELE_GROUP_BARBARIAN = Object.assign(new MagicAction(), { __enumName: "TELE_GROUP_BARBARIAN" });
  static RESURRECT_GREATER_THRALL = Object.assign(new MagicAction(), { __enumName: "RESURRECT_GREATER_THRALL" });
  static SUPERGLASS_MAKE = Object.assign(new MagicAction(), { __enumName: "SUPERGLASS_MAKE" });
  static KHAZARD_TELEPORT = Object.assign(new MagicAction(), { __enumName: "KHAZARD_TELEPORT" });
  static TAN_LEATHER = Object.assign(new MagicAction(), { __enumName: "TAN_LEATHER" });
  static DAREEYAK_TELEPORT = Object.assign(new MagicAction(), { __enumName: "DAREEYAK_TELEPORT" });
  static RESURRECT_CROPS = Object.assign(new MagicAction(), { __enumName: "RESURRECT_CROPS" });
  static UNDEAD_GRASP = Object.assign(new MagicAction(), { __enumName: "UNDEAD_GRASP" });
  static TELE_GROUP_KHAZARD = Object.assign(new MagicAction(), { __enumName: "TELE_GROUP_KHAZARD" });
  static DREAM = Object.assign(new MagicAction(), { __enumName: "DREAM" });
  static ENTANGLE = Object.assign(new MagicAction(), { __enumName: "ENTANGLE" });
  static BLOOD_BLITZ = Object.assign(new MagicAction(), { __enumName: "BLOOD_BLITZ" });
  static STRING_JEWELLERY = Object.assign(new MagicAction(), { __enumName: "STRING_JEWELLERY" });
  static DEATH_CHARGE = Object.assign(new MagicAction(), { __enumName: "DEATH_CHARGE" });
  static STUN = Object.assign(new MagicAction(), { __enumName: "STUN" });
  static CHARGE = Object.assign(new MagicAction(), { __enumName: "CHARGE" });
  static WIND_SURGE = Object.assign(new MagicAction(), { __enumName: "WIND_SURGE" });
  static STAT_RESTORE_POT_SHARE = Object.assign(new MagicAction(), { __enumName: "STAT_RESTORE_POT_SHARE" });
  static DARK_DEMONBANE = Object.assign(new MagicAction(), { __enumName: "DARK_DEMONBANE" });
  static ICE_BLITZ = Object.assign(new MagicAction(), { __enumName: "ICE_BLITZ" });
  static MAGIC_IMBUE = Object.assign(new MagicAction(), { __enumName: "MAGIC_IMBUE" });
  static TELEOTHER_FALADOR = Object.assign(new MagicAction(), { __enumName: "TELEOTHER_FALADOR" });
  static FERTILE_SOIL = Object.assign(new MagicAction(), { __enumName: "FERTILE_SOIL" });
  static BARROWS_TELEPORT = Object.assign(new MagicAction(), { __enumName: "BARROWS_TELEPORT" });
  static CARRALLANGER_TELEPORT = Object.assign(new MagicAction(), { __enumName: "CARRALLANGER_TELEPORT" });
  static BOOST_POTION_SHARE = Object.assign(new MagicAction(), { __enumName: "BOOST_POTION_SHARE" });
  static DEMONIC_OFFERING = Object.assign(new MagicAction(), { __enumName: "DEMONIC_OFFERING" });
  static TELEPORT_TO_TARGET = Object.assign(new MagicAction(), { __enumName: "TELEPORT_TO_TARGET" });
  static WATER_SURGE = Object.assign(new MagicAction(), { __enumName: "WATER_SURGE" });
  static TELE_BLOCK = Object.assign(new MagicAction(), { __enumName: "TELE_BLOCK" });
  static FISHING_GUILD_TELEPORT = Object.assign(new MagicAction(), { __enumName: "FISHING_GUILD_TELEPORT" });
  static GREATER_CORRUPTION = Object.assign(new MagicAction(), { __enumName: "GREATER_CORRUPTION" });
  static SMOKE_BARRAGE = Object.assign(new MagicAction(), { __enumName: "SMOKE_BARRAGE" });
  static PLANK_MAKE = Object.assign(new MagicAction(), { __enumName: "PLANK_MAKE" });
  static TELE_GROUP_FISHING_GUILD = Object.assign(new MagicAction(), { __enumName: "TELE_GROUP_FISHING_GUILD" });
  static CATHERBY_TELEPORT = Object.assign(new MagicAction(), { __enumName: "CATHERBY_TELEPORT" });
  static ENCHANT_ONYX_BOLT = Object.assign(new MagicAction(), { __enumName: "ENCHANT_ONYX_BOLT" });
  static ENCHANT_ONYX_JEWELLERY = Object.assign(new MagicAction(), { __enumName: "ENCHANT_ONYX_JEWELLERY" });
  static SHADOW_BARRAGE = Object.assign(new MagicAction(), { __enumName: "SHADOW_BARRAGE" });
  static TELE_GROUP_CATHERBY = Object.assign(new MagicAction(), { __enumName: "TELE_GROUP_CATHERBY" });
  static ICE_PLATEAU_TELEPORT = Object.assign(new MagicAction(), { __enumName: "ICE_PLATEAU_TELEPORT" });
  static RECHARGE_DRAGONSTONE = Object.assign(new MagicAction(), { __enumName: "RECHARGE_DRAGONSTONE" });
  static EARTH_SURGE = Object.assign(new MagicAction(), { __enumName: "EARTH_SURGE" });
  static TELE_GROUP_ICE_PLATEAU = Object.assign(new MagicAction(), { __enumName: "TELE_GROUP_ICE_PLATEAU" });
  static ANNAKARL_TELEPORT = Object.assign(new MagicAction(), { __enumName: "ANNAKARL_TELEPORT" });
  static APE_ATOLL_TELEPORT = Object.assign(new MagicAction(), { __enumName: "APE_ATOLL_TELEPORT" });
  static TELEOTHER_CAMELOT = Object.assign(new MagicAction(), { __enumName: "TELEOTHER_CAMELOT" });
  static MASTER_REANIMATION = Object.assign(new MagicAction(), { __enumName: "MASTER_REANIMATION" });
  static ENERGY_TRANSFER = Object.assign(new MagicAction(), { __enumName: "ENERGY_TRANSFER" });
  static BLOOD_BARRAGE = Object.assign(new MagicAction(), { __enumName: "BLOOD_BARRAGE" });
  static HEAL_OTHER = Object.assign(new MagicAction(), { __enumName: "HEAL_OTHER" });
  static SINISTER_OFFERING = Object.assign(new MagicAction(), { __enumName: "SINISTER_OFFERING" });
  static VENGEANCE_OTHER = Object.assign(new MagicAction(), { __enumName: "VENGEANCE_OTHER" });
  static ENCHANT_ZENYTE_JEWELLERY = Object.assign(new MagicAction(), { __enumName: "ENCHANT_ZENYTE_JEWELLERY" });
  static ICE_BARRAGE = Object.assign(new MagicAction(), { __enumName: "ICE_BARRAGE" });
  static VENGEANCE = Object.assign(new MagicAction(), { __enumName: "VENGEANCE" });
  static FIRE_SURGE = Object.assign(new MagicAction(), { __enumName: "FIRE_SURGE" });
  static HEAL_GROUP = Object.assign(new MagicAction(), { __enumName: "HEAL_GROUP" });
  static GHORROCK_TELEPORT = Object.assign(new MagicAction(), { __enumName: "GHORROCK_TELEPORT" });
  static SPELLBOOK_SWAP = Object.assign(new MagicAction(), { __enumName: "SPELLBOOK_SWAP" });
  name() { return this.__enumName; }
  static values() { return [MagicAction.WIND_STRIKE, MagicAction.CONFUSE, MagicAction.ENCHANT_OPAL_BOLT, MagicAction.WATER_STRIKE, MagicAction.ARCEUUS_LIBRARY_TELEPORT, MagicAction.ENCHANT_SAPPHIRE_BOLT, MagicAction.ENCHANT_SAPPHIRE_JEWELLERY, MagicAction.EARTH_STRIKE, MagicAction.WEAKEN, MagicAction.FIRE_STRIKE, MagicAction.ENCHANT_JADE_BOLT, MagicAction.BONES_TO_BANANAS, MagicAction.BASIC_REANIMATION, MagicAction.WIND_BOLT, MagicAction.DRAYNOR_MANOR_TELEPORT, MagicAction.CURSE, MagicAction.BIND, MagicAction.LOW_LEVEL_ALCHEMY, MagicAction.WATER_BOLT, MagicAction.ENCHANT_PEARL_BOLT, MagicAction.VARROCK_TELEPORT, MagicAction.ENCHANT_EMERALD_BOLT, MagicAction.ENCHANT_EMERALD_JEWELLERY, MagicAction.MIND_ALTAR_TELEPORT, MagicAction.EARTH_BOLT, MagicAction.ENCHANT_TOPAZ_BOLT, MagicAction.LUMBRIDGE_TELEPORT, MagicAction.TELEKINETIC_GRAB, MagicAction.RESPAWN_TELEPORT, MagicAction.FIRE_BOLT, MagicAction.GHOSTLY_GRASP, MagicAction.FALADOR_TELEPORT, MagicAction.RESURRECT_LESSER_THRALL, MagicAction.CRUMBLE_UNDEAD, MagicAction.SALVE_GRAVEYARD_TELEPORT, MagicAction.TELEPORT_TO_HOUSE, MagicAction.WIND_BLAST, MagicAction.ADEPT_REANIMATION, MagicAction.SUPERHEAT_ITEM, MagicAction.INFERIOR_DEMONBANE, MagicAction.CAMELOT_TELEPORT, MagicAction.WATER_BLAST, MagicAction.SHADOW_VEIL, MagicAction.FENKENSTRAINS_CASTLE_TELEPORT, MagicAction.KOUREND_CASTLE_TELEPORT, MagicAction.ENCHANT_RUBY_BOLT, MagicAction.ENCHANT_RUBY_JEWELLERY, MagicAction.IBAN_BLAST, MagicAction.MAGIC_DART, MagicAction.SMOKE_RUSH, MagicAction.DARK_LURE, MagicAction.SNARE, MagicAction.ARDOUGNE_TELEPORT, MagicAction.SHADOW_RUSH, MagicAction.EARTH_BLAST, MagicAction.CIVITAS_ILLA_FORTIS_TELEPORT, MagicAction.PADDEWWA_TELEPORT, MagicAction.HIGH_LEVEL_ALCHEMY, MagicAction.BLOOD_RUSH, MagicAction.SKELETAL_GRASP, MagicAction.CHARGE_WATER_ORB, MagicAction.ENCHANT_DIAMOND_BOLT, MagicAction.ENCHANT_DIAMOND_JEWELLERY, MagicAction.RESURRECT_SUPERIOR_THRALL, MagicAction.ICE_RUSH, MagicAction.WATCHTOWER_TELEPORT, MagicAction.FIRE_BLAST, MagicAction.MARK_OF_DARKNESS, MagicAction.CLAWS_OF_GUTHIX, MagicAction.FLAMES_OF_ZAMORAK, MagicAction.SARADOMIN_STRIKE, MagicAction.BONES_TO_PEACHES, MagicAction.CHARGE_EARTH_ORB, MagicAction.SENNTISTEN_TELEPORT, MagicAction.TROLLHEIM_TELEPORT, MagicAction.WEST_ARDOUGNE_TELEPORT, MagicAction.SMOKE_BURST, MagicAction.SUPERIOR_DEMONBANE, MagicAction.WIND_WAVE, MagicAction.CHARGE_FIRE_ORB, MagicAction.SHADOW_BURST, MagicAction.TELEPORT_APE_ATOLL, MagicAction.LESSER_CORRUPTION, MagicAction.WATER_WAVE, MagicAction.BAKE_PIE, MagicAction.GEOMANCY, MagicAction.HARMONY_ISLAND_TELEPORT, MagicAction.CURE_PLANT, MagicAction.MONSTER_EXAMINE, MagicAction.CHARGE_AIR_ORB, MagicAction.KHARYRLL_TELEPORT, MagicAction.VILE_VIGOUR, MagicAction.VULNERABILITY, MagicAction.NPC_CONTACT, MagicAction.BLOOD_BURST, MagicAction.CURE_OTHER, MagicAction.HUMIDIFY, MagicAction.ENCHANT_DRAGONSTONE_BOLT, MagicAction.ENCHANT_DRAGONSTONE_JEWELLERY, MagicAction.MOONCLAN_TELEPORT, MagicAction.EARTH_WAVE, MagicAction.ICE_BURST, MagicAction.TELE_GROUP_MOONCLAN, MagicAction.DEGRIME, MagicAction.CURE_ME, MagicAction.OURANIA_TELEPORT, MagicAction.HUNTER_KIT, MagicAction.CEMETERY_TELEPORT, MagicAction.WATERBIRTH_TELEPORT, MagicAction.LASSAR_TELEPORT, MagicAction.EXPERT_REANIMATION, MagicAction.TELE_GROUP_WATERBIRTH, MagicAction.ENFEEBLE, MagicAction.WARD_OF_ARCEUUS, MagicAction.SMOKE_BLITZ, MagicAction.CURE_GROUP, MagicAction.TELEOTHER_LUMBRIDGE, MagicAction.FIRE_WAVE, MagicAction.BARBARIAN_TELEPORT, MagicAction.STAT_SPY, MagicAction.SHADOW_BLITZ, MagicAction.SPIN_FLAX, MagicAction.TELE_GROUP_BARBARIAN, MagicAction.RESURRECT_GREATER_THRALL, MagicAction.SUPERGLASS_MAKE, MagicAction.KHAZARD_TELEPORT, MagicAction.TAN_LEATHER, MagicAction.DAREEYAK_TELEPORT, MagicAction.RESURRECT_CROPS, MagicAction.UNDEAD_GRASP, MagicAction.TELE_GROUP_KHAZARD, MagicAction.DREAM, MagicAction.ENTANGLE, MagicAction.BLOOD_BLITZ, MagicAction.STRING_JEWELLERY, MagicAction.DEATH_CHARGE, MagicAction.STUN, MagicAction.CHARGE, MagicAction.WIND_SURGE, MagicAction.STAT_RESTORE_POT_SHARE, MagicAction.DARK_DEMONBANE, MagicAction.ICE_BLITZ, MagicAction.MAGIC_IMBUE, MagicAction.TELEOTHER_FALADOR, MagicAction.FERTILE_SOIL, MagicAction.BARROWS_TELEPORT, MagicAction.CARRALLANGER_TELEPORT, MagicAction.BOOST_POTION_SHARE, MagicAction.DEMONIC_OFFERING, MagicAction.TELEPORT_TO_TARGET, MagicAction.WATER_SURGE, MagicAction.TELE_BLOCK, MagicAction.FISHING_GUILD_TELEPORT, MagicAction.GREATER_CORRUPTION, MagicAction.SMOKE_BARRAGE, MagicAction.PLANK_MAKE, MagicAction.TELE_GROUP_FISHING_GUILD, MagicAction.CATHERBY_TELEPORT, MagicAction.ENCHANT_ONYX_BOLT, MagicAction.ENCHANT_ONYX_JEWELLERY, MagicAction.SHADOW_BARRAGE, MagicAction.TELE_GROUP_CATHERBY, MagicAction.ICE_PLATEAU_TELEPORT, MagicAction.RECHARGE_DRAGONSTONE, MagicAction.EARTH_SURGE, MagicAction.TELE_GROUP_ICE_PLATEAU, MagicAction.ANNAKARL_TELEPORT, MagicAction.APE_ATOLL_TELEPORT, MagicAction.TELEOTHER_CAMELOT, MagicAction.MASTER_REANIMATION, MagicAction.ENERGY_TRANSFER, MagicAction.BLOOD_BARRAGE, MagicAction.HEAL_OTHER, MagicAction.SINISTER_OFFERING, MagicAction.VENGEANCE_OTHER, MagicAction.ENCHANT_ZENYTE_JEWELLERY, MagicAction.ICE_BARRAGE, MagicAction.VENGEANCE, MagicAction.FIRE_SURGE, MagicAction.HEAL_GROUP, MagicAction.GHORROCK_TELEPORT, MagicAction.SPELLBOOK_SWAP]; }

  name;
  level = 0;
  xp;
  sprite = 0;
  isMembers;

  setName(v) {
    this.name = v;
  }

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  getXp() {
    return this.xp;
  }

  setXp(v) {
    this.xp = v;
  }

  getSprite() {
    return this.sprite;
  }

  setSprite(v) {
    this.sprite = v;
  }

  isIsMembers() {
    return this.isMembers;
  }

  setIsMembers(v) {
    this.isMembers = v;
  }

  constructor(a0, a1, a2, a3, a4) {
    this.name = a0;
    this.level = a1;
    this.xp = a2;
    this.sprite = a3;
    this.isMembers = a4;
  }

  static __clinitDone = false;
  static __clinit() {
    if (MagicAction.__clinitDone) return;
    MagicAction.__clinitDone = true;
  }

  getName(itemManager) {
    return this.getName();
  }

  isMembers(itemManager) {
    return this.isMembers();
  }

}

