import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ItemVariationMapping } from './ItemVariationMapping.js';
import { HashMultimap } from '../../../../../tools/runtime/com/google/common/collect/HashMultimap.js';
import { Multimap } from '../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';

export class ItemMapping {
  static ITEM_AHRIMS_HOOD = Object.assign(new ItemMapping(), { __enumName: "ITEM_AHRIMS_HOOD" });
  static ITEM_AHRIMS_HOOD_0 = Object.assign(new ItemMapping(), { __enumName: "ITEM_AHRIMS_HOOD_0" });
  static ITEM_AHRIMS_ROBETOP = Object.assign(new ItemMapping(), { __enumName: "ITEM_AHRIMS_ROBETOP" });
  static ITEM_AHRIMS_ROBETOP_0 = Object.assign(new ItemMapping(), { __enumName: "ITEM_AHRIMS_ROBETOP_0" });
  static ITEM_AHRIMS_ROBEBOTTOM = Object.assign(new ItemMapping(), { __enumName: "ITEM_AHRIMS_ROBEBOTTOM" });
  static ITEM_AHRIMS_ROBEBOTTOM_0 = Object.assign(new ItemMapping(), { __enumName: "ITEM_AHRIMS_ROBEBOTTOM_0" });
  static ITEM_AHRIMS_STAFF = Object.assign(new ItemMapping(), { __enumName: "ITEM_AHRIMS_STAFF" });
  static ITEM_AHRIMS_STAFF_0 = Object.assign(new ItemMapping(), { __enumName: "ITEM_AHRIMS_STAFF_0" });
  static ITEM_ECHO_AHRIMS_HOOD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ECHO_AHRIMS_HOOD" });
  static ITEM_ECHO_AHRIMS_ROBETOP = Object.assign(new ItemMapping(), { __enumName: "ITEM_ECHO_AHRIMS_ROBETOP" });
  static ITEM_ECHO_AHRIMS_ROBEBOTTOM = Object.assign(new ItemMapping(), { __enumName: "ITEM_ECHO_AHRIMS_ROBEBOTTOM" });
  static ITEM_ECHO_AHRIMS_STAFF = Object.assign(new ItemMapping(), { __enumName: "ITEM_ECHO_AHRIMS_STAFF" });
  static ITEM_KARILS_COIF = Object.assign(new ItemMapping(), { __enumName: "ITEM_KARILS_COIF" });
  static ITEM_KARILS_LEATHERTOP = Object.assign(new ItemMapping(), { __enumName: "ITEM_KARILS_LEATHERTOP" });
  static ITEM_KARILS_LEATHERSKIRT = Object.assign(new ItemMapping(), { __enumName: "ITEM_KARILS_LEATHERSKIRT" });
  static ITEM_KARILS_CROSSBOW = Object.assign(new ItemMapping(), { __enumName: "ITEM_KARILS_CROSSBOW" });
  static ITEM_DHAROKS_HELM = Object.assign(new ItemMapping(), { __enumName: "ITEM_DHAROKS_HELM" });
  static ITEM_DHAROKS_PLATEBODY = Object.assign(new ItemMapping(), { __enumName: "ITEM_DHAROKS_PLATEBODY" });
  static ITEM_DHAROKS_PLATELEGS = Object.assign(new ItemMapping(), { __enumName: "ITEM_DHAROKS_PLATELEGS" });
  static ITEM_DHAROKS_GREATEAXE = Object.assign(new ItemMapping(), { __enumName: "ITEM_DHAROKS_GREATEAXE" });
  static ITEM_GUTHANS_HELM = Object.assign(new ItemMapping(), { __enumName: "ITEM_GUTHANS_HELM" });
  static ITEM_GUTHANS_PLATEBODY = Object.assign(new ItemMapping(), { __enumName: "ITEM_GUTHANS_PLATEBODY" });
  static ITEM_GUTHANS_CHAINSKIRT = Object.assign(new ItemMapping(), { __enumName: "ITEM_GUTHANS_CHAINSKIRT" });
  static ITEM_GUTHANS_WARSPEAR = Object.assign(new ItemMapping(), { __enumName: "ITEM_GUTHANS_WARSPEAR" });
  static ITEM_TORAGS_HELM = Object.assign(new ItemMapping(), { __enumName: "ITEM_TORAGS_HELM" });
  static ITEM_TORAGS_PLATEBODY = Object.assign(new ItemMapping(), { __enumName: "ITEM_TORAGS_PLATEBODY" });
  static ITEM_TORAGS_PLATELEGS = Object.assign(new ItemMapping(), { __enumName: "ITEM_TORAGS_PLATELEGS" });
  static ITEM_TORAGS_HAMMERS = Object.assign(new ItemMapping(), { __enumName: "ITEM_TORAGS_HAMMERS" });
  static ITEM_VERACS_HELM = Object.assign(new ItemMapping(), { __enumName: "ITEM_VERACS_HELM" });
  static ITEM_VERACS_BRASSARD = Object.assign(new ItemMapping(), { __enumName: "ITEM_VERACS_BRASSARD" });
  static ITEM_VERACS_PLATESKIRT = Object.assign(new ItemMapping(), { __enumName: "ITEM_VERACS_PLATESKIRT" });
  static ITEM_VERACS_FLAIL = Object.assign(new ItemMapping(), { __enumName: "ITEM_VERACS_FLAIL" });
  static ITEM_DRAGON_2H_SWORD = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_2H_SWORD" });
  static ITEM_DRAGON_BATTLEAXE = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_BATTLEAXE" });
  static ITEM_DRAGON_CLAWS = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_CLAWS" });
  static ITEM_DRAGON_CROSSBOW = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_CROSSBOW" });
  static ITEM_DRAGON_DAGGER = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_DAGGER" });
  static ITEM_DRAGON_DAGGER_P = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_DAGGER_P" });
  static ITEM_DRAGON_DAGGER_P_ = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_DAGGER_P_" });
  static ITEM_DRAGON_DAGGER_P__ = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_DAGGER_P__" });
  static ITEM_DRAGON_HALBERD = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_HALBERD" });
  static ITEM_DRAGON_SCIMITAR = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_SCIMITAR" });
  static ITEM_DRAGON_SCIMITAR_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_SCIMITAR_ORNAMENT_KIT" });
  static ITEM_DRAGON_SPEAR = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_SPEAR" });
  static ITEM_DRAGON_SPEAR_P = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_SPEAR_P" });
  static ITEM_DRAGON_SPEAR_P_ = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_SPEAR_P_" });
  static ITEM_DRAGON_SPEAR_P__ = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_SPEAR_P__" });
  static ITEM_DRAGON_SWORD = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_SWORD" });
  static ITEM_DRAGON_WARHAMMER = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_WARHAMMER" });
  static ITEM_DRAGON_DEFENDER = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_DEFENDER" });
  static ITEM_DRAGON_PICKAXE = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_PICKAXE" });
  static ITEM_DRAGON_PICKAXE_OR = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_PICKAXE_OR" });
  static ITEM_DRAGON_AXE = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_AXE" });
  static ITEM_DRAGON_HARPOON = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_HARPOON" });
  static ITEM_INFERNAL_PICKAXE_OR = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFERNAL_PICKAXE_OR" });
  static ITEM_INFERNAL_PICKAXE_OR_UNCHARGED = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFERNAL_PICKAXE_OR_UNCHARGED" });
  static ITEM_INFERNAL_AXE_OR = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFERNAL_AXE_OR" });
  static ITEM_INFERNAL_AXE_OR_UNCHARGED = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFERNAL_AXE_OR_UNCHARGED" });
  static ITEM_INFERNAL_HARPOON_OR = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFERNAL_HARPOON_OR" });
  static ITEM_INFERNAL_HARPOON_OR_UNCHARGED = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFERNAL_HARPOON_OR_UNCHARGED" });
  static ITEM_TRAILBLAZER_TOOL_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRAILBLAZER_TOOL_ORNAMENT_KIT" });
  static ITEM_DRAGON_KITESHIELD = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_KITESHIELD" });
  static ITEM_DRAGON_KITESHIELD_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_KITESHIELD_ORNAMENT_KIT" });
  static ITEM_DRAGON_FULL_HELM = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_FULL_HELM" });
  static ITEM_DRAGON_FULL_HELM_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_FULL_HELM_ORNAMENT_KIT" });
  static ITEM_DRAGON_MED_HELM = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_MED_HELM" });
  static ITEM_DRAGON_CHAINBODY = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_CHAINBODY" });
  static ITEM_DRAGON_CHAINBODY_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_CHAINBODY_ORNAMENT_KIT" });
  static ITEM_DRAGON_PLATEBODY = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_PLATEBODY" });
  static ITEM_DRAGON_PLATEBODY_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_PLATEBODY_ORNAMENT_KIT" });
  static ITEM_DRAGON_PLATESKIRT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_PLATESKIRT" });
  static ITEM_DRAGON_SKIRT_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_SKIRT_ORNAMENT_KIT" });
  static ITEM_DRAGON_PLATELEGS = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_PLATELEGS" });
  static ITEM_DRAGON_LEGS_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_LEGS_ORNAMENT_KIT" });
  static ITEM_DRAGON_SQ_SHIELD = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_SQ_SHIELD" });
  static ITEM_DRAGON_SQ_SHIELD_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_SQ_SHIELD_ORNAMENT_KIT" });
  static ITEM_DRAGON_BOOTS = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_BOOTS" });
  static ITEM_DRAGON_BOOTS_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_BOOTS_ORNAMENT_KIT" });
  static ITEM_RUNE_SCIMITAR_GUTHIX = Object.assign(new ItemMapping(), { __enumName: "ITEM_RUNE_SCIMITAR_GUTHIX" });
  static ITEM_RUNE_SCIMITAR_ORNAMENT_KIT_GUTHIX = Object.assign(new ItemMapping(), { __enumName: "ITEM_RUNE_SCIMITAR_ORNAMENT_KIT_GUTHIX" });
  static ITEM_RUNE_SCIMITAR_SARADOMIN = Object.assign(new ItemMapping(), { __enumName: "ITEM_RUNE_SCIMITAR_SARADOMIN" });
  static ITEM_RUNE_SCIMITAR_ORNAMENT_KIT_SARADOMIN = Object.assign(new ItemMapping(), { __enumName: "ITEM_RUNE_SCIMITAR_ORNAMENT_KIT_SARADOMIN" });
  static ITEM_RUNE_SCIMITAR_ZAMORAK = Object.assign(new ItemMapping(), { __enumName: "ITEM_RUNE_SCIMITAR_ZAMORAK" });
  static ITEM_RUNE_SCIMITAR_ORNAMENT_KIT_ZAMORAK = Object.assign(new ItemMapping(), { __enumName: "ITEM_RUNE_SCIMITAR_ORNAMENT_KIT_ZAMORAK" });
  static ITEM_RUNE_DEFENDER = Object.assign(new ItemMapping(), { __enumName: "ITEM_RUNE_DEFENDER" });
  static ITEM_RUNE_DEFENDER_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_RUNE_DEFENDER_ORNAMENT_KIT" });
  static ITEM_RUNE_CROSSBOW = Object.assign(new ItemMapping(), { __enumName: "ITEM_RUNE_CROSSBOW" });
  static ITEM_ARMADYL_GODSWORD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ARMADYL_GODSWORD" });
  static ITEM_ARMADYL_GODSWORD_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_ARMADYL_GODSWORD_ORNAMENT_KIT" });
  static ITEM_BANDOS_GODSWORD = Object.assign(new ItemMapping(), { __enumName: "ITEM_BANDOS_GODSWORD" });
  static ITEM_BANDOS_GODSWORD_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_BANDOS_GODSWORD_ORNAMENT_KIT" });
  static ITEM_ZAMORAK_GODSWORD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ZAMORAK_GODSWORD" });
  static ITEM_ZAMORAK_GODSWORD_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_ZAMORAK_GODSWORD_ORNAMENT_KIT" });
  static ITEM_SARADOMIN_GODSWORD = Object.assign(new ItemMapping(), { __enumName: "ITEM_SARADOMIN_GODSWORD" });
  static ITEM_SARADOMIN_GODSWORD_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_SARADOMIN_GODSWORD_ORNAMENT_KIT" });
  static ITEM_AMULET_OF_TORTURE = Object.assign(new ItemMapping(), { __enumName: "ITEM_AMULET_OF_TORTURE" });
  static ITEM_TORTURE_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_TORTURE_ORNAMENT_KIT" });
  static ITEM_NECKLACE_OF_ANGUISH = Object.assign(new ItemMapping(), { __enumName: "ITEM_NECKLACE_OF_ANGUISH" });
  static ITEM_ANGUISH_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_ANGUISH_ORNAMENT_KIT" });
  static ITEM_OCCULT_NECKLACE = Object.assign(new ItemMapping(), { __enumName: "ITEM_OCCULT_NECKLACE" });
  static ITEM_OCCULT_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_OCCULT_ORNAMENT_KIT" });
  static ITEM_AMULET_OF_FURY = Object.assign(new ItemMapping(), { __enumName: "ITEM_AMULET_OF_FURY" });
  static ITEM_FURY_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_FURY_ORNAMENT_KIT" });
  static ITEM_TORMENTED_BRACELET = Object.assign(new ItemMapping(), { __enumName: "ITEM_TORMENTED_BRACELET" });
  static ITEM_TORMENTED_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_TORMENTED_ORNAMENT_KIT" });
  static ITEM_BERSERKER_NECKLACE = Object.assign(new ItemMapping(), { __enumName: "ITEM_BERSERKER_NECKLACE" });
  static ITEM_BERSERKER_NECKLACE_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_BERSERKER_NECKLACE_ORNAMENT_KIT" });
  static ITEM_SHATTERED_RELICS_VARIETY_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_SHATTERED_RELICS_VARIETY_ORNAMENT_KIT" });
  static ITEM_SHATTERED_RELICS_VOID_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_SHATTERED_RELICS_VOID_ORNAMENT_KIT" });
  static ITEM_MYSTIC_BOOTS = Object.assign(new ItemMapping(), { __enumName: "ITEM_MYSTIC_BOOTS" });
  static ITEM_MYSTIC_GLOVES = Object.assign(new ItemMapping(), { __enumName: "ITEM_MYSTIC_GLOVES" });
  static ITEM_MYSTIC_HAT = Object.assign(new ItemMapping(), { __enumName: "ITEM_MYSTIC_HAT" });
  static ITEM_MYSTIC_ROBE_BOTTOM = Object.assign(new ItemMapping(), { __enumName: "ITEM_MYSTIC_ROBE_BOTTOM" });
  static ITEM_MYSTIC_ROBE_TOP = Object.assign(new ItemMapping(), { __enumName: "ITEM_MYSTIC_ROBE_TOP" });
  static ITEM_SHATTERED_RELICS_MYSTIC_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_SHATTERED_RELICS_MYSTIC_ORNAMENT_KIT" });
  static ITEM_CANNON_BARRELS = Object.assign(new ItemMapping(), { __enumName: "ITEM_CANNON_BARRELS" });
  static ITEM_CANNON_BASE = Object.assign(new ItemMapping(), { __enumName: "ITEM_CANNON_BASE" });
  static ITEM_CANNON_FURNACE = Object.assign(new ItemMapping(), { __enumName: "ITEM_CANNON_FURNACE" });
  static ITEM_CANNON_STAND = Object.assign(new ItemMapping(), { __enumName: "ITEM_CANNON_STAND" });
  static ITEM_SHATTERED_CANNON_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_SHATTERED_CANNON_ORNAMENT_KIT" });
  static ITEM_ELDER_MAUL = Object.assign(new ItemMapping(), { __enumName: "ITEM_ELDER_MAUL" });
  static ITEM_HEAVY_BALLISTA = Object.assign(new ItemMapping(), { __enumName: "ITEM_HEAVY_BALLISTA" });
  static ITEM_ELDER_CHAOS_HOOD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ELDER_CHAOS_HOOD" });
  static ITEM_ELDER_CHAOS_TOP = Object.assign(new ItemMapping(), { __enumName: "ITEM_ELDER_CHAOS_TOP" });
  static ITEM_ELDER_CHAOS_ROBE = Object.assign(new ItemMapping(), { __enumName: "ITEM_ELDER_CHAOS_ROBE" });
  static ITEM_TRAILBLAZER_RELOADED_BLOWPIPE_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRAILBLAZER_RELOADED_BLOWPIPE_ORNAMENT_KIT" });
  static ITEM_DINHS_BULWARK = Object.assign(new ItemMapping(), { __enumName: "ITEM_DINHS_BULWARK" });
  static ITEM_TRAILBLAZER_RELOADED_BULWARK_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRAILBLAZER_RELOADED_BULWARK_ORNAMENT_KIT" });
  static ITEM_ECHO_AHRIMS_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_ECHO_AHRIMS_ORNAMENT_KIT" });
  static ITEM_VIRTUS_MASK = Object.assign(new ItemMapping(), { __enumName: "ITEM_VIRTUS_MASK" });
  static ITEM_VIRTUS_ROBE_TOP = Object.assign(new ItemMapping(), { __enumName: "ITEM_VIRTUS_ROBE_TOP" });
  static ITEM_VIRTUS_ROBE_BOTTOM = Object.assign(new ItemMapping(), { __enumName: "ITEM_VIRTUS_ROBE_BOTTOM" });
  static ITEM_ECHO_VIRTUS_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_ECHO_VIRTUS_ORNAMENT_KIT" });
  static ITEM_ECHO_VENATOR_BOW_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_ECHO_VENATOR_BOW_ORNAMENT_KIT" });
  static ITEM_DEMONIC_PACTS_TRIDENT_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DEMONIC_PACTS_TRIDENT_ORNAMENT_KIT" });
  static ITEM_SOULREAPER_AXE = Object.assign(new ItemMapping(), { __enumName: "ITEM_SOULREAPER_AXE" });
  static ITEM_DEMONIC_PACTS_AXE_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DEMONIC_PACTS_AXE_ORNAMENT_KIT" });
  static ITEM_DEMONIC_STAFF_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_DEMONIC_STAFF_KIT" });
  static ITEM_ENSOULED_GOBLIN_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_GOBLIN_HEAD" });
  static ITEM_ENSOULED_MONKEY_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_MONKEY_HEAD" });
  static ITEM_ENSOULED_IMP_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_IMP_HEAD" });
  static ITEM_ENSOULED_MINOTAUR_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_MINOTAUR_HEAD" });
  static ITEM_ENSOULED_SCORPION_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_SCORPION_HEAD" });
  static ITEM_ENSOULED_BEAR_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_BEAR_HEAD" });
  static ITEM_ENSOULED_UNICORN_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_UNICORN_HEAD" });
  static ITEM_ENSOULED_DOG_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_DOG_HEAD" });
  static ITEM_ENSOULED_CHAOS_DRUID_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_CHAOS_DRUID_HEAD" });
  static ITEM_ENSOULED_GIANT_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_GIANT_HEAD" });
  static ITEM_ENSOULED_OGRE_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_OGRE_HEAD" });
  static ITEM_ENSOULED_ELF_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_ELF_HEAD" });
  static ITEM_ENSOULED_TROLL_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_TROLL_HEAD" });
  static ITEM_ENSOULED_HORROR_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_HORROR_HEAD" });
  static ITEM_ENSOULED_KALPHITE_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_KALPHITE_HEAD" });
  static ITEM_ENSOULED_DAGANNOTH_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_DAGANNOTH_HEAD" });
  static ITEM_ENSOULED_BLOODVELD_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_BLOODVELD_HEAD" });
  static ITEM_ENSOULED_TZHAAR_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_TZHAAR_HEAD" });
  static ITEM_ENSOULED_DEMON_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_DEMON_HEAD" });
  static ITEM_ENSOULED_HELLHOUND_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_HELLHOUND_HEAD" });
  static ITEM_ENSOULED_AVIANSIE_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_AVIANSIE_HEAD" });
  static ITEM_ENSOULED_ABYSSAL_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_ABYSSAL_HEAD" });
  static ITEM_ENSOULED_DRAGON_HEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ENSOULED_DRAGON_HEAD" });
  static ITEM_BERSERKER_RING = Object.assign(new ItemMapping(), { __enumName: "ITEM_BERSERKER_RING" });
  static ITEM_SEERS_RING = Object.assign(new ItemMapping(), { __enumName: "ITEM_SEERS_RING" });
  static ITEM_WARRIOR_RING = Object.assign(new ItemMapping(), { __enumName: "ITEM_WARRIOR_RING" });
  static ITEM_ARCHERS_RING = Object.assign(new ItemMapping(), { __enumName: "ITEM_ARCHERS_RING" });
  static ITEM_TREASONOUS_RING = Object.assign(new ItemMapping(), { __enumName: "ITEM_TREASONOUS_RING" });
  static ITEM_TYRANNICAL_RING = Object.assign(new ItemMapping(), { __enumName: "ITEM_TYRANNICAL_RING" });
  static ITEM_RING_OF_THE_GODS = Object.assign(new ItemMapping(), { __enumName: "ITEM_RING_OF_THE_GODS" });
  static ITEM_RING_OF_SUFFERING = Object.assign(new ItemMapping(), { __enumName: "ITEM_RING_OF_SUFFERING" });
  static ITEM_GRANITE_RING = Object.assign(new ItemMapping(), { __enumName: "ITEM_GRANITE_RING" });
  static ITEM_GRANITE_MAUL = Object.assign(new ItemMapping(), { __enumName: "ITEM_GRANITE_MAUL" });
  static ITEM_MAGIC_SHORTBOW = Object.assign(new ItemMapping(), { __enumName: "ITEM_MAGIC_SHORTBOW" });
  static ITEM_MAGIC_SHORTBOW_SCROLL = Object.assign(new ItemMapping(), { __enumName: "ITEM_MAGIC_SHORTBOW_SCROLL" });
  static ITEM_SARADOMINS_BLESSED_SWORD = Object.assign(new ItemMapping(), { __enumName: "ITEM_SARADOMINS_BLESSED_SWORD" });
  static ITEM_ABYSSAL_DAGGER = Object.assign(new ItemMapping(), { __enumName: "ITEM_ABYSSAL_DAGGER" });
  static ITEM_DRAGON_LONGSWORD = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_LONGSWORD" });
  static ITEM_DRAGON_MACE = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_MACE" });
  static ITEM_RING_OF_WEALTH = Object.assign(new ItemMapping(), { __enumName: "ITEM_RING_OF_WEALTH" });
  static ITEM_RING_OF_WEALTH_SCROLL = Object.assign(new ItemMapping(), { __enumName: "ITEM_RING_OF_WEALTH_SCROLL" });
  static ITEM_AMULET_OF_GLORY = Object.assign(new ItemMapping(), { __enumName: "ITEM_AMULET_OF_GLORY" });
  static ITEM_AMULET_OF_GLORY_T = Object.assign(new ItemMapping(), { __enumName: "ITEM_AMULET_OF_GLORY_T" });
  static ITEM_SKILLS_NECKLACE = Object.assign(new ItemMapping(), { __enumName: "ITEM_SKILLS_NECKLACE" });
  static ITEM_RING_OF_DUELING = Object.assign(new ItemMapping(), { __enumName: "ITEM_RING_OF_DUELING" });
  static ITEM_GAMES_NECKLACE = Object.assign(new ItemMapping(), { __enumName: "ITEM_GAMES_NECKLACE" });
  static ITEM_RING_OF_THE_ELEMENTS = Object.assign(new ItemMapping(), { __enumName: "ITEM_RING_OF_THE_ELEMENTS" });
  static ITEM_ABYSSAL_WHIP = Object.assign(new ItemMapping(), { __enumName: "ITEM_ABYSSAL_WHIP" });
  static ITEM_KRAKEN_TENTACLE = Object.assign(new ItemMapping(), { __enumName: "ITEM_KRAKEN_TENTACLE" });
  static ITEM_TRIDENT_OF_THE_SEAS = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRIDENT_OF_THE_SEAS" });
  static ITEM_TRIDENT_OF_THE_SEAS_FULL = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRIDENT_OF_THE_SEAS_FULL" });
  static ITEM_TRIDENT_OF_THE_SEAS_E = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRIDENT_OF_THE_SEAS_E" });
  static ITEM_TRIDENT_OF_THE_SWAMP = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRIDENT_OF_THE_SWAMP" });
  static ITEM_TRIDENT_OF_THE_SWAMP_E = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRIDENT_OF_THE_SWAMP_E" });
  static ITEM_TOXIC_BLOWPIPE = Object.assign(new ItemMapping(), { __enumName: "ITEM_TOXIC_BLOWPIPE" });
  static ITEM_TOXIC_STAFF_OFF_THE_DEAD = Object.assign(new ItemMapping(), { __enumName: "ITEM_TOXIC_STAFF_OFF_THE_DEAD" });
  static ITEM_SERPENTINE_HELM = Object.assign(new ItemMapping(), { __enumName: "ITEM_SERPENTINE_HELM" });
  static ITEM_DRAGONFIRE_SHIELD = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGONFIRE_SHIELD" });
  static ITEM_DRAGONFIRE_WARD = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGONFIRE_WARD" });
  static ITEM_ANCIENT_WYVERN_SHIELD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ANCIENT_WYVERN_SHIELD" });
  static ITEM_SANGUINESTI_STAFF = Object.assign(new ItemMapping(), { __enumName: "ITEM_SANGUINESTI_STAFF" });
  static ITEM_SCYTHE_OF_VITUR = Object.assign(new ItemMapping(), { __enumName: "ITEM_SCYTHE_OF_VITUR" });
  static ITEM_TOME_OF_FIRE = Object.assign(new ItemMapping(), { __enumName: "ITEM_TOME_OF_FIRE" });
  static ITEM_TOME_OF_WATER = Object.assign(new ItemMapping(), { __enumName: "ITEM_TOME_OF_WATER" });
  static ITEM_TOME_OF_EARTH = Object.assign(new ItemMapping(), { __enumName: "ITEM_TOME_OF_EARTH" });
  static ITEM_CRAWS_BOW = Object.assign(new ItemMapping(), { __enumName: "ITEM_CRAWS_BOW" });
  static ITEM_VIGGORAS_CHAINMACE = Object.assign(new ItemMapping(), { __enumName: "ITEM_VIGGORAS_CHAINMACE" });
  static ITEM_THAMMARONS_SCEPTRE = Object.assign(new ItemMapping(), { __enumName: "ITEM_THAMMARONS_SCEPTRE" });
  static ITEM_WEBWEAVER_BOW = Object.assign(new ItemMapping(), { __enumName: "ITEM_WEBWEAVER_BOW" });
  static ITEM_URSINE_CHAINMACE = Object.assign(new ItemMapping(), { __enumName: "ITEM_URSINE_CHAINMACE" });
  static ITEM_ACCURSED_SCEPTRE = Object.assign(new ItemMapping(), { __enumName: "ITEM_ACCURSED_SCEPTRE" });
  static ITEM_ACCURSED_SCEPTRE_A = Object.assign(new ItemMapping(), { __enumName: "ITEM_ACCURSED_SCEPTRE_A" });
  static ITEM_BRYOPHYTAS_STAFF = Object.assign(new ItemMapping(), { __enumName: "ITEM_BRYOPHYTAS_STAFF" });
  static ITEM_RING_OF_ENDURANCE = Object.assign(new ItemMapping(), { __enumName: "ITEM_RING_OF_ENDURANCE" });
  static ITEM_TUMEKENS_SHADOW = Object.assign(new ItemMapping(), { __enumName: "ITEM_TUMEKENS_SHADOW" });
  static ITEM_PHARAOHS_SCEPTRE = Object.assign(new ItemMapping(), { __enumName: "ITEM_PHARAOHS_SCEPTRE" });
  static ITEM_VENATOR_BOW = Object.assign(new ItemMapping(), { __enumName: "ITEM_VENATOR_BOW" });
  static ITEM_TONALZTICS_OF_RALOS = Object.assign(new ItemMapping(), { __enumName: "ITEM_TONALZTICS_OF_RALOS" });
  static ITEM_GUARDIAN_BOOTS = Object.assign(new ItemMapping(), { __enumName: "ITEM_GUARDIAN_BOOTS" });
  static ITEM_EYE_OF_AYAK = Object.assign(new ItemMapping(), { __enumName: "ITEM_EYE_OF_AYAK" });
  static ITEM_OBLIGATOR = Object.assign(new ItemMapping(), { __enumName: "ITEM_OBLIGATOR" });
  static ITEM_ZORYAS_TOME = Object.assign(new ItemMapping(), { __enumName: "ITEM_ZORYAS_TOME" });
  static ITEM_BLUE_MOON_HELM = Object.assign(new ItemMapping(), { __enumName: "ITEM_BLUE_MOON_HELM" });
  static ITEM_BLUE_MOON_CHESTPLATE = Object.assign(new ItemMapping(), { __enumName: "ITEM_BLUE_MOON_CHESTPLATE" });
  static ITEM_BLUE_MOON_TASSETS = Object.assign(new ItemMapping(), { __enumName: "ITEM_BLUE_MOON_TASSETS" });
  static ITEM_ECLIPSE_MOON_HELM = Object.assign(new ItemMapping(), { __enumName: "ITEM_ECLIPSE_MOON_HELM" });
  static ITEM_ECLIPSE_MOON_CHESTPLATE = Object.assign(new ItemMapping(), { __enumName: "ITEM_ECLIPSE_MOON_CHESTPLATE" });
  static ITEM_ECLIPSE_MOON_TASSETS = Object.assign(new ItemMapping(), { __enumName: "ITEM_ECLIPSE_MOON_TASSETS" });
  static ITEM_BLOOD_MOON_HELM = Object.assign(new ItemMapping(), { __enumName: "ITEM_BLOOD_MOON_HELM" });
  static ITEM_BLOOD_MOON_CHESTPLATE = Object.assign(new ItemMapping(), { __enumName: "ITEM_BLOOD_MOON_CHESTPLATE" });
  static ITEM_BLOOD_MOON_TASSETS = Object.assign(new ItemMapping(), { __enumName: "ITEM_BLOOD_MOON_TASSETS" });
  static ITEM_ELIDINIS_WARD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ELIDINIS_WARD" });
  static ITEM_OSMUMTENS_FANG = Object.assign(new ItemMapping(), { __enumName: "ITEM_OSMUMTENS_FANG" });
  static ITEM_INFINITY_TOP = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFINITY_TOP" });
  static ITEM_INFINITY_TOP_LIGHT_COLOUR_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFINITY_TOP_LIGHT_COLOUR_KIT" });
  static ITEM_INFINITY_TOP_DARK_COLOUR_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFINITY_TOP_DARK_COLOUR_KIT" });
  static ITEM_INFINITY_BOTTOMS = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFINITY_BOTTOMS" });
  static ITEM_INFINITY_BOTTOMS_LIGHT_COLOUR_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFINITY_BOTTOMS_LIGHT_COLOUR_KIT" });
  static ITEM_INFINITY_BOTTOMS_DARK_COLOUR_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFINITY_BOTTOMS_DARK_COLOUR_KIT" });
  static ITEM_INFINITY_HAT = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFINITY_HAT" });
  static ITEM_INFINITY_HAT_LIGHT_COLOUR_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFINITY_HAT_LIGHT_COLOUR_KIT" });
  static ITEM_INFINITY_HAT_DARK_COLOUR_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_INFINITY_HAT_DARK_COLOUR_KIT" });
  static ITEM_DARK_BOW = Object.assign(new ItemMapping(), { __enumName: "ITEM_DARK_BOW" });
  static ITEM_ODIUM_WARD = Object.assign(new ItemMapping(), { __enumName: "ITEM_ODIUM_WARD" });
  static ITEM_MALEDICTION_WARD = Object.assign(new ItemMapping(), { __enumName: "ITEM_MALEDICTION_WARD" });
  static ITEM_STEAM_BATTLESTAFF = Object.assign(new ItemMapping(), { __enumName: "ITEM_STEAM_BATTLESTAFF" });
  static ITEM_LAVA_BATTLESTAFF = Object.assign(new ItemMapping(), { __enumName: "ITEM_LAVA_BATTLESTAFF" });
  static ITEM_TZHAAR_KET_OM = Object.assign(new ItemMapping(), { __enumName: "ITEM_TZHAAR_KET_OM" });
  static ITEM_TZHAAR_KET_OM_ORNAMENT_KIT = Object.assign(new ItemMapping(), { __enumName: "ITEM_TZHAAR_KET_OM_ORNAMENT_KIT" });
  static ITEM_DRAGON_HUNTER_CROSSBOW = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGON_HUNTER_CROSSBOW" });
  static ITEM_VOIDWAKER = Object.assign(new ItemMapping(), { __enumName: "ITEM_VOIDWAKER" });
  static ITEM_AMULET_OF_RANCOUR = Object.assign(new ItemMapping(), { __enumName: "ITEM_AMULET_OF_RANCOUR" });
  static ITEM_BLACK_MASK = Object.assign(new ItemMapping(), { __enumName: "ITEM_BLACK_MASK" });
  static ITEM_HYDRA_LEATHER = Object.assign(new ItemMapping(), { __enumName: "ITEM_HYDRA_LEATHER" });
  static ITEM_HYDRA_TAIL = Object.assign(new ItemMapping(), { __enumName: "ITEM_HYDRA_TAIL" });
  static ITEM_DRAGONBONE_NECKLACE = Object.assign(new ItemMapping(), { __enumName: "ITEM_DRAGONBONE_NECKLACE" });
  static ITEM_BOTTOMLESS_COMPOST_BUCKET = Object.assign(new ItemMapping(), { __enumName: "ITEM_BOTTOMLESS_COMPOST_BUCKET" });
  static ITEM_BASILISK_JAW = Object.assign(new ItemMapping(), { __enumName: "ITEM_BASILISK_JAW" });
  static ITEM_HELM_OF_NEITIZNOT = Object.assign(new ItemMapping(), { __enumName: "ITEM_HELM_OF_NEITIZNOT" });
  static ITEM_TWISTED_HORNS = Object.assign(new ItemMapping(), { __enumName: "ITEM_TWISTED_HORNS" });
  static ITEM_DEMONIC_QUILL = Object.assign(new ItemMapping(), { __enumName: "ITEM_DEMONIC_QUILL" });
  static ITEM_ELDRITCH_ORB = Object.assign(new ItemMapping(), { __enumName: "ITEM_ELDRITCH_ORB" });
  static ITEM_HARMONISED_ORB = Object.assign(new ItemMapping(), { __enumName: "ITEM_HARMONISED_ORB" });
  static ITEM_VOLATILE_ORB = Object.assign(new ItemMapping(), { __enumName: "ITEM_VOLATILE_ORB" });
  static ITEM_NIGHTMARE_STAFF = Object.assign(new ItemMapping(), { __enumName: "ITEM_NIGHTMARE_STAFF" });
  static ITEM_GHRAZI_RAPIER = Object.assign(new ItemMapping(), { __enumName: "ITEM_GHRAZI_RAPIER" });
  static ITEM_MASTER_SCROLL_BOOK = Object.assign(new ItemMapping(), { __enumName: "ITEM_MASTER_SCROLL_BOOK" });
  static ITEM_ARCANE_SIGIL = Object.assign(new ItemMapping(), { __enumName: "ITEM_ARCANE_SIGIL" });
  static ITEM_TORMENTED_SYNAPSE = Object.assign(new ItemMapping(), { __enumName: "ITEM_TORMENTED_SYNAPSE" });
  static ITEM_AVERNIC_TREADS = Object.assign(new ItemMapping(), { __enumName: "ITEM_AVERNIC_TREADS" });
  static ITEM_PRIMORDIAL_BOOTS = Object.assign(new ItemMapping(), { __enumName: "ITEM_PRIMORDIAL_BOOTS" });
  static ITEM_PEGASIAN_BOOTS = Object.assign(new ItemMapping(), { __enumName: "ITEM_PEGASIAN_BOOTS" });
  static ITEM_ETERNAL_BOOTS = Object.assign(new ItemMapping(), { __enumName: "ITEM_ETERNAL_BOOTS" });
  static ITEM_TROUVER_PARCHMENT = Object.assign(new ItemMapping(), { __enumName: "ITEM_TROUVER_PARCHMENT" });
  static ITEM_TROUVER_PARCHMENT_REFUND_LARGE = Object.assign(new ItemMapping(), { __enumName: "ITEM_TROUVER_PARCHMENT_REFUND_LARGE" });
  static ITEM_TROUVER_PARCHMENT_REFUND_SMALL = Object.assign(new ItemMapping(), { __enumName: "ITEM_TROUVER_PARCHMENT_REFUND_SMALL" });
  static ITEM_CRYSTAL_TOOL_SEED = Object.assign(new ItemMapping(), { __enumName: "ITEM_CRYSTAL_TOOL_SEED" });
  static ITEM_CRYSTAL_AXE = Object.assign(new ItemMapping(), { __enumName: "ITEM_CRYSTAL_AXE" });
  static ITEM_CRYSTAL_FELLING_AXE = Object.assign(new ItemMapping(), { __enumName: "ITEM_CRYSTAL_FELLING_AXE" });
  static ITEM_CRYSTAL_HARPOON = Object.assign(new ItemMapping(), { __enumName: "ITEM_CRYSTAL_HARPOON" });
  static ITEM_CRYSTAL_PICKAXE = Object.assign(new ItemMapping(), { __enumName: "ITEM_CRYSTAL_PICKAXE" });
  static ITEM_BLADE_OF_SAELDOR = Object.assign(new ItemMapping(), { __enumName: "ITEM_BLADE_OF_SAELDOR" });
  static ITEM_CRYSTAL_BOW = Object.assign(new ItemMapping(), { __enumName: "ITEM_CRYSTAL_BOW" });
  static ITEM_CRYSTAL_HALBERD = Object.assign(new ItemMapping(), { __enumName: "ITEM_CRYSTAL_HALBERD" });
  static ITEM_CRYSTAL_SHIELD = Object.assign(new ItemMapping(), { __enumName: "ITEM_CRYSTAL_SHIELD" });
  static ITEM_CRYSTAL_HELMET = Object.assign(new ItemMapping(), { __enumName: "ITEM_CRYSTAL_HELMET" });
  static ITEM_CRYSTAL_LEGS = Object.assign(new ItemMapping(), { __enumName: "ITEM_CRYSTAL_LEGS" });
  static ITEM_CRYSTAL_BODY = Object.assign(new ItemMapping(), { __enumName: "ITEM_CRYSTAL_BODY" });
  static ITEM_BOW_OF_FAERDHINEN = Object.assign(new ItemMapping(), { __enumName: "ITEM_BOW_OF_FAERDHINEN" });
  static ITEM_BIRD_NEST = Object.assign(new ItemMapping(), { __enumName: "ITEM_BIRD_NEST" });
  static ITEM_ANCESTRAL_HAT = Object.assign(new ItemMapping(), { __enumName: "ITEM_ANCESTRAL_HAT" });
  static ITEM_ANCESTRAL_ROBE_TOP = Object.assign(new ItemMapping(), { __enumName: "ITEM_ANCESTRAL_ROBE_TOP" });
  static ITEM_ANCESTRAL_ROBE_BOTTOM = Object.assign(new ItemMapping(), { __enumName: "ITEM_ANCESTRAL_ROBE_BOTTOM" });
  static ITEM_TORVA_FULL_HELM = Object.assign(new ItemMapping(), { __enumName: "ITEM_TORVA_FULL_HELM" });
  static ITEM_TORVA_PLATEBODY = Object.assign(new ItemMapping(), { __enumName: "ITEM_TORVA_PLATEBODY" });
  static ITEM_TORVA_PLATELEGS = Object.assign(new ItemMapping(), { __enumName: "ITEM_TORVA_PLATELEGS" });
  static ITEM_OATHPLATE_HELM = Object.assign(new ItemMapping(), { __enumName: "ITEM_OATHPLATE_HELM" });
  static ITEM_OATHPLATE_BODY = Object.assign(new ItemMapping(), { __enumName: "ITEM_OATHPLATE_BODY" });
  static ITEM_OATHPLATE_LEGS = Object.assign(new ItemMapping(), { __enumName: "ITEM_OATHPLATE_LEGS" });
  static ITEM_MARK_OF_GRACE = Object.assign(new ItemMapping(), { __enumName: "ITEM_MARK_OF_GRACE" });
  static ITEM_GRACEFUL_HOOD = Object.assign(new ItemMapping(), { __enumName: "ITEM_GRACEFUL_HOOD" });
  static ITEM_GRACEFUL_TOP = Object.assign(new ItemMapping(), { __enumName: "ITEM_GRACEFUL_TOP" });
  static ITEM_GRACEFUL_LEGS = Object.assign(new ItemMapping(), { __enumName: "ITEM_GRACEFUL_LEGS" });
  static ITEM_GRACEFUL_GLOVES = Object.assign(new ItemMapping(), { __enumName: "ITEM_GRACEFUL_GLOVES" });
  static ITEM_GRACEFUL_BOOTS = Object.assign(new ItemMapping(), { __enumName: "ITEM_GRACEFUL_BOOTS" });
  static ITEM_GRACEFUL_CAPE = Object.assign(new ItemMapping(), { __enumName: "ITEM_GRACEFUL_CAPE" });
  static ITEM_TRAILBLAZER_GRACEFUL_HOOD = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRAILBLAZER_GRACEFUL_HOOD" });
  static ITEM_TRAILBLAZER_GRACEFUL_TOP = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRAILBLAZER_GRACEFUL_TOP" });
  static ITEM_TRAILBLAZER_GRACEFUL_LEGS = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRAILBLAZER_GRACEFUL_LEGS" });
  static ITEM_TRAILBLAZER_GRACEFUL_GLOVES = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRAILBLAZER_GRACEFUL_GLOVES" });
  static ITEM_TRAILBLAZER_GRACEFUL_BOOTS = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRAILBLAZER_GRACEFUL_BOOTS" });
  static ITEM_TRAILBLAZER_GRACEFUL_CAPE = Object.assign(new ItemMapping(), { __enumName: "ITEM_TRAILBLAZER_GRACEFUL_CAPE" });
  static ITEM_GOLDEN_NUGGET = Object.assign(new ItemMapping(), { __enumName: "ITEM_GOLDEN_NUGGET" });
  static ITEM_PROSPECTOR_HELMET = Object.assign(new ItemMapping(), { __enumName: "ITEM_PROSPECTOR_HELMET" });
  static ITEM_PROSPECTOR_JACKET = Object.assign(new ItemMapping(), { __enumName: "ITEM_PROSPECTOR_JACKET" });
  static ITEM_PROSPECTOR_LEGS = Object.assign(new ItemMapping(), { __enumName: "ITEM_PROSPECTOR_LEGS" });
  static ITEM_PROSPECTOR_BOOTS = Object.assign(new ItemMapping(), { __enumName: "ITEM_PROSPECTOR_BOOTS" });
  static ITEM_UNIDENTIFIED_MINERALS = Object.assign(new ItemMapping(), { __enumName: "ITEM_UNIDENTIFIED_MINERALS" });
  static ITEM_TATTERED_PAGE = Object.assign(new ItemMapping(), { __enumName: "ITEM_TATTERED_PAGE" });
  static ITEM_LONG_BONE = Object.assign(new ItemMapping(), { __enumName: "ITEM_LONG_BONE" });
  static ITEM_CURVED_BONE = Object.assign(new ItemMapping(), { __enumName: "ITEM_CURVED_BONE" });
  static ITEM_PERFECT_SHELL = Object.assign(new ItemMapping(), { __enumName: "ITEM_PERFECT_SHELL" });
  static ITEM_PERFECT_SNAIL_SHELL = Object.assign(new ItemMapping(), { __enumName: "ITEM_PERFECT_SNAIL_SHELL" });
  static ITEM_SNAIL_SHELL = Object.assign(new ItemMapping(), { __enumName: "ITEM_SNAIL_SHELL" });
  static ITEM_TORTOISE_SHELL = Object.assign(new ItemMapping(), { __enumName: "ITEM_TORTOISE_SHELL" });
  static ITEM_ARAXYTE_FANG = Object.assign(new ItemMapping(), { __enumName: "ITEM_ARAXYTE_FANG" });
  static ITEM_ELDER_VENATOR_FANG = Object.assign(new ItemMapping(), { __enumName: "ITEM_ELDER_VENATOR_FANG" });
  name() { return this.__enumName; }
  static values() { return [ItemMapping.ITEM_AHRIMS_HOOD, ItemMapping.ITEM_AHRIMS_HOOD_0, ItemMapping.ITEM_AHRIMS_ROBETOP, ItemMapping.ITEM_AHRIMS_ROBETOP_0, ItemMapping.ITEM_AHRIMS_ROBEBOTTOM, ItemMapping.ITEM_AHRIMS_ROBEBOTTOM_0, ItemMapping.ITEM_AHRIMS_STAFF, ItemMapping.ITEM_AHRIMS_STAFF_0, ItemMapping.ITEM_ECHO_AHRIMS_HOOD, ItemMapping.ITEM_ECHO_AHRIMS_ROBETOP, ItemMapping.ITEM_ECHO_AHRIMS_ROBEBOTTOM, ItemMapping.ITEM_ECHO_AHRIMS_STAFF, ItemMapping.ITEM_KARILS_COIF, ItemMapping.ITEM_KARILS_LEATHERTOP, ItemMapping.ITEM_KARILS_LEATHERSKIRT, ItemMapping.ITEM_KARILS_CROSSBOW, ItemMapping.ITEM_DHAROKS_HELM, ItemMapping.ITEM_DHAROKS_PLATEBODY, ItemMapping.ITEM_DHAROKS_PLATELEGS, ItemMapping.ITEM_DHAROKS_GREATEAXE, ItemMapping.ITEM_GUTHANS_HELM, ItemMapping.ITEM_GUTHANS_PLATEBODY, ItemMapping.ITEM_GUTHANS_CHAINSKIRT, ItemMapping.ITEM_GUTHANS_WARSPEAR, ItemMapping.ITEM_TORAGS_HELM, ItemMapping.ITEM_TORAGS_PLATEBODY, ItemMapping.ITEM_TORAGS_PLATELEGS, ItemMapping.ITEM_TORAGS_HAMMERS, ItemMapping.ITEM_VERACS_HELM, ItemMapping.ITEM_VERACS_BRASSARD, ItemMapping.ITEM_VERACS_PLATESKIRT, ItemMapping.ITEM_VERACS_FLAIL, ItemMapping.ITEM_DRAGON_2H_SWORD, ItemMapping.ITEM_DRAGON_BATTLEAXE, ItemMapping.ITEM_DRAGON_CLAWS, ItemMapping.ITEM_DRAGON_CROSSBOW, ItemMapping.ITEM_DRAGON_DAGGER, ItemMapping.ITEM_DRAGON_DAGGER_P, ItemMapping.ITEM_DRAGON_DAGGER_P_, ItemMapping.ITEM_DRAGON_DAGGER_P__, ItemMapping.ITEM_DRAGON_HALBERD, ItemMapping.ITEM_DRAGON_SCIMITAR, ItemMapping.ITEM_DRAGON_SCIMITAR_ORNAMENT_KIT, ItemMapping.ITEM_DRAGON_SPEAR, ItemMapping.ITEM_DRAGON_SPEAR_P, ItemMapping.ITEM_DRAGON_SPEAR_P_, ItemMapping.ITEM_DRAGON_SPEAR_P__, ItemMapping.ITEM_DRAGON_SWORD, ItemMapping.ITEM_DRAGON_WARHAMMER, ItemMapping.ITEM_DRAGON_DEFENDER, ItemMapping.ITEM_DRAGON_PICKAXE, ItemMapping.ITEM_DRAGON_PICKAXE_OR, ItemMapping.ITEM_DRAGON_AXE, ItemMapping.ITEM_DRAGON_HARPOON, ItemMapping.ITEM_INFERNAL_PICKAXE_OR, ItemMapping.ITEM_INFERNAL_PICKAXE_OR_UNCHARGED, ItemMapping.ITEM_INFERNAL_AXE_OR, ItemMapping.ITEM_INFERNAL_AXE_OR_UNCHARGED, ItemMapping.ITEM_INFERNAL_HARPOON_OR, ItemMapping.ITEM_INFERNAL_HARPOON_OR_UNCHARGED, ItemMapping.ITEM_TRAILBLAZER_TOOL_ORNAMENT_KIT, ItemMapping.ITEM_DRAGON_KITESHIELD, ItemMapping.ITEM_DRAGON_KITESHIELD_ORNAMENT_KIT, ItemMapping.ITEM_DRAGON_FULL_HELM, ItemMapping.ITEM_DRAGON_FULL_HELM_ORNAMENT_KIT, ItemMapping.ITEM_DRAGON_MED_HELM, ItemMapping.ITEM_DRAGON_CHAINBODY, ItemMapping.ITEM_DRAGON_CHAINBODY_ORNAMENT_KIT, ItemMapping.ITEM_DRAGON_PLATEBODY, ItemMapping.ITEM_DRAGON_PLATEBODY_ORNAMENT_KIT, ItemMapping.ITEM_DRAGON_PLATESKIRT, ItemMapping.ITEM_DRAGON_SKIRT_ORNAMENT_KIT, ItemMapping.ITEM_DRAGON_PLATELEGS, ItemMapping.ITEM_DRAGON_LEGS_ORNAMENT_KIT, ItemMapping.ITEM_DRAGON_SQ_SHIELD, ItemMapping.ITEM_DRAGON_SQ_SHIELD_ORNAMENT_KIT, ItemMapping.ITEM_DRAGON_BOOTS, ItemMapping.ITEM_DRAGON_BOOTS_ORNAMENT_KIT, ItemMapping.ITEM_RUNE_SCIMITAR_GUTHIX, ItemMapping.ITEM_RUNE_SCIMITAR_ORNAMENT_KIT_GUTHIX, ItemMapping.ITEM_RUNE_SCIMITAR_SARADOMIN, ItemMapping.ITEM_RUNE_SCIMITAR_ORNAMENT_KIT_SARADOMIN, ItemMapping.ITEM_RUNE_SCIMITAR_ZAMORAK, ItemMapping.ITEM_RUNE_SCIMITAR_ORNAMENT_KIT_ZAMORAK, ItemMapping.ITEM_RUNE_DEFENDER, ItemMapping.ITEM_RUNE_DEFENDER_ORNAMENT_KIT, ItemMapping.ITEM_RUNE_CROSSBOW, ItemMapping.ITEM_ARMADYL_GODSWORD, ItemMapping.ITEM_ARMADYL_GODSWORD_ORNAMENT_KIT, ItemMapping.ITEM_BANDOS_GODSWORD, ItemMapping.ITEM_BANDOS_GODSWORD_ORNAMENT_KIT, ItemMapping.ITEM_ZAMORAK_GODSWORD, ItemMapping.ITEM_ZAMORAK_GODSWORD_ORNAMENT_KIT, ItemMapping.ITEM_SARADOMIN_GODSWORD, ItemMapping.ITEM_SARADOMIN_GODSWORD_ORNAMENT_KIT, ItemMapping.ITEM_AMULET_OF_TORTURE, ItemMapping.ITEM_TORTURE_ORNAMENT_KIT, ItemMapping.ITEM_NECKLACE_OF_ANGUISH, ItemMapping.ITEM_ANGUISH_ORNAMENT_KIT, ItemMapping.ITEM_OCCULT_NECKLACE, ItemMapping.ITEM_OCCULT_ORNAMENT_KIT, ItemMapping.ITEM_AMULET_OF_FURY, ItemMapping.ITEM_FURY_ORNAMENT_KIT, ItemMapping.ITEM_TORMENTED_BRACELET, ItemMapping.ITEM_TORMENTED_ORNAMENT_KIT, ItemMapping.ITEM_BERSERKER_NECKLACE, ItemMapping.ITEM_BERSERKER_NECKLACE_ORNAMENT_KIT, ItemMapping.ITEM_SHATTERED_RELICS_VARIETY_ORNAMENT_KIT, ItemMapping.ITEM_SHATTERED_RELICS_VOID_ORNAMENT_KIT, ItemMapping.ITEM_MYSTIC_BOOTS, ItemMapping.ITEM_MYSTIC_GLOVES, ItemMapping.ITEM_MYSTIC_HAT, ItemMapping.ITEM_MYSTIC_ROBE_BOTTOM, ItemMapping.ITEM_MYSTIC_ROBE_TOP, ItemMapping.ITEM_SHATTERED_RELICS_MYSTIC_ORNAMENT_KIT, ItemMapping.ITEM_CANNON_BARRELS, ItemMapping.ITEM_CANNON_BASE, ItemMapping.ITEM_CANNON_FURNACE, ItemMapping.ITEM_CANNON_STAND, ItemMapping.ITEM_SHATTERED_CANNON_ORNAMENT_KIT, ItemMapping.ITEM_ELDER_MAUL, ItemMapping.ITEM_HEAVY_BALLISTA, ItemMapping.ITEM_ELDER_CHAOS_HOOD, ItemMapping.ITEM_ELDER_CHAOS_TOP, ItemMapping.ITEM_ELDER_CHAOS_ROBE, ItemMapping.ITEM_TRAILBLAZER_RELOADED_BLOWPIPE_ORNAMENT_KIT, ItemMapping.ITEM_DINHS_BULWARK, ItemMapping.ITEM_TRAILBLAZER_RELOADED_BULWARK_ORNAMENT_KIT, ItemMapping.ITEM_ECHO_AHRIMS_ORNAMENT_KIT, ItemMapping.ITEM_VIRTUS_MASK, ItemMapping.ITEM_VIRTUS_ROBE_TOP, ItemMapping.ITEM_VIRTUS_ROBE_BOTTOM, ItemMapping.ITEM_ECHO_VIRTUS_ORNAMENT_KIT, ItemMapping.ITEM_ECHO_VENATOR_BOW_ORNAMENT_KIT, ItemMapping.ITEM_DEMONIC_PACTS_TRIDENT_ORNAMENT_KIT, ItemMapping.ITEM_SOULREAPER_AXE, ItemMapping.ITEM_DEMONIC_PACTS_AXE_ORNAMENT_KIT, ItemMapping.ITEM_DEMONIC_STAFF_KIT, ItemMapping.ITEM_ENSOULED_GOBLIN_HEAD, ItemMapping.ITEM_ENSOULED_MONKEY_HEAD, ItemMapping.ITEM_ENSOULED_IMP_HEAD, ItemMapping.ITEM_ENSOULED_MINOTAUR_HEAD, ItemMapping.ITEM_ENSOULED_SCORPION_HEAD, ItemMapping.ITEM_ENSOULED_BEAR_HEAD, ItemMapping.ITEM_ENSOULED_UNICORN_HEAD, ItemMapping.ITEM_ENSOULED_DOG_HEAD, ItemMapping.ITEM_ENSOULED_CHAOS_DRUID_HEAD, ItemMapping.ITEM_ENSOULED_GIANT_HEAD, ItemMapping.ITEM_ENSOULED_OGRE_HEAD, ItemMapping.ITEM_ENSOULED_ELF_HEAD, ItemMapping.ITEM_ENSOULED_TROLL_HEAD, ItemMapping.ITEM_ENSOULED_HORROR_HEAD, ItemMapping.ITEM_ENSOULED_KALPHITE_HEAD, ItemMapping.ITEM_ENSOULED_DAGANNOTH_HEAD, ItemMapping.ITEM_ENSOULED_BLOODVELD_HEAD, ItemMapping.ITEM_ENSOULED_TZHAAR_HEAD, ItemMapping.ITEM_ENSOULED_DEMON_HEAD, ItemMapping.ITEM_ENSOULED_HELLHOUND_HEAD, ItemMapping.ITEM_ENSOULED_AVIANSIE_HEAD, ItemMapping.ITEM_ENSOULED_ABYSSAL_HEAD, ItemMapping.ITEM_ENSOULED_DRAGON_HEAD, ItemMapping.ITEM_BERSERKER_RING, ItemMapping.ITEM_SEERS_RING, ItemMapping.ITEM_WARRIOR_RING, ItemMapping.ITEM_ARCHERS_RING, ItemMapping.ITEM_TREASONOUS_RING, ItemMapping.ITEM_TYRANNICAL_RING, ItemMapping.ITEM_RING_OF_THE_GODS, ItemMapping.ITEM_RING_OF_SUFFERING, ItemMapping.ITEM_GRANITE_RING, ItemMapping.ITEM_GRANITE_MAUL, ItemMapping.ITEM_MAGIC_SHORTBOW, ItemMapping.ITEM_MAGIC_SHORTBOW_SCROLL, ItemMapping.ITEM_SARADOMINS_BLESSED_SWORD, ItemMapping.ITEM_ABYSSAL_DAGGER, ItemMapping.ITEM_DRAGON_LONGSWORD, ItemMapping.ITEM_DRAGON_MACE, ItemMapping.ITEM_RING_OF_WEALTH, ItemMapping.ITEM_RING_OF_WEALTH_SCROLL, ItemMapping.ITEM_AMULET_OF_GLORY, ItemMapping.ITEM_AMULET_OF_GLORY_T, ItemMapping.ITEM_SKILLS_NECKLACE, ItemMapping.ITEM_RING_OF_DUELING, ItemMapping.ITEM_GAMES_NECKLACE, ItemMapping.ITEM_RING_OF_THE_ELEMENTS, ItemMapping.ITEM_ABYSSAL_WHIP, ItemMapping.ITEM_KRAKEN_TENTACLE, ItemMapping.ITEM_TRIDENT_OF_THE_SEAS, ItemMapping.ITEM_TRIDENT_OF_THE_SEAS_FULL, ItemMapping.ITEM_TRIDENT_OF_THE_SEAS_E, ItemMapping.ITEM_TRIDENT_OF_THE_SWAMP, ItemMapping.ITEM_TRIDENT_OF_THE_SWAMP_E, ItemMapping.ITEM_TOXIC_BLOWPIPE, ItemMapping.ITEM_TOXIC_STAFF_OFF_THE_DEAD, ItemMapping.ITEM_SERPENTINE_HELM, ItemMapping.ITEM_DRAGONFIRE_SHIELD, ItemMapping.ITEM_DRAGONFIRE_WARD, ItemMapping.ITEM_ANCIENT_WYVERN_SHIELD, ItemMapping.ITEM_SANGUINESTI_STAFF, ItemMapping.ITEM_SCYTHE_OF_VITUR, ItemMapping.ITEM_TOME_OF_FIRE, ItemMapping.ITEM_TOME_OF_WATER, ItemMapping.ITEM_TOME_OF_EARTH, ItemMapping.ITEM_CRAWS_BOW, ItemMapping.ITEM_VIGGORAS_CHAINMACE, ItemMapping.ITEM_THAMMARONS_SCEPTRE, ItemMapping.ITEM_WEBWEAVER_BOW, ItemMapping.ITEM_URSINE_CHAINMACE, ItemMapping.ITEM_ACCURSED_SCEPTRE, ItemMapping.ITEM_ACCURSED_SCEPTRE_A, ItemMapping.ITEM_BRYOPHYTAS_STAFF, ItemMapping.ITEM_RING_OF_ENDURANCE, ItemMapping.ITEM_TUMEKENS_SHADOW, ItemMapping.ITEM_PHARAOHS_SCEPTRE, ItemMapping.ITEM_VENATOR_BOW, ItemMapping.ITEM_TONALZTICS_OF_RALOS, ItemMapping.ITEM_GUARDIAN_BOOTS, ItemMapping.ITEM_EYE_OF_AYAK, ItemMapping.ITEM_OBLIGATOR, ItemMapping.ITEM_ZORYAS_TOME, ItemMapping.ITEM_BLUE_MOON_HELM, ItemMapping.ITEM_BLUE_MOON_CHESTPLATE, ItemMapping.ITEM_BLUE_MOON_TASSETS, ItemMapping.ITEM_ECLIPSE_MOON_HELM, ItemMapping.ITEM_ECLIPSE_MOON_CHESTPLATE, ItemMapping.ITEM_ECLIPSE_MOON_TASSETS, ItemMapping.ITEM_BLOOD_MOON_HELM, ItemMapping.ITEM_BLOOD_MOON_CHESTPLATE, ItemMapping.ITEM_BLOOD_MOON_TASSETS, ItemMapping.ITEM_ELIDINIS_WARD, ItemMapping.ITEM_OSMUMTENS_FANG, ItemMapping.ITEM_INFINITY_TOP, ItemMapping.ITEM_INFINITY_TOP_LIGHT_COLOUR_KIT, ItemMapping.ITEM_INFINITY_TOP_DARK_COLOUR_KIT, ItemMapping.ITEM_INFINITY_BOTTOMS, ItemMapping.ITEM_INFINITY_BOTTOMS_LIGHT_COLOUR_KIT, ItemMapping.ITEM_INFINITY_BOTTOMS_DARK_COLOUR_KIT, ItemMapping.ITEM_INFINITY_HAT, ItemMapping.ITEM_INFINITY_HAT_LIGHT_COLOUR_KIT, ItemMapping.ITEM_INFINITY_HAT_DARK_COLOUR_KIT, ItemMapping.ITEM_DARK_BOW, ItemMapping.ITEM_ODIUM_WARD, ItemMapping.ITEM_MALEDICTION_WARD, ItemMapping.ITEM_STEAM_BATTLESTAFF, ItemMapping.ITEM_LAVA_BATTLESTAFF, ItemMapping.ITEM_TZHAAR_KET_OM, ItemMapping.ITEM_TZHAAR_KET_OM_ORNAMENT_KIT, ItemMapping.ITEM_DRAGON_HUNTER_CROSSBOW, ItemMapping.ITEM_VOIDWAKER, ItemMapping.ITEM_AMULET_OF_RANCOUR, ItemMapping.ITEM_BLACK_MASK, ItemMapping.ITEM_HYDRA_LEATHER, ItemMapping.ITEM_HYDRA_TAIL, ItemMapping.ITEM_DRAGONBONE_NECKLACE, ItemMapping.ITEM_BOTTOMLESS_COMPOST_BUCKET, ItemMapping.ITEM_BASILISK_JAW, ItemMapping.ITEM_HELM_OF_NEITIZNOT, ItemMapping.ITEM_TWISTED_HORNS, ItemMapping.ITEM_DEMONIC_QUILL, ItemMapping.ITEM_ELDRITCH_ORB, ItemMapping.ITEM_HARMONISED_ORB, ItemMapping.ITEM_VOLATILE_ORB, ItemMapping.ITEM_NIGHTMARE_STAFF, ItemMapping.ITEM_GHRAZI_RAPIER, ItemMapping.ITEM_MASTER_SCROLL_BOOK, ItemMapping.ITEM_ARCANE_SIGIL, ItemMapping.ITEM_TORMENTED_SYNAPSE, ItemMapping.ITEM_AVERNIC_TREADS, ItemMapping.ITEM_PRIMORDIAL_BOOTS, ItemMapping.ITEM_PEGASIAN_BOOTS, ItemMapping.ITEM_ETERNAL_BOOTS, ItemMapping.ITEM_TROUVER_PARCHMENT, ItemMapping.ITEM_TROUVER_PARCHMENT_REFUND_LARGE, ItemMapping.ITEM_TROUVER_PARCHMENT_REFUND_SMALL, ItemMapping.ITEM_CRYSTAL_TOOL_SEED, ItemMapping.ITEM_CRYSTAL_AXE, ItemMapping.ITEM_CRYSTAL_FELLING_AXE, ItemMapping.ITEM_CRYSTAL_HARPOON, ItemMapping.ITEM_CRYSTAL_PICKAXE, ItemMapping.ITEM_BLADE_OF_SAELDOR, ItemMapping.ITEM_CRYSTAL_BOW, ItemMapping.ITEM_CRYSTAL_HALBERD, ItemMapping.ITEM_CRYSTAL_SHIELD, ItemMapping.ITEM_CRYSTAL_HELMET, ItemMapping.ITEM_CRYSTAL_LEGS, ItemMapping.ITEM_CRYSTAL_BODY, ItemMapping.ITEM_BOW_OF_FAERDHINEN, ItemMapping.ITEM_BIRD_NEST, ItemMapping.ITEM_ANCESTRAL_HAT, ItemMapping.ITEM_ANCESTRAL_ROBE_TOP, ItemMapping.ITEM_ANCESTRAL_ROBE_BOTTOM, ItemMapping.ITEM_TORVA_FULL_HELM, ItemMapping.ITEM_TORVA_PLATEBODY, ItemMapping.ITEM_TORVA_PLATELEGS, ItemMapping.ITEM_OATHPLATE_HELM, ItemMapping.ITEM_OATHPLATE_BODY, ItemMapping.ITEM_OATHPLATE_LEGS, ItemMapping.ITEM_MARK_OF_GRACE, ItemMapping.ITEM_GRACEFUL_HOOD, ItemMapping.ITEM_GRACEFUL_TOP, ItemMapping.ITEM_GRACEFUL_LEGS, ItemMapping.ITEM_GRACEFUL_GLOVES, ItemMapping.ITEM_GRACEFUL_BOOTS, ItemMapping.ITEM_GRACEFUL_CAPE, ItemMapping.ITEM_TRAILBLAZER_GRACEFUL_HOOD, ItemMapping.ITEM_TRAILBLAZER_GRACEFUL_TOP, ItemMapping.ITEM_TRAILBLAZER_GRACEFUL_LEGS, ItemMapping.ITEM_TRAILBLAZER_GRACEFUL_GLOVES, ItemMapping.ITEM_TRAILBLAZER_GRACEFUL_BOOTS, ItemMapping.ITEM_TRAILBLAZER_GRACEFUL_CAPE, ItemMapping.ITEM_GOLDEN_NUGGET, ItemMapping.ITEM_PROSPECTOR_HELMET, ItemMapping.ITEM_PROSPECTOR_JACKET, ItemMapping.ITEM_PROSPECTOR_LEGS, ItemMapping.ITEM_PROSPECTOR_BOOTS, ItemMapping.ITEM_UNIDENTIFIED_MINERALS, ItemMapping.ITEM_TATTERED_PAGE, ItemMapping.ITEM_LONG_BONE, ItemMapping.ITEM_CURVED_BONE, ItemMapping.ITEM_PERFECT_SHELL, ItemMapping.ITEM_PERFECT_SNAIL_SHELL, ItemMapping.ITEM_SNAIL_SHELL, ItemMapping.ITEM_TORTOISE_SHELL, ItemMapping.ITEM_ARAXYTE_FANG, ItemMapping.ITEM_ELDER_VENATOR_FANG]; }

  static MAPPINGS = HashMultimap.create();
  tradeableItem = 0;
  untradableItems = 0;
  quantity;
  includeVariations;

  getTradeableItem() {
    return this.tradeableItem;
  }

  setTradeableItem(v) {
    this.tradeableItem = v;
  }

  getUntradableItems() {
    return this.untradableItems;
  }

  setUntradableItems(v) {
    this.untradableItems = v;
  }

  getQuantity() {
    return this.quantity;
  }

  setQuantity(v) {
    this.quantity = v;
  }

  isIncludeVariations() {
    return this.includeVariations;
  }

  setIncludeVariations(v) {
    this.includeVariations = v;
  }

  static __ctorParams = {
    4: [{ type: "int" }, { type: "boolean" }, { type: "long" }, { type: "int" }],
    3: [{ type: "int" }, { type: "long" }, { type: "int" }],
    2: [{ type: "int" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'boolean' && typeof __args[2] === 'number' && typeof __args[3] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor2(...__args);
    }
  }

  __ctor0(tradeableItem, includeVariations, quantity, untradableItems) {
    (this.tradeableItem = tradeableItem);
    (this.untradableItems = untradableItems);
    (this.quantity = quantity);
    (this.includeVariations = includeVariations);
  }

  __ctor1(tradeableItem, quantity, untradableItems) {
    this.__ctor0(tradeableItem, false, quantity, untradableItems);
  }

  __ctor2(tradeableItem, untradableItems) {
    this.__ctor1(tradeableItem, 1, untradableItems);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemMapping.__clinitDone) return;
    ItemMapping.__clinitDone = true;
    for (const item of values())
    {
      for (const itemId of item.untradableItems)
      {
        if (item.includeVariations)
        {
          for (const variation of ItemVariationMapping.getVariations(ItemVariationMapping.map(itemId)))
          {
            if ((variation != item.tradeableItem))
            {
              ItemMapping.MAPPINGS.put(variation, item);
            }
          }
        }
        else
        {
          ItemMapping.MAPPINGS.put(itemId, item);
        }
      }
    }
  }

  static map(itemId) {
    ItemMapping.__clinit();
    let mapping = ItemMapping.MAPPINGS.get_(itemId);
    if (__isEmpty(mapping))
    {
      return null;
    }
    return mapping;
  }

}

