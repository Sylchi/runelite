import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LootTrackerItem } from './LootTrackerItem.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class LootTrackerRecord {
  title;
  subTitle;
  type;
  items;
  kills = 0;

  getTitle() {
    return this.title;
  }

  setTitle(v) {
    this.title = v;
  }

  getSubTitle() {
    return this.subTitle;
  }

  setSubTitle(v) {
    this.subTitle = v;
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

  getKills() {
    return this.kills;
  }

  setKills(v) {
    this.kills = v;
  }

  static __fieldAnns = {
    title: { type: "String", anns: ["NonNull"], ctor: () => String },
  };

  constructor(a0, a1, a2, a3, a4) {
    this.title = a0;
    this.subTitle = a1;
    this.type = a2;
    this.items = a3;
    this.kills = a4;
  }

  static __clinitDone = false;
  static __clinit() {
    if (LootTrackerRecord.__clinitDone) return;
    LootTrackerRecord.__clinitDone = true;
  }

  matches(id, type) {
    if ((id == null))
    {
      return true;
    }
    return (__eq(this.title, id) && (this.type == type));
  }

  merge(record) {
    __eq(this.title, record.title);
    (this.type == record.type);
    outer:
    for (const item of record.items)
    {
      for (let idx = 0; (idx < this.items.length); (idx++))
      {
        let r = this.items[idx];
        if ((r.getId() == item.getId()))
        {
          let qty = (r.getQuantity() + item.getQuantity());
          if ((qty < 0))
          {
            (qty = Integer.MAX_VALUE);
          }
          (this.items[idx] = new LootTrackerItem(r.getId(), r.getName(), qty, r.getGePrice(), r.getHaPrice(), r.isIgnored()));
          continue;
          outer;
        }
      }
      (this.items = Arrays.copyOf(this.items, (this.items.length + 1)));
      (this.items[(this.items.length - 1)] = item);
    }
    (this.kills += record.kills);
  }

}

