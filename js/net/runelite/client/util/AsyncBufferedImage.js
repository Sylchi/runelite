import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../tools/runtime/javax/swing/JLabel.js';
import { ClientThread } from '../callback/ClientThread.js';
import { Runnable } from '../../../../../tools/runtime/java/lang/Runnable.js';

export class AsyncBufferedImage extends BufferedImage {
  clientThread;
  listeners = new ArrayList();
  loaded;

  static __ctorParams = {
    4: [{ type: "ClientThread", ctor: () => ClientThread }, { type: "int" }, { type: "int" }, { type: "int" }],
  };

  constructor(clientThread, width, height, imageType) {
    super(width, height, imageType);
    (this.clientThread = clientThread);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AsyncBufferedImage.__clinitDone) return;
    AsyncBufferedImage.__clinitDone = true;
  }

  loaded() {
    (this.loaded = true);
    for (const r of this.listeners)
    {
      r.run();
    }
    this.listeners.clear();
  }

  onLoaded(r) {
    if (this.loaded)
    {
      this.clientThread.invokeLater(r);
      return;
    }
    this.listeners.add(r);
  }

  addTo(...__args) {
    if (__args.length === 1) {
      return this.addTo$1(...__args);
      if (__args[0] instanceof JLabel) return this.addTo$1(...__args);
    }
  }

  addTo$1(c) {
    c.setIcon(this.makeIcon(c));
  }

  addTo$1(c) {
    c.setIcon(this.makeIcon(c));
  }

  makeIcon(c) {
    {
      if ((!this.loaded))
      {
        this.listeners.add(__mref(c, "repaint"));
      }
    }
    return new ImageIcon(this);
  }

}

