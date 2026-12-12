import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class LootReceived {
  name;
  combatLevel = 0;
  type;
  items;
  amount = 0;
  metadata;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getCombatLevel() {
    return this.combatLevel;
  }

  setCombatLevel(v) {
    this.combatLevel = v;
  }

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  getItems() {
    return this.items;
  }

  setItems(v) {
    this.items = v;
  }

  getAmount() {
    return this.amount;
  }

  setAmount(v) {
    this.amount = v;
  }

  getMetadata() {
    return this.metadata;
  }

  setMetadata(v) {
    this.metadata = v;
  }

  constructor(a0, a1, a2, a3, a4, a5) {
    this.name = a0;
    this.combatLevel = a1;
    this.type = a2;
    this.items = a3;
    this.amount = a4;
    this.metadata = a5;
  }

  static __clinitDone = false;
  static __clinit() {
    if (LootReceived.__clinitDone) return;
    LootReceived.__clinitDone = true;
  }

}

