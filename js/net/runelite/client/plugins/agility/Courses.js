import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';

export class Courses {
  static GNOME = Object.assign(new Courses(), { __enumName: "GNOME" });
  static SHAYZIEN_BASIC = Object.assign(new Courses(), { __enumName: "SHAYZIEN_BASIC" });
  static DRAYNOR = Object.assign(new Courses(), { __enumName: "DRAYNOR" });
  static AL_KHARID = Object.assign(new Courses(), { __enumName: "AL_KHARID" });
  static PYRAMID = Object.assign(new Courses(), { __enumName: "PYRAMID" });
  static VARROCK = Object.assign(new Courses(), { __enumName: "VARROCK" });
  static PENGUIN = Object.assign(new Courses(), { __enumName: "PENGUIN" });
  static BARBARIAN = Object.assign(new Courses(), { __enumName: "BARBARIAN" });
  static CANIFIS = Object.assign(new Courses(), { __enumName: "CANIFIS" });
  static APE_ATOLL = Object.assign(new Courses(), { __enumName: "APE_ATOLL" });
  static SHAYZIEN_ADVANCED = Object.assign(new Courses(), { __enumName: "SHAYZIEN_ADVANCED" });
  static FALADOR = Object.assign(new Courses(), { __enumName: "FALADOR" });
  static COLOSSAL_WYRM_BASIC = Object.assign(new Courses(), { __enumName: "COLOSSAL_WYRM_BASIC" });
  static WILDERNESS = Object.assign(new Courses(), { __enumName: "WILDERNESS" });
  static WEREWOLF = Object.assign(new Courses(), { __enumName: "WEREWOLF" });
  static SEERS = Object.assign(new Courses(), { __enumName: "SEERS" });
  static COLOSSAL_WYRM_ADVANCED = Object.assign(new Courses(), { __enumName: "COLOSSAL_WYRM_ADVANCED" });
  static POLLNIVNEACH = Object.assign(new Courses(), { __enumName: "POLLNIVNEACH" });
  static RELLEKA = Object.assign(new Courses(), { __enumName: "RELLEKA" });
  static PRIFDDINAS = Object.assign(new Courses(), { __enumName: "PRIFDDINAS" });
  static ARDOUGNE = Object.assign(new Courses(), { __enumName: "ARDOUGNE" });
  name() { return this.__enumName; }
  static values() { return [Courses.GNOME, Courses.SHAYZIEN_BASIC, Courses.DRAYNOR, Courses.AL_KHARID, Courses.PYRAMID, Courses.VARROCK, Courses.PENGUIN, Courses.BARBARIAN, Courses.CANIFIS, Courses.APE_ATOLL, Courses.SHAYZIEN_ADVANCED, Courses.FALADOR, Courses.COLOSSAL_WYRM_BASIC, Courses.WILDERNESS, Courses.WEREWOLF, Courses.SEERS, Courses.COLOSSAL_WYRM_ADVANCED, Courses.POLLNIVNEACH, Courses.RELLEKA, Courses.PRIFDDINAS, Courses.ARDOUGNE]; }

  static coursesByRegion;
  totalXpProvider;
  regionId = 0;
  courseEndWorldPoints;

  static __fieldAnns = {
    totalXpProvider: { type: "Function", anns: ["Getter"] },
    regionId: { type: "int", anns: ["Getter"] },
    courseEndWorldPoints: { type: "WorldPoint", anns: ["Getter"], ctor: () => WorldPoint },
  };

  static __ctorParams = {
    1: [{ type: "double" }],
    3: [{ type: "double" }, { type: "int" }, { type: "WorldPoint", ctor: () => WorldPoint }],
    3: [{ type: "Function" }, { type: "int" }, { type: "WorldPoint", ctor: () => WorldPoint }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number' && __args[2] instanceof WorldPoint) {
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && typeof __args[1] === 'number' && __args[2] instanceof WorldPoint) {
      __done = true;
      this.__ctor2(...__args);
    }
  }

  __ctor0(totalXp) {
    this.__ctor1(totalXp, (-1), null);
  }

  __ctor1(totalXp, regionId, courseEndWorldPoints) {
    this.__ctor1((client) => totalXp, regionId, courseEndWorldPoints);
  }

  __ctor2(totalXpProvider, regionId, courseEndWorldPoints) {
    (this.totalXpProvider = totalXpProvider);
    (this.regionId = regionId);
    (this.courseEndWorldPoints = courseEndWorldPoints);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Courses.__clinitDone) return;
    Courses.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const course of values())
    {
      if ((course.regionId == (-1)))
      {
        continue;
      }
      builder.put(course.regionId, course);
    }
    (Courses.coursesByRegion = builder.build());
  }

  static getCourse(regionId) {
    Courses.__clinit();
    return Courses.coursesByRegion.get_(regionId);
  }

}

