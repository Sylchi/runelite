import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { OverlayDefinition } from '../OverlayDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { Logger } from '../../../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class OverlayLoader {
  static __f_logger_done = false;
  static get logger() {
    if (!OverlayLoader.__f_logger_done) { OverlayLoader.__f_logger_done = true; OverlayLoader.__f_logger = LoggerFactory.getLogger((OverlayLoader).class); }
    return OverlayLoader.__f_logger;
  }
  static set logger(v) { OverlayLoader.__f_logger = v; OverlayLoader.__f_logger_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayLoader.__clinitDone) return;
    OverlayLoader.__clinitDone = true;
  }

  load(id, b) {
    let def = new OverlayDefinition();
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
        def.setRgbColor(color);
      }
      else
      if ((opcode == 2))
      {
        let texture = is.readUnsignedByte();
        def.setTexture(texture);
      }
      else
      if ((opcode == 5))
      {
        def.setHideUnderlay(false);
      }
      else
      if ((opcode == 7))
      {
        let secondaryColor = is.readUnsigned24BitInt();
        def.setSecondaryRgbColor(secondaryColor);
      }
    }
    def.calculateHsl();
    return def;
  }

}

