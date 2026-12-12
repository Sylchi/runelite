import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ConfigObject } from './ConfigObject.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ConfigSectionDescriptor {
  key;
  section;

  static __clinitDone = false;
  static __clinit() {
    if (ConfigSectionDescriptor.__clinitDone) return;
    ConfigSectionDescriptor.__clinitDone = true;
  }

  key() {
    return this.key;
  }

  name() {
    return this.section.name();
  }

  position() {
    return this.section.position();
  }

}

