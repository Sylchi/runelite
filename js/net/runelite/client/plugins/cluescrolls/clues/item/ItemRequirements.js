import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { AllRequirementsCollection } from './AllRequirementsCollection.js';
import { AnyRequirementCollection } from './AnyRequirementCollection.js';
import { MultipleOfItemRequirement } from './MultipleOfItemRequirement.js';
import { RangeItemRequirement } from './RangeItemRequirement.js';
import { SingleItemRequirement } from './SingleItemRequirement.js';
import { SlotLimitationRequirement } from './SlotLimitationRequirement.js';
import { EquipmentInventorySlot } from '../../../../../api/EquipmentInventorySlot.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';
import { ItemRequirement } from './ItemRequirement.js';

export class ItemRequirements {
  static __clinitDone = false;
  static __clinit() {
    if (ItemRequirements.__clinitDone) return;
    ItemRequirements.__clinitDone = true;
  }

  static item(itemId) {
    ItemRequirements.__clinit();
    return new SingleItemRequirement(itemId);
  }

  static range(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return ItemRequirements.range$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'number' && typeof __args[2] === 'number') return ItemRequirements.range$3(...__args);
    }
  }

  static range$2(startItemId, endItemId) {
    ItemRequirements.__clinit();
    return ItemRequirements.range(null, startItemId, endItemId);
  }

  static range$3(name, startItemId, endItemId) {
    ItemRequirements.__clinit();
    return new RangeItemRequirement(name, startItemId, endItemId);
  }

  static any(name, requirements) {
    ItemRequirements.__clinit();
    return new AnyRequirementCollection(name, requirements);
  }

  static all(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof ItemRequirement) return ItemRequirements.all$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && __args[1] instanceof ItemRequirement) return ItemRequirements.all$2(...__args);
    }
  }

  static all$1(requirements) {
    ItemRequirements.__clinit();
    return new AllRequirementsCollection(requirements);
  }

  static all$2(name, requirements) {
    ItemRequirements.__clinit();
    return new AllRequirementsCollection(name, requirements);
  }

  static emptySlot(description, slots) {
    ItemRequirements.__clinit();
    return new SlotLimitationRequirement(description, slots);
  }

  static xOfItem(itemId, quantity) {
    ItemRequirements.__clinit();
    return new MultipleOfItemRequirement(itemId, quantity);
  }

}

export const item = ItemRequirements.item;
export const all = ItemRequirements.all;
export const any = ItemRequirements.any;
export const emptySlot = ItemRequirements.emptySlot;
export const range = ItemRequirements.range;
export const xOfItem = ItemRequirements.xOfItem;

