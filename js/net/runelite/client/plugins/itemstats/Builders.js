import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Combo } from './Combo.js';
import { Food } from './Food.js';
import { RangeStatBoost } from './RangeStatBoost.js';
import { SimpleStatBoost } from './SimpleStatBoost.js';
import { DeltaCalculator } from './delta/DeltaCalculator.js';
import { DeltaPercentage } from './delta/DeltaPercentage.js';
import { Stat } from './stats/Stat.js';
import { SingleEffect } from './SingleEffect.js';
import { StatBoost } from './StatBoost.js';

export class Builders {
  static __clinitDone = false;
  static __clinit() {
    if (Builders.__clinitDone) return;
    Builders.__clinitDone = true;
  }

  static food(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return Builders.food$1(...__args);
      return Builders.food$1(...__args);
    }
  }

  static food$1(diff) {
    Builders.__clinit();
    return Builders.food((max) => diff);
  }

  static food$1(p) {
    Builders.__clinit();
    return new Food(p);
  }

  static combo(effect) {
    Builders.__clinit();
    return new Combo(effect);
  }

  static boost(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof Stat && typeof __args[1] === 'number') return Builders.boost$2(...__args);
      if (__args[0] instanceof Stat) return Builders.boost$2(...__args);
    }
  }

  static boost$2(stat, boost) {
    Builders.__clinit();
    return boost(stat, (max) => boost);
  }

  static boost$2(stat, p) {
    Builders.__clinit();
    return new SimpleStatBoost(stat, true, p);
  }

  static heal(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof Stat && typeof __args[1] === 'number') return Builders.heal$2(...__args);
      if (__args[0] instanceof Stat) return Builders.heal$2(...__args);
    }
  }

  static heal$2(stat, boost) {
    Builders.__clinit();
    return Builders.heal(stat, (max) => boost);
  }

  static heal$2(stat, p) {
    Builders.__clinit();
    return new SimpleStatBoost(stat, false, p);
  }

  static dec(stat, boost) {
    Builders.__clinit();
    return Builders.heal(stat, (-boost));
  }

  static perc(perc, delta) {
    Builders.__clinit();
    return new DeltaPercentage(perc, delta);
  }

  static range(a, b) {
    Builders.__clinit();
    return new RangeStatBoost(a, b);
  }

}

export const food = Builders.food;
export const combo = Builders.combo;
export const boost = Builders.boost;
export const heal = Builders.heal;
export const dec = Builders.dec;
export const perc = Builders.perc;
export const range = Builders.range;

