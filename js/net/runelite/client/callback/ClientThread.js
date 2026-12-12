import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ConcurrentLinkedQueue } from '../../../../../tools/runtime/java/util/concurrent/ConcurrentLinkedQueue.js';
import { BooleanSupplier } from '../../../../../tools/runtime/java/util/function/BooleanSupplier.js';
import { Client } from '../../api/Client.js';
import { Runnable } from '../../../../../tools/runtime/java/lang/Runnable.js';

export class ClientThread {
  invokes = new ConcurrentLinkedQueue();
  invokesAtTickEnd = new ConcurrentLinkedQueue();
  client;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ClientThread.__clinitDone) return;
    ClientThread.__clinitDone = true;
  }

  invoke(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Runnable) return this.invoke$1(...__args);
      if (__args[0] instanceof BooleanSupplier) return this.invoke$1(...__args);
    }
    if (__args.length === 0) {
      return this.invoke$0(...__args);
    }
  }

  invoke$1(r) {
    this.invoke(() => {
      r.run();
      return true;
});
  }

  invoke$1(r) {
    if (this.client.isClientThread())
    {
      if ((!r.getAsBoolean()))
      {
        this.invokes.add(r);
      }
      return;
    }
    this.invokeLater(r);
  }

  invoke$0() {
    this.invokeList(this.invokes);
  }

  invokeLater(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Runnable) return this.invokeLater$1(...__args);
      if (__args[0] instanceof BooleanSupplier) return this.invokeLater$1(...__args);
    }
  }

  invokeLater$1(r) {
    this.invokeLater(() => {
      r.run();
      return true;
});
  }

  invokeLater$1(r) {
    this.invokes.add(r);
  }

  invokeAtTickEnd(r) {
    this.invokesAtTickEnd.add(() => {
      r.run();
      return true;
});
  }

  invokeTickEnd() {
    this.invokeList(this.invokesAtTickEnd);
  }

  invokeList(invokes) {
    this.client.isClientThread();
    let ir = invokes.iterator();
    while (ir.hasNext())
    {
      let r = ir.next();
      let remove = true;
      try {
        (remove = r.getAsBoolean());
      }
      catch (d) {
        if (d instanceof ThreadDeath)
        {
          throw d;
        }
        else if (d instanceof Throwable)
        {
          const e = d;
          ClientThread.log.error("Exception in invoke", e);
        }
        else throw d;
      }
      if (remove)
      {
        ir.remove();
      }
      else
      {
        ClientThread.log.trace("Deferring task {}", r);
      }
    }
  }

}

