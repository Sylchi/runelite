import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Client } from '../../../api/Client.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BarbarianAssaultConfig } from './BarbarianAssaultConfig.js';
import { BarbarianAssaultPlugin } from './BarbarianAssaultPlugin.js';
import { Role } from './Role.js';
import { Round } from './Round.js';

export class TimerOverlay extends Overlay {
  client;
  plugin;
  config;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "BarbarianAssaultPlugin", ctor: () => BarbarianAssaultPlugin }, { type: "BarbarianAssaultConfig", ctor: () => BarbarianAssaultConfig }],
  };

  constructor(client, plugin, config) {
    super(this.plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimerOverlay.__clinitDone) return;
    TimerOverlay.__clinitDone = true;
  }

  render(graphics) {
    let round = this.plugin.getCurrentRound();
    if ((round == null))
    {
      return null;
    }
    let role = round.getRoundRole();
    let roleText = this.client.getWidget(role.getRoleText());
    let roleSprite = this.client.getWidget(role.getRoleSprite());
    if (((this.config.showTimer() && (roleText != null)) && (roleSprite != null)))
    {
      roleText.setText(String.format("00:%02d", round.getTimeToChange()));
      let spriteBounds = roleSprite.getBounds();
      roleSprite.setHidden(true);
      graphics.drawImage(this.plugin.getClockImage(), spriteBounds.x, spriteBounds.y, null);
    }
    return null;
  }

}

