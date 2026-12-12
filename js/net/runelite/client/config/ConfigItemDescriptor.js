import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ConfigObject } from './ConfigObject.js';

export class ConfigItemDescriptor {
  item;
  type;
  range;
  alpha;
  units;

  static __clinitDone = false;
  static __clinit() {
    if (ConfigItemDescriptor.__clinitDone) return;
    ConfigItemDescriptor.__clinitDone = true;
  }

  key() {
    return this.item.keyName();
  }

  name() {
    return this.item.name();
  }

  position() {
    return this.item.position();
  }

}

