import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ItemSkillAction } from './ItemSkillAction.js';
import { SmithingBonus } from './SmithingBonus.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';

export class SmithingAction {
  static BRONZE_BAR = Object.assign(new SmithingAction(), { __enumName: "BRONZE_BAR" });
  static BRONZE_AXE = Object.assign(new SmithingAction(), { __enumName: "BRONZE_AXE" });
  static BRONZE_DAGGER = Object.assign(new SmithingAction(), { __enumName: "BRONZE_DAGGER" });
  static BRONZE_MACE = Object.assign(new SmithingAction(), { __enumName: "BRONZE_MACE" });
  static BRONZE_BOLTS_UNF = Object.assign(new SmithingAction(), { __enumName: "BRONZE_BOLTS_UNF" });
  static BRONZE_MED_HELM = Object.assign(new SmithingAction(), { __enumName: "BRONZE_MED_HELM" });
  static BRONZE_DART_TIP = Object.assign(new SmithingAction(), { __enumName: "BRONZE_DART_TIP" });
  static BRONZE_NAILS = Object.assign(new SmithingAction(), { __enumName: "BRONZE_NAILS" });
  static BRONZE_SWORD = Object.assign(new SmithingAction(), { __enumName: "BRONZE_SWORD" });
  static BRONZE_WIRE = Object.assign(new SmithingAction(), { __enumName: "BRONZE_WIRE" });
  static BRONZE_CANNONBALL = Object.assign(new SmithingAction(), { __enumName: "BRONZE_CANNONBALL" });
  static BRONZE_ARROWTIPS = Object.assign(new SmithingAction(), { __enumName: "BRONZE_ARROWTIPS" });
  static BRONZE_HASTA = Object.assign(new SmithingAction(), { __enumName: "BRONZE_HASTA" });
  static BRONZE_SCIMITAR = Object.assign(new SmithingAction(), { __enumName: "BRONZE_SCIMITAR" });
  static BRONZE_SPEAR = Object.assign(new SmithingAction(), { __enumName: "BRONZE_SPEAR" });
  static BRONZE_JAVELIN_HEADS = Object.assign(new SmithingAction(), { __enumName: "BRONZE_JAVELIN_HEADS" });
  static BRONZE_LIMBS = Object.assign(new SmithingAction(), { __enumName: "BRONZE_LIMBS" });
  static BRONZE_LONGSWORD = Object.assign(new SmithingAction(), { __enumName: "BRONZE_LONGSWORD" });
  static BRONZE_KNIFE = Object.assign(new SmithingAction(), { __enumName: "BRONZE_KNIFE" });
  static BRONZE_FULL_HELM = Object.assign(new SmithingAction(), { __enumName: "BRONZE_FULL_HELM" });
  static BRONZE_SQ_SHIELD = Object.assign(new SmithingAction(), { __enumName: "BRONZE_SQ_SHIELD" });
  static BRONZE_WARHAMMER = Object.assign(new SmithingAction(), { __enumName: "BRONZE_WARHAMMER" });
  static BRONZE_BATTLEAXE = Object.assign(new SmithingAction(), { __enumName: "BRONZE_BATTLEAXE" });
  static BRONZE_KEEL_PARTS = Object.assign(new SmithingAction(), { __enumName: "BRONZE_KEEL_PARTS" });
  static BRONZE_CHAINBODY = Object.assign(new SmithingAction(), { __enumName: "BRONZE_CHAINBODY" });
  static BRONZE_KITESHIELD = Object.assign(new SmithingAction(), { __enumName: "BRONZE_KITESHIELD" });
  static BRONZE_CLAWS = Object.assign(new SmithingAction(), { __enumName: "BRONZE_CLAWS" });
  static BARRONITE_DEPOSITS = Object.assign(new SmithingAction(), { __enumName: "BARRONITE_DEPOSITS" });
  static BRONZE_2H_SWORD = Object.assign(new SmithingAction(), { __enumName: "BRONZE_2H_SWORD" });
  static IRON_BAR = Object.assign(new SmithingAction(), { __enumName: "IRON_BAR" });
  static IRON_DAGGER = Object.assign(new SmithingAction(), { __enumName: "IRON_DAGGER" });
  static IRON_AXE = Object.assign(new SmithingAction(), { __enumName: "IRON_AXE" });
  static BRONZE_PLATELEGS = Object.assign(new SmithingAction(), { __enumName: "BRONZE_PLATELEGS" });
  static BRONZE_PLATESKIRT = Object.assign(new SmithingAction(), { __enumName: "BRONZE_PLATESKIRT" });
  static IRON_MACE = Object.assign(new SmithingAction(), { __enumName: "IRON_MACE" });
  static IRON_SPIT = Object.assign(new SmithingAction(), { __enumName: "IRON_SPIT" });
  static IRON_BOLTS_UNF = Object.assign(new SmithingAction(), { __enumName: "IRON_BOLTS_UNF" });
  static IRON_MED_HELM = Object.assign(new SmithingAction(), { __enumName: "IRON_MED_HELM" });
  static BRONZE_PLATEBODY = Object.assign(new SmithingAction(), { __enumName: "BRONZE_PLATEBODY" });
  static IRON_DART_TIP = Object.assign(new SmithingAction(), { __enumName: "IRON_DART_TIP" });
  static IRON_NAILS = Object.assign(new SmithingAction(), { __enumName: "IRON_NAILS" });
  static IRON_SWORD = Object.assign(new SmithingAction(), { __enumName: "IRON_SWORD" });
  static SILVER_BAR = Object.assign(new SmithingAction(), { __enumName: "SILVER_BAR" });
  static IRON_CANNONBALL = Object.assign(new SmithingAction(), { __enumName: "IRON_CANNONBALL" });
  static IRON_ARROWTIPS = Object.assign(new SmithingAction(), { __enumName: "IRON_ARROWTIPS" });
  static IRON_HASTA = Object.assign(new SmithingAction(), { __enumName: "IRON_HASTA" });
  static IRON_SCIMITAR = Object.assign(new SmithingAction(), { __enumName: "IRON_SCIMITAR" });
  static IRON_SPEAR = Object.assign(new SmithingAction(), { __enumName: "IRON_SPEAR" });
  static IRON_JAVELIN_HEADS = Object.assign(new SmithingAction(), { __enumName: "IRON_JAVELIN_HEADS" });
  static IRON_LONGSWORD = Object.assign(new SmithingAction(), { __enumName: "IRON_LONGSWORD" });
  static IRON_KNIFE = Object.assign(new SmithingAction(), { __enumName: "IRON_KNIFE" });
  static IRON_FULL_HELM = Object.assign(new SmithingAction(), { __enumName: "IRON_FULL_HELM" });
  static IRON_KEEL_PARTS = Object.assign(new SmithingAction(), { __enumName: "IRON_KEEL_PARTS" });
  static IRON_LIMBS = Object.assign(new SmithingAction(), { __enumName: "IRON_LIMBS" });
  static IRON_SQ_SHIELD = Object.assign(new SmithingAction(), { __enumName: "IRON_SQ_SHIELD" });
  static IRON_WARHAMMER = Object.assign(new SmithingAction(), { __enumName: "IRON_WARHAMMER" });
  static LEAD_BAR = Object.assign(new SmithingAction(), { __enumName: "LEAD_BAR" });
  static IRON_BATTLEAXE = Object.assign(new SmithingAction(), { __enumName: "IRON_BATTLEAXE" });
  static OIL_LANTERN_FRAME = Object.assign(new SmithingAction(), { __enumName: "OIL_LANTERN_FRAME" });
  static IRON_CHAINBODY = Object.assign(new SmithingAction(), { __enumName: "IRON_CHAINBODY" });
  static IRON_KITESHIELD = Object.assign(new SmithingAction(), { __enumName: "IRON_KITESHIELD" });
  static IRON_CLAWS = Object.assign(new SmithingAction(), { __enumName: "IRON_CLAWS" });
  static IRON_2H_SWORD = Object.assign(new SmithingAction(), { __enumName: "IRON_2H_SWORD" });
  static STEEL_BAR = Object.assign(new SmithingAction(), { __enumName: "STEEL_BAR" });
  static STEEL_DAGGER = Object.assign(new SmithingAction(), { __enumName: "STEEL_DAGGER" });
  static STEEL_AXE = Object.assign(new SmithingAction(), { __enumName: "STEEL_AXE" });
  static IRON_PLATELEGS = Object.assign(new SmithingAction(), { __enumName: "IRON_PLATELEGS" });
  static IRON_PLATESKIRT = Object.assign(new SmithingAction(), { __enumName: "IRON_PLATESKIRT" });
  static STEEL_MACE = Object.assign(new SmithingAction(), { __enumName: "STEEL_MACE" });
  static STEEL_BOLTS_UNF = Object.assign(new SmithingAction(), { __enumName: "STEEL_BOLTS_UNF" });
  static STEEL_MED_HELM = Object.assign(new SmithingAction(), { __enumName: "STEEL_MED_HELM" });
  static IRON_PLATEBODY = Object.assign(new SmithingAction(), { __enumName: "IRON_PLATEBODY" });
  static STEEL_DART_TIP = Object.assign(new SmithingAction(), { __enumName: "STEEL_DART_TIP" });
  static STEEL_NAILS = Object.assign(new SmithingAction(), { __enumName: "STEEL_NAILS" });
  static STEEL_SWORD = Object.assign(new SmithingAction(), { __enumName: "STEEL_SWORD" });
  static STEEL_CANNONBALL = Object.assign(new SmithingAction(), { __enumName: "STEEL_CANNONBALL" });
  static STEEL_ARROWTIPS = Object.assign(new SmithingAction(), { __enumName: "STEEL_ARROWTIPS" });
  static STEEL_HASTA = Object.assign(new SmithingAction(), { __enumName: "STEEL_HASTA" });
  static STEEL_SCIMITAR = Object.assign(new SmithingAction(), { __enumName: "STEEL_SCIMITAR" });
  static STEEL_SPEAR = Object.assign(new SmithingAction(), { __enumName: "STEEL_SPEAR" });
  static STEEL_JAVELIN_HEADS = Object.assign(new SmithingAction(), { __enumName: "STEEL_JAVELIN_HEADS" });
  static STEEL_LIMBS = Object.assign(new SmithingAction(), { __enumName: "STEEL_LIMBS" });
  static STEEL_STUDS = Object.assign(new SmithingAction(), { __enumName: "STEEL_STUDS" });
  static STEEL_LONGSWORD = Object.assign(new SmithingAction(), { __enumName: "STEEL_LONGSWORD" });
  static STEEL_KNIFE = Object.assign(new SmithingAction(), { __enumName: "STEEL_KNIFE" });
  static STEEL_FULL_HELM = Object.assign(new SmithingAction(), { __enumName: "STEEL_FULL_HELM" });
  static STEEL_SQ_SHIELD = Object.assign(new SmithingAction(), { __enumName: "STEEL_SQ_SHIELD" });
  static STEEL_KEEL_PARTS = Object.assign(new SmithingAction(), { __enumName: "STEEL_KEEL_PARTS" });
  static STEEL_WARHAMMER = Object.assign(new SmithingAction(), { __enumName: "STEEL_WARHAMMER" });
  static GOLD_BAR = Object.assign(new SmithingAction(), { __enumName: "GOLD_BAR" });
  static STEEL_BATTLEAXE = Object.assign(new SmithingAction(), { __enumName: "STEEL_BATTLEAXE" });
  static STEEL_CHAINBODY = Object.assign(new SmithingAction(), { __enumName: "STEEL_CHAINBODY" });
  static STEEL_KITESHIELD = Object.assign(new SmithingAction(), { __enumName: "STEEL_KITESHIELD" });
  static STEEL_CLAWS = Object.assign(new SmithingAction(), { __enumName: "STEEL_CLAWS" });
  static STEEL_2H_SWORD = Object.assign(new SmithingAction(), { __enumName: "STEEL_2H_SWORD" });
  static STEEL_PLATELEGS = Object.assign(new SmithingAction(), { __enumName: "STEEL_PLATELEGS" });
  static STEEL_PLATESKIRT = Object.assign(new SmithingAction(), { __enumName: "STEEL_PLATESKIRT" });
  static STEEL_PLATEBODY = Object.assign(new SmithingAction(), { __enumName: "STEEL_PLATEBODY" });
  static BULLSEYE_LANTERN_UNF = Object.assign(new SmithingAction(), { __enumName: "BULLSEYE_LANTERN_UNF" });
  static MITHRIL_BAR = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_BAR" });
  static MITHRIL_DAGGER = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_DAGGER" });
  static MITHRIL_AXE = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_AXE" });
  static MITHRIL_MACE = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_MACE" });
  static MITHRIL_BOLTS_UNF = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_BOLTS_UNF" });
  static MITHRIL_MED_HELM = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_MED_HELM" });
  static MITHRIL_DART_TIP = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_DART_TIP" });
  static MITHRIL_NAILS = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_NAILS" });
  static MITHRIL_SWORD = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_SWORD" });
  static MITHRIL_CANNONBALL = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_CANNONBALL" });
  static MITHRIL_ARROWTIPS = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_ARROWTIPS" });
  static MITHRIL_HASTA = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_HASTA" });
  static MITHRIL_SCIMITAR = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_SCIMITAR" });
  static MITHRIL_SPEAR = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_SPEAR" });
  static MITHRIL_JAVELIN_HEADS = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_JAVELIN_HEADS" });
  static MITHRIL_LIMBS = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_LIMBS" });
  static MITHRIL_LONGSWORD = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_LONGSWORD" });
  static MITHRIL_KEEL_PARTS = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_KEEL_PARTS" });
  static MITHRIL_KNIFE = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_KNIFE" });
  static MITHRIL_FULL_HELM = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_FULL_HELM" });
  static MITHRIL_SQ_SHIELD = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_SQ_SHIELD" });
  static MITH_GRAPPLE_TIP = Object.assign(new SmithingAction(), { __enumName: "MITH_GRAPPLE_TIP" });
  static MITHRIL_WARHAMMER = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_WARHAMMER" });
  static DRAGON_SQ_SHIELD = Object.assign(new SmithingAction(), { __enumName: "DRAGON_SQ_SHIELD" });
  static MITHRIL_BATTLEAXE = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_BATTLEAXE" });
  static MITHRIL_CHAINBODY = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_CHAINBODY" });
  static MITHRIL_KITESHIELD = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_KITESHIELD" });
  static MITHRIL_CLAWS = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_CLAWS" });
  static MITHRIL_2H_SWORD = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_2H_SWORD" });
  static MITHRIL_PLATELEGS = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_PLATELEGS" });
  static MITHRIL_PLATESKIRT = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_PLATESKIRT" });
  static MITHRIL_PLATEBODY = Object.assign(new SmithingAction(), { __enumName: "MITHRIL_PLATEBODY" });
  static ADAMANTITE_BAR = Object.assign(new SmithingAction(), { __enumName: "ADAMANTITE_BAR" });
  static ADAMANT_DAGGER = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_DAGGER" });
  static ADAMANT_AXE = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_AXE" });
  static ADAMANT_MACE = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_MACE" });
  static ADAMANT_BOLTS_UNF = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_BOLTS_UNF" });
  static ADAMANT_MED_HELM = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_MED_HELM" });
  static CUPRONICKEL_BAR = Object.assign(new SmithingAction(), { __enumName: "CUPRONICKEL_BAR" });
  static ADAMANTITE_NAILS = Object.assign(new SmithingAction(), { __enumName: "ADAMANTITE_NAILS" });
  static ADAMANT_DART_TIP = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_DART_TIP" });
  static ADAMANT_SWORD = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_SWORD" });
  static ADAMANT_KEEL_PARTS = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_KEEL_PARTS" });
  static ADAMANT_CANNONBALL = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_CANNONBALL" });
  static ADAMANT_ARROWTIPS = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_ARROWTIPS" });
  static ADAMANT_HASTA = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_HASTA" });
  static ADAMANT_SCIMITAR = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_SCIMITAR" });
  static ADAMANT_SPEAR = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_SPEAR" });
  static ADAMANTITE_LIMBS = Object.assign(new SmithingAction(), { __enumName: "ADAMANTITE_LIMBS" });
  static ADAMANT_JAVELIN_HEADS = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_JAVELIN_HEADS" });
  static ADAMANT_LONGSWORD = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_LONGSWORD" });
  static ADAMANT_KNIFE = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_KNIFE" });
  static ADAMANT_FULL_HELM = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_FULL_HELM" });
  static ADAMANT_SQ_SHIELD = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_SQ_SHIELD" });
  static ADAMANT_WARHAMMER = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_WARHAMMER" });
  static ADAMANT_BATTLEAXE = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_BATTLEAXE" });
  static ADAMANT_CHAINBODY = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_CHAINBODY" });
  static ADAMANT_KITESHIELD = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_KITESHIELD" });
  static ADAMANT_CLAWS = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_CLAWS" });
  static ADAMANT_2H_SWORD = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_2H_SWORD" });
  static RUNITE_BAR = Object.assign(new SmithingAction(), { __enumName: "RUNITE_BAR" });
  static RUNE_DAGGER = Object.assign(new SmithingAction(), { __enumName: "RUNE_DAGGER" });
  static RUNE_AXE = Object.assign(new SmithingAction(), { __enumName: "RUNE_AXE" });
  static ADAMANT_PLATELEGS = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_PLATELEGS" });
  static ADAMANT_PLATESKIRT = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_PLATESKIRT" });
  static RUNE_KEEL_PARTS = Object.assign(new SmithingAction(), { __enumName: "RUNE_KEEL_PARTS" });
  static RUNE_MACE = Object.assign(new SmithingAction(), { __enumName: "RUNE_MACE" });
  static RUNE_MED_HELM = Object.assign(new SmithingAction(), { __enumName: "RUNE_MED_HELM" });
  static RUNITE_BOLTS_UNF = Object.assign(new SmithingAction(), { __enumName: "RUNITE_BOLTS_UNF" });
  static ADAMANT_PLATEBODY = Object.assign(new SmithingAction(), { __enumName: "ADAMANT_PLATEBODY" });
  static RUNE_DART_TIP = Object.assign(new SmithingAction(), { __enumName: "RUNE_DART_TIP" });
  static RUNE_NAILS = Object.assign(new SmithingAction(), { __enumName: "RUNE_NAILS" });
  static RUNE_SWORD = Object.assign(new SmithingAction(), { __enumName: "RUNE_SWORD" });
  static RUNE_CANNONBALL = Object.assign(new SmithingAction(), { __enumName: "RUNE_CANNONBALL" });
  static RUNE_ARROWTIPS = Object.assign(new SmithingAction(), { __enumName: "RUNE_ARROWTIPS" });
  static RUNE_HASTA = Object.assign(new SmithingAction(), { __enumName: "RUNE_HASTA" });
  static RUNE_SCIMITAR = Object.assign(new SmithingAction(), { __enumName: "RUNE_SCIMITAR" });
  static RUNE_SPEAR = Object.assign(new SmithingAction(), { __enumName: "RUNE_SPEAR" });
  static DRAGONFIRE_SHIELD = Object.assign(new SmithingAction(), { __enumName: "DRAGONFIRE_SHIELD" });
  static RUNE_JAVELIN_HEADS = Object.assign(new SmithingAction(), { __enumName: "RUNE_JAVELIN_HEADS" });
  static RUNITE_LIMBS = Object.assign(new SmithingAction(), { __enumName: "RUNITE_LIMBS" });
  static RUNE_LONGSWORD = Object.assign(new SmithingAction(), { __enumName: "RUNE_LONGSWORD" });
  static RUNE_KNIFE = Object.assign(new SmithingAction(), { __enumName: "RUNE_KNIFE" });
  static RUNE_FULL_HELM = Object.assign(new SmithingAction(), { __enumName: "RUNE_FULL_HELM" });
  static RUNE_SQ_SHIELD = Object.assign(new SmithingAction(), { __enumName: "RUNE_SQ_SHIELD" });
  static RUNE_WARHAMMER = Object.assign(new SmithingAction(), { __enumName: "RUNE_WARHAMMER" });
  static DRAGON_KEEL_PARTS = Object.assign(new SmithingAction(), { __enumName: "DRAGON_KEEL_PARTS" });
  static RUNE_BATTLEAXE = Object.assign(new SmithingAction(), { __enumName: "RUNE_BATTLEAXE" });
  static RUNE_CHAINBODY = Object.assign(new SmithingAction(), { __enumName: "RUNE_CHAINBODY" });
  static RUNE_KITESHIELD = Object.assign(new SmithingAction(), { __enumName: "RUNE_KITESHIELD" });
  static RUNE_CLAWS = Object.assign(new SmithingAction(), { __enumName: "RUNE_CLAWS" });
  static RUNE_2H_SWORD = Object.assign(new SmithingAction(), { __enumName: "RUNE_2H_SWORD" });
  static RUNE_PLATELEGS = Object.assign(new SmithingAction(), { __enumName: "RUNE_PLATELEGS" });
  static RUNE_PLATESKIRT = Object.assign(new SmithingAction(), { __enumName: "RUNE_PLATESKIRT" });
  static RUNE_PLATEBODY = Object.assign(new SmithingAction(), { __enumName: "RUNE_PLATEBODY" });
  name() { return this.__enumName; }
  static values() { return [SmithingAction.BRONZE_BAR, SmithingAction.BRONZE_AXE, SmithingAction.BRONZE_DAGGER, SmithingAction.BRONZE_MACE, SmithingAction.BRONZE_BOLTS_UNF, SmithingAction.BRONZE_MED_HELM, SmithingAction.BRONZE_DART_TIP, SmithingAction.BRONZE_NAILS, SmithingAction.BRONZE_SWORD, SmithingAction.BRONZE_WIRE, SmithingAction.BRONZE_CANNONBALL, SmithingAction.BRONZE_ARROWTIPS, SmithingAction.BRONZE_HASTA, SmithingAction.BRONZE_SCIMITAR, SmithingAction.BRONZE_SPEAR, SmithingAction.BRONZE_JAVELIN_HEADS, SmithingAction.BRONZE_LIMBS, SmithingAction.BRONZE_LONGSWORD, SmithingAction.BRONZE_KNIFE, SmithingAction.BRONZE_FULL_HELM, SmithingAction.BRONZE_SQ_SHIELD, SmithingAction.BRONZE_WARHAMMER, SmithingAction.BRONZE_BATTLEAXE, SmithingAction.BRONZE_KEEL_PARTS, SmithingAction.BRONZE_CHAINBODY, SmithingAction.BRONZE_KITESHIELD, SmithingAction.BRONZE_CLAWS, SmithingAction.BARRONITE_DEPOSITS, SmithingAction.BRONZE_2H_SWORD, SmithingAction.IRON_BAR, SmithingAction.IRON_DAGGER, SmithingAction.IRON_AXE, SmithingAction.BRONZE_PLATELEGS, SmithingAction.BRONZE_PLATESKIRT, SmithingAction.IRON_MACE, SmithingAction.IRON_SPIT, SmithingAction.IRON_BOLTS_UNF, SmithingAction.IRON_MED_HELM, SmithingAction.BRONZE_PLATEBODY, SmithingAction.IRON_DART_TIP, SmithingAction.IRON_NAILS, SmithingAction.IRON_SWORD, SmithingAction.SILVER_BAR, SmithingAction.IRON_CANNONBALL, SmithingAction.IRON_ARROWTIPS, SmithingAction.IRON_HASTA, SmithingAction.IRON_SCIMITAR, SmithingAction.IRON_SPEAR, SmithingAction.IRON_JAVELIN_HEADS, SmithingAction.IRON_LONGSWORD, SmithingAction.IRON_KNIFE, SmithingAction.IRON_FULL_HELM, SmithingAction.IRON_KEEL_PARTS, SmithingAction.IRON_LIMBS, SmithingAction.IRON_SQ_SHIELD, SmithingAction.IRON_WARHAMMER, SmithingAction.LEAD_BAR, SmithingAction.IRON_BATTLEAXE, SmithingAction.OIL_LANTERN_FRAME, SmithingAction.IRON_CHAINBODY, SmithingAction.IRON_KITESHIELD, SmithingAction.IRON_CLAWS, SmithingAction.IRON_2H_SWORD, SmithingAction.STEEL_BAR, SmithingAction.STEEL_DAGGER, SmithingAction.STEEL_AXE, SmithingAction.IRON_PLATELEGS, SmithingAction.IRON_PLATESKIRT, SmithingAction.STEEL_MACE, SmithingAction.STEEL_BOLTS_UNF, SmithingAction.STEEL_MED_HELM, SmithingAction.IRON_PLATEBODY, SmithingAction.STEEL_DART_TIP, SmithingAction.STEEL_NAILS, SmithingAction.STEEL_SWORD, SmithingAction.STEEL_CANNONBALL, SmithingAction.STEEL_ARROWTIPS, SmithingAction.STEEL_HASTA, SmithingAction.STEEL_SCIMITAR, SmithingAction.STEEL_SPEAR, SmithingAction.STEEL_JAVELIN_HEADS, SmithingAction.STEEL_LIMBS, SmithingAction.STEEL_STUDS, SmithingAction.STEEL_LONGSWORD, SmithingAction.STEEL_KNIFE, SmithingAction.STEEL_FULL_HELM, SmithingAction.STEEL_SQ_SHIELD, SmithingAction.STEEL_KEEL_PARTS, SmithingAction.STEEL_WARHAMMER, SmithingAction.GOLD_BAR, SmithingAction.STEEL_BATTLEAXE, SmithingAction.STEEL_CHAINBODY, SmithingAction.STEEL_KITESHIELD, SmithingAction.STEEL_CLAWS, SmithingAction.STEEL_2H_SWORD, SmithingAction.STEEL_PLATELEGS, SmithingAction.STEEL_PLATESKIRT, SmithingAction.STEEL_PLATEBODY, SmithingAction.BULLSEYE_LANTERN_UNF, SmithingAction.MITHRIL_BAR, SmithingAction.MITHRIL_DAGGER, SmithingAction.MITHRIL_AXE, SmithingAction.MITHRIL_MACE, SmithingAction.MITHRIL_BOLTS_UNF, SmithingAction.MITHRIL_MED_HELM, SmithingAction.MITHRIL_DART_TIP, SmithingAction.MITHRIL_NAILS, SmithingAction.MITHRIL_SWORD, SmithingAction.MITHRIL_CANNONBALL, SmithingAction.MITHRIL_ARROWTIPS, SmithingAction.MITHRIL_HASTA, SmithingAction.MITHRIL_SCIMITAR, SmithingAction.MITHRIL_SPEAR, SmithingAction.MITHRIL_JAVELIN_HEADS, SmithingAction.MITHRIL_LIMBS, SmithingAction.MITHRIL_LONGSWORD, SmithingAction.MITHRIL_KEEL_PARTS, SmithingAction.MITHRIL_KNIFE, SmithingAction.MITHRIL_FULL_HELM, SmithingAction.MITHRIL_SQ_SHIELD, SmithingAction.MITH_GRAPPLE_TIP, SmithingAction.MITHRIL_WARHAMMER, SmithingAction.DRAGON_SQ_SHIELD, SmithingAction.MITHRIL_BATTLEAXE, SmithingAction.MITHRIL_CHAINBODY, SmithingAction.MITHRIL_KITESHIELD, SmithingAction.MITHRIL_CLAWS, SmithingAction.MITHRIL_2H_SWORD, SmithingAction.MITHRIL_PLATELEGS, SmithingAction.MITHRIL_PLATESKIRT, SmithingAction.MITHRIL_PLATEBODY, SmithingAction.ADAMANTITE_BAR, SmithingAction.ADAMANT_DAGGER, SmithingAction.ADAMANT_AXE, SmithingAction.ADAMANT_MACE, SmithingAction.ADAMANT_BOLTS_UNF, SmithingAction.ADAMANT_MED_HELM, SmithingAction.CUPRONICKEL_BAR, SmithingAction.ADAMANTITE_NAILS, SmithingAction.ADAMANT_DART_TIP, SmithingAction.ADAMANT_SWORD, SmithingAction.ADAMANT_KEEL_PARTS, SmithingAction.ADAMANT_CANNONBALL, SmithingAction.ADAMANT_ARROWTIPS, SmithingAction.ADAMANT_HASTA, SmithingAction.ADAMANT_SCIMITAR, SmithingAction.ADAMANT_SPEAR, SmithingAction.ADAMANTITE_LIMBS, SmithingAction.ADAMANT_JAVELIN_HEADS, SmithingAction.ADAMANT_LONGSWORD, SmithingAction.ADAMANT_KNIFE, SmithingAction.ADAMANT_FULL_HELM, SmithingAction.ADAMANT_SQ_SHIELD, SmithingAction.ADAMANT_WARHAMMER, SmithingAction.ADAMANT_BATTLEAXE, SmithingAction.ADAMANT_CHAINBODY, SmithingAction.ADAMANT_KITESHIELD, SmithingAction.ADAMANT_CLAWS, SmithingAction.ADAMANT_2H_SWORD, SmithingAction.RUNITE_BAR, SmithingAction.RUNE_DAGGER, SmithingAction.RUNE_AXE, SmithingAction.ADAMANT_PLATELEGS, SmithingAction.ADAMANT_PLATESKIRT, SmithingAction.RUNE_KEEL_PARTS, SmithingAction.RUNE_MACE, SmithingAction.RUNE_MED_HELM, SmithingAction.RUNITE_BOLTS_UNF, SmithingAction.ADAMANT_PLATEBODY, SmithingAction.RUNE_DART_TIP, SmithingAction.RUNE_NAILS, SmithingAction.RUNE_SWORD, SmithingAction.RUNE_CANNONBALL, SmithingAction.RUNE_ARROWTIPS, SmithingAction.RUNE_HASTA, SmithingAction.RUNE_SCIMITAR, SmithingAction.RUNE_SPEAR, SmithingAction.DRAGONFIRE_SHIELD, SmithingAction.RUNE_JAVELIN_HEADS, SmithingAction.RUNITE_LIMBS, SmithingAction.RUNE_LONGSWORD, SmithingAction.RUNE_KNIFE, SmithingAction.RUNE_FULL_HELM, SmithingAction.RUNE_SQ_SHIELD, SmithingAction.RUNE_WARHAMMER, SmithingAction.DRAGON_KEEL_PARTS, SmithingAction.RUNE_BATTLEAXE, SmithingAction.RUNE_CHAINBODY, SmithingAction.RUNE_KITESHIELD, SmithingAction.RUNE_CLAWS, SmithingAction.RUNE_2H_SWORD, SmithingAction.RUNE_PLATELEGS, SmithingAction.RUNE_PLATESKIRT, SmithingAction.RUNE_PLATEBODY]; }

  itemId = 0;
  level = 0;
  xp;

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

  constructor(a0, a1, a2) {
    this.itemId = a0;
    this.level = a1;
    this.xp = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (SmithingAction.__clinitDone) return;
    SmithingAction.__clinitDone = true;
  }

  getExcludedSkillBonuses() {
    let others = EnumSet.allOf((SmithingBonus).class);
    if ((this == SmithingAction.GOLD_BAR))
    {
      others.remove(SmithingBonus.GOLDSMITH_GAUNTLETS);
    }
    return others;
  }

}

