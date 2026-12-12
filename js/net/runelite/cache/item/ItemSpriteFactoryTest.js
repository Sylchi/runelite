import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ItemSpriteFactory } from './ItemSpriteFactory.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { IndexType } from '../IndexType.js';
import { ItemManager } from '../ItemManager.js';
import { SpriteManager } from '../SpriteManager.js';
import { StoreLocation } from '../StoreLocation.js';
import { TextureManager } from '../TextureManager.js';
import { ItemDefinition } from '../definitions/ItemDefinition.js';
import { ModelDefinition } from '../definitions/ModelDefinition.js';
import { ModelLoader } from '../definitions/loaders/ModelLoader.js';
import { ModelProvider } from '../definitions/providers/ModelProvider.js';
import { Archive } from '../fs/Archive.js';
import { Index } from '../fs/Index.js';
import { Store } from '../fs/Store.js';
import { TemporaryFolder } from '../../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';

export class ItemSpriteFactoryTest {
  folder = StoreLocation.getTemporaryFolder();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ItemSpriteFactoryTest.__clinitDone) return;
    ItemSpriteFactoryTest.__clinitDone = true;
  }

  test() {
    let base = StoreLocation.LOCATION;
    let outDir = this.folder.newFolder();
    let count = 0;
    {
      const store = new Store(base);
      try {
        store.load();
        let itemManager = new ItemManager(store);
        itemManager.load();
        itemManager.link();
        let modelProvider = new (class extends ModelProvider { provide(modelId) {
          let models = store.getIndex(IndexType.MODELS);
          let archive = models.getArchive(modelId);
          let data = archive.decompress(store.getStorage().loadArchive(archive));
          let inventoryModel = new ModelLoader().load(modelId, data);
          return inventoryModel;
}
 })();
        let spriteManager = new SpriteManager(store);
        spriteManager.load();
        let textureManager = new TextureManager(store);
        textureManager.load();
        for (const itemDef of itemManager.getItems())
        {
          if (((itemDef.name == null) || __eqIgnoreCase(itemDef.name, "null")))
          {
            continue;
          }
          try {
            let sprite = ItemSpriteFactory.createSprite(itemManager, modelProvider, spriteManager, textureManager, itemDef.id, 1, 1, 3153952, false);
            let out = new File(outDir, (itemDef.id + ".png"));
            let img = sprite;
            ImageIO.write(img, "PNG", out);
            (count++);
          }
          catch (ex)
          {
            ItemSpriteFactoryTest.log.warn("error dumping item {}", itemDef.id, ex);
          }
        }
      }
      finally
      {
        store.close();
      }
    }
    ItemSpriteFactoryTest.log.info("Dumped {} item images to {}", count, outDir);
  }

}

