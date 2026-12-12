import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { HashMap } from '../../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class Message {
  tags = new HashMap();
  source;
  command;
  arguments_;

  getTags() {
    return this.tags;
  }

  setTags(v) {
    this.tags = v;
  }

  getSource() {
    return this.source;
  }

  setSource(v) {
    this.source = v;
  }

  getCommand() {
    return this.command;
  }

  setCommand(v) {
    this.command = v;
  }

  getArguments() {
    return this.arguments_;
  }

  setArguments(v) {
    this.arguments_ = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Message.__clinitDone) return;
    Message.__clinitDone = true;
  }

  static parse(in_) {
    Message.__clinit();
    let message = new Message();
    if (in_.startsWith("@"))
    {
      let tags = in_.substring(1).split(";");
      for (const tag of tags)
      {
        let eq = tag.indexOf(61);
        if ((eq == (-1)))
        continue;
        let key = tag.substring(0, eq);
        let value_ = tag.substring((eq + 1)).replace("\\:", ";").replace("\\s", " ").replace("\\\\", "\\").replace("\\r", "\r").replace("\\n", "\n");
        message.tags.put(key, value_);
      }
      let sp = in_.indexOf(32);
      (in_ = in_.substring((sp + 1)));
    }
    if (in_.startsWith(":"))
    {
      let sp = in_.indexOf(32);
      (message.source = in_.substring(1, sp));
      (in_ = in_.substring((sp + 1)));
    }
    let sp = in_.indexOf(32);
    if ((sp == (-1)))
    {
      (message.command = in_);
      (message.arguments_ = new Array(0));
      return message;
    }
    (message.command = in_.substring(0, sp));
    let args = in_.substring((sp + 1));
    let argList = new ArrayList();
    do
    {
      let arg;
      if (args.startsWith(":"))
      {
        (arg = args.substring(1));
        (sp = (-1));
      }
      else
      {
        (sp = args.indexOf(32));
        (arg = ((sp == (-1)) ? args : args.substring(0, sp)));
      }
      (args = args.substring((sp + 1)));
      argList.add(arg);
    }
    while ((sp != (-1)));
    (message.arguments_ = argList.toArray(new Array(0)));
    return message;
  }

}

