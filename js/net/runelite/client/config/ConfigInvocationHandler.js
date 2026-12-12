import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { CacheBuilder } from '../../../../../tools/runtime/com/google/common/cache/CacheBuilder.js';
import { Objects } from '../../../../../tools/runtime/java/util/Objects.js';
import { ReflectUtil } from '../util/ReflectUtil.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';
import { ConfigManager } from './ConfigManager.js';

export class ConfigInvocationHandler {
  static __f_NULL_done = false;
  static get NULL() {
    if (!ConfigInvocationHandler.__f_NULL_done) { ConfigInvocationHandler.__f_NULL_done = true; ConfigInvocationHandler.__f_NULL = new Object(); }
    return ConfigInvocationHandler.__f_NULL;
  }
  static set NULL(v) { ConfigInvocationHandler.__f_NULL = v; ConfigInvocationHandler.__f_NULL_done = true; }
  manager;
  cache = CacheBuilder.newBuilder().maximumSize(256).build();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    1: [{ type: "ConfigManager", ctor: () => ConfigManager }],
  };

  constructor(manager) {
    (this.manager = manager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ConfigInvocationHandler.__clinitDone) return;
    ConfigInvocationHandler.__clinitDone = true;
  }

  invoke(proxy, method, args) {
    if ((args == null))
    {
      let cachedValue = this.cache.getIfPresent(method);
      if ((cachedValue != null))
      {
        return ((cachedValue == ConfigInvocationHandler.NULL) ? null : cachedValue);
      }
    }
    let iface = proxy.getClass().getInterfaces()[0];
    if ((__eq("toString", method.getName()) && (args == null)))
    {
      return iface.getSimpleName();
    }
    if ((__eq("hashCode", method.getName()) && (args == null)))
    {
      return System.identityHashCode(proxy);
    }
    if (((__eq("equals", method.getName()) && (args != null)) && (args.length == 1)))
    {
      return (proxy == args[0]);
    }
    let group = iface.getAnnotation((ConfigGroup).class);
    let item = method.getAnnotation((ConfigItem).class);
    if ((group == null))
    {
      ConfigInvocationHandler.log.warn("Configuration proxy class {} has no @ConfigGroup!", proxy.getClass());
      return null;
    }
    if ((item == null))
    {
      ConfigInvocationHandler.log.warn("Configuration method {} has no @ConfigItem!", method);
      return null;
    }
    if ((args == null))
    {
      ConfigInvocationHandler.log.trace("cache miss (size: {}, group: {}, key: {})", this.cache.size(), group.value_(), item.keyName());
      let value_ = this.manager.getConfiguration(group.value_(), item.keyName());
      if ((value_ == null))
      {
        if (method.isDefault())
        {
          let defaultValue = ConfigInvocationHandler.callDefaultMethod(proxy, method, null);
          this.cache.put(method, ((defaultValue == null) ? ConfigInvocationHandler.NULL : defaultValue));
          return defaultValue;
        }
        this.cache.put(method, ConfigInvocationHandler.NULL);
        return null;
      }
      try {
        let objectValue = this.manager.stringToObject(value_, method.getGenericReturnType());
        this.cache.put(method, ((objectValue == null) ? ConfigInvocationHandler.NULL : objectValue));
        return objectValue;
      }
      catch (e)
      {
        ConfigInvocationHandler.log.warn("Unable to unmarshal {}.{} ", group.value_(), item.keyName(), e);
        if (method.isDefault())
        {
          return ConfigInvocationHandler.callDefaultMethod(proxy, method, null);
        }
        return null;
      }
    }
    else
    {
      if ((args.length != 1))
      {
        throw new RuntimeException("Invalid number of arguments to configuration method");
      }
      let newValue = args[0];
      let type = method.getParameterTypes()[0];
      let oldValue = this.manager.getConfiguration(group.value_(), item.keyName(), type);
      if (__eq(Objects, oldValue, newValue))
      {
        return null;
      }
      if (method.isDefault())
      {
        let defaultValue = ConfigInvocationHandler.callDefaultMethod(proxy, method, args);
        if (__eq(Objects, newValue, defaultValue))
        {
          this.manager.unsetConfiguration(group.value_(), item.keyName());
          return null;
        }
      }
      if ((newValue == null))
      {
        this.manager.unsetConfiguration(group.value_(), item.keyName());
      }
      else
      {
        let newValueStr = this.manager.objectToString(newValue);
        this.manager.setConfiguration(group.value_(), item.keyName(), newValueStr);
      }
      return null;
    }
  }

  static callDefaultMethod(proxy, method, args) {
    ConfigInvocationHandler.__clinit();
    let declaringClass = method.getDeclaringClass();
    return ReflectUtil.privateLookupIn(declaringClass).unreflectSpecial(method, declaringClass).bindTo(proxy).invokeWithArguments(args);
  }

  invalidate() {
    ConfigInvocationHandler.log.trace("cache invalidate");
    this.cache.invalidateAll();
  }

}

