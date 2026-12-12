import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { EntityOpsDefinition } from '../EntityOpsDefinition.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ItemDefinition {
  id = 0;
  name = "null";
  examine;
  unknown1;
  resizeX = 128;
  resizeY = 128;
  resizeZ = 128;
  xan2d = 0;
  yan2d = 0;
  zan2d = 0;
  cost = 1;
  stackable = 0;
  inventoryModel = 0;
  tradeable = true;
  geTradeable = false;
  bronzeman = false;
  wearPos1 = (-1);
  wearPos2 = (-1);
  wearPos3 = (-1);
  members = false;
  fullRecolor = (-1);
  colorFind;
  colorReplace;
  textureFind;
  textureReplace;
  zoom2d = 2000;
  xOffset2d = 0;
  yOffset2d = 0;
  ambient = 0;
  contrast = 0;
  countCo = 0;
  countObj = 0;
  groundOps = new EntityOpsDefinition().setOp(2, "Take");
  interfaceOptions = [null, null, null, null, "Drop"];
  subops;
  maleModel0 = (-1);
  maleModel1 = (-1);
  maleModel2 = (-1);
  maleOffset = 0;
  maleHeadModel = (-1);
  maleHeadModel2 = (-1);
  femaleModel0 = (-1);
  femaleModel1 = (-1);
  femaleModel2 = (-1);
  femaleOffset = 0;
  femaleHeadModel = (-1);
  femaleHeadModel2 = (-1);
  holdingWhitelist = 0;
  category = 0;
  notedID = (-1);
  notedTemplate = (-1);
  team = 0;
  weight = 0;
  shiftClickDropIndex = (-2);
  boughtId = (-1);
  boughtTemplateId = (-1);
  placeholderId = (-1);
  placeholderTemplateId = (-1);
  params = null;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getExamine() {
    return this.examine;
  }

  setExamine(v) {
    this.examine = v;
  }

  getUnknown1() {
    return this.unknown1;
  }

  setUnknown1(v) {
    this.unknown1 = v;
  }

  getResizeX() {
    return this.resizeX;
  }

  setResizeX(v) {
    this.resizeX = v;
  }

  getResizeY() {
    return this.resizeY;
  }

  setResizeY(v) {
    this.resizeY = v;
  }

  getResizeZ() {
    return this.resizeZ;
  }

  setResizeZ(v) {
    this.resizeZ = v;
  }

  getXan2d() {
    return this.xan2d;
  }

  setXan2d(v) {
    this.xan2d = v;
  }

  getYan2d() {
    return this.yan2d;
  }

  setYan2d(v) {
    this.yan2d = v;
  }

  getZan2d() {
    return this.zan2d;
  }

  setZan2d(v) {
    this.zan2d = v;
  }

  getCost() {
    return this.cost;
  }

  setCost(v) {
    this.cost = v;
  }

  getStackable() {
    return this.stackable;
  }

  setStackable(v) {
    this.stackable = v;
  }

  getInventoryModel() {
    return this.inventoryModel;
  }

  setInventoryModel(v) {
    this.inventoryModel = v;
  }

  isTradeable() {
    return this.tradeable;
  }

  setTradeable(v) {
    this.tradeable = v;
  }

  isGeTradeable() {
    return this.geTradeable;
  }

  setGeTradeable(v) {
    this.geTradeable = v;
  }

  isBronzeman() {
    return this.bronzeman;
  }

  setBronzeman(v) {
    this.bronzeman = v;
  }

  getWearPos1() {
    return this.wearPos1;
  }

  setWearPos1(v) {
    this.wearPos1 = v;
  }

  getWearPos2() {
    return this.wearPos2;
  }

  setWearPos2(v) {
    this.wearPos2 = v;
  }

  getWearPos3() {
    return this.wearPos3;
  }

  setWearPos3(v) {
    this.wearPos3 = v;
  }

  isMembers() {
    return this.members;
  }

  setMembers(v) {
    this.members = v;
  }

  getFullRecolor() {
    return this.fullRecolor;
  }

  setFullRecolor(v) {
    this.fullRecolor = v;
  }

  getColorFind() {
    return this.colorFind;
  }

  setColorFind(v) {
    this.colorFind = v;
  }

  getColorReplace() {
    return this.colorReplace;
  }

  setColorReplace(v) {
    this.colorReplace = v;
  }

  getTextureFind() {
    return this.textureFind;
  }

  setTextureFind(v) {
    this.textureFind = v;
  }

  getTextureReplace() {
    return this.textureReplace;
  }

  setTextureReplace(v) {
    this.textureReplace = v;
  }

  getZoom2d() {
    return this.zoom2d;
  }

  setZoom2d(v) {
    this.zoom2d = v;
  }

  getXOffset2d() {
    return this.xOffset2d;
  }

  setXOffset2d(v) {
    this.xOffset2d = v;
  }

  getYOffset2d() {
    return this.yOffset2d;
  }

  setYOffset2d(v) {
    this.yOffset2d = v;
  }

  getAmbient() {
    return this.ambient;
  }

  setAmbient(v) {
    this.ambient = v;
  }

  getContrast() {
    return this.contrast;
  }

  setContrast(v) {
    this.contrast = v;
  }

  getCountCo() {
    return this.countCo;
  }

  setCountCo(v) {
    this.countCo = v;
  }

  getCountObj() {
    return this.countObj;
  }

  setCountObj(v) {
    this.countObj = v;
  }

  getGroundOps() {
    return this.groundOps;
  }

  setGroundOps(v) {
    this.groundOps = v;
  }

  getInterfaceOptions() {
    return this.interfaceOptions;
  }

  setInterfaceOptions(v) {
    this.interfaceOptions = v;
  }

  getSubops() {
    return this.subops;
  }

  setSubops(v) {
    this.subops = v;
  }

  getMaleModel0() {
    return this.maleModel0;
  }

  setMaleModel0(v) {
    this.maleModel0 = v;
  }

  getMaleModel1() {
    return this.maleModel1;
  }

  setMaleModel1(v) {
    this.maleModel1 = v;
  }

  getMaleModel2() {
    return this.maleModel2;
  }

  setMaleModel2(v) {
    this.maleModel2 = v;
  }

  getMaleOffset() {
    return this.maleOffset;
  }

  setMaleOffset(v) {
    this.maleOffset = v;
  }

  getMaleHeadModel() {
    return this.maleHeadModel;
  }

  setMaleHeadModel(v) {
    this.maleHeadModel = v;
  }

  getMaleHeadModel2() {
    return this.maleHeadModel2;
  }

  setMaleHeadModel2(v) {
    this.maleHeadModel2 = v;
  }

  getFemaleModel0() {
    return this.femaleModel0;
  }

  setFemaleModel0(v) {
    this.femaleModel0 = v;
  }

  getFemaleModel1() {
    return this.femaleModel1;
  }

  setFemaleModel1(v) {
    this.femaleModel1 = v;
  }

  getFemaleModel2() {
    return this.femaleModel2;
  }

  setFemaleModel2(v) {
    this.femaleModel2 = v;
  }

  getFemaleOffset() {
    return this.femaleOffset;
  }

  setFemaleOffset(v) {
    this.femaleOffset = v;
  }

  getFemaleHeadModel() {
    return this.femaleHeadModel;
  }

  setFemaleHeadModel(v) {
    this.femaleHeadModel = v;
  }

  getFemaleHeadModel2() {
    return this.femaleHeadModel2;
  }

  setFemaleHeadModel2(v) {
    this.femaleHeadModel2 = v;
  }

  getHoldingWhitelist() {
    return this.holdingWhitelist;
  }

  setHoldingWhitelist(v) {
    this.holdingWhitelist = v;
  }

  getCategory() {
    return this.category;
  }

  setCategory(v) {
    this.category = v;
  }

  getNotedID() {
    return this.notedID;
  }

  setNotedID(v) {
    this.notedID = v;
  }

  getNotedTemplate() {
    return this.notedTemplate;
  }

  setNotedTemplate(v) {
    this.notedTemplate = v;
  }

  getTeam() {
    return this.team;
  }

  setTeam(v) {
    this.team = v;
  }

  getWeight() {
    return this.weight;
  }

  setWeight(v) {
    this.weight = v;
  }

  getShiftClickDropIndex() {
    return this.shiftClickDropIndex;
  }

  setShiftClickDropIndex(v) {
    this.shiftClickDropIndex = v;
  }

  getBoughtId() {
    return this.boughtId;
  }

  setBoughtId(v) {
    this.boughtId = v;
  }

  getBoughtTemplateId() {
    return this.boughtTemplateId;
  }

  setBoughtTemplateId(v) {
    this.boughtTemplateId = v;
  }

  getPlaceholderId() {
    return this.placeholderId;
  }

  setPlaceholderId(v) {
    this.placeholderId = v;
  }

  getPlaceholderTemplateId() {
    return this.placeholderTemplateId;
  }

  setPlaceholderTemplateId(v) {
    this.placeholderTemplateId = v;
  }

  getParams() {
    return this.params;
  }

  setParams(v) {
    this.params = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemDefinition.__clinitDone) return;
    ItemDefinition.__clinitDone = true;
  }

  linkNote(notedItem, unnotedItem) {
    (this.inventoryModel = notedItem.inventoryModel);
    (this.zoom2d = notedItem.zoom2d);
    (this.xan2d = notedItem.xan2d);
    (this.yan2d = notedItem.yan2d);
    (this.zan2d = notedItem.zan2d);
    (this.xOffset2d = notedItem.xOffset2d);
    (this.yOffset2d = notedItem.yOffset2d);
    (this.colorFind = notedItem.colorFind);
    (this.colorReplace = notedItem.colorReplace);
    (this.textureFind = notedItem.textureFind);
    (this.textureReplace = notedItem.textureReplace);
    (this.name = unnotedItem.name);
    (this.members = unnotedItem.members);
    (this.cost = unnotedItem.cost);
    (this.stackable = 1);
  }

  linkBought(var1, var2) {
    (this.inventoryModel = var1.inventoryModel);
    (this.zoom2d = var1.zoom2d);
    (this.xan2d = var1.xan2d);
    (this.yan2d = var1.yan2d);
    (this.zan2d = var1.zan2d);
    (this.xOffset2d = var1.xOffset2d);
    (this.yOffset2d = var1.yOffset2d);
    (this.colorFind = var2.colorFind);
    (this.colorReplace = var2.colorReplace);
    (this.textureFind = var2.textureFind);
    (this.textureReplace = var2.textureReplace);
    (this.name = var2.name);
    (this.members = var2.members);
    (this.stackable = var2.stackable);
    (this.maleModel0 = var2.maleModel0);
    (this.maleModel1 = var2.maleModel1);
    (this.maleModel2 = var2.maleModel2);
    (this.femaleModel0 = var2.femaleModel0);
    (this.femaleModel1 = var2.femaleModel1);
    (this.femaleModel2 = var2.femaleModel2);
    (this.maleHeadModel = var2.maleHeadModel);
    (this.maleHeadModel2 = var2.maleHeadModel2);
    (this.femaleHeadModel = var2.femaleHeadModel);
    (this.femaleHeadModel2 = var2.femaleHeadModel2);
    (this.team = var2.team);
    (this.groundOps = var2.groundOps);
    (this.interfaceOptions = new Array(5));
    if ((var2.interfaceOptions != null))
    {
      for (let var3 = 0; (var3 < 4); (var3++))
      {
        (this.interfaceOptions[var3] = var2.interfaceOptions[var3]);
      }
    }
    (this.interfaceOptions[4] = "Discard");
    (this.cost = 0);
  }

  linkPlaceholder(var1, var2) {
    (this.inventoryModel = var1.inventoryModel);
    (this.zoom2d = var1.zoom2d);
    (this.xan2d = var1.xan2d);
    (this.yan2d = var1.yan2d);
    (this.zan2d = var1.zan2d);
    (this.xOffset2d = var1.xOffset2d);
    (this.yOffset2d = var1.yOffset2d);
    (this.colorFind = var1.colorFind);
    (this.colorReplace = var1.colorReplace);
    (this.textureFind = var1.textureFind);
    (this.textureReplace = var1.textureReplace);
    (this.stackable = var1.stackable);
    (this.name = var2.name);
    (this.cost = 0);
    (this.members = false);
    (this.tradeable = (this.geTradeable = false));
  }

}

