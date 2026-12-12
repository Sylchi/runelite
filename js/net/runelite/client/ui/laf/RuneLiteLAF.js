import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FlatDarkLaf } from '../../../../../../tools/runtime/com/formdev/flatlaf/FlatDarkLaf.js';
import { FlatLaf } from '../../../../../../tools/runtime/com/formdev/flatlaf/FlatLaf.js';
import { FlatSystemProperties } from '../../../../../../tools/runtime/com/formdev/flatlaf/FlatSystemProperties.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { InputStream } from '../../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Properties } from '../../../../../../tools/runtime/java/util/Properties.js';
import { ColorScheme } from '../ColorScheme.js';
import { FontManager } from '../FontManager.js';
import { Class } from '../../../../../../tools/runtime/java/lang/Class.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class RuneLiteLAF extends FlatDarkLaf {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    let extras = new HashMap();
    let p = new Properties();
    for (const clazz of [(FlatLaf).class, (FlatDarkLaf).class, (RuneLiteLAF).class])
    {
      {
        const is = clazz.getResourceAsStream((("/" + clazz.getName().replace(46, 47)) + ".properties"));
        try {
          if ((is != null))
          {
            p.load(new InputStreamReader(is, StandardCharsets.UTF_8));
          }
        }
        finally
        {
          is.close();
        }
      }
    }
    for (const ent of p.entrySet())
    {
      let k = ent.getKey();
      let v = ent.getValue();
      if (((k.charCodeAt(0) == 91) && (!k.startsWith("[style]"))))
      {
        continue;
      }
      extras.put(k, v);
    }
    for (const f of (ColorScheme).class.getDeclaredFields())
    {
      if ((Modifier.isStatic(f.getModifiers()) && ((Color).class == f.getType())))
      {
        let name = f.getName();
        if (name.endsWith("_COLOR"))
        {
          (name = name.substring(0, (name.length - 6)));
        }
        let color = f.get_(null);
        extras.put(("@" + name), String.format("#%06x%02x", (color.getRGB() & 16777215), (color.getRGB() >>> 24)));
      }
    }
    setExtraDefaults(extras);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteLAF.__clinitDone) return;
    RuneLiteLAF.__clinitDone = true;
  }

  static setup() {
    RuneLiteLAF.__clinit();
    System.setProperty(FlatSystemProperties.UI_SCALE_ENABLED, "false");
    return RuneLiteLAF.setup(new RuneLiteLAF());
  }

  getLafClassesForDefaultsLoading() {
    return Collections.emptyList();
  }

  getName() {
    return "RuneLite";
  }

  getDescription() {
    return "RuneLite";
  }

  getDefaults() {
    let d = super.getDefaults();
    d.put("defaultFont", FontManager.getRunescapeFont());
    d.put(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_GASP);
    return d;
  }

}

