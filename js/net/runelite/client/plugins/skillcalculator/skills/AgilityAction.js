import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { AgilityBonus } from './AgilityBonus.js';
import { NamedSkillAction } from './NamedSkillAction.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { DESERT_HARD_DIARY } from './AgilityBonus.js';
import { FREMENNIK_HARD_DIARY } from './AgilityBonus.js';
import { WILDERNESS_AGILITY_TICKET_101_PLUS } from './AgilityBonus.js';
import { WILDERNESS_AGILITY_TICKET_11_TO_50 } from './AgilityBonus.js';
import { WILDERNESS_AGILITY_TICKET_51_TO_100 } from './AgilityBonus.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class AgilityAction {
  static GNOME_STRONGHOLD_COURSE = Object.assign(new AgilityAction(), { __enumName: "GNOME_STRONGHOLD_COURSE" });
  static DRAYNOR_VILLAGE_ROOFTOP = Object.assign(new AgilityAction(), { __enumName: "DRAYNOR_VILLAGE_ROOFTOP" });
  static SHAYZIEN_BASIC_COURSE = Object.assign(new AgilityAction(), { __enumName: "SHAYZIEN_BASIC_COURSE" });
  static LEAPING_TROUT = Object.assign(new AgilityAction(), { __enumName: "LEAPING_TROUT" });
  static AL_KHARID_ROOFTOP = Object.assign(new AgilityAction(), { __enumName: "AL_KHARID_ROOFTOP" });
  static LEAPING_SALMON = Object.assign(new AgilityAction(), { __enumName: "LEAPING_SALMON" });
  static VARROCK_ROOFTOP = Object.assign(new AgilityAction(), { __enumName: "VARROCK_ROOFTOP" });
  static PENGUIN_AGILITY_COURSE = Object.assign(new AgilityAction(), { __enumName: "PENGUIN_AGILITY_COURSE" });
  static BARBARIAN_OUTPOST = Object.assign(new AgilityAction(), { __enumName: "BARBARIAN_OUTPOST" });
  static CANIFIS_ROOFTOP = Object.assign(new AgilityAction(), { __enumName: "CANIFIS_ROOFTOP" });
  static LEAPING_STURGEON = Object.assign(new AgilityAction(), { __enumName: "LEAPING_STURGEON" });
  static SHAYZIEN_ADVANCED_COURSE = Object.assign(new AgilityAction(), { __enumName: "SHAYZIEN_ADVANCED_COURSE" });
  static APE_ATOLL_COURSE = Object.assign(new AgilityAction(), { __enumName: "APE_ATOLL_COURSE" });
  static COLOSSAL_WYRM_BASIC_COURSE = Object.assign(new AgilityAction(), { __enumName: "COLOSSAL_WYRM_BASIC_COURSE" });
  static FALADOR_ROOFTOP = Object.assign(new AgilityAction(), { __enumName: "FALADOR_ROOFTOP" });
  static WILDERNESS_AGILITY_COURSE_TICKET = Object.assign(new AgilityAction(), { __enumName: "WILDERNESS_AGILITY_COURSE_TICKET" });
  static WILDERNESS_AGILITY_COURSE = Object.assign(new AgilityAction(), { __enumName: "WILDERNESS_AGILITY_COURSE" });
  static HALLOWED_SEPULCHRE_FLOOR_1 = Object.assign(new AgilityAction(), { __enumName: "HALLOWED_SEPULCHRE_FLOOR_1" });
  static SEERS_VILLAGE_ROOFTOP = Object.assign(new AgilityAction(), { __enumName: "SEERS_VILLAGE_ROOFTOP" });
  static WEREWOLF_AGILITY_COURSE = Object.assign(new AgilityAction(), { __enumName: "WEREWOLF_AGILITY_COURSE" });
  static COLOSSAL_WYRM_ADVANCED_COURSE = Object.assign(new AgilityAction(), { __enumName: "COLOSSAL_WYRM_ADVANCED_COURSE" });
  static HALLOWED_SEPULCHRE_FLOOR_2 = Object.assign(new AgilityAction(), { __enumName: "HALLOWED_SEPULCHRE_FLOOR_2" });
  static POLLNIVNEACH_ROOFTOP = Object.assign(new AgilityAction(), { __enumName: "POLLNIVNEACH_ROOFTOP" });
  static DORGESH_KAAN_AGILITY_COURSE = Object.assign(new AgilityAction(), { __enumName: "DORGESH_KAAN_AGILITY_COURSE" });
  static HALLOWED_SEPULCHRE_FLOOR_3 = Object.assign(new AgilityAction(), { __enumName: "HALLOWED_SEPULCHRE_FLOOR_3" });
  static PRIFDDINAS_AGILITY_COURSE = Object.assign(new AgilityAction(), { __enumName: "PRIFDDINAS_AGILITY_COURSE" });
  static HALLOWED_SEPULCHRE_FLOOR_4 = Object.assign(new AgilityAction(), { __enumName: "HALLOWED_SEPULCHRE_FLOOR_4" });
  static RELLEKKA_ROOFTOP = Object.assign(new AgilityAction(), { __enumName: "RELLEKKA_ROOFTOP" });
  static HALLOWED_SEPULCHRE_FLOOR_5 = Object.assign(new AgilityAction(), { __enumName: "HALLOWED_SEPULCHRE_FLOOR_5" });
  static ARDOUGNE_ROOFTOP = Object.assign(new AgilityAction(), { __enumName: "ARDOUGNE_ROOFTOP" });
  name() { return this.__enumName; }
  static values() { return [AgilityAction.GNOME_STRONGHOLD_COURSE, AgilityAction.DRAYNOR_VILLAGE_ROOFTOP, AgilityAction.SHAYZIEN_BASIC_COURSE, AgilityAction.LEAPING_TROUT, AgilityAction.AL_KHARID_ROOFTOP, AgilityAction.LEAPING_SALMON, AgilityAction.VARROCK_ROOFTOP, AgilityAction.PENGUIN_AGILITY_COURSE, AgilityAction.BARBARIAN_OUTPOST, AgilityAction.CANIFIS_ROOFTOP, AgilityAction.LEAPING_STURGEON, AgilityAction.SHAYZIEN_ADVANCED_COURSE, AgilityAction.APE_ATOLL_COURSE, AgilityAction.COLOSSAL_WYRM_BASIC_COURSE, AgilityAction.FALADOR_ROOFTOP, AgilityAction.WILDERNESS_AGILITY_COURSE_TICKET, AgilityAction.WILDERNESS_AGILITY_COURSE, AgilityAction.HALLOWED_SEPULCHRE_FLOOR_1, AgilityAction.SEERS_VILLAGE_ROOFTOP, AgilityAction.WEREWOLF_AGILITY_COURSE, AgilityAction.COLOSSAL_WYRM_ADVANCED_COURSE, AgilityAction.HALLOWED_SEPULCHRE_FLOOR_2, AgilityAction.POLLNIVNEACH_ROOFTOP, AgilityAction.DORGESH_KAAN_AGILITY_COURSE, AgilityAction.HALLOWED_SEPULCHRE_FLOOR_3, AgilityAction.PRIFDDINAS_AGILITY_COURSE, AgilityAction.HALLOWED_SEPULCHRE_FLOOR_4, AgilityAction.RELLEKKA_ROOFTOP, AgilityAction.HALLOWED_SEPULCHRE_FLOOR_5, AgilityAction.ARDOUGNE_ROOFTOP]; }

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
    if (AgilityAction.__clinitDone) return;
    AgilityAction.__clinitDone = true;
  }

  isMembers(itemManager) {
    return true;
  }

  getExcludedSkillBonuses() {
    let others = EnumSet.allOf((AgilityBonus).class);
    switch (this) {
      case (typeof WILDERNESS_AGILITY_COURSE_TICKET === 'undefined' ? null : WILDERNESS_AGILITY_COURSE_TICKET):
      case (typeof POLLNIVNEACH_ROOFTOP === 'undefined' ? null : POLLNIVNEACH_ROOFTOP):
      case (typeof RELLEKKA_ROOFTOP === 'undefined' ? null : RELLEKKA_ROOFTOP):
    }
    return others;
  }

}

