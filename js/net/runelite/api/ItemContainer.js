import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Node } from './Node.js';

export class ItemContainer extends Node {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemContainer.__clinitDone) return;
    ItemContainer.__clinitDone = true;
  }

  getId() {
  }

  getItems() {
  }

  getItem(slot) {
  }

  contains(itemId) {
  }

  count(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.count$1(...__args);
    }
    if (__args.length === 0) {
      return this.count$0(...__args);
    }
  }

  count$1(itemId) {
  }

  count$0() {
  }

  size() {
  }

  find(itemId) {
  }

}

