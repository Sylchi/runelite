import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ItemLayer } from '../../../api/ItemLayer.js';
import { Tile } from '../../../api/Tile.js';
import { TileItem } from '../../../api/TileItem.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ItemSpawned } from '../../../api/events/ItemSpawned.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { KeyManager } from '../../input/KeyManager.js';
import { MouseManager } from '../../input/MouseManager.js';
import { HighlightTier } from './config/HighlightTier.js';
import { OwnershipFilterMode } from './config/OwnershipFilterMode.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { doAnswer } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { GroundItemsConfig } from './GroundItemsConfig.js';
import { GroundItemsOverlay } from './GroundItemsOverlay.js';
import { GroundItemsPlugin } from './GroundItemsPlugin.js';

export class GroundItemsPluginTest {
  groundItemsPlugin;
  mouseManager;
  keyManager;
  client;
  itemManager;
  overlayManager;
  config;
  overlay;
  notifier;
  executor;
  configManager;

  static __fieldAnns = {
    groundItemsPlugin: { type: "GroundItemsPlugin", anns: ["Inject"], ctor: () => GroundItemsPlugin },
    mouseManager: { type: "MouseManager", anns: ["Mock","Bind"], ctor: () => MouseManager },
    keyManager: { type: "KeyManager", anns: ["Mock","Bind"], ctor: () => KeyManager },
    client: { type: "Client", anns: ["Mock","Bind"] },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    config: { type: "GroundItemsConfig", anns: ["Mock","Bind"], ctor: () => GroundItemsConfig },
    overlay: { type: "GroundItemsOverlay", anns: ["Mock","Bind"], ctor: () => GroundItemsOverlay },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    executor: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (GroundItemsPluginTest.__clinitDone) return;
    GroundItemsPluginTest.__clinitDone = true;
  }

  setUp() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    doAnswer((a) => {
      a.getArgument(0).run();
      return null;
}).when(this.executor).execute(any((Runnable).class));
    when(this.config.getHiddenItems()).thenReturn("");
    when(this.config.showLootbeamForHighlighted()).thenReturn(false);
    when(this.config.showLootbeamTier()).thenReturn(HighlightTier.OFF);
  }

  testNotifyHighlightedItem() {
    when(this.config.getHighlightItems()).thenReturn("abyssal whip");
    when(this.config.notifyTier()).thenReturn(HighlightTier.OFF);
    when(this.config.notifyHighlightedDrops()).thenReturn(true);
    when(this.config.ownershipFilterMode()).thenReturn(OwnershipFilterMode.ALL);
    when(this.itemManager.getItemComposition(ItemID.ABYSSAL_WHIP)).thenAnswer((a) => {
      let itemComposition = mock((ItemComposition).class);
      when(itemComposition.getName()).thenReturn("Abyssal whip");
      return itemComposition;
});
    let configChanged = new ConfigChanged();
    configChanged.setGroup("grounditems");
    this.groundItemsPlugin.onConfigChanged(configChanged);
    let tile = mock((Tile).class);
    when(tile.getItemLayer()).thenReturn(mock((ItemLayer).class));
    when(tile.getWorldLocation()).thenReturn(new WorldPoint(0, 0, 0));
    let tileItem = mock((TileItem).class);
    when(tileItem.getId()).thenReturn(ItemID.ABYSSAL_WHIP);
    when(tileItem.getQuantity()).thenReturn(1);
    this.groundItemsPlugin.onItemSpawned(new ItemSpawned(tile, tileItem));
    verify(this.notifier).notify("You received a highlighted drop: Abyssal whip");
  }

}

