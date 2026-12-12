import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { GroundItemsConfig } from '../GroundItemsConfig.js';
import { UnsupportedOperationException } from '../../../../../../../tools/runtime/java/lang/UnsupportedOperationException.js';

export class HighlightTier {
  static OFF = Object.assign(new HighlightTier(), { __enumName: "OFF" });
  static LOW = Object.assign(new HighlightTier(), { __enumName: "LOW" });
  static MEDIUM = Object.assign(new HighlightTier(), { __enumName: "MEDIUM" });
  static HIGH = Object.assign(new HighlightTier(), { __enumName: "HIGH" });
  static INSANE = Object.assign(new HighlightTier(), { __enumName: "INSANE" });
  name() { return this.__enumName; }
  static values() { return [HighlightTier.OFF, HighlightTier.LOW, HighlightTier.MEDIUM, HighlightTier.HIGH, HighlightTier.INSANE]; }

  static __clinitDone = false;
  static __clinit() {
    if (HighlightTier.__clinitDone) return;
    HighlightTier.__clinitDone = true;
  }

  getValueFromTier(config) {
    switch (this) {
      case (typeof LOW === 'undefined' ? null : LOW):
      case (typeof MEDIUM === 'undefined' ? null : MEDIUM):
      case (typeof HIGH === 'undefined' ? null : HIGH):
      case (typeof INSANE === 'undefined' ? null : INSANE):
      default:
    }
  }

}

