import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Key } from '../../../../../tools/runtime/com/google/inject/Key.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { WeakHashMap } from '../../../../../tools/runtime/java/util/WeakHashMap.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ReflectUtil {
  static __f_annotationClasses_done = false;
  static get annotationClasses() {
    if (!ReflectUtil.__f_annotationClasses_done) { ReflectUtil.__f_annotationClasses_done = true; ReflectUtil.__f_annotationClasses = Collections.newSetFromMap(new WeakHashMap()); }
    return ReflectUtil.__f_annotationClasses;
  }
  static set annotationClasses(v) { ReflectUtil.__f_annotationClasses = v; ReflectUtil.__f_annotationClasses_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (ReflectUtil.__clinitDone) return;
    ReflectUtil.__clinitDone = true;
  }

  static privateLookupIn(clazz) {
    ReflectUtil.__clinit();
    try {
      let caller;
      if ((clazz.getClassLoader() instanceof PrivateLookupableClassLoader))
      {
        (caller = clazz.getClassLoader().getLookup());
      }
      else
      {
        (caller = MethodHandles.lookup());
      }
      return MethodHandles.privateLookupIn(clazz, caller);
    }
    catch (e)
    {
      throw new RuntimeException(e);
    }
  }

  static installLookupHelper(cl) {
    ReflectUtil.__clinit();
    let name = (PrivateLookupHelper).class.getName();
    {
      const in_ = (ReflectUtil).class.getResourceAsStream((("/" + name.replace(46, 47)) + ".class"));
      try {
        let classData = ByteStreams.toByteArray(in_);
        let clazz = cl.defineClass0(name, classData, 0, classData.length);
        clazz.getConstructor().newInstance();
      }
      catch (__e)
      {
        throw new RuntimeException("unable to install lookup helper", e);
      }
      finally
      {
        in_.close();
      }
    }
  }

  static queueInjectorAnnotationCacheInvalidation(injector) {
    ReflectUtil.__clinit();
    if ((ReflectUtil.annotationClasses == null))
    {
      return;
    }
    for (const key of injector.getAllBindings().keySet())
    {
      for (let clazz = key.getTypeLiteral().getRawType(); (clazz != null); (clazz = clazz.getSuperclass()))
      {
        ReflectUtil.annotationClasses.add(clazz);
      }
    }
  }

  static invalidateAnnotationCaches() {
    ReflectUtil.__clinit();
    try {
      for (const clazz of ReflectUtil.annotationClasses)
      {
        for (const method of clazz.getDeclaredMethods())
        {
          ReflectUtil.uncacheAnnotations(method, (Executable).class);
        }
        for (const field of clazz.getDeclaredFields())
        {
          ReflectUtil.uncacheAnnotations(field, (Field).class);
        }
        for (const constructor of clazz.getDeclaredConstructors())
        {
          ReflectUtil.uncacheAnnotations(constructor, (Executable).class);
        }
      }
    }
    catch (ex)
    {
      ReflectUtil.log.debug(null, ex);
    }
    finally
    {
      ReflectUtil.annotationClasses.clear();
      (ReflectUtil.annotationClasses = null);
    }
  }

  static uncacheAnnotations(object, declaredAnnotationsClazz) {
    ReflectUtil.__clinit();
    if ((object == null))
    {
      return;
    }
    let declaredAnnotations = declaredAnnotationsClazz.getDeclaredField("declaredAnnotations");
    declaredAnnotations.setAccessible(true);
    {
      let m = declaredAnnotations.get_(object);
      if (((m != null) && (m != Collections.emptyMap())))
      {
        declaredAnnotations.set_(object, null);
      }
    }
    let rootField = object.getClass().getDeclaredField("root");
    rootField.setAccessible(true);
    let root = rootField.get_(object);
    ReflectUtil.uncacheAnnotations(root, declaredAnnotationsClazz);
  }

}


export class PrivateLookupableClassLoader {
  static __clinitDone = false;
  static __clinit() {
    if (PrivateLookupableClassLoader.__clinitDone) return;
    PrivateLookupableClassLoader.__clinitDone = true;
  }

  defineClass0(name, b, off, len) {
  }

  getLookup() {
  }

  setLookup(lookup) {
  }

}


export class PrivateLookupHelper {
  static __clinitDone = false;
  static __clinit() {
    if (PrivateLookupHelper.__clinitDone) return;
    PrivateLookupHelper.__clinitDone = true;
    let pcl = (PrivateLookupHelper).class.getClassLoader();
    pcl.setLookup(MethodHandles.lookup());
  }

}

