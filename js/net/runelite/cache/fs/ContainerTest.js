import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Container } from './Container.js';
import { Random } from '../../../../../tools/runtime/java/util/Random.js';
import { GZ } from './jagex/CompressionType.js';
import { assertArrayEquals } from '../../../../../tools/runtime/org/junit/Assert.js';

export class ContainerTest {
  static __clinitDone = false;
  static __clinit() {
    if (ContainerTest.__clinitDone) return;
    ContainerTest.__clinitDone = true;
  }

  testCompress() {
    let keys = [4, 8, 15, 16];
    let random = new Random(42);
    let data = new Int8Array(1024);
    random.nextBytes(data);
    let container = new Container(GZ, (-1));
    container.compress(data, keys);
    let compressedData = container.data;
    (container = Container.decompress(compressedData, keys));
    assertArrayEquals(data, container.data);
  }

}

