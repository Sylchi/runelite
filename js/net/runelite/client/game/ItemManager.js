import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ItemMapping } from './ItemMapping.js';
import { CacheBuilder } from '../../../../../tools/runtime/com/google/common/cache/CacheBuilder.js';
import { ImmutableMap } from '../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { Instant } from '../../../../../tools/runtime/java/time/Instant.js';
import { ChronoUnit } from '../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../api/Client.js';
import { Constants } from '../../api/Constants.js';
import { CLIENT_DEFAULT_ZOOM } from '../../api/Constants.js';
import { GameState } from '../../api/GameState.js';
import { ItemComposition } from '../../api/ItemComposition.js';
import { SpritePixels } from '../../api/SpritePixels.js';
import { WorldType } from '../../api/WorldType.js';
import { GameStateChanged } from '../../api/events/GameStateChanged.js';
import { ItemID } from '../../api/gameval/ItemID.js';
import { ItemQuantityMode } from '../../api/widgets/ItemQuantityMode.js';
import { ClientThread } from '../callback/ClientThread.js';
import { RuneLiteConfig } from '../config/RuneLiteConfig.js';
import { EventBus } from '../eventbus/EventBus.js';
import { AsyncBufferedImage } from '../util/AsyncBufferedImage.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { ItemClient } from './ItemClient.js';

export class ItemManager {
  client;
  clientThread;
  itemClient;
  runeLiteConfig;
  executor;
  itemPrices = Collections.emptyMap();
  itemPricesTime;
  itemStats = Collections.emptyMap();
  itemImages;
  itemOutlines;
  static __f_WORN_ITEMS_done = false;
  static get WORN_ITEMS() {
    if (!ItemManager.__f_WORN_ITEMS_done) { ItemManager.__f_WORN_ITEMS_done = true; ItemManager.__f_WORN_ITEMS = ImmutableMap.builder().put(ItemID.IKOV_BOOTSOFLIGHTNESSWORN, ItemID.IKOV_BOOTSOFLIGHTNESS).put(ItemID.BARBASSAULT_PENANCE_GLOVES_WORN, ItemID.BARBASSAULT_PENANCE_GLOVES).put(ItemID.GRACEFUL_HOOD_WORN, ItemID.GRACEFUL_HOOD).put(ItemID.GRACEFUL_CAPE_WORN, ItemID.GRACEFUL_CAPE).put(ItemID.GRACEFUL_TOP_WORN, ItemID.GRACEFUL_TOP).put(ItemID.GRACEFUL_LEGS_WORN, ItemID.GRACEFUL_LEGS).put(ItemID.GRACEFUL_GLOVES_WORN, ItemID.GRACEFUL_GLOVES).put(ItemID.GRACEFUL_BOOTS_WORN, ItemID.GRACEFUL_BOOTS).put(ItemID.ZEAH_GRACEFUL_HOOD_ARCEUUS_WORN, ItemID.ZEAH_GRACEFUL_HOOD_ARCEUUS).put(ItemID.ZEAH_GRACEFUL_CAPE_ARCEUUS_WORN, ItemID.ZEAH_GRACEFUL_CAPE_ARCEUUS).put(ItemID.ZEAH_GRACEFUL_TOP_ARCEUUS_WORN, ItemID.ZEAH_GRACEFUL_TOP_ARCEUUS).put(ItemID.ZEAH_GRACEFUL_LEGS_ARCEUUS_WORN, ItemID.ZEAH_GRACEFUL_LEGS_ARCEUUS).put(ItemID.ZEAH_GRACEFUL_GLOVES_ARCEUUS_WORN, ItemID.ZEAH_GRACEFUL_GLOVES_ARCEUUS).put(ItemID.ZEAH_GRACEFUL_BOOTS_ARCEUUS_WORN, ItemID.ZEAH_GRACEFUL_BOOTS_ARCEUUS).put(ItemID.ZEAH_GRACEFUL_HOOD_PISCARILIUS_WORN, ItemID.ZEAH_GRACEFUL_HOOD_PISCARILIUS).put(ItemID.ZEAH_GRACEFUL_CAPE_PISCARILIUS_WORN, ItemID.ZEAH_GRACEFUL_CAPE_PISCARILIUS).put(ItemID.ZEAH_GRACEFUL_TOP_PISCARILIUS_WORN, ItemID.ZEAH_GRACEFUL_TOP_PISCARILIUS).put(ItemID.ZEAH_GRACEFUL_LEGS_PISCARILIUS_WORN, ItemID.ZEAH_GRACEFUL_LEGS_PISCARILIUS).put(ItemID.ZEAH_GRACEFUL_GLOVES_PISCARILIUS_WORN, ItemID.ZEAH_GRACEFUL_GLOVES_PISCARILIUS).put(ItemID.ZEAH_GRACEFUL_BOOTS_PISCARILIUS_WORN, ItemID.ZEAH_GRACEFUL_BOOTS_PISCARILIUS).put(ItemID.ZEAH_GRACEFUL_HOOD_LOVAKENGJ_WORN, ItemID.ZEAH_GRACEFUL_HOOD_LOVAKENGJ).put(ItemID.ZEAH_GRACEFUL_CAPE_LOVAKENGJ_WORN, ItemID.ZEAH_GRACEFUL_CAPE_LOVAKENGJ).put(ItemID.ZEAH_GRACEFUL_TOP_LOVAKENGJ_WORN, ItemID.ZEAH_GRACEFUL_TOP_LOVAKENGJ).put(ItemID.ZEAH_GRACEFUL_LEGS_LOVAKENGJ_WORN, ItemID.ZEAH_GRACEFUL_LEGS_LOVAKENGJ).put(ItemID.ZEAH_GRACEFUL_GLOVES_LOVAKENGJ_WORN, ItemID.ZEAH_GRACEFUL_GLOVES_LOVAKENGJ).put(ItemID.ZEAH_GRACEFUL_BOOTS_LOVAKENGJ_WORN, ItemID.ZEAH_GRACEFUL_BOOTS_LOVAKENGJ).put(ItemID.ZEAH_GRACEFUL_HOOD_SHAYZIEN_WORN, ItemID.ZEAH_GRACEFUL_HOOD_SHAYZIEN).put(ItemID.ZEAH_GRACEFUL_CAPE_SHAYZIEN_WORN, ItemID.ZEAH_GRACEFUL_CAPE_SHAYZIEN).put(ItemID.ZEAH_GRACEFUL_TOP_SHAYZIEN_WORN, ItemID.ZEAH_GRACEFUL_TOP_SHAYZIEN).put(ItemID.ZEAH_GRACEFUL_LEGS_SHAYZIEN_WORN, ItemID.ZEAH_GRACEFUL_LEGS_SHAYZIEN).put(ItemID.ZEAH_GRACEFUL_GLOVES_SHAYZIEN_WORN, ItemID.ZEAH_GRACEFUL_GLOVES_SHAYZIEN).put(ItemID.ZEAH_GRACEFUL_BOOTS_SHAYZIEN_WORN, ItemID.ZEAH_GRACEFUL_BOOTS_SHAYZIEN).put(ItemID.ZEAH_GRACEFUL_HOOD_HOSIDIUS_WORN, ItemID.ZEAH_GRACEFUL_HOOD_HOSIDIUS).put(ItemID.ZEAH_GRACEFUL_CAPE_HOSIDIUS_WORN, ItemID.ZEAH_GRACEFUL_CAPE_HOSIDIUS).put(ItemID.ZEAH_GRACEFUL_TOP_HOSIDIUS_WORN, ItemID.ZEAH_GRACEFUL_TOP_HOSIDIUS).put(ItemID.ZEAH_GRACEFUL_LEGS_HOSIDIUS_WORN, ItemID.ZEAH_GRACEFUL_LEGS_HOSIDIUS).put(ItemID.ZEAH_GRACEFUL_GLOVES_HOSIDIUS_WORN, ItemID.ZEAH_GRACEFUL_GLOVES_HOSIDIUS).put(ItemID.ZEAH_GRACEFUL_BOOTS_HOSIDIUS_WORN, ItemID.ZEAH_GRACEFUL_BOOTS_HOSIDIUS).put(ItemID.ZEAH_GRACEFUL_HOOD_KOUREND_WORN, ItemID.ZEAH_GRACEFUL_HOOD_KOUREND).put(ItemID.ZEAH_GRACEFUL_CAPE_KOUREND_WORN, ItemID.ZEAH_GRACEFUL_CAPE_KOUREND).put(ItemID.ZEAH_GRACEFUL_TOP_KOUREND_WORN, ItemID.ZEAH_GRACEFUL_TOP_KOUREND).put(ItemID.ZEAH_GRACEFUL_LEGS_KOUREND_WORN, ItemID.ZEAH_GRACEFUL_LEGS_KOUREND).put(ItemID.ZEAH_GRACEFUL_GLOVES_KOUREND_WORN, ItemID.ZEAH_GRACEFUL_GLOVES_KOUREND).put(ItemID.ZEAH_GRACEFUL_BOOTS_KOUREND_WORN, ItemID.ZEAH_GRACEFUL_BOOTS_KOUREND).put(ItemID.GRACEFUL_HOOD_SKILLCAPECOLOUR_WORN, ItemID.GRACEFUL_HOOD_SKILLCAPECOLOUR).put(ItemID.GRACEFUL_CAPE_SKILLCAPECOLOUR_WORN, ItemID.GRACEFUL_CAPE_SKILLCAPECOLOUR).put(ItemID.GRACEFUL_TOP_SKILLCAPECOLOUR_WORN, ItemID.GRACEFUL_TOP_SKILLCAPECOLOUR).put(ItemID.GRACEFUL_LEGS_SKILLCAPECOLOUR_WORN, ItemID.GRACEFUL_LEGS_SKILLCAPECOLOUR).put(ItemID.GRACEFUL_GLOVES_SKILLCAPECOLOUR_WORN, ItemID.GRACEFUL_GLOVES_SKILLCAPECOLOUR).put(ItemID.GRACEFUL_BOOTS_SKILLCAPECOLOUR_WORN, ItemID.GRACEFUL_BOOTS_SKILLCAPECOLOUR).put(ItemID.GRACEFUL_HOOD_HALLOWED_WORN, ItemID.GRACEFUL_HOOD_HALLOWED).put(ItemID.GRACEFUL_CAPE_HALLOWED_WORN, ItemID.GRACEFUL_CAPE_HALLOWED).put(ItemID.GRACEFUL_TOP_HALLOWED_WORN, ItemID.GRACEFUL_TOP_HALLOWED).put(ItemID.GRACEFUL_LEGS_HALLOWED_WORN, ItemID.GRACEFUL_LEGS_HALLOWED).put(ItemID.GRACEFUL_GLOVES_HALLOWED_WORN, ItemID.GRACEFUL_GLOVES_HALLOWED).put(ItemID.GRACEFUL_BOOTS_HALLOWED_WORN, ItemID.GRACEFUL_BOOTS_HALLOWED).put(ItemID.GRACEFUL_HOOD_TRAILBLAZER_WORN, ItemID.GRACEFUL_HOOD_TRAILBLAZER).put(ItemID.GRACEFUL_CAPE_TRAILBLAZER_WORN, ItemID.GRACEFUL_CAPE_TRAILBLAZER).put(ItemID.GRACEFUL_TOP_TRAILBLAZER_WORN, ItemID.GRACEFUL_TOP_TRAILBLAZER).put(ItemID.GRACEFUL_LEGS_TRAILBLAZER_WORN, ItemID.GRACEFUL_LEGS_TRAILBLAZER).put(ItemID.GRACEFUL_GLOVES_TRAILBLAZER_WORN, ItemID.GRACEFUL_GLOVES_TRAILBLAZER).put(ItemID.GRACEFUL_BOOTS_TRAILBLAZER_WORN, ItemID.GRACEFUL_BOOTS_TRAILBLAZER).put(ItemID.GRACEFUL_HOOD_ADVENTURER_WORN, ItemID.GRACEFUL_HOOD_ADVENTURER).put(ItemID.GRACEFUL_CAPE_ADVENTURER_WORN, ItemID.GRACEFUL_CAPE_ADVENTURER).put(ItemID.GRACEFUL_TOP_ADVENTURER_WORN, ItemID.GRACEFUL_TOP_ADVENTURER).put(ItemID.GRACEFUL_LEGS_ADVENTURER_WORN, ItemID.GRACEFUL_LEGS_ADVENTURER).put(ItemID.GRACEFUL_GLOVES_ADVENTURER_WORN, ItemID.GRACEFUL_GLOVES_ADVENTURER).put(ItemID.GRACEFUL_BOOTS_ADVENTURER_WORN, ItemID.GRACEFUL_BOOTS_ADVENTURER).put(ItemID.GRACEFUL_HOOD_WYRM_WORN, ItemID.GRACEFUL_HOOD_WYRM).put(ItemID.GRACEFUL_CAPE_WYRM_WORN, ItemID.GRACEFUL_CAPE_WYRM).put(ItemID.GRACEFUL_TOP_WYRM_WORN, ItemID.GRACEFUL_TOP_WYRM).put(ItemID.GRACEFUL_LEGS_WYRM_WORN, ItemID.GRACEFUL_LEGS_WYRM).put(ItemID.GRACEFUL_GLOVES_WYRM_WORN, ItemID.GRACEFUL_GLOVES_WYRM).put(ItemID.GRACEFUL_BOOTS_WYRM_WORN, ItemID.GRACEFUL_BOOTS_WYRM).put(ItemID.SKILLCAPE_MAX_WORN, ItemID.SKILLCAPE_MAX).put(ItemID.HUNTING_LIGHT_CAPE_WORN, ItemID.HUNTING_LIGHT_CAPE).put(ItemID.HUNTING_LIGHTER_CAPE_WORN, ItemID.HUNTING_LIGHTER_CAPE).put(ItemID.SKILLCAPE_AGILITY_TRIMMED_WORN, ItemID.SKILLCAPE_AGILITY_TRIMMED).put(ItemID.SKILLCAPE_AGILITY_WORN, ItemID.SKILLCAPE_AGILITY).put(ItemID.HUNTING_CAMOFLAUGE_ROBE_WOOD_WORN, ItemID.HUNTING_CAMOFLAUGE_ROBE_WOOD).put(ItemID.HUNTING_TROUSERS_WOOD_WORN, ItemID.HUNTING_TROUSERS_WOOD).put(ItemID.HUNTING_CAMOFLAUGE_ROBE_JUNGLE_WORN, ItemID.HUNTING_CAMOFLAUGE_ROBE_JUNGLE).put(ItemID.HUNTING_TROUSERS_JUNGLE_WORN, ItemID.HUNTING_TROUSERS_JUNGLE).put(ItemID.HUNTING_CAMOFLAUGE_ROBE_DESERT_WORN, ItemID.HUNTING_CAMOFLAUGE_ROBE_DESERT).put(ItemID.HUNTING_TROUSERS_DESERT_WORN, ItemID.HUNTING_TROUSERS_DESERT).put(ItemID.HUNTING_CAMOFLAUGE_ROBE_POLAR_WORN, ItemID.HUNTING_CAMOFLAUGE_ROBE_POLAR).put(ItemID.HUNTING_TROUSERS_POLAR_WORN, ItemID.HUNTING_TROUSERS_POLAR).build(); }
    return ItemManager.__f_WORN_ITEMS;
  }
  static set WORN_ITEMS(v) { ItemManager.__f_WORN_ITEMS = v; ItemManager.__f_WORN_ITEMS_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    6: [{ type: "Client" }, { type: "ScheduledExecutorService" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "EventBus", ctor: () => EventBus }, { type: "ItemClient", ctor: () => ItemClient }, { type: "RuneLiteConfig" }],
  };

  constructor(client, scheduledExecutorService, clientThread, eventBus, itemClient, runeLiteConfig) {
    (this.client = client);
    (this.clientThread = clientThread);
    (this.itemClient = itemClient);
    (this.runeLiteConfig = runeLiteConfig);
    (this.executor = scheduledExecutorService);
    eventBus.register(this);
    scheduledExecutorService.scheduleWithFixedDelay(__mref(this, "refreshPrices"), 0, 30, TimeUnit.MINUTES);
    scheduledExecutorService.submit(__mref(this, "loadStats"));
    (this.itemImages = CacheBuilder.newBuilder().maximumSize(128).expireAfterAccess(1, TimeUnit.HOURS).build(new (class extends CacheLoader { load(key) {
      return this.loadImage(key.itemId, key.itemQuantity, key.stackable);
}
 })()));
    (this.itemOutlines = CacheBuilder.newBuilder().maximumSize(128).expireAfterAccess(1, TimeUnit.HOURS).build(new (class extends CacheLoader { load(key) {
      return this.loadItemOutline(key.itemId, key.itemQuantity, key.outlineColor);
}
 })()));
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemManager.__clinitDone) return;
    ItemManager.__clinitDone = true;
  }

  onGameStateChanged(event) {
    if ((event.getGameState().getState() >= GameState.LOGGING_IN.getState()))
    {
      if (((this.itemPricesTime == null) || this.itemPricesTime.isBefore(Instant.now().minus(30, ChronoUnit.MINUTES))))
      {
        ItemManager.log.debug("Recaching prices due to login");
        (this.itemPricesTime = Instant.now());
        this.executor.execute(__mref(this, "loadPrices"));
      }
    }
  }

  refreshPrices() {
    if (((this.itemPricesTime == null) || (this.client.getGameState().getState() >= GameState.LOGGING_IN.getState())))
    {
      (this.itemPricesTime = Instant.now());
      this.loadPrices();
    }
  }

  loadPrices() {
    try {
      let prices = this.itemClient.getPrices();
      if ((prices != null))
      {
        let map = ImmutableMap.builderWithExpectedSize(prices.length);
        for (const price of prices)
        {
          map.put(price.getId(), price);
        }
        (this.itemPrices = map.build());
      }
      ItemManager.log.debug("Loaded {} prices", this.itemPrices.size());
    }
    catch (e)
    {
      ItemManager.log.warn("error loading prices!", e);
    }
  }

  loadStats() {
    try {
      let stats = this.itemClient.getStats();
      if ((stats != null))
      {
        (this.itemStats = ImmutableMap.copyOf(stats));
      }
      ItemManager.log.debug("Loaded {} stats", this.itemStats.size());
    }
    catch (e)
    {
      ItemManager.log.warn("error loading stats!", e);
    }
  }

  getItemPrice(itemID) {
    return this.getItemPriceWithSource(itemID, this.runeLiteConfig.useWikiItemPrices());
  }

  getItemPriceWithSource(itemID, useWikiPrice) {
    if ((itemID == ItemID.COINS))
    {
      return 1;
    }
    if ((itemID == ItemID.PLATINUM))
    {
      return 1000;
    }
    let itemComposition = this.getItemComposition(itemID);
    if ((itemComposition.getNote() != (-1)))
    {
      (itemID = itemComposition.getLinkedNoteId());
    }
    (itemID = ItemManager.WORN_ITEMS.getOrDefault(itemID, itemID));
    let price = 0;
    let mappedItems = ItemMapping.map(itemID);
    if ((mappedItems == null))
    {
      let ip = this.itemPrices.get_(itemID);
      if ((ip != null))
      {
        (price = (useWikiPrice ? this.getWikiPrice(ip) : ip.getPrice()));
      }
    }
    else
    {
      for (const mappedItem of mappedItems)
      {
        (price += (this.getItemPriceWithSource(mappedItem.getTradeableItem(), useWikiPrice) * mappedItem.getQuantity()));
      }
    }
    return price;
  }

  getWikiPrice(itemPrice) {
    return (this.client.getWorldType().contains(WorldType.HARDCORE_MAIN) ? itemPrice.getWikiPriceHcm() : itemPrice.getWikiPrice());
  }

  getItemStats(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.getItemStats$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'boolean') return this.getItemStats$2(...__args);
    }
  }

  getItemStats$1(itemId) {
    let itemComposition = this.getItemComposition(itemId);
    if (((itemComposition.getName() == null) || (itemComposition.getNote() != (-1))))
    {
      return null;
    }
    return this.itemStats.get_(this.canonicalize(itemId));
  }

  getItemStats$2(itemId, allowNote) {
    let itemComposition = this.getItemComposition(itemId);
    if (((itemComposition.getName() == null) || ((!allowNote) && (itemComposition.getNote() != (-1)))))
    {
      return null;
    }
    let stats = this.itemStats.get_(this.canonicalize(itemId));
    return ((stats != null) ? stats.toHttpApiFormat() : null);
  }

  search(itemName) {
    (itemName = itemName.toLowerCase());
    let result = new ArrayList();
    for (const itemPrice of this.itemPrices.values())
    {
      let name = itemPrice.getName();
      if (name.toLowerCase().contains(itemName))
      {
        result.add(itemPrice);
      }
    }
    return result;
  }

  getItemComposition(itemId) {
    return this.client.getItemDefinition(itemId);
  }

  canonicalize(itemID) {
    let itemComposition = this.getItemComposition(itemID);
    if ((itemComposition.getNote() != (-1)))
    {
      return itemComposition.getLinkedNoteId();
    }
    if ((itemComposition.getPlaceholderTemplateId() != (-1)))
    {
      return itemComposition.getPlaceholderId();
    }
    return ItemManager.WORN_ITEMS.getOrDefault(itemID, itemID);
  }

  loadImage(itemId, quantity, stackable) {
    let img = new AsyncBufferedImage(this.clientThread, Constants.ITEM_SPRITE_WIDTH, Constants.ITEM_SPRITE_HEIGHT, BufferedImage.TYPE_INT_ARGB);
    this.clientThread.invoke(() => {
      if ((this.client.getGameState().ordinal() < GameState.LOGIN_SCREEN.ordinal()))
      {
        return false;
      }
      let sprite = this.client.createItemSprite(itemId, quantity, 1, SpritePixels.DEFAULT_SHADOW_COLOR, (stackable ? ItemQuantityMode.ALWAYS : ItemQuantityMode.NEVER), false, CLIENT_DEFAULT_ZOOM);
      if ((sprite == null))
      {
        return false;
      }
      sprite.toBufferedImage(img);
      img.loaded();
      return true;
});
    return img;
  }

  getImage(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.getImage$1(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'boolean') return this.getImage$3(...__args);
    }
  }

  getImage$1(itemId) {
    return this.getImage(itemId, 1, false);
  }

  getImage$3(itemId, quantity, stackable) {
    try {
      return this.itemImages.get_(new ImageKey(itemId, quantity, stackable));
    }
    catch (ex)
    {
      return null;
    }
  }

  loadItemOutline(itemId, itemQuantity, outlineColor) {
    let itemSprite = this.client.createItemSprite(itemId, itemQuantity, 1, 0, 0, false, CLIENT_DEFAULT_ZOOM);
    return itemSprite.toBufferedOutline(outlineColor);
  }

  getItemOutline(itemId, itemQuantity, outlineColor) {
    try {
      return this.itemOutlines.get_(new OutlineKey(itemId, itemQuantity, outlineColor));
    }
    catch (e)
    {
      return null;
    }
  }

}


export class ImageKey {
  itemId = 0;
  itemQuantity = 0;
  stackable;

  static __clinitDone = false;
  static __clinit() {
    if (ImageKey.__clinitDone) return;
    ImageKey.__clinitDone = true;
  }

}


export class OutlineKey {
  itemId = 0;
  itemQuantity = 0;
  outlineColor;

  static __clinitDone = false;
  static __clinit() {
    if (OutlineKey.__clinitDone) return;
    OutlineKey.__clinitDone = true;
  }

}

