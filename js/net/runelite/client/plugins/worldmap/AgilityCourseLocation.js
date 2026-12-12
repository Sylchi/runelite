import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class AgilityCourseLocation {
  static AGILITY_PYRAMID = Object.assign(new AgilityCourseLocation(), { __enumName: "AGILITY_PYRAMID" });
  static AL_KHARID_ROOFTOP_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "AL_KHARID_ROOFTOP_COURSE" });
  static APE_ATOLL_AGILITY_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "APE_ATOLL_AGILITY_COURSE" });
  static ARDOUGNE_ROOFTOP_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "ARDOUGNE_ROOFTOP_COURSE" });
  static BARBARIAN_OUTPOST_AGILITY_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "BARBARIAN_OUTPOST_AGILITY_COURSE" });
  static BRIMHAVEN_AGILITY_ARENA = Object.assign(new AgilityCourseLocation(), { __enumName: "BRIMHAVEN_AGILITY_ARENA" });
  static CANIFIS_ROOFTOP_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "CANIFIS_ROOFTOP_COURSE" });
  static COLOSSAL_WYRM_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "COLOSSAL_WYRM_COURSE" });
  static DRAYNOR_VILLAGE_ROOFTOP_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "DRAYNOR_VILLAGE_ROOFTOP_COURSE" });
  static FALADOR_ROOFTOP_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "FALADOR_ROOFTOP_COURSE" });
  static GNOME_STRONGHOLD_AGILITY_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "GNOME_STRONGHOLD_AGILITY_COURSE" });
  static PENGUIN_AGILITY_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "PENGUIN_AGILITY_COURSE" });
  static POLLNIVNEACH_ROOFTOP_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "POLLNIVNEACH_ROOFTOP_COURSE" });
  static PRIFDDINAS_AGILITY_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "PRIFDDINAS_AGILITY_COURSE" });
  static RELLEKKA_ROOFTOP_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "RELLEKKA_ROOFTOP_COURSE" });
  static SEERS_VILLAGE_ROOFTOP_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "SEERS_VILLAGE_ROOFTOP_COURSE" });
  static SHAYZIEN_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "SHAYZIEN_COURSE" });
  static VARROCK_ROOFTOP_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "VARROCK_ROOFTOP_COURSE" });
  static WEREWOLF_AGILITY_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "WEREWOLF_AGILITY_COURSE" });
  static WILDERNESS_AGILITY_COURSE = Object.assign(new AgilityCourseLocation(), { __enumName: "WILDERNESS_AGILITY_COURSE" });
  name() { return this.__enumName; }
  static values() { return [AgilityCourseLocation.AGILITY_PYRAMID, AgilityCourseLocation.AL_KHARID_ROOFTOP_COURSE, AgilityCourseLocation.APE_ATOLL_AGILITY_COURSE, AgilityCourseLocation.ARDOUGNE_ROOFTOP_COURSE, AgilityCourseLocation.BARBARIAN_OUTPOST_AGILITY_COURSE, AgilityCourseLocation.BRIMHAVEN_AGILITY_ARENA, AgilityCourseLocation.CANIFIS_ROOFTOP_COURSE, AgilityCourseLocation.COLOSSAL_WYRM_COURSE, AgilityCourseLocation.DRAYNOR_VILLAGE_ROOFTOP_COURSE, AgilityCourseLocation.FALADOR_ROOFTOP_COURSE, AgilityCourseLocation.GNOME_STRONGHOLD_AGILITY_COURSE, AgilityCourseLocation.PENGUIN_AGILITY_COURSE, AgilityCourseLocation.POLLNIVNEACH_ROOFTOP_COURSE, AgilityCourseLocation.PRIFDDINAS_AGILITY_COURSE, AgilityCourseLocation.RELLEKKA_ROOFTOP_COURSE, AgilityCourseLocation.SEERS_VILLAGE_ROOFTOP_COURSE, AgilityCourseLocation.SHAYZIEN_COURSE, AgilityCourseLocation.VARROCK_ROOFTOP_COURSE, AgilityCourseLocation.WEREWOLF_AGILITY_COURSE, AgilityCourseLocation.WILDERNESS_AGILITY_COURSE]; }

  tooltip;
  location;
  rooftopCourse;

  getTooltip() {
    return this.tooltip;
  }

  setTooltip(v) {
    this.tooltip = v;
  }

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  isRooftopCourse() {
    return this.rooftopCourse;
  }

  setRooftopCourse(v) {
    this.rooftopCourse = v;
  }

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "WorldPoint", ctor: () => WorldPoint }],
  };

  constructor(tooltip, location) {
    (this.tooltip = tooltip);
    (this.location = location);
    (this.rooftopCourse = this.name().contains("ROOFTOP_COURSE"));
  }

  static __clinitDone = false;
  static __clinit() {
    if (AgilityCourseLocation.__clinitDone) return;
    AgilityCourseLocation.__clinitDone = true;
  }

}

