import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemThreshold } from './ItemThreshold.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { WildcardMatcher } from '../../util/WildcardMatcher.js';
import { GroundItem } from './GroundItem.js';

export class ItemList {
  static __f_NONE_done = false;
  static get NONE() {
    if (!ItemList.__f_NONE_done) { ItemList.__f_NONE_done = true; ItemList.__f_NONE = 0; }
    return ItemList.__f_NONE;
  }
  static set NONE(v) { ItemList.__f_NONE = v; ItemList.__f_NONE_done = true; }
  static __f_WILDCARD_done = false;
  static get WILDCARD() {
    if (!ItemList.__f_WILDCARD_done) { ItemList.__f_WILDCARD_done = true; ItemList.__f_WILDCARD = 1; }
    return ItemList.__f_WILDCARD;
  }
  static set WILDCARD(v) { ItemList.__f_WILDCARD = v; ItemList.__f_WILDCARD_done = true; }
  static __f_EXACT_done = false;
  static get EXACT() {
    if (!ItemList.__f_EXACT_done) { ItemList.__f_EXACT_done = true; ItemList.__f_EXACT = 2; }
    return ItemList.__f_EXACT;
  }
  static set EXACT(v) { ItemList.__f_EXACT = v; ItemList.__f_EXACT_done = true; }
  items;

  static __ctorParams = {
    1: [{ type: "List", ctor: () => List }],
  };

  constructor(items) {
    (this.items = items.stream().map(__mref(ItemThreshold, "fromName")).filter(__mref(Objects, "nonNull")).collect(Collectors.toList()));
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemList.__clinitDone) return;
    ItemList.__clinitDone = true;
  }

  matches(item) {
    for (const it of this.items)
    {
      if ((((!it.isWildcard()) && __eqIgnoreCase(it.getName(), item.getName())) && it.quantityHolds(item.getQuantity())))
      {
        return ItemList.EXACT;
      }
    }
    for (const it of this.items)
    {
      if (((it.isWildcard() && WildcardMatcher.matches(it.getName(), item.getName())) && it.quantityHolds(item.getQuantity())))
      {
        return ItemList.WILDCARD;
      }
    }
    return ItemList.NONE;
  }

}

