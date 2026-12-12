import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ItemSkillAction } from './ItemSkillAction.js';
import { ItemManager } from '../../../game/ItemManager.js';

export class CookingAction {
  static SINEW = Object.assign(new CookingAction(), { __enumName: "SINEW" });
  static ANCHOVIES = Object.assign(new CookingAction(), { __enumName: "ANCHOVIES" });
  static COOKED_CHICKEN = Object.assign(new CookingAction(), { __enumName: "COOKED_CHICKEN" });
  static COOKED_MEAT = Object.assign(new CookingAction(), { __enumName: "COOKED_MEAT" });
  static COOKED_RABBIT = Object.assign(new CookingAction(), { __enumName: "COOKED_RABBIT" });
  static SHRIMPS = Object.assign(new CookingAction(), { __enumName: "SHRIMPS" });
  static BREAD = Object.assign(new CookingAction(), { __enumName: "BREAD" });
  static SARDINE = Object.assign(new CookingAction(), { __enumName: "SARDINE" });
  static UGTHANKI_MEAT = Object.assign(new CookingAction(), { __enumName: "UGTHANKI_MEAT" });
  static POISON_KARAMBWAN = Object.assign(new CookingAction(), { __enumName: "POISON_KARAMBWAN" });
  static HERRING = Object.assign(new CookingAction(), { __enumName: "HERRING" });
  static FRUIT_BLAST = Object.assign(new CookingAction(), { __enumName: "FRUIT_BLAST" });
  static GUPPY = Object.assign(new CookingAction(), { __enumName: "GUPPY" });
  static BAKED_POTATO = Object.assign(new CookingAction(), { __enumName: "BAKED_POTATO" });
  static PINEAPPLE_PUNCH = Object.assign(new CookingAction(), { __enumName: "PINEAPPLE_PUNCH" });
  static SPICY_SAUCE = Object.assign(new CookingAction(), { __enumName: "SPICY_SAUCE" });
  static MACKEREL = Object.assign(new CookingAction(), { __enumName: "MACKEREL" });
  static REDBERRY_PIE = Object.assign(new CookingAction(), { __enumName: "REDBERRY_PIE" });
  static TOAD_CRUNCHIES = Object.assign(new CookingAction(), { __enumName: "TOAD_CRUNCHIES" });
  static CHILLI_CON_CARNE = Object.assign(new CookingAction(), { __enumName: "CHILLI_CON_CARNE" });
  static ROAST_BIRD_MEAT = Object.assign(new CookingAction(), { __enumName: "ROAST_BIRD_MEAT" });
  static THIN_SNAIL_MEAT = Object.assign(new CookingAction(), { __enumName: "THIN_SNAIL_MEAT" });
  static SPICY_CRUNCHIES = Object.assign(new CookingAction(), { __enumName: "SPICY_CRUNCHIES" });
  static SCRAMBLED_EGG = Object.assign(new CookingAction(), { __enumName: "SCRAMBLED_EGG" });
  static WORM_CRUNCHIES = Object.assign(new CookingAction(), { __enumName: "WORM_CRUNCHIES" });
  static CIDER = Object.assign(new CookingAction(), { __enumName: "CIDER" });
  static TROUT = Object.assign(new CookingAction(), { __enumName: "TROUT" });
  static ROAST_RABBIT = Object.assign(new CookingAction(), { __enumName: "ROAST_RABBIT" });
  static SPIDER_ON_SHAFT = Object.assign(new CookingAction(), { __enumName: "SPIDER_ON_SHAFT" });
  static SPIDER_ON_STICK = Object.assign(new CookingAction(), { __enumName: "SPIDER_ON_STICK" });
  static CHOCCHIP_CRUNCHIES = Object.assign(new CookingAction(), { __enumName: "CHOCCHIP_CRUNCHIES" });
  static LEAN_SNAIL_MEAT = Object.assign(new CookingAction(), { __enumName: "LEAN_SNAIL_MEAT" });
  static COD = Object.assign(new CookingAction(), { __enumName: "COD" });
  static WIZARD_BLIZZARD = Object.assign(new CookingAction(), { __enumName: "WIZARD_BLIZZARD" });
  static DWARVEN_STOUT = Object.assign(new CookingAction(), { __enumName: "DWARVEN_STOUT" });
  static CAVEFISH = Object.assign(new CookingAction(), { __enumName: "CAVEFISH" });
  static CUP_OF_TEA = Object.assign(new CookingAction(), { __enumName: "CUP_OF_TEA" });
  static PIKE = Object.assign(new CookingAction(), { __enumName: "PIKE" });
  static MEAT_PIE = Object.assign(new CookingAction(), { __enumName: "MEAT_PIE" });
  static SHORT_GREEN_GUY = Object.assign(new CookingAction(), { __enumName: "SHORT_GREEN_GUY" });
  static SERVERY_MEAT_PIE = Object.assign(new CookingAction(), { __enumName: "SERVERY_MEAT_PIE" });
  static POT_OF_CREAM = Object.assign(new CookingAction(), { __enumName: "POT_OF_CREAM" });
  static ROAST_BEAST_MEAT = Object.assign(new CookingAction(), { __enumName: "ROAST_BEAST_MEAT" });
  static RED_CRAB_MEAT = Object.assign(new CookingAction(), { __enumName: "RED_CRAB_MEAT" });
  static COOKED_CRAB_MEAT = Object.assign(new CookingAction(), { __enumName: "COOKED_CRAB_MEAT" });
  static FAT_SNAIL_MEAT = Object.assign(new CookingAction(), { __enumName: "FAT_SNAIL_MEAT" });
  static EGG_AND_TOMATO = Object.assign(new CookingAction(), { __enumName: "EGG_AND_TOMATO" });
  static COOKED_WILD_KEBBIT = Object.assign(new CookingAction(), { __enumName: "COOKED_WILD_KEBBIT" });
  static ASGARNIAN_ALE = Object.assign(new CookingAction(), { __enumName: "ASGARNIAN_ALE" });
  static SALMON = Object.assign(new CookingAction(), { __enumName: "SALMON" });
  static STEW = Object.assign(new CookingAction(), { __enumName: "STEW" });
  static FRUIT_BATTA = Object.assign(new CookingAction(), { __enumName: "FRUIT_BATTA" });
  static SERVERY_STEW = Object.assign(new CookingAction(), { __enumName: "SERVERY_STEW" });
  static TOAD_BATTA = Object.assign(new CookingAction(), { __enumName: "TOAD_BATTA" });
  static WORM_BATTA = Object.assign(new CookingAction(), { __enumName: "WORM_BATTA" });
  static COOKED_SLIMY_EEL = Object.assign(new CookingAction(), { __enumName: "COOKED_SLIMY_EEL" });
  static SWEETCORN = Object.assign(new CookingAction(), { __enumName: "SWEETCORN" });
  static VEGETABLE_BATTA = Object.assign(new CookingAction(), { __enumName: "VEGETABLE_BATTA" });
  static MUD_PIE = Object.assign(new CookingAction(), { __enumName: "MUD_PIE" });
  static CHEESE_AND_TOMATO_BATTA = Object.assign(new CookingAction(), { __enumName: "CHEESE_AND_TOMATO_BATTA" });
  static GREENMANS_ALE = Object.assign(new CookingAction(), { __enumName: "GREENMANS_ALE" });
  static COOKED_BREAM = Object.assign(new CookingAction(), { __enumName: "COOKED_BREAM" });
  static COOKED_MOSS_LIZARD = Object.assign(new CookingAction(), { __enumName: "COOKED_MOSS_LIZARD" });
  static ROASTED_CHOMPY = Object.assign(new CookingAction(), { __enumName: "ROASTED_CHOMPY" });
  static TUNA = Object.assign(new CookingAction(), { __enumName: "TUNA" });
  static APPLE_PIE = Object.assign(new CookingAction(), { __enumName: "APPLE_PIE" });
  static WORM_HOLE = Object.assign(new CookingAction(), { __enumName: "WORM_HOLE" });
  static COOKED_KARAMBWAN = Object.assign(new CookingAction(), { __enumName: "COOKED_KARAMBWAN" });
  static COOKED_LARUPIA = Object.assign(new CookingAction(), { __enumName: "COOKED_LARUPIA" });
  static FISHCAKE = Object.assign(new CookingAction(), { __enumName: "FISHCAKE" });
  static COOKED_BARBTAILED_KEBBIT = Object.assign(new CookingAction(), { __enumName: "COOKED_BARBTAILED_KEBBIT" });
  static DRUNK_DRAGON = Object.assign(new CookingAction(), { __enumName: "DRUNK_DRAGON" });
  static TETRA = Object.assign(new CookingAction(), { __enumName: "TETRA" });
  static CHOC_SATURDAY = Object.assign(new CookingAction(), { __enumName: "CHOC_SATURDAY" });
  static GARDEN_PIE = Object.assign(new CookingAction(), { __enumName: "GARDEN_PIE" });
  static WIZARDS_MIND_BOMB = Object.assign(new CookingAction(), { __enumName: "WIZARDS_MIND_BOMB" });
  static RAINBOW_FISH = Object.assign(new CookingAction(), { __enumName: "RAINBOW_FISH" });
  static PLAIN_PIZZA = Object.assign(new CookingAction(), { __enumName: "PLAIN_PIZZA" });
  static VEG_BALL = Object.assign(new CookingAction(), { __enumName: "VEG_BALL" });
  static JUG_OF_WINE = Object.assign(new CookingAction(), { __enumName: "JUG_OF_WINE" });
  static BLURBERRY_SPECIAL = Object.assign(new CookingAction(), { __enumName: "BLURBERRY_SPECIAL" });
  static PAT_OF_BUTTER = Object.assign(new CookingAction(), { __enumName: "PAT_OF_BUTTER" });
  static CAVE_EEL = Object.assign(new CookingAction(), { __enumName: "CAVE_EEL" });
  static POTATO_WITH_BUTTER = Object.assign(new CookingAction(), { __enumName: "POTATO_WITH_BUTTER" });
  static DRAGON_BITTER = Object.assign(new CookingAction(), { __enumName: "DRAGON_BITTER" });
  static LOBSTER = Object.assign(new CookingAction(), { __enumName: "LOBSTER" });
  static CAKE = Object.assign(new CookingAction(), { __enumName: "CAKE" });
  static TANGLED_TOADS_LEGS = Object.assign(new CookingAction(), { __enumName: "TANGLED_TOADS_LEGS" });
  static COOKED_GRAAHK = Object.assign(new CookingAction(), { __enumName: "COOKED_GRAAHK" });
  static COOKED_JUBBLY = Object.assign(new CookingAction(), { __enumName: "COOKED_JUBBLY" });
  static CHILLI_POTATO = Object.assign(new CookingAction(), { __enumName: "CHILLI_POTATO" });
  static FRIED_ONIONS = Object.assign(new CookingAction(), { __enumName: "FRIED_ONIONS" });
  static CHOCOLATE_BOMB = Object.assign(new CookingAction(), { __enumName: "CHOCOLATE_BOMB" });
  static BASS = Object.assign(new CookingAction(), { __enumName: "BASS" });
  static MOONLIGHT_MEAD = Object.assign(new CookingAction(), { __enumName: "MOONLIGHT_MEAD" });
  static SWORDFISH = Object.assign(new CookingAction(), { __enumName: "SWORDFISH" });
  static MEAT_PIZZA = Object.assign(new CookingAction(), { __enumName: "MEAT_PIZZA" });
  static CATFISH = Object.assign(new CookingAction(), { __enumName: "CATFISH" });
  static FRIED_MUSHROOMS = Object.assign(new CookingAction(), { __enumName: "FRIED_MUSHROOMS" });
  static POTATO_WITH_CHEESE = Object.assign(new CookingAction(), { __enumName: "POTATO_WITH_CHEESE" });
  static FISH_PIE = Object.assign(new CookingAction(), { __enumName: "FISH_PIE" });
  static CHEESE = Object.assign(new CookingAction(), { __enumName: "CHEESE" });
  static BLUE_CRAB_MEAT = Object.assign(new CookingAction(), { __enumName: "BLUE_CRAB_MEAT" });
  static AXEMANS_FOLLY = Object.assign(new CookingAction(), { __enumName: "AXEMANS_FOLLY" });
  static COOKED_OOMLIE_WRAP = Object.assign(new CookingAction(), { __enumName: "COOKED_OOMLIE_WRAP" });
  static CHOCOLATE_CAKE = Object.assign(new CookingAction(), { __enumName: "CHOCOLATE_CAKE" });
  static COOKED_KYATT = Object.assign(new CookingAction(), { __enumName: "COOKED_KYATT" });
  static EGG_POTATO = Object.assign(new CookingAction(), { __enumName: "EGG_POTATO" });
  static BOTANICAL_PIE = Object.assign(new CookingAction(), { __enumName: "BOTANICAL_PIE" });
  static LAVA_EEL = Object.assign(new CookingAction(), { __enumName: "LAVA_EEL" });
  static CHEFS_DELIGHT = Object.assign(new CookingAction(), { __enumName: "CHEFS_DELIGHT" });
  static ANCHOVY_PIZZA = Object.assign(new CookingAction(), { __enumName: "ANCHOVY_PIZZA" });
  static SWORDTIP_SQUID = Object.assign(new CookingAction(), { __enumName: "SWORDTIP_SQUID" });
  static MUSHROOM_AND_ONION = Object.assign(new CookingAction(), { __enumName: "MUSHROOM_AND_ONION" });
  static PITTA_BREAD = Object.assign(new CookingAction(), { __enumName: "PITTA_BREAD" });
  static UGTHANKI_KEBAB_FRESH = Object.assign(new CookingAction(), { __enumName: "UGTHANKI_KEBAB_FRESH" });
  static PYRE_FOX = Object.assign(new CookingAction(), { __enumName: "PYRE_FOX" });
  static SLAYERS_RESPITE = Object.assign(new CookingAction(), { __enumName: "SLAYERS_RESPITE" });
  static MUSHROOM_PIE = Object.assign(new CookingAction(), { __enumName: "MUSHROOM_PIE" });
  static CURRY = Object.assign(new CookingAction(), { __enumName: "CURRY" });
  static MONKFISH = Object.assign(new CookingAction(), { __enumName: "MONKFISH" });
  static MUSHROOM_POTATO = Object.assign(new CookingAction(), { __enumName: "MUSHROOM_POTATO" });
  static PINEAPPLE_PIZZA = Object.assign(new CookingAction(), { __enumName: "PINEAPPLE_PIZZA" });
  static WINE_OF_ZAMORAK = Object.assign(new CookingAction(), { __enumName: "WINE_OF_ZAMORAK" });
  static SERVERY_PINEAPPLE_PIZZA = Object.assign(new CookingAction(), { __enumName: "SERVERY_PINEAPPLE_PIZZA" });
  static TUNA_AND_CORN = Object.assign(new CookingAction(), { __enumName: "TUNA_AND_CORN" });
  static COOKED_SUNLIGHT_ANTELOPE = Object.assign(new CookingAction(), { __enumName: "COOKED_SUNLIGHT_ANTELOPE" });
  static TUNA_POTATO = Object.assign(new CookingAction(), { __enumName: "TUNA_POTATO" });
  static GIANT_KRILL = Object.assign(new CookingAction(), { __enumName: "GIANT_KRILL" });
  static ADMIRAL_PIE = Object.assign(new CookingAction(), { __enumName: "ADMIRAL_PIE" });
  static JUMBO_SQUID = Object.assign(new CookingAction(), { __enumName: "JUMBO_SQUID" });
  static SACRED_EEL = Object.assign(new CookingAction(), { __enumName: "SACRED_EEL" });
  static HADDOCK = Object.assign(new CookingAction(), { __enumName: "HADDOCK" });
  static DRAGONFRUIT_PIE = Object.assign(new CookingAction(), { __enumName: "DRAGONFRUIT_PIE" });
  static RAINBOW_CRAB_MEAT = Object.assign(new CookingAction(), { __enumName: "RAINBOW_CRAB_MEAT" });
  static YELLOWFIN = Object.assign(new CookingAction(), { __enumName: "YELLOWFIN" });
  static SHARK = Object.assign(new CookingAction(), { __enumName: "SHARK" });
  static SEA_TURTLE = Object.assign(new CookingAction(), { __enumName: "SEA_TURTLE" });
  static COOKED_DASHING_KEBBIT = Object.assign(new CookingAction(), { __enumName: "COOKED_DASHING_KEBBIT" });
  static HALIBUT = Object.assign(new CookingAction(), { __enumName: "HALIBUT" });
  static ANGLERFISH = Object.assign(new CookingAction(), { __enumName: "ANGLERFISH" });
  static WILD_PIE = Object.assign(new CookingAction(), { __enumName: "WILD_PIE" });
  static BLUEFIN = Object.assign(new CookingAction(), { __enumName: "BLUEFIN" });
  static DARK_CRAB = Object.assign(new CookingAction(), { __enumName: "DARK_CRAB" });
  static MANTA_RAY = Object.assign(new CookingAction(), { __enumName: "MANTA_RAY" });
  static MARLIN = Object.assign(new CookingAction(), { __enumName: "MARLIN" });
  static COOKED_MOONLIGHT_ANTELOPE = Object.assign(new CookingAction(), { __enumName: "COOKED_MOONLIGHT_ANTELOPE" });
  static SUMMER_PIE = Object.assign(new CookingAction(), { __enumName: "SUMMER_PIE" });
  name() { return this.__enumName; }
  static values() { return [CookingAction.SINEW, CookingAction.ANCHOVIES, CookingAction.COOKED_CHICKEN, CookingAction.COOKED_MEAT, CookingAction.COOKED_RABBIT, CookingAction.SHRIMPS, CookingAction.BREAD, CookingAction.SARDINE, CookingAction.UGTHANKI_MEAT, CookingAction.POISON_KARAMBWAN, CookingAction.HERRING, CookingAction.FRUIT_BLAST, CookingAction.GUPPY, CookingAction.BAKED_POTATO, CookingAction.PINEAPPLE_PUNCH, CookingAction.SPICY_SAUCE, CookingAction.MACKEREL, CookingAction.REDBERRY_PIE, CookingAction.TOAD_CRUNCHIES, CookingAction.CHILLI_CON_CARNE, CookingAction.ROAST_BIRD_MEAT, CookingAction.THIN_SNAIL_MEAT, CookingAction.SPICY_CRUNCHIES, CookingAction.SCRAMBLED_EGG, CookingAction.WORM_CRUNCHIES, CookingAction.CIDER, CookingAction.TROUT, CookingAction.ROAST_RABBIT, CookingAction.SPIDER_ON_SHAFT, CookingAction.SPIDER_ON_STICK, CookingAction.CHOCCHIP_CRUNCHIES, CookingAction.LEAN_SNAIL_MEAT, CookingAction.COD, CookingAction.WIZARD_BLIZZARD, CookingAction.DWARVEN_STOUT, CookingAction.CAVEFISH, CookingAction.CUP_OF_TEA, CookingAction.PIKE, CookingAction.MEAT_PIE, CookingAction.SHORT_GREEN_GUY, CookingAction.SERVERY_MEAT_PIE, CookingAction.POT_OF_CREAM, CookingAction.ROAST_BEAST_MEAT, CookingAction.RED_CRAB_MEAT, CookingAction.COOKED_CRAB_MEAT, CookingAction.FAT_SNAIL_MEAT, CookingAction.EGG_AND_TOMATO, CookingAction.COOKED_WILD_KEBBIT, CookingAction.ASGARNIAN_ALE, CookingAction.SALMON, CookingAction.STEW, CookingAction.FRUIT_BATTA, CookingAction.SERVERY_STEW, CookingAction.TOAD_BATTA, CookingAction.WORM_BATTA, CookingAction.COOKED_SLIMY_EEL, CookingAction.SWEETCORN, CookingAction.VEGETABLE_BATTA, CookingAction.MUD_PIE, CookingAction.CHEESE_AND_TOMATO_BATTA, CookingAction.GREENMANS_ALE, CookingAction.COOKED_BREAM, CookingAction.COOKED_MOSS_LIZARD, CookingAction.ROASTED_CHOMPY, CookingAction.TUNA, CookingAction.APPLE_PIE, CookingAction.WORM_HOLE, CookingAction.COOKED_KARAMBWAN, CookingAction.COOKED_LARUPIA, CookingAction.FISHCAKE, CookingAction.COOKED_BARBTAILED_KEBBIT, CookingAction.DRUNK_DRAGON, CookingAction.TETRA, CookingAction.CHOC_SATURDAY, CookingAction.GARDEN_PIE, CookingAction.WIZARDS_MIND_BOMB, CookingAction.RAINBOW_FISH, CookingAction.PLAIN_PIZZA, CookingAction.VEG_BALL, CookingAction.JUG_OF_WINE, CookingAction.BLURBERRY_SPECIAL, CookingAction.PAT_OF_BUTTER, CookingAction.CAVE_EEL, CookingAction.POTATO_WITH_BUTTER, CookingAction.DRAGON_BITTER, CookingAction.LOBSTER, CookingAction.CAKE, CookingAction.TANGLED_TOADS_LEGS, CookingAction.COOKED_GRAAHK, CookingAction.COOKED_JUBBLY, CookingAction.CHILLI_POTATO, CookingAction.FRIED_ONIONS, CookingAction.CHOCOLATE_BOMB, CookingAction.BASS, CookingAction.MOONLIGHT_MEAD, CookingAction.SWORDFISH, CookingAction.MEAT_PIZZA, CookingAction.CATFISH, CookingAction.FRIED_MUSHROOMS, CookingAction.POTATO_WITH_CHEESE, CookingAction.FISH_PIE, CookingAction.CHEESE, CookingAction.BLUE_CRAB_MEAT, CookingAction.AXEMANS_FOLLY, CookingAction.COOKED_OOMLIE_WRAP, CookingAction.CHOCOLATE_CAKE, CookingAction.COOKED_KYATT, CookingAction.EGG_POTATO, CookingAction.BOTANICAL_PIE, CookingAction.LAVA_EEL, CookingAction.CHEFS_DELIGHT, CookingAction.ANCHOVY_PIZZA, CookingAction.SWORDTIP_SQUID, CookingAction.MUSHROOM_AND_ONION, CookingAction.PITTA_BREAD, CookingAction.UGTHANKI_KEBAB_FRESH, CookingAction.PYRE_FOX, CookingAction.SLAYERS_RESPITE, CookingAction.MUSHROOM_PIE, CookingAction.CURRY, CookingAction.MONKFISH, CookingAction.MUSHROOM_POTATO, CookingAction.PINEAPPLE_PIZZA, CookingAction.WINE_OF_ZAMORAK, CookingAction.SERVERY_PINEAPPLE_PIZZA, CookingAction.TUNA_AND_CORN, CookingAction.COOKED_SUNLIGHT_ANTELOPE, CookingAction.TUNA_POTATO, CookingAction.GIANT_KRILL, CookingAction.ADMIRAL_PIE, CookingAction.JUMBO_SQUID, CookingAction.SACRED_EEL, CookingAction.HADDOCK, CookingAction.DRAGONFRUIT_PIE, CookingAction.RAINBOW_CRAB_MEAT, CookingAction.YELLOWFIN, CookingAction.SHARK, CookingAction.SEA_TURTLE, CookingAction.COOKED_DASHING_KEBBIT, CookingAction.HALIBUT, CookingAction.ANGLERFISH, CookingAction.WILD_PIE, CookingAction.BLUEFIN, CookingAction.DARK_CRAB, CookingAction.MANTA_RAY, CookingAction.MARLIN, CookingAction.COOKED_MOONLIGHT_ANTELOPE, CookingAction.SUMMER_PIE]; }

  itemId = 0;
  level = 0;
  xp;
  isMembersOverride;

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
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

  isIsMembersOverride() {
    return this.isMembersOverride;
  }

  setIsMembersOverride(v) {
    this.isMembersOverride = v;
  }

  static __ctorParams = {
    3: [{ type: "int" }, { type: "int" }, { type: "float" }],
  };

  __chain4(a0, a1, a2, a3) {
    this.itemId = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.level = a1;
    if (typeof a1 === 'function') a1.test = a1;
    this.xp = a2;
    if (typeof a2 === 'function') a2.test = a2;
    this.isMembersOverride = a3;
    if (typeof a3 === 'function') a3.test = a3;
  }

  constructor(itemId, level, xp) {
    this.__chain4(itemId, level, xp, false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (CookingAction.__clinitDone) return;
    CookingAction.__clinitDone = true;
  }

  isMembers(itemManager) {
    return (this.isMembersOverride() || ItemSkillAction.super_.isMembers(itemManager));
  }

}

