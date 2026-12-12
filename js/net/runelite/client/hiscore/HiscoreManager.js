import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { HiscoreLoader } from './HiscoreLoader.js';
import { HiscoreResult } from './HiscoreResult.js';
import { CacheBuilder } from '../../../../../tools/runtime/com/google/common/cache/CacheBuilder.js';
import { ImmutableMap } from '../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { HiscoreClient } from './HiscoreClient.js';
import { HiscoreEndpoint } from './HiscoreEndpoint.js';

export class HiscoreManager {
  static __f_EMPTY_done = false;
  static get EMPTY() {
    if (!HiscoreManager.__f_EMPTY_done) { HiscoreManager.__f_EMPTY_done = true; HiscoreManager.__f_EMPTY = new HiscoreResult(null, ImmutableMap.of_()); }
    return HiscoreManager.__f_EMPTY;
  }
  static set EMPTY(v) { HiscoreManager.__f_EMPTY = v; HiscoreManager.__f_EMPTY_done = true; }
  static __f_NONE_done = false;
  static get NONE() {
    if (!HiscoreManager.__f_NONE_done) { HiscoreManager.__f_NONE_done = true; HiscoreManager.__f_NONE = new HiscoreResult(null, ImmutableMap.of_()); }
    return HiscoreManager.__f_NONE;
  }
  static set NONE(v) { HiscoreManager.__f_NONE = v; HiscoreManager.__f_NONE_done = true; }
  hiscoreCache;
  hiscoreClient;

  static __ctorParams = {
    2: [{ type: "ScheduledExecutorService" }, { type: "HiscoreClient", ctor: () => HiscoreClient }],
  };

  constructor(executor, hiscoreClient) {
    (this.hiscoreClient = hiscoreClient);
    (this.hiscoreCache = CacheBuilder.newBuilder().maximumSize(128).expireAfterWrite(1, TimeUnit.HOURS).build(new HiscoreLoader(executor, hiscoreClient)));
  }

  static __clinitDone = false;
  static __clinit() {
    if (HiscoreManager.__clinitDone) return;
    HiscoreManager.__clinitDone = true;
  }

  lookup(username, endpoint) {
    let hiscoreKey = new HiscoreKey(username, endpoint);
    let hiscoreResult = this.hiscoreCache.getIfPresent(hiscoreKey);
    if (((hiscoreResult != null) && (hiscoreResult != HiscoreManager.EMPTY)))
    {
      return ((hiscoreResult == HiscoreManager.NONE) ? null : hiscoreResult);
    }
    (hiscoreResult = this.hiscoreClient.lookup(username, endpoint));
    if ((hiscoreResult == null))
    {
      this.hiscoreCache.put(hiscoreKey, HiscoreManager.NONE);
      return null;
    }
    this.hiscoreCache.put(hiscoreKey, hiscoreResult);
    return hiscoreResult;
  }

  lookupAsync(username, endpoint) {
    let hiscoreKey = new HiscoreKey(username, endpoint);
    let hiscoreResult = this.hiscoreCache.getIfPresent(hiscoreKey);
    if (((hiscoreResult != null) && (hiscoreResult != HiscoreManager.EMPTY)))
    {
      return ((hiscoreResult == HiscoreManager.NONE) ? null : hiscoreResult);
    }
    this.hiscoreCache.refresh(hiscoreKey);
    return null;
  }

}


export class HiscoreKey {
  username;
  type;

  static __clinitDone = false;
  static __clinit() {
    if (HiscoreKey.__clinitDone) return;
    HiscoreKey.__clinitDone = true;
  }

}

export const EMPTY = HiscoreManager.EMPTY;
export const NONE = HiscoreManager.NONE;

