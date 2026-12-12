import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IndexType } from './IndexType.js';
import { LinkedListMultimap } from '../../../../tools/runtime/com/google/common/collect/LinkedListMultimap.js';
import { Multimap } from '../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { BufferedImage } from '../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { SpriteDefinition } from './definitions/SpriteDefinition.js';
import { SpriteExporter } from './definitions/exporters/SpriteExporter.js';
import { SpriteLoader } from './definitions/loaders/SpriteLoader.js';
import { SpriteProvider } from './definitions/providers/SpriteProvider.js';
import { Archive } from './fs/Archive.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { Djb2 } from './util/Djb2.js';
import { Integer } from '../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class SpriteManager {
  store;
  sprites = LinkedListMultimap.create();
  spriteIdsByArchiveNameHash = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpriteManager.__clinitDone) return;
    SpriteManager.__clinitDone = true;
  }

  load() {
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.SPRITES);
    for (const a of index.getArchives())
    {
      let contents = a.decompress(storage.loadArchive(a));
      let loader = new SpriteLoader();
      let defs = loader.load(a.getArchiveId(), contents);
      for (const sprite of defs)
      {
        this.sprites.put(sprite.getId(), sprite);
        this.spriteIdsByArchiveNameHash.put(a.getNameHash(), sprite.getId());
      }
    }
  }

  getSprites() {
    return Collections.unmodifiableCollection(this.sprites.values());
  }

  findSprite(spriteId, frameId) {
    for (const sprite of this.sprites.get_(spriteId))
    {
      if ((sprite.getFrame() == frameId))
      {
        return sprite;
      }
    }
    return null;
  }

  getSpriteImage(sprite) {
    let image = new BufferedImage(sprite.getWidth(), sprite.getHeight(), BufferedImage.TYPE_INT_ARGB);
    image.setRGB(0, 0, sprite.getWidth(), sprite.getHeight(), sprite.getPixels(), 0, sprite.getWidth());
    return image;
  }

  findSpriteByArchiveName(name, frameId) {
    let nameHash = Djb2.hash(name);
    let spriteId = this.spriteIdsByArchiveNameHash.get_(nameHash);
    if ((spriteId != null))
    {
      return this.findSprite(spriteId, frameId);
    }
    return null;
  }

  export_(outDir) {
    for (const sprite of this.sprites.values())
    {
      if (((sprite.getHeight() <= 0) || (sprite.getWidth() <= 0)))
      {
        continue;
      }
      let exporter = new SpriteExporter(sprite);
      let png = new File(outDir, (((sprite.getId() + "-") + sprite.getFrame()) + ".png"));
      exporter.exportTo(png);
    }
  }

  provide(spriteId, frameId) {
    return this.findSprite(spriteId, frameId);
  }

}

