import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class ItemEquipmentStats {
  slot = 0;
  isTwoHanded;
  astab = 0;
  aslash = 0;
  acrush = 0;
  amagic = 0;
  arange = 0;
  dstab = 0;
  dslash = 0;
  dcrush = 0;
  dmagic = 0;
  drange = 0;
  str = 0;
  rstr = 0;
  mdmg;
  prayer = 0;
  aspeed = 0;

  static __fieldAnns = {
    isTwoHanded: { type: "boolean", anns: ["SerializedName(is2h)"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ItemEquipmentStats.__clinitDone) return;
    ItemEquipmentStats.__clinitDone = true;
  }

  toHttpApiFormat() {
    return net.runelite.http.api.item.ItemEquipmentStats.builder().slot(this.slot).isTwoHanded(this.isTwoHanded).astab(this.astab).aslash(this.aslash).acrush(this.acrush).amagic(this.amagic).arange(this.arange).dstab(this.dstab).dslash(this.dslash).dcrush(this.dcrush).dmagic(this.dmagic).drange(this.drange).str(this.str).rstr(this.rstr).mdmg(((this.mdmg) | 0)).prayer(this.prayer).aspeed(this.aspeed).build();
  }

}

