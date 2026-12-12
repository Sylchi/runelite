import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WidgetInspector } from './WidgetInspector.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { Class } from '../../../../../../tools/runtime/java/lang/Class.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WidgetField {
  name;
  getter;
  setter;
  type;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    name: { type: "String", anns: ["Getter"], ctor: () => String },
  };

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "Function" }],
    4: [{ type: "String", ctor: () => String }, { type: "Function" }, { type: "BiConsumer" }, { type: "Class", ctor: () => Class }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && __args[3] instanceof Class) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(name, getter) {
    this.__ctor1(name, getter, null, null);
  }

  __ctor1(name, getter, setter, type) {
    (this.name = name);
    (this.getter = getter);
    (this.setter = setter);
    (this.type = type);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetField.__clinitDone) return;
    WidgetField.__clinitDone = true;
  }

  getValue(widget) {
    let value_ = this.getter.apply(widget);
    if ((((value_ instanceof Boolean) || (value_ instanceof Number)) || (value_ instanceof String)))
    {
      return value_;
    }
    if ((value_ instanceof Widget))
    {
      return WidgetInspector.getWidgetIdentifier(value_);
    }
    return MessageFormatter.format("{}", value_).getMessage();
  }

  setValue(widget, inValue) {
    let value_ = null;
    if (__eq("null", inValue))
    {
      (value_ = null);
    }
    if (this.type.isAssignableFrom(inValue.getClass()))
    {
      (value_ = inValue);
    }
    else
    if ((this.type == (Boolean).class))
    {
      (value_ = Boolean.valueOf(inValue));
    }
    else
    if ((this.type == (Integer).class))
    {
      (value_ = Integer.valueOf(inValue));
    }
    else
    {
      WidgetField.log.warn("Type {} is not supported for editing", this.type);
    }
    this.setter.accept(widget, value_);
  }

  isSettable() {
    return (this.setter != null);
  }

}

