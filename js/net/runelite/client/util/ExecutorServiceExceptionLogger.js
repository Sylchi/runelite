import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { CallableExceptionLogger } from './CallableExceptionLogger.js';
import { RunnableExceptionLogger } from './RunnableExceptionLogger.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { Runnable } from '../../../../../tools/runtime/java/lang/Runnable.js';

export class ExecutorServiceExceptionLogger {
  service;

  static __clinitDone = false;
  static __clinit() {
    if (ExecutorServiceExceptionLogger.__clinitDone) return;
    ExecutorServiceExceptionLogger.__clinitDone = true;
  }

  static monitor(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Runnable) return ExecutorServiceExceptionLogger.monitor$1(...__args);
      return ExecutorServiceExceptionLogger.monitor$1(...__args);
    }
  }

  static monitor$1(command) {
    ExecutorServiceExceptionLogger.__clinit();
    return RunnableExceptionLogger.wrap(command);
  }

  static monitor$1(command) {
    ExecutorServiceExceptionLogger.__clinit();
    return CallableExceptionLogger.wrap(command);
  }

  submit(...__args) {
    if (__args.length === 1) {
      return this.submit$1(...__args);
      if (__args[0] instanceof Runnable) return this.submit$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof Runnable) return this.submit$2(...__args);
    }
  }

  submit$1(task) {
    return this.service.submit(ExecutorServiceExceptionLogger.monitor(task));
  }

  submit$2(task, result) {
    return this.service.submit(ExecutorServiceExceptionLogger.monitor(task), result);
  }

  submit$1(task) {
    return this.service.submit(ExecutorServiceExceptionLogger.monitor(task));
  }

  execute(command) {
    this.service.execute(ExecutorServiceExceptionLogger.monitor(command));
  }

  scheduleAtFixedRate(command, initialDelay, period, unit) {
    return this.service.scheduleAtFixedRate(ExecutorServiceExceptionLogger.monitor(command), initialDelay, period, unit);
  }

  scheduleWithFixedDelay(command, initialDelay, delay, unit) {
    return this.service.scheduleWithFixedDelay(ExecutorServiceExceptionLogger.monitor(command), initialDelay, delay, unit);
  }

  shutdown() {
    this.service.shutdown();
  }

  shutdownNow() {
    return this.service.shutdownNow();
  }

  isShutdown() {
    return this.service.isShutdown();
  }

  isTerminated() {
    return this.service.isTerminated();
  }

  awaitTermination(timeout, unit) {
    return this.service.awaitTermination(timeout, unit);
  }

  invokeAll(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Collection) return this.invokeAll$1(...__args);
    }
    if (__args.length === 3) {
      if (__args[0] instanceof Collection && typeof __args[1] === 'number') return this.invokeAll$3(...__args);
    }
  }

  invokeAll$1(tasks) {
    return this.service.invokeAll(tasks);
  }

  invokeAll$3(tasks, timeout, unit) {
    return this.service.invokeAll(tasks, timeout, unit);
  }

  invokeAny(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Collection) return this.invokeAny$1(...__args);
    }
    if (__args.length === 3) {
      if (__args[0] instanceof Collection && typeof __args[1] === 'number') return this.invokeAny$3(...__args);
    }
  }

  invokeAny$1(tasks) {
    return this.service.invokeAny(tasks);
  }

  invokeAny$3(tasks, timeout, unit) {
    return this.service.invokeAny(tasks, timeout, unit);
  }

  schedule(...__args) {
    if (__args.length === 3) {
      if (__args[0] instanceof Runnable && typeof __args[1] === 'number') return this.schedule$3(...__args);
      if (typeof __args[1] === 'number') return this.schedule$3(...__args);
    }
  }

  schedule$3(command, delay, unit) {
    return this.service.schedule(command, delay, unit);
  }

  schedule$3(callable, delay, unit) {
    return this.service.schedule(callable, delay, unit);
  }

}

