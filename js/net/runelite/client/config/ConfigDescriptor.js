import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';

export class ConfigDescriptor {
  group;
  sections;
  items;

  getGroup() {
    return this.group;
  }

  setGroup(v) {
    this.group = v;
  }

  getSections() {
    return this.sections;
  }

  setSections(v) {
    this.sections = v;
  }

  getItems() {
    return this.items;
  }

  setItems(v) {
    this.items = v;
  }

  static __ctorParams = {
    3: [{ type: "ConfigGroup" }, { type: "Collection", ctor: () => Collection }, { type: "Collection", ctor: () => Collection }],
  };

  constructor(group, sections, items) {
    (this.group = group);
    (this.sections = sections);
    (this.items = items);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ConfigDescriptor.__clinitDone) return;
    ConfigDescriptor.__clinitDone = true;
  }

}

