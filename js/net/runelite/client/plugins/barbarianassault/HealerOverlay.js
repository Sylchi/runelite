import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Role } from './Role.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BarbarianAssaultConfig } from './BarbarianAssaultConfig.js';
import { BarbarianAssaultPlugin } from './BarbarianAssaultPlugin.js';
import { Round } from './Round.js';

export class HealerOverlay extends Overlay {
  static __f_HP_HIGH_done = false;
  static get HP_HIGH() {
    if (!HealerOverlay.__f_HP_HIGH_done) { HealerOverlay.__f_HP_HIGH_done = true; HealerOverlay.__f_HP_HIGH = new Color(10, 146, 5, 125); }
    return HealerOverlay.__f_HP_HIGH;
  }
  static set HP_HIGH(v) { HealerOverlay.__f_HP_HIGH = v; HealerOverlay.__f_HP_HIGH_done = true; }
  static __f_HP_MID_done = false;
  static get HP_MID() {
    if (!HealerOverlay.__f_HP_MID_done) { HealerOverlay.__f_HP_MID_done = true; HealerOverlay.__f_HP_MID = new Color(146, 146, 0, 230); }
    return HealerOverlay.__f_HP_MID;
  }
  static set HP_MID(v) { HealerOverlay.__f_HP_MID = v; HealerOverlay.__f_HP_MID_done = true; }
  static __f_HP_LOW_done = false;
  static get HP_LOW() {
    if (!HealerOverlay.__f_HP_LOW_done) { HealerOverlay.__f_HP_LOW_done = true; HealerOverlay.__f_HP_LOW = new Color(225, 35, 0, 125); }
    return HealerOverlay.__f_HP_LOW;
  }
  static set HP_LOW(v) { HealerOverlay.__f_HP_LOW = v; HealerOverlay.__f_HP_LOW_done = true; }
  client;
  plugin;
  config;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "BarbarianAssaultPlugin", ctor: () => BarbarianAssaultPlugin }, { type: "BarbarianAssaultConfig", ctor: () => BarbarianAssaultConfig }],
  };

  constructor(client, plugin, config) {
    super(this.plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.UNDER_WIDGETS);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (HealerOverlay.__clinitDone) return;
    HealerOverlay.__clinitDone = true;
  }

  render(graphics) {
    let round = this.plugin.getCurrentRound();
    if ((round == null))
    {
      return null;
    }
    let role = round.getRoundRole();
    if ((this.config.showHealerBars() && (role == Role.HEALER)))
    {
      for (const teammate of HealerTeam.values())
      {
        let widget = this.client.getWidget(teammate.getTeammate());
        if ((widget == null))
        {
          continue;
        }
        let teammateHealth = widget.getText().split(" / ");
        let curHealth = Integer.parseInt(teammateHealth[0]);
        let maxHealth = Integer.parseInt(teammateHealth[1]);
        let width = teammate.getWidth();
        let hpRatio = (curHealth / maxHealth);
        let filledWidth = this.getBarWidth(hpRatio, width);
        let barColor = this.getBarColor(hpRatio);
        let offsetX = teammate.getOffsetX();
        let offsetY = teammate.getOffsetY();
        let x = (widget.getCanvasLocation().getX() - offsetX);
        let y = (widget.getCanvasLocation().getY() - offsetY);
        graphics.setColor(barColor);
        graphics.fillRect(x, y, filledWidth, 20);
      }
    }
    return null;
  }

  getBarWidth(ratio, size) {
    if ((ratio >= 1))
    {
      return size;
    }
    return ((Math.round((ratio * size))) | 0);
  }

  getBarColor(ratio) {
    if ((ratio <= 0.33))
    {
      return HealerOverlay.HP_LOW;
    }
    if ((ratio <= 0.66))
    {
      return HealerOverlay.HP_MID;
    }
    return HealerOverlay.HP_HIGH;
  }

}


export class HealerTeam {
  static TEAMMATE1 = Object.assign(new HealerTeam(), { __enumName: "TEAMMATE1" });
  static TEAMMATE2 = Object.assign(new HealerTeam(), { __enumName: "TEAMMATE2" });
  static TEAMMATE3 = Object.assign(new HealerTeam(), { __enumName: "TEAMMATE3" });
  static TEAMMATE4 = Object.assign(new HealerTeam(), { __enumName: "TEAMMATE4" });
  name() { return this.__enumName; }
  static values() { return [HealerTeam.TEAMMATE1, HealerTeam.TEAMMATE2, HealerTeam.TEAMMATE3, HealerTeam.TEAMMATE4]; }

  teammate = 0;
  offsetX = 0;
  offsetY = 0;
  width = 0;

  static __fieldAnns = {
    teammate: { type: "int", anns: ["Component"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (HealerTeam.__clinitDone) return;
    HealerTeam.__clinitDone = true;
  }

}

