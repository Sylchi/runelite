import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { NamedSkillAction } from './NamedSkillAction.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class HunterAction {
  static CHOMPY_BIRD = Object.assign(new HunterAction(), { __enumName: "CHOMPY_BIRD" });
  static POLAR_KEBBIT = Object.assign(new HunterAction(), { __enumName: "POLAR_KEBBIT" });
  static CRIMSON_SWIFT = Object.assign(new HunterAction(), { __enumName: "CRIMSON_SWIFT" });
  static COMMON_KEBBIT = Object.assign(new HunterAction(), { __enumName: "COMMON_KEBBIT" });
  static GOLDEN_WARBLER = Object.assign(new HunterAction(), { __enumName: "GOLDEN_WARBLER" });
  static REGULAR_BIRD_HOUSE = Object.assign(new HunterAction(), { __enumName: "REGULAR_BIRD_HOUSE" });
  static FELDIP_WEASEL = Object.assign(new HunterAction(), { __enumName: "FELDIP_WEASEL" });
  static COPPER_LONGTAIL = Object.assign(new HunterAction(), { __enumName: "COPPER_LONGTAIL" });
  static CERULEAN_TWITCH = Object.assign(new HunterAction(), { __enumName: "CERULEAN_TWITCH" });
  static DESERT_DEVIL = Object.assign(new HunterAction(), { __enumName: "DESERT_DEVIL" });
  static OAK_BIRD_HOUSE = Object.assign(new HunterAction(), { __enumName: "OAK_BIRD_HOUSE" });
  static RUBY_HARVEST = Object.assign(new HunterAction(), { __enumName: "RUBY_HARVEST" });
  static BABY_IMPLING = Object.assign(new HunterAction(), { __enumName: "BABY_IMPLING" });
  static TROPICAL_WAGTAIL = Object.assign(new HunterAction(), { __enumName: "TROPICAL_WAGTAIL" });
  static MOSS_LIZARD = Object.assign(new HunterAction(), { __enumName: "MOSS_LIZARD" });
  static RED_CRAB = Object.assign(new HunterAction(), { __enumName: "RED_CRAB" });
  static YOUNG_IMPLING = Object.assign(new HunterAction(), { __enumName: "YOUNG_IMPLING" });
  static WILD_KEBBIT = Object.assign(new HunterAction(), { __enumName: "WILD_KEBBIT" });
  static WILLOW_BIRD_HOUSE = Object.assign(new HunterAction(), { __enumName: "WILLOW_BIRD_HOUSE" });
  static SAPPHIRE_GLACIALIS = Object.assign(new HunterAction(), { __enumName: "SAPPHIRE_GLACIALIS" });
  static FERRET = Object.assign(new HunterAction(), { __enumName: "FERRET" });
  static WHITE_RABBIT = Object.assign(new HunterAction(), { __enumName: "WHITE_RABBIT" });
  static GOURMET_IMPLING = Object.assign(new HunterAction(), { __enumName: "GOURMET_IMPLING" });
  static SWAMP_LIZARD = Object.assign(new HunterAction(), { __enumName: "SWAMP_LIZARD" });
  static SPINED_LARUPIA = Object.assign(new HunterAction(), { __enumName: "SPINED_LARUPIA" });
  static BARB_TAILED_KEBBIT = Object.assign(new HunterAction(), { __enumName: "BARB_TAILED_KEBBIT" });
  static TEAK_BIRD_HOUSE = Object.assign(new HunterAction(), { __enumName: "TEAK_BIRD_HOUSE" });
  static SNOWY_KNIGHT = Object.assign(new HunterAction(), { __enumName: "SNOWY_KNIGHT" });
  static EARTH_IMPLING = Object.assign(new HunterAction(), { __enumName: "EARTH_IMPLING" });
  static PRICKLY_KEBBIT = Object.assign(new HunterAction(), { __enumName: "PRICKLY_KEBBIT" });
  static EMBERTAILED_JERBOA = Object.assign(new HunterAction(), { __enumName: "EMBERTAILED_JERBOA" });
  static HORNED_GRAAHK = Object.assign(new HunterAction(), { __enumName: "HORNED_GRAAHK" });
  static ESSENCE_IMPLING = Object.assign(new HunterAction(), { __enumName: "ESSENCE_IMPLING" });
  static SPOTTED_KEBBIT = Object.assign(new HunterAction(), { __enumName: "SPOTTED_KEBBIT" });
  static MAPLE_BIRD_HOUSE = Object.assign(new HunterAction(), { __enumName: "MAPLE_BIRD_HOUSE" });
  static BLACK_WARLOCK = Object.assign(new HunterAction(), { __enumName: "BLACK_WARLOCK" });
  static ORANGE_SALAMANDER = Object.assign(new HunterAction(), { __enumName: "ORANGE_SALAMANDER" });
  static BLUE_CRAB = Object.assign(new HunterAction(), { __enumName: "BLUE_CRAB" });
  static RAZOR_BACKED_KEBBIT = Object.assign(new HunterAction(), { __enumName: "RAZOR_BACKED_KEBBIT" });
  static MAHOGANY_BIRD_HOUSE = Object.assign(new HunterAction(), { __enumName: "MAHOGANY_BIRD_HOUSE" });
  static ECLECTIC_IMPLING = Object.assign(new HunterAction(), { __enumName: "ECLECTIC_IMPLING" });
  static SABRE_TOOTHED_KEBBIT = Object.assign(new HunterAction(), { __enumName: "SABRE_TOOTHED_KEBBIT" });
  static CHINCHOMPA = Object.assign(new HunterAction(), { __enumName: "CHINCHOMPA" });
  static SABRE_TOOTHED_KYATT = Object.assign(new HunterAction(), { __enumName: "SABRE_TOOTHED_KYATT" });
  static DARK_KEBBIT = Object.assign(new HunterAction(), { __enumName: "DARK_KEBBIT" });
  static PYRE_FOX = Object.assign(new HunterAction(), { __enumName: "PYRE_FOX" });
  static NATURE_IMPLING = Object.assign(new HunterAction(), { __enumName: "NATURE_IMPLING" });
  static RED_SALAMANDER = Object.assign(new HunterAction(), { __enumName: "RED_SALAMANDER" });
  static YEW_BIRD_HOUSE = Object.assign(new HunterAction(), { __enumName: "YEW_BIRD_HOUSE" });
  static MANIACAL_MONKEY = Object.assign(new HunterAction(), { __enumName: "MANIACAL_MONKEY" });
  static CARNIVOROUS_CHINCHOMPA = Object.assign(new HunterAction(), { __enumName: "CARNIVOROUS_CHINCHOMPA" });
  static MAGPIE_IMPLING = Object.assign(new HunterAction(), { __enumName: "MAGPIE_IMPLING" });
  static SUNLIGHT_MOTH = Object.assign(new HunterAction(), { __enumName: "SUNLIGHT_MOTH" });
  static MAGPIE_IMPLING_GIELINOR = Object.assign(new HunterAction(), { __enumName: "MAGPIE_IMPLING_GIELINOR" });
  static BLACK_SALAMANDER = Object.assign(new HunterAction(), { __enumName: "BLACK_SALAMANDER" });
  static DASHING_KEBBIT = Object.assign(new HunterAction(), { __enumName: "DASHING_KEBBIT" });
  static SUNLIGHT_ANTELOPE = Object.assign(new HunterAction(), { __enumName: "SUNLIGHT_ANTELOPE" });
  static BLACK_CHINCHOMPA = Object.assign(new HunterAction(), { __enumName: "BLACK_CHINCHOMPA" });
  static NINJA_IMPLING = Object.assign(new HunterAction(), { __enumName: "NINJA_IMPLING" });
  static NINJA_IMPLING_GIELINOR = Object.assign(new HunterAction(), { __enumName: "NINJA_IMPLING_GIELINOR" });
  static MAGIC_BIRD_HOUSE = Object.assign(new HunterAction(), { __enumName: "MAGIC_BIRD_HOUSE" });
  static MOONLIGHT_MOTH = Object.assign(new HunterAction(), { __enumName: "MOONLIGHT_MOTH" });
  static RAINBOW_CRAB = Object.assign(new HunterAction(), { __enumName: "RAINBOW_CRAB" });
  static TECU_SALAMANDER = Object.assign(new HunterAction(), { __enumName: "TECU_SALAMANDER" });
  static CRYSTAL_IMPLING = Object.assign(new HunterAction(), { __enumName: "CRYSTAL_IMPLING" });
  static DRAGON_IMPLING = Object.assign(new HunterAction(), { __enumName: "DRAGON_IMPLING" });
  static DRAGON_IMPLING_GIELINOR = Object.assign(new HunterAction(), { __enumName: "DRAGON_IMPLING_GIELINOR" });
  static LUCKY_IMPLING = Object.assign(new HunterAction(), { __enumName: "LUCKY_IMPLING" });
  static REDWOOD_BIRD_HOUSE = Object.assign(new HunterAction(), { __enumName: "REDWOOD_BIRD_HOUSE" });
  static MOONLIGHT_ANTELOPE = Object.assign(new HunterAction(), { __enumName: "MOONLIGHT_ANTELOPE" });
  name() { return this.__enumName; }
  static values() { return [HunterAction.CHOMPY_BIRD, HunterAction.POLAR_KEBBIT, HunterAction.CRIMSON_SWIFT, HunterAction.COMMON_KEBBIT, HunterAction.GOLDEN_WARBLER, HunterAction.REGULAR_BIRD_HOUSE, HunterAction.FELDIP_WEASEL, HunterAction.COPPER_LONGTAIL, HunterAction.CERULEAN_TWITCH, HunterAction.DESERT_DEVIL, HunterAction.OAK_BIRD_HOUSE, HunterAction.RUBY_HARVEST, HunterAction.BABY_IMPLING, HunterAction.TROPICAL_WAGTAIL, HunterAction.MOSS_LIZARD, HunterAction.RED_CRAB, HunterAction.YOUNG_IMPLING, HunterAction.WILD_KEBBIT, HunterAction.WILLOW_BIRD_HOUSE, HunterAction.SAPPHIRE_GLACIALIS, HunterAction.FERRET, HunterAction.WHITE_RABBIT, HunterAction.GOURMET_IMPLING, HunterAction.SWAMP_LIZARD, HunterAction.SPINED_LARUPIA, HunterAction.BARB_TAILED_KEBBIT, HunterAction.TEAK_BIRD_HOUSE, HunterAction.SNOWY_KNIGHT, HunterAction.EARTH_IMPLING, HunterAction.PRICKLY_KEBBIT, HunterAction.EMBERTAILED_JERBOA, HunterAction.HORNED_GRAAHK, HunterAction.ESSENCE_IMPLING, HunterAction.SPOTTED_KEBBIT, HunterAction.MAPLE_BIRD_HOUSE, HunterAction.BLACK_WARLOCK, HunterAction.ORANGE_SALAMANDER, HunterAction.BLUE_CRAB, HunterAction.RAZOR_BACKED_KEBBIT, HunterAction.MAHOGANY_BIRD_HOUSE, HunterAction.ECLECTIC_IMPLING, HunterAction.SABRE_TOOTHED_KEBBIT, HunterAction.CHINCHOMPA, HunterAction.SABRE_TOOTHED_KYATT, HunterAction.DARK_KEBBIT, HunterAction.PYRE_FOX, HunterAction.NATURE_IMPLING, HunterAction.RED_SALAMANDER, HunterAction.YEW_BIRD_HOUSE, HunterAction.MANIACAL_MONKEY, HunterAction.CARNIVOROUS_CHINCHOMPA, HunterAction.MAGPIE_IMPLING, HunterAction.SUNLIGHT_MOTH, HunterAction.MAGPIE_IMPLING_GIELINOR, HunterAction.BLACK_SALAMANDER, HunterAction.DASHING_KEBBIT, HunterAction.SUNLIGHT_ANTELOPE, HunterAction.BLACK_CHINCHOMPA, HunterAction.NINJA_IMPLING, HunterAction.NINJA_IMPLING_GIELINOR, HunterAction.MAGIC_BIRD_HOUSE, HunterAction.MOONLIGHT_MOTH, HunterAction.RAINBOW_CRAB, HunterAction.TECU_SALAMANDER, HunterAction.CRYSTAL_IMPLING, HunterAction.DRAGON_IMPLING, HunterAction.DRAGON_IMPLING_GIELINOR, HunterAction.LUCKY_IMPLING, HunterAction.REDWOOD_BIRD_HOUSE, HunterAction.MOONLIGHT_ANTELOPE]; }

  name;
  level = 0;
  xp;
  icon = 0;

  getName() {
    return this.name;
  }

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

  getIcon() {
    return this.icon;
  }

  setIcon(v) {
    this.icon = v;
  }

  constructor(a0, a1, a2, a3) {
    this.name = a0;
    this.level = a1;
    this.xp = a2;
    this.icon = a3;
  }

  static __clinitDone = false;
  static __clinit() {
    if (HunterAction.__clinitDone) return;
    HunterAction.__clinitDone = true;
  }

  isMembers(itemManager) {
    return true;
  }

}

