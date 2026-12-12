import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { MarkerFactory } from '../../../../../tools/runtime/org/slf4j/MarkerFactory.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class DeduplicationFilter extends TurboFilter {
  static __f_deduplicateMarker_done = false;
  static get deduplicateMarker() {
    if (!DeduplicationFilter.__f_deduplicateMarker_done) { DeduplicationFilter.__f_deduplicateMarker_done = true; DeduplicationFilter.__f_deduplicateMarker = MarkerFactory.getMarker("DEDUPLICATE"); }
    return DeduplicationFilter.__f_deduplicateMarker;
  }
  static set deduplicateMarker(v) { DeduplicationFilter.__f_deduplicateMarker = v; DeduplicationFilter.__f_deduplicateMarker_done = true; }
  static __f_CACHE_SIZE_done = false;
  static get CACHE_SIZE() {
    if (!DeduplicationFilter.__f_CACHE_SIZE_done) { DeduplicationFilter.__f_CACHE_SIZE_done = true; DeduplicationFilter.__f_CACHE_SIZE = 8; }
    return DeduplicationFilter.__f_CACHE_SIZE;
  }
  static set CACHE_SIZE(v) { DeduplicationFilter.__f_CACHE_SIZE = v; DeduplicationFilter.__f_CACHE_SIZE_done = true; }
  static __f_DUPLICATE_LOG_COUNT_done = false;
  static get DUPLICATE_LOG_COUNT() {
    if (!DeduplicationFilter.__f_DUPLICATE_LOG_COUNT_done) { DeduplicationFilter.__f_DUPLICATE_LOG_COUNT_done = true; DeduplicationFilter.__f_DUPLICATE_LOG_COUNT = 1000; }
    return DeduplicationFilter.__f_DUPLICATE_LOG_COUNT;
  }
  static set DUPLICATE_LOG_COUNT(v) { DeduplicationFilter.__f_DUPLICATE_LOG_COUNT = v; DeduplicationFilter.__f_DUPLICATE_LOG_COUNT_done = true; }
  cache = new ConcurrentLinkedDeque();

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DeduplicationFilter.__clinitDone) return;
    DeduplicationFilter.__clinitDone = true;
  }

  stop() {
    this.cache.clear();
    super.stop();
  }

  decide(marker, logger, level, s, objects, throwable) {
    if ((((marker != DeduplicationFilter.deduplicateMarker) || logger.isDebugEnabled()) || (throwable == null)))
    {
      return FilterReply.NEUTRAL;
    }
    let logException = new LogException(s, throwable.getStackTrace());
    for (const e of this.cache)
    {
      if (__eq(logException, e))
      {
        if ((((e.count++) % DeduplicationFilter.DUPLICATE_LOG_COUNT) == 0))
        {
          logger.warn((("following log message logged " + DeduplicationFilter.DUPLICATE_LOG_COUNT) + " times!"));
          return FilterReply.NEUTRAL;
        }
        return FilterReply.DENY;
      }
    }
    {
      if ((this.cache.size() >= DeduplicationFilter.CACHE_SIZE))
      {
        this.cache.pop();
      }
      this.cache.push(logException);
    }
    return FilterReply.NEUTRAL;
  }

}


export class LogException {
  message;
  stackTraceElements;
  count = 0;

  static __clinitDone = false;
  static __clinit() {
    if (LogException.__clinitDone) return;
    LogException.__clinitDone = true;
  }

}

