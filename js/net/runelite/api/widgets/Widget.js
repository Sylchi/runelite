import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Point } from '../Point.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class Widget {
  static __clinitDone = false;
  static __clinit() {
    if (Widget.__clinitDone) return;
    Widget.__clinitDone = true;
  }

  getId() {
  }

  getType() {
  }

  setType(type) {
  }

  getContentType() {
  }

  setContentType(contentType) {
  }

  getClickMask() {
  }

  setClickMask(mask) {
  }

  getParent() {
  }

  getParentId() {
  }

  getChild(index) {
  }

  getChildren() {
  }

  setChildren(children) {
  }

  getDynamicChildren() {
  }

  getStaticChildren() {
  }

  getNestedChildren() {
  }

  getRelativeX() {
  }

  setRelativeX(x) {
  }

  getRelativeY() {
  }

  setRelativeY(y) {
  }

  setForcedPosition(x, y) {
  }

  getText() {
  }

  setText(text) {
  }

  getTextColor() {
  }

  setTextColor(textColor) {
  }

  getOpacity() {
  }

  setOpacity(transparency) {
  }

  getName() {
  }

  setName(name) {
  }

  getModelId() {
  }

  setModelId(id) {
  }

  getModelType() {
  }

  setModelType(type) {
  }

  getAnimationId() {
  }

  setAnimationId(animationId) {
  }

  getRotationX() {
  }

  setRotationX(modelX) {
  }

  getRotationY() {
  }

  setRotationY(modelY) {
  }

  getRotationZ() {
  }

  setRotationZ(modelZ) {
  }

  getModelZoom() {
  }

  setModelZoom(modelZoom) {
  }

  getSpriteId() {
  }

  getSpriteTiling() {
  }

  setSpriteTiling(tiling) {
  }

  setSpriteId(spriteId) {
  }

  isHidden() {
  }

  isSelfHidden() {
  }

  setHidden(hidden) {
  }

  getIndex() {
  }

  getCanvasLocation() {
  }

  getWidth() {
  }

  setWidth(width) {
  }

  getHeight() {
  }

  setHeight(height) {
  }

  getBounds() {
  }

  getItemId() {
  }

  setItemId(itemId) {
  }

  getItemQuantity() {
  }

  setItemQuantity(quantity) {
  }

  contains(point) {
  }

  getScrollX() {
  }

  setScrollX(scrollX) {
  }

  getScrollY() {
  }

  setScrollY(scrollY) {
  }

  getScrollWidth() {
  }

  setScrollWidth(width) {
  }

  getScrollHeight() {
  }

  setScrollHeight(height) {
  }

  getOriginalX() {
  }

  setOriginalX(originalX) {
  }

  getOriginalY() {
  }

  setOriginalY(originalY) {
  }

  setPos(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.setPos$2(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.setPos$4(...__args);
    }
  }

  setPos$2(x, y) {
  }

  setPos$4(x, y, xMode, yMode) {
  }

  getOriginalHeight() {
  }

  setOriginalHeight(originalHeight) {
  }

  getOriginalWidth() {
  }

  setOriginalWidth(originalWidth) {
  }

  setSize(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.setSize$2(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.setSize$4(...__args);
    }
  }

  setSize$2(width, height) {
  }

  setSize$4(width, height, widthMode, heightMode) {
  }

  getActions() {
  }

  getSubOps() {
  }

  createChild(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.createChild$2(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.createChild$1(...__args);
    }
  }

  createChild$2(index, type) {
  }

  createChild$1(type) {
  }

  deleteAllChildren() {
  }

  setAction(index, option) {
  }

  setSubOp(index, subop, option) {
  }

  clearActions() {
  }

  setOnOpListener(args) {
  }

  setOnDialogAbortListener(args) {
  }

  setOnKeyListener(args) {
  }

  setOnMouseOverListener(args) {
  }

  setOnMouseRepeatListener(args) {
  }

  setOnMouseLeaveListener(args) {
  }

  setOnTimerListener(args) {
  }

  setOnTargetEnterListener(args) {
  }

  setOnTargetLeaveListener(args) {
  }

  hasListener() {
  }

  setHasListener(hasListener) {
  }

  isIf3() {
  }

  revalidate() {
  }

  revalidateScroll() {
  }

  getOnOpListener() {
  }

  getOnKeyListener() {
  }

  getOnLoadListener() {
  }

  getOnInvTransmitListener() {
  }

  getFontId() {
  }

  setFontId(id) {
  }

  getBorderType() {
  }

  setBorderType(thickness) {
  }

  isFlippedVertically() {
  }

  setFlippedVertically(flip) {
  }

  isFlippedHorizontally() {
  }

  setFlippedHorizontally(flip) {
  }

  getTextShadowed() {
  }

  setTextShadowed(shadowed) {
  }

  getDragDeadZone() {
  }

  setDragDeadZone(deadZone) {
  }

  getDragDeadTime() {
  }

  setDragDeadTime(deadTime) {
  }

  getItemQuantityMode() {
  }

  setItemQuantityMode(itemQuantityMode) {
  }

  getXPositionMode() {
  }

  setXPositionMode(xpm) {
  }

  getYPositionMode() {
  }

  setYPositionMode(ypm) {
  }

  getLineHeight() {
  }

  setLineHeight(lineHeight) {
  }

  getXTextAlignment() {
  }

  setXTextAlignment(xta) {
  }

  getYTextAlignment() {
  }

  setYTextAlignment(yta) {
  }

  getWidthMode() {
  }

  setWidthMode(widthMode) {
  }

  getHeightMode() {
  }

  setHeightMode(heightMode) {
  }

  getFont() {
  }

  isFilled() {
  }

  setFilled(filled) {
  }

  getTargetVerb() {
  }

  setTargetVerb(targetVerb) {
  }

  getTargetPriority() {
  }

  setTargetPriority(priority) {
  }

  getNoClickThrough() {
  }

  setNoClickThrough(noClickThrough) {
  }

  getNoScrollThrough() {
  }

  setNoScrollThrough(noScrollThrough) {
  }

  getVarTransmitTrigger() {
  }

  setVarTransmitTrigger(trigger) {
  }

  setOnClickListener(args) {
  }

  setOnHoldListener(args) {
  }

  setOnReleaseListener(args) {
  }

  setOnDragCompleteListener(args) {
  }

  setOnDragListener(args) {
  }

  setOnScrollWheelListener(args) {
  }

  getDragParent() {
  }

  setDragParent(dragParent) {
  }

  getOnVarTransmitListener() {
  }

  setOnVarTransmitListener(args) {
  }

}

