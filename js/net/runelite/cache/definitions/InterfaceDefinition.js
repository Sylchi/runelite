import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class InterfaceDefinition {
  id = (-1);
  isIf3 = false;
  type = 0;
  contentType = 0;
  originalX = 0;
  originalY = 0;
  originalWidth = 0;
  originalHeight = 0;
  widthMode = 0;
  heightMode = 0;
  xPositionMode = 0;
  yPositionMode = 0;
  parentId = (-1);
  isHidden;
  scrollWidth = 0;
  scrollHeight = 0;
  noClickThrough;
  spriteId = (-1);
  textureId = 0;
  spriteTiling;
  opacity = 0;
  borderType = 0;
  shadowColor = 0;
  flippedVertically;
  flippedHorizontally;
  modelType = 1;
  modelId = (-1);
  offsetX2d = 0;
  offsetY2d = 0;
  rotationX = 0;
  rotationY = 0;
  rotationZ = 0;
  modelZoom = 100;
  animation = (-1);
  orthogonal;
  modelHeightOverride = 0;
  fontId = (-1);
  text = "";
  lineHeight = 0;
  xTextAlignment = 0;
  yTextAlignment = 0;
  textShadowed;
  textColor = 0;
  filled;
  lineWidth = 1;
  lineDirection;
  clickMask = 0;
  name = "";
  actions;
  dragDeadZone = 0;
  dragDeadTime = 0;
  dragRenderBehavior;
  targetVerb = "";
  onLoadListener;
  onMouseOverListener;
  onMouseLeaveListener;
  onTargetLeaveListener;
  onTargetEnterListener;
  onVarTransmitListener;
  onInvTransmitListener;
  onStatTransmitListener;
  onTimerListener;
  onOpListener;
  onMouseRepeatListener;
  onClickListener;
  onClickRepeatListener;
  onReleaseListener;
  onHoldListener;
  onDragListener;
  onDragCompleteListener;
  onScrollWheelListener;
  varTransmitTriggers = 0;
  invTransmitTriggers = 0;
  statTransmitTriggers = 0;
  hasListener;
  menuType = 0;
  hoveredSiblingId = 0;
  alternateOperators = 0;
  alternateRhs = 0;
  clientScripts;
  itemIds = 0;
  itemQuantities = 0;
  xPitch = 0;
  yPitch = 0;
  xOffsets = 0;
  yOffsets = 0;
  sprites = 0;
  configActions;
  alternateText = "";
  alternateTextColor = 0;
  hoveredTextColor = 0;
  alternateHoveredTextColor = 0;
  alternateSpriteId = (-1);
  alternateModelId = (-1);
  alternateAnimation = (-1);
  spellName = "";
  tooltip = "Ok";

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  isIsIf3() {
    return this.isIf3;
  }

  setIsIf3(v) {
    this.isIf3 = v;
  }

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  getContentType() {
    return this.contentType;
  }

  setContentType(v) {
    this.contentType = v;
  }

  getOriginalX() {
    return this.originalX;
  }

  setOriginalX(v) {
    this.originalX = v;
  }

  getOriginalY() {
    return this.originalY;
  }

  setOriginalY(v) {
    this.originalY = v;
  }

  getOriginalWidth() {
    return this.originalWidth;
  }

  setOriginalWidth(v) {
    this.originalWidth = v;
  }

  getOriginalHeight() {
    return this.originalHeight;
  }

  setOriginalHeight(v) {
    this.originalHeight = v;
  }

  getWidthMode() {
    return this.widthMode;
  }

  setWidthMode(v) {
    this.widthMode = v;
  }

  getHeightMode() {
    return this.heightMode;
  }

  setHeightMode(v) {
    this.heightMode = v;
  }

  getXPositionMode() {
    return this.xPositionMode;
  }

  setXPositionMode(v) {
    this.xPositionMode = v;
  }

  getYPositionMode() {
    return this.yPositionMode;
  }

  setYPositionMode(v) {
    this.yPositionMode = v;
  }

  getParentId() {
    return this.parentId;
  }

  setParentId(v) {
    this.parentId = v;
  }

  isIsHidden() {
    return this.isHidden;
  }

  setIsHidden(v) {
    this.isHidden = v;
  }

  getScrollWidth() {
    return this.scrollWidth;
  }

  setScrollWidth(v) {
    this.scrollWidth = v;
  }

  getScrollHeight() {
    return this.scrollHeight;
  }

  setScrollHeight(v) {
    this.scrollHeight = v;
  }

  isNoClickThrough() {
    return this.noClickThrough;
  }

  setNoClickThrough(v) {
    this.noClickThrough = v;
  }

  getSpriteId() {
    return this.spriteId;
  }

  setSpriteId(v) {
    this.spriteId = v;
  }

  getTextureId() {
    return this.textureId;
  }

  setTextureId(v) {
    this.textureId = v;
  }

  isSpriteTiling() {
    return this.spriteTiling;
  }

  setSpriteTiling(v) {
    this.spriteTiling = v;
  }

  getOpacity() {
    return this.opacity;
  }

  setOpacity(v) {
    this.opacity = v;
  }

  getBorderType() {
    return this.borderType;
  }

  setBorderType(v) {
    this.borderType = v;
  }

  getShadowColor() {
    return this.shadowColor;
  }

  setShadowColor(v) {
    this.shadowColor = v;
  }

  isFlippedVertically() {
    return this.flippedVertically;
  }

  setFlippedVertically(v) {
    this.flippedVertically = v;
  }

  isFlippedHorizontally() {
    return this.flippedHorizontally;
  }

  setFlippedHorizontally(v) {
    this.flippedHorizontally = v;
  }

  getModelType() {
    return this.modelType;
  }

  setModelType(v) {
    this.modelType = v;
  }

  getModelId() {
    return this.modelId;
  }

  setModelId(v) {
    this.modelId = v;
  }

  getOffsetX2d() {
    return this.offsetX2d;
  }

  setOffsetX2d(v) {
    this.offsetX2d = v;
  }

  getOffsetY2d() {
    return this.offsetY2d;
  }

  setOffsetY2d(v) {
    this.offsetY2d = v;
  }

  getRotationX() {
    return this.rotationX;
  }

  setRotationX(v) {
    this.rotationX = v;
  }

  getRotationY() {
    return this.rotationY;
  }

  setRotationY(v) {
    this.rotationY = v;
  }

  getRotationZ() {
    return this.rotationZ;
  }

  setRotationZ(v) {
    this.rotationZ = v;
  }

  getModelZoom() {
    return this.modelZoom;
  }

  setModelZoom(v) {
    this.modelZoom = v;
  }

  getAnimation() {
    return this.animation;
  }

  setAnimation(v) {
    this.animation = v;
  }

  isOrthogonal() {
    return this.orthogonal;
  }

  setOrthogonal(v) {
    this.orthogonal = v;
  }

  getModelHeightOverride() {
    return this.modelHeightOverride;
  }

  setModelHeightOverride(v) {
    this.modelHeightOverride = v;
  }

  getFontId() {
    return this.fontId;
  }

  setFontId(v) {
    this.fontId = v;
  }

  getText() {
    return this.text;
  }

  setText(v) {
    this.text = v;
  }

  getLineHeight() {
    return this.lineHeight;
  }

  setLineHeight(v) {
    this.lineHeight = v;
  }

  getXTextAlignment() {
    return this.xTextAlignment;
  }

  setXTextAlignment(v) {
    this.xTextAlignment = v;
  }

  getYTextAlignment() {
    return this.yTextAlignment;
  }

  setYTextAlignment(v) {
    this.yTextAlignment = v;
  }

  isTextShadowed() {
    return this.textShadowed;
  }

  setTextShadowed(v) {
    this.textShadowed = v;
  }

  getTextColor() {
    return this.textColor;
  }

  setTextColor(v) {
    this.textColor = v;
  }

  isFilled() {
    return this.filled;
  }

  setFilled(v) {
    this.filled = v;
  }

  getLineWidth() {
    return this.lineWidth;
  }

  setLineWidth(v) {
    this.lineWidth = v;
  }

  isLineDirection() {
    return this.lineDirection;
  }

  setLineDirection(v) {
    this.lineDirection = v;
  }

  getClickMask() {
    return this.clickMask;
  }

  setClickMask(v) {
    this.clickMask = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getActions() {
    return this.actions;
  }

  setActions(v) {
    this.actions = v;
  }

  getDragDeadZone() {
    return this.dragDeadZone;
  }

  setDragDeadZone(v) {
    this.dragDeadZone = v;
  }

  getDragDeadTime() {
    return this.dragDeadTime;
  }

  setDragDeadTime(v) {
    this.dragDeadTime = v;
  }

  isDragRenderBehavior() {
    return this.dragRenderBehavior;
  }

  setDragRenderBehavior(v) {
    this.dragRenderBehavior = v;
  }

  getTargetVerb() {
    return this.targetVerb;
  }

  setTargetVerb(v) {
    this.targetVerb = v;
  }

  getOnLoadListener() {
    return this.onLoadListener;
  }

  setOnLoadListener(v) {
    this.onLoadListener = v;
  }

  getOnMouseOverListener() {
    return this.onMouseOverListener;
  }

  setOnMouseOverListener(v) {
    this.onMouseOverListener = v;
  }

  getOnMouseLeaveListener() {
    return this.onMouseLeaveListener;
  }

  setOnMouseLeaveListener(v) {
    this.onMouseLeaveListener = v;
  }

  getOnTargetLeaveListener() {
    return this.onTargetLeaveListener;
  }

  setOnTargetLeaveListener(v) {
    this.onTargetLeaveListener = v;
  }

  getOnTargetEnterListener() {
    return this.onTargetEnterListener;
  }

  setOnTargetEnterListener(v) {
    this.onTargetEnterListener = v;
  }

  getOnVarTransmitListener() {
    return this.onVarTransmitListener;
  }

  setOnVarTransmitListener(v) {
    this.onVarTransmitListener = v;
  }

  getOnInvTransmitListener() {
    return this.onInvTransmitListener;
  }

  setOnInvTransmitListener(v) {
    this.onInvTransmitListener = v;
  }

  getOnStatTransmitListener() {
    return this.onStatTransmitListener;
  }

  setOnStatTransmitListener(v) {
    this.onStatTransmitListener = v;
  }

  getOnTimerListener() {
    return this.onTimerListener;
  }

  setOnTimerListener(v) {
    this.onTimerListener = v;
  }

  getOnOpListener() {
    return this.onOpListener;
  }

  setOnOpListener(v) {
    this.onOpListener = v;
  }

  getOnMouseRepeatListener() {
    return this.onMouseRepeatListener;
  }

  setOnMouseRepeatListener(v) {
    this.onMouseRepeatListener = v;
  }

  getOnClickListener() {
    return this.onClickListener;
  }

  setOnClickListener(v) {
    this.onClickListener = v;
  }

  getOnClickRepeatListener() {
    return this.onClickRepeatListener;
  }

  setOnClickRepeatListener(v) {
    this.onClickRepeatListener = v;
  }

  getOnReleaseListener() {
    return this.onReleaseListener;
  }

  setOnReleaseListener(v) {
    this.onReleaseListener = v;
  }

  getOnHoldListener() {
    return this.onHoldListener;
  }

  setOnHoldListener(v) {
    this.onHoldListener = v;
  }

  getOnDragListener() {
    return this.onDragListener;
  }

  setOnDragListener(v) {
    this.onDragListener = v;
  }

  getOnDragCompleteListener() {
    return this.onDragCompleteListener;
  }

  setOnDragCompleteListener(v) {
    this.onDragCompleteListener = v;
  }

  getOnScrollWheelListener() {
    return this.onScrollWheelListener;
  }

  setOnScrollWheelListener(v) {
    this.onScrollWheelListener = v;
  }

  getVarTransmitTriggers() {
    return this.varTransmitTriggers;
  }

  setVarTransmitTriggers(v) {
    this.varTransmitTriggers = v;
  }

  getInvTransmitTriggers() {
    return this.invTransmitTriggers;
  }

  setInvTransmitTriggers(v) {
    this.invTransmitTriggers = v;
  }

  getStatTransmitTriggers() {
    return this.statTransmitTriggers;
  }

  setStatTransmitTriggers(v) {
    this.statTransmitTriggers = v;
  }

  isHasListener() {
    return this.hasListener;
  }

  setHasListener(v) {
    this.hasListener = v;
  }

  getMenuType() {
    return this.menuType;
  }

  setMenuType(v) {
    this.menuType = v;
  }

  getHoveredSiblingId() {
    return this.hoveredSiblingId;
  }

  setHoveredSiblingId(v) {
    this.hoveredSiblingId = v;
  }

  getAlternateOperators() {
    return this.alternateOperators;
  }

  setAlternateOperators(v) {
    this.alternateOperators = v;
  }

  getAlternateRhs() {
    return this.alternateRhs;
  }

  setAlternateRhs(v) {
    this.alternateRhs = v;
  }

  getClientScripts() {
    return this.clientScripts;
  }

  setClientScripts(v) {
    this.clientScripts = v;
  }

  getItemIds() {
    return this.itemIds;
  }

  setItemIds(v) {
    this.itemIds = v;
  }

  getItemQuantities() {
    return this.itemQuantities;
  }

  setItemQuantities(v) {
    this.itemQuantities = v;
  }

  getXPitch() {
    return this.xPitch;
  }

  setXPitch(v) {
    this.xPitch = v;
  }

  getYPitch() {
    return this.yPitch;
  }

  setYPitch(v) {
    this.yPitch = v;
  }

  getXOffsets() {
    return this.xOffsets;
  }

  setXOffsets(v) {
    this.xOffsets = v;
  }

  getYOffsets() {
    return this.yOffsets;
  }

  setYOffsets(v) {
    this.yOffsets = v;
  }

  getSprites() {
    return this.sprites;
  }

  setSprites(v) {
    this.sprites = v;
  }

  getConfigActions() {
    return this.configActions;
  }

  setConfigActions(v) {
    this.configActions = v;
  }

  getAlternateText() {
    return this.alternateText;
  }

  setAlternateText(v) {
    this.alternateText = v;
  }

  getAlternateTextColor() {
    return this.alternateTextColor;
  }

  setAlternateTextColor(v) {
    this.alternateTextColor = v;
  }

  getHoveredTextColor() {
    return this.hoveredTextColor;
  }

  setHoveredTextColor(v) {
    this.hoveredTextColor = v;
  }

  getAlternateHoveredTextColor() {
    return this.alternateHoveredTextColor;
  }

  setAlternateHoveredTextColor(v) {
    this.alternateHoveredTextColor = v;
  }

  getAlternateSpriteId() {
    return this.alternateSpriteId;
  }

  setAlternateSpriteId(v) {
    this.alternateSpriteId = v;
  }

  getAlternateModelId() {
    return this.alternateModelId;
  }

  setAlternateModelId(v) {
    this.alternateModelId = v;
  }

  getAlternateAnimation() {
    return this.alternateAnimation;
  }

  setAlternateAnimation(v) {
    this.alternateAnimation = v;
  }

  getSpellName() {
    return this.spellName;
  }

  setSpellName(v) {
    this.spellName = v;
  }

  getTooltip() {
    return this.tooltip;
  }

  setTooltip(v) {
    this.tooltip = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (InterfaceDefinition.__clinitDone) return;
    InterfaceDefinition.__clinitDone = true;
  }

}

