import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Skin } from './Skin.js';
import { SpriteOverride } from '../../game/SpriteOverride.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class HealthbarOverride {
  static DEFAULT_FRONT_30PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_FRONT_30PX" });
  static DEFAULT_FRONT_40PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_FRONT_40PX" });
  static DEFAULT_FRONT_50PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_FRONT_50PX" });
  static DEFAULT_FRONT_60PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_FRONT_60PX" });
  static DEFAULT_FRONT_70PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_FRONT_70PX" });
  static DEFAULT_FRONT_80PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_FRONT_80PX" });
  static DEFAULT_FRONT_90PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_FRONT_90PX" });
  static DEFAULT_FRONT_100PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_FRONT_100PX" });
  static DEFAULT_FRONT_120PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_FRONT_120PX" });
  static DEFAULT_FRONT_140PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_FRONT_140PX" });
  static DEFAULT_FRONT_160PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_FRONT_160PX" });
  static DEFAULT_BACK_30PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_BACK_30PX" });
  static DEFAULT_BACK_40PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_BACK_40PX" });
  static DEFAULT_BACK_50PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_BACK_50PX" });
  static DEFAULT_BACK_60PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_BACK_60PX" });
  static DEFAULT_BACK_70PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_BACK_70PX" });
  static DEFAULT_BACK_80PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_BACK_80PX" });
  static DEFAULT_BACK_90PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_BACK_90PX" });
  static DEFAULT_BACK_100PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_BACK_100PX" });
  static DEFAULT_BACK_120PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_BACK_120PX" });
  static DEFAULT_BACK_140PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_BACK_140PX" });
  static DEFAULT_BACK_160PX = Object.assign(new HealthbarOverride(), { __enumName: "DEFAULT_BACK_160PX" });
  static CYAN_FRONT_30PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_FRONT_30PX" });
  static CYAN_FRONT_40PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_FRONT_40PX" });
  static CYAN_FRONT_50PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_FRONT_50PX" });
  static CYAN_FRONT_60PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_FRONT_60PX" });
  static CYAN_FRONT_70PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_FRONT_70PX" });
  static CYAN_FRONT_80PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_FRONT_80PX" });
  static CYAN_FRONT_90PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_FRONT_90PX" });
  static CYAN_FRONT_100PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_FRONT_100PX" });
  static CYAN_FRONT_120PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_FRONT_120PX" });
  static CYAN_FRONT_140PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_FRONT_140PX" });
  static CYAN_FRONT_160PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_FRONT_160PX" });
  static CYAN_BACK_30PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_BACK_30PX" });
  static CYAN_BACK_40PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_BACK_40PX" });
  static CYAN_BACK_50PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_BACK_50PX" });
  static CYAN_BACK_60PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_BACK_60PX" });
  static CYAN_BACK_70PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_BACK_70PX" });
  static CYAN_BACK_80PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_BACK_80PX" });
  static CYAN_BACK_90PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_BACK_90PX" });
  static CYAN_BACK_100PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_BACK_100PX" });
  static CYAN_BACK_120PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_BACK_120PX" });
  static CYAN_BACK_140PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_BACK_140PX" });
  static CYAN_BACK_160PX = Object.assign(new HealthbarOverride(), { __enumName: "CYAN_BACK_160PX" });
  static ORANGE_FRONT_30PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_FRONT_30PX" });
  static ORANGE_FRONT_40PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_FRONT_40PX" });
  static ORANGE_FRONT_50PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_FRONT_50PX" });
  static ORANGE_FRONT_60PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_FRONT_60PX" });
  static ORANGE_FRONT_70PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_FRONT_70PX" });
  static ORANGE_FRONT_80PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_FRONT_80PX" });
  static ORANGE_FRONT_90PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_FRONT_90PX" });
  static ORANGE_FRONT_100PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_FRONT_100PX" });
  static ORANGE_FRONT_120PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_FRONT_120PX" });
  static ORANGE_FRONT_140PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_FRONT_140PX" });
  static ORANGE_FRONT_160PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_FRONT_160PX" });
  static ORANGE_BACK_30PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_BACK_30PX" });
  static ORANGE_BACK_40PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_BACK_40PX" });
  static ORANGE_BACK_50PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_BACK_50PX" });
  static ORANGE_BACK_60PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_BACK_60PX" });
  static ORANGE_BACK_70PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_BACK_70PX" });
  static ORANGE_BACK_80PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_BACK_80PX" });
  static ORANGE_BACK_90PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_BACK_90PX" });
  static ORANGE_BACK_100PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_BACK_100PX" });
  static ORANGE_BACK_120PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_BACK_120PX" });
  static ORANGE_BACK_140PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_BACK_140PX" });
  static ORANGE_BACK_160PX = Object.assign(new HealthbarOverride(), { __enumName: "ORANGE_BACK_160PX" });
  static YELLOW_FRONT_30PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_FRONT_30PX" });
  static YELLOW_FRONT_40PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_FRONT_40PX" });
  static YELLOW_FRONT_50PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_FRONT_50PX" });
  static YELLOW_FRONT_60PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_FRONT_60PX" });
  static YELLOW_FRONT_70PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_FRONT_70PX" });
  static YELLOW_FRONT_80PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_FRONT_80PX" });
  static YELLOW_FRONT_90PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_FRONT_90PX" });
  static YELLOW_FRONT_100PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_FRONT_100PX" });
  static YELLOW_FRONT_120PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_FRONT_120PX" });
  static YELLOW_FRONT_140PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_FRONT_140PX" });
  static YELLOW_FRONT_160PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_FRONT_160PX" });
  static YELLOW_BACK_30PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_BACK_30PX" });
  static YELLOW_BACK_40PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_BACK_40PX" });
  static YELLOW_BACK_50PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_BACK_50PX" });
  static YELLOW_BACK_60PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_BACK_60PX" });
  static YELLOW_BACK_70PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_BACK_70PX" });
  static YELLOW_BACK_80PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_BACK_80PX" });
  static YELLOW_BACK_90PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_BACK_90PX" });
  static YELLOW_BACK_100PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_BACK_100PX" });
  static YELLOW_BACK_120PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_BACK_120PX" });
  static YELLOW_BACK_140PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_BACK_140PX" });
  static YELLOW_BACK_160PX = Object.assign(new HealthbarOverride(), { __enumName: "YELLOW_BACK_160PX" });
  static PURPLE_FRONT_30PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_FRONT_30PX" });
  static PURPLE_FRONT_40PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_FRONT_40PX" });
  static PURPLE_FRONT_50PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_FRONT_50PX" });
  static PURPLE_FRONT_60PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_FRONT_60PX" });
  static PURPLE_FRONT_70PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_FRONT_70PX" });
  static PURPLE_FRONT_80PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_FRONT_80PX" });
  static PURPLE_FRONT_90PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_FRONT_90PX" });
  static PURPLE_FRONT_100PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_FRONT_100PX" });
  static PURPLE_FRONT_120PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_FRONT_120PX" });
  static PURPLE_FRONT_140PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_FRONT_140PX" });
  static PURPLE_FRONT_160PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_FRONT_160PX" });
  static PURPLE_BACK_30PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_BACK_30PX" });
  static PURPLE_BACK_40PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_BACK_40PX" });
  static PURPLE_BACK_50PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_BACK_50PX" });
  static PURPLE_BACK_60PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_BACK_60PX" });
  static PURPLE_BACK_70PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_BACK_70PX" });
  static PURPLE_BACK_80PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_BACK_80PX" });
  static PURPLE_BACK_90PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_BACK_90PX" });
  static PURPLE_BACK_100PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_BACK_100PX" });
  static PURPLE_BACK_120PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_BACK_120PX" });
  static PURPLE_BACK_140PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_BACK_140PX" });
  static PURPLE_BACK_160PX = Object.assign(new HealthbarOverride(), { __enumName: "PURPLE_BACK_160PX" });
  static GREEN_FRONT_30PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_FRONT_30PX" });
  static GREEN_FRONT_40PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_FRONT_40PX" });
  static GREEN_FRONT_50PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_FRONT_50PX" });
  static GREEN_FRONT_60PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_FRONT_60PX" });
  static GREEN_FRONT_70PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_FRONT_70PX" });
  static GREEN_FRONT_80PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_FRONT_80PX" });
  static GREEN_FRONT_90PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_FRONT_90PX" });
  static GREEN_FRONT_100PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_FRONT_100PX" });
  static GREEN_FRONT_120PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_FRONT_120PX" });
  static GREEN_FRONT_140PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_FRONT_140PX" });
  static GREEN_FRONT_160PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_FRONT_160PX" });
  static GREEN_BACK_30PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_BACK_30PX" });
  static GREEN_BACK_40PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_BACK_40PX" });
  static GREEN_BACK_50PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_BACK_50PX" });
  static GREEN_BACK_60PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_BACK_60PX" });
  static GREEN_BACK_70PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_BACK_70PX" });
  static GREEN_BACK_80PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_BACK_80PX" });
  static GREEN_BACK_90PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_BACK_90PX" });
  static GREEN_BACK_100PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_BACK_100PX" });
  static GREEN_BACK_120PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_BACK_120PX" });
  static GREEN_BACK_140PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_BACK_140PX" });
  static GREEN_BACK_160PX = Object.assign(new HealthbarOverride(), { __enumName: "GREEN_BACK_160PX" });
  static BLUE_FRONT_50PX = Object.assign(new HealthbarOverride(), { __enumName: "BLUE_FRONT_50PX" });
  static BLUE_BACK_50PX = Object.assign(new HealthbarOverride(), { __enumName: "BLUE_BACK_50PX" });
  static COX_GREEN = Object.assign(new HealthbarOverride(), { __enumName: "COX_GREEN" });
  static COX_BLUE = Object.assign(new HealthbarOverride(), { __enumName: "COX_BLUE" });
  static COX_YELLOW = Object.assign(new HealthbarOverride(), { __enumName: "COX_YELLOW" });
  static COX_RED = Object.assign(new HealthbarOverride(), { __enumName: "COX_RED" });
  static BLOOD_MOON_FRONT_120PX = Object.assign(new HealthbarOverride(), { __enumName: "BLOOD_MOON_FRONT_120PX" });
  static BLOOD_MOON_BACK_120PX = Object.assign(new HealthbarOverride(), { __enumName: "BLOOD_MOON_BACK_120PX" });
  static BLUE_MOON_FRONT_120PX = Object.assign(new HealthbarOverride(), { __enumName: "BLUE_MOON_FRONT_120PX" });
  static BLUE_MOON_BACK_120PX = Object.assign(new HealthbarOverride(), { __enumName: "BLUE_MOON_BACK_120PX" });
  static ECLIPSE_MOON_FRONT_120PX = Object.assign(new HealthbarOverride(), { __enumName: "ECLIPSE_MOON_FRONT_120PX" });
  static ECLIPSE_MOON_BACK_120PX = Object.assign(new HealthbarOverride(), { __enumName: "ECLIPSE_MOON_BACK_120PX" });
  static BLOOD_MOON_FRONT_90PX = Object.assign(new HealthbarOverride(), { __enumName: "BLOOD_MOON_FRONT_90PX" });
  static BLOOD_MOON_BACK_90PX = Object.assign(new HealthbarOverride(), { __enumName: "BLOOD_MOON_BACK_90PX" });
  static BLUE_MOON_FRONT_90PX = Object.assign(new HealthbarOverride(), { __enumName: "BLUE_MOON_FRONT_90PX" });
  static BLUE_MOON_BACK_90PX = Object.assign(new HealthbarOverride(), { __enumName: "BLUE_MOON_BACK_90PX" });
  static ECLIPSE_MOON_FRONT_90PX = Object.assign(new HealthbarOverride(), { __enumName: "ECLIPSE_MOON_FRONT_90PX" });
  static ECLIPSE_MOON_BACK_90PX = Object.assign(new HealthbarOverride(), { __enumName: "ECLIPSE_MOON_BACK_90PX" });
  static LAST_STAND_FRONT = Object.assign(new HealthbarOverride(), { __enumName: "LAST_STAND_FRONT" });
  static LAST_STAND_BACK = Object.assign(new HealthbarOverride(), { __enumName: "LAST_STAND_BACK" });
  name() { return this.__enumName; }
  static values() { return [HealthbarOverride.DEFAULT_FRONT_30PX, HealthbarOverride.DEFAULT_FRONT_40PX, HealthbarOverride.DEFAULT_FRONT_50PX, HealthbarOverride.DEFAULT_FRONT_60PX, HealthbarOverride.DEFAULT_FRONT_70PX, HealthbarOverride.DEFAULT_FRONT_80PX, HealthbarOverride.DEFAULT_FRONT_90PX, HealthbarOverride.DEFAULT_FRONT_100PX, HealthbarOverride.DEFAULT_FRONT_120PX, HealthbarOverride.DEFAULT_FRONT_140PX, HealthbarOverride.DEFAULT_FRONT_160PX, HealthbarOverride.DEFAULT_BACK_30PX, HealthbarOverride.DEFAULT_BACK_40PX, HealthbarOverride.DEFAULT_BACK_50PX, HealthbarOverride.DEFAULT_BACK_60PX, HealthbarOverride.DEFAULT_BACK_70PX, HealthbarOverride.DEFAULT_BACK_80PX, HealthbarOverride.DEFAULT_BACK_90PX, HealthbarOverride.DEFAULT_BACK_100PX, HealthbarOverride.DEFAULT_BACK_120PX, HealthbarOverride.DEFAULT_BACK_140PX, HealthbarOverride.DEFAULT_BACK_160PX, HealthbarOverride.CYAN_FRONT_30PX, HealthbarOverride.CYAN_FRONT_40PX, HealthbarOverride.CYAN_FRONT_50PX, HealthbarOverride.CYAN_FRONT_60PX, HealthbarOverride.CYAN_FRONT_70PX, HealthbarOverride.CYAN_FRONT_80PX, HealthbarOverride.CYAN_FRONT_90PX, HealthbarOverride.CYAN_FRONT_100PX, HealthbarOverride.CYAN_FRONT_120PX, HealthbarOverride.CYAN_FRONT_140PX, HealthbarOverride.CYAN_FRONT_160PX, HealthbarOverride.CYAN_BACK_30PX, HealthbarOverride.CYAN_BACK_40PX, HealthbarOverride.CYAN_BACK_50PX, HealthbarOverride.CYAN_BACK_60PX, HealthbarOverride.CYAN_BACK_70PX, HealthbarOverride.CYAN_BACK_80PX, HealthbarOverride.CYAN_BACK_90PX, HealthbarOverride.CYAN_BACK_100PX, HealthbarOverride.CYAN_BACK_120PX, HealthbarOverride.CYAN_BACK_140PX, HealthbarOverride.CYAN_BACK_160PX, HealthbarOverride.ORANGE_FRONT_30PX, HealthbarOverride.ORANGE_FRONT_40PX, HealthbarOverride.ORANGE_FRONT_50PX, HealthbarOverride.ORANGE_FRONT_60PX, HealthbarOverride.ORANGE_FRONT_70PX, HealthbarOverride.ORANGE_FRONT_80PX, HealthbarOverride.ORANGE_FRONT_90PX, HealthbarOverride.ORANGE_FRONT_100PX, HealthbarOverride.ORANGE_FRONT_120PX, HealthbarOverride.ORANGE_FRONT_140PX, HealthbarOverride.ORANGE_FRONT_160PX, HealthbarOverride.ORANGE_BACK_30PX, HealthbarOverride.ORANGE_BACK_40PX, HealthbarOverride.ORANGE_BACK_50PX, HealthbarOverride.ORANGE_BACK_60PX, HealthbarOverride.ORANGE_BACK_70PX, HealthbarOverride.ORANGE_BACK_80PX, HealthbarOverride.ORANGE_BACK_90PX, HealthbarOverride.ORANGE_BACK_100PX, HealthbarOverride.ORANGE_BACK_120PX, HealthbarOverride.ORANGE_BACK_140PX, HealthbarOverride.ORANGE_BACK_160PX, HealthbarOverride.YELLOW_FRONT_30PX, HealthbarOverride.YELLOW_FRONT_40PX, HealthbarOverride.YELLOW_FRONT_50PX, HealthbarOverride.YELLOW_FRONT_60PX, HealthbarOverride.YELLOW_FRONT_70PX, HealthbarOverride.YELLOW_FRONT_80PX, HealthbarOverride.YELLOW_FRONT_90PX, HealthbarOverride.YELLOW_FRONT_100PX, HealthbarOverride.YELLOW_FRONT_120PX, HealthbarOverride.YELLOW_FRONT_140PX, HealthbarOverride.YELLOW_FRONT_160PX, HealthbarOverride.YELLOW_BACK_30PX, HealthbarOverride.YELLOW_BACK_40PX, HealthbarOverride.YELLOW_BACK_50PX, HealthbarOverride.YELLOW_BACK_60PX, HealthbarOverride.YELLOW_BACK_70PX, HealthbarOverride.YELLOW_BACK_80PX, HealthbarOverride.YELLOW_BACK_90PX, HealthbarOverride.YELLOW_BACK_100PX, HealthbarOverride.YELLOW_BACK_120PX, HealthbarOverride.YELLOW_BACK_140PX, HealthbarOverride.YELLOW_BACK_160PX, HealthbarOverride.PURPLE_FRONT_30PX, HealthbarOverride.PURPLE_FRONT_40PX, HealthbarOverride.PURPLE_FRONT_50PX, HealthbarOverride.PURPLE_FRONT_60PX, HealthbarOverride.PURPLE_FRONT_70PX, HealthbarOverride.PURPLE_FRONT_80PX, HealthbarOverride.PURPLE_FRONT_90PX, HealthbarOverride.PURPLE_FRONT_100PX, HealthbarOverride.PURPLE_FRONT_120PX, HealthbarOverride.PURPLE_FRONT_140PX, HealthbarOverride.PURPLE_FRONT_160PX, HealthbarOverride.PURPLE_BACK_30PX, HealthbarOverride.PURPLE_BACK_40PX, HealthbarOverride.PURPLE_BACK_50PX, HealthbarOverride.PURPLE_BACK_60PX, HealthbarOverride.PURPLE_BACK_70PX, HealthbarOverride.PURPLE_BACK_80PX, HealthbarOverride.PURPLE_BACK_90PX, HealthbarOverride.PURPLE_BACK_100PX, HealthbarOverride.PURPLE_BACK_120PX, HealthbarOverride.PURPLE_BACK_140PX, HealthbarOverride.PURPLE_BACK_160PX, HealthbarOverride.GREEN_FRONT_30PX, HealthbarOverride.GREEN_FRONT_40PX, HealthbarOverride.GREEN_FRONT_50PX, HealthbarOverride.GREEN_FRONT_60PX, HealthbarOverride.GREEN_FRONT_70PX, HealthbarOverride.GREEN_FRONT_80PX, HealthbarOverride.GREEN_FRONT_90PX, HealthbarOverride.GREEN_FRONT_100PX, HealthbarOverride.GREEN_FRONT_120PX, HealthbarOverride.GREEN_FRONT_140PX, HealthbarOverride.GREEN_FRONT_160PX, HealthbarOverride.GREEN_BACK_30PX, HealthbarOverride.GREEN_BACK_40PX, HealthbarOverride.GREEN_BACK_50PX, HealthbarOverride.GREEN_BACK_60PX, HealthbarOverride.GREEN_BACK_70PX, HealthbarOverride.GREEN_BACK_80PX, HealthbarOverride.GREEN_BACK_90PX, HealthbarOverride.GREEN_BACK_100PX, HealthbarOverride.GREEN_BACK_120PX, HealthbarOverride.GREEN_BACK_140PX, HealthbarOverride.GREEN_BACK_160PX, HealthbarOverride.BLUE_FRONT_50PX, HealthbarOverride.BLUE_BACK_50PX, HealthbarOverride.COX_GREEN, HealthbarOverride.COX_BLUE, HealthbarOverride.COX_YELLOW, HealthbarOverride.COX_RED, HealthbarOverride.BLOOD_MOON_FRONT_120PX, HealthbarOverride.BLOOD_MOON_BACK_120PX, HealthbarOverride.BLUE_MOON_FRONT_120PX, HealthbarOverride.BLUE_MOON_BACK_120PX, HealthbarOverride.ECLIPSE_MOON_FRONT_120PX, HealthbarOverride.ECLIPSE_MOON_BACK_120PX, HealthbarOverride.BLOOD_MOON_FRONT_90PX, HealthbarOverride.BLOOD_MOON_BACK_90PX, HealthbarOverride.BLUE_MOON_FRONT_90PX, HealthbarOverride.BLUE_MOON_BACK_90PX, HealthbarOverride.ECLIPSE_MOON_FRONT_90PX, HealthbarOverride.ECLIPSE_MOON_BACK_90PX, HealthbarOverride.LAST_STAND_FRONT, HealthbarOverride.LAST_STAND_BACK]; }

  spriteId = 0;
  fileName;
  padding = 1;
  static MAP;

  static __fieldAnns = {
    spriteId: { type: "int", anns: ["Getter"] },
    padding: { type: "int", anns: ["Getter","SuppressWarnings(PMD.FinalFieldCouldBeStatic)"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (HealthbarOverride.__clinitDone) return;
    HealthbarOverride.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const override of values())
    {
      builder.put(override.spriteId, override);
    }
    (HealthbarOverride.MAP = builder.build());
  }

  static get_(spriteID) {
    HealthbarOverride.__clinit();
    return HealthbarOverride.MAP.get_(spriteID);
  }

  getFileName() {
    return ((Skin.AROUND_2010.toString() + "/healthbar/") + this.fileName);
  }

}

