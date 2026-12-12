import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class HitSplatDefinition {
  stringFormat = "";
  varbitID = (-1);
  leftSprite = (-1);
  leftSprite2 = (-1);
  rightSpriteId = (-1);
  fontType = (-1);
  backgroundSprite = (-1);
  varpID = (-1);
  useDamage = (-1);
  textColor = 16777215;
  displayCycles = 70;
  multihitsplats = 0;
  scrollToOffsetX = 0;
  fadeStartCycle = (-1);
  scrollToOffsetY = 0;
  textOffsetY = 0;

  getStringFormat() {
    return this.stringFormat;
  }

  setStringFormat(v) {
    this.stringFormat = v;
  }

  getVarbitID() {
    return this.varbitID;
  }

  setVarbitID(v) {
    this.varbitID = v;
  }

  getLeftSprite() {
    return this.leftSprite;
  }

  setLeftSprite(v) {
    this.leftSprite = v;
  }

  getLeftSprite2() {
    return this.leftSprite2;
  }

  setLeftSprite2(v) {
    this.leftSprite2 = v;
  }

  getRightSpriteId() {
    return this.rightSpriteId;
  }

  setRightSpriteId(v) {
    this.rightSpriteId = v;
  }

  getFontType() {
    return this.fontType;
  }

  setFontType(v) {
    this.fontType = v;
  }

  getBackgroundSprite() {
    return this.backgroundSprite;
  }

  setBackgroundSprite(v) {
    this.backgroundSprite = v;
  }

  getVarpID() {
    return this.varpID;
  }

  setVarpID(v) {
    this.varpID = v;
  }

  getUseDamage() {
    return this.useDamage;
  }

  setUseDamage(v) {
    this.useDamage = v;
  }

  getTextColor() {
    return this.textColor;
  }

  setTextColor(v) {
    this.textColor = v;
  }

  getDisplayCycles() {
    return this.displayCycles;
  }

  setDisplayCycles(v) {
    this.displayCycles = v;
  }

  getMultihitsplats() {
    return this.multihitsplats;
  }

  setMultihitsplats(v) {
    this.multihitsplats = v;
  }

  getScrollToOffsetX() {
    return this.scrollToOffsetX;
  }

  setScrollToOffsetX(v) {
    this.scrollToOffsetX = v;
  }

  getFadeStartCycle() {
    return this.fadeStartCycle;
  }

  setFadeStartCycle(v) {
    this.fadeStartCycle = v;
  }

  getScrollToOffsetY() {
    return this.scrollToOffsetY;
  }

  setScrollToOffsetY(v) {
    this.scrollToOffsetY = v;
  }

  getTextOffsetY() {
    return this.textOffsetY;
  }

  setTextOffsetY(v) {
    this.textOffsetY = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (HitSplatDefinition.__clinitDone) return;
    HitSplatDefinition.__clinitDone = true;
  }

}

