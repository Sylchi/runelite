import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class AlternateSprites {
  static __f_DISEASE_HEART_done = false;
  static get DISEASE_HEART() {
    if (!AlternateSprites.__f_DISEASE_HEART_done) { AlternateSprites.__f_DISEASE_HEART_done = true; AlternateSprites.__f_DISEASE_HEART = "1067-DISEASE.png"; }
    return AlternateSprites.__f_DISEASE_HEART;
  }
  static set DISEASE_HEART(v) { AlternateSprites.__f_DISEASE_HEART = v; AlternateSprites.__f_DISEASE_HEART_done = true; }
  static __f_POISON_HEART_done = false;
  static get POISON_HEART() {
    if (!AlternateSprites.__f_POISON_HEART_done) { AlternateSprites.__f_POISON_HEART_done = true; AlternateSprites.__f_POISON_HEART = "1067-POISON.png"; }
    return AlternateSprites.__f_POISON_HEART;
  }
  static set POISON_HEART(v) { AlternateSprites.__f_POISON_HEART = v; AlternateSprites.__f_POISON_HEART_done = true; }
  static __f_VENOM_HEART_done = false;
  static get VENOM_HEART() {
    if (!AlternateSprites.__f_VENOM_HEART_done) { AlternateSprites.__f_VENOM_HEART_done = true; AlternateSprites.__f_VENOM_HEART = "1067-VENOM.png"; }
    return AlternateSprites.__f_VENOM_HEART;
  }
  static set VENOM_HEART(v) { AlternateSprites.__f_VENOM_HEART = v; AlternateSprites.__f_VENOM_HEART_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (AlternateSprites.__clinitDone) return;
    AlternateSprites.__clinitDone = true;
  }

}

