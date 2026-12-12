import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { InfoBox } from '../../ui/overlay/infobox/InfoBox.js';
import { InfoBoxPriority } from '../../ui/overlay/infobox/InfoBoxPriority.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BoostsConfig } from './BoostsConfig.js';
import { BoostsPlugin } from './BoostsPlugin.js';

export class StatChangeIndicator extends InfoBox {
  up;
  plugin;
  config;

  static __ctorParams = {
    4: [{ type: "boolean" }, { type: "BufferedImage", ctor: () => BufferedImage }, { type: "BoostsPlugin", ctor: () => BoostsPlugin }, { type: "BoostsConfig", ctor: () => BoostsConfig }],
  };

  constructor(up, image, plugin, config) {
    super(image, this.plugin);
    (this.up = up);
    (this.plugin = plugin);
    (this.config = config);
    setPriority(InfoBoxPriority.MED);
    setTooltip((up ? "Next debuff change" : "Next buff change"));
  }

  static __clinitDone = false;
  static __clinit() {
    if (StatChangeIndicator.__clinitDone) return;
    StatChangeIndicator.__clinitDone = true;
  }

  getText() {
    return String.format("%02d", this.plugin.getChangeTime((this.up ? this.plugin.getChangeUpTicks() : this.plugin.getChangeDownTicks())));
  }

  getTextColor() {
    return (((this.up ? this.plugin.getChangeUpTicks() : this.plugin.getChangeDownTicks()) < 10) ? Color.RED.brighter() : Color.WHITE);
  }

  render() {
    let time = (this.up ? this.plugin.getChangeUpTicks() : this.plugin.getChangeDownTicks());
    return ((time != (-1)) && this.config.displayInfoboxes());
  }

}

