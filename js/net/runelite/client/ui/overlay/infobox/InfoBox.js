import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { InfoBoxPriority } from './InfoBoxPriority.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Plugin } from '../../../plugins/Plugin.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class InfoBox {
  plugin;
  image;
  scaledImage;
  priority;
  tooltip;
  menuEntries = new ArrayList();
  layer;

  static __fieldAnns = {
    plugin: { type: "Plugin", anns: ["Nonnull","Getter(AccessLevel.PACKAGE)"], ctor: () => Plugin },
    image: { type: "BufferedImage", anns: ["Getter","Setter"], ctor: () => BufferedImage },
    scaledImage: { type: "BufferedImage", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"], ctor: () => BufferedImage },
    priority: { type: "InfoBoxPriority", anns: ["Getter(AccessLevel.PACKAGE)","Setter"], ctor: () => InfoBoxPriority },
    tooltip: { type: "String", anns: ["Getter","Setter"], ctor: () => String },
    menuEntries: { type: "List", anns: ["Getter","Setter"], ctor: () => List },
  };

  static __ctorParams = {
    2: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "Plugin", ctor: () => Plugin }],
  };

  constructor(image, plugin) {
    (this.plugin = plugin);
    setImage(image);
    setPriority(InfoBoxPriority.NONE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (InfoBox.__clinitDone) return;
    InfoBox.__clinitDone = true;
  }

  getText() {
  }

  getTextColor() {
  }

  render() {
    return true;
  }

  cull() {
    return false;
  }

  getName() {
    return ((this.plugin.getClass().getSimpleName() + "_") + getClass().getSimpleName());
  }

}

