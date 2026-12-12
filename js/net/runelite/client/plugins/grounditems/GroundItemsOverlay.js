import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { WorldView } from '../../../api/WorldView.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { DespawnTimerMode } from './config/DespawnTimerMode.js';
import { MENU } from './config/ItemHighlightMode.js';
import { NONE } from './config/ItemHighlightMode.js';
import { OwnershipFilterMode } from './config/OwnershipFilterMode.js';
import { PriceDisplayMode } from './config/PriceDisplayMode.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { BackgroundComponent } from '../../ui/overlay/components/BackgroundComponent.js';
import { ProgressPieComponent } from '../../ui/overlay/components/ProgressPieComponent.js';
import { TextComponent } from '../../ui/overlay/components/TextComponent.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { GroundItem } from './GroundItem.js';
import { GroundItemsConfig } from './GroundItemsConfig.js';
import { GroundItemsPlugin } from './GroundItemsPlugin.js';

export class GroundItemsOverlay extends Overlay {
  static __f_MAX_DISTANCE_done = false;
  static get MAX_DISTANCE() {
    if (!GroundItemsOverlay.__f_MAX_DISTANCE_done) { GroundItemsOverlay.__f_MAX_DISTANCE_done = true; GroundItemsOverlay.__f_MAX_DISTANCE = 2500; }
    return GroundItemsOverlay.__f_MAX_DISTANCE;
  }
  static set MAX_DISTANCE(v) { GroundItemsOverlay.__f_MAX_DISTANCE = v; GroundItemsOverlay.__f_MAX_DISTANCE_done = true; }
  static __f_OFFSET_Z_done = false;
  static get OFFSET_Z() {
    if (!GroundItemsOverlay.__f_OFFSET_Z_done) { GroundItemsOverlay.__f_OFFSET_Z_done = true; GroundItemsOverlay.__f_OFFSET_Z = 20; }
    return GroundItemsOverlay.__f_OFFSET_Z;
  }
  static set OFFSET_Z(v) { GroundItemsOverlay.__f_OFFSET_Z = v; GroundItemsOverlay.__f_OFFSET_Z_done = true; }
  static __f_STRING_GAP_done = false;
  static get STRING_GAP() {
    if (!GroundItemsOverlay.__f_STRING_GAP_done) { GroundItemsOverlay.__f_STRING_GAP_done = true; GroundItemsOverlay.__f_STRING_GAP = 15; }
    return GroundItemsOverlay.__f_STRING_GAP;
  }
  static set STRING_GAP(v) { GroundItemsOverlay.__f_STRING_GAP = v; GroundItemsOverlay.__f_STRING_GAP_done = true; }
  static __f_RECTANGLE_SIZE_done = false;
  static get RECTANGLE_SIZE() {
    if (!GroundItemsOverlay.__f_RECTANGLE_SIZE_done) { GroundItemsOverlay.__f_RECTANGLE_SIZE_done = true; GroundItemsOverlay.__f_RECTANGLE_SIZE = 8; }
    return GroundItemsOverlay.__f_RECTANGLE_SIZE;
  }
  static set RECTANGLE_SIZE(v) { GroundItemsOverlay.__f_RECTANGLE_SIZE = v; GroundItemsOverlay.__f_RECTANGLE_SIZE_done = true; }
  static __f_PUBLIC_TIMER_COLOR_done = false;
  static get PUBLIC_TIMER_COLOR() {
    if (!GroundItemsOverlay.__f_PUBLIC_TIMER_COLOR_done) { GroundItemsOverlay.__f_PUBLIC_TIMER_COLOR_done = true; GroundItemsOverlay.__f_PUBLIC_TIMER_COLOR = Color.YELLOW; }
    return GroundItemsOverlay.__f_PUBLIC_TIMER_COLOR;
  }
  static set PUBLIC_TIMER_COLOR(v) { GroundItemsOverlay.__f_PUBLIC_TIMER_COLOR = v; GroundItemsOverlay.__f_PUBLIC_TIMER_COLOR_done = true; }
  static __f_PRIVATE_TIMER_COLOR_done = false;
  static get PRIVATE_TIMER_COLOR() {
    if (!GroundItemsOverlay.__f_PRIVATE_TIMER_COLOR_done) { GroundItemsOverlay.__f_PRIVATE_TIMER_COLOR_done = true; GroundItemsOverlay.__f_PRIVATE_TIMER_COLOR = Color.GREEN; }
    return GroundItemsOverlay.__f_PRIVATE_TIMER_COLOR;
  }
  static set PRIVATE_TIMER_COLOR(v) { GroundItemsOverlay.__f_PRIVATE_TIMER_COLOR = v; GroundItemsOverlay.__f_PRIVATE_TIMER_COLOR_done = true; }
  static __f_TIMER_OVERLAY_DIAMETER_done = false;
  static get TIMER_OVERLAY_DIAMETER() {
    if (!GroundItemsOverlay.__f_TIMER_OVERLAY_DIAMETER_done) { GroundItemsOverlay.__f_TIMER_OVERLAY_DIAMETER_done = true; GroundItemsOverlay.__f_TIMER_OVERLAY_DIAMETER = 10; }
    return GroundItemsOverlay.__f_TIMER_OVERLAY_DIAMETER;
  }
  static set TIMER_OVERLAY_DIAMETER(v) { GroundItemsOverlay.__f_TIMER_OVERLAY_DIAMETER = v; GroundItemsOverlay.__f_TIMER_OVERLAY_DIAMETER_done = true; }
  client;
  plugin;
  config;
  itemStringBuilder = new StringBuilder();
  backgroundComponent = new BackgroundComponent();
  textComponent = new TextComponent();
  progressPieComponent = new ProgressPieComponent();
  offsetMap = new HashMap();

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "GroundItemsPlugin", ctor: () => GroundItemsPlugin }, { type: "GroundItemsConfig", ctor: () => GroundItemsConfig }],
  };

  constructor(client, plugin, config) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GroundItemsOverlay.__clinitDone) return;
    GroundItemsOverlay.__clinitDone = true;
  }

  render(graphics) {
    let dontShowOverlay = ((((this.config.itemHighlightMode() == MENU) || (this.config.itemHighlightMode() == NONE)) || this.plugin.isHideAll()) && (!this.plugin.isHotKeyPressed()));
    if ((dontShowOverlay && (!this.config.highlightTiles())))
    {
      return null;
    }
    let fm = graphics.getFontMetrics();
    let player = this.client.getLocalPlayer();
    if ((player == null))
    {
      return null;
    }
    this.offsetMap.clear();
    let mousePos = this.client.getMouseCanvasPosition();
    let groundItemList = this.plugin.getCollectedGroundItems().values();
    let topGroundItem = null;
    if (this.plugin.isHotKeyPressed())
    {
      (groundItemList = new ArrayList(groundItemList));
      let awtMousePos = new java.awt.Point(mousePos.getX(), mousePos.getY());
      let groundItem = null;
      for (const item of groundItemList)
      {
        item.setOffset(this.offsetMap.compute(item.getItemLayer().getWorldLocation(), (k, v) => ((v != null) ? (v + 1) : 0)));
        if ((groundItem != null))
        {
          continue;
        }
        if ((((this.plugin.getTextBoxBounds() != null) && __eq(item, this.plugin.getTextBoxBounds().getValue())) && this.plugin.getTextBoxBounds().getKey().contains(awtMousePos)))
        {
          (groundItem = item);
          continue;
        }
        if ((((this.plugin.getHiddenBoxBounds() != null) && __eq(item, this.plugin.getHiddenBoxBounds().getValue())) && this.plugin.getHiddenBoxBounds().getKey().contains(awtMousePos)))
        {
          (groundItem = item);
          continue;
        }
        if ((((this.plugin.getHighlightBoxBounds() != null) && __eq(item, this.plugin.getHighlightBoxBounds().getValue())) && this.plugin.getHighlightBoxBounds().getKey().contains(awtMousePos)))
        {
          (groundItem = item);
        }
      }
      if ((groundItem != null))
      {
        groundItemList.remove(groundItem);
        groundItemList.add(groundItem);
        (topGroundItem = groundItem);
      }
    }
    this.plugin.setTextBoxBounds(null);
    this.plugin.setHiddenBoxBounds(null);
    this.plugin.setHighlightBoxBounds(null);
    let localLocation = player.getLocalLocation();
    let groundItemTimers = this.config.groundItemTimers();
    let outline = this.config.textOutline();
    let ownershipFilterMode = this.config.ownershipFilterMode();
    let accountType = this.client.getVarbitValue(VarbitID.IRONMAN);
    for (const item of groundItemList)
    {
      let wv = item.getItemLayer().getWorldView();
      let groundPoint = LocalPoint.fromWorld(wv, item.getItemLayer().getWorldLocation());
      if ((((groundPoint == null) || ((groundPoint.getWorldView() == WorldView.TOPLEVEL) && (localLocation.distanceTo(groundPoint) > GroundItemsOverlay.MAX_DISTANCE))) || (!this.plugin.shouldDisplayItem(ownershipFilterMode, item.getOwnership(), accountType))))
      {
        continue;
      }
      this.plugin.updateItemColor(item);
      if (((!item.highlighted) && (!this.plugin.isHotKeyPressed())))
      {
        if (item.hidden)
        {
          continue;
        }
        if (this.config.showHighlightedOnly())
        {
          continue;
        }
      }
      let color = item.color;
      if (this.config.highlightTiles())
      {
        let poly = Perspective.getCanvasTilePoly(this.client, groundPoint, item.getItemLayer().getHeight());
        if ((poly != null))
        {
          OverlayUtil.renderPolygon(graphics, poly, color);
        }
      }
      if (dontShowOverlay)
      {
        continue;
      }
      this.itemStringBuilder.append(item.getName());
      if ((item.getQuantity() > 1))
      {
        this.itemStringBuilder.append(" (").append(QuantityFormatter.quantityToStackSize(item.getQuantity())).append(41);
      }
      if ((item.getId() != ItemID.COINS))
      {
        let displayMode = this.config.priceDisplayMode();
        if ((displayMode == PriceDisplayMode.BOTH))
        {
          if ((item.getGePrice() > 0))
          {
            this.itemStringBuilder.append(" (GE: ").append(QuantityFormatter.quantityToStackSize(item.getGePrice())).append(" gp)");
          }
          if ((item.getHaPrice() > 0))
          {
            this.itemStringBuilder.append(" (HA: ").append(QuantityFormatter.quantityToStackSize(item.getHaPrice())).append(" gp)");
          }
        }
        else
        if ((displayMode != PriceDisplayMode.OFF))
        {
          let price = ((displayMode == PriceDisplayMode.GE) ? item.getGePrice() : item.getHaPrice());
          if ((price > 0))
          {
            this.itemStringBuilder.append(" (").append(QuantityFormatter.quantityToStackSize(price)).append(" gp)");
          }
        }
      }
      let itemString = this.itemStringBuilder.toString();
      this.itemStringBuilder.setLength(0);
      let textPoint = Perspective.getCanvasTextLocation(this.client, graphics, groundPoint, itemString, (item.getItemLayer().getHeight() + GroundItemsOverlay.OFFSET_Z));
      if ((textPoint == null))
      {
        continue;
      }
      let offset = (this.plugin.isHotKeyPressed() ? item.getOffset() : this.offsetMap.compute(item.getItemLayer().getWorldLocation(), (k, v) => ((v != null) ? (v + 1) : 0)));
      let textX = textPoint.getX();
      let textY = (textPoint.getY() - (GroundItemsOverlay.STRING_GAP * offset));
      if (this.plugin.isHotKeyPressed())
      {
        let stringWidth = fm.stringWidth(itemString);
        let stringHeight = fm.getHeight();
        let x = (textX - 2);
        let y = ((textY - stringHeight) - 2);
        let width = (stringWidth + 4);
        let height = (stringHeight + 4);
        let itemBounds = new Rectangle(x, y, width, height);
        (x += (width + 2));
        (y = (textY - (Math.trunc((GroundItemsOverlay.RECTANGLE_SIZE + stringHeight) / 2))));
        (width = (height = GroundItemsOverlay.RECTANGLE_SIZE));
        let itemHiddenBox = new Rectangle(x, y, width, height);
        (x += (width + 2));
        let itemHighlightBox = new Rectangle(x, y, width, height);
        let mouseInBox = itemBounds.contains(mousePos.getX(), mousePos.getY());
        let mouseInHiddenBox = itemHiddenBox.contains(mousePos.getX(), mousePos.getY());
        let mouseInHighlightBox = itemHighlightBox.contains(mousePos.getX(), mousePos.getY());
        if (mouseInBox)
        {
          this.plugin.setTextBoxBounds(new SimpleEntry(itemBounds, item));
        }
        else
        if (mouseInHiddenBox)
        {
          this.plugin.setHiddenBoxBounds(new SimpleEntry(itemHiddenBox, item));
        }
        else
        if (mouseInHighlightBox)
        {
          this.plugin.setHighlightBoxBounds(new SimpleEntry(itemHighlightBox, item));
        }
        let topItem = (topGroundItem == item);
        if ((topItem && ((mouseInBox || mouseInHiddenBox) || mouseInHighlightBox)))
        {
          this.backgroundComponent.setRectangle(itemBounds);
          this.backgroundComponent.render(graphics);
        }
        this.drawRectangle(graphics, itemHiddenBox, ((topItem && mouseInHiddenBox) ? Color.RED : color), item.hidden, true);
        this.drawRectangle(graphics, itemHighlightBox, ((topItem && mouseInHighlightBox) ? Color.GREEN : color), item.highlighted, false);
      }
      if (((groundItemTimers == DespawnTimerMode.PIE) || this.plugin.isHotKeyPressed()))
      {
        this.drawTimerPieOverlay(graphics, textX, textY, item);
      }
      else
      if (((groundItemTimers == DespawnTimerMode.SECONDS) || (groundItemTimers == DespawnTimerMode.TICKS)))
      {
        let despawnTime = this.calculateDespawnTime(item);
        let timerColor = this.getItemTimerColor(item);
        if (((despawnTime != null) && (timerColor != null)))
        {
          let despawnTimeMillis = (despawnTime.toEpochMilli() - Instant.now().toEpochMilli());
          let timerText;
          if ((groundItemTimers == DespawnTimerMode.SECONDS))
          {
            (timerText = String.format(" - %.1f", (Math.trunc(despawnTimeMillis / 1000))));
          }
          else
          {
            (timerText = String.format(" - %d", (Math.trunc(despawnTimeMillis / 600))));
          }
          this.textComponent.setText(timerText);
          this.textComponent.setColor(timerColor);
          this.textComponent.setOutline(outline);
          this.textComponent.setPosition(new java.awt.Point((textX + fm.stringWidth(itemString)), textY));
          this.textComponent.render(graphics);
        }
      }
      this.textComponent.setText(itemString);
      this.textComponent.setColor(color);
      this.textComponent.setOutline(outline);
      this.textComponent.setPosition(new java.awt.Point(textX, textY));
      this.textComponent.render(graphics);
    }
    return null;
  }

  calculateDespawnTime(groundItem) {
    let spawnTime = groundItem.getSpawnTime();
    if ((spawnTime == null))
    {
      return null;
    }
    let despawnTime = spawnTime.plus(groundItem.getDespawnTime());
    if (Instant.now().isAfter(despawnTime))
    {
      return null;
    }
    return despawnTime;
  }

  getItemTimerColor(groundItem) {
    let spawnTime = groundItem.getSpawnTime();
    if ((spawnTime == null))
    {
      return null;
    }
    let now = Instant.now();
    let despawnTime = spawnTime.plus(groundItem.getDespawnTime());
    if (groundItem.isPrivate())
    {
      if (despawnTime.isAfter(now))
      {
        return GroundItemsOverlay.PRIVATE_TIMER_COLOR;
      }
      return null;
    }
    let visibleTime = spawnTime.plus(groundItem.getVisibleTime());
    if (visibleTime.isAfter(now))
    {
      return GroundItemsOverlay.PRIVATE_TIMER_COLOR;
    }
    if (despawnTime.isAfter(now))
    {
      return GroundItemsOverlay.PUBLIC_TIMER_COLOR;
    }
    return null;
  }

  drawTimerPieOverlay(graphics, textX, textY, groundItem) {
    let now = Instant.now();
    let spawnTime = groundItem.getSpawnTime();
    let despawnTime = this.calculateDespawnTime(groundItem);
    let fillColor = this.getItemTimerColor(groundItem);
    if ((((spawnTime == null) || (despawnTime == null)) || (fillColor == null)))
    {
      return;
    }
    let percent = ((now.toEpochMilli() - spawnTime.toEpochMilli()) / (despawnTime.toEpochMilli() - spawnTime.toEpochMilli()));
    this.progressPieComponent.setDiameter(GroundItemsOverlay.TIMER_OVERLAY_DIAMETER);
    let x = (textX - GroundItemsOverlay.TIMER_OVERLAY_DIAMETER);
    let y = (textY - (Math.trunc(GroundItemsOverlay.TIMER_OVERLAY_DIAMETER / 2)));
    this.progressPieComponent.setPosition(new Point(x, y));
    this.progressPieComponent.setFill(fillColor);
    this.progressPieComponent.setBorderColor(fillColor);
    this.progressPieComponent.setProgress((1 - percent));
    this.progressPieComponent.render(graphics);
  }

  drawRectangle(graphics, rect, color, inList, hiddenBox) {
    graphics.setColor(Color.BLACK);
    graphics.drawRect((rect.x + 1), (rect.y + 1), rect.width, rect.height);
    graphics.setColor(color);
    graphics.draw(rect);
    if (inList)
    {
      graphics.fill(rect);
    }
    graphics.setColor(Color.WHITE);
    graphics.drawLine((rect.x + 2), (rect.y + (Math.trunc(rect.height / 2))), ((rect.x + rect.width) - 2), (rect.y + (Math.trunc(rect.height / 2))));
    if ((!hiddenBox))
    {
      graphics.drawLine((rect.x + (Math.trunc(rect.width / 2))), (rect.y + 2), (rect.x + (Math.trunc(rect.width / 2))), ((rect.y + rect.height) - 2));
    }
  }

}

