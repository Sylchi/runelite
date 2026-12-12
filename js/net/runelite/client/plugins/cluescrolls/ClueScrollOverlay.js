import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Item } from '../../../api/Item.js';
import { RUNELITE_OVERLAY } from '../../../api/MenuAction.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ClueScroll } from './clues/ClueScroll.js';
import { AnyRequirementCollection } from './clues/item/AnyRequirementCollection.js';
import { ItemRequirement } from './clues/item/ItemRequirement.js';
import { item } from './clues/item/ItemRequirements.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { ComponentConstants } from '../../ui/overlay/components/ComponentConstants.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { ClueScrollPlugin } from './ClueScrollPlugin.js';

export class ClueScrollOverlay extends OverlayPanel {
  static __f_HAS_SPADE_done = false;
  static get HAS_SPADE() {
    if (!ClueScrollOverlay.__f_HAS_SPADE_done) { ClueScrollOverlay.__f_HAS_SPADE_done = true; ClueScrollOverlay.__f_HAS_SPADE = new AnyRequirementCollection("Spade", item(ItemID.SPADE), item(ItemID.EASTER23_SPADE)); }
    return ClueScrollOverlay.__f_HAS_SPADE;
  }
  static set HAS_SPADE(v) { ClueScrollOverlay.__f_HAS_SPADE = v; ClueScrollOverlay.__f_HAS_SPADE_done = true; }
  static __f_HAS_LIGHT_done = false;
  static get HAS_LIGHT() {
    if (!ClueScrollOverlay.__f_HAS_LIGHT_done) { ClueScrollOverlay.__f_HAS_LIGHT_done = true; ClueScrollOverlay.__f_HAS_LIGHT = new AnyRequirementCollection("Light Source", item(ItemID.TORCH_LIT), item(ItemID.LIT_CANDLE), item(ItemID.LIT_BLACK_CANDLE), item(ItemID.CANDLE_LANTERN_LIT), item(ItemID.CANDLE_LANTERN_BLACK_LIT), item(ItemID.OIL_LAMP_LIT), item(ItemID.OIL_LANTERN_LIT), item(ItemID.BULLSEYE_LANTERN_LIT), item(ItemID.TOG_SAPPHIRE_LANTERN_LIT), item(ItemID.BULLSEYE_LANTERN_LIT_LUNAR_QUEST), item(ItemID.CAVE_GOBLIN_MINING_HELMET_LIT), item(ItemID.SKILLCAPE_FIREMAKING), item(ItemID.SKILLCAPE_FIREMAKING_TRIMMED), item(ItemID.SEERS_HEADBAND_EASY), item(ItemID.SEERS_HEADBAND_MEDIUM), item(ItemID.SEERS_HEADBAND_HARD), item(ItemID.SEERS_HEADBAND_ELITE), item(ItemID.WINT_TORCH), item(ItemID.WINT_TORCH_OFFHAND), item(ItemID.SKILLCAPE_MAX), item(ItemID.SKILLCAPE_MAX_WORN), item(ItemID.ABYSSAL_LANTERN_NORMAL), item(ItemID.ABYSSAL_LANTERN_NORMAL_BLUE), item(ItemID.ABYSSAL_LANTERN_NORMAL_RED), item(ItemID.ABYSSAL_LANTERN_NORMAL_WHITE), item(ItemID.ABYSSAL_LANTERN_NORMAL_PURPLE), item(ItemID.ABYSSAL_LANTERN_NORMAL_GREEN), item(ItemID.ABYSSAL_LANTERN_OAK), item(ItemID.ABYSSAL_LANTERN_WILLOW), item(ItemID.ABYSSAL_LANTERN_MAPLE), item(ItemID.ABYSSAL_LANTERN_YEW), item(ItemID.ABYSSAL_LANTERN_BLISTERWOOD), item(ItemID.ABYSSAL_LANTERN_MAGIC), item(ItemID.ABYSSAL_LANTERN_REDWOOD), item(ItemID.LEAGUE_CLUE_COMPASS_TELEPORT)); }
    return ClueScrollOverlay.__f_HAS_LIGHT;
  }
  static set HAS_LIGHT(v) { ClueScrollOverlay.__f_HAS_LIGHT = v; ClueScrollOverlay.__f_HAS_LIGHT_done = true; }
  static __f_TITLED_CONTENT_COLOR_done = false;
  static get TITLED_CONTENT_COLOR() {
    if (!ClueScrollOverlay.__f_TITLED_CONTENT_COLOR_done) { ClueScrollOverlay.__f_TITLED_CONTENT_COLOR_done = true; ClueScrollOverlay.__f_TITLED_CONTENT_COLOR = new Color(190, 190, 190); }
    return ClueScrollOverlay.__f_TITLED_CONTENT_COLOR;
  }
  static set TITLED_CONTENT_COLOR(v) { ClueScrollOverlay.__f_TITLED_CONTENT_COLOR = v; ClueScrollOverlay.__f_TITLED_CONTENT_COLOR_done = true; }
  plugin;
  client;

  static __ctorParams = {
    2: [{ type: "ClueScrollPlugin", ctor: () => ClueScrollPlugin }, { type: "Client" }],
  };

  constructor(plugin, client) {
    super(this.plugin);
    (this.plugin = plugin);
    (this.client = client);
    setPriority(PRIORITY_LOW);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Clue Scroll overlay");
    addMenuEntry(RUNELITE_OVERLAY, "Reset", "Clue Scroll overlay", (e) => plugin.resetClue(true));
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClueScrollOverlay.__clinitDone) return;
    ClueScrollOverlay.__clinitDone = true;
  }

  render(graphics) {
    let clue = this.plugin.getClue();
    if ((clue == null))
    {
      return null;
    }
    panelComponent.setPreferredSize(new Dimension(ComponentConstants.STANDARD_WIDTH, 0));
    clue.makeOverlayHint(panelComponent, this.plugin);
    let inventoryItems = this.plugin.getInventoryItems();
    let equippedItems = this.plugin.getEquippedItems();
    if ((clue.isRequiresSpade() && (inventoryItems != null)))
    {
      if ((!ClueScrollOverlay.HAS_SPADE.fulfilledBy(inventoryItems)))
      {
        panelComponent.getChildren().add(LineComponent.builder().left("").build());
        panelComponent.getChildren().add(LineComponent.builder().left("Requires Spade!").leftColor(Color.RED).build());
      }
    }
    if ((clue.isRequiresLight() && ((((clue.getFirePitVarbitId() == (-1)) || (this.client.getVarbitValue(clue.getFirePitVarbitId()) != 1)) && ((inventoryItems == null) || (!ClueScrollOverlay.HAS_LIGHT.fulfilledBy(inventoryItems)))) && ((equippedItems == null) || (!ClueScrollOverlay.HAS_LIGHT.fulfilledBy(equippedItems))))))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("").build());
      panelComponent.getChildren().add(LineComponent.builder().left("Requires Light Source!").leftColor(Color.RED).build());
    }
    if ((clue.getEnemy() != null))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("").build());
      panelComponent.getChildren().add(LineComponent.builder().left(clue.getEnemy().getText()).leftColor(Color.YELLOW).build());
    }
    return super.render(graphics);
  }

}

export const TITLED_CONTENT_COLOR = ClueScrollOverlay.TITLED_CONTENT_COLOR;

