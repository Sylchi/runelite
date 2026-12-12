import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ItemLayer } from '../../../api/ItemLayer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class GroundItem {
  id = 0;
  itemId = 0;
  name;
  quantity = 0;
  itemLayer;
  haPrice = 0;
  gePrice;
  offset = 0;
  tradeable;
  ownership = 0;
  isPrivate;
  spawnTime;
  stackable;
  despawnTime;
  visibleTime;
  highlighted;
  hidden;
  color;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getQuantity() {
    return this.quantity;
  }

  setQuantity(v) {
    this.quantity = v;
  }

  getItemLayer() {
    return this.itemLayer;
  }

  setItemLayer(v) {
    this.itemLayer = v;
  }

  setHaPrice(v) {
    this.haPrice = v;
  }

  setGePrice(v) {
    this.gePrice = v;
  }

  getOffset() {
    return this.offset;
  }

  setOffset(v) {
    this.offset = v;
  }

  isTradeable() {
    return this.tradeable;
  }

  setTradeable(v) {
    this.tradeable = v;
  }

  getOwnership() {
    return this.ownership;
  }

  setOwnership(v) {
    this.ownership = v;
  }

  isIsPrivate() {
    return this.isPrivate;
  }

  setIsPrivate(v) {
    this.isPrivate = v;
  }

  getSpawnTime() {
    return this.spawnTime;
  }

  setSpawnTime(v) {
    this.spawnTime = v;
  }

  isStackable() {
    return this.stackable;
  }

  setStackable(v) {
    this.stackable = v;
  }

  getDespawnTime() {
    return this.despawnTime;
  }

  setDespawnTime(v) {
    this.despawnTime = v;
  }

  getVisibleTime() {
    return this.visibleTime;
  }

  setVisibleTime(v) {
    this.visibleTime = v;
  }

  isHighlighted() {
    return this.highlighted;
  }

  setHighlighted(v) {
    this.highlighted = v;
  }

  isHidden() {
    return this.hidden;
  }

  setHidden(v) {
    this.hidden = v;
  }

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  static __fieldAnns = {
    ownership: { type: "int", anns: ["MagicConstant(intValues={OWNERSHIP_NONE,OWNERSHIP_SELF,OWNERSHIP_OTHER,OWNERSHIP_GROUP})"] },
    spawnTime: { type: "Instant", anns: ["Nullable"], ctor: () => Instant },
  };

  static __clinitDone = false;
  static __clinit() {
    if (GroundItem.__clinitDone) return;
    GroundItem.__clinitDone = true;
  }

  getHaPrice() {
    return (this.haPrice * this.quantity);
  }

  getGePrice() {
    return (this.gePrice * this.quantity);
  }

  reset() {
    (this.highlighted = (this.hidden = false));
    (this.color = null);
  }

}

