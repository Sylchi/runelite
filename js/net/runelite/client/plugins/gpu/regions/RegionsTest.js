import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Regions } from './Regions.js';
import { InputStream } from '../../../../../../../tools/runtime/java/io/InputStream.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { System } from '../../../../../../../tools/runtime/java/lang/System.js';
import { Region } from './Region.js';

export class RegionsTest {
  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (RegionsTest.__clinitDone) return;
    RegionsTest.__clinitDone = true;
  }

  test() {
    let start;
    let regions;
    {
      const in_ = (Regions).class.getResourceAsStream("regions.txt");
      try {
        (start = System.nanoTime());
        (regions = new Regions(in_, "regions.txt"));
      }
      finally
      {
        in_.close();
      }
    }
    RegionsTest.log.info("Parse took {}ms", (Math.trunc((System.nanoTime() - start) / 1000000)));
    for (const r1 of regions.getRegions())
    {
      for (const r2 of regions.getRegions())
      {
        if ((r1 == r2))
        {
          continue;
        }
        if (RegionsTest.intersects(r1, r2))
        {
          fail("regions intersect");
        }
      }
    }
    assertEquals(0, regions.getRegionId((50 * 8), (50 * 8)));
    assertNotEquals(0, regions.getRegionId((Math.trunc(2416 / 8)), (Math.trunc(4448 / 8))));
  }

  static intersects(r1, r2) {
    RegionsTest.__clinit();
    return ((((r1.cx1 <= r2.cx2) && (r1.cx2 >= r2.cx1)) && (r1.cy1 <= r2.cy2)) && (r1.cy2 >= r2.cy1));
  }

}

