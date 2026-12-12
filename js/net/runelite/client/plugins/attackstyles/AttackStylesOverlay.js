import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { TitleComponent } from '../../ui/overlay/components/TitleComponent.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { AttackStyle } from './AttackStyle.js';
import { AttackStylesConfig } from './AttackStylesConfig.js';
import { AttackStylesPlugin } from './AttackStylesPlugin.js';

export class AttackStylesOverlay extends OverlayPanel {
  plugin;
  config;

  static __ctorParams = {
    2: [{ type: "AttackStylesPlugin", ctor: () => AttackStylesPlugin }, { type: "AttackStylesConfig", ctor: () => AttackStylesConfig }],
  };

  constructor(plugin, config) {
    super(this.plugin);
    setPosition(OverlayPosition.ABOVE_CHATBOX_RIGHT);
    (this.plugin = plugin);
    (this.config = config);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Attack style overlay");
  }

  static __clinitDone = false;
  static __clinit() {
    if (AttackStylesOverlay.__clinitDone) return;
    AttackStylesOverlay.__clinitDone = true;
  }

  render(graphics) {
    let warnedSkillSelected = this.plugin.isWarnedSkillSelected();
    if ((warnedSkillSelected || this.config.alwaysShowStyle()))
    {
      let attackStyle = this.plugin.getAttackStyle();
      if ((attackStyle == null))
      {
        return null;
      }
      let attackStyleString = attackStyle.getName();
      panelComponent.getChildren().add(TitleComponent.builder().text(attackStyleString).color((warnedSkillSelected ? Color.RED : Color.WHITE)).build());
      panelComponent.setPreferredSize(new Dimension((graphics.getFontMetrics().stringWidth(attackStyleString) + 10), 0));
      return super.render(graphics);
    }
    return null;
  }

}

