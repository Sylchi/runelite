import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { Skill } from '../../../api/Skill.js';
import { InfoBox } from '../../ui/overlay/infobox/InfoBox.js';
import { InfoBoxPriority } from '../../ui/overlay/infobox/InfoBoxPriority.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BoostsConfig } from './BoostsConfig.js';
import { BoostsPlugin } from './BoostsPlugin.js';

export class BoostIndicator extends InfoBox {
  plugin;
  config;
  client;
  skill;

  static __fieldAnns = {
    skill: { type: "Skill", anns: ["Getter"], ctor: () => Skill },
  };

  static __ctorParams = {
    5: [{ type: "Skill", ctor: () => Skill }, { type: "BufferedImage", ctor: () => BufferedImage }, { type: "BoostsPlugin", ctor: () => BoostsPlugin }, { type: "Client" }, { type: "BoostsConfig", ctor: () => BoostsConfig }],
  };

  constructor(skill, image, plugin, client, config) {
    super(image, this.plugin);
    (this.plugin = plugin);
    (this.config = config);
    (this.client = client);
    (this.skill = skill);
    setTooltip((skill.getName() + " boost"));
    setPriority(InfoBoxPriority.HIGH);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BoostIndicator.__clinitDone) return;
    BoostIndicator.__clinitDone = true;
  }

  getText() {
    if ((!this.config.useRelativeBoost()))
    {
      return String.valueOf(this.client.getBoostedSkillLevel(this.skill));
    }
    let boost = (this.client.getBoostedSkillLevel(this.skill) - this.client.getRealSkillLevel(this.skill));
    let text = String.valueOf(boost);
    if ((boost > 0))
    {
      (text = ("+" + text));
    }
    return text;
  }

  getTextColor() {
    let boosted = this.client.getBoostedSkillLevel(this.skill);
    let base = this.client.getRealSkillLevel(this.skill);
    if ((boosted < base))
    {
      return new Color(238, 51, 51);
    }
    return (((boosted - base) <= this.config.boostThreshold()) ? Color.YELLOW : Color.GREEN);
  }

  render() {
    return (this.plugin.getSkillsToDisplay().contains(getSkill()) && this.config.displayInfoboxes());
  }

  getName() {
    return ("Boost " + this.skill.getName());
  }

}

