import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Boss } from './Boss.js';
import { Constants } from '../../../api/Constants.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';

export class BossTimersPluginTest {
  static __clinitDone = false;
  static __clinit() {
    if (BossTimersPluginTest.__clinitDone) return;
    BossTimersPluginTest.__clinitDone = true;
  }

  testTimers() {
    for (const boss of Boss.values())
    {
      assertEquals(boss.name(), 0, (boss.getSpawnTime().toMillis() % Constants.GAME_TICK_LENGTH));
    }
  }

}

