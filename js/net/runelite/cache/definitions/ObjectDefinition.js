import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { EntityOpsDefinition } from '../EntityOpsDefinition.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ObjectDefinition {
  id = 0;
  retextureToFind;
  decorDisplacement = 16;
  isHollow = false;
  name = "null";
  objectModels = 0;
  objectTypes = 0;
  fullRecolor = (-1);
  recolorToFind;
  mapAreaId = (-1);
  textureToReplace;
  sizeX = 1;
  sizeY = 1;
  ambientSoundDistance = 0;
  ambientSoundIds = 0;
  ambientSoundRetain = 0;
  offsetX = 0;
  mergeNormals = false;
  wallOrDoor = (-1);
  animationID = (-1);
  varbitID = (-1);
  ambient = 0;
  contrast = 0;
  ops = new EntityOpsDefinition();
  interactType = 2;
  mapSceneID = (-1);
  blockingMask = 0;
  recolorToReplace;
  shadow = true;
  modelSizeX = 128;
  modelSizeHeight = 128;
  modelSizeY = 128;
  objectID = 0;
  offsetHeight = 0;
  offsetY = 0;
  obstructsGround = false;
  contouredGround = (-1);
  supportsItems = (-1);
  raise = 0;
  configChangeDest = 0;
  category = 0;
  isRotated = false;
  varpID = (-1);
  ambientSoundId = (-1);
  modelClipped = false;
  soundDistanceFadeCurve = 0;
  soundFadeInDuration = 300;
  soundFadeOutDuration = 300;
  soundFadeInCurve = 0;
  soundFadeOutCurve = 0;
  soundVisibility = 2;
  ambientSoundChangeTicksMin = 0;
  ambientSoundChangeTicksMax = 0;
  blocksProjectile = true;
  randomizeAnimStart;
  deferAnimChange;
  unknown1 = false;
  params = null;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getRetextureToFind() {
    return this.retextureToFind;
  }

  setRetextureToFind(v) {
    this.retextureToFind = v;
  }

  getDecorDisplacement() {
    return this.decorDisplacement;
  }

  setDecorDisplacement(v) {
    this.decorDisplacement = v;
  }

  isIsHollow() {
    return this.isHollow;
  }

  setIsHollow(v) {
    this.isHollow = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getObjectModels() {
    return this.objectModels;
  }

  setObjectModels(v) {
    this.objectModels = v;
  }

  getObjectTypes() {
    return this.objectTypes;
  }

  setObjectTypes(v) {
    this.objectTypes = v;
  }

  getFullRecolor() {
    return this.fullRecolor;
  }

  setFullRecolor(v) {
    this.fullRecolor = v;
  }

  getRecolorToFind() {
    return this.recolorToFind;
  }

  setRecolorToFind(v) {
    this.recolorToFind = v;
  }

  getMapAreaId() {
    return this.mapAreaId;
  }

  setMapAreaId(v) {
    this.mapAreaId = v;
  }

  getTextureToReplace() {
    return this.textureToReplace;
  }

  setTextureToReplace(v) {
    this.textureToReplace = v;
  }

  getSizeX() {
    return this.sizeX;
  }

  setSizeX(v) {
    this.sizeX = v;
  }

  getSizeY() {
    return this.sizeY;
  }

  setSizeY(v) {
    this.sizeY = v;
  }

  getAmbientSoundDistance() {
    return this.ambientSoundDistance;
  }

  setAmbientSoundDistance(v) {
    this.ambientSoundDistance = v;
  }

  getAmbientSoundIds() {
    return this.ambientSoundIds;
  }

  setAmbientSoundIds(v) {
    this.ambientSoundIds = v;
  }

  getAmbientSoundRetain() {
    return this.ambientSoundRetain;
  }

  setAmbientSoundRetain(v) {
    this.ambientSoundRetain = v;
  }

  getOffsetX() {
    return this.offsetX;
  }

  setOffsetX(v) {
    this.offsetX = v;
  }

  isMergeNormals() {
    return this.mergeNormals;
  }

  setMergeNormals(v) {
    this.mergeNormals = v;
  }

  getWallOrDoor() {
    return this.wallOrDoor;
  }

  setWallOrDoor(v) {
    this.wallOrDoor = v;
  }

  getAnimationID() {
    return this.animationID;
  }

  setAnimationID(v) {
    this.animationID = v;
  }

  getVarbitID() {
    return this.varbitID;
  }

  setVarbitID(v) {
    this.varbitID = v;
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

  getOps() {
    return this.ops;
  }

  setOps(v) {
    this.ops = v;
  }

  getInteractType() {
    return this.interactType;
  }

  setInteractType(v) {
    this.interactType = v;
  }

  getMapSceneID() {
    return this.mapSceneID;
  }

  setMapSceneID(v) {
    this.mapSceneID = v;
  }

  getBlockingMask() {
    return this.blockingMask;
  }

  setBlockingMask(v) {
    this.blockingMask = v;
  }

  getRecolorToReplace() {
    return this.recolorToReplace;
  }

  setRecolorToReplace(v) {
    this.recolorToReplace = v;
  }

  isShadow() {
    return this.shadow;
  }

  setShadow(v) {
    this.shadow = v;
  }

  getModelSizeX() {
    return this.modelSizeX;
  }

  setModelSizeX(v) {
    this.modelSizeX = v;
  }

  getModelSizeHeight() {
    return this.modelSizeHeight;
  }

  setModelSizeHeight(v) {
    this.modelSizeHeight = v;
  }

  getModelSizeY() {
    return this.modelSizeY;
  }

  setModelSizeY(v) {
    this.modelSizeY = v;
  }

  getObjectID() {
    return this.objectID;
  }

  setObjectID(v) {
    this.objectID = v;
  }

  getOffsetHeight() {
    return this.offsetHeight;
  }

  setOffsetHeight(v) {
    this.offsetHeight = v;
  }

  getOffsetY() {
    return this.offsetY;
  }

  setOffsetY(v) {
    this.offsetY = v;
  }

  isObstructsGround() {
    return this.obstructsGround;
  }

  setObstructsGround(v) {
    this.obstructsGround = v;
  }

  getContouredGround() {
    return this.contouredGround;
  }

  setContouredGround(v) {
    this.contouredGround = v;
  }

  getSupportsItems() {
    return this.supportsItems;
  }

  setSupportsItems(v) {
    this.supportsItems = v;
  }

  getRaise() {
    return this.raise;
  }

  setRaise(v) {
    this.raise = v;
  }

  getConfigChangeDest() {
    return this.configChangeDest;
  }

  setConfigChangeDest(v) {
    this.configChangeDest = v;
  }

  getCategory() {
    return this.category;
  }

  setCategory(v) {
    this.category = v;
  }

  isIsRotated() {
    return this.isRotated;
  }

  setIsRotated(v) {
    this.isRotated = v;
  }

  getVarpID() {
    return this.varpID;
  }

  setVarpID(v) {
    this.varpID = v;
  }

  getAmbientSoundId() {
    return this.ambientSoundId;
  }

  setAmbientSoundId(v) {
    this.ambientSoundId = v;
  }

  isModelClipped() {
    return this.modelClipped;
  }

  setModelClipped(v) {
    this.modelClipped = v;
  }

  getSoundDistanceFadeCurve() {
    return this.soundDistanceFadeCurve;
  }

  setSoundDistanceFadeCurve(v) {
    this.soundDistanceFadeCurve = v;
  }

  getSoundFadeInDuration() {
    return this.soundFadeInDuration;
  }

  setSoundFadeInDuration(v) {
    this.soundFadeInDuration = v;
  }

  getSoundFadeOutDuration() {
    return this.soundFadeOutDuration;
  }

  setSoundFadeOutDuration(v) {
    this.soundFadeOutDuration = v;
  }

  getSoundFadeInCurve() {
    return this.soundFadeInCurve;
  }

  setSoundFadeInCurve(v) {
    this.soundFadeInCurve = v;
  }

  getSoundFadeOutCurve() {
    return this.soundFadeOutCurve;
  }

  setSoundFadeOutCurve(v) {
    this.soundFadeOutCurve = v;
  }

  getSoundVisibility() {
    return this.soundVisibility;
  }

  setSoundVisibility(v) {
    this.soundVisibility = v;
  }

  getAmbientSoundChangeTicksMin() {
    return this.ambientSoundChangeTicksMin;
  }

  setAmbientSoundChangeTicksMin(v) {
    this.ambientSoundChangeTicksMin = v;
  }

  getAmbientSoundChangeTicksMax() {
    return this.ambientSoundChangeTicksMax;
  }

  setAmbientSoundChangeTicksMax(v) {
    this.ambientSoundChangeTicksMax = v;
  }

  isBlocksProjectile() {
    return this.blocksProjectile;
  }

  setBlocksProjectile(v) {
    this.blocksProjectile = v;
  }

  isRandomizeAnimStart() {
    return this.randomizeAnimStart;
  }

  setRandomizeAnimStart(v) {
    this.randomizeAnimStart = v;
  }

  isDeferAnimChange() {
    return this.deferAnimChange;
  }

  setDeferAnimChange(v) {
    this.deferAnimChange = v;
  }

  isUnknown1() {
    return this.unknown1;
  }

  setUnknown1(v) {
    this.unknown1 = v;
  }

  getParams() {
    return this.params;
  }

  setParams(v) {
    this.params = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ObjectDefinition.__clinitDone) return;
    ObjectDefinition.__clinitDone = true;
  }

}

