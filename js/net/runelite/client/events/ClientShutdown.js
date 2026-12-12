import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Duration } from '../../../../../tools/runtime/java/time/Duration.js';
import { ConcurrentLinkedQueue } from '../../../../../tools/runtime/java/util/concurrent/ConcurrentLinkedQueue.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';

export class ClientShutdown {
  tasks = new ConcurrentLinkedQueue();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (ClientShutdown.__clinitDone) return;
    ClientShutdown.__clinitDone = true;
  }

  waitFor(future) {
    this.tasks.add(future);
  }

  waitForAllConsumers(totalTimeout) {
    let deadline = (System.nanoTime() + totalTimeout.toNanos());
    for (let task = undefined; ((task = this.tasks.poll()) != null); )
    {
      let timeout = (deadline - System.nanoTime());
      if ((timeout < 0))
      {
        ClientShutdown.log.warn("Timed out waiting for task completion");
        return;
      }
      try {
        task.get_(timeout, TimeUnit.NANOSECONDS);
      }
      catch (d) {
        if (d instanceof ThreadDeath)
        {
          throw d;
        }
        else if (d instanceof Throwable)
        {
          const t = d;
          ClientShutdown.log.warn("Error during shutdown: ", t);
        }
        else throw d;
      }
    }
  }

}

