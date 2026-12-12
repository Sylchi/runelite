import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { LinkedHashMap } from '../../../../../tools/runtime/java/util/LinkedHashMap.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { NullPointerException } from '../../../../../tools/runtime/java/lang/NullPointerException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class RuntimeTypeAdapterFactory {
  baseType;
  typeFieldName;
  labelToSubtype = new LinkedHashMap();
  subtypeToLabel = new LinkedHashMap();

  static __ctorParams = {
    2: [{ type: "Class", ctor: () => Class }, { type: "String", ctor: () => String }],
  };

  constructor(baseType, typeFieldName) {
    if (((typeFieldName == null) || (baseType == null)))
    {
      throw new NullPointerException();
    }
    (this.baseType = baseType);
    (this.typeFieldName = typeFieldName);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuntimeTypeAdapterFactory.__clinitDone) return;
    RuntimeTypeAdapterFactory.__clinitDone = true;
  }

  static of_(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof Class && typeof __args[1] === 'string') return RuntimeTypeAdapterFactory.of_$2(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof Class) return RuntimeTypeAdapterFactory.of_$1(...__args);
    }
  }

  static of_$2(baseType, typeFieldName) {
    RuntimeTypeAdapterFactory.__clinit();
    return new RuntimeTypeAdapterFactory(baseType, typeFieldName);
  }

  static of_$1(baseType) {
    RuntimeTypeAdapterFactory.__clinit();
    return new RuntimeTypeAdapterFactory(baseType, "type");
  }

  registerSubtype(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof Class && typeof __args[1] === 'string') return this.registerSubtype$2(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof Class) return this.registerSubtype$1(...__args);
    }
  }

  registerSubtype$2(type, label) {
    if (((type == null) || (label == null)))
    {
      throw new NullPointerException();
    }
    if ((this.subtypeToLabel.containsKey(type) || this.labelToSubtype.containsKey(label)))
    {
      throw new IllegalArgumentException("types and labels must be unique");
    }
    this.labelToSubtype.put(label, type);
    this.subtypeToLabel.put(type, label);
    return this;
  }

  registerSubtype$1(type) {
    return this.registerSubtype(type, type.getSimpleName());
  }

  create(gson, type) {
    if ((type.getRawType() != this.baseType))
    {
      return null;
    }
    let labelToDelegate = new LinkedHashMap();
    let subtypeToDelegate = new LinkedHashMap();
    for (const entry of this.labelToSubtype.entrySet())
    {
      let delegate = gson.getDelegateAdapter(this, TypeToken.get_(entry.getValue()));
      labelToDelegate.put(entry.getKey(), delegate);
      subtypeToDelegate.put(entry.getValue(), delegate);
    }
    return new (class extends TypeAdapter { read(in_) {
      let jsonElement = Streams.parse(in_);
      let labelJsonElement = jsonElement.getAsJsonObject().remove(this.typeFieldName);
      if ((labelJsonElement == null))
      {
        throw new JsonParseException(((("cannot deserialize " + this.baseType) + " because it does not define a field named ") + this.typeFieldName));
      }
      let label = labelJsonElement.getAsString();
      let delegate = labelToDelegate.get_(label);
      if ((delegate == null))
      {
        throw new JsonParseException((((("cannot deserialize " + this.baseType) + " subtype named ") + label) + "; did you forget to register a subtype?"));
      }
      return delegate.fromJsonTree(jsonElement);
}
write(out, value_) {
      let srcType = value_.getClass();
      let label = this.subtypeToLabel.get_(srcType);
      let delegate = subtypeToDelegate.get_(srcType);
      if ((delegate == null))
      {
        throw new JsonParseException((("cannot serialize " + srcType.getName()) + "; did you forget to register a subtype?"));
      }
      let jsonObject = delegate.toJsonTree(value_).getAsJsonObject();
      if (jsonObject.has(this.typeFieldName))
      {
        throw new JsonParseException(((("cannot serialize " + srcType.getName()) + " because it already defines a field named ") + this.typeFieldName));
      }
      let clone = new JsonObject();
      clone.add(this.typeFieldName, new JsonPrimitive(label));
      for (const e of jsonObject.entrySet())
      {
        clone.add(e.getKey(), e.getValue());
      }
      Streams.write(clone, out);
}
 })().nullSafe();
  }

}

