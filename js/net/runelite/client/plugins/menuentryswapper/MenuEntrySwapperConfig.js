import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BuyMode } from './BuyMode.js';
import { FairyRingMode } from './FairyRingMode.js';
import { GEItemCollectMode } from './GEItemCollectMode.js';
import { HouseMode } from './HouseMode.js';
import { SellMode } from './SellMode.js';
import { ShiftDepositMode } from './ShiftDepositMode.js';
import { ShiftWithdrawMode } from './ShiftWithdrawMode.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class MenuEntrySwapperConfig extends Config {
  GROUP = "menuentryswapper";
  itemSection = "items";
  npcSection = "npcs";
  objectSection = "objects";
  uiSection = "ui";
  groundItemSection = "groundItems";

  static __fieldAnns = {
    itemSection: { type: "String", anns: ["ConfigSection(name=Item swaps,description=All options that swap item menu entries.,position=0,closedByDefault=true)"], ctor: () => String },
    npcSection: { type: "String", anns: ["ConfigSection(name=NPC swaps,description=All options that swap NPC menu entries.,position=1,closedByDefault=true)"], ctor: () => String },
    objectSection: { type: "String", anns: ["ConfigSection(name=Object swaps,description=All options that swap object menu entries.,position=2,closedByDefault=true)"], ctor: () => String },
    uiSection: { type: "String", anns: ["ConfigSection(name=UI swaps,description=All options that swap entries in the UI (except items).,position=3,closedByDefault=true)"], ctor: () => String },
    groundItemSection: { type: "String", anns: ["ConfigSection(name=Ground item swaps,description=All options that swap ground item menu entries.,position=4,closedByDefault=true)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MenuEntrySwapperConfig.__clinitDone) return;
    MenuEntrySwapperConfig.__clinitDone = true;
  }

  leftClickCustomization() {
    return true;
  }

  shiftClickCustomization() {
    return true;
  }

  objectCustomization() {
    return true;
  }

  objectShiftClickWalkHere() {
    return false;
  }

  npcCustomization() {
    return true;
  }

  npcShiftClickWalkHere() {
    return false;
  }

  swapAdmire() {
    return true;
  }

  swapAssignment() {
    return true;
  }

  swapBank() {
    return true;
  }

  swapBirdhouseEmpty() {
    return true;
  }

  swapBones() {
    return false;
  }

  swapHerbs() {
    return false;
  }

  swapChase() {
    return true;
  }

  swapExchange() {
    return true;
  }

  swapFairyRing() {
    return FairyRingMode.LAST_DESTINATION;
  }

  swapHarpoon() {
    return false;
  }

  swapBait() {
    return false;
  }

  swapHelp() {
    return true;
  }

  swapHomePortal() {
    return HouseMode.HOME;
  }

  swapPay() {
    return true;
  }

  swapJewelleryBox() {
    return false;
  }

  swapPortalNexus() {
    return false;
  }

  swapPrivate() {
    return false;
  }

  swapPick() {
    return false;
  }

  swapQuick() {
    return true;
  }

  swapBoxTrap() {
    return true;
  }

  swapTeleportItem() {
    return false;
  }

  swapTeleToPoh() {
    return false;
  }

  swapKaramjaGlovesMode() {
    return KaramjaGlovesMode.WEAR;
  }

  swapArdougneCloakMode() {
    return ArdougneCloakMode.WEAR;
  }

  swapRadasBlessingMode() {
    return RadasBlessingMode.EQUIP;
  }

  swapMorytaniaLegsMode() {
    return MorytaniaLegsMode.WEAR;
  }

  swapDesertAmuletMode() {
    return DesertAmuletMode.WEAR;
  }

  swapAbyssTeleport() {
    return true;
  }

  swapTrade() {
    return true;
  }

  swapTravel() {
    return true;
  }

  swapGEItemCollect() {
    return GEItemCollectMode.DEFAULT;
  }

  swapGEAbort() {
    return false;
  }

  bankWithdrawShiftClick() {
    return ShiftWithdrawMode.OFF;
  }

  bankDepositShiftClick() {
    return ShiftDepositMode.OFF;
  }

  shopBuy() {
    return BuyMode.OFF;
  }

  shopSell() {
    return SellMode.OFF;
  }

  swapEssenceMineTeleport() {
    return false;
  }

  swapTan() {
    return false;
  }

  swapDepositItems() {
    return false;
  }

  swapStairsLeftClick() {
    return StairsMode.CLIMB;
  }

  swapStairsShiftClick() {
    return StairsMode.CLIMB;
  }

  swapTemporossLeave() {
    return false;
  }

  removeDeadNpcMenus() {
    return false;
  }

  groundItemShiftClickWalkHere() {
    return false;
  }

}


export class ArdougneCloakMode {
  static WEAR = Object.assign(new ArdougneCloakMode(), { __enumName: "WEAR" });
  static MONASTERY = Object.assign(new ArdougneCloakMode(), { __enumName: "MONASTERY" });
  static FARM = Object.assign(new ArdougneCloakMode(), { __enumName: "FARM" });
  name() { return this.__enumName; }
  static values() { return [ArdougneCloakMode.WEAR, ArdougneCloakMode.MONASTERY, ArdougneCloakMode.FARM]; }

  static __clinitDone = false;
  static __clinit() {
    if (ArdougneCloakMode.__clinitDone) return;
    ArdougneCloakMode.__clinitDone = true;
  }

}


export class KaramjaGlovesMode {
  static WEAR = Object.assign(new KaramjaGlovesMode(), { __enumName: "WEAR" });
  static GEM_MINE = Object.assign(new KaramjaGlovesMode(), { __enumName: "GEM_MINE" });
  static SLAYER_MASTER = Object.assign(new KaramjaGlovesMode(), { __enumName: "SLAYER_MASTER" });
  name() { return this.__enumName; }
  static values() { return [KaramjaGlovesMode.WEAR, KaramjaGlovesMode.GEM_MINE, KaramjaGlovesMode.SLAYER_MASTER]; }

  static __clinitDone = false;
  static __clinit() {
    if (KaramjaGlovesMode.__clinitDone) return;
    KaramjaGlovesMode.__clinitDone = true;
  }

}


export class MorytaniaLegsMode {
  static WEAR = Object.assign(new MorytaniaLegsMode(), { __enumName: "WEAR" });
  static ECTOFUNTUS = Object.assign(new MorytaniaLegsMode(), { __enumName: "ECTOFUNTUS" });
  static BURGH_DE_ROTT = Object.assign(new MorytaniaLegsMode(), { __enumName: "BURGH_DE_ROTT" });
  name() { return this.__enumName; }
  static values() { return [MorytaniaLegsMode.WEAR, MorytaniaLegsMode.ECTOFUNTUS, MorytaniaLegsMode.BURGH_DE_ROTT]; }

  static __clinitDone = false;
  static __clinit() {
    if (MorytaniaLegsMode.__clinitDone) return;
    MorytaniaLegsMode.__clinitDone = true;
  }

  toString() {
    switch (this) {
      case (typeof BURGH_DE_ROTT === 'undefined' ? null : BURGH_DE_ROTT):
      default:
    }
  }

}


export class RadasBlessingMode {
  static EQUIP = Object.assign(new RadasBlessingMode(), { __enumName: "EQUIP" });
  static KOUREND_WOODLAND = Object.assign(new RadasBlessingMode(), { __enumName: "KOUREND_WOODLAND" });
  static MOUNT_KARUULM = Object.assign(new RadasBlessingMode(), { __enumName: "MOUNT_KARUULM" });
  name() { return this.__enumName; }
  static values() { return [RadasBlessingMode.EQUIP, RadasBlessingMode.KOUREND_WOODLAND, RadasBlessingMode.MOUNT_KARUULM]; }

  static __clinitDone = false;
  static __clinit() {
    if (RadasBlessingMode.__clinitDone) return;
    RadasBlessingMode.__clinitDone = true;
  }

}


export class DesertAmuletMode {
  static WEAR = Object.assign(new DesertAmuletMode(), { __enumName: "WEAR" });
  static NARDAH = Object.assign(new DesertAmuletMode(), { __enumName: "NARDAH" });
  static KALPHITE_CAVE = Object.assign(new DesertAmuletMode(), { __enumName: "KALPHITE_CAVE" });
  name() { return this.__enumName; }
  static values() { return [DesertAmuletMode.WEAR, DesertAmuletMode.NARDAH, DesertAmuletMode.KALPHITE_CAVE]; }

  static __clinitDone = false;
  static __clinit() {
    if (DesertAmuletMode.__clinitDone) return;
    DesertAmuletMode.__clinitDone = true;
  }

}


export class StairsMode {
  static CLIMB = Object.assign(new StairsMode(), { __enumName: "CLIMB" });
  static CLIMB_UP = Object.assign(new StairsMode(), { __enumName: "CLIMB_UP" });
  static CLIMB_DOWN = Object.assign(new StairsMode(), { __enumName: "CLIMB_DOWN" });
  name() { return this.__enumName; }
  static values() { return [StairsMode.CLIMB, StairsMode.CLIMB_UP, StairsMode.CLIMB_DOWN]; }

  static __clinitDone = false;
  static __clinit() {
    if (StairsMode.__clinitDone) return;
    StairsMode.__clinitDone = true;
  }

}


