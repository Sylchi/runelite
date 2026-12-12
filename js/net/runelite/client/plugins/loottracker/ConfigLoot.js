import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ConfigLoot {
  type;
  name;
  kills = 0;
  first = Instant.now();
  last;
  drops = 0;

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getKills() {
    return this.kills;
  }

  setKills(v) {
    this.kills = v;
  }

  getFirst() {
    return this.first;
  }

  setFirst(v) {
    this.first = v;
  }

  getLast() {
    return this.last;
  }

  setLast(v) {
    this.last = v;
  }

  getDrops() {
    return this.drops;
  }

  setDrops(v) {
    this.drops = v;
  }

  static __ctorParams = {
    2: [{ type: "LootRecordType" }, { type: "String", ctor: () => String }],
  };

  constructor(type, name) {
    (this.type = type);
    (this.name = name);
    (this.drops = new Int32Array(0));
  }

  static __clinitDone = false;
  static __clinit() {
    if (ConfigLoot.__clinitDone) return;
    ConfigLoot.__clinitDone = true;
  }

  add(id, qty) {
    for (let i = 0; (i < this.drops.length); (i += 2))
    {
      if ((this.drops[i] == id))
      {
        (this.drops[(i + 1)] += qty);
        if ((this.drops[(i + 1)] < 0))
        {
          (this.drops[(i + 1)] = Integer.MAX_VALUE);
        }
        return;
      }
    }
    (this.drops = Arrays.copyOf(this.drops, (this.drops.length + 2)));
    (this.drops[(this.drops.length - 2)] = id);
    (this.drops[(this.drops.length - 1)] = qty);
  }

  numDrops() {
    return (Math.trunc(this.drops.length / 2));
  }

}

