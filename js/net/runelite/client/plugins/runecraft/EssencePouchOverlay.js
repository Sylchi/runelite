import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { WidgetItem } from '../../../api/widgets/WidgetItem.js';
import { WidgetItemOverlay } from '../../ui/overlay/WidgetItemOverlay.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { RunecraftConfig } from './RunecraftConfig.js';

export class EssencePouchOverlay extends WidgetItemOverlay {
  client;
  config;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "RunecraftConfig", ctor: () => RunecraftConfig }],
  };

  constructor(client, config) {
    super(...arguments);
    (this.client = client);
    (this.config = config);
    showOnInventory();
  }

  static __clinitDone = false;
  static __clinit() {
    if (EssencePouchOverlay.__clinitDone) return;
    EssencePouchOverlay.__clinitDone = true;
  }

  durabilityToEssence(remainingDurability) {
    return ((Math.ceil((0.4 * Math.pow(remainingDurability, 1.07)))) | 0);
  }

  renderItemOverlay(g, itemId, widgetItem) {
    let pouch;
    let degraded = false;
    switch (itemId) {
      case ItemID.RCU_POUCH_SMALL:
      case ItemID.RCU_POUCH_MEDIUM_DEGRADE:
      case ItemID.RCU_POUCH_MEDIUM:
      case ItemID.RCU_POUCH_LARGE_DEGRADE:
      case ItemID.RCU_POUCH_LARGE:
      case ItemID.RCU_POUCH_GIANT_DEGRADE:
      case ItemID.RCU_POUCH_GIANT:
      case ItemID.RCU_POUCH_COLOSSAL_DEGRADE:
      case ItemID.RCU_POUCH_COLOSSAL:
      default:
    }
    let pt = widgetItem.getCanvasLocation();
    if (this.config.showPouch())
    {
      let limit = pouch.maxAmount(this.client);
      let amount = pouch.getAmount(this.client);
      if (((amount != 0) && (amount != limit)))
      {
        g.setColor(Color.YELLOW);
      }
      else
      {
        g.setColor(Color.CYAN);
      }
      g.drawString(("" + amount), pt.getX(), (pt.getY() + 15));
    }
    if (((pouch.getDegradation != null) && this.config.pouchDegrade()))
    {
      let breakpoint = pouch.nextDegradationBreakpoint(this.client);
      let remDura = (breakpoint - pouch.getDegradation(this.client));
      let remEss = ((pouch == EssPouch.COLOSSAL) ? remDura : this.durabilityToEssence(remDura));
      let limit = pouch.maxAmount(this.client);
      let remFills = (Math.trunc(((remEss + limit) - 1) / limit));
      if (degraded)
      {
        g.setColor(Color.RED);
      }
      else
      if ((remFills <= 1))
      {
        g.setColor(Color.YELLOW);
      }
      else
      {
        g.setColor(Color.CYAN);
      }
      g.drawString(("" + remFills), pt.getX(), (pt.getY() + 30));
    }
  }

}


export class EssPouch {
  static SMALL = Object.assign(new EssPouch(), { __enumName: "SMALL" });
  static MEDIUM = Object.assign(new EssPouch(), { __enumName: "MEDIUM" });
  static LARGE = Object.assign(new EssPouch(), { __enumName: "LARGE" });
  static GIANT = Object.assign(new EssPouch(), { __enumName: "GIANT" });
  static COLOSSAL = Object.assign(new EssPouch(), { __enumName: "COLOSSAL" });
  name() { return this.__enumName; }
  static values() { return [EssPouch.SMALL, EssPouch.MEDIUM, EssPouch.LARGE, EssPouch.GIANT, EssPouch.COLOSSAL]; }

  amountVarb = 0;
  getDegradation;
  degradationLevels = 0;
  maxFill = 0;

  static __fieldAnns = {
    amountVarb: { type: "int", anns: ["Varbit"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (EssPouch.__clinitDone) return;
    EssPouch.__clinitDone = true;
  }

  scaleLimit(client, limit) {
    return limit;
  }

  maxAmount(client) {
    let deg = this.getDegradation(client);
    let limit = this.maxFill;
    for (let i = 0; (i < this.degradationLevels.length); (i += 2))
    {
      if ((deg >= this.degradationLevels[i]))
      {
        (limit = this.degradationLevels[(i + 1)]);
        break;
      }
    }
    if ((limit > 0))
    {
      (limit = this.scaleLimit(client, limit));
    }
    return limit;
  }

  nextDegradationBreakpoint(client) {
    let deg = this.getDegradation.applyAsInt(client);
    for (let i = (this.degradationLevels.length - 2); (i >= 0); (i -= 2))
    {
      if ((deg < this.degradationLevels[i]))
      {
        return this.degradationLevels[i];
      }
    }
    return deg;
  }

  getDegradation(client) {
    if ((this.getDegradation == null))
    {
      return 0;
    }
    return this.getDegradation.applyAsInt(client);
  }

  getAmount(client) {
    return client.getVarbitValue(this.amountVarb);
  }

}

