import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CropState } from './CropState.js';
import { PatchImplementation } from './PatchImplementation.js';
import { Produce } from './Produce.js';
import { HashMap } from '../../../../../../../tools/runtime/java/util/HashMap.js';
import { ErrorCollector } from '../../../../../../../tools/runtime/org/junit/rules/ErrorCollector.js';
import { notNullValue } from '../../../../../../../tools/runtime/org/hamcrest/Matchers.js';
import { is } from '../../../../../../../tools/runtime/org/hamcrest/Matchers.js';
import { greaterThan } from '../../../../../../../tools/runtime/org/hamcrest/Matchers.js';
import { lessThan } from '../../../../../../../tools/runtime/org/hamcrest/Matchers.js';
import { greaterThanOrEqualTo } from '../../../../../../../tools/runtime/org/hamcrest/Matchers.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { PatchState } from './PatchState.js';

export class PatchImplementationTest {
  collector = new ErrorCollector();

  static __fieldAnns = {
    collector: { type: "ErrorCollector", anns: ["Rule"], ctor: () => ErrorCollector },
  };

  static __clinitDone = false;
  static __clinit() {
    if (PatchImplementationTest.__clinitDone) return;
    PatchImplementationTest.__clinitDone = true;
  }

  testRange() {
    for (const impl of PatchImplementation.values())
    {
      let harvestStages = new HashMap();
      for (let i = 0; (i < 256); (i++))
      {
        let s = impl.forVarbitValue(i);
        if ((s != null))
        {
          let pfx = (((impl.name() + "[") + i) + "]");
          this.collector.checkThat((pfx + ": cropState"), s.getCropState(), notNullValue());
          this.collector.checkThat((pfx + ": produce"), s.getProduce(), notNullValue());
          this.collector.checkThat((pfx + ": negative stage"), s.getStage(), greaterThanOrEqualTo(0));
          let stages = s.getProduce().getStages();
          if (((s.getCropState() == CropState.HARVESTABLE) || (s.getCropState() == CropState.FILLING)))
          {
            (stages = s.getProduce().getHarvestStages());
          }
          this.collector.checkThat((pfx + ": out of bounds stage"), s.getStage(), lessThan(stages));
          if (((s.getCropState() == CropState.DEAD) || (s.getCropState() == CropState.DISEASED)))
          {
            this.collector.checkThat((pfx + ": dead seed"), s.getStage(), greaterThan(0));
          }
          if ((((s.getCropState() == CropState.GROWING) && (s.getProduce() != Produce.WEEDS)) && (s.getStage() < stages)))
          {
            let realStages = stages;
            (harvestStages.computeIfAbsent(s.getProduce(), (k) => new Array(realStages))[s.getStage()] = true);
          }
        }
      }
      for (const produce of harvestStages.entrySet())
      {
        let states = produce.getValue();
        for (let i = 0; (i < (states.length - 1)); (i++))
        {
          this.collector.checkThat((((produce.getKey().getName() + " stage ") + i) + " never found by varbit"), states[i], is(true));
        }
      }
    }
  }

}

