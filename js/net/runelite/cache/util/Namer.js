import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { HashSet } from '../../../../../tools/runtime/java/util/HashSet.js';
import { Character } from '../../../../../tools/runtime/java/lang/Character.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../tools/runtime/java/lang/StringBuilder.js';

export class Namer {
  used = new HashSet();

  static __clinitDone = false;
  static __clinit() {
    if (Namer.__clinitDone) return;
    Namer.__clinitDone = true;
  }

  name(name, id) {
    (name = Namer.sanitize(name));
    if ((name == null))
    {
      return null;
    }
    if (this.used.contains(name))
    {
      (name = ((name + "_") + id));
      (!this.used.contains(name));
    }
    this.used.add(name);
    return name;
  }

  static sanitize(in_) {
    Namer.__clinit();
    let s = Namer.removeTags(in_).toUpperCase().replace(32, 95).replaceAll("[^a-zA-Z0-9_]", "");
    if (__isEmpty(s))
    {
      return null;
    }
    if (Character.isDigit(s.charCodeAt(0)))
    {
      return ("_" + s);
    }
    else
    {
      return s;
    }
  }

  static removeTags(str) {
    Namer.__clinit();
    let builder = new StringBuilder(str.length);
    let inTag = false;
    for (let i = 0; (i < str.length); (i++))
    {
      let currentChar = str.charCodeAt(i);
      if ((currentChar == 60))
      {
        (inTag = true);
      }
      else
      if ((currentChar == 62))
      {
        (inTag = false);
      }
      else
      if ((!inTag))
      {
        builder.append(currentChar);
      }
    }
    return builder.toString();
  }

}

