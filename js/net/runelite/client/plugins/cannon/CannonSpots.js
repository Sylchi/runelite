import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';

export class CannonSpots {
  static ABERRANT_SPECTRES = Object.assign(new CannonSpots(), { __enumName: "ABERRANT_SPECTRES" });
  static ANKOU = Object.assign(new CannonSpots(), { __enumName: "ANKOU" });
  static BANDIT = Object.assign(new CannonSpots(), { __enumName: "BANDIT" });
  static BEAR = Object.assign(new CannonSpots(), { __enumName: "BEAR" });
  static BLACK_DEMONS = Object.assign(new CannonSpots(), { __enumName: "BLACK_DEMONS" });
  static BLACK_DRAGON = Object.assign(new CannonSpots(), { __enumName: "BLACK_DRAGON" });
  static BLACK_KNIGHTS = Object.assign(new CannonSpots(), { __enumName: "BLACK_KNIGHTS" });
  static BLOODVELDS = Object.assign(new CannonSpots(), { __enumName: "BLOODVELDS" });
  static BLUE_DRAGON = Object.assign(new CannonSpots(), { __enumName: "BLUE_DRAGON" });
  static BRINE_RAT = Object.assign(new CannonSpots(), { __enumName: "BRINE_RAT" });
  static CAVE_HORROR = Object.assign(new CannonSpots(), { __enumName: "CAVE_HORROR" });
  static DAGGANOTH = Object.assign(new CannonSpots(), { __enumName: "DAGGANOTH" });
  static DARK_BEAST = Object.assign(new CannonSpots(), { __enumName: "DARK_BEAST" });
  static DARK_WARRIOR = Object.assign(new CannonSpots(), { __enumName: "DARK_WARRIOR" });
  static DUST_DEVIL = Object.assign(new CannonSpots(), { __enumName: "DUST_DEVIL" });
  static EARTH_WARRIOR = Object.assign(new CannonSpots(), { __enumName: "EARTH_WARRIOR" });
  static ELDER_CHAOS_DRUID = Object.assign(new CannonSpots(), { __enumName: "ELDER_CHAOS_DRUID" });
  static ELVES = Object.assign(new CannonSpots(), { __enumName: "ELVES" });
  static FIRE_GIANTS = Object.assign(new CannonSpots(), { __enumName: "FIRE_GIANTS" });
  static GREATER_DEMONS = Object.assign(new CannonSpots(), { __enumName: "GREATER_DEMONS" });
  static GREEN_DRAGON = Object.assign(new CannonSpots(), { __enumName: "GREEN_DRAGON" });
  static HELLHOUNDS = Object.assign(new CannonSpots(), { __enumName: "HELLHOUNDS" });
  static HILL_GIANT = Object.assign(new CannonSpots(), { __enumName: "HILL_GIANT" });
  static ICE_GIANT = Object.assign(new CannonSpots(), { __enumName: "ICE_GIANT" });
  static ICE_WARRIOR = Object.assign(new CannonSpots(), { __enumName: "ICE_WARRIOR" });
  static KALPHITE = Object.assign(new CannonSpots(), { __enumName: "KALPHITE" });
  static LESSER_DEMON = Object.assign(new CannonSpots(), { __enumName: "LESSER_DEMON" });
  static LIZARDMEN = Object.assign(new CannonSpots(), { __enumName: "LIZARDMEN" });
  static LIZARDMEN_SHAMAN = Object.assign(new CannonSpots(), { __enumName: "LIZARDMEN_SHAMAN" });
  static MAGIC_AXE = Object.assign(new CannonSpots(), { __enumName: "MAGIC_AXE" });
  static MAMMOTH = Object.assign(new CannonSpots(), { __enumName: "MAMMOTH" });
  static MINIONS_OF_SCARABAS = Object.assign(new CannonSpots(), { __enumName: "MINIONS_OF_SCARABAS" });
  static MOSS_GIANT = Object.assign(new CannonSpots(), { __enumName: "MOSS_GIANT" });
  static ROGUE = Object.assign(new CannonSpots(), { __enumName: "ROGUE" });
  static SCORPION = Object.assign(new CannonSpots(), { __enumName: "SCORPION" });
  static SKELETON = Object.assign(new CannonSpots(), { __enumName: "SKELETON" });
  static SMOKE_DEVIL = Object.assign(new CannonSpots(), { __enumName: "SMOKE_DEVIL" });
  static SPIDER = Object.assign(new CannonSpots(), { __enumName: "SPIDER" });
  static SUQAHS = Object.assign(new CannonSpots(), { __enumName: "SUQAHS" });
  static TROLLS = Object.assign(new CannonSpots(), { __enumName: "TROLLS" });
  static WARPED_CREATURES = Object.assign(new CannonSpots(), { __enumName: "WARPED_CREATURES" });
  static WYRMS = Object.assign(new CannonSpots(), { __enumName: "WYRMS" });
  static ZOMBIE = Object.assign(new CannonSpots(), { __enumName: "ZOMBIE" });
  name() { return this.__enumName; }
  static values() { return [CannonSpots.ABERRANT_SPECTRES, CannonSpots.ANKOU, CannonSpots.BANDIT, CannonSpots.BEAR, CannonSpots.BLACK_DEMONS, CannonSpots.BLACK_DRAGON, CannonSpots.BLACK_KNIGHTS, CannonSpots.BLOODVELDS, CannonSpots.BLUE_DRAGON, CannonSpots.BRINE_RAT, CannonSpots.CAVE_HORROR, CannonSpots.DAGGANOTH, CannonSpots.DARK_BEAST, CannonSpots.DARK_WARRIOR, CannonSpots.DUST_DEVIL, CannonSpots.EARTH_WARRIOR, CannonSpots.ELDER_CHAOS_DRUID, CannonSpots.ELVES, CannonSpots.FIRE_GIANTS, CannonSpots.GREATER_DEMONS, CannonSpots.GREEN_DRAGON, CannonSpots.HELLHOUNDS, CannonSpots.HILL_GIANT, CannonSpots.ICE_GIANT, CannonSpots.ICE_WARRIOR, CannonSpots.KALPHITE, CannonSpots.LESSER_DEMON, CannonSpots.LIZARDMEN, CannonSpots.LIZARDMEN_SHAMAN, CannonSpots.MAGIC_AXE, CannonSpots.MAMMOTH, CannonSpots.MINIONS_OF_SCARABAS, CannonSpots.MOSS_GIANT, CannonSpots.ROGUE, CannonSpots.SCORPION, CannonSpots.SKELETON, CannonSpots.SMOKE_DEVIL, CannonSpots.SPIDER, CannonSpots.SUQAHS, CannonSpots.TROLLS, CannonSpots.WARPED_CREATURES, CannonSpots.WYRMS, CannonSpots.ZOMBIE]; }

  static cannonSpots = new ArrayList();
  spots;

  static __ctorParams = {
    1: [{ type: "WorldPoint", ctor: () => WorldPoint }],
  };

  constructor(spots) {
    (this.spots = spots);
  }

  static __clinitDone = false;
  static __clinit() {
    if (CannonSpots.__clinitDone) return;
    CannonSpots.__clinitDone = true;
    for (const cannonSpot of values())
    {
      CannonSpots.cannonSpots.addAll(Arrays.asList(cannonSpot.spots));
    }
  }

}

