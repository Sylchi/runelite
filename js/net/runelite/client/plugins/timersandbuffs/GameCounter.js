import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { GameTimerImageType } from './GameTimerImageType.js';

export class GameCounter {
  static BURN_DAMAGE_ACCUMULATED = Object.assign(new GameCounter(), { __enumName: "BURN_DAMAGE_ACCUMULATED" });
  static BURN_DAMAGE_NEXT_HIT = Object.assign(new GameCounter(), { __enumName: "BURN_DAMAGE_NEXT_HIT" });
  static COLOSSEUM_DOOM = Object.assign(new GameCounter(), { __enumName: "COLOSSEUM_DOOM" });
  static CURSE_OF_THE_MOONS_BLUE = Object.assign(new GameCounter(), { __enumName: "CURSE_OF_THE_MOONS_BLUE" });
  static CURSE_OF_THE_MOONS_ECLIPSE = Object.assign(new GameCounter(), { __enumName: "CURSE_OF_THE_MOONS_ECLIPSE" });
  static STONE_OF_JAS_EMPOWERMENT = Object.assign(new GameCounter(), { __enumName: "STONE_OF_JAS_EMPOWERMENT" });
  static VENGEANCE_ACTIVE = Object.assign(new GameCounter(), { __enumName: "VENGEANCE_ACTIVE" });
  name() { return this.__enumName; }
  static values() { return [GameCounter.BURN_DAMAGE_ACCUMULATED, GameCounter.BURN_DAMAGE_NEXT_HIT, GameCounter.COLOSSEUM_DOOM, GameCounter.CURSE_OF_THE_MOONS_BLUE, GameCounter.CURSE_OF_THE_MOONS_ECLIPSE, GameCounter.STONE_OF_JAS_EMPOWERMENT, GameCounter.VENGEANCE_ACTIVE]; }

  imageId = 0;
  imageType;
  description;
  colorBoundaryType;
  boundary = 0;
  color;
  shouldDisplayCount;

  getImageId() {
    return this.imageId;
  }

  setImageId(v) {
    this.imageId = v;
  }

  getImageType() {
    return this.imageType;
  }

  setImageType(v) {
    this.imageType = v;
  }

  getDescription() {
    return this.description;
  }

  setDescription(v) {
    this.description = v;
  }

  getColorBoundaryType() {
    return this.colorBoundaryType;
  }

  setColorBoundaryType(v) {
    this.colorBoundaryType = v;
  }

  getBoundary() {
    return this.boundary;
  }

  setBoundary(v) {
    this.boundary = v;
  }

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  isShouldDisplayCount() {
    return this.shouldDisplayCount;
  }

  setShouldDisplayCount(v) {
    this.shouldDisplayCount = v;
  }

  static __ctorParams = {
    6: [{ type: "int" }, { type: "GameTimerImageType", ctor: () => GameTimerImageType }, { type: "String", ctor: () => String }, { type: "ColorBoundaryType" }, { type: "int" }, { type: "Color", ctor: () => Color }],
    4: [{ type: "int" }, { type: "GameTimerImageType", ctor: () => GameTimerImageType }, { type: "String", ctor: () => String }, { type: "boolean" }],
    3: [{ type: "int" }, { type: "GameTimerImageType", ctor: () => GameTimerImageType }, { type: "String", ctor: () => String }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && __args[1] instanceof GameTimerImageType && typeof __args[2] === 'string' && typeof __args[4] === 'number' && __args[5] instanceof Color) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && __args[1] instanceof GameTimerImageType && typeof __args[2] === 'string' && typeof __args[3] === 'boolean') {
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && __args[1] instanceof GameTimerImageType && typeof __args[2] === 'string') {
      __done = true;
      this.__ctor2(...__args);
    }
  }

  __ctor0(imageId, idType, description, colorBoundaryType, boundary, color) {
    this.__chain7(imageId, idType, description, colorBoundaryType, boundary, color, true);
  }

  __ctor1(imageId, idType, description, shouldDisplayCount) {
    this.__chain7(imageId, idType, description, ColorBoundaryType.NO_BOUNDARY, 0, Color.WHITE, shouldDisplayCount);
  }

  __ctor2(imageId, idType, description) {
    this.__chain7(imageId, idType, description, ColorBoundaryType.NO_BOUNDARY, 0, Color.WHITE, true);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GameCounter.__clinitDone) return;
    GameCounter.__clinitDone = true;
  }

}


export class ColorBoundaryType {
  static GREATER_THAN_EQUAL_TO = Object.assign(new ColorBoundaryType(), { __enumName: "GREATER_THAN_EQUAL_TO" });
  static LESS_THAN_EQUAL_TO = Object.assign(new ColorBoundaryType(), { __enumName: "LESS_THAN_EQUAL_TO" });
  static NO_BOUNDARY = Object.assign(new ColorBoundaryType(), { __enumName: "NO_BOUNDARY" });
  name() { return this.__enumName; }
  static values() { return [ColorBoundaryType.GREATER_THAN_EQUAL_TO, ColorBoundaryType.LESS_THAN_EQUAL_TO, ColorBoundaryType.NO_BOUNDARY]; }

  shouldRecolorPredicate;

  static __clinitDone = false;
  static __clinit() {
    if (ColorBoundaryType.__clinitDone) return;
    ColorBoundaryType.__clinitDone = true;
  }

  shouldRecolor(count, boundary) {
    return this.shouldRecolorPredicate.test(count, boundary);
  }

}

export const BURN_DAMAGE_ACCUMULATED = GameCounter.BURN_DAMAGE_ACCUMULATED;
export const BURN_DAMAGE_NEXT_HIT = GameCounter.BURN_DAMAGE_NEXT_HIT;
export const COLOSSEUM_DOOM = GameCounter.COLOSSEUM_DOOM;
export const CURSE_OF_THE_MOONS_BLUE = GameCounter.CURSE_OF_THE_MOONS_BLUE;
export const CURSE_OF_THE_MOONS_ECLIPSE = GameCounter.CURSE_OF_THE_MOONS_ECLIPSE;
export const STONE_OF_JAS_EMPOWERMENT = GameCounter.STONE_OF_JAS_EMPOWERMENT;
export const VENGEANCE_ACTIVE = GameCounter.VENGEANCE_ACTIVE;

