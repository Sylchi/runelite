import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { HotColdLocation } from './HotColdLocation.js';
import { HotColdSolver } from './HotColdSolver.js';
import { HotColdTemperature } from './HotColdTemperature.js';
import { HotColdTemperatureChange } from './HotColdTemperatureChange.js';
import { Sets } from '../../../../../../../../tools/runtime/com/google/common/collect/Sets.js';
import { EnumSet } from '../../../../../../../../tools/runtime/java/util/EnumSet.js';
import { Collectors } from '../../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { WorldPoint } from '../../../../../api/coords/WorldPoint.js';
import { assertEquals } from '../../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';

export class HotColdSolverTest {
  static __f_RESPONSE_TEXT_ICE_COLD_COLDER_done = false;
  static get RESPONSE_TEXT_ICE_COLD_COLDER() {
    if (!HotColdSolverTest.__f_RESPONSE_TEXT_ICE_COLD_COLDER_done) { HotColdSolverTest.__f_RESPONSE_TEXT_ICE_COLD_COLDER_done = true; HotColdSolverTest.__f_RESPONSE_TEXT_ICE_COLD_COLDER = "The device is ice cold, but colder than last time."; }
    return HotColdSolverTest.__f_RESPONSE_TEXT_ICE_COLD_COLDER;
  }
  static set RESPONSE_TEXT_ICE_COLD_COLDER(v) { HotColdSolverTest.__f_RESPONSE_TEXT_ICE_COLD_COLDER = v; HotColdSolverTest.__f_RESPONSE_TEXT_ICE_COLD_COLDER_done = true; }
  static __f_RESPONSE_TEXT_VERY_COLD_WARMER_done = false;
  static get RESPONSE_TEXT_VERY_COLD_WARMER() {
    if (!HotColdSolverTest.__f_RESPONSE_TEXT_VERY_COLD_WARMER_done) { HotColdSolverTest.__f_RESPONSE_TEXT_VERY_COLD_WARMER_done = true; HotColdSolverTest.__f_RESPONSE_TEXT_VERY_COLD_WARMER = "The device is very cold, and warmer than last time."; }
    return HotColdSolverTest.__f_RESPONSE_TEXT_VERY_COLD_WARMER;
  }
  static set RESPONSE_TEXT_VERY_COLD_WARMER(v) { HotColdSolverTest.__f_RESPONSE_TEXT_VERY_COLD_WARMER = v; HotColdSolverTest.__f_RESPONSE_TEXT_VERY_COLD_WARMER_done = true; }
  static __f_RESPONSE_TEXT_COLD_done = false;
  static get RESPONSE_TEXT_COLD() {
    if (!HotColdSolverTest.__f_RESPONSE_TEXT_COLD_done) { HotColdSolverTest.__f_RESPONSE_TEXT_COLD_done = true; HotColdSolverTest.__f_RESPONSE_TEXT_COLD = "The device is cold."; }
    return HotColdSolverTest.__f_RESPONSE_TEXT_COLD;
  }
  static set RESPONSE_TEXT_COLD(v) { HotColdSolverTest.__f_RESPONSE_TEXT_COLD = v; HotColdSolverTest.__f_RESPONSE_TEXT_COLD_done = true; }
  static __f_RESPONSE_TEXT_COLD_COLDER_done = false;
  static get RESPONSE_TEXT_COLD_COLDER() {
    if (!HotColdSolverTest.__f_RESPONSE_TEXT_COLD_COLDER_done) { HotColdSolverTest.__f_RESPONSE_TEXT_COLD_COLDER_done = true; HotColdSolverTest.__f_RESPONSE_TEXT_COLD_COLDER = "The device is cold, but colder than last time."; }
    return HotColdSolverTest.__f_RESPONSE_TEXT_COLD_COLDER;
  }
  static set RESPONSE_TEXT_COLD_COLDER(v) { HotColdSolverTest.__f_RESPONSE_TEXT_COLD_COLDER = v; HotColdSolverTest.__f_RESPONSE_TEXT_COLD_COLDER_done = true; }
  static __f_RESPONSE_TEXT_COLD_WARMER_done = false;
  static get RESPONSE_TEXT_COLD_WARMER() {
    if (!HotColdSolverTest.__f_RESPONSE_TEXT_COLD_WARMER_done) { HotColdSolverTest.__f_RESPONSE_TEXT_COLD_WARMER_done = true; HotColdSolverTest.__f_RESPONSE_TEXT_COLD_WARMER = "The device is cold, and warmer than last time."; }
    return HotColdSolverTest.__f_RESPONSE_TEXT_COLD_WARMER;
  }
  static set RESPONSE_TEXT_COLD_WARMER(v) { HotColdSolverTest.__f_RESPONSE_TEXT_COLD_WARMER = v; HotColdSolverTest.__f_RESPONSE_TEXT_COLD_WARMER_done = true; }
  static __f_RESPONSE_TEXT_COLD_SAME_TEMP_done = false;
  static get RESPONSE_TEXT_COLD_SAME_TEMP() {
    if (!HotColdSolverTest.__f_RESPONSE_TEXT_COLD_SAME_TEMP_done) { HotColdSolverTest.__f_RESPONSE_TEXT_COLD_SAME_TEMP_done = true; HotColdSolverTest.__f_RESPONSE_TEXT_COLD_SAME_TEMP = "The device is cold, and the same temperature as last time."; }
    return HotColdSolverTest.__f_RESPONSE_TEXT_COLD_SAME_TEMP;
  }
  static set RESPONSE_TEXT_COLD_SAME_TEMP(v) { HotColdSolverTest.__f_RESPONSE_TEXT_COLD_SAME_TEMP = v; HotColdSolverTest.__f_RESPONSE_TEXT_COLD_SAME_TEMP_done = true; }
  static __f_RESPONSE_TEXT_WARM_done = false;
  static get RESPONSE_TEXT_WARM() {
    if (!HotColdSolverTest.__f_RESPONSE_TEXT_WARM_done) { HotColdSolverTest.__f_RESPONSE_TEXT_WARM_done = true; HotColdSolverTest.__f_RESPONSE_TEXT_WARM = "The device is warm."; }
    return HotColdSolverTest.__f_RESPONSE_TEXT_WARM;
  }
  static set RESPONSE_TEXT_WARM(v) { HotColdSolverTest.__f_RESPONSE_TEXT_WARM = v; HotColdSolverTest.__f_RESPONSE_TEXT_WARM_done = true; }
  static __f_RESPONSE_TEXT_WARM_SAME_TEMP_done = false;
  static get RESPONSE_TEXT_WARM_SAME_TEMP() {
    if (!HotColdSolverTest.__f_RESPONSE_TEXT_WARM_SAME_TEMP_done) { HotColdSolverTest.__f_RESPONSE_TEXT_WARM_SAME_TEMP_done = true; HotColdSolverTest.__f_RESPONSE_TEXT_WARM_SAME_TEMP = "The device is warm, and the same temperature as last time."; }
    return HotColdSolverTest.__f_RESPONSE_TEXT_WARM_SAME_TEMP;
  }
  static set RESPONSE_TEXT_WARM_SAME_TEMP(v) { HotColdSolverTest.__f_RESPONSE_TEXT_WARM_SAME_TEMP = v; HotColdSolverTest.__f_RESPONSE_TEXT_WARM_SAME_TEMP_done = true; }
  static __f_RESPONSE_TEXT_VERY_HOT_done = false;
  static get RESPONSE_TEXT_VERY_HOT() {
    if (!HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_done) { HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_done = true; HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT = "The device is very hot."; }
    return HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT;
  }
  static set RESPONSE_TEXT_VERY_HOT(v) { HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT = v; HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_done = true; }
  static __f_RESPONSE_TEXT_VERY_HOT_COLDER_done = false;
  static get RESPONSE_TEXT_VERY_HOT_COLDER() {
    if (!HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_COLDER_done) { HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_COLDER_done = true; HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_COLDER = "The device is very hot, but colder than last time."; }
    return HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_COLDER;
  }
  static set RESPONSE_TEXT_VERY_HOT_COLDER(v) { HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_COLDER = v; HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_COLDER_done = true; }
  static __f_RESPONSE_TEXT_VERY_HOT_WARMER_done = false;
  static get RESPONSE_TEXT_VERY_HOT_WARMER() {
    if (!HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_WARMER_done) { HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_WARMER_done = true; HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_WARMER = "The device is very hot, and warmer than last time."; }
    return HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_WARMER;
  }
  static set RESPONSE_TEXT_VERY_HOT_WARMER(v) { HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_WARMER = v; HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_WARMER_done = true; }
  static __f_RESPONSE_TEXT_VERY_HOT_SAME_TEMP_done = false;
  static get RESPONSE_TEXT_VERY_HOT_SAME_TEMP() {
    if (!HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_SAME_TEMP_done) { HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_SAME_TEMP_done = true; HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_SAME_TEMP = "The device is very hot, and the same temperature as last time."; }
    return HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_SAME_TEMP;
  }
  static set RESPONSE_TEXT_VERY_HOT_SAME_TEMP(v) { HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_SAME_TEMP = v; HotColdSolverTest.__f_RESPONSE_TEXT_VERY_HOT_SAME_TEMP_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (HotColdSolverTest.__clinitDone) return;
    HotColdSolverTest.__clinitDone = true;
  }

  testOneStepSolution() {
    let foundLocation = Sets.immutableEnumSet(HotColdLocation.KARAMJA_KHARAZI_NE);
    HotColdSolverTest.testSolver(HotColdSolverTest.createHotColdSolver(), new WorldPoint(2852, 2992, 0), HotColdSolverTest.RESPONSE_TEXT_VERY_HOT, foundLocation);
  }

  testIgnoreStartingTemperatureDifference() {
    let testedPoint = new WorldPoint(2852, 2992, 0);
    let foundLocations = Sets.immutableEnumSet(HotColdLocation.KARAMJA_KHARAZI_NE);
    HotColdSolverTest.testSolver(HotColdSolverTest.createHotColdSolver(), testedPoint, HotColdSolverTest.RESPONSE_TEXT_VERY_HOT, foundLocations);
    HotColdSolverTest.testSolver(HotColdSolverTest.createHotColdSolver(), testedPoint, HotColdSolverTest.RESPONSE_TEXT_VERY_HOT_COLDER, foundLocations);
    HotColdSolverTest.testSolver(HotColdSolverTest.createHotColdSolver(), testedPoint, HotColdSolverTest.RESPONSE_TEXT_VERY_HOT_WARMER, foundLocations);
    HotColdSolverTest.testSolver(HotColdSolverTest.createHotColdSolver(), testedPoint, HotColdSolverTest.RESPONSE_TEXT_VERY_HOT_SAME_TEMP, foundLocations);
  }

  testSameTempNoChanges() {
    let solver = HotColdSolverTest.createHotColdSolver();
    let testedPoint = new WorldPoint(2851, 2955, 0);
    let foundLocations = Sets.immutableEnumSet(HotColdLocation.KARAMJA_KHARAZI_NE, HotColdLocation.KARAMJA_KHARAZI_SW);
    HotColdSolverTest.testSolver(solver, testedPoint, HotColdSolverTest.RESPONSE_TEXT_VERY_HOT, foundLocations);
    HotColdSolverTest.testSolver(solver, testedPoint, HotColdSolverTest.RESPONSE_TEXT_VERY_HOT_SAME_TEMP, foundLocations);
  }

  testNoChangesAfterSolutionFound() {
    let solver = HotColdSolverTest.createHotColdSolver();
    let intermediateFoundLocations = Sets.immutableEnumSet(HotColdLocation.KARAMJA_KHARAZI_NE, HotColdLocation.KARAMJA_KHARAZI_SW);
    let finalLocation = Sets.immutableEnumSet(HotColdLocation.KARAMJA_KHARAZI_NE);
    HotColdSolverTest.testSolver(solver, new WorldPoint(2851, 2955, 0), HotColdSolverTest.RESPONSE_TEXT_VERY_HOT, intermediateFoundLocations);
    HotColdSolverTest.testSolver(solver, new WorldPoint(2852, 2955, 0), HotColdSolverTest.RESPONSE_TEXT_VERY_HOT_WARMER, finalLocation);
    HotColdSolverTest.testSolver(solver, new WorldPoint(2851, 2955, 0), HotColdSolverTest.RESPONSE_TEXT_VERY_HOT_COLDER, finalLocation);
    HotColdSolverTest.testSolver(solver, new WorldPoint(2465, 3495, 0), HotColdSolverTest.RESPONSE_TEXT_ICE_COLD_COLDER, finalLocation);
    HotColdSolverTest.testSolver(solver, new WorldPoint(3056, 3291, 0), HotColdSolverTest.RESPONSE_TEXT_VERY_COLD_WARMER, finalLocation);
    HotColdSolverTest.testSolver(solver, new WorldPoint(2571, 2956, 0), HotColdSolverTest.RESPONSE_TEXT_VERY_COLD_WARMER, finalLocation);
  }

  testNarrowToFindSolutions() {
    let solver = HotColdSolverTest.createHotColdSolver();
    let firstLocationsSet = Sets.immutableEnumSet(HotColdLocation.FELDIP_HILLS_GNOME_GLITER, HotColdLocation.FELDIP_HILLS_RANTZ, HotColdLocation.FELDIP_HILLS_RED_CHIN, HotColdLocation.KARAMJA_KHARAZI_NE, HotColdLocation.KARAMJA_CRASH_ISLAND);
    let secondLocationsSet = firstLocationsSet.stream().filter((location) => ((location != HotColdLocation.FELDIP_HILLS_GNOME_GLITER) && (location != HotColdLocation.FELDIP_HILLS_RANTZ))).collect(Collectors.toSet());
    let thirdLocationSet = secondLocationsSet.stream().filter((location) => (location != HotColdLocation.FELDIP_HILLS_RED_CHIN)).collect(Collectors.toSet());
    let finalLocation = thirdLocationSet.stream().filter((location) => (location != HotColdLocation.KARAMJA_CRASH_ISLAND)).collect(Collectors.toSet());
    HotColdSolverTest.testSolver(solver, new WorldPoint(2711, 2803, 0), HotColdSolverTest.RESPONSE_TEXT_COLD, firstLocationsSet);
    HotColdSolverTest.testSolver(solver, new WorldPoint(2711, 2802, 0), HotColdSolverTest.RESPONSE_TEXT_COLD_SAME_TEMP, secondLocationsSet);
    HotColdSolverTest.testSolver(solver, new WorldPoint(2716, 2802, 0), HotColdSolverTest.RESPONSE_TEXT_COLD_WARMER, thirdLocationSet);
    HotColdSolverTest.testSolver(solver, new WorldPoint(2739, 2808, 0), HotColdSolverTest.RESPONSE_TEXT_COLD_WARMER, thirdLocationSet);
    HotColdSolverTest.testSolver(solver, new WorldPoint(2810, 2757, 0), HotColdSolverTest.RESPONSE_TEXT_COLD_COLDER, finalLocation);
  }

  testSomewhatDistantLocations() {
    HotColdSolverTest.testSolver(HotColdSolverTest.createHotColdSolver(), new WorldPoint(2723, 2743, 0), HotColdSolverTest.RESPONSE_TEXT_COLD, Sets.immutableEnumSet(HotColdLocation.KARAMJA_KHARAZI_NE, HotColdLocation.KARAMJA_KHARAZI_SW, HotColdLocation.KARAMJA_CRASH_ISLAND, HotColdLocation.FELDIP_HILLS_SW, HotColdLocation.FELDIP_HILLS_RED_CHIN, HotColdLocation.FELDIP_HILLS_SE));
    HotColdSolverTest.testSolver(HotColdSolverTest.createHotColdSolver(), new WorldPoint(2900, 3111, 0), HotColdSolverTest.RESPONSE_TEXT_COLD, Sets.immutableEnumSet(HotColdLocation.KARAMJA_WEST_BRIMHAVEN, HotColdLocation.KARAMJA_KHARAZI_NE, HotColdLocation.ASGARNIA_COW, HotColdLocation.ASGARNIA_CRAFT_GUILD, HotColdLocation.KANDARIN_WITCHHAVEN, HotColdLocation.MISTHALIN_DRAYNOR_BANK));
    HotColdSolverTest.testSolver(HotColdSolverTest.createHotColdSolver(), new WorldPoint(2985, 3106, 0), HotColdSolverTest.RESPONSE_TEXT_COLD, Sets.immutableEnumSet(HotColdLocation.KARAMJA_BRIMHAVEN_FRUIT_TREE, HotColdLocation.KARAMJA_KHARAZI_NE, HotColdLocation.ASGARNIA_COW, HotColdLocation.ASGARNIA_CRAFT_GUILD, HotColdLocation.MISTHALIN_LUMBRIDGE_2, HotColdLocation.DESERT_BEDABIN_CAMP));
  }

  testZeahLocationNarrowing() {
    let solver = new HotColdSolver(EnumSet.of_(HotColdLocation.ZEAH_SULPHR_MINE, HotColdLocation.ZEAH_FARMING_GUILD_W));
    HotColdSolverTest.testSolver(solver, new WorldPoint(1348, 3740, 0), HotColdSolverTest.RESPONSE_TEXT_WARM, Sets.immutableEnumSet(HotColdLocation.ZEAH_SULPHR_MINE, HotColdLocation.ZEAH_FARMING_GUILD_W));
    HotColdSolverTest.testSolver(solver, new WorldPoint(1347, 3740, 0), HotColdSolverTest.RESPONSE_TEXT_WARM_SAME_TEMP, Sets.immutableEnumSet(HotColdLocation.ZEAH_SULPHR_MINE));
  }

  testBeginnerCowFieldNarrowing() {
    let startingLocations = EnumSet.of_(HotColdLocation.LUMBRIDGE_COW_FIELD, HotColdLocation.NORTHEAST_OF_AL_KHARID_MINE);
    let solver = new HotColdSolver(startingLocations);
    assertEquals(startingLocations, solver.signal(new WorldPoint(3313, 3208, 0), HotColdTemperature.WARM, null));
    assertEquals(Sets.immutableEnumSet(HotColdLocation.LUMBRIDGE_COW_FIELD), solver.signal(new WorldPoint(3312, 3208, 0), HotColdTemperature.WARM, HotColdTemperatureChange.WARMER));
  }

  testBeginnerDraynorWheatFieldNarrowing() {
    let startingLocations = EnumSet.of_(HotColdLocation.DRAYNOR_WHEAT_FIELD, HotColdLocation.ICE_MOUNTAIN);
    let solver = new HotColdSolver(startingLocations);
    assertEquals(startingLocations, solver.signal(new WorldPoint(3148, 3415, 0), HotColdTemperature.WARM, null));
    assertEquals(Sets.immutableEnumSet(HotColdLocation.DRAYNOR_WHEAT_FIELD), solver.signal(new WorldPoint(3148, 3416, 0), HotColdTemperature.WARM, HotColdTemperatureChange.COLDER));
  }

  static testSolver(solver, testPoint, deviceResponse, expectedRemainingPossibleLocations) {
    HotColdSolverTest.__clinit();
    let temperature = HotColdTemperature.getFromTemperatureSet(HotColdTemperature.MASTER_HOT_COLD_TEMPERATURES, deviceResponse);
    let temperatureChange = HotColdTemperatureChange.of_(deviceResponse);
    assertNotNull(temperature);
    assertEquals(expectedRemainingPossibleLocations, solver.signal(testPoint, temperature, temperatureChange));
  }

  static createHotColdSolver() {
    HotColdSolverTest.__clinit();
    let hotColdLocations = EnumSet.of_(HotColdLocation.KARAMJA_KHARAZI_NE, HotColdLocation.KARAMJA_KHARAZI_SW, HotColdLocation.KARAMJA_GLIDER, HotColdLocation.KARAMJA_MUSA_POINT, HotColdLocation.KARAMJA_BRIMHAVEN_FRUIT_TREE, HotColdLocation.KARAMJA_WEST_BRIMHAVEN, HotColdLocation.KARAMJA_CRASH_ISLAND, HotColdLocation.DESERT_BEDABIN_CAMP, HotColdLocation.DESERT_MENAPHOS_GATE, HotColdLocation.DESERT_POLLNIVNEACH, HotColdLocation.DESERT_SHANTY, HotColdLocation.MISTHALIN_LUMBRIDGE, HotColdLocation.MISTHALIN_LUMBRIDGE_2, HotColdLocation.MISTHALIN_DRAYNOR_BANK, HotColdLocation.ASGARNIA_COW, HotColdLocation.ASGARNIA_PARTY_ROOM, HotColdLocation.ASGARNIA_CRAFT_GUILD, HotColdLocation.ASGARNIA_RIMMINGTON, HotColdLocation.ASGARNIA_MUDSKIPPER, HotColdLocation.KANDARIN_WITCHHAVEN, HotColdLocation.KANDARIN_NECRO_TOWER, HotColdLocation.KANDARIN_FIGHT_ARENA, HotColdLocation.KANDARIN_TREE_GNOME_VILLAGE, HotColdLocation.FELDIP_HILLS_GNOME_GLITER, HotColdLocation.FELDIP_HILLS_JIGGIG, HotColdLocation.FELDIP_HILLS_RANTZ, HotColdLocation.FELDIP_HILLS_RED_CHIN, HotColdLocation.FELDIP_HILLS_SE, HotColdLocation.FELDIP_HILLS_SOUTH, HotColdLocation.FELDIP_HILLS_SW);
    return new HotColdSolver(hotColdLocations);
  }

}

