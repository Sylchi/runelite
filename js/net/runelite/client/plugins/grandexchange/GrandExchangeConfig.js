import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GrandExchangeSearchMode } from './GrandExchangeSearchMode.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class GrandExchangeConfig extends Config {
  CONFIG_GROUP = "grandexchange";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangeConfig.__clinitDone) return;
    GrandExchangeConfig.__clinitDone = true;
  }

  quickLookup() {
    return true;
  }

  enableNotifications() {
    return Notification.ON;
  }

  notifyOnOfferComplete() {
    return Notification.OFF;
  }

  showActivelyTradedPrice() {
    return true;
  }

  enableGELimits() {
    return true;
  }

  enableGELimitReset() {
    return true;
  }

  showTotal() {
    return true;
  }

  showExact() {
    return false;
  }

  highlightSearchMatch() {
    return true;
  }

  geSearchMode() {
    return GrandExchangeSearchMode.DEFAULT;
  }

}

