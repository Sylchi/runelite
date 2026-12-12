import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { EnumID } from './EnumID.js';
import { FontID } from './FontID.js';
import { GraphicID } from './GraphicID.js';
import { HitsplatID } from './HitsplatID.js';
import { KeyCode } from './KeyCode.js';
import { ParamID } from './ParamID.js';
import { ScriptID } from './ScriptID.js';
import { SettingID } from './SettingID.js';
import { SkullIcon } from './SkullIcon.js';
import { SoundEffectID } from './SoundEffectID.js';
import { SpriteID } from './SpriteID.js';
import { StructID } from './StructID.js';
import { VarClientInt } from './VarClientInt.js';
import { VarClientStr } from './VarClientStr.js';
import { VarPlayer } from './VarPlayer.js';
import { Varbits } from './Varbits.js';
import { HashSet } from '../../../../tools/runtime/java/util/HashSet.js';
import { ClanID } from './clan/ClanID.js';
import { fail } from '../../../../tools/runtime/org/junit/Assert.js';
import { Class } from '../../../../tools/runtime/java/lang/Class.js';

export class DistinctIdTest {
  static __clinitDone = false;
  static __clinit() {
    if (DistinctIdTest.__clinitDone) return;
    DistinctIdTest.__clinitDone = true;
  }

  testUnique() {
    this.duplicateCheck((ClanID).class, (EnumID).class, (FontID).class, (GraphicID).class, (HitsplatID).class, (KeyCode).class, (ParamID).class, (ScriptID).class, (SettingID).class, (SkullIcon).class, (SoundEffectID).class, (SpriteID).class, (StructID).class, (VarClientInt).class, (VarClientStr).class, (VarPlayer).class, (Varbits).class);
  }

  duplicateCheck(classes) {
    for (const clazz of classes)
    {
      let seen = new HashSet();
      for (const f of clazz.getDeclaredFields())
      {
        if ((!seen.add(f.getInt(null))))
        {
          fail(((("field with duplicate value: " + clazz.getSimpleName()) + ".") + f.getName()));
        }
      }
    }
  }

}

