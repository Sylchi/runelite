import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Timer } from '../../ui/overlay/infobox/Timer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BlastFurnacePlugin } from './BlastFurnacePlugin.js';

export class ForemanTimer extends Timer {
  static __f_TOOLTIP_TEXT_done = false;
  static get TOOLTIP_TEXT() {
    if (!ForemanTimer.__f_TOOLTIP_TEXT_done) { ForemanTimer.__f_TOOLTIP_TEXT_done = true; ForemanTimer.__f_TOOLTIP_TEXT = "Foreman Fee"; }
    return ForemanTimer.__f_TOOLTIP_TEXT;
  }
  static set TOOLTIP_TEXT(v) { ForemanTimer.__f_TOOLTIP_TEXT = v; ForemanTimer.__f_TOOLTIP_TEXT_done = true; }

  static __ctorParams = {
    2: [{ type: "BlastFurnacePlugin", ctor: () => BlastFurnacePlugin }, { type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(plugin, itemManager) {
    super(10, ChronoUnit.MINUTES, itemManager.getImage(ItemID.CERT_ARRAVSHIELD1), plugin);
    setTooltip(ForemanTimer.TOOLTIP_TEXT);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ForemanTimer.__clinitDone) return;
    ForemanTimer.__clinitDone = true;
  }

}

