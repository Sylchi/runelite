import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ChatColorConfig } from './ChatColorConfig.js';
import { HashSet } from '../../../../../tools/runtime/java/util/HashSet.js';
import { fail } from '../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ChatColorConfigTest {
  static __clinitDone = false;
  static __clinit() {
    if (ChatColorConfigTest.__clinitDone) return;
    ChatColorConfigTest.__clinitDone = true;
  }

  testUniqueKeys() {
    let configKeyNames = new HashSet();
    for (const method of (ChatColorConfig).class.getMethods())
    {
      let annotation = method.getAnnotation((ConfigItem).class);
      if ((annotation == null))
      {
        continue;
      }
      let configKeyName = annotation.keyName();
      if (configKeyNames.contains(configKeyName))
      {
        fail(((("keyName " + configKeyName) + " is duplicated in ") + (ChatColorConfig).class));
      }
      configKeyNames.add(configKeyName);
    }
  }

}

