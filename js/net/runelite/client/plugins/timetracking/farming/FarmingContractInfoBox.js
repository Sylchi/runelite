import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { Plugin } from '../../Plugin.js';
import { SummaryState } from '../SummaryState.js';
import { TabContentPanel } from '../TabContentPanel.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { ColorScheme } from '../../../ui/ColorScheme.js';
import { InfoBox } from '../../../ui/overlay/infobox/InfoBox.js';
import { ColorUtil } from '../../../util/ColorUtil.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { CropState } from './CropState.js';
import { FarmingContractManager } from './FarmingContractManager.js';
import { Produce } from './Produce.js';

export class FarmingContractInfoBox extends InfoBox {
  contract;
  manager;
  config;

  static __fieldAnns = {
    contract: { type: "Produce", anns: ["Getter"], ctor: () => Produce },
  };

  static __ctorParams = {
    5: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "Plugin", ctor: () => Plugin }, { type: "Produce", ctor: () => Produce }, { type: "TimeTrackingConfig" }, { type: "FarmingContractManager", ctor: () => FarmingContractManager }],
  };

  constructor(image, plugin, contract, config, manager) {
    super(image, plugin);
    (this.contract = contract);
    (this.config = config);
    (this.manager = manager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FarmingContractInfoBox.__clinitDone) return;
    FarmingContractInfoBox.__clinitDone = true;
  }

  getText() {
    return null;
  }

  getTextColor() {
    return null;
  }

  getTooltip() {
    let summary = this.manager.getSummary();
    let contractColor;
    let contractDescription;
    switch (summary) {
      case (typeof COMPLETED === 'undefined' ? null : COMPLETED):
      case (typeof OCCUPIED === 'undefined' ? null : OCCUPIED):
      case (typeof IN_PROGRESS === 'undefined' ? null : IN_PROGRESS):
      case (typeof EMPTY === 'undefined' ? null : EMPTY):
      case (typeof UNKNOWN === 'undefined' ? null : UNKNOWN):
      default:
    }
    let sb = new StringBuilder();
    sb.append(ColorUtil.wrapWithColorTag("Farming Contract", Color.WHITE));
    sb.append("</br>");
    sb.append(ColorUtil.wrapWithColorTag(this.contract.getName(), contractColor));
    if ((contractDescription != null))
    {
      sb.append("</br>");
      sb.append(ColorUtil.wrapWithColorTag(contractDescription, contractColor));
    }
    return sb.toString();
  }

  render() {
    return this.config.farmingContractInfoBox();
  }

}

