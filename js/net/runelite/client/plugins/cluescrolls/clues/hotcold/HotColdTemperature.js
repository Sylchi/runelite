import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { Sets } from '../../../../../../../../tools/runtime/com/google/common/collect/Sets.js';
import { ArrayList } from '../../../../../../../../tools/runtime/java/util/ArrayList.js';
import { Comparator } from '../../../../../../../../tools/runtime/java/util/Comparator.js';
import { List } from '../../../../../../../../tools/runtime/java/util/List.js';
import { Text } from '../../../../util/Text.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';

export class HotColdTemperature {
  static ICE_COLD = Object.assign(new HotColdTemperature(), { __enumName: "ICE_COLD" });
  static VERY_COLD = Object.assign(new HotColdTemperature(), { __enumName: "VERY_COLD" });
  static COLD = Object.assign(new HotColdTemperature(), { __enumName: "COLD" });
  static WARM = Object.assign(new HotColdTemperature(), { __enumName: "WARM" });
  static HOT = Object.assign(new HotColdTemperature(), { __enumName: "HOT" });
  static VERY_HOT = Object.assign(new HotColdTemperature(), { __enumName: "VERY_HOT" });
  static BEGINNER_INCREDIBLY_HOT = Object.assign(new HotColdTemperature(), { __enumName: "BEGINNER_INCREDIBLY_HOT" });
  static BEGINNER_VISIBLY_SHAKING = Object.assign(new HotColdTemperature(), { __enumName: "BEGINNER_VISIBLY_SHAKING" });
  static MASTER_INCREDIBLY_HOT = Object.assign(new HotColdTemperature(), { __enumName: "MASTER_INCREDIBLY_HOT" });
  static MASTER_VISIBLY_SHAKING = Object.assign(new HotColdTemperature(), { __enumName: "MASTER_VISIBLY_SHAKING" });
  name() { return this.__enumName; }
  static values() { return [HotColdTemperature.ICE_COLD, HotColdTemperature.VERY_COLD, HotColdTemperature.COLD, HotColdTemperature.WARM, HotColdTemperature.HOT, HotColdTemperature.VERY_HOT, HotColdTemperature.BEGINNER_INCREDIBLY_HOT, HotColdTemperature.BEGINNER_VISIBLY_SHAKING, HotColdTemperature.MASTER_INCREDIBLY_HOT, HotColdTemperature.MASTER_VISIBLY_SHAKING]; }

  static BEGINNER_HOT_COLD_TEMPERATURES = Sets.immutableEnumSet(HotColdTemperature.ICE_COLD, HotColdTemperature.VERY_COLD, HotColdTemperature.COLD, HotColdTemperature.WARM, HotColdTemperature.HOT, HotColdTemperature.VERY_HOT, HotColdTemperature.BEGINNER_INCREDIBLY_HOT, HotColdTemperature.BEGINNER_VISIBLY_SHAKING);
  static MASTER_HOT_COLD_TEMPERATURES = Sets.immutableEnumSet(HotColdTemperature.ICE_COLD, HotColdTemperature.VERY_COLD, HotColdTemperature.COLD, HotColdTemperature.WARM, HotColdTemperature.HOT, HotColdTemperature.VERY_HOT, HotColdTemperature.MASTER_INCREDIBLY_HOT, HotColdTemperature.MASTER_VISIBLY_SHAKING);
  text;
  minDistance = 0;
  maxDistance = 0;
  static DEVICE_USED_START_TEXT = "The device is ";

  getText() {
    return this.text;
  }

  setText(v) {
    this.text = v;
  }

  getMinDistance() {
    return this.minDistance;
  }

  setMinDistance(v) {
    this.minDistance = v;
  }

  getMaxDistance() {
    return this.maxDistance;
  }

  setMaxDistance(v) {
    this.maxDistance = v;
  }

  constructor(a0, a1, a2) {
    this.text = a0;
    this.minDistance = a1;
    this.maxDistance = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (HotColdTemperature.__clinitDone) return;
    HotColdTemperature.__clinitDone = true;
  }

  static getFromTemperatureSet(temperatureSet, message) {
    HotColdTemperature.__clinit();
    if (((!message.startsWith(HotColdTemperature.DEVICE_USED_START_TEXT)) || (temperatureSet == null)))
    {
      return null;
    }
    let messageStart = Text.fromCSV(message).get_(0);
    let possibleTemperatures = new ArrayList();
    for (const temperature of temperatureSet)
    {
      if (messageStart.contains(temperature.getText()))
      {
        possibleTemperatures.add(temperature);
      }
    }
    return possibleTemperatures.stream().max(Comparator.comparingInt((x) => x.getText().length)).orElse(null);
  }

}

