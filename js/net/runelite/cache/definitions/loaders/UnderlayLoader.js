import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { UnderlayDefinition } from '../UnderlayDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { Logger } from '../../../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class UnderlayLoader {
  static __f_logger_done = false;
  static get logger() {
    if (!UnderlayLoader.__f_logger_done) { UnderlayLoader.__f_logger_done = true; UnderlayLoader.__f_logger = LoggerFactory.getLogger((UnderlayLoader).class); }
    return UnderlayLoader.__f_logger;
  }
  static set logger(v) { UnderlayLoader.__f_logger = v; UnderlayLoader.__f_logger_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (UnderlayLoader.__clinitDone) return;
    UnderlayLoader.__clinitDone = true;
  }

  load(id, b) {
    let def = new UnderlayDefinition();
    let is = new InputStream(b);
    def.setId(id);
    for (; ; )
    {
      let opcode = is.readUnsignedByte();
      if ((opcode == 0))
      {
        break;
      }
      if ((opcode == 1))
      {
        let color = is.readUnsigned24BitInt();
        def.setColor(color);
      }
    }
    def.calculateHsl();
    return def;
  }

}

