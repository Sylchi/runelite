import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { EnumComposition } from '../../../api/EnumComposition.js';
import { EnumID } from '../../../api/EnumID.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { Point } from '../../../api/Point.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { WidgetItem } from '../../../api/widgets/WidgetItem.js';
import { ItemManager } from '../../game/ItemManager.js';
import { FontManager } from '../../ui/FontManager.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { WidgetItemOverlay } from '../../ui/overlay/WidgetItemOverlay.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { RunepouchConfig } from './RunepouchConfig.js';

export class RunepouchOverlay extends WidgetItemOverlay {
  static __f_NUM_SLOTS_done = false;
  static get NUM_SLOTS() {
    if (!RunepouchOverlay.__f_NUM_SLOTS_done) { RunepouchOverlay.__f_NUM_SLOTS_done = true; RunepouchOverlay.__f_NUM_SLOTS = 6; }
    return RunepouchOverlay.__f_NUM_SLOTS;
  }
  static set NUM_SLOTS(v) { RunepouchOverlay.__f_NUM_SLOTS = v; RunepouchOverlay.__f_NUM_SLOTS_done = true; }
  static __f_AMOUNT_VARBITS_done = false;
  static get AMOUNT_VARBITS() {
    if (!RunepouchOverlay.__f_AMOUNT_VARBITS_done) { RunepouchOverlay.__f_AMOUNT_VARBITS_done = true; RunepouchOverlay.__f_AMOUNT_VARBITS = [VarbitID.RUNE_POUCH_QUANTITY_1, VarbitID.RUNE_POUCH_QUANTITY_2, VarbitID.RUNE_POUCH_QUANTITY_3, VarbitID.RUNE_POUCH_QUANTITY_4, VarbitID.RUNE_POUCH_QUANTITY_5, VarbitID.RUNE_POUCH_QUANTITY_6]; }
    return RunepouchOverlay.__f_AMOUNT_VARBITS;
  }
  static set AMOUNT_VARBITS(v) { RunepouchOverlay.__f_AMOUNT_VARBITS = v; RunepouchOverlay.__f_AMOUNT_VARBITS_done = true; }
  static __f_RUNE_VARBITS_done = false;
  static get RUNE_VARBITS() {
    if (!RunepouchOverlay.__f_RUNE_VARBITS_done) { RunepouchOverlay.__f_RUNE_VARBITS_done = true; RunepouchOverlay.__f_RUNE_VARBITS = [VarbitID.RUNE_POUCH_TYPE_1, VarbitID.RUNE_POUCH_TYPE_2, VarbitID.RUNE_POUCH_TYPE_3, VarbitID.RUNE_POUCH_TYPE_4, VarbitID.RUNE_POUCH_TYPE_5, VarbitID.RUNE_POUCH_TYPE_6]; }
    return RunepouchOverlay.__f_RUNE_VARBITS;
  }
  static set RUNE_VARBITS(v) { RunepouchOverlay.__f_RUNE_VARBITS = v; RunepouchOverlay.__f_RUNE_VARBITS_done = true; }
  static __f_IMAGE_SIZE_done = false;
  static get IMAGE_SIZE() {
    if (!RunepouchOverlay.__f_IMAGE_SIZE_done) { RunepouchOverlay.__f_IMAGE_SIZE_done = true; RunepouchOverlay.__f_IMAGE_SIZE = 11; }
    return RunepouchOverlay.__f_IMAGE_SIZE;
  }
  static set IMAGE_SIZE(v) { RunepouchOverlay.__f_IMAGE_SIZE = v; RunepouchOverlay.__f_IMAGE_SIZE_done = true; }
  static __f_RUNE_IMAGES_done = false;
  static get RUNE_IMAGES() {
    if (!RunepouchOverlay.__f_RUNE_IMAGES_done) { RunepouchOverlay.__f_RUNE_IMAGES_done = true; RunepouchOverlay.__f_RUNE_IMAGES = [ImageUtil.loadImageResource((RunepouchOverlay).class, "air_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "water_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "earth_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "fire_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "mind_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "chaos_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "death_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "blood_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "cosmic_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "nature_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "law_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "body_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "soul_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "astral_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "mist_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "mud_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "dust_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "lava_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "steam_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "smoke_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "wrath_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "sunfire_rune.png"), ImageUtil.loadImageResource((RunepouchOverlay).class, "aether_rune.png")]; }
    return RunepouchOverlay.__f_RUNE_IMAGES;
  }
  static set RUNE_IMAGES(v) { RunepouchOverlay.__f_RUNE_IMAGES = v; RunepouchOverlay.__f_RUNE_IMAGES_done = true; }
  client;
  config;
  tooltipManager;
  itemManager;

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "RunepouchConfig", ctor: () => RunepouchConfig }, { type: "TooltipManager", ctor: () => TooltipManager }, { type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(client, config, tooltipManager, itemManager) {
    super(...arguments);
    (this.tooltipManager = tooltipManager);
    (this.client = client);
    (this.config = config);
    (this.itemManager = itemManager);
    showOnInventory();
    showOnBank();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RunepouchOverlay.__clinitDone) return;
    RunepouchOverlay.__clinitDone = true;
  }

  renderItemOverlay(graphics, itemId, widgetItem) {
    if (((((itemId != ItemID.BH_RUNE_POUCH) && (itemId != ItemID.BH_RUNE_POUCH_TROUVER)) && (itemId != ItemID.DIVINE_RUNE_POUCH)) && (itemId != ItemID.DIVINE_RUNE_POUCH_TROUVER)))
    {
      return;
    }
    let runeIds = new Int32Array(RunepouchOverlay.NUM_SLOTS);
    let amounts = new Int32Array(RunepouchOverlay.NUM_SLOTS);
    let runepouchEnum = this.client.getEnum(EnumID.RUNEPOUCH_RUNE);
    let num = 0;
    for (let i = 0; (i < RunepouchOverlay.NUM_SLOTS); (i++))
    {
      let amountVarbit = RunepouchOverlay.AMOUNT_VARBITS[i];
      let amount = this.client.getVarbitValue(amountVarbit);
      (amounts[i] = amount);
      let runeVarbit = RunepouchOverlay.RUNE_VARBITS[i];
      let runeId = this.client.getVarbitValue(runeVarbit);
      (runeIds[i] = runeId);
      if (((runeId != 0) && (amount > 0)))
      {
        (num++);
      }
    }
    if ((num == 0))
    {
      return;
    }
    let overlayMode = this.config.runePouchOverlayMode();
    if ((overlayMode != MOUSE_HOVER))
    {
      if ((num < 4))
      {
        this.renderList(graphics, widgetItem, runeIds, amounts);
      }
      else
      {
        this.renderGrid(graphics, widgetItem, runeIds, amounts, num);
      }
    }
    let mousePos = this.client.getMouseCanvasPosition();
    if ((widgetItem.getCanvasBounds().contains(mousePos.getX(), mousePos.getY()) && ((overlayMode == MOUSE_HOVER) || (overlayMode == BOTH))))
    {
      let tooltipBuilder = new StringBuilder();
      for (let i = 0; (i < RunepouchOverlay.NUM_SLOTS); (i++))
      {
        let runeId = runeIds[i];
        let amount = amounts[i];
        if (((runeId != 0) && (amount > 0)))
        {
          let rune = this.itemManager.getItemComposition(runepouchEnum.getIntValue(runeId));
          tooltipBuilder.append(amount).append(32).append(ColorUtil.wrapWithColorTag(rune.getName(), Color.YELLOW)).append("</br>");
        }
      }
      let tooltip = tooltipBuilder.toString();
      this.tooltipManager.add(new Tooltip(tooltip));
    }
  }

  renderList(graphics, widgetItem, runeIds, amounts) {
    graphics.setFont(FontManager.getRunescapeSmallFont());
    let location = widgetItem.getCanvasLocation();
    let runeNum = (-1);
    for (let i = 0; (i < RunepouchOverlay.NUM_SLOTS); (i++))
    {
      let runeId = runeIds[i];
      let amount = amounts[i];
      /* unhandled stmt postinc */;
      runeNum;
      let text = RunepouchOverlay.formatNumber(amount);
      let textX = (location.getX() + 11);
      let textY = ((location.getY() + 12) + ((graphics.getFontMetrics().getHeight() - 1) * runeNum));
      graphics.setColor(Color.BLACK);
      graphics.drawString(text, (textX + 1), (textY + 1));
      graphics.setColor(this.config.fontColor());
      graphics.drawString(text, textX, textY);
      let image = this.getRuneImage(runeId);
      if ((image != null))
      {
        OverlayUtil.renderImageLocation(graphics, new Point((location.getX() - 1), ((location.getY() + (graphics.getFontMetrics().getHeight() * runeNum)) - 1)), image);
      }
    }
  }

  renderGrid(graphics, widgetItem, runeIds, amounts, numRunes) {
    let location = widgetItem.getCanvasLocation();
    let c = 0;
    for (let i = 0; (i < RunepouchOverlay.NUM_SLOTS); (i++))
    {
      let runeId = runeIds[i];
      let amount = amounts[i];
      if (((runeId == (-1)) || (amount <= 0)))
      {
        continue;
      }
      let iconX = ((location.getX() + 2) + (((c % 2) == 1) ? ((RunepouchOverlay.IMAGE_SIZE + 2) + 2) : 0));
      let iconY = ((numRunes > 4) ? ((location.getY() - 1) + ((Math.trunc(c / 2)) * RunepouchOverlay.IMAGE_SIZE)) : ((location.getY() + 5) + ((c >= 2) ? (RunepouchOverlay.IMAGE_SIZE + 2) : 0)));
      (c++);
      let image = this.getRuneImage(runeId);
      if ((image != null))
      {
        OverlayUtil.renderImageLocation(graphics, new Point(iconX, iconY), image);
      }
      let height;
      let color;
      if ((amount < 1000))
      {
        (height = (Math.trunc(amount / 100)));
        (color = Color.RED);
      }
      else
      {
        (height = Math.min(10, (Math.trunc(amount / 1000))));
        (color = Color.GREEN);
      }
      graphics.setColor(color);
      graphics.fillRect((iconX + RunepouchOverlay.IMAGE_SIZE), ((iconY + 1) + (10 - height)), 2, height);
    }
  }

  getRuneImage(runeId) {
    (runeId--);
    return (((runeId >= 0) && (runeId < RunepouchOverlay.RUNE_IMAGES.length)) ? RunepouchOverlay.RUNE_IMAGES[runeId] : null);
  }

  static formatNumber(amount) {
    RunepouchOverlay.__clinit();
    return ((amount < 1000) ? String.valueOf(amount) : ((Math.trunc(amount / 1000)) + "K"));
  }

}

