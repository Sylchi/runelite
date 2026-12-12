import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { BufferProvider } from './BufferProvider.js';

export class MainBufferProvider extends BufferProvider {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MainBufferProvider.__clinitDone) return;
    MainBufferProvider.__clinitDone = true;
  }

  getImage() {
  }

}

