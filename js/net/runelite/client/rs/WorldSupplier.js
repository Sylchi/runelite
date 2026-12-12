import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { EnumSet } from '../../../../../tools/runtime/java/util/EnumSet.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Random } from '../../../../../tools/runtime/java/util/Random.js';
import { Collectors } from '../../../../../tools/runtime/java/util/stream/Collectors.js';
import { RuneLiteProperties } from '../RuneLiteProperties.js';
import { WorldClient } from '../game/WorldClient.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';

export class WorldSupplier {
  okHttpClient;
  random = new Random(System.nanoTime());
  worlds = new ArrayDeque();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (WorldSupplier.__clinitDone) return;
    WorldSupplier.__clinitDone = true;
  }

  get_() {
    if ((!__isEmpty(this.worlds)))
    {
      return this.worlds.poll();
    }
    try {
      let newWorlds = new WorldClient(this.okHttpClient, HttpUrl.get_(RuneLiteProperties.getApiBase())).lookupWorlds().getWorlds().stream().filter((w) => (__isEmpty(w.getTypes()) || __eq(EnumSet.of_(WorldType.MEMBERS), w.getTypes()))).collect(Collectors.toList());
      Collections.shuffle(newWorlds, this.random);
      this.worlds.addAll(newWorlds.subList(0, 16));
    }
    catch (e)
    {
      WorldSupplier.log.warn("Unable to retrieve world list", e);
    }
    while ((this.worlds.size() < 2))
    {
      let id = (this.random.nextInt(50) + 1);
      let world = World.builder().id((300 + id)).address((("oldschool" + id) + ".runescape.COM")).build();
      this.worlds.add(world);
    }
    return this.worlds.poll();
  }

}

