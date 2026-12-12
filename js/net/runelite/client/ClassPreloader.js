import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { FontManager } from './ui/FontManager.js';

export class ClassPreloader {
  static __clinitDone = false;
  static __clinit() {
    if (ClassPreloader.__clinitDone) return;
    ClassPreloader.__clinitDone = true;
  }

  static preload() {
    ClassPreloader.__clinit();
    FontManager.getRunescapeSmallFont();
    ZoneId.of_("Europe/London");
    let unused = DateTimeFormatter.BASIC_ISO_DATE;
  }

}

