import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { EntityOpsDefinition } from '../EntityOpsDefinition.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class NpcDefinition {
  id = 0;
  name = "null";
  size = 1;
  models = 0;
  chatheadModels = 0;
  standingAnimation = (-1);
  idleRotateLeftAnimation = (-1);
  idleRotateRightAnimation = (-1);
  walkingAnimation = (-1);
  rotate180Animation = (-1);
  rotateLeftAnimation = (-1);
  rotateRightAnimation = (-1);
  runAnimation = (-1);
  runRotate180Animation = (-1);
  runRotateLeftAnimation = (-1);
  runRotateRightAnimation = (-1);
  crawlAnimation = (-1);
  crawlRotate180Animation = (-1);
  crawlRotateLeftAnimation = (-1);
  crawlRotateRightAnimation = (-1);
  idleAnimRestart;
  recolorToFind;
  recolorToReplace;
  fullRecolor = (-1);
  retextureToFind;
  retextureToReplace;
  ops = new EntityOpsDefinition();
  isMinimapVisible = true;
  combatLevel = (-1);
  widthScale = 128;
  heightScale = 128;
  renderPriority = 0;
  ambient = 0;
  contrast = 0;
  headIconArchiveIds = 0;
  headIconSpriteIndex;
  rotationSpeed = 32;
  configs = 0;
  varbitId = (-1);
  varpIndex = (-1);
  isInteractable = true;
  rotationFlag = true;
  isFollower;
  lowPriorityFollowerOps;
  params;
  category = 0;
  height = (-1);
  stats = [1, 1, 1, 1, 1, 1];
  footprintSize = (-1);
  canHideForOverlap;
  overlapTintHSL = 39188;
  unknown1 = false;
  zbuf = true;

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

  getSize() {
    return this.size;
  }

  setSize(v) {
    this.size = v;
  }

  getModels() {
    return this.models;
  }

  setModels(v) {
    this.models = v;
  }

  getChatheadModels() {
    return this.chatheadModels;
  }

  setChatheadModels(v) {
    this.chatheadModels = v;
  }

  getStandingAnimation() {
    return this.standingAnimation;
  }

  setStandingAnimation(v) {
    this.standingAnimation = v;
  }

  getIdleRotateLeftAnimation() {
    return this.idleRotateLeftAnimation;
  }

  setIdleRotateLeftAnimation(v) {
    this.idleRotateLeftAnimation = v;
  }

  getIdleRotateRightAnimation() {
    return this.idleRotateRightAnimation;
  }

  setIdleRotateRightAnimation(v) {
    this.idleRotateRightAnimation = v;
  }

  getWalkingAnimation() {
    return this.walkingAnimation;
  }

  setWalkingAnimation(v) {
    this.walkingAnimation = v;
  }

  getRotate180Animation() {
    return this.rotate180Animation;
  }

  setRotate180Animation(v) {
    this.rotate180Animation = v;
  }

  getRotateLeftAnimation() {
    return this.rotateLeftAnimation;
  }

  setRotateLeftAnimation(v) {
    this.rotateLeftAnimation = v;
  }

  getRotateRightAnimation() {
    return this.rotateRightAnimation;
  }

  setRotateRightAnimation(v) {
    this.rotateRightAnimation = v;
  }

  getRunAnimation() {
    return this.runAnimation;
  }

  setRunAnimation(v) {
    this.runAnimation = v;
  }

  getRunRotate180Animation() {
    return this.runRotate180Animation;
  }

  setRunRotate180Animation(v) {
    this.runRotate180Animation = v;
  }

  getRunRotateLeftAnimation() {
    return this.runRotateLeftAnimation;
  }

  setRunRotateLeftAnimation(v) {
    this.runRotateLeftAnimation = v;
  }

  getRunRotateRightAnimation() {
    return this.runRotateRightAnimation;
  }

  setRunRotateRightAnimation(v) {
    this.runRotateRightAnimation = v;
  }

  getCrawlAnimation() {
    return this.crawlAnimation;
  }

  setCrawlAnimation(v) {
    this.crawlAnimation = v;
  }

  getCrawlRotate180Animation() {
    return this.crawlRotate180Animation;
  }

  setCrawlRotate180Animation(v) {
    this.crawlRotate180Animation = v;
  }

  getCrawlRotateLeftAnimation() {
    return this.crawlRotateLeftAnimation;
  }

  setCrawlRotateLeftAnimation(v) {
    this.crawlRotateLeftAnimation = v;
  }

  getCrawlRotateRightAnimation() {
    return this.crawlRotateRightAnimation;
  }

  setCrawlRotateRightAnimation(v) {
    this.crawlRotateRightAnimation = v;
  }

  isIdleAnimRestart() {
    return this.idleAnimRestart;
  }

  setIdleAnimRestart(v) {
    this.idleAnimRestart = v;
  }

  getRecolorToFind() {
    return this.recolorToFind;
  }

  setRecolorToFind(v) {
    this.recolorToFind = v;
  }

  getRecolorToReplace() {
    return this.recolorToReplace;
  }

  setRecolorToReplace(v) {
    this.recolorToReplace = v;
  }

  getFullRecolor() {
    return this.fullRecolor;
  }

  setFullRecolor(v) {
    this.fullRecolor = v;
  }

  getRetextureToFind() {
    return this.retextureToFind;
  }

  setRetextureToFind(v) {
    this.retextureToFind = v;
  }

  getRetextureToReplace() {
    return this.retextureToReplace;
  }

  setRetextureToReplace(v) {
    this.retextureToReplace = v;
  }

  getOps() {
    return this.ops;
  }

  setOps(v) {
    this.ops = v;
  }

  isIsMinimapVisible() {
    return this.isMinimapVisible;
  }

  setIsMinimapVisible(v) {
    this.isMinimapVisible = v;
  }

  getCombatLevel() {
    return this.combatLevel;
  }

  setCombatLevel(v) {
    this.combatLevel = v;
  }

  getWidthScale() {
    return this.widthScale;
  }

  setWidthScale(v) {
    this.widthScale = v;
  }

  getHeightScale() {
    return this.heightScale;
  }

  setHeightScale(v) {
    this.heightScale = v;
  }

  getRenderPriority() {
    return this.renderPriority;
  }

  setRenderPriority(v) {
    this.renderPriority = v;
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

  getHeadIconArchiveIds() {
    return this.headIconArchiveIds;
  }

  setHeadIconArchiveIds(v) {
    this.headIconArchiveIds = v;
  }

  getHeadIconSpriteIndex() {
    return this.headIconSpriteIndex;
  }

  setHeadIconSpriteIndex(v) {
    this.headIconSpriteIndex = v;
  }

  getRotationSpeed() {
    return this.rotationSpeed;
  }

  setRotationSpeed(v) {
    this.rotationSpeed = v;
  }

  getConfigs() {
    return this.configs;
  }

  setConfigs(v) {
    this.configs = v;
  }

  getVarbitId() {
    return this.varbitId;
  }

  setVarbitId(v) {
    this.varbitId = v;
  }

  getVarpIndex() {
    return this.varpIndex;
  }

  setVarpIndex(v) {
    this.varpIndex = v;
  }

  isIsInteractable() {
    return this.isInteractable;
  }

  setIsInteractable(v) {
    this.isInteractable = v;
  }

  isRotationFlag() {
    return this.rotationFlag;
  }

  setRotationFlag(v) {
    this.rotationFlag = v;
  }

  isIsFollower() {
    return this.isFollower;
  }

  setIsFollower(v) {
    this.isFollower = v;
  }

  isLowPriorityFollowerOps() {
    return this.lowPriorityFollowerOps;
  }

  setLowPriorityFollowerOps(v) {
    this.lowPriorityFollowerOps = v;
  }

  getParams() {
    return this.params;
  }

  setParams(v) {
    this.params = v;
  }

  getCategory() {
    return this.category;
  }

  setCategory(v) {
    this.category = v;
  }

  getHeight() {
    return this.height;
  }

  setHeight(v) {
    this.height = v;
  }

  getStats() {
    return this.stats;
  }

  setStats(v) {
    this.stats = v;
  }

  getFootprintSize() {
    return this.footprintSize;
  }

  setFootprintSize(v) {
    this.footprintSize = v;
  }

  isCanHideForOverlap() {
    return this.canHideForOverlap;
  }

  setCanHideForOverlap(v) {
    this.canHideForOverlap = v;
  }

  getOverlapTintHSL() {
    return this.overlapTintHSL;
  }

  setOverlapTintHSL(v) {
    this.overlapTintHSL = v;
  }

  isUnknown1() {
    return this.unknown1;
  }

  setUnknown1(v) {
    this.unknown1 = v;
  }

  isZbuf() {
    return this.zbuf;
  }

  setZbuf(v) {
    this.zbuf = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcDefinition.__clinitDone) return;
    NpcDefinition.__clinitDone = true;
  }

}

