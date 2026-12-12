import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { HealthbarOverride } from './HealthbarOverride.js';
import { assertNotNull } from '../../../../../../tools/runtime/org/junit/Assert.js';

export class HealthbarOverrideTest {
  static __clinitDone = false;
  static __clinit() {
    if (HealthbarOverrideTest.__clinitDone) return;
    HealthbarOverrideTest.__clinitDone = true;
  }

  testResources() {
    for (const override of HealthbarOverride.values())
    {
      {
        const in_ = getClass().getResourceAsStream(override.getFileName());
        try {
          assertNotNull(override.getFileName(), in_);
        }
        finally
        {
          in_.close();
        }
      }
    }
  }

}

