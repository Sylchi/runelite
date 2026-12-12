import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Preconditions } from '../../../../../tools/runtime/com/google/common/base/Preconditions.js';
import { ImmutableMultimap } from '../../../../../tools/runtime/com/google/common/collect/ImmutableMultimap.js';
import { Comparator } from '../../../../../tools/runtime/java/util/Comparator.js';
import { ReflectUtil } from '../util/ReflectUtil.js';
import { MarkerFactory } from '../../../../../tools/runtime/org/slf4j/MarkerFactory.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class EventBus {
  static __f_DEDUPLICATE_done = false;
  static get DEDUPLICATE() {
    if (!EventBus.__f_DEDUPLICATE_done) { EventBus.__f_DEDUPLICATE_done = true; EventBus.__f_DEDUPLICATE = MarkerFactory.getMarker("DEDUPLICATE"); }
    return EventBus.__f_DEDUPLICATE;
  }
  static set DEDUPLICATE(v) { EventBus.__f_DEDUPLICATE = v; EventBus.__f_DEDUPLICATE_done = true; }
  exceptionHandler;
  subscribers = ImmutableMultimap.of_();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    subscribers: { type: "ImmutableMultimap", anns: ["Nonnull"], ctor: () => ImmutableMultimap },
  };

  static __ctorParams = {
    0: [],
  };

  __chain1(a0) {
    this.exceptionHandler = a0;
    if (typeof a0 === 'function') a0.test = a0;
  }

  constructor() {
    this.__chain1((e) => EventBus.log.warn(EventBus.DEDUPLICATE, "Uncaught exception in event subscriber", e));
  }

  static __clinitDone = false;
  static __clinit() {
    if (EventBus.__clinitDone) return;
    EventBus.__clinitDone = true;
  }

  register(...__args) {
    if (__args.length === 1) {
      return this.register$1(...__args);
    }
    if (__args.length === 3) {
      if (__args[0] instanceof Class && typeof __args[2] === 'number') return this.register$3(...__args);
    }
  }

  register$1(object) {
    let builder = ImmutableMultimap.builder();
    builder.putAll(this.subscribers);
    builder.orderValuesBy(Comparator.comparingDouble(__mref(Subscriber, "getPriority")).reversed().thenComparing((s) => s.object.getClass().getName()));
    for (let clazz = object.getClass(); (clazz != null); (clazz = clazz.getSuperclass()))
    {
      for (const method of clazz.getDeclaredMethods())
      {
        let sub = method.getAnnotation((Subscribe).class);
        if ((sub == null))
        {
          continue;
        }
        Preconditions.checkArgument((method.getReturnType() == Void.TYPE), (("@Subscribed method \"" + method) + "\" cannot return a value"));
        Preconditions.checkArgument((method.getParameterCount() == 1), (("@Subscribed method \"" + method) + "\" must take exactly 1 argument"));
        Preconditions.checkArgument((!Modifier.isStatic(method.getModifiers())), (("@Subscribed method \"" + method) + "\" cannot be static"));
        let parameterClazz = method.getParameterTypes()[0];
        Preconditions.checkArgument((!parameterClazz.isPrimitive()), (("@Subscribed method \"" + method) + "\" cannot subscribe to primitives"));
        Preconditions.checkArgument(((parameterClazz.getModifiers() & (Modifier.ABSTRACT | Modifier.INTERFACE)) == 0), (("@Subscribed method \"" + method) + "\" cannot subscribe to polymorphic classes"));
        for (let psc = parameterClazz.getSuperclass(); (psc != null); (psc = psc.getSuperclass()))
        {
          if (this.subscribers.containsKey(psc))
          {
            throw new IllegalArgumentException((((("@Subscribed method \"" + method) + "\" cannot subscribe to class which inherits from subscribed class \"") + psc) + "\""));
          }
        }
        let preferredName = ("on" + parameterClazz.getSimpleName());
        Preconditions.checkArgument(__eq(method.getName(), preferredName), ((("Subscribed method " + method) + " should be named ") + preferredName));
        method.setAccessible(true);
        let lambda = null;
        try {
          let caller = ReflectUtil.privateLookupIn(clazz);
          let subscription = MethodType.methodType((void_).class, parameterClazz);
          let target = caller.findVirtual(clazz, method.getName(), subscription);
          let site = LambdaMetafactory.metafactory(caller, "accept", MethodType.methodType((Consumer).class, clazz), subscription.changeParameterType(0, (Object).class), target, subscription);
          let factory = site.getTarget();
          (lambda = factory.bindTo(object).invokeExact());
        }
        catch (e)
        {
          EventBus.log.warn("Unable to create lambda for method {}", method, e);
        }
        let subscriber = new Subscriber(object, method, sub.priority(), lambda);
        builder.put(parameterClazz, subscriber);
        EventBus.log.debug("Registering {} - {}", parameterClazz, subscriber);
      }
    }
    (this.subscribers = builder.build());
  }

  register$3(clazz, subFn, priority) {
    let builder = ImmutableMultimap.builder();
    builder.putAll(this.subscribers);
    builder.orderValuesBy(Comparator.comparingDouble(__mref(Subscriber, "getPriority")).reversed().thenComparing((s) => s.object.getClass().getName()));
    let sub = new Subscriber(subFn, null, priority, subFn);
    builder.put(clazz, sub);
    (this.subscribers = builder.build());
    return sub;
  }

  unregister(...__args) {
    if (__args.length === 1) {
      return this.unregister$1(...__args);
      return this.unregister$1(...__args);
    }
  }

  unregister$1(object) {
    (this.subscribers = ImmutableMultimap.copyOf(Iterables.filter(this.subscribers.entries(), (e) => (e.getValue().getObject() != object))));
  }

  unregister$1(sub) {
    if ((sub == null))
    {
      return;
    }
    (this.subscribers = ImmutableMultimap.copyOf(Iterables.filter(this.subscribers.entries(), (e) => (sub != e.getValue()))));
  }

  post(event) {
    for (const subscriber of this.subscribers.get_(event.getClass()))
    {
      try {
        subscriber.invoke(event);
      }
      catch (e)
      {
        this.exceptionHandler.accept(e);
      }
    }
  }

}


export class Subscriber {
  object;
  method;
  priority;
  lambda;

  static __fieldAnns = {
    lambda: { type: "Consumer", anns: ["EqualsAndHashCode.Exclude"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (Subscriber.__clinitDone) return;
    Subscriber.__clinitDone = true;
  }

  invoke(arg) {
    if ((this.lambda != null))
    {
      this.lambda.accept(arg);
    }
    else
    {
      this.method.invoke(this.object, arg);
    }
  }

}

