import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { GameEngine } from './GameEngine.js';
import { OAuthApi } from '../../../com/jagex/oldscape/pub/OAuthApi.js';
import { ArrayList } from '../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { Collectors } from '../../../../tools/runtime/java/util/stream/Collectors.js';
import { LocalPoint } from './coords/LocalPoint.js';
import { WorldPoint } from './coords/WorldPoint.js';
import { DrawCallbacks } from './hooks/DrawCallbacks.js';
import { Widget } from './widgets/Widget.js';
import { WidgetInfo } from './widgets/WidgetInfo.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { Actor } from './Actor.js';
import { AmbientSoundComposition } from './AmbientSoundComposition.js';
import { Animation } from './Animation.js';
import { ChatMessageType } from './ChatMessageType.js';
import { GameState } from './GameState.js';
import { IndexDataBase } from './IndexDataBase.js';
import { IndexedSprite } from './IndexedSprite.js';
import { InventoryID } from './InventoryID.js';
import { MenuAction } from './MenuAction.js';
import { MenuEntry } from './MenuEntry.js';
import { Model } from './Model.js';
import { ModelData } from './ModelData.js';
import { NPC } from './NPC.js';
import { Player } from './Player.js';
import { Prayer } from './Prayer.js';
import { Projection } from './Projection.js';
import { RuneLiteObjectController } from './RuneLiteObjectController.js';
import { Skill } from './Skill.js';
import { SpritePixels } from './SpritePixels.js';
import { TileFunction } from './TileFunction.js';
import { WidgetNode } from './WidgetNode.js';
import { World } from './World.js';

export class Client extends OAuthApi {
  DRAW_2D_ALL = (~0);
  DRAW_2D_NONE = 0;
  DRAW_2D_OVERHEAD_TEXT = 1;
  DRAW_2D_OTHERS = (1 << 30);

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Client.__clinitDone) return;
    Client.__clinitDone = true;
  }

  getCallbacks() {
  }

  getDrawCallbacks() {
  }

  setDrawCallbacks(drawCallbacks) {
  }

  getBuildID() {
  }

  getEnvironment() {
  }

  getBoostedSkillLevel(skill) {
  }

  getRealSkillLevel(skill) {
  }

  getTotalLevel() {
  }

  addChatMessage(...__args) {
    if (__args.length === 4) {
      if (__args[0] instanceof ChatMessageType && typeof __args[1] === 'string' && typeof __args[2] === 'string' && typeof __args[3] === 'string') return this.addChatMessage$4(...__args);
    }
    if (__args.length === 5) {
      if (__args[0] instanceof ChatMessageType && typeof __args[1] === 'string' && typeof __args[2] === 'string' && typeof __args[3] === 'string' && typeof __args[4] === 'boolean') return this.addChatMessage$5(...__args);
    }
  }

  addChatMessage$4(type, name, message, sender) {
  }

  addChatMessage$5(type, name, message, sender, postEvent) {
  }

  getGameState() {
  }

  setGameState(gameState) {
  }

  stopNow() {
  }

  getLauncherDisplayName() {
  }

  getUsername() {
  }

  setUsername(name) {
  }

  setPassword(password) {
  }

  setOtp(otp) {
  }

  getCurrentLoginField() {
  }

  getLoginIndex() {
  }

  getAccountType() {
  }

  getCanvas() {
  }

  getFPS() {
  }

  getCameraX() {
  }

  getCameraFpX() {
  }

  getCameraY() {
  }

  getCameraFpY() {
  }

  getCameraZ() {
  }

  getCameraFpZ() {
  }

  getCameraPitch() {
  }

  getCameraFpPitch() {
  }

  getCameraYaw() {
  }

  getCameraFpYaw() {
  }

  getWorld() {
  }

  getCanvasHeight() {
  }

  getCanvasWidth() {
  }

  getViewportHeight() {
  }

  getViewportWidth() {
  }

  getViewportXOffset() {
  }

  getViewportYOffset() {
  }

  getScale() {
  }

  getMouseCanvasPosition() {
  }

  getLocalPlayer() {
  }

  getFollower() {
  }

  getItemDefinition(id) {
  }

  createItemSprite(itemId, quantity, border, shadowColor, stackable, noted, scale) {
  }

  getItemModelCache() {
  }

  getItemSpriteCache() {
  }

  getSprites(source, archiveId, fileId) {
  }

  getIndexSprites() {
  }

  getIndexScripts() {
  }

  getIndexConfig() {
  }

  getIndex(id) {
  }

  getMouseCurrentButton() {
  }

  isDraggingWidget() {
  }

  getDraggedWidget() {
  }

  getDraggedOnWidget() {
  }

  setDraggedOnWidget(widget) {
  }

  getDragTime() {
  }

  getTopLevelInterfaceId() {
  }

  getWidgetRoots() {
  }

  getWidget(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof WidgetInfo) return this.getWidget$1(...__args);
      if (typeof __args[0] === 'number') return this.getWidget$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.getWidget$2(...__args);
    }
  }

  getWidget$1(widget) {
  }

  getWidget$2(groupId, childId) {
  }

  getWidget$1(componentId) {
  }

  getEnergy() {
  }

  getWeight() {
  }

  getPlayerOptions() {
  }

  getPlayerOptionsPriorities() {
  }

  getPlayerMenuTypes() {
  }

  getWorldList() {
  }

  getMenu() {
  }

  createMenuEntry(idx) {
  }

  getMenuEntries() {
  }

  setMenuEntries(entries) {
  }

  isMouseoverTextEnabled() {
  }

  setMouseoverTextEnabled(enabled) {
  }

  isMenuOpen() {
  }

  isMenuScrollable() {
  }

  getMenuScroll() {
  }

  setMenuScroll(scroll) {
  }

  getMenuX() {
  }

  getMenuY() {
  }

  getMenuHeight() {
  }

  getMenuWidth() {
  }

  isResized() {
  }

  getRevision() {
  }

  getVarps() {
  }

  getServerVarps() {
  }

  getVarpsLong() {
  }

  getServerVarpsLong() {
  }

  getVarcMap() {
  }

  getVarbitValue(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.getVarbitValue$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.getVarbitValue$2(...__args);
    }
  }

  getVarbitValue$1(varbit) {
  }

  getVarbitValue$2(varps, varbitId) {
  }

  getServerVarbitValue(varbit) {
  }

  getVarpValue(varpId) {
  }

  getServerVarpValue(varpId) {
  }

  setVarpValue(varpId, value_) {
  }

  getVarpLongValue(varpId) {
  }

  getServerVarpLongValue(varpId) {
  }

  setVarpLongValue(varpId, value_) {
  }

  getVarcIntValue(var_) {
  }

  getVarcStrValue(var_) {
  }

  setVarcStrValue(var_, value_) {
  }

  setVarcIntValue(var_, value_) {
  }

  setVarbit(varbit, value_) {
  }

  getVarbit(id) {
  }

  setVarbitValue(varps, varbit, value_) {
  }

  queueChangedVarp(varp) {
  }

  openInterface(componentId, interfaceId, modalMode) {
  }

  closeInterface(interfaceNode, unload) {
  }

  getWidgetFlags() {
  }

  getWidgetConfig(w) {
  }

  getComponentTable() {
  }

  getGrandExchangeOffers() {
  }

  isPrayerActive(prayer) {
  }

  getSkillExperience(skill) {
  }

  getOverallExperience() {
  }

  refreshChat() {
  }

  getChatLineMap() {
  }

  getMessages() {
  }

  getObjectDefinition(objectId) {
  }

  getNpcDefinition(npcId) {
  }

  getStructComposition(structID) {
  }

  getStructCompositionCache() {
  }

  getDBTableField(rowID, column, tupleIndex) {
  }

  getDBRowConfig(rowID) {
  }

  getDBRowsByValue(table, column, tupleIndex, value_) {
  }

  getDBTableRows(table) {
  }

  getMapElementConfig(id) {
  }

  getMapScene() {
  }

  getMapDots() {
  }

  getGameCycle() {
  }

  getMapIcons() {
  }

  getModIcons() {
  }

  setModIcons(modIcons) {
  }

  createIndexedSprite() {
  }

  createSpritePixels(pixels, width, height) {
  }

  getLocalDestinationLocation() {
  }

  createRuneLiteObject() {
  }

  registerRuneLiteObject(controller) {
  }

  removeRuneLiteObject(controller) {
  }

  isRuneLiteObjectRegistered(controller) {
  }

  loadModelData(id) {
  }

  mergeModels(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof ModelData && typeof __args[1] === 'number') return this.mergeModels$2(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof ModelData) return this.mergeModels$1(...__args);
    }
  }

  mergeModels$2(models, length) {
  }

  mergeModels$1(models) {
  }

  loadModel(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.loadModel$1(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.loadModel$3(...__args);
    }
  }

  loadModel$1(id) {
  }

  loadModel$3(id, colorToFind, colorToReplace) {
  }

  loadAnimation(id) {
  }

  getMusicVolume() {
  }

  setMusicVolume(volume) {
  }

  playSoundEffect(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.playSoundEffect$1(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.playSoundEffect$4(...__args);
    }
    if (__args.length === 5) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number') return this.playSoundEffect$5(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.playSoundEffect$2(...__args);
    }
  }

  playSoundEffect$1(id) {
  }

  playSoundEffect$4(id, x, y, range) {
  }

  playSoundEffect$5(id, x, y, range, delay) {
  }

  playSoundEffect$2(id, volume) {
  }

  getAmbientSound() {
  }

  setAmbientSound(ambientSound) {
  }

  getActiveMidiRequests() {
  }

  getBufferProvider() {
  }

  getMouseIdleTicks() {
  }

  getMouseLastPressedMillis() {
  }

  getKeyboardIdleTicks() {
  }

  changeMemoryMode(lowMemory) {
  }

  getItemContainer(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof InventoryID) return this.getItemContainer$1(...__args);
      if (typeof __args[0] === 'number') return this.getItemContainer$1(...__args);
    }
  }

  getItemContainer$1(inventory) {
  }

  getItemContainer$1(id) {
  }

  getItemContainers() {
  }

  getIntStackSize() {
  }

  setIntStackSize(stackSize) {
  }

  getIntStack() {
  }

  getObjectStackSize() {
  }

  setObjectStackSize(stackSize) {
  }

  getObjectStack() {
  }

  getArraySizes(arrayId) {
  }

  getArray(arrayId) {
  }

  getScriptActiveWidget() {
  }

  getScriptDotWidget() {
  }

  isFriended(name, mustBeLoggedIn) {
  }

  getFriendsChatManager() {
  }

  getFriendContainer() {
  }

  getIgnoreContainer() {
  }

  getPreferences() {
  }

  getCameraYawTarget() {
  }

  getCameraPitchTarget() {
  }

  setCameraYawTarget(cameraYawTarget) {
  }

  setCameraPitchTarget(cameraPitchTarget) {
  }

  setCameraSpeed(speed) {
  }

  setCameraMouseButtonMask(mask) {
  }

  setCameraPitchRelaxerEnabled(enabled) {
  }

  setInvertYaw(invertYaw) {
  }

  setInvertPitch(invertPitch) {
  }

  getRenderOverview() {
  }

  getWorldMap() {
  }

  isStretchedEnabled() {
  }

  setStretchedEnabled(state) {
  }

  isStretchedFast() {
  }

  setStretchedFast(state) {
  }

  setStretchedIntegerScaling(state) {
  }

  setStretchedKeepAspectRatio(state) {
  }

  setScalingFactor(factor) {
  }

  invalidateStretching(resize) {
  }

  getStretchedDimensions() {
  }

  getRealDimensions() {
  }

  changeWorld(world) {
  }

  createWorld() {
  }

  drawInstanceMap(z) {
  }

  runScript(args) {
  }

  createScriptEventBuilder(args) {
  }

  hasHintArrow() {
  }

  getHintArrowType() {
  }

  clearHintArrow() {
  }

  setHintArrow(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof WorldPoint) return this.setHintArrow$1(...__args);
      if (__args[0] instanceof LocalPoint) return this.setHintArrow$1(...__args);
      if (__args[0] instanceof Player) return this.setHintArrow$1(...__args);
      if (__args[0] instanceof NPC) return this.setHintArrow$1(...__args);
    }
  }

  setHintArrow$1(point) {
  }

  setHintArrow$1(point) {
  }

  setHintArrow$1(player) {
  }

  setHintArrow$1(npc) {
  }

  getHintArrowPoint() {
  }

  getHintArrowPlayer() {
  }

  getHintArrowNpc() {
  }

  getAnimationInterpolationFilter() {
  }

  setAnimationInterpolationFilter(filter) {
  }

  getBoostedSkillLevels() {
  }

  getRealSkillLevels() {
  }

  getSkillExperiences() {
  }

  queueChangedSkill(skill) {
  }

  getSpriteOverrides() {
  }

  getWidgetSpriteOverrides() {
  }

  setCompass(spritePixels) {
  }

  getWidgetSpriteCache() {
  }

  getTickCount() {
  }

  setTickCount(tickCount) {
  }

  setInventoryDragDelay(delay) {
  }

  getWorldHost() {
  }

  getWorldType() {
  }

  getCameraMode() {
  }

  setCameraMode(mode) {
  }

  getCameraFocalPointX() {
  }

  setCameraFocalPointX(x) {
  }

  getCameraFocalPointY() {
  }

  setCameraFocalPointY(y) {
  }

  getCameraFocalPointZ() {
  }

  setCameraFocalPointZ(z) {
  }

  setFreeCameraSpeed(speed) {
  }

  getOculusOrbState() {
  }

  setOculusOrbState(state) {
  }

  setOculusOrbNormalSpeed(speed) {
  }

  getOculusOrbFocalPointX() {
  }

  getOculusOrbFocalPointY() {
  }

  openWorldHopper() {
  }

  hopToWorld(world) {
  }

  setSkyboxColor(skyboxColor) {
  }

  getSkyboxColor() {
  }

  isGpu() {
  }

  setGpuFlags(gpuflags) {
  }

  setExpandedMapLoading(chunks) {
  }

  getExpandedMapLoading() {
  }

  get3dZoom() {
  }

  getCenterX() {
  }

  getCenterY() {
  }

  getTextureProvider() {
  }

  getRasterizer3D_clipMidX2() {
  }

  getRasterizer3D_clipNegativeMidX() {
  }

  getRasterizer3D_clipNegativeMidY() {
  }

  getRasterizer3D_clipMidY2() {
  }

  checkClickbox(projection, model, orientation, x, y, z, hash) {
  }

  isWidgetSelected() {
  }

  setWidgetSelected(selected) {
  }

  getSelectedWidget() {
  }

  getFocusedInputFieldWidget() {
  }

  getItemCompositionCache() {
  }

  getObjectCompositionCache() {
  }

  getAnimationCache() {
  }

  getCrossSprites() {
  }

  getEnum(id) {
  }

  draw2010Menu(alpha) {
  }

  drawOriginalMenu(alpha) {
  }

  resetHealthBarCaches() {
  }

  getItemCount() {
  }

  setAllWidgetsAreOpTargetable(value_) {
  }

  setGeSearchResultCount(count) {
  }

  setGeSearchResultIds(ids) {
  }

  setGeSearchResultIndex(index) {
  }

  setLoginScreen(pixels) {
  }

  setShouldRenderLoginScreenFire(val) {
  }

  isKeyPressed(keycode) {
  }

  getCrossWorldMessageIds() {
  }

  getCrossWorldMessageIdsIndex() {
  }

  getClanChannel(...__args) {
    if (__args.length === 0) {
      return this.getClanChannel$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.getClanChannel$1(...__args);
    }
  }

  getClanChannel$0() {
  }

  getClanChannel$1(clanId) {
  }

  getGuestClanChannel() {
  }

  getClanSettings(...__args) {
    if (__args.length === 0) {
      return this.getClanSettings$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.getClanSettings$1(...__args);
    }
  }

  getClanSettings$0() {
  }

  getClanSettings$1(clanId) {
  }

  getGuestClanSettings() {
  }

  setUnlockedFps(unlock) {
  }

  setUnlockedFpsTarget(fps) {
  }

  getAmbientSoundEffects() {
  }

  setIdleTimeout(ticks) {
  }

  getIdleTimeout() {
  }

  isMinimapZoom() {
  }

  setMinimapZoom(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'boolean') return this.setMinimapZoom$1(...__args);
      if (typeof __args[0] === 'number') return this.setMinimapZoom$1(...__args);
    }
  }

  setMinimapZoom$1(minimapZoom) {
  }

  setMinimapZoom$1(zoom) {
  }

  getMinimapZoom() {
  }

  setMinimapTileDrawer(drawTile) {
  }

  getRasterizer() {
  }

  menuAction(p0, p1, action, id, itemId, option, target) {
  }

  getWorldView(id) {
  }

  getTopLevelWorldView() {
  }

  isCameraShakeDisabled() {
  }

  setCameraShakeDisabled(disabled) {
  }

  getDraw2DMask() {
  }

  setDraw2DMask(mask) {
  }

  getInstanceTemplateChunks() {
  }

  isInInstancedRegion() {
  }

  getMapRegions() {
  }

  getScene() {
    let wv = this.getTopLevelWorldView();
    return ((wv == null) ? null : wv.getScene());
  }

  getPlayers() {
    let wv = this.getTopLevelWorldView();
    return ((wv == null) ? Collections.emptyList() : wv.players().stream().collect(Collectors.toCollection(__mref(ArrayList, "new"))));
  }

  getNpcs() {
    let wv = this.getTopLevelWorldView();
    return ((wv == null) ? Collections.emptyList() : wv.npcs().stream().collect(Collectors.toCollection(__mref(ArrayList, "new"))));
  }

  getCollisionMaps() {
    return this.getTopLevelWorldView().getCollisionMaps();
  }

  getPlane() {
    return this.getTopLevelWorldView().getPlane();
  }

  getTileHeights() {
    return this.getTopLevelWorldView().getTileHeights();
  }

  getTileSettings() {
    return this.getTopLevelWorldView().getTileSettings();
  }

  getBaseX() {
    let wv = this.getTopLevelWorldView();
    return ((wv == null) ? 0 : wv.getBaseX());
  }

  getBaseY() {
    let wv = this.getTopLevelWorldView();
    return ((wv == null) ? 0 : wv.getBaseY());
  }

  createProjectile(...__args) {
    if (__args.length === 13) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number' && typeof __args[5] === 'number' && typeof __args[6] === 'number' && typeof __args[7] === 'number' && typeof __args[8] === 'number' && typeof __args[9] === 'number' && __args[10] instanceof Actor && typeof __args[11] === 'number' && typeof __args[12] === 'number') return this.createProjectile$13(...__args);
    }
    if (__args.length === 11) {
      if (typeof __args[0] === 'number' && __args[1] instanceof WorldPoint && typeof __args[2] === 'number' && __args[3] instanceof Actor && __args[4] instanceof WorldPoint && typeof __args[5] === 'number' && __args[6] instanceof Actor && typeof __args[7] === 'number' && typeof __args[8] === 'number' && typeof __args[9] === 'number' && typeof __args[10] === 'number') return this.createProjectile$11(...__args);
    }
  }

  createProjectile$13(id, plane, startX, startY, startZ, startCycle, endCycle, slope, startHeight, endHeight, target, targetX, targetY) {
  }

  createProjectile$11(spotanimId, source, sourceHeightOffset, sourceActor, target, targetHeightOffset, targetActor, startCycle, endCycle, slope, startPos) {
  }

  getProjectiles() {
  }

  getGraphicsObjects() {
    return this.getTopLevelWorldView().getGraphicsObjects();
  }

  getSelectedSceneTile() {
    return this.getTopLevelWorldView().getSelectedSceneTile();
  }

  applyTransformations(model, animA, frameA, animB, frameB) {
  }

  createSceneTilePaint(swColor, seColor, neColor, nwColor, texture, minimapRgb, flatShade) {
  }

  getCameraFocusEntity() {
  }

  findWorldViewFromWorldPoint(point) {
  }

  getSocketFD() {
  }

  macroExpand(s) {
  }

  switchJagexAccount(sessionId, characterId, displayName) {
  }

}

