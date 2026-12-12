import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../../api/Client.js';
import { GameState } from '../../../../api/GameState.js';
import { Player } from '../../../../api/Player.js';
import { Tile } from '../../../../api/Tile.js';
import { TileItem } from '../../../../api/TileItem.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { GameStateChanged } from '../../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../../api/events/GameTick.js';
import { ItemDespawned } from '../../../../api/events/ItemDespawned.js';
import { ItemSpawned } from '../../../../api/events/ItemSpawned.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { MTAConfig } from '../MTAConfig.js';
import { MTARoom } from '../MTARoom.js';
import { Double } from '../../../../../../../tools/runtime/java/lang/Double.js';

export class EnchantmentRoom extends MTARoom {
  static __f_MTA_ENCHANT_REGION_done = false;
  static get MTA_ENCHANT_REGION() {
    if (!EnchantmentRoom.__f_MTA_ENCHANT_REGION_done) { EnchantmentRoom.__f_MTA_ENCHANT_REGION_done = true; EnchantmentRoom.__f_MTA_ENCHANT_REGION = 13462; }
    return EnchantmentRoom.__f_MTA_ENCHANT_REGION;
  }
  static set MTA_ENCHANT_REGION(v) { EnchantmentRoom.__f_MTA_ENCHANT_REGION = v; EnchantmentRoom.__f_MTA_ENCHANT_REGION_done = true; }
  client;
  dragonstones = new ArrayList();
  hintSet;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    2: [{ type: "MTAConfig" }, { type: "Client" }],
  };

  constructor(config, client) {
    super(config);
    (this.client = client);
  }

  static __clinitDone = false;
  static __clinit() {
    if (EnchantmentRoom.__clinitDone) return;
    EnchantmentRoom.__clinitDone = true;
  }

  onGameStateChanged(gameStateChanged) {
    if ((gameStateChanged.getGameState() == GameState.LOADING))
    {
      this.dragonstones.clear();
      if (this.hintSet)
      {
        this.client.clearHintArrow();
        (this.hintSet = false);
      }
    }
  }

  onGameTick(event) {
    if (((!this.inside()) || (!config.enchantment())))
    {
      return;
    }
    let nearest = this.findNearestStone();
    if ((nearest != null))
    {
      this.client.setHintArrow(nearest);
      (this.hintSet = true);
    }
    else
    {
      this.client.clearHintArrow();
      (this.hintSet = false);
    }
  }

  findNearestStone() {
    let nearest = null;
    let dist = Double.MAX_VALUE;
    let local = this.client.getLocalPlayer().getWorldLocation();
    for (const worldPoint of this.dragonstones)
    {
      let currDist = local.distanceTo(worldPoint);
      if (((nearest == null) || (currDist < dist)))
      {
        (dist = currDist);
        (nearest = worldPoint);
      }
    }
    return nearest;
  }

  onItemSpawned(itemSpawned) {
    let item = itemSpawned.getItem();
    let tile = itemSpawned.getTile();
    if ((item.getId() == ItemID.MAGICTRAINING_DRAGONSTONE))
    {
      let location = tile.getWorldLocation();
      EnchantmentRoom.log.debug("Adding dragonstone at {}", location);
      this.dragonstones.add(location);
    }
  }

  onItemDespawned(itemDespawned) {
    let item = itemDespawned.getItem();
    let tile = itemDespawned.getTile();
    if ((item.getId() == ItemID.MAGICTRAINING_DRAGONSTONE))
    {
      let location = tile.getWorldLocation();
      EnchantmentRoom.log.debug("Removed dragonstone at {}", location);
      this.dragonstones.remove(location);
    }
  }

  inside() {
    let player = this.client.getLocalPlayer();
    return (((player != null) && (player.getWorldLocation().getRegionID() == EnchantmentRoom.MTA_ENCHANT_REGION)) && (player.getWorldLocation().getPlane() == 0));
  }

}

