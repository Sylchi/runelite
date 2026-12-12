import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { ColorUtil } from '../util/ColorUtil.js';
import { Text } from '../util/Text.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../tools/runtime/java/lang/StringBuilder.js';
import { ChatColorType } from './ChatColorType.js';

export class ChatMessageBuilder {
  builder = new StringBuilder();

  static __clinitDone = false;
  static __clinit() {
    if (ChatMessageBuilder.__clinitDone) return;
    ChatMessageBuilder.__clinitDone = true;
  }

  append(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof ChatColorType) return this.append$1(...__args);
      if (typeof __args[0] === 'string') return this.append$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof Color && typeof __args[1] === 'string') return this.append$2(...__args);
    }
  }

  append$1(type) {
    this.builder.append("<col").append(type.name()).append(62);
    return this;
  }

  append$2(color, message) {
    this.builder.append(ColorUtil.wrapWithColorTag(message, color));
    return this;
  }

  append$1(message) {
    this.builder.append(Text.escapeJagex(message));
    return this;
  }

  img(imageId) {
    this.builder.append("<img=").append(imageId).append(62);
    return this;
  }

  build() {
    return this.builder.toString();
  }

}

