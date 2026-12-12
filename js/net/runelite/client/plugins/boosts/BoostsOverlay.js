import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Skill } from '../../../api/Skill.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BoostsConfig } from './BoostsConfig.js';
import { BoostsPlugin } from './BoostsPlugin.js';

export class BoostsOverlay extends OverlayPanel {
  client;
  config;
  plugin;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "BoostsConfig", ctor: () => BoostsConfig }, { type: "BoostsPlugin", ctor: () => BoostsPlugin }],
  };

  constructor(client, config, plugin) {
    super(this.plugin);
    (this.plugin = plugin);
    (this.client = client);
    (this.config = config);
    setPosition(OverlayPosition.TOP_LEFT);
    setPriority(PRIORITY_MED);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BoostsOverlay.__clinitDone) return;
    BoostsOverlay.__clinitDone = true;
  }

  render(graphics) {
    let boostedSkills = this.plugin.getSkillsToDisplay();
    if ((!this.config.displayPanel()))
    {
      return null;
    }
    let nextChange = this.plugin.getChangeDownTicks();
    if ((nextChange != (-1)))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Next + restore in").right(String.valueOf(this.plugin.getChangeTime(nextChange))).build());
    }
    (nextChange = this.plugin.getChangeUpTicks());
    if ((nextChange != (-1)))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Next - restore in").right(String.valueOf(this.plugin.getChangeTime(nextChange))).build());
    }
    for (const skill of boostedSkills)
    {
      let boosted = this.client.getBoostedSkillLevel(skill);
      let base = this.client.getRealSkillLevel(skill);
      let boost = (boosted - base);
      let strColor = this.getTextColor(boost);
      let str;
      if (this.config.useRelativeBoost())
      {
        (str = String.valueOf(boost));
        if ((boost > 0))
        {
          (str = ("+" + str));
        }
      }
      else
      {
        (str = ColorUtil.prependColorTag(Integer.toString(boosted), strColor));
        ColorUtil.prependColorTag(("/" + base), Color.WHITE);
      }
      panelComponent.getChildren().add(LineComponent.builder().left(skill.getName()).right(str).rightColor(strColor).build());
    }
    return super.render(graphics);
  }

  getTextColor(boost) {
    if ((boost < 0))
    {
      return new Color(238, 51, 51);
    }
    return ((boost <= this.config.boostThreshold()) ? Color.YELLOW : Color.GREEN);
  }

}

