import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { CacheBuilder } from '../../../../../tools/runtime/com/google/common/cache/CacheBuilder.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { JLabel } from '../../../../../tools/runtime/javax/swing/JLabel.js';
import { Client } from '../../api/Client.js';
import { GameState } from '../../api/GameState.js';
import { SpritePixels } from '../../api/SpritePixels.js';
import { ClientThread } from '../callback/ClientThread.js';
import { InfoBox } from '../ui/overlay/infobox/InfoBox.js';
import { InfoBoxManager } from '../ui/overlay/infobox/InfoBoxManager.js';
import { ImageUtil } from '../util/ImageUtil.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { Long } from '../../../../../tools/runtime/java/lang/Long.js';
import { SpriteOverride } from './SpriteOverride.js';

export class SpriteManager {
  client;
  clientThread;
  infoBoxManager;
  cache = CacheBuilder.newBuilder().maximumSize(128).expireAfterAccess(1, TimeUnit.HOURS).build();

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "InfoBoxManager", ctor: () => InfoBoxManager }],
  };

  constructor(client, clientThread, infoBoxManager) {
    (this.client = client);
    (this.clientThread = clientThread);
    (this.infoBoxManager = infoBoxManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpriteManager.__clinitDone) return;
    SpriteManager.__clinitDone = true;
  }

  getSprite(archive, file) {
    this.client.isClientThread();
    if ((this.client.getGameState().ordinal() < GameState.LOGIN_SCREEN.ordinal()))
    {
      return null;
    }
    let key = ((archive << 32) | file);
    let cached = this.cache.getIfPresent(key);
    if ((cached != null))
    {
      return cached;
    }
    let sp = this.client.getSprites(this.client.getIndexSprites(), archive, 0);
    if ((sp == null))
    {
      return null;
    }
    let img = sp[file].toBufferedImage();
    this.cache.put(key, img);
    return img;
  }

  getSpriteAsync(...__args) {
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.getSpriteAsync$3(...__args);
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && __args[2] instanceof InfoBox) return this.getSpriteAsync$3(...__args);
    }
  }

  getSpriteAsync$3(archive, file, user) {
    let cached = this.cache.getIfPresent(((archive << 32) | file));
    if ((cached != null))
    {
      user.accept(cached);
      return;
    }
    this.clientThread.invoke(() => {
      let img = this.getSprite(archive, file);
      if ((img == null))
      {
        return false;
      }
      user.accept(img);
      return true;
});
  }

  getSpriteAsync$3(archive, file, infoBox) {
    this.getSpriteAsync(archive, file, (img) => {
      infoBox.setImage(img);
      this.infoBoxManager.updateInfoBoxImage(infoBox);
});
  }

  addSpriteTo(...__args) {
    if (__args.length === 3) {
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.addSpriteTo$3(...__args);
      if (__args[0] instanceof JLabel && typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.addSpriteTo$3(...__args);
    }
  }

  addSpriteTo$3(c, archive, file) {
    this.getSpriteAsync(archive, file, (img) => {
      SwingUtilities.invokeLater(() => {
        c.setIcon(new ImageIcon(img));
  });
});
  }

  addSpriteTo$3(c, archive, file) {
    this.getSpriteAsync(archive, file, (img) => {
      SwingUtilities.invokeLater(() => {
        c.setIcon(new ImageIcon(img));
  });
});
  }

  addSpriteOverrides(add) {
    if ((add.length <= 0))
    {
      return;
    }
    this.clientThread.invokeLater(() => {
      let overrides = this.client.getSpriteOverrides();
      let owner = add[0].getClass();
      for (const o of add)
      {
        let image = ImageUtil.loadImageResource(owner, o.getFileName());
        let sp = ImageUtil.getImageSpritePixels(image, this.client);
        overrides.put(o.getSpriteId(), sp);
      }
});
  }

  removeSpriteOverrides(remove) {
    this.clientThread.invokeLater(() => {
      let overrides = this.client.getSpriteOverrides();
      for (const o of remove)
      {
        overrides.remove(o.getSpriteId());
      }
});
  }

}

