import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClueScroll } from './ClueScroll.js';
import { NamedObjectClueScroll } from './NamedObjectClueScroll.js';
import { NpcClueScroll } from './NpcClueScroll.js';
import { Preconditions } from '../../../../../../../tools/runtime/com/google/common/base/Preconditions.js';
import { ImmutableList } from '../../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Stream } from '../../../../../../../tools/runtime/java/util/stream/Stream.js';
import { EquipmentInventorySlot } from '../../../../api/EquipmentInventorySlot.js';
import { Item } from '../../../../api/Item.js';
import { NPC } from '../../../../api/NPC.js';
import { Point } from '../../../../api/Point.js';
import { TileObject } from '../../../../api/TileObject.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { ItemVariationMapping } from '../../../game/ItemVariationMapping.js';
import { TITLED_CONTENT_COLOR } from '../ClueScrollOverlay.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { CLICKBOX_BORDER_COLOR } from '../ClueScrollWorldOverlay.js';
import { CLICKBOX_FILL_COLOR } from '../ClueScrollWorldOverlay.js';
import { CLICKBOX_HOVER_BORDER_COLOR } from '../ClueScrollWorldOverlay.js';
import { IMAGE_Z_OFFSET } from '../ClueScrollWorldOverlay.js';
import { AllRequirementsCollection } from './item/AllRequirementsCollection.js';
import { AnyRequirementCollection } from './item/AnyRequirementCollection.js';
import { ItemRequirement } from './item/ItemRequirement.js';
import { ItemRequirements } from './item/ItemRequirements.js';
import { item } from './item/ItemRequirements.js';
import { range } from './item/ItemRequirements.js';
import { any } from './item/ItemRequirements.js';
import { all } from './item/ItemRequirements.js';
import { emptySlot } from './item/ItemRequirements.js';
import { xOfItem } from './item/ItemRequirements.js';
import { SingleItemRequirement } from './item/SingleItemRequirement.js';
import { FontManager } from '../../../ui/FontManager.js';
import { OverlayUtil } from '../../../ui/overlay/OverlayUtil.js';
import { LineComponent } from '../../../ui/overlay/components/LineComponent.js';
import { PanelComponent } from '../../../ui/overlay/components/PanelComponent.js';
import { TitleComponent } from '../../../ui/overlay/components/TitleComponent.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../../tools/runtime/java/lang/System.js';

export class SkillChallengeClue extends ClueScroll {
  static __f_ANY_PICKAXE_done = false;
  static get ANY_PICKAXE() {
    if (!SkillChallengeClue.__f_ANY_PICKAXE_done) { SkillChallengeClue.__f_ANY_PICKAXE_done = true; SkillChallengeClue.__f_ANY_PICKAXE = any("Any Pickaxe", item(ItemID.BRONZE_PICKAXE), item(ItemID.IRON_PICKAXE), item(ItemID.STEEL_PICKAXE), item(ItemID.BLACK_PICKAXE), item(ItemID.MITHRIL_PICKAXE), item(ItemID.ADAMANT_PICKAXE), item(ItemID.RUNE_PICKAXE), item(ItemID.DRAGON_PICKAXE), item(ItemID.DRAGON_PICKAXE_PRETTY), item(ItemID.ZALCANO_PICKAXE), item(ItemID.TRAILBLAZER_PICKAXE_NO_INFERNAL), item(ItemID.TRAILBLAZER_RELOADED_PICKAXE_NO_INFERNAL), item(ItemID.INFERNAL_PICKAXE), item(ItemID.TRAILBLAZER_PICKAXE), item(ItemID.TRAILBLAZER_RELOADED_PICKAXE), item(ItemID.INFERNAL_PICKAXE_EMPTY), item(ItemID.TRAILBLAZER_PICKAXE_EMPTY), item(ItemID.TRAILBLAZER_RELOADED_PICKAXE_EMPTY), item(ItemID.TRAIL_GILDED_PICKAXE), item(ItemID._3A_PICKAXE), item(ItemID.CRYSTAL_PICKAXE), item(ItemID.CRYSTAL_PICKAXE_INACTIVE), item(ItemID.LEAGUE_TRAILBLAZER_PICKAXE)); }
    return SkillChallengeClue.__f_ANY_PICKAXE;
  }
  static set ANY_PICKAXE(v) { SkillChallengeClue.__f_ANY_PICKAXE = v; SkillChallengeClue.__f_ANY_PICKAXE_done = true; }
  static __f_ANY_AXE_done = false;
  static get ANY_AXE() {
    if (!SkillChallengeClue.__f_ANY_AXE_done) { SkillChallengeClue.__f_ANY_AXE_done = true; SkillChallengeClue.__f_ANY_AXE = any("Any Axe", item(ItemID.BRONZE_AXE), item(ItemID.BRONZE_AXE_2H), item(ItemID.IRON_AXE), item(ItemID.IRON_AXE_2H), item(ItemID.STEEL_AXE), item(ItemID.STEEL_AXE_2H), item(ItemID.BLACK_AXE), item(ItemID.BLACK_AXE_2H), item(ItemID.MITHRIL_AXE), item(ItemID.MITHRIL_AXE_2H), item(ItemID.ADAMANT_AXE), item(ItemID.ADAMANT_AXE_2H), item(ItemID.RUNE_AXE), item(ItemID.RUNE_AXE_2H), item(ItemID.DRAGON_AXE), item(ItemID.TRAILBLAZER_AXE_NO_INFERNAL), item(ItemID.TRAILBLAZER_RELOADED_AXE_NO_INFERNAL), item(ItemID.DRAGON_AXE_2H), item(ItemID.INFERNAL_AXE), item(ItemID.TRAILBLAZER_AXE), item(ItemID.TRAILBLAZER_RELOADED_AXE), item(ItemID.INFERNAL_AXE_EMPTY), item(ItemID.TRAILBLAZER_AXE_EMPTY), item(ItemID.TRAILBLAZER_RELOADED_AXE_EMPTY), item(ItemID.TRAIL_GILDED_AXE), item(ItemID._3A_AXE), item(ItemID._3A_AXE_2H), item(ItemID.CRYSTAL_AXE), item(ItemID.CRYSTAL_AXE_INACTIVE), item(ItemID.CRYSTAL_AXE_2H), item(ItemID.CRYSTAL_AXE_2H_INACTIVE), item(ItemID.LEAGUE_TRAILBLAZER_AXE)); }
    return SkillChallengeClue.__f_ANY_AXE;
  }
  static set ANY_AXE(v) { SkillChallengeClue.__f_ANY_AXE = v; SkillChallengeClue.__f_ANY_AXE_done = true; }
  static __f_ANY_HARPOON_done = false;
  static get ANY_HARPOON() {
    if (!SkillChallengeClue.__f_ANY_HARPOON_done) { SkillChallengeClue.__f_ANY_HARPOON_done = true; SkillChallengeClue.__f_ANY_HARPOON = any("Harpoon", item(ItemID.HARPOON), item(ItemID.HUNTING_BARBED_HARPOON), item(ItemID.DRAGON_HARPOON), item(ItemID.TRAILBLAZER_HARPOON_NO_INFERNAL), item(ItemID.TRAILBLAZER_RELOADED_HARPOON_NO_INFERNAL), item(ItemID.INFERNAL_HARPOON), item(ItemID.TRAILBLAZER_HARPOON), item(ItemID.TRAILBLAZER_RELOADED_HARPOON), item(ItemID.INFERNAL_HARPOON_EMPTY), item(ItemID.TRAILBLAZER_HARPOON_EMPTY), item(ItemID.TRAILBLAZER_RELOADED_HARPOON_EMPTY), item(ItemID.CRYSTAL_HARPOON), item(ItemID.CRYSTAL_HARPOON_INACTIVE), item(ItemID.LEAGUE_TRAILBLAZER_HARPOON)); }
    return SkillChallengeClue.__f_ANY_HARPOON;
  }
  static set ANY_HARPOON(v) { SkillChallengeClue.__f_ANY_HARPOON = v; SkillChallengeClue.__f_ANY_HARPOON_done = true; }
  static __f_ANY_HAMMER_done = false;
  static get ANY_HAMMER() {
    if (!SkillChallengeClue.__f_ANY_HAMMER_done) { SkillChallengeClue.__f_ANY_HAMMER_done = true; SkillChallengeClue.__f_ANY_HAMMER = any("Hammer", item(ItemID.HAMMER), item(ItemID.IMCANDO_HAMMER), item(ItemID.IMCANDO_HAMMER_OFFHAND)); }
    return SkillChallengeClue.__f_ANY_HAMMER;
  }
  static set ANY_HAMMER(v) { SkillChallengeClue.__f_ANY_HAMMER = v; SkillChallengeClue.__f_ANY_HAMMER_done = true; }
  static __f_A_FULL_GRACEFUL_SET_done = false;
  static get A_FULL_GRACEFUL_SET() {
    if (!SkillChallengeClue.__f_A_FULL_GRACEFUL_SET_done) { SkillChallengeClue.__f_A_FULL_GRACEFUL_SET_done = true; SkillChallengeClue.__f_A_FULL_GRACEFUL_SET = all("A full Graceful set", any("", ItemVariationMapping.getVariations(ItemID.GRACEFUL_HOOD).stream().map(__mref(ItemRequirements, "item")).toArray(__mref(SingleItemRequirement, "new"))), any("", ItemVariationMapping.getVariations(ItemID.GRACEFUL_TOP).stream().map(__mref(ItemRequirements, "item")).toArray(__mref(SingleItemRequirement, "new"))), any("", ItemVariationMapping.getVariations(ItemID.GRACEFUL_LEGS).stream().map(__mref(ItemRequirements, "item")).toArray(__mref(SingleItemRequirement, "new"))), any("", ItemVariationMapping.getVariations(ItemID.GRACEFUL_GLOVES).stream().map(__mref(ItemRequirements, "item")).toArray(__mref(SingleItemRequirement, "new"))), any("", ItemVariationMapping.getVariations(ItemID.GRACEFUL_BOOTS).stream().map(__mref(ItemRequirements, "item")).toArray(__mref(SingleItemRequirement, "new"))), any("", Stream.of_(ItemVariationMapping.getVariations(ItemID.GRACEFUL_CAPE).stream(), ItemVariationMapping.getVariations(ItemID.SKILLCAPE_AGILITY).stream(), ItemVariationMapping.getVariations(ItemID.SKILLCAPE_MAX).stream()).reduce(__mref(Stream, "concat")).orElseGet(__mref(Stream, "empty")).map(__mref(ItemRequirements, "item")).toArray(__mref(SingleItemRequirement, "new")))); }
    return SkillChallengeClue.__f_A_FULL_GRACEFUL_SET;
  }
  static set A_FULL_GRACEFUL_SET(v) { SkillChallengeClue.__f_A_FULL_GRACEFUL_SET = v; SkillChallengeClue.__f_A_FULL_GRACEFUL_SET_done = true; }
  static __f_CLUES_done = false;
  static get CLUES() {
    if (!SkillChallengeClue.__f_CLUES_done) { SkillChallengeClue.__f_CLUES_done = true; SkillChallengeClue.__f_CLUES = ImmutableList.of_(new SkillChallengeClue(ChallengeType.CHARLIE, "i need to give charlie a cooked pike.", "I really need a cooked pike.", item(ItemID.PIKE)), new SkillChallengeClue(ChallengeType.CHARLIE, "i need to give charlie a cooked trout.", "I really need a cooked trout.", item(ItemID.TROUT)), new SkillChallengeClue(ChallengeType.CHARLIE, "i need to give charlie a leather body.", "I really need a leather body.", item(ItemID.LEATHER_ARMOUR)), new SkillChallengeClue(ChallengeType.CHARLIE, "i need to give charlie some leather chaps.", "I really need some leather chaps.", item(ItemID.LEATHER_CHAPS)), new SkillChallengeClue(ChallengeType.CHARLIE, "i need to give charlie a raw herring.", "I really need a raw herring.", item(ItemID.RAW_HERRING)), new SkillChallengeClue(ChallengeType.CHARLIE, "i need to give charlie a raw trout.", "I really need a raw trout.", item(ItemID.RAW_TROUT)), new SkillChallengeClue(ChallengeType.CHARLIE, "i need to give charlie a piece of iron ore.", "I really need a piece of iron ore.", item(ItemID.IRON_ORE)), new SkillChallengeClue(ChallengeType.CHARLIE, "i need to give charlie one iron dagger.", "I really need an iron dagger.", item(ItemID.IRON_DAGGER)), new SkillChallengeClue("Equip a Dragon Scimitar.", true, any("Any Dragon Scimitar", item(ItemID.DRAGON_SCIMITAR), item(ItemID.DRAGON_SCIMITAR_ORNAMENT))), new SkillChallengeClue("Enchant some Dragonstone Jewellery.", "enchant a piece of dragonstone jewellery.", any("Cosmic Rune x1", xOfItem(ItemID.COSMICRUNE, 1), xOfItem(ItemID.AETHERRUNE, 1)), any("Water Rune x15", xOfItem(ItemID.WATERRUNE, 15), xOfItem(ItemID.MISTRUNE, 15), xOfItem(ItemID.MUDRUNE, 15), xOfItem(ItemID.STEAMRUNE, 15), item(ItemID.STAFF_OF_WATER), item(ItemID.WATER_BATTLESTAFF), item(ItemID.MYSTIC_WATER_STAFF), item(ItemID.MUD_BATTLESTAFF), item(ItemID.MYSTIC_MUD_STAFF), item(ItemID.MIST_BATTLESTAFF), item(ItemID.MYSTIC_MIST_BATTLESTAFF), item(ItemID.STEAM_BATTLESTAFF), item(ItemID.MYSTIC_STEAM_BATTLESTAFF), item(ItemID.STEAM_BATTLESTAFF_PRETTY), item(ItemID.MYSTIC_STEAM_BATTLESTAFF_PRETTY), item(ItemID.KODAI_WAND), item(ItemID.TOME_OF_WATER)), any("Earth Rune x15", xOfItem(ItemID.EARTHRUNE, 15), xOfItem(ItemID.DUSTRUNE, 15), xOfItem(ItemID.MUDRUNE, 15), xOfItem(ItemID.LAVARUNE, 15), item(ItemID.STAFF_OF_EARTH), item(ItemID.EARTH_BATTLESTAFF), item(ItemID.MYSTIC_EARTH_STAFF), item(ItemID.MUD_BATTLESTAFF), item(ItemID.MYSTIC_MUD_STAFF), item(ItemID.DUST_BATTLESTAFF), item(ItemID.MYSTIC_DUST_BATTLESTAFF), item(ItemID.LAVA_BATTLESTAFF), item(ItemID.MYSTIC_LAVA_STAFF), item(ItemID.LAVA_BATTLESTAFF_PRETTY), item(ItemID.MYSTIC_LAVA_STAFF_PRETTY)), any("Unenchanted Dragonstone Jewellery", item(ItemID.DRAGONSTONE_RING), item(ItemID.DRAGONSTONE_NECKLACE), item(ItemID.JEWL_DRAGONSTONE_BRACELET), item(ItemID.STRUNG_DRAGONSTONE_AMULET))), new SkillChallengeClue("Craft a nature rune.", any("Pure essence or Daeyalt essence", item(ItemID.BLANKRUNE_HIGH), item(ItemID.BLANKRUNE_DAEYALT))), new SkillChallengeClue("Catch a mottled eel with aerial fishing in Lake Molch.", any("Fish offcuts or King worms", item(ItemID.BRUT_FISH_CUTS), item(ItemID.KING_WORM)), emptySlot("No Gloves", EquipmentInventorySlot.GLOVES), any("No Weapon", emptySlot("", EquipmentInventorySlot.WEAPON), item(ItemID.AERIAL_FISHING_GLOVES_NO_BIRD), item(ItemID.AERIAL_FISHING_GLOVES_BIRD)), emptySlot("No Shield", EquipmentInventorySlot.SHIELD)), new SkillChallengeClue("Score a goal in skullball.", true, any("Ring of Charos", item(ItemID.RING_OF_CHAROS), item(ItemID.RING_OF_CHAROS_UNLOCKED))), new SkillChallengeClue("Complete a lap of Ape atoll agility course.", true, any("Ninja Monkey Greegree", item(ItemID.MM_MONKEY_GREEGREE_FOR_SMALL_NINJA_MONKEY), item(ItemID.MM_MONKEY_GREEGREE_FOR_MEDIUM_NINJA_MONKEY), item(ItemID.MM2_KRUK_GREEGREE))), new SkillChallengeClue("Create a super defence potion.", item(ItemID.CADANTINEVIAL), item(ItemID.WHITE_BERRIES)), new SkillChallengeClue("Steal from a chest in Ardougne Castle."), new SkillChallengeClue("Craft a green dragonhide body.", xOfItem(ItemID.DRAGON_LEATHER, 3), any("Needle", item(ItemID.NEEDLE), item(ItemID.COSTUMENEEDLE)), any("Thread", item(ItemID.THREAD), item(ItemID.COSTUMENEEDLE))), new SkillChallengeClue("String a yew longbow.", item(ItemID.UNSTRUNG_YEW_LONGBOW), item(ItemID.BOW_STRING)), new SkillChallengeClue("Kill a Dust Devil.", "slay a dust devil.", true, any("Facemask or Slayer Helmet", Stream.of_(ItemVariationMapping.getVariations(ItemID.SLAYER_HELM).stream(), Stream.of_(ItemID.SLAYER_FACEMASK)).reduce(__mref(Stream, "concat")).orElseGet(__mref(Stream, "empty")).map(__mref(ItemRequirements, "item")).toArray(__mref(SingleItemRequirement, "new")))), new SkillChallengeClue("Catch a black warlock.", any("Butterfly Net", item(ItemID.HUNTING_BUTTERFLY_NET), item(ItemID.II_MAGIC_BUTTERFLY_NET))), new SkillChallengeClue("Catch a red chinchompa.", item(ItemID.HUNTING_BOX_TRAP)), new SkillChallengeClue("Mine a mithril ore.", SkillChallengeClue.ANY_PICKAXE), new SkillChallengeClue("Smith a mithril 2h sword.", SkillChallengeClue.ANY_HAMMER, xOfItem(ItemID.MITHRIL_BAR, 3)), new SkillChallengeClue("Catch a raw shark.", SkillChallengeClue.ANY_HARPOON), new SkillChallengeClue("Cut a yew log.", SkillChallengeClue.ANY_AXE), new SkillChallengeClue("Fix a magical lamp in Dorgesh-Kaan.", ["Broken lamp"], [10834, 10835], item(ItemID.DORGESH_LIGHT_BULB)), new SkillChallengeClue("Burn a yew log.", item(ItemID.YEW_LOGS), item(ItemID.TINDERBOX)), new SkillChallengeClue("Cook a swordfish", "cook a swordfish", item(ItemID.RAW_SWORDFISH)), new SkillChallengeClue("Craft multiple cosmic runes from a single essence.", any("Pure essence or Daeyalt essence", item(ItemID.BLANKRUNE_HIGH), item(ItemID.BLANKRUNE_DAEYALT))), new SkillChallengeClue("Plant a watermelon seed.", item(ItemID.RAKE), item(ItemID.DIBBER), xOfItem(ItemID.WATERMELON_SEED, 3)), new SkillChallengeClue("Activate the Chivalry prayer."), new SkillChallengeClue("Smith a tier 2 or above Shayzien platebody.", "smith a tier 2 or above shayzien platebody.", SkillChallengeClue.ANY_HAMMER, xOfItem(ItemID.LOVAKITE_BAR, 4)), new SkillChallengeClue("Mine some nickel.", SkillChallengeClue.ANY_PICKAXE), new SkillChallengeClue("Equip an abyssal whip in front of the abyssal demons of the Slayer Tower.", true, any("Abyssal Whip", item(ItemID.ABYSSAL_WHIP), item(ItemID.ABYSSAL_WHIP_ICE), item(ItemID.ABYSSAL_WHIP_LAVA), item(ItemID.LEAGUE_3_WHIP), item(ItemID.ABYSSAL_TENTACLE), item(ItemID.LEAGUE_3_WHIP_TENTACLE))), new SkillChallengeClue("Smith a runite med helm.", SkillChallengeClue.ANY_HAMMER, item(ItemID.RUNITE_BAR)), new SkillChallengeClue("Teleport to a spirit tree you planted yourself."), new SkillChallengeClue("Create a Barrows teleport tablet.", item(ItemID.ARCEUUS_ESSENCE_BLOCK_DARK), xOfItem(ItemID.BLOODRUNE, 1), xOfItem(ItemID.LAWRUNE, 2), any("Soul Rune x2", xOfItem(ItemID.SOULRUNE, 2), xOfItem(ItemID.AETHERRUNE, 2))), new SkillChallengeClue("Kill a Nechryael in the Slayer Tower.", "slay a nechryael in the slayer tower."), new SkillChallengeClue("Kill a Spiritual Mage while wearing something from their god.", "kill the spiritual, magic and godly whilst representing their own god."), new SkillChallengeClue("Create an unstrung dragonstone amulet at a furnace.", item(ItemID.GOLD_BAR), item(ItemID.DRAGONSTONE), item(ItemID.AMULET_MOULD)), new SkillChallengeClue("Burn a magic log.", item(ItemID.MAGIC_LOGS), item(ItemID.TINDERBOX)), new SkillChallengeClue("Burn a redwood log.", item(ItemID.REDWOOD_LOGS), item(ItemID.TINDERBOX)), new SkillChallengeClue("Complete a lap of Rellekka's Rooftop Agility Course", "complete a lap of the rellekka rooftop agility course whilst sporting the finest amount of grace.", true, SkillChallengeClue.A_FULL_GRACEFUL_SET), new SkillChallengeClue("Mix an anti-venom potion.", item(ItemID.ANTIDOTE__4), xOfItem(ItemID.SNAKEBOSS_SCALE, 20)), new SkillChallengeClue("Mine a piece of Runite ore", "mine a piece of runite ore whilst sporting the finest mining gear.", true, SkillChallengeClue.ANY_PICKAXE, all("Prospector kit", any("", item(ItemID.MOTHERLODE_REWARD_HAT), item(ItemID.MOTHERLODE_REWARD_HAT_GOLD)), any("", item(ItemID.MOTHERLODE_REWARD_TOP), item(ItemID.VARROCK_ARMOUR_ELITE), item(ItemID.MOTHERLODE_REWARD_TOP_GOLD)), any("", item(ItemID.MOTHERLODE_REWARD_LEGS), item(ItemID.MOTHERLODE_REWARD_LEGS_GOLD)), any("", item(ItemID.MOTHERLODE_REWARD_BOOTS), item(ItemID.MOTHERLODE_REWARD_BOOTS_GOLD)))), new SkillChallengeClue("Steal a gem from the Ardougne market."), new SkillChallengeClue("Pickpocket an elf."), new SkillChallengeClue("Bind a blood rune at the blood altar.", item(ItemID.BIGBLANKRUNE)), new SkillChallengeClue("Create a ranging mix potion.", "mix a ranging mix potion.", item(ItemID._2DOSERANGERSPOTION), item(ItemID.BRUT_CAVIAR)), new SkillChallengeClue("Fletch a rune dart.", item(ItemID.RUNE_DART_TIP), item(ItemID.FEATHER)), new SkillChallengeClue("Cremate a set of fiyr remains.", any("Magic or Redwood Pyre Logs", item(ItemID.MAGIC_LOGS_PYRE), item(ItemID.REDWOOD_LOGS_PYRE)), item(ItemID.TINDERBOX), item(ItemID.SHADE_BONES5)), new SkillChallengeClue("Dissect a sacred eel.", item(ItemID.KNIFE), any("Fishing rod", item(ItemID.FISHING_ROD), item(ItemID.FISHINGROD_PEARL)), item(ItemID.FISHING_BAIT)), new SkillChallengeClue("Kill a lizardman shaman."), new SkillChallengeClue("Catch an Anglerfish.", "angle for an anglerfish whilst sporting the finest fishing gear.", true, any("Fishing rod", item(ItemID.FISHING_ROD), item(ItemID.FISHINGROD_PEARL)), any("Worms", item(ItemID.PISCARILIUS_SANDWORMS), item(ItemID.DIABOLIC_WORMS)), all("Angler's outfit", any("", item(ItemID.TRAWLER_REWARD_HAT), item(ItemID.SPIRIT_ANGLER_HAT)), any("", item(ItemID.TRAWLER_REWARD_TOP), item(ItemID.SPIRIT_ANGLER_TOP)), any("", item(ItemID.TRAWLER_REWARD_LEGS), item(ItemID.SPIRIT_ANGLER_LEGS)), any("", item(ItemID.TRAWLER_REWARD_BOOTS), item(ItemID.SPIRIT_ANGLER_BOOTS)))), new SkillChallengeClue("Chop a redwood log.", "chop a redwood log whilst sporting the finest lumberjack gear.", true, SkillChallengeClue.ANY_AXE, all("Lumberjack outfit", any("", item(ItemID.RAMBLE_LUMBERJACK_HAT), item(ItemID.FORESTRY_LUMBERJACK_HAT)), any("", item(ItemID.RAMBLE_LUMBERJACK_TOP), item(ItemID.FORESTRY_LUMBERJACK_TOP)), any("", item(ItemID.RAMBLE_LUMBERJACK_LEGS), item(ItemID.FORESTRY_LUMBERJACK_LEGS)), any("", item(ItemID.RAMBLE_LUMBERJACK_BOOTS), item(ItemID.FORESTRY_LUMBERJACK_BOOTS)))), new SkillChallengeClue("Craft a light orb in the Dorgesh-Kaan bank.", item(ItemID.DORGESH_WIRE), item(ItemID.DORGESH_LIGHTBULB_NOFILAMENT)), new SkillChallengeClue("Kill a reanimated Abyssal Demon.", "kill a reanimated abyssal.", any("Soul Rune x4", xOfItem(ItemID.SOULRUNE, 4), xOfItem(ItemID.AETHERRUNE, 4)), xOfItem(ItemID.BLOODRUNE, 2), any("Nature Rune x4", xOfItem(ItemID.NATURERUNE, 4), item(ItemID.NATURE_STAFF_CHARGED)), range("Ensouled abyssal head", ItemID.ARCEUUS_CORPSE_ABYSSAL_INITIAL, ItemID.ARCEUUS_CORPSE_ABYSSAL)), new SkillChallengeClue("Kill a Fiyr shade inside Mort'tons shade catacombs.", any("Any Gold or Silver Shade Key", item(ItemID.SHADEKEY_GOLD_BLOODRED), item(ItemID.SHADEKEY_GOLD_BROWN), item(ItemID.SHADEKEY_GOLD_CRIMSON), item(ItemID.SHADEKEY_GOLD_BLACK), item(ItemID.SHADEKEY_GOLD_PURPLE), item(ItemID.SHADEKEY_SILVER_BLOODRED), item(ItemID.SHADEKEY_SILVER_BROWN), item(ItemID.SHADEKEY_SILVER_CRIMSON), item(ItemID.SHADEKEY_SILVER_BLACK), item(ItemID.SHADEKEY_SILVER_PURPLE))), new SkillChallengeClue("Catch a tecu salamander.", item(ItemID.ROPE), item(ItemID.NET))); }
    return SkillChallengeClue.__f_CLUES;
  }
  static set CLUES(v) { SkillChallengeClue.__f_CLUES = v; SkillChallengeClue.__f_CLUES_done = true; }
  type;
  challenge;
  chatboxChallenge;
  rawChallenge;
  returnText;
  itemRequirements;
  returnItem;
  requireEquip;
  objectNames;
  objectRegions = 0;
  challengeCompleted;

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  getChallenge() {
    return this.challenge;
  }

  setChallenge(v) {
    this.challenge = v;
  }

  getChatboxChallenge() {
    return this.chatboxChallenge;
  }

  setChatboxChallenge(v) {
    this.chatboxChallenge = v;
  }

  getRawChallenge() {
    return this.rawChallenge;
  }

  setRawChallenge(v) {
    this.rawChallenge = v;
  }

  getReturnText() {
    return this.returnText;
  }

  setReturnText(v) {
    this.returnText = v;
  }

  getItemRequirements() {
    return this.itemRequirements;
  }

  setItemRequirements(v) {
    this.itemRequirements = v;
  }

  getReturnItem() {
    return this.returnItem;
  }

  setReturnItem(v) {
    this.returnItem = v;
  }

  isRequireEquip() {
    return this.requireEquip;
  }

  setRequireEquip(v) {
    this.requireEquip = v;
  }

  getObjectNames() {
    return this.objectNames;
  }

  setObjectNames(v) {
    this.objectNames = v;
  }

  getObjectRegions() {
    return this.objectRegions;
  }

  setObjectRegions(v) {
    this.objectRegions = v;
  }

  isChallengeCompleted() {
    return this.challengeCompleted;
  }

  setChallengeCompleted(v) {
    this.challengeCompleted = v;
  }

  static __fieldAnns = {
    chatboxChallenge: { type: "String", anns: ["Nullable"], ctor: () => String },
    challengeCompleted: { type: "boolean", anns: ["Setter"] },
  };

  static __ctorParams = {
    4: [{ type: "ChallengeType" }, { type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "SingleItemRequirement", ctor: () => SingleItemRequirement }],
    2: [{ type: "String", ctor: () => String }, { type: "ItemRequirement" }],
    4: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "int" }, { type: "ItemRequirement" }],
    3: [{ type: "String", ctor: () => String }, { type: "boolean" }, { type: "ItemRequirement" }],
    3: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "ItemRequirement" }],
    4: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "boolean" }, { type: "ItemRequirement" }],
    6: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "boolean" }, { type: "String", ctor: () => String }, { type: "int" }, { type: "ItemRequirement" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[1] === 'string' && typeof __args[2] === 'string' && __args[3] instanceof SingleItemRequirement) {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string') {
      super(...__args);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'number') {
      super(...__args);
      __done = true;
      this.__ctor2(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'boolean') {
      super(...__args);
      __done = true;
      this.__ctor3(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string') {
      super(...__args);
      __done = true;
      this.__ctor4(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'boolean') {
      super(...__args);
      __done = true;
      this.__ctor5(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'boolean' && typeof __args[3] === 'string' && typeof __args[4] === 'number') {
      super(...__args);
      __done = true;
      this.__ctor6(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(challengeType, clueText, chatboxChallenge, returnItem) {
    Preconditions.checkArgument((challengeType == ChallengeType.CHARLIE));
    (this.type = challengeType);
    (this.challenge = "");
    (this.rawChallenge = clueText);
    (this.returnText = clueText);
    (this.chatboxChallenge = chatboxChallenge);
    (this.itemRequirements = new Array(0));
    (this.returnItem = returnItem);
    (this.challengeCompleted = true);
    (this.requireEquip = false);
    (this.objectNames = new Array(0));
    (this.objectRegions = null);
  }

  __ctor1(challenge, itemRequirements) {
    this.__ctor3(challenge, challenge.toLowerCase(), itemRequirements);
  }

  __ctor2(challenge, objectNames, objectRegions, itemRequirements) {
    this.__ctor6(challenge, challenge.toLowerCase(), false, objectNames, objectRegions, itemRequirements);
  }

  __ctor3(challenge, requireEquip, itemRequirements) {
    this.__ctor6(challenge, challenge.toLowerCase(), requireEquip, new Array(0), null, itemRequirements);
  }

  __ctor4(challenge, rawChallenge, itemRequirements) {
    this.__ctor6(challenge, rawChallenge, false, new Array(0), null, itemRequirements);
  }

  __ctor5(challenge, rawChallenge, requireEquip, itemRequirements) {
    this.__ctor6(challenge, rawChallenge, requireEquip, new Array(0), null, itemRequirements);
  }

  __ctor6(challenge, rawChallenge, requireEquip, objectNames, objectRegions, itemRequirements) {
    (this.type = ChallengeType.SHERLOCK);
    (this.challenge = challenge);
    (this.chatboxChallenge = null);
    (this.rawChallenge = rawChallenge);
    (this.itemRequirements = itemRequirements);
    (this.challengeCompleted = false);
    (this.requireEquip = requireEquip);
    (this.objectNames = objectNames);
    (this.objectRegions = objectRegions);
    (this.returnText = (("<str>" + rawChallenge) + "</str>"));
    (this.returnItem = null);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SkillChallengeClue.__clinitDone) return;
    SkillChallengeClue.__clinitDone = true;
  }

  makeOverlayHint(panelComponent, plugin) {
    panelComponent.getChildren().add(TitleComponent.builder().text("Skill Challenge Clue").build());
    if ((!this.challengeCompleted))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Challenge:").build());
      panelComponent.getChildren().add(LineComponent.builder().left(this.challenge).leftColor(TITLED_CONTENT_COLOR).build());
      if ((this.itemRequirements.length > 0))
      {
        panelComponent.getChildren().add(LineComponent.builder().left((this.requireEquip ? "Equipment:" : "Items Required:")).build());
        for (const line of SkillChallengeClue.getRequirements(plugin, this.requireEquip, this.itemRequirements))
        {
          panelComponent.getChildren().add(line);
        }
      }
    }
    else
    {
      panelComponent.getChildren().add(LineComponent.builder().left("NPC:").build());
      panelComponent.getChildren().add(LineComponent.builder().left(this.type.getName()).leftColor(TITLED_CONTENT_COLOR).build());
      panelComponent.getChildren().add(LineComponent.builder().left("Location:").build());
      panelComponent.getChildren().add(LineComponent.builder().left(this.type.getLocation()).leftColor(TITLED_CONTENT_COLOR).build());
      if ((this.returnItem != null))
      {
        panelComponent.getChildren().add(LineComponent.builder().left("Item:").build());
        for (const line of SkillChallengeClue.getRequirements(plugin, false, this.returnItem))
        {
          panelComponent.getChildren().add(line);
        }
      }
    }
    renderOverlayNote(panelComponent, plugin);
  }

  makeWorldOverlayHint(graphics, plugin) {
    if ((plugin.getNpcsToMark() != null))
    {
      for (const npc of plugin.getNpcsToMark())
      {
        OverlayUtil.renderActorOverlayImage(graphics, npc, plugin.getClueScrollImage(), Color.ORANGE, IMAGE_Z_OFFSET);
      }
    }
    if ((((!this.challengeCompleted) && (this.objectNames.length > 0)) && (plugin.getNamedObjectsToMark() != null)))
    {
      let mousePosition = plugin.getClient().getMouseCanvasPosition();
      for (const object of plugin.getNamedObjectsToMark())
      {
        if ((plugin.getClient().getPlane() != object.getPlane()))
        {
          continue;
        }
        OverlayUtil.renderHoverableArea(graphics, object.getClickbox(), mousePosition, CLICKBOX_FILL_COLOR, CLICKBOX_BORDER_COLOR, CLICKBOX_HOVER_BORDER_COLOR);
        OverlayUtil.renderImageLocation(plugin.getClient(), graphics, object.getLocalLocation(), plugin.getClueScrollImage(), IMAGE_Z_OFFSET);
      }
    }
  }

  static getRequirements(plugin, requireEquipped, requirements) {
    SkillChallengeClue.__clinit();
    let components = new ArrayList();
    let equipment = plugin.getEquippedItems();
    let inventory = plugin.getInventoryItems();
    if ((equipment == null))
    {
      (equipment = new Array(0));
    }
    if ((inventory == null))
    {
      (inventory = new Array(0));
    }
    let combined = new Array((equipment.length + inventory.length));
    System.arraycopy(equipment, 0, combined, 0, equipment.length);
    System.arraycopy(inventory, 0, combined, equipment.length, inventory.length);
    for (const requirement of requirements)
    {
      let equipmentFulfilled = requirement.fulfilledBy(equipment);
      let combinedFulfilled = requirement.fulfilledBy(combined);
      components.add(LineComponent.builder().left(requirement.getCollectiveName(plugin.getClient())).leftColor(TITLED_CONTENT_COLOR).right((combinedFulfilled ? "✓" : "✗")).rightFont(FontManager.getDefaultFont()).rightColor(((equipmentFulfilled || (combinedFulfilled && (!requireEquipped))) ? Color.GREEN : (combinedFulfilled ? Color.ORANGE : Color.RED))).build());
    }
    return components;
  }

  static forText(text, rawText) {
    SkillChallengeClue.__clinit();
    for (const clue of SkillChallengeClue.CLUES)
    {
      if (__eqIgnoreCase(rawText, clue.returnText))
      {
        clue.setChallengeCompleted(true);
        return clue;
      }
      else
      if (__eq(text, clue.rawChallenge))
      {
        clue.setChallengeCompleted(false);
        return clue;
      }
    }
    return null;
  }

  static forChatboxText(sender, dialogText) {
    SkillChallengeClue.__clinit();
    if ((!__eq(ChallengeType.CHARLIE.getName(), sender)))
    {
      return null;
    }
    for (const clue of SkillChallengeClue.CLUES)
    {
      if ((clue.getChatboxChallenge() == null))
      {
        continue;
      }
      if (__eqIgnoreCase(clue.getChatboxChallenge(), dialogText))
      {
        return clue;
      }
    }
    return null;
  }

  getNpcs(plugin) {
    return [this.type.getName()];
  }

  getConfigKeys() {
    return [__hash(this.rawChallenge)];
  }

}


export class ChallengeType {
  static CHARLIE = Object.assign(new ChallengeType(), { __enumName: "CHARLIE" });
  static SHERLOCK = Object.assign(new ChallengeType(), { __enumName: "SHERLOCK" });
  name() { return this.__enumName; }
  static values() { return [ChallengeType.CHARLIE, ChallengeType.SHERLOCK]; }

  name;
  location;

  static __clinitDone = false;
  static __clinit() {
    if (ChallengeType.__clinitDone) return;
    ChallengeType.__clinitDone = true;
  }

}

