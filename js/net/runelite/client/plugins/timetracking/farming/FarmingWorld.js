import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { FarmingPatch } from './FarmingPatch.js';
import { FarmingRegion } from './FarmingRegion.js';
import { PatchImplementation } from './PatchImplementation.js';
import { HashMultimap } from '../../../../../../../tools/runtime/com/google/common/collect/HashMultimap.js';
import { Multimap } from '../../../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { Collections } from '../../../../../../../tools/runtime/java/util/Collections.js';
import { Comparator } from '../../../../../../../tools/runtime/java/util/Comparator.js';
import { HashMap } from '../../../../../../../tools/runtime/java/util/HashMap.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { NpcID } from '../../../../api/gameval/NpcID.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';

export class FarmingWorld {
  regions = HashMultimap.create();
  tabs = new HashMap();
  tabSorter = Comparator.comparing(__mref(FarmingPatch, "getImplementation")).thenComparing((FarmingPatch, p) => p.getRegion().getName()).thenComparing(__mref(FarmingPatch, "getName"));
  farmingGuildRegion;

  static __fieldAnns = {
    regions: { type: "Multimap", anns: ["SuppressWarnings(PMD.ImmutableField)"], ctor: () => Multimap },
    tabs: { type: "Map", anns: ["Getter","SuppressWarnings(PMD.ImmutableField)"] },
    farmingGuildRegion: { type: "FarmingRegion", anns: ["Getter"], ctor: () => FarmingRegion },
  };

  static __ctorParams = {
    0: [],
  };

  constructor() {
    this.add(new FarmingRegion("Al Kharid", 13106, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.CACTUS, NpcID.FARMING_GARDENER_CACTUS)), 13362, 13105);
    this.add(new FarmingRegion("Aldarin", 5421, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.HOPS, NpcID.FARMING_GARDENER_HOPS_5)), 5165, 5166, 5422, 5677, 5678);
    this.add(new FarmingRegion("Anglers' Retreat", 9770, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.HARDWOOD_TREE, NpcID.FARMING_GARDENER_HARDWOOD_TREE_5)));
    this.add(new FarmingRegion("Ardougne", 10290, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.BUSH, NpcID.FARMING_GARDENER_BUSH_4)), 10546);
    this.add(new FarmingRegion("Ardougne", 10548, false, new FarmingPatch("North", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.ALLOTMENT, NpcID.KRAGEN, 0), new FarmingPatch("South", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.ALLOTMENT, NpcID.KRAGEN, 1), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.FLOWER), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_D, PatchImplementation.HERB), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_E, PatchImplementation.COMPOST)));
    this.add(new FarmingRegion("Auburnvale", 5427, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.TREE, NpcID.FARMING_GARDENER_TREE_7), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.BELLADONNA)), 5428, 5684);
    this.add(new FarmingRegion("Avium Savannah", 6702, true, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.HARDWOOD_TREE, NpcID.FROG_QUEST_MARCELLUS)), 6446);
    this.add(new FarmingRegion("Brimhaven", 11058, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.FRUIT_TREE, NpcID.GARTH), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.SPIRIT_TREE, NpcID.FARMING_GARDENER_SPIRIT_TREE_3)), 11057);
    this.add(new (class extends FarmingRegion { isInBounds(loc) {
      if (((loc.getX() >= 2816) && (loc.getY() < 3456)))
      {
        return (((loc.getX() < 2840) && (loc.getY() >= 3440)) && (loc.getPlane() == 0));
      }
      return true;
}
 })("Catherby", 11062, false, new FarmingPatch("North", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.ALLOTMENT, NpcID.DANTAERA, 0), new FarmingPatch("South", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.ALLOTMENT, NpcID.DANTAERA, 1), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.FLOWER), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_D, PatchImplementation.HERB), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_E, PatchImplementation.COMPOST)), 11061, 11318, 11317);
    this.add(new (class extends FarmingRegion { isInBounds(loc) {
      return (((loc.getX() >= 2840) || (loc.getY() < 3440)) || (loc.getPlane() == 1));
}
 })("Catherby", 11317, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.FRUIT_TREE, NpcID.FARMING_GARDENER_FRUIT_4)));
    this.add(new FarmingRegion("Civitas illa Fortis", 6192, false, new FarmingPatch("North", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.ALLOTMENT, NpcID.FORTIS_GARDENER, 0), new FarmingPatch("South", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.ALLOTMENT, NpcID.FORTIS_GARDENER, 1), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.FLOWER), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_D, PatchImplementation.HERB), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_E, PatchImplementation.COMPOST)), 6447, 6448, 6449, 6191, 6193);
    this.add(new FarmingRegion("Champions' Guild", 12596, true, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.BUSH, NpcID.FARMING_GARDENER_BUSH_1)));
    this.add(new FarmingRegion("Draynor Manor", 12340, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.BELLADONNA)));
    this.add(new FarmingRegion("Entrana", 11060, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.HOPS, NpcID.FRANCIS)), 11316);
    this.add(new FarmingRegion("Etceteria", 10300, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.BUSH, NpcID.FARMING_GARDENER_BUSH_3), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.SPIRIT_TREE, NpcID.FARMING_GARDENER_SPIRIT_TREE_2)));
    this.add(new FarmingRegion("Falador", 11828, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.TREE, NpcID.FARMING_GARDENER_TREE_2)), 12084);
    this.add(new (class extends FarmingRegion { isInBounds(loc) {
      return (loc.getY() >= 3272);
}
 })("Falador", 12083, false, new FarmingPatch("North West", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.ALLOTMENT, NpcID.ELSTAN, 0), new FarmingPatch("South East", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.ALLOTMENT, NpcID.ELSTAN, 1), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.FLOWER), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_D, PatchImplementation.HERB), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_E, PatchImplementation.COMPOST)));
    this.add(new (class extends FarmingRegion { isInBounds(loc) {
      if ((((loc.getX() == 3753) && (loc.getY() >= 3868)) && (loc.getY() <= 3870)))
      {
        return false;
      }
      if (((((((loc.getX() == 3729) || (loc.getX() == 3728)) || (loc.getX() == 3747)) || (loc.getX() == 3746)) && (loc.getY() <= 3832)) && (loc.getY() >= 3830)))
      {
        return false;
      }
      return (loc.getPlane() == 0);
}
 })("Fossil Island", 14651, false, new FarmingPatch("East", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.HARDWOOD_TREE, NpcID.FOSSIL_SQUIRREL_GARDENER1), new FarmingPatch("Middle", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.HARDWOOD_TREE, NpcID.FOSSIL_SQUIRREL_GARDENER2), new FarmingPatch("West", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.HARDWOOD_TREE, NpcID.FOSSIL_SQUIRREL_GARDENER3)), 14907, 14908, 15164, 14652, 14906, 14650, 15162, 15163);
    this.add(new FarmingRegion("Seaweed", 15008, false, new FarmingPatch("North", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.SEAWEED, NpcID.FOSSIL_GARDENER_UNDERWATER, 0), new FarmingPatch("South", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.SEAWEED, NpcID.FOSSIL_GARDENER_UNDERWATER, 1)));
    this.add(new FarmingRegion("Gnome Stronghold", 9781, true, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.TREE, NpcID.FARMING_GARDENER_TREE_GNOME), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.FRUIT_TREE, NpcID.FARMING_GARDENER_FRUIT_1)), 9782, 9526, 9525);
    this.add(new FarmingRegion("Great Conch", 12581, true, new FarmingPatch("East", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.CORAL, NpcID.TORTUGAN_CORAL_FARMER, 0), new FarmingPatch("West", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.CORAL, NpcID.TORTUGAN_CORAL_FARMER, 1), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.CALQUAT, NpcID.FARMING_GARDENER_CALQUAT_3)), 12325, 12326, 12327, 12580, 12581, 12582, 12583, 12836, 12837, 12838, 12839, 13092, 13093, 13194);
    this.add(new FarmingRegion("Harmony", 15148, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.ALLOTMENT), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.HERB)));
    this.add(new FarmingRegion("Kastori", 5423, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.CALQUAT, NpcID.FARMING_GARDENER_CALQUAT_2), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.FRUIT_TREE, NpcID.FARMING_GARDENER_FRUIT_7), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.FLOWER)), 5167, 5424);
    this.add(new FarmingRegion("Kourend", 6967, false, new FarmingPatch("North East", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.ALLOTMENT, NpcID.HOSIDIUS_ALLOTMENT_GARDENER, 0), new FarmingPatch("South West", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.ALLOTMENT, NpcID.HOSIDIUS_ALLOTMENT_GARDENER, 1), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.FLOWER), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_D, PatchImplementation.HERB), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_E, PatchImplementation.COMPOST), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_F, PatchImplementation.SPIRIT_TREE, NpcID.FARMING_GARDENER_SPIRIT_TREE_4)), 6711);
    this.add(new FarmingRegion("Kourend", 7223, false, new FarmingPatch("East 1", VarbitID.FARMING_TRANSMIT_A1, PatchImplementation.GRAPES), new FarmingPatch("East 2", VarbitID.FARMING_TRANSMIT_A2, PatchImplementation.GRAPES), new FarmingPatch("East 3", VarbitID.FARMING_TRANSMIT_B1, PatchImplementation.GRAPES), new FarmingPatch("East 4", VarbitID.FARMING_TRANSMIT_B2, PatchImplementation.GRAPES), new FarmingPatch("East 5", VarbitID.FARMING_TRANSMIT_C1, PatchImplementation.GRAPES), new FarmingPatch("East 6", VarbitID.FARMING_TRANSMIT_C2, PatchImplementation.GRAPES), new FarmingPatch("West 1", VarbitID.FARMING_TRANSMIT_D1, PatchImplementation.GRAPES), new FarmingPatch("West 2", VarbitID.FARMING_TRANSMIT_D2, PatchImplementation.GRAPES), new FarmingPatch("West 3", VarbitID.FARMING_TRANSMIT_E1, PatchImplementation.GRAPES), new FarmingPatch("West 4", VarbitID.FARMING_TRANSMIT_E2, PatchImplementation.GRAPES), new FarmingPatch("West 5", VarbitID.FARMING_TRANSMIT_F1, PatchImplementation.GRAPES), new FarmingPatch("West 6", VarbitID.FARMING_TRANSMIT_F2, PatchImplementation.GRAPES)));
    this.add(new FarmingRegion("Lletya", 9265, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.FRUIT_TREE, NpcID.FARMING_GARDENER_FRUIT_TREE_5)), 11103);
    this.add(new FarmingRegion("Lumbridge", 12851, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.HOPS, NpcID.FARMING_GARDENER_HOPS_3)));
    this.add(new FarmingRegion("Lumbridge", 12594, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.TREE, NpcID.FARMING_GARDENER_TREE_4)), 12850);
    this.add(new FarmingRegion("Morytania", 13622, false, new FarmingPatch("Mushroom", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.MUSHROOM)), 13878);
    this.add(new FarmingRegion("Morytania", 14391, false, new FarmingPatch("North West", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.ALLOTMENT, NpcID.LYRA, 0), new FarmingPatch("South East", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.ALLOTMENT, NpcID.LYRA, 1), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.FLOWER), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_D, PatchImplementation.HERB), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_E, PatchImplementation.COMPOST)), 14390);
    this.add(new (class extends FarmingRegion { isInBounds(loc) {
      return (loc.getY() < 3272);
}
 })("Port Sarim", 12082, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.SPIRIT_TREE, NpcID.FARMING_GARDENER_SPIRIT_TREE_1)), 12083);
    this.add(new FarmingRegion("Rimmington", 11570, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.BUSH, NpcID.FARMING_GARDENER_BUSH_2)), 11826);
    this.add(new FarmingRegion("Seers' Village", 10551, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.HOPS, NpcID.FARMING_GARDENER_HOPS_4)), 10550);
    this.add(new FarmingRegion("Tai Bwo Wannai", 11056, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.CALQUAT, NpcID.FARMING_GARDENER_CALQUAT)));
    this.add(new FarmingRegion("Taverley", 11573, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.TREE, NpcID.FARMING_GARDENER_TREE_1)), 11829);
    this.add(new FarmingRegion("Tree Gnome Village", 9777, true, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.FRUIT_TREE, NpcID.FARMING_GARDENER_FRUIT_2)), 10033);
    this.add(new FarmingRegion("Troll Stronghold", 11321, true, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.HERB)));
    this.add(new FarmingRegion("Varrock", 12854, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.TREE, NpcID.FARMING_GARDENER_TREE_3_02)), 12853);
    this.add(new FarmingRegion("Yanille", 10288, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.HOPS, NpcID.FARMING_GARDENER_HOPS_1)));
    this.add(new FarmingRegion("Weiss", 11325, false, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.HERB)));
    this.add(new FarmingRegion("Farming Guild", 5021, true, new FarmingPatch("Hespori", VarbitID.FARMING_TRANSMIT_J, PatchImplementation.HESPORI)));
    this.add(new FarmingRegion("Farming Guild", 4922, true, new FarmingPatch("", VarbitID.FARMING_TRANSMIT_G, PatchImplementation.TREE, NpcID.FARMING_GARDENER_FARMGUILD_T2), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_E, PatchImplementation.HERB), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.BUSH, NpcID.FARMING_GARDENER_FARMGUILD_T1, 3), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_H, PatchImplementation.FLOWER), new FarmingPatch("North", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.ALLOTMENT, NpcID.FARMING_GARDENER_FARMGUILD_T1, 1), new FarmingPatch("South", VarbitID.FARMING_TRANSMIT_D, PatchImplementation.ALLOTMENT, NpcID.FARMING_GARDENER_FARMGUILD_T1, 2), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_N, PatchImplementation.BIG_COMPOST), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_F, PatchImplementation.CACTUS, NpcID.FARMING_GARDENER_FARMGUILD_T1, 0), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.SPIRIT_TREE, NpcID.FARMING_GARDENER_SPIRIT_TREE_5), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_K, PatchImplementation.FRUIT_TREE, NpcID.FARMING_GARDENER_FARMGUILD_T3), new FarmingPatch("Anima", VarbitID.FARMING_TRANSMIT_M, PatchImplementation.ANIMA), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_L, PatchImplementation.CELASTRUS, NpcID.FARMING_GARDENER_FARMGUILD_CELASTRUS), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_I, PatchImplementation.REDWOOD, NpcID.FARMING_GARDENER_FARMGUILD_REDWOOD)), 5177, 5178, 5179, 4921, 4923, 4665, 4666, 4667);
    this.add(new FarmingRegion("Prifddinas", 13151, false, new FarmingPatch("North", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.ALLOTMENT, NpcID.PRIF_GARDENER, 0), new FarmingPatch("South", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.ALLOTMENT, NpcID.PRIF_GARDENER, 1), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.FLOWER), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_E, PatchImplementation.CRYSTAL_TREE), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_D, PatchImplementation.COMPOST)), 12895, 12894, 13150, 12994, 12993, 12737, 12738, 12126, 12127, 13250);
    (this.regions = Multimaps.unmodifiableMultimap(this.regions));
    let umtabs = new TreeMap();
    for (const e of this.tabs.entrySet())
    {
      umtabs.put(e.getKey(), Collections.unmodifiableSet(e.getValue()));
    }
    (this.tabs = Collections.unmodifiableMap(umtabs));
  }

  static __clinitDone = false;
  static __clinit() {
    if (FarmingWorld.__clinitDone) return;
    FarmingWorld.__clinitDone = true;
  }

  add(r, extraRegions) {
    this.regions.put(r.getRegionID(), r);
    for (const er of extraRegions)
    {
      this.regions.put(er, r);
    }
    for (const p of r.getPatches())
    {
      this.tabs.computeIfAbsent(p.getImplementation().getTab(), (k) => new TreeSet(this.tabSorter)).add(p);
    }
  }

  getRegionsForLocation(location) {
    return this.regions.get_(location.getRegionID()).stream().filter((region) => region.isInBounds(location)).collect(Collectors.toSet());
  }

}

