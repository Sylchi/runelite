import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { PatchImplementation } from './PatchImplementation.js';

export class Produce {
  static WEEDS = Object.assign(new Produce(), { __enumName: "WEEDS" });
  static SCARECROW = Object.assign(new Produce(), { __enumName: "SCARECROW" });
  static POTATO = Object.assign(new Produce(), { __enumName: "POTATO" });
  static ONION = Object.assign(new Produce(), { __enumName: "ONION" });
  static CABBAGE = Object.assign(new Produce(), { __enumName: "CABBAGE" });
  static TOMATO = Object.assign(new Produce(), { __enumName: "TOMATO" });
  static SWEETCORN = Object.assign(new Produce(), { __enumName: "SWEETCORN" });
  static STRAWBERRY = Object.assign(new Produce(), { __enumName: "STRAWBERRY" });
  static WATERMELON = Object.assign(new Produce(), { __enumName: "WATERMELON" });
  static SNAPE_GRASS = Object.assign(new Produce(), { __enumName: "SNAPE_GRASS" });
  static MARIGOLD = Object.assign(new Produce(), { __enumName: "MARIGOLD" });
  static ROSEMARY = Object.assign(new Produce(), { __enumName: "ROSEMARY" });
  static NASTURTIUM = Object.assign(new Produce(), { __enumName: "NASTURTIUM" });
  static WOAD = Object.assign(new Produce(), { __enumName: "WOAD" });
  static LIMPWURT = Object.assign(new Produce(), { __enumName: "LIMPWURT" });
  static WHITE_LILY = Object.assign(new Produce(), { __enumName: "WHITE_LILY" });
  static REDBERRIES = Object.assign(new Produce(), { __enumName: "REDBERRIES" });
  static CADAVABERRIES = Object.assign(new Produce(), { __enumName: "CADAVABERRIES" });
  static DWELLBERRIES = Object.assign(new Produce(), { __enumName: "DWELLBERRIES" });
  static JANGERBERRIES = Object.assign(new Produce(), { __enumName: "JANGERBERRIES" });
  static WHITEBERRIES = Object.assign(new Produce(), { __enumName: "WHITEBERRIES" });
  static POISON_IVY = Object.assign(new Produce(), { __enumName: "POISON_IVY" });
  static BARLEY = Object.assign(new Produce(), { __enumName: "BARLEY" });
  static HAMMERSTONE = Object.assign(new Produce(), { __enumName: "HAMMERSTONE" });
  static ASGARNIAN = Object.assign(new Produce(), { __enumName: "ASGARNIAN" });
  static JUTE = Object.assign(new Produce(), { __enumName: "JUTE" });
  static YANILLIAN = Object.assign(new Produce(), { __enumName: "YANILLIAN" });
  static FLAX = Object.assign(new Produce(), { __enumName: "FLAX" });
  static KRANDORIAN = Object.assign(new Produce(), { __enumName: "KRANDORIAN" });
  static WILDBLOOD = Object.assign(new Produce(), { __enumName: "WILDBLOOD" });
  static HEMP = Object.assign(new Produce(), { __enumName: "HEMP" });
  static COTTON = Object.assign(new Produce(), { __enumName: "COTTON" });
  static GUAM = Object.assign(new Produce(), { __enumName: "GUAM" });
  static MARRENTILL = Object.assign(new Produce(), { __enumName: "MARRENTILL" });
  static TARROMIN = Object.assign(new Produce(), { __enumName: "TARROMIN" });
  static HARRALANDER = Object.assign(new Produce(), { __enumName: "HARRALANDER" });
  static RANARR = Object.assign(new Produce(), { __enumName: "RANARR" });
  static TOADFLAX = Object.assign(new Produce(), { __enumName: "TOADFLAX" });
  static IRIT = Object.assign(new Produce(), { __enumName: "IRIT" });
  static AVANTOE = Object.assign(new Produce(), { __enumName: "AVANTOE" });
  static KWUARM = Object.assign(new Produce(), { __enumName: "KWUARM" });
  static HUASCA = Object.assign(new Produce(), { __enumName: "HUASCA" });
  static SNAPDRAGON = Object.assign(new Produce(), { __enumName: "SNAPDRAGON" });
  static CADANTINE = Object.assign(new Produce(), { __enumName: "CADANTINE" });
  static LANTADYME = Object.assign(new Produce(), { __enumName: "LANTADYME" });
  static DWARF_WEED = Object.assign(new Produce(), { __enumName: "DWARF_WEED" });
  static TORSTOL = Object.assign(new Produce(), { __enumName: "TORSTOL" });
  static GOUTWEED = Object.assign(new Produce(), { __enumName: "GOUTWEED" });
  static ANYHERB = Object.assign(new Produce(), { __enumName: "ANYHERB" });
  static OAK = Object.assign(new Produce(), { __enumName: "OAK" });
  static WILLOW = Object.assign(new Produce(), { __enumName: "WILLOW" });
  static MAPLE = Object.assign(new Produce(), { __enumName: "MAPLE" });
  static YEW = Object.assign(new Produce(), { __enumName: "YEW" });
  static MAGIC = Object.assign(new Produce(), { __enumName: "MAGIC" });
  static APPLE = Object.assign(new Produce(), { __enumName: "APPLE" });
  static BANANA = Object.assign(new Produce(), { __enumName: "BANANA" });
  static ORANGE = Object.assign(new Produce(), { __enumName: "ORANGE" });
  static CURRY = Object.assign(new Produce(), { __enumName: "CURRY" });
  static PINEAPPLE = Object.assign(new Produce(), { __enumName: "PINEAPPLE" });
  static PAPAYA = Object.assign(new Produce(), { __enumName: "PAPAYA" });
  static PALM = Object.assign(new Produce(), { __enumName: "PALM" });
  static DRAGONFRUIT = Object.assign(new Produce(), { __enumName: "DRAGONFRUIT" });
  static CACTUS = Object.assign(new Produce(), { __enumName: "CACTUS" });
  static POTATO_CACTUS = Object.assign(new Produce(), { __enumName: "POTATO_CACTUS" });
  static TEAK = Object.assign(new Produce(), { __enumName: "TEAK" });
  static MAHOGANY = Object.assign(new Produce(), { __enumName: "MAHOGANY" });
  static CAMPHOR = Object.assign(new Produce(), { __enumName: "CAMPHOR" });
  static IRONWOOD = Object.assign(new Produce(), { __enumName: "IRONWOOD" });
  static ROSEWOOD = Object.assign(new Produce(), { __enumName: "ROSEWOOD" });
  static ATTAS = Object.assign(new Produce(), { __enumName: "ATTAS" });
  static IASOR = Object.assign(new Produce(), { __enumName: "IASOR" });
  static KRONOS = Object.assign(new Produce(), { __enumName: "KRONOS" });
  static ELKHORN_CORAL = Object.assign(new Produce(), { __enumName: "ELKHORN_CORAL" });
  static PILLAR_CORAL = Object.assign(new Produce(), { __enumName: "PILLAR_CORAL" });
  static UMBRAL_CORAL = Object.assign(new Produce(), { __enumName: "UMBRAL_CORAL" });
  static SEAWEED = Object.assign(new Produce(), { __enumName: "SEAWEED" });
  static GRAPE = Object.assign(new Produce(), { __enumName: "GRAPE" });
  static MUSHROOM = Object.assign(new Produce(), { __enumName: "MUSHROOM" });
  static BELLADONNA = Object.assign(new Produce(), { __enumName: "BELLADONNA" });
  static CALQUAT = Object.assign(new Produce(), { __enumName: "CALQUAT" });
  static SPIRIT_TREE = Object.assign(new Produce(), { __enumName: "SPIRIT_TREE" });
  static CELASTRUS = Object.assign(new Produce(), { __enumName: "CELASTRUS" });
  static REDWOOD = Object.assign(new Produce(), { __enumName: "REDWOOD" });
  static HESPORI = Object.assign(new Produce(), { __enumName: "HESPORI" });
  static CRYSTAL_TREE = Object.assign(new Produce(), { __enumName: "CRYSTAL_TREE" });
  static EMPTY_COMPOST_BIN = Object.assign(new Produce(), { __enumName: "EMPTY_COMPOST_BIN" });
  static COMPOST = Object.assign(new Produce(), { __enumName: "COMPOST" });
  static SUPERCOMPOST = Object.assign(new Produce(), { __enumName: "SUPERCOMPOST" });
  static ULTRACOMPOST = Object.assign(new Produce(), { __enumName: "ULTRACOMPOST" });
  static ROTTEN_TOMATO = Object.assign(new Produce(), { __enumName: "ROTTEN_TOMATO" });
  static EMPTY_BIG_COMPOST_BIN = Object.assign(new Produce(), { __enumName: "EMPTY_BIG_COMPOST_BIN" });
  static BIG_COMPOST = Object.assign(new Produce(), { __enumName: "BIG_COMPOST" });
  static BIG_SUPERCOMPOST = Object.assign(new Produce(), { __enumName: "BIG_SUPERCOMPOST" });
  static BIG_ULTRACOMPOST = Object.assign(new Produce(), { __enumName: "BIG_ULTRACOMPOST" });
  static BIG_ROTTEN_TOMATO = Object.assign(new Produce(), { __enumName: "BIG_ROTTEN_TOMATO" });
  name() { return this.__enumName; }
  static values() { return [Produce.WEEDS, Produce.SCARECROW, Produce.POTATO, Produce.ONION, Produce.CABBAGE, Produce.TOMATO, Produce.SWEETCORN, Produce.STRAWBERRY, Produce.WATERMELON, Produce.SNAPE_GRASS, Produce.MARIGOLD, Produce.ROSEMARY, Produce.NASTURTIUM, Produce.WOAD, Produce.LIMPWURT, Produce.WHITE_LILY, Produce.REDBERRIES, Produce.CADAVABERRIES, Produce.DWELLBERRIES, Produce.JANGERBERRIES, Produce.WHITEBERRIES, Produce.POISON_IVY, Produce.BARLEY, Produce.HAMMERSTONE, Produce.ASGARNIAN, Produce.JUTE, Produce.YANILLIAN, Produce.FLAX, Produce.KRANDORIAN, Produce.WILDBLOOD, Produce.HEMP, Produce.COTTON, Produce.GUAM, Produce.MARRENTILL, Produce.TARROMIN, Produce.HARRALANDER, Produce.RANARR, Produce.TOADFLAX, Produce.IRIT, Produce.AVANTOE, Produce.KWUARM, Produce.HUASCA, Produce.SNAPDRAGON, Produce.CADANTINE, Produce.LANTADYME, Produce.DWARF_WEED, Produce.TORSTOL, Produce.GOUTWEED, Produce.ANYHERB, Produce.OAK, Produce.WILLOW, Produce.MAPLE, Produce.YEW, Produce.MAGIC, Produce.APPLE, Produce.BANANA, Produce.ORANGE, Produce.CURRY, Produce.PINEAPPLE, Produce.PAPAYA, Produce.PALM, Produce.DRAGONFRUIT, Produce.CACTUS, Produce.POTATO_CACTUS, Produce.TEAK, Produce.MAHOGANY, Produce.CAMPHOR, Produce.IRONWOOD, Produce.ROSEWOOD, Produce.ATTAS, Produce.IASOR, Produce.KRONOS, Produce.ELKHORN_CORAL, Produce.PILLAR_CORAL, Produce.UMBRAL_CORAL, Produce.SEAWEED, Produce.GRAPE, Produce.MUSHROOM, Produce.BELLADONNA, Produce.CALQUAT, Produce.SPIRIT_TREE, Produce.CELASTRUS, Produce.REDWOOD, Produce.HESPORI, Produce.CRYSTAL_TREE, Produce.EMPTY_COMPOST_BIN, Produce.COMPOST, Produce.SUPERCOMPOST, Produce.ULTRACOMPOST, Produce.ROTTEN_TOMATO, Produce.EMPTY_BIG_COMPOST_BIN, Produce.BIG_COMPOST, Produce.BIG_SUPERCOMPOST, Produce.BIG_ULTRACOMPOST, Produce.BIG_ROTTEN_TOMATO]; }

  name;
  contractVarbitValue = 0;
  patchImplementation;
  itemID = 0;
  tickrate = 0;
  stages = 0;
  regrowTickrate = 0;
  harvestStages = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getContractVarbitValue() {
    return this.contractVarbitValue;
  }

  setContractVarbitValue(v) {
    this.contractVarbitValue = v;
  }

  getPatchImplementation() {
    return this.patchImplementation;
  }

  setPatchImplementation(v) {
    this.patchImplementation = v;
  }

  getItemID() {
    return this.itemID;
  }

  setItemID(v) {
    this.itemID = v;
  }

  getTickrate() {
    return this.tickrate;
  }

  setTickrate(v) {
    this.tickrate = v;
  }

  getStages() {
    return this.stages;
  }

  setStages(v) {
    this.stages = v;
  }

  getRegrowTickrate() {
    return this.regrowTickrate;
  }

  setRegrowTickrate(v) {
    this.regrowTickrate = v;
  }

  getHarvestStages() {
    return this.harvestStages;
  }

  setHarvestStages(v) {
    this.harvestStages = v;
  }

  static __ctorParams = {
    7: [{ type: "String", ctor: () => String }, { type: "PatchImplementation", ctor: () => PatchImplementation }, { type: "int" }, { type: "int" }, { type: "int" }, { type: "int" }, { type: "int" }],
    6: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "PatchImplementation", ctor: () => PatchImplementation }, { type: "int" }, { type: "int" }, { type: "int" }],
    5: [{ type: "String", ctor: () => String }, { type: "PatchImplementation", ctor: () => PatchImplementation }, { type: "int" }, { type: "int" }, { type: "int" }],
    4: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "int" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string' && __args[1] instanceof PatchImplementation && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number' && typeof __args[5] === 'number' && typeof __args[6] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'number' && __args[2] instanceof PatchImplementation && typeof __args[3] === 'number' && typeof __args[4] === 'number' && typeof __args[5] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && __args[1] instanceof PatchImplementation && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number') {
      __done = true;
      this.__ctor2(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') {
      __done = true;
      this.__ctor3(...__args);
    }
  }

  __ctor0(name, patchImplementation, itemID, tickrate, stages, regrowTickrate, harvestStages) {
    this.__chain8(name, (-1), patchImplementation, itemID, tickrate, stages, regrowTickrate, harvestStages);
  }

  __ctor1(name, contractVarbitValue, patchImplementation, itemID, tickrate, stages) {
    this.__chain8(name, contractVarbitValue, patchImplementation, itemID, tickrate, stages, 0, 1);
  }

  __ctor2(name, patchImplementation, itemID, tickrate, stages) {
    this.__chain8(name, (-1), patchImplementation, itemID, tickrate, stages, 0, 1);
  }

  __ctor3(name, itemID, tickrate, stages) {
    this.__chain8(name, (-1), null, itemID, tickrate, stages, 0, 1);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Produce.__clinitDone) return;
    Produce.__clinitDone = true;
  }

  static getByItemID(itemId) {
    Produce.__clinit();
    for (const produce of Produce.values())
    {
      if ((produce.getItemID() == itemId))
      {
        return produce;
      }
    }
    return null;
  }

  static getByContractVarbitValue(contractVarbitValue) {
    Produce.__clinit();
    for (const produce of Produce.values())
    {
      if ((produce.getContractVarbitValue() == contractVarbitValue))
      {
        return produce;
      }
    }
    return null;
  }

}

