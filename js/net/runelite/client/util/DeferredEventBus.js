import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ConcurrentLinkedQueue } from '../../../../../tools/runtime/java/util/concurrent/ConcurrentLinkedQueue.js';
import { EventBus } from '../eventbus/EventBus.js';

export class DeferredEventBus extends EventBus {
  eventBus;
  pendingEvents = new ConcurrentLinkedQueue();

  static __ctorParams = {
    1: [{ type: "EventBus", ctor: () => EventBus }],
  };

  constructor(eventBus) {
    super(...arguments);
    (this.eventBus = eventBus);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DeferredEventBus.__clinitDone) return;
    DeferredEventBus.__clinitDone = true;
  }

  register(object) {
    this.eventBus.register(object);
  }

  unregister(object) {
    this.eventBus.unregister(object);
  }

  post(object) {
    this.pendingEvents.add(object);
  }

  replay() {
    let size = this.pendingEvents.size();
    while (((size--) > 0))
    {
      let object = this.pendingEvents.poll();
      this.eventBus.post(object);
    }
  }

}

