import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ItemManager } from './ItemManager.js';
import { NpcManager } from './NpcManager.js';
import { ObjectManager } from './ObjectManager.js';
import { SpriteManager } from './SpriteManager.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Store } from './fs/Store.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../tools/runtime/java/lang/System.js';

export class Cache {
  static __clinitDone = false;
  static __clinit() {
    if (Cache.__clinitDone) return;
    Cache.__clinitDone = true;
  }

  static main(args) {
    Cache.__clinit();
    let options = new Options();
    options.addOption("c", "cache", true, "cache base");
    options.addOption(null, "items", true, "directory to dump items to");
    options.addOption(null, "npcs", true, "directory to dump npcs to");
    options.addOption(null, "objects", true, "directory to dump objects to");
    options.addOption(null, "sprites", true, "directory to dump sprites to");
    let parser = new DefaultParser();
    let cmd;
    try {
      (cmd = parser.parse(options, args));
    }
    catch (ex)
    {
      System.err.println(("Error parsing command line options: " + ex.getMessage()));
      System.exit((-1));
      return;
    }
    let cache = cmd.getOptionValue("cache");
    let store = Cache.loadStore(cache);
    if (cmd.hasOption("items"))
    {
      let itemdir = cmd.getOptionValue("items");
      if ((itemdir == null))
      {
        System.err.println("Item directory must be specified");
        return;
      }
      System.out.println(("Dumping items to " + itemdir));
      Cache.dumpItems(store, new File(itemdir));
    }
    else
    if (cmd.hasOption("npcs"))
    {
      let npcdir = cmd.getOptionValue("npcs");
      if ((npcdir == null))
      {
        System.err.println("NPC directory must be specified");
        return;
      }
      System.out.println(("Dumping npcs to " + npcdir));
      Cache.dumpNpcs(store, new File(npcdir));
    }
    else
    if (cmd.hasOption("objects"))
    {
      let objectdir = cmd.getOptionValue("objects");
      if ((objectdir == null))
      {
        System.err.println("Object directory must be specified");
        return;
      }
      System.out.println(("Dumping objects to " + objectdir));
      Cache.dumpObjects(store, new File(objectdir));
    }
    else
    if (cmd.hasOption("sprites"))
    {
      let spritedir = cmd.getOptionValue("sprites");
      if ((spritedir == null))
      {
        System.err.println("Sprite directory must be specified");
        return;
      }
      System.out.println(("Dumping sprites to " + spritedir));
      Cache.dumpSprites(store, new File(spritedir));
    }
    else
    {
      System.err.println("Nothing to do");
    }
  }

  static loadStore(cache) {
    Cache.__clinit();
    let store = new Store(new File(cache));
    store.load();
    return store;
  }

  static dumpItems(store, itemdir) {
    Cache.__clinit();
    let dumper = new ItemManager(store);
    dumper.load();
    dumper.export_(itemdir);
    dumper.java(itemdir);
  }

  static dumpNpcs(store, npcdir) {
    Cache.__clinit();
    let dumper = new NpcManager(store);
    dumper.load();
    dumper.dump(npcdir);
    dumper.java(npcdir);
  }

  static dumpObjects(store, objectdir) {
    Cache.__clinit();
    let dumper = new ObjectManager(store);
    dumper.load();
    dumper.dump(objectdir);
    dumper.java(objectdir);
  }

  static dumpSprites(store, spritedir) {
    Cache.__clinit();
    let dumper = new SpriteManager(store);
    dumper.load();
    dumper.export_(spritedir);
  }

}

