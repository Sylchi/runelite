import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class KourendLibraryConfig extends Config {
  GROUP_KEY = "kourendLibrary";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (KourendLibraryConfig.__clinitDone) return;
    KourendLibraryConfig.__clinitDone = true;
  }

  hideButton() {
    return true;
  }

  hideDuplicateBook() {
    return true;
  }

  alwaysShowVarlamoreEnvoy() {
    return false;
  }

  showTutorialOverlay() {
    return true;
  }

  showTargetHintArrow() {
    return true;
  }

}

