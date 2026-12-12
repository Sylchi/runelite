import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Joiner } from '../../../../../../tools/runtime/com/google/common/base/Joiner.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class HunterAreaLocation {
  static ALDARIN_NORTH = Object.assign(new HunterAreaLocation(), { __enumName: "ALDARIN_NORTH" });
  static ALDARIN_WEST = Object.assign(new HunterAreaLocation(), { __enumName: "ALDARIN_WEST" });
  static AUBURNVALE_NORTH = Object.assign(new HunterAreaLocation(), { __enumName: "AUBURNVALE_NORTH" });
  static AUBURNVALE_WEST = Object.assign(new HunterAreaLocation(), { __enumName: "AUBURNVALE_WEST" });
  static AVIUM_SAVANNAH = Object.assign(new HunterAreaLocation(), { __enumName: "AVIUM_SAVANNAH" });
  static AVIUM_SAVANNAH_EAST = Object.assign(new HunterAreaLocation(), { __enumName: "AVIUM_SAVANNAH_EAST" });
  static BONEYARD_HUNTER_AREA = Object.assign(new HunterAreaLocation(), { __enumName: "BONEYARD_HUNTER_AREA" });
  static CANIFIS_HUNTER_AREA1 = Object.assign(new HunterAreaLocation(), { __enumName: "CANIFIS_HUNTER_AREA1" });
  static CANIFIS_HUNTER_AREA2 = Object.assign(new HunterAreaLocation(), { __enumName: "CANIFIS_HUNTER_AREA2" });
  static CHARRED_ISLAND = Object.assign(new HunterAreaLocation(), { __enumName: "CHARRED_ISLAND" });
  static FALCONRY = Object.assign(new HunterAreaLocation(), { __enumName: "FALCONRY" });
  static FELDIP_HUNTER_AREA = Object.assign(new HunterAreaLocation(), { __enumName: "FELDIP_HUNTER_AREA" });
  static FOSSIL_ISLAND1 = Object.assign(new HunterAreaLocation(), { __enumName: "FOSSIL_ISLAND1" });
  static FOSSIL_ISLAND2 = Object.assign(new HunterAreaLocation(), { __enumName: "FOSSIL_ISLAND2" });
  static FOSSIL_ISLAND3 = Object.assign(new HunterAreaLocation(), { __enumName: "FOSSIL_ISLAND3" });
  static FOSSIL_ISLAND4 = Object.assign(new HunterAreaLocation(), { __enumName: "FOSSIL_ISLAND4" });
  static FOSSIL_ISLAND5 = Object.assign(new HunterAreaLocation(), { __enumName: "FOSSIL_ISLAND5" });
  static FOSSIL_ISLAND_UNDERWATER = Object.assign(new HunterAreaLocation(), { __enumName: "FOSSIL_ISLAND_UNDERWATER" });
  static GWENITH_HUNTER_AREA_OUTSIDE = Object.assign(new HunterAreaLocation(), { __enumName: "GWENITH_HUNTER_AREA_OUTSIDE" });
  static GWENITH_HUNTER_AREA_INSIDE = Object.assign(new HunterAreaLocation(), { __enumName: "GWENITH_HUNTER_AREA_INSIDE" });
  static ISLE_OF_SOULS_NORTH = Object.assign(new HunterAreaLocation(), { __enumName: "ISLE_OF_SOULS_NORTH" });
  static ISLE_OF_SOULS_NORTH_WEST = Object.assign(new HunterAreaLocation(), { __enumName: "ISLE_OF_SOULS_NORTH_WEST" });
  static ISLE_OF_SOULS_SOUTH_WEST = Object.assign(new HunterAreaLocation(), { __enumName: "ISLE_OF_SOULS_SOUTH_WEST" });
  static HUNTER_GUILD_CAVERNS = Object.assign(new HunterAreaLocation(), { __enumName: "HUNTER_GUILD_CAVERNS" });
  static HUNTER_GUILD_NORTH = Object.assign(new HunterAreaLocation(), { __enumName: "HUNTER_GUILD_NORTH" });
  static HUNTER_GUILD_SOUTHEAST = Object.assign(new HunterAreaLocation(), { __enumName: "HUNTER_GUILD_SOUTHEAST" });
  static HUNTER_GUILD_WEST = Object.assign(new HunterAreaLocation(), { __enumName: "HUNTER_GUILD_WEST" });
  static KARAMJA_HUNTER_AREA = Object.assign(new HunterAreaLocation(), { __enumName: "KARAMJA_HUNTER_AREA" });
  static KEBOS_SWAMP = Object.assign(new HunterAreaLocation(), { __enumName: "KEBOS_SWAMP" });
  static KOUREND_WOODLAND_CENTER = Object.assign(new HunterAreaLocation(), { __enumName: "KOUREND_WOODLAND_CENTER" });
  static KOUREND_WOODLAND_NORTH_WEST = Object.assign(new HunterAreaLocation(), { __enumName: "KOUREND_WOODLAND_NORTH_WEST" });
  static KOUREND_WOODLAND_SOUTH = Object.assign(new HunterAreaLocation(), { __enumName: "KOUREND_WOODLAND_SOUTH" });
  static LOCUS_OASIS = Object.assign(new HunterAreaLocation(), { __enumName: "LOCUS_OASIS" });
  static LAKE_MOLCH = Object.assign(new HunterAreaLocation(), { __enumName: "LAKE_MOLCH" });
  static MONS_GRATIA = Object.assign(new HunterAreaLocation(), { __enumName: "MONS_GRATIA" });
  static NECROPOLIS = Object.assign(new HunterAreaLocation(), { __enumName: "NECROPOLIS" });
  static OURANIA_HUNTER_AREA_EAST = Object.assign(new HunterAreaLocation(), { __enumName: "OURANIA_HUNTER_AREA_EAST" });
  static OURANIA_HUNTER_AREA_SOUTH = Object.assign(new HunterAreaLocation(), { __enumName: "OURANIA_HUNTER_AREA_SOUTH" });
  static PISCATORIS_HUNTER_AREA = Object.assign(new HunterAreaLocation(), { __enumName: "PISCATORIS_HUNTER_AREA" });
  static PORT_PISCARILIUS_BEACH = Object.assign(new HunterAreaLocation(), { __enumName: "PORT_PISCARILIUS_BEACH" });
  static RALOS_RISE = Object.assign(new HunterAreaLocation(), { __enumName: "RALOS_RISE" });
  static RELLEKA_HUNTER_AREA = Object.assign(new HunterAreaLocation(), { __enumName: "RELLEKA_HUNTER_AREA" });
  static SLEPE_NORTH = Object.assign(new HunterAreaLocation(), { __enumName: "SLEPE_NORTH" });
  static TLATI_RAINFOREST_EAST = Object.assign(new HunterAreaLocation(), { __enumName: "TLATI_RAINFOREST_EAST" });
  static TLATI_RAINFOREST_NORTH = Object.assign(new HunterAreaLocation(), { __enumName: "TLATI_RAINFOREST_NORTH" });
  static TLATI_RAINFOREST_CENTER = Object.assign(new HunterAreaLocation(), { __enumName: "TLATI_RAINFOREST_CENTER" });
  static TLATI_RAINFOREST_SOUTH = Object.assign(new HunterAreaLocation(), { __enumName: "TLATI_RAINFOREST_SOUTH" });
  static UZER_HUNTER_AREA = Object.assign(new HunterAreaLocation(), { __enumName: "UZER_HUNTER_AREA" });
  static VAMPYRIUM_EAST = Object.assign(new HunterAreaLocation(), { __enumName: "VAMPYRIUM_EAST" });
  static VAMPYRIUM_WEST = Object.assign(new HunterAreaLocation(), { __enumName: "VAMPYRIUM_WEST" });
  static VAMPYRIUM_NORTH = Object.assign(new HunterAreaLocation(), { __enumName: "VAMPYRIUM_NORTH" });
  static WILDERNESS = Object.assign(new HunterAreaLocation(), { __enumName: "WILDERNESS" });
  static WYRMSCRAIG = Object.assign(new HunterAreaLocation(), { __enumName: "WYRMSCRAIG" });
  name() { return this.__enumName; }
  static values() { return [HunterAreaLocation.ALDARIN_NORTH, HunterAreaLocation.ALDARIN_WEST, HunterAreaLocation.AUBURNVALE_NORTH, HunterAreaLocation.AUBURNVALE_WEST, HunterAreaLocation.AVIUM_SAVANNAH, HunterAreaLocation.AVIUM_SAVANNAH_EAST, HunterAreaLocation.BONEYARD_HUNTER_AREA, HunterAreaLocation.CANIFIS_HUNTER_AREA1, HunterAreaLocation.CANIFIS_HUNTER_AREA2, HunterAreaLocation.CHARRED_ISLAND, HunterAreaLocation.FALCONRY, HunterAreaLocation.FELDIP_HUNTER_AREA, HunterAreaLocation.FOSSIL_ISLAND1, HunterAreaLocation.FOSSIL_ISLAND2, HunterAreaLocation.FOSSIL_ISLAND3, HunterAreaLocation.FOSSIL_ISLAND4, HunterAreaLocation.FOSSIL_ISLAND5, HunterAreaLocation.FOSSIL_ISLAND_UNDERWATER, HunterAreaLocation.GWENITH_HUNTER_AREA_OUTSIDE, HunterAreaLocation.GWENITH_HUNTER_AREA_INSIDE, HunterAreaLocation.ISLE_OF_SOULS_NORTH, HunterAreaLocation.ISLE_OF_SOULS_NORTH_WEST, HunterAreaLocation.ISLE_OF_SOULS_SOUTH_WEST, HunterAreaLocation.HUNTER_GUILD_CAVERNS, HunterAreaLocation.HUNTER_GUILD_NORTH, HunterAreaLocation.HUNTER_GUILD_SOUTHEAST, HunterAreaLocation.HUNTER_GUILD_WEST, HunterAreaLocation.KARAMJA_HUNTER_AREA, HunterAreaLocation.KEBOS_SWAMP, HunterAreaLocation.KOUREND_WOODLAND_CENTER, HunterAreaLocation.KOUREND_WOODLAND_NORTH_WEST, HunterAreaLocation.KOUREND_WOODLAND_SOUTH, HunterAreaLocation.LOCUS_OASIS, HunterAreaLocation.LAKE_MOLCH, HunterAreaLocation.MONS_GRATIA, HunterAreaLocation.NECROPOLIS, HunterAreaLocation.OURANIA_HUNTER_AREA_EAST, HunterAreaLocation.OURANIA_HUNTER_AREA_SOUTH, HunterAreaLocation.PISCATORIS_HUNTER_AREA, HunterAreaLocation.PORT_PISCARILIUS_BEACH, HunterAreaLocation.RALOS_RISE, HunterAreaLocation.RELLEKA_HUNTER_AREA, HunterAreaLocation.SLEPE_NORTH, HunterAreaLocation.TLATI_RAINFOREST_EAST, HunterAreaLocation.TLATI_RAINFOREST_NORTH, HunterAreaLocation.TLATI_RAINFOREST_CENTER, HunterAreaLocation.TLATI_RAINFOREST_SOUTH, HunterAreaLocation.UZER_HUNTER_AREA, HunterAreaLocation.VAMPYRIUM_EAST, HunterAreaLocation.VAMPYRIUM_WEST, HunterAreaLocation.VAMPYRIUM_NORTH, HunterAreaLocation.WILDERNESS, HunterAreaLocation.WYRMSCRAIG]; }

  location;
  tooltip;

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  getTooltip() {
    return this.tooltip;
  }

  setTooltip(v) {
    this.tooltip = v;
  }

  static __ctorParams = {
    2: [{ type: "WorldPoint", ctor: () => WorldPoint }, { type: "HunterCreature" }],
  };

  constructor(location, creatures) {
    (this.location = location);
    (this.tooltip = Joiner.on("<br>").join(creatures));
  }

  static __clinitDone = false;
  static __clinit() {
    if (HunterAreaLocation.__clinitDone) return;
    HunterAreaLocation.__clinitDone = true;
  }

}


export class HunterCreature {
  static BARB_TAILED_KEBBIT = Object.assign(new HunterCreature(), { __enumName: "BARB_TAILED_KEBBIT" });
  static BLACK_CHINCHOMPA = Object.assign(new HunterCreature(), { __enumName: "BLACK_CHINCHOMPA" });
  static BLACK_SALAMANDER = Object.assign(new HunterCreature(), { __enumName: "BLACK_SALAMANDER" });
  static BLACK_WARLOCK = Object.assign(new HunterCreature(), { __enumName: "BLACK_WARLOCK" });
  static BLUEGILL = Object.assign(new HunterCreature(), { __enumName: "BLUEGILL" });
  static CARNIVOROUS_CHINCHOMPA = Object.assign(new HunterCreature(), { __enumName: "CARNIVOROUS_CHINCHOMPA" });
  static CERULEAN_TWITCH = Object.assign(new HunterCreature(), { __enumName: "CERULEAN_TWITCH" });
  static CHINCHOMPA = Object.assign(new HunterCreature(), { __enumName: "CHINCHOMPA" });
  static COMMON_KEBBIT = Object.assign(new HunterCreature(), { __enumName: "COMMON_KEBBIT" });
  static COMMON_TENCH = Object.assign(new HunterCreature(), { __enumName: "COMMON_TENCH" });
  static COPPER_LONGTAIL = Object.assign(new HunterCreature(), { __enumName: "COPPER_LONGTAIL" });
  static CRIMSON_SWIFT = Object.assign(new HunterCreature(), { __enumName: "CRIMSON_SWIFT" });
  static DARK_KEBBIT = Object.assign(new HunterCreature(), { __enumName: "DARK_KEBBIT" });
  static DASHING_KEBBIT = Object.assign(new HunterCreature(), { __enumName: "DASHING_KEBBIT" });
  static DESERT_DEVIL = Object.assign(new HunterCreature(), { __enumName: "DESERT_DEVIL" });
  static EMBERTAILED_JERBOA = Object.assign(new HunterCreature(), { __enumName: "EMBERTAILED_JERBOA" });
  static FELDIP_WEASEL = Object.assign(new HunterCreature(), { __enumName: "FELDIP_WEASEL" });
  static FERRET = Object.assign(new HunterCreature(), { __enumName: "FERRET" });
  static FISH_SHOAL = Object.assign(new HunterCreature(), { __enumName: "FISH_SHOAL" });
  static GOLDEN_WARBLER = Object.assign(new HunterCreature(), { __enumName: "GOLDEN_WARBLER" });
  static GREATER_SIREN = Object.assign(new HunterCreature(), { __enumName: "GREATER_SIREN" });
  static HERBIBOAR = Object.assign(new HunterCreature(), { __enumName: "HERBIBOAR" });
  static HORNED_GRAAHK = Object.assign(new HunterCreature(), { __enumName: "HORNED_GRAAHK" });
  static LETVEK = Object.assign(new HunterCreature(), { __enumName: "LETVEK" });
  static MOONLIGHT_ANTELOPE = Object.assign(new HunterCreature(), { __enumName: "MOONLIGHT_ANTELOPE" });
  static MOTTLED_EEL = Object.assign(new HunterCreature(), { __enumName: "MOTTLED_EEL" });
  static ORANGE_SALAMANDER = Object.assign(new HunterCreature(), { __enumName: "ORANGE_SALAMANDER" });
  static POLAR_KEBBIT = Object.assign(new HunterCreature(), { __enumName: "POLAR_KEBBIT" });
  static PRICKLY_KEBBIT = Object.assign(new HunterCreature(), { __enumName: "PRICKLY_KEBBIT" });
  static PYRE_FOX = Object.assign(new HunterCreature(), { __enumName: "PYRE_FOX" });
  static RAZOR_BACKED_KEBBIT = Object.assign(new HunterCreature(), { __enumName: "RAZOR_BACKED_KEBBIT" });
  static RED_SALAMANDER = Object.assign(new HunterCreature(), { __enumName: "RED_SALAMANDER" });
  static RUBY_HARVEST = Object.assign(new HunterCreature(), { __enumName: "RUBY_HARVEST" });
  static SABRE_TOOTHED_KEBBIT = Object.assign(new HunterCreature(), { __enumName: "SABRE_TOOTHED_KEBBIT" });
  static SABRE_TOOTHED_KYATT = Object.assign(new HunterCreature(), { __enumName: "SABRE_TOOTHED_KYATT" });
  static SANDWORMS = Object.assign(new HunterCreature(), { __enumName: "SANDWORMS" });
  static SAPPHIRE_GLACIALIS = Object.assign(new HunterCreature(), { __enumName: "SAPPHIRE_GLACIALIS" });
  static SNOWY_KNIGHT = Object.assign(new HunterCreature(), { __enumName: "SNOWY_KNIGHT" });
  static SPINED_LARUPIA = Object.assign(new HunterCreature(), { __enumName: "SPINED_LARUPIA" });
  static SPOTTED_KEBBIT = Object.assign(new HunterCreature(), { __enumName: "SPOTTED_KEBBIT" });
  static STYMPHIKE = Object.assign(new HunterCreature(), { __enumName: "STYMPHIKE" });
  static SUNLIGHT_ANTELOPE = Object.assign(new HunterCreature(), { __enumName: "SUNLIGHT_ANTELOPE" });
  static SUNLIGHT_MOTH = Object.assign(new HunterCreature(), { __enumName: "SUNLIGHT_MOTH" });
  static SWAMP_LIZARD = Object.assign(new HunterCreature(), { __enumName: "SWAMP_LIZARD" });
  static TECU_SALAMANDER = Object.assign(new HunterCreature(), { __enumName: "TECU_SALAMANDER" });
  static TROPICAL_WAGTAIL = Object.assign(new HunterCreature(), { __enumName: "TROPICAL_WAGTAIL" });
  static WHITE_RABBIT = Object.assign(new HunterCreature(), { __enumName: "WHITE_RABBIT" });
  static WILD_KEBBIT = Object.assign(new HunterCreature(), { __enumName: "WILD_KEBBIT" });
  static WYRMSCRAIG_GOAT = Object.assign(new HunterCreature(), { __enumName: "WYRMSCRAIG_GOAT" });
  name() { return this.__enumName; }
  static values() { return [HunterCreature.BARB_TAILED_KEBBIT, HunterCreature.BLACK_CHINCHOMPA, HunterCreature.BLACK_SALAMANDER, HunterCreature.BLACK_WARLOCK, HunterCreature.BLUEGILL, HunterCreature.CARNIVOROUS_CHINCHOMPA, HunterCreature.CERULEAN_TWITCH, HunterCreature.CHINCHOMPA, HunterCreature.COMMON_KEBBIT, HunterCreature.COMMON_TENCH, HunterCreature.COPPER_LONGTAIL, HunterCreature.CRIMSON_SWIFT, HunterCreature.DARK_KEBBIT, HunterCreature.DASHING_KEBBIT, HunterCreature.DESERT_DEVIL, HunterCreature.EMBERTAILED_JERBOA, HunterCreature.FELDIP_WEASEL, HunterCreature.FERRET, HunterCreature.FISH_SHOAL, HunterCreature.GOLDEN_WARBLER, HunterCreature.GREATER_SIREN, HunterCreature.HERBIBOAR, HunterCreature.HORNED_GRAAHK, HunterCreature.LETVEK, HunterCreature.MOONLIGHT_ANTELOPE, HunterCreature.MOTTLED_EEL, HunterCreature.ORANGE_SALAMANDER, HunterCreature.POLAR_KEBBIT, HunterCreature.PRICKLY_KEBBIT, HunterCreature.PYRE_FOX, HunterCreature.RAZOR_BACKED_KEBBIT, HunterCreature.RED_SALAMANDER, HunterCreature.RUBY_HARVEST, HunterCreature.SABRE_TOOTHED_KEBBIT, HunterCreature.SABRE_TOOTHED_KYATT, HunterCreature.SANDWORMS, HunterCreature.SAPPHIRE_GLACIALIS, HunterCreature.SNOWY_KNIGHT, HunterCreature.SPINED_LARUPIA, HunterCreature.SPOTTED_KEBBIT, HunterCreature.STYMPHIKE, HunterCreature.SUNLIGHT_ANTELOPE, HunterCreature.SUNLIGHT_MOTH, HunterCreature.SWAMP_LIZARD, HunterCreature.TECU_SALAMANDER, HunterCreature.TROPICAL_WAGTAIL, HunterCreature.WHITE_RABBIT, HunterCreature.WILD_KEBBIT, HunterCreature.WYRMSCRAIG_GOAT]; }

  name;
  level = 0;

  static __clinitDone = false;
  static __clinit() {
    if (HunterCreature.__clinitDone) return;
    HunterCreature.__clinitDone = true;
  }

  toString() {
    return (((this.name + " (") + this.level) + ")");
  }

}

