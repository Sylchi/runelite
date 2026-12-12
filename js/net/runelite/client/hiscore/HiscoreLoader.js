import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { EMPTY } from './HiscoreManager.js';
import { NONE } from './HiscoreManager.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { HiscoreClient } from './HiscoreClient.js';
import { HiscoreEndpoint } from './HiscoreEndpoint.js';
import { HiscoreResult } from './HiscoreResult.js';

export class HiscoreLoader extends CacheLoader {
  executorService;
  hiscoreClient;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    2: [{ type: "ScheduledExecutorService" }, { type: "HiscoreClient", ctor: () => HiscoreClient }],
  };

  constructor(executor, client) {
    super(...arguments);
    (this.executorService = MoreExecutors.listeningDecorator(executor));
    (this.hiscoreClient = client);
  }

  static __clinitDone = false;
  static __clinit() {
    if (HiscoreLoader.__clinitDone) return;
    HiscoreLoader.__clinitDone = true;
  }

  load(hiscoreKey) {
    return EMPTY;
  }

  reload(hiscoreKey, oldValue) {
    HiscoreLoader.log.debug("Submitting hiscore lookup for {} type {}", hiscoreKey.getUsername(), hiscoreKey.getType());
    return this.executorService.submit(() => this.fetch(hiscoreKey));
  }

  fetch(hiscoreKey) {
    let username = hiscoreKey.getUsername();
    let endpoint = hiscoreKey.getType();
    try {
      let result = this.hiscoreClient.lookup(username, endpoint);
      if ((result == null))
      {
        return NONE;
      }
      return result;
    }
    catch (ex)
    {
      HiscoreLoader.log.warn("Unable to look up hiscore!", ex);
      return NONE;
    }
  }

}

