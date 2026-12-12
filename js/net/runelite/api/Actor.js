import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { CameraFocusableEntity } from './CameraFocusableEntity.js';
import { Renderable } from './Renderable.js';
import { Graphics2D } from '../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { SpritePixels } from './SpritePixels.js';

export class Actor extends Renderable {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Actor.__clinitDone) return;
    Actor.__clinitDone = true;
  }

  getWorldView() {
  }

  getCombatLevel() {
  }

  getName() {
  }

  isInteracting() {
  }

  getInteracting() {
  }

  getHealthRatio() {
  }

  getHealthScale() {
  }

  getWorldLocation() {
  }

  getLocalLocation() {
  }

  getOrientation() {
  }

  getCurrentOrientation() {
  }

  getAnimation() {
  }

  getPoseAnimation() {
  }

  setPoseAnimation(animation) {
  }

  getPoseAnimationFrame() {
  }

  setPoseAnimationFrame(frame) {
  }

  getIdlePoseAnimation() {
  }

  setIdlePoseAnimation(animation) {
  }

  getIdleRotateLeft() {
  }

  setIdleRotateLeft(animationID) {
  }

  getIdleRotateRight() {
  }

  setIdleRotateRight(animationID) {
  }

  getWalkAnimation() {
  }

  setWalkAnimation(animationID) {
  }

  getWalkRotateLeft() {
  }

  setWalkRotateLeft(animationID) {
  }

  getWalkRotateRight() {
  }

  setWalkRotateRight(animationID) {
  }

  getWalkRotate180() {
  }

  setWalkRotate180(animationID) {
  }

  getRunAnimation() {
  }

  setRunAnimation(animationID) {
  }

  setAnimation(animation) {
  }

  getAnimationFrame() {
  }

  setActionFrame(frame) {
  }

  setAnimationFrame(frame) {
  }

  getSpotAnims() {
  }

  hasSpotAnim(spotAnimId) {
  }

  createSpotAnim(id, spotAnimId, height, delay) {
  }

  removeSpotAnim(id) {
  }

  clearSpotAnims() {
  }

  getGraphic() {
  }

  setGraphic(graphic) {
  }

  getGraphicHeight() {
  }

  setGraphicHeight(height) {
  }

  getSpotAnimFrame() {
  }

  setSpotAnimFrame(spotAnimFrame) {
  }

  getCanvasTilePoly() {
  }

  getCanvasTextLocation(graphics, text, heightOffset) {
  }

  getCanvasImageLocation(image, heightOffset) {
  }

  getCanvasSpriteLocation(sprite, heightOffset) {
  }

  getMinimapLocation() {
  }

  getLogicalHeight() {
  }

  getConvexHull() {
  }

  getWorldArea() {
  }

  getOverheadText() {
  }

  setOverheadText(overheadText) {
  }

  getOverheadCycle() {
  }

  setOverheadCycle(cycles) {
  }

  isDead() {
  }

  setDead(dead) {
  }

  getFootprintSize() {
  }

  getAnimationHeightOffset() {
  }

}

