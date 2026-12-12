import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { GraveyardCounter } from './GraveyardCounter.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../../api/Client.js';
import { Item } from '../../../../api/Item.js';
import { ItemContainer } from '../../../../api/ItemContainer.js';
import { Player } from '../../../../api/Player.js';
import { GameTick } from '../../../../api/events/GameTick.js';
import { ItemContainerChanged } from '../../../../api/events/ItemContainerChanged.js';
import { InventoryID } from '../../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { MTAConfig } from '../MTAConfig.js';
import { MTAPlugin } from '../MTAPlugin.js';
import { MTARoom } from '../MTARoom.js';
import { InfoBoxManager } from '../../../ui/overlay/infobox/InfoBoxManager.js';

export class GraveyardRoom extends MTARoom {
  static __f_MTA_GRAVEYARD_REGION_done = false;
  static get MTA_GRAVEYARD_REGION() {
    if (!GraveyardRoom.__f_MTA_GRAVEYARD_REGION_done) { GraveyardRoom.__f_MTA_GRAVEYARD_REGION_done = true; GraveyardRoom.__f_MTA_GRAVEYARD_REGION = 13462; }
    return GraveyardRoom.__f_MTA_GRAVEYARD_REGION;
  }
  static set MTA_GRAVEYARD_REGION(v) { GraveyardRoom.__f_MTA_GRAVEYARD_REGION = v; GraveyardRoom.__f_MTA_GRAVEYARD_REGION_done = true; }
  static __f_MIN_SCORE_done = false;
  static get MIN_SCORE() {
    if (!GraveyardRoom.__f_MIN_SCORE_done) { GraveyardRoom.__f_MIN_SCORE_done = true; GraveyardRoom.__f_MIN_SCORE = 16; }
    return GraveyardRoom.__f_MIN_SCORE;
  }
  static set MIN_SCORE(v) { GraveyardRoom.__f_MIN_SCORE = v; GraveyardRoom.__f_MIN_SCORE_done = true; }
  client;
  plugin;
  itemManager;
  infoBoxManager;
  score = 0;
  counter;

  static __ctorParams = {
    5: [{ type: "MTAConfig" }, { type: "Client" }, { type: "MTAPlugin", ctor: () => MTAPlugin }, { type: "ItemManager", ctor: () => ItemManager }, { type: "InfoBoxManager", ctor: () => InfoBoxManager }],
  };

  constructor(config, client, plugin, itemManager, infoBoxManager) {
    super(config);
    (this.client = client);
    (this.plugin = plugin);
    (this.itemManager = itemManager);
    (this.infoBoxManager = infoBoxManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GraveyardRoom.__clinitDone) return;
    GraveyardRoom.__clinitDone = true;
  }

  inside() {
    let player = this.client.getLocalPlayer();
    return (((player != null) && (player.getWorldLocation().getRegionID() == GraveyardRoom.MTA_GRAVEYARD_REGION)) && (player.getWorldLocation().getPlane() == 1));
  }

  onGameTick(tick) {
    if (((!this.inside()) || (!config.graveyard())))
    {
      if ((this.counter != null))
      {
        this.infoBoxManager.removeIf((e) => (e instanceof GraveyardCounter));
        (this.counter = null);
      }
    }
  }

  onItemContainerChanged(event) {
    if ((!this.inside()))
    {
      return;
    }
    let container = event.getItemContainer();
    if ((container == this.client.getItemContainer(InventoryID.INV)))
    {
      (this.score = this.score(container.getItems()));
      if ((this.counter == null))
      {
        let image = this.itemManager.getImage(ItemID.MAGICTRAINING_BONES1);
        (this.counter = new GraveyardCounter(image, this.plugin));
        this.infoBoxManager.addInfoBox(this.counter);
      }
      this.counter.setCount(this.score);
    }
  }

  score(items) {
    let score = 0;
    if ((items == null))
    {
      return score;
    }
    for (const item of items)
    {
      (score += this.getPoints(item.getId()));
    }
    return score;
  }

  getPoints(id) {
    switch (id) {
      case ItemID.MAGICTRAINING_BONES1:
      case ItemID.MAGICTRAINING_BONES2:
      case ItemID.MAGICTRAINING_BONES3:
      case ItemID.MAGICTRAINING_BONES4:
      default:
    }
  }

}

