import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class MooringLocation {
  static PORT_SARIM = Object.assign(new MooringLocation(), { __enumName: "PORT_SARIM" });
  static THE_PANDEMONIUM = Object.assign(new MooringLocation(), { __enumName: "THE_PANDEMONIUM" });
  static LANDS_END = Object.assign(new MooringLocation(), { __enumName: "LANDS_END" });
  static HOSIDIUS = Object.assign(new MooringLocation(), { __enumName: "HOSIDIUS" });
  static MUSA_POINT = Object.assign(new MooringLocation(), { __enumName: "MUSA_POINT" });
  static PORT_PISCARILLIUS = Object.assign(new MooringLocation(), { __enumName: "PORT_PISCARILLIUS" });
  static RIMMINGTON = Object.assign(new MooringLocation(), { __enumName: "RIMMINGTON" });
  static CATHERBY = Object.assign(new MooringLocation(), { __enumName: "CATHERBY" });
  static BRIMHAVEN = Object.assign(new MooringLocation(), { __enumName: "BRIMHAVEN" });
  static ARDOUGNE = Object.assign(new MooringLocation(), { __enumName: "ARDOUGNE" });
  static PORT_KHAZARD = Object.assign(new MooringLocation(), { __enumName: "PORT_KHAZARD" });
  static WITCHAVEN = Object.assign(new MooringLocation(), { __enumName: "WITCHAVEN" });
  static ENTRANA = Object.assign(new MooringLocation(), { __enumName: "ENTRANA" });
  static CIVITAS_ILLA_FORTIS = Object.assign(new MooringLocation(), { __enumName: "CIVITAS_ILLA_FORTIS" });
  static CORSAIR_COVE = Object.assign(new MooringLocation(), { __enumName: "CORSAIR_COVE" });
  static DOGNOSE_ISLAND = Object.assign(new MooringLocation(), { __enumName: "DOGNOSE_ISLAND" });
  static CAIRN_ISLE = Object.assign(new MooringLocation(), { __enumName: "CAIRN_ISLE" });
  static CHINCHOMPA_ISLAND = Object.assign(new MooringLocation(), { __enumName: "CHINCHOMPA_ISLAND" });
  static SUNSET_COAST = Object.assign(new MooringLocation(), { __enumName: "SUNSET_COAST" });
  static REMOTE_ISLAND = Object.assign(new MooringLocation(), { __enumName: "REMOTE_ISLAND" });
  static THE_SUMMER_SHORE = Object.assign(new MooringLocation(), { __enumName: "THE_SUMMER_SHORE" });
  static THE_LITTLE_PEARL = Object.assign(new MooringLocation(), { __enumName: "THE_LITTLE_PEARL" });
  static ALDARIN = Object.assign(new MooringLocation(), { __enumName: "ALDARIN" });
  static VATRACHOS_ISLAND = Object.assign(new MooringLocation(), { __enumName: "VATRACHOS_ISLAND" });
  static THE_ONYX_CREST = Object.assign(new MooringLocation(), { __enumName: "THE_ONYX_CREST" });
  static RUINS_OF_UNKAH = Object.assign(new MooringLocation(), { __enumName: "RUINS_OF_UNKAH" });
  static SHIMMERING_ATOLL = Object.assign(new MooringLocation(), { __enumName: "SHIMMERING_ATOLL" });
  static VOID_KNIGHTS_OUTPOST = Object.assign(new MooringLocation(), { __enumName: "VOID_KNIGHTS_OUTPOST" });
  static PORT_ROBERTS = Object.assign(new MooringLocation(), { __enumName: "PORT_ROBERTS" });
  static ANGLERS_RETREAT = Object.assign(new MooringLocation(), { __enumName: "ANGLERS_RETREAT" });
  static LAST_LIGHT = Object.assign(new MooringLocation(), { __enumName: "LAST_LIGHT" });
  static RED_ROCK = Object.assign(new MooringLocation(), { __enumName: "RED_ROCK" });
  static MINOTAURS_REST = Object.assign(new MooringLocation(), { __enumName: "MINOTAURS_REST" });
  static ISLE_OF_SOULS = Object.assign(new MooringLocation(), { __enumName: "ISLE_OF_SOULS" });
  static ISLE_OF_BONES = Object.assign(new MooringLocation(), { __enumName: "ISLE_OF_BONES" });
  static LAGUNA_AURORAE = Object.assign(new MooringLocation(), { __enumName: "LAGUNA_AURORAE" });
  static CHARRED_ISLAND = Object.assign(new MooringLocation(), { __enumName: "CHARRED_ISLAND" });
  static TEAR_OF_THE_SOUL = Object.assign(new MooringLocation(), { __enumName: "TEAR_OF_THE_SOUL" });
  static RELLEKKA = Object.assign(new MooringLocation(), { __enumName: "RELLEKKA" });
  static WYRMSCRAIG = Object.assign(new MooringLocation(), { __enumName: "WYRMSCRAIG" });
  static WYRMSCRAIG_CAVERN = Object.assign(new MooringLocation(), { __enumName: "WYRMSCRAIG_CAVERN" });
  static WINTUMBER_ISLAND = Object.assign(new MooringLocation(), { __enumName: "WINTUMBER_ISLAND" });
  static THE_CROWN_JEWEL = Object.assign(new MooringLocation(), { __enumName: "THE_CROWN_JEWEL" });
  static ETCETERIA = Object.assign(new MooringLocation(), { __enumName: "ETCETERIA" });
  static PORT_TYRAS = Object.assign(new MooringLocation(), { __enumName: "PORT_TYRAS" });
  static LLEDRITH_ISLAND = Object.assign(new MooringLocation(), { __enumName: "LLEDRITH_ISLAND" });
  static DEEPFIN_POINT = Object.assign(new MooringLocation(), { __enumName: "DEEPFIN_POINT" });
  static JATIZSO = Object.assign(new MooringLocation(), { __enumName: "JATIZSO" });
  static NEITIZNOT = Object.assign(new MooringLocation(), { __enumName: "NEITIZNOT" });
  static RAINBOWS_END = Object.assign(new MooringLocation(), { __enumName: "RAINBOWS_END" });
  static PRIFDDINAS = Object.assign(new MooringLocation(), { __enumName: "PRIFDDINAS" });
  static SUNBLEAK_ISLAND = Object.assign(new MooringLocation(), { __enumName: "SUNBLEAK_ISLAND" });
  static YNYSDAIL = Object.assign(new MooringLocation(), { __enumName: "YNYSDAIL" });
  static WATERBIRTH_ISLAND = Object.assign(new MooringLocation(), { __enumName: "WATERBIRTH_ISLAND" });
  static PISCATORIS = Object.assign(new MooringLocation(), { __enumName: "PISCATORIS" });
  static LUNAR_ISLE = Object.assign(new MooringLocation(), { __enumName: "LUNAR_ISLE" });
  static BUCCANEERS_HAVEN = Object.assign(new MooringLocation(), { __enumName: "BUCCANEERS_HAVEN" });
  static DRUMSTICK_ISLE = Object.assign(new MooringLocation(), { __enumName: "DRUMSTICK_ISLE" });
  static WEISS = Object.assign(new MooringLocation(), { __enumName: "WEISS" });
  static BRITTLE_ISLE = Object.assign(new MooringLocation(), { __enumName: "BRITTLE_ISLE" });
  static GRIMSTONE = Object.assign(new MooringLocation(), { __enumName: "GRIMSTONE" });
  name() { return this.__enumName; }
  static values() { return [MooringLocation.PORT_SARIM, MooringLocation.THE_PANDEMONIUM, MooringLocation.LANDS_END, MooringLocation.HOSIDIUS, MooringLocation.MUSA_POINT, MooringLocation.PORT_PISCARILLIUS, MooringLocation.RIMMINGTON, MooringLocation.CATHERBY, MooringLocation.BRIMHAVEN, MooringLocation.ARDOUGNE, MooringLocation.PORT_KHAZARD, MooringLocation.WITCHAVEN, MooringLocation.ENTRANA, MooringLocation.CIVITAS_ILLA_FORTIS, MooringLocation.CORSAIR_COVE, MooringLocation.DOGNOSE_ISLAND, MooringLocation.CAIRN_ISLE, MooringLocation.CHINCHOMPA_ISLAND, MooringLocation.SUNSET_COAST, MooringLocation.REMOTE_ISLAND, MooringLocation.THE_SUMMER_SHORE, MooringLocation.THE_LITTLE_PEARL, MooringLocation.ALDARIN, MooringLocation.VATRACHOS_ISLAND, MooringLocation.THE_ONYX_CREST, MooringLocation.RUINS_OF_UNKAH, MooringLocation.SHIMMERING_ATOLL, MooringLocation.VOID_KNIGHTS_OUTPOST, MooringLocation.PORT_ROBERTS, MooringLocation.ANGLERS_RETREAT, MooringLocation.LAST_LIGHT, MooringLocation.RED_ROCK, MooringLocation.MINOTAURS_REST, MooringLocation.ISLE_OF_SOULS, MooringLocation.ISLE_OF_BONES, MooringLocation.LAGUNA_AURORAE, MooringLocation.CHARRED_ISLAND, MooringLocation.TEAR_OF_THE_SOUL, MooringLocation.RELLEKKA, MooringLocation.WYRMSCRAIG, MooringLocation.WYRMSCRAIG_CAVERN, MooringLocation.WINTUMBER_ISLAND, MooringLocation.THE_CROWN_JEWEL, MooringLocation.ETCETERIA, MooringLocation.PORT_TYRAS, MooringLocation.LLEDRITH_ISLAND, MooringLocation.DEEPFIN_POINT, MooringLocation.JATIZSO, MooringLocation.NEITIZNOT, MooringLocation.RAINBOWS_END, MooringLocation.PRIFDDINAS, MooringLocation.SUNBLEAK_ISLAND, MooringLocation.YNYSDAIL, MooringLocation.WATERBIRTH_ISLAND, MooringLocation.PISCATORIS, MooringLocation.LUNAR_ISLE, MooringLocation.BUCCANEERS_HAVEN, MooringLocation.DRUMSTICK_ISLE, MooringLocation.WEISS, MooringLocation.BRITTLE_ISLE, MooringLocation.GRIMSTONE]; }

  tooltip;
  levelReq = 0;
  location;

  getTooltip() {
    return this.tooltip;
  }

  setTooltip(v) {
    this.tooltip = v;
  }

  getLevelReq() {
    return this.levelReq;
  }

  setLevelReq(v) {
    this.levelReq = v;
  }

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "WorldPoint", ctor: () => WorldPoint }],
  };

  constructor(description, level, location) {
    (this.tooltip = ((description + " - Level ") + level));
    (this.location = location);
    (this.levelReq = level);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MooringLocation.__clinitDone) return;
    MooringLocation.__clinitDone = true;
  }

}

