import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Counter } from '../../ui/overlay/infobox/Counter.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { SpecialCounterConfig } from './SpecialCounterConfig.js';
import { SpecialCounterPlugin } from './SpecialCounterPlugin.js';
import { SpecialWeapon } from './SpecialWeapon.js';

export class SpecialCounter extends Counter {
  weapon;
  config;
  partySpecs = new HashMap();

  static __fieldAnns = {
    partySpecs: { type: "Map", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  static __ctorParams = {
    5: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "SpecialCounterPlugin", ctor: () => SpecialCounterPlugin }, { type: "SpecialCounterConfig", ctor: () => SpecialCounterConfig }, { type: "int" }, { type: "SpecialWeapon", ctor: () => SpecialWeapon }],
  };

  constructor(image, plugin, config, hitValue, weapon) {
    super(image, plugin, hitValue);
    (this.weapon = weapon);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpecialCounter.__clinitDone) return;
    SpecialCounter.__clinitDone = true;
  }

  addHits(hit) {
    let count = getCount();
    setCount((count + hit));
  }

  getTooltip() {
    let hitValue = getCount();
    if (__isEmpty(this.partySpecs))
    {
      return this.buildTooltip(hitValue);
    }
    let stringBuilder = new StringBuilder();
    stringBuilder.append(this.buildTooltip(hitValue));
    for (const entry of this.partySpecs.entrySet())
    {
      stringBuilder.append("</br>").append(((entry.getKey() == null) ? "You" : entry.getKey())).append(": ").append(this.buildTooltip(entry.getValue()));
    }
    return stringBuilder.toString();
  }

  buildTooltip(hitValue) {
    if ((!this.weapon.isDamage()))
    {
      if ((hitValue == 1))
      {
        return (((this.weapon.getName() + " special has hit ") + hitValue) + " time.");
      }
      else
      {
        return (((this.weapon.getName() + " special has hit ") + hitValue) + " times.");
      }
    }
    else
    {
      return (((this.weapon.getName() + " special has hit ") + hitValue) + " total.");
    }
  }

  getTextColor() {
    let threshold = this.weapon.getThreshold().apply(this.config);
    if ((threshold > 0))
    {
      let count = getCount();
      return ((count >= threshold) ? Color.GREEN : Color.RED);
    }
    return super.getTextColor();
  }

}

