import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ScheduledMethod } from './ScheduledMethod.js';
import { Duration } from '../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../tools/runtime/java/time/Instant.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { CopyOnWriteArrayList } from '../../../../../tools/runtime/java/util/concurrent/CopyOnWriteArrayList.js';
import { ReflectUtil } from '../util/ReflectUtil.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { Runnable } from '../../../../../tools/runtime/java/lang/Runnable.js';

export class Scheduler {
  scheduledMethods = new CopyOnWriteArrayList();
  executor;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    1: [{ type: "ScheduledExecutorService" }],
  };

  constructor(executor) {
    (this.executor = executor);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Scheduler.__clinitDone) return;
    Scheduler.__clinitDone = true;
  }

  register(object) {
    for (const method of object.getClass().getDeclaredMethods())
    {
      let schedule = method.getDeclaredAnnotation((Schedule).class);
      if ((schedule == null))
      {
        continue;
      }
      let runnable = null;
      try {
        let clazz = method.getDeclaringClass();
        let caller = ReflectUtil.privateLookupIn(clazz);
        let subscription = MethodType.methodType(method.getReturnType(), method.getParameterTypes());
        let target = caller.findVirtual(clazz, method.getName(), subscription);
        let site = LambdaMetafactory.metafactory(caller, "run", MethodType.methodType((Runnable).class, clazz), subscription, target, subscription);
        let factory = site.getTarget();
        (runnable = factory.bindTo(object).invokeExact());
      }
      catch (e)
      {
        Scheduler.log.warn("Unable to create lambda for method {}", method, e);
      }
      let scheduledMethod = new ScheduledMethod(schedule, method, object, runnable);
      Scheduler.log.debug("Scheduled task {}", scheduledMethod);
      this.scheduledMethods.add(scheduledMethod);
    }
  }

  unregister(object) {
    this.scheduledMethods.removeIf((scheduledMethod) => (scheduledMethod.getObject() == object));
  }

  tick() {
    let now = Instant.now();
    for (const scheduledMethod of this.scheduledMethods)
    {
      let last = scheduledMethod.getLast();
      let difference = Duration.between(last, now);
      let schedule = scheduledMethod.getSchedule();
      let timeSinceRun = Duration.of_(schedule.period(), schedule.unit());
      if ((__cmp(difference, timeSinceRun) > 0))
      {
        Scheduler.log.trace("Scheduled task triggered: {}", scheduledMethod);
        scheduledMethod.setLast(now);
        if (schedule.asynchronous())
        {
          this.executor.submit(() => this.run(scheduledMethod));
        }
        else
        {
          this.run(scheduledMethod);
        }
      }
    }
  }

  run(scheduledMethod) {
    try {
      let lambda = scheduledMethod.getLambda();
      if ((lambda != null))
      {
        lambda.run();
      }
      else
      {
        let method = scheduledMethod.getMethod();
        method.invoke(scheduledMethod.getObject());
      }
    }
    catch (__e) {
      if (true)
      {
        Scheduler.log.warn("error invoking scheduled task", ex);
      }
      else if (__e instanceof Exception)
      {
        const ex = __e;
        Scheduler.log.warn("error during scheduled task", ex);
      }
      else throw __e;
    }
  }

}

