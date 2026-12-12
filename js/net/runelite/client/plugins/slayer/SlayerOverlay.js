import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { WidgetItem } from '../../../api/widgets/WidgetItem.js';
import { ItemVariationMapping } from '../../game/ItemVariationMapping.js';
import { FontManager } from '../../ui/FontManager.js';
import { WidgetItemOverlay } from '../../ui/overlay/WidgetItemOverlay.js';
import { TextComponent } from '../../ui/overlay/components/TextComponent.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { SlayerConfig } from './SlayerConfig.js';
import { SlayerPlugin } from './SlayerPlugin.js';

export class SlayerOverlay extends WidgetItemOverlay {
  static __f_SLAYER_JEWELRY_done = false;
  static get SLAYER_JEWELRY() {
    if (!SlayerOverlay.__f_SLAYER_JEWELRY_done) { SlayerOverlay.__f_SLAYER_JEWELRY_done = true; SlayerOverlay.__f_SLAYER_JEWELRY = ImmutableSet.copyOf(ItemVariationMapping.getVariations(ItemID.SLAYER_RING_8)); }
    return SlayerOverlay.__f_SLAYER_JEWELRY;
  }
  static set SLAYER_JEWELRY(v) { SlayerOverlay.__f_SLAYER_JEWELRY = v; SlayerOverlay.__f_SLAYER_JEWELRY_done = true; }
  static __f_ALL_SLAYER_ITEMS_done = false;
  static get ALL_SLAYER_ITEMS() {
    if (!SlayerOverlay.__f_ALL_SLAYER_ITEMS_done) { SlayerOverlay.__f_ALL_SLAYER_ITEMS_done = true; SlayerOverlay.__f_ALL_SLAYER_ITEMS = Stream.of_(ItemVariationMapping.getVariations(ItemID.SLAYER_HELM).stream(), ItemVariationMapping.getVariations(ItemID.SLAYER_RING_8).stream(), Stream.of_(ItemID.SLAYER_GEM, ItemID.SLAYER_ETERNAL_GEM)).reduce(__mref(Stream, "concat")).orElseGet(__mref(Stream, "empty")).collect(Collectors.toSet()); }
    return SlayerOverlay.__f_ALL_SLAYER_ITEMS;
  }
  static set ALL_SLAYER_ITEMS(v) { SlayerOverlay.__f_ALL_SLAYER_ITEMS = v; SlayerOverlay.__f_ALL_SLAYER_ITEMS_done = true; }
  config;
  plugin;

  static __ctorParams = {
    2: [{ type: "SlayerPlugin", ctor: () => SlayerPlugin }, { type: "SlayerConfig", ctor: () => SlayerConfig }],
  };

  constructor(plugin, config) {
    super(...arguments);
    (this.plugin = plugin);
    (this.config = config);
    showOnInventory();
    showOnEquipment();
  }

  static __clinitDone = false;
  static __clinit() {
    if (SlayerOverlay.__clinitDone) return;
    SlayerOverlay.__clinitDone = true;
  }

  renderItemOverlay(graphics, itemId, widgetItem) {
    if ((!SlayerOverlay.ALL_SLAYER_ITEMS.contains(itemId)))
    {
      return;
    }
    if ((!this.config.showItemOverlay()))
    {
      return;
    }
    let amount = this.plugin.getAmount();
    if ((amount <= 0))
    {
      return;
    }
    graphics.setFont(FontManager.getRunescapeSmallFont());
    let bounds = widgetItem.getCanvasBounds();
    let textComponent = new TextComponent();
    textComponent.setText(String.valueOf(amount));
    textComponent.setPosition(new Point((bounds.x - 1), ((bounds.y - 1) + (SlayerOverlay.SLAYER_JEWELRY.contains(itemId) ? bounds.height : graphics.getFontMetrics().getHeight()))));
    textComponent.render(graphics);
  }

}

