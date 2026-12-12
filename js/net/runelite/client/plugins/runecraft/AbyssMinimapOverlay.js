import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AbyssRifts } from './AbyssRifts.js';
import { RunecraftPlugin } from './RunecraftPlugin.js';
import { Client } from '../../../api/Client.js';
import { DecorativeObject } from '../../../api/DecorativeObject.js';
import { Perspective } from '../../../api/Perspective.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { RunecraftConfig } from './RunecraftConfig.js';

export class AbyssMinimapOverlay extends Overlay {
  static __f_IMAGE_SIZE_done = false;
  static get IMAGE_SIZE() {
    if (!AbyssMinimapOverlay.__f_IMAGE_SIZE_done) { AbyssMinimapOverlay.__f_IMAGE_SIZE_done = true; AbyssMinimapOverlay.__f_IMAGE_SIZE = new Dimension(15, 14); }
    return AbyssMinimapOverlay.__f_IMAGE_SIZE;
  }
  static set IMAGE_SIZE(v) { AbyssMinimapOverlay.__f_IMAGE_SIZE = v; AbyssMinimapOverlay.__f_IMAGE_SIZE_done = true; }
  abyssIcons = new HashMap();
  client;
  plugin;
  config;
  itemManager;

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "RunecraftPlugin", ctor: () => RunecraftPlugin }, { type: "RunecraftConfig", ctor: () => RunecraftConfig }, { type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(client, plugin, config, itemManager) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
    (this.itemManager = itemManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AbyssMinimapOverlay.__clinitDone) return;
    AbyssMinimapOverlay.__clinitDone = true;
  }

  render(graphics) {
    let player = this.client.getLocalPlayer();
    if ((player == null))
    {
      return null;
    }
    let region = player.getWorldLocation().getRegionID();
    if (((region != RunecraftPlugin.ABYSS_REGION) || (!this.config.showRifts())))
    {
      return null;
    }
    for (const object of this.plugin.getAbyssObjects())
    {
      let rift = AbyssRifts.getRift(object.getId());
      if (((rift == null) || (!rift.getConfigEnabled().test(this.config))))
      {
        continue;
      }
      let image = this.getImage(rift);
      let miniMapImage = Perspective.getMiniMapImageLocation(this.client, object.getLocalLocation(), image);
      if ((miniMapImage != null))
      {
        graphics.drawImage(image, miniMapImage.getX(), miniMapImage.getY(), null);
      }
    }
    return null;
  }

  getImage(rift) {
    let image = this.abyssIcons.get_(rift);
    if ((image != null))
    {
      return image;
    }
    (image = this.itemManager.getImage(rift.getItemId()));
    let resizedImage = new BufferedImage(AbyssMinimapOverlay.IMAGE_SIZE.width, AbyssMinimapOverlay.IMAGE_SIZE.height, BufferedImage.TYPE_INT_ARGB);
    let g = resizedImage.createGraphics();
    g.drawImage(image, 0, 0, AbyssMinimapOverlay.IMAGE_SIZE.width, AbyssMinimapOverlay.IMAGE_SIZE.height, null);
    g.dispose();
    this.abyssIcons.put(rift, resizedImage);
    return resizedImage;
  }

}

