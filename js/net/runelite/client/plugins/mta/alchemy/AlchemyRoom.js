import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { AlchemyItem } from './AlchemyItem.js';
import { AlchemyRoomTimer } from './AlchemyRoomTimer.js';
import { Cupboard } from './Cupboard.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { Objects } from '../../../../../../../tools/runtime/java/util/Objects.js';
import { ChatMessageType } from '../../../../api/ChatMessageType.js';
import { Client } from '../../../../api/Client.js';
import { GameObject } from '../../../../api/GameObject.js';
import { GameState } from '../../../../api/GameState.js';
import { Perspective } from '../../../../api/Perspective.js';
import { Player } from '../../../../api/Player.js';
import { Point } from '../../../../api/Point.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../../api/events/ChatMessage.js';
import { GameObjectSpawned } from '../../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../../api/events/GameTick.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { ObjectID } from '../../../../api/gameval/ObjectID.js';
import { Widget } from '../../../../api/widgets/Widget.js';
import { WidgetItem } from '../../../../api/widgets/WidgetItem.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { MTAConfig } from '../MTAConfig.js';
import { MTAPlugin } from '../MTAPlugin.js';
import { MTARoom } from '../MTARoom.js';
import { InfoBoxManager } from '../../../ui/overlay/infobox/InfoBoxManager.js';
import { Double } from '../../../../../../../tools/runtime/java/lang/Double.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class AlchemyRoom extends MTARoom {
  static __f_MTA_ALCH_REGION_done = false;
  static get MTA_ALCH_REGION() {
    if (!AlchemyRoom.__f_MTA_ALCH_REGION_done) { AlchemyRoom.__f_MTA_ALCH_REGION_done = true; AlchemyRoom.__f_MTA_ALCH_REGION = 13462; }
    return AlchemyRoom.__f_MTA_ALCH_REGION;
  }
  static set MTA_ALCH_REGION(v) { AlchemyRoom.__f_MTA_ALCH_REGION = v; AlchemyRoom.__f_MTA_ALCH_REGION_done = true; }
  static __f_IMAGE_Z_OFFSET_done = false;
  static get IMAGE_Z_OFFSET() {
    if (!AlchemyRoom.__f_IMAGE_Z_OFFSET_done) { AlchemyRoom.__f_IMAGE_Z_OFFSET_done = true; AlchemyRoom.__f_IMAGE_Z_OFFSET = 150; }
    return AlchemyRoom.__f_IMAGE_Z_OFFSET;
  }
  static set IMAGE_Z_OFFSET(v) { AlchemyRoom.__f_IMAGE_Z_OFFSET = v; AlchemyRoom.__f_IMAGE_Z_OFFSET_done = true; }
  static __f_NUM_CUPBOARDS_done = false;
  static get NUM_CUPBOARDS() {
    if (!AlchemyRoom.__f_NUM_CUPBOARDS_done) { AlchemyRoom.__f_NUM_CUPBOARDS_done = true; AlchemyRoom.__f_NUM_CUPBOARDS = 6; }
    return AlchemyRoom.__f_NUM_CUPBOARDS;
  }
  static set NUM_CUPBOARDS(v) { AlchemyRoom.__f_NUM_CUPBOARDS = v; AlchemyRoom.__f_NUM_CUPBOARDS_done = true; }
  static __f_INFO_ITEM_START_done = false;
  static get INFO_ITEM_START() {
    if (!AlchemyRoom.__f_INFO_ITEM_START_done) { AlchemyRoom.__f_INFO_ITEM_START_done = true; AlchemyRoom.__f_INFO_ITEM_START = 7; }
    return AlchemyRoom.__f_INFO_ITEM_START;
  }
  static set INFO_ITEM_START(v) { AlchemyRoom.__f_INFO_ITEM_START = v; AlchemyRoom.__f_INFO_ITEM_START_done = true; }
  static __f_INFO_POINT_START_done = false;
  static get INFO_POINT_START() {
    if (!AlchemyRoom.__f_INFO_POINT_START_done) { AlchemyRoom.__f_INFO_POINT_START_done = true; AlchemyRoom.__f_INFO_POINT_START = 12; }
    return AlchemyRoom.__f_INFO_POINT_START;
  }
  static set INFO_POINT_START(v) { AlchemyRoom.__f_INFO_POINT_START = v; AlchemyRoom.__f_INFO_POINT_START_done = true; }
  static __f_INFO_LENGTH_done = false;
  static get INFO_LENGTH() {
    if (!AlchemyRoom.__f_INFO_LENGTH_done) { AlchemyRoom.__f_INFO_LENGTH_done = true; AlchemyRoom.__f_INFO_LENGTH = 5; }
    return AlchemyRoom.__f_INFO_LENGTH;
  }
  static set INFO_LENGTH(v) { AlchemyRoom.__f_INFO_LENGTH = v; AlchemyRoom.__f_INFO_LENGTH_done = true; }
  static __f_BEST_POINTS_done = false;
  static get BEST_POINTS() {
    if (!AlchemyRoom.__f_BEST_POINTS_done) { AlchemyRoom.__f_BEST_POINTS_done = true; AlchemyRoom.__f_BEST_POINTS = 30; }
    return AlchemyRoom.__f_BEST_POINTS;
  }
  static set BEST_POINTS(v) { AlchemyRoom.__f_BEST_POINTS = v; AlchemyRoom.__f_BEST_POINTS_done = true; }
  static __f_YOU_FOUND_done = false;
  static get YOU_FOUND() {
    if (!AlchemyRoom.__f_YOU_FOUND_done) { AlchemyRoom.__f_YOU_FOUND_done = true; AlchemyRoom.__f_YOU_FOUND = "You found:"; }
    return AlchemyRoom.__f_YOU_FOUND;
  }
  static set YOU_FOUND(v) { AlchemyRoom.__f_YOU_FOUND = v; AlchemyRoom.__f_YOU_FOUND_done = true; }
  static __f_EMPTY_done = false;
  static get EMPTY() {
    if (!AlchemyRoom.__f_EMPTY_done) { AlchemyRoom.__f_EMPTY_done = true; AlchemyRoom.__f_EMPTY = "The cupboard is empty."; }
    return AlchemyRoom.__f_EMPTY;
  }
  static set EMPTY(v) { AlchemyRoom.__f_EMPTY = v; AlchemyRoom.__f_EMPTY_done = true; }
  cupboards = new Array(AlchemyRoom.NUM_CUPBOARDS);
  plugin;
  client;
  itemManager;
  infoBoxManager;
  best;
  suggestion;
  hintSet;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    5: [{ type: "Client" }, { type: "MTAConfig" }, { type: "MTAPlugin", ctor: () => MTAPlugin }, { type: "ItemManager", ctor: () => ItemManager }, { type: "InfoBoxManager", ctor: () => InfoBoxManager }],
  };

  constructor(client, config, plugin, itemManager, infoBoxManager) {
    super(config);
    (this.client = client);
    (this.plugin = plugin);
    (this.itemManager = itemManager);
    (this.infoBoxManager = infoBoxManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AlchemyRoom.__clinitDone) return;
    AlchemyRoom.__clinitDone = true;
  }

  onGameTick(event) {
    if (((!this.inside()) || (!config.alchemy())))
    {
      return;
    }
    let bestItem = this.getBest();
    if (((this.best == null) || (this.best != bestItem)))
    {
      if ((this.best != null))
      {
        this.infoBoxManager.removeIf((e) => (e instanceof AlchemyRoomTimer));
        this.infoBoxManager.addInfoBox(new AlchemyRoomTimer(this.plugin));
      }
      AlchemyRoom.log.debug("Item change to {}!", this.best);
      (this.best = bestItem);
      Arrays.stream(this.cupboards).filter(__mref(Objects, "nonNull")).forEach((e) => (e.alchemyItem = AlchemyItem.UNKNOWN));
      this.client.clearHintArrow();
    }
    (this.suggestion = this.getSuggestion());
  }

  onGameObjectSpawned(event) {
    if ((!this.inside()))
    {
      return;
    }
    let spawn = event.getGameObject();
    let cupboardId;
    switch (spawn.getId()) {
      case ObjectID.MAGICTRAINING_ALCHEM_CUPBOARD0:
      case ObjectID.MAGICTRAINING_ALCHEM_CUPBOARD0_OPEN:
      case ObjectID.MAGICTRAINING_ALCHEM_CUPBOARD1:
      case ObjectID.MAGICTRAINING_ALCHEM_CUPBOARD1_OPEN:
      case ObjectID.MAGICTRAINING_ALCHEM_CUPBOARD2:
      case ObjectID.MAGICTRAINING_ALCHEM_CUPBOARD2_OPEN:
      case ObjectID.MAGICTRAINING_ALCHEM_CUPBOARD3:
      case ObjectID.MAGICTRAINING_ALCHEM_CUPBOARD3_OPEN:
      case ObjectID.MAGICTRAINING_ALCHEM_CUPBOARD4:
      case ObjectID.MAGICTRAINING_ALCHEM_CUPBOARD4_OPEN:
      case ObjectID.MAGICTRAINING_ALCHEM_CUPBOARD5:
      case ObjectID.MAGICTRAINING_ALCHEM_CUPBOARD5_OPEN:
      default:
    }
    let cupboard = this.cupboards[cupboardId];
    if ((cupboard != null))
    {
      (cupboard.gameObject = spawn);
    }
    else
    {
      (cupboard = new Cupboard());
      (cupboard.gameObject = spawn);
      (cupboard.alchemyItem = AlchemyItem.UNKNOWN);
      (this.cupboards[cupboardId] = cupboard);
    }
  }

  onGameStateChanged(gameStateChanged) {
    if ((gameStateChanged.getGameState() == GameState.LOGGED_IN))
    {
      if ((!this.inside()))
      {
        this.reset();
        if (this.hintSet)
        {
          this.client.clearHintArrow();
          (this.hintSet = false);
        }
      }
    }
  }

  onChatMessage(wrapper) {
    if (((!this.inside()) || (!config.alchemy())))
    {
      return;
    }
    let message = wrapper.getMessage();
    if ((wrapper.getType() == ChatMessageType.GAMEMESSAGE))
    {
      if (message.contains(AlchemyRoom.YOU_FOUND))
      {
        let item = message.replace(AlchemyRoom.YOU_FOUND, "").trim();
        let alchemyItem = AlchemyItem.find(item);
        let clicked = this.getClicked();
        if ((clicked.alchemyItem != alchemyItem))
        {
          this.fill(clicked, alchemyItem);
        }
      }
      else
      if (__eq(message, AlchemyRoom.EMPTY))
      {
        let clicked = this.getClicked();
        if ((clicked.alchemyItem != AlchemyItem.EMPTY))
        {
          this.fill(clicked, AlchemyItem.EMPTY);
        }
      }
    }
  }

  reset() {
    Arrays.fill(this.cupboards, null);
  }

  inside() {
    let player = this.client.getLocalPlayer();
    return (((player != null) && (player.getWorldLocation().getRegionID() == AlchemyRoom.MTA_ALCH_REGION)) && (player.getWorldLocation().getPlane() == 2));
  }

  getBest() {
    for (let i = 0; (i < AlchemyRoom.INFO_LENGTH); (i++))
    {
      let textWidget = this.client.getWidget(InterfaceID.MAGICTRAINING_ALCHEM, (AlchemyRoom.INFO_ITEM_START + i));
      if ((textWidget == null))
      {
        return null;
      }
      let item = textWidget.getText();
      let pointsWidget = this.client.getWidget(InterfaceID.MAGICTRAINING_ALCHEM, (AlchemyRoom.INFO_POINT_START + i));
      let points = Integer.parseInt(pointsWidget.getText());
      if ((points == AlchemyRoom.BEST_POINTS))
      {
        return AlchemyItem.find(item);
      }
    }
    return null;
  }

  getClicked() {
    let nearest = null;
    let distance = Double.MAX_VALUE;
    let mine = this.client.getLocalPlayer().getWorldLocation();
    for (const cupboard of this.cupboards)
    {
      if ((cupboard == null))
      {
        continue;
      }
      let objectDistance = cupboard.gameObject.getWorldLocation().distanceTo(mine);
      if (((nearest == null) || (objectDistance < distance)))
      {
        (nearest = cupboard);
        (distance = objectDistance);
      }
    }
    return nearest;
  }

  fill(cupboard, alchemyItem) {
    let idx = Arrays.asList(this.cupboards).indexOf(cupboard);
    (idx != (-1));
    let itemIdx = alchemyItem.ordinal();
    AlchemyRoom.log.debug("Filling cupboard {} with {}", idx, alchemyItem);
    for (let i = 0; (i < AlchemyRoom.NUM_CUPBOARDS); (i++))
    {
      let cupIdx = ((idx + i) % AlchemyRoom.NUM_CUPBOARDS);
      let itemIndex = ((itemIdx + i) % AlchemyRoom.NUM_CUPBOARDS);
      (this.cupboards[cupIdx].alchemyItem = ((itemIndex <= 4) ? AlchemyItem.values()[itemIndex] : AlchemyItem.EMPTY));
    }
  }

  under(graphics) {
    if ((((!getConfig().alchemy()) || (this.best == null)) || (!this.inside())))
    {
      return;
    }
    let found = false;
    for (const cupboard of this.cupboards)
    {
      if ((cupboard == null))
      {
        continue;
      }
      let object = cupboard.gameObject;
      let alchemyItem = cupboard.alchemyItem;
      if ((alchemyItem == AlchemyItem.EMPTY))
      {
        continue;
      }
      if ((alchemyItem == this.best))
      {
        this.client.setHintArrow(object.getWorldLocation());
        (found = true);
        (this.hintSet = true);
      }
      let image = this.itemManager.getImage(alchemyItem.getId());
      let canvasLoc = Perspective.getCanvasImageLocation(this.client, object.getLocalLocation(), image, AlchemyRoom.IMAGE_Z_OFFSET);
      if ((canvasLoc != null))
      {
        graphics.drawImage(image, canvasLoc.getX(), canvasLoc.getY(), null);
      }
    }
    if (((!found) && (this.suggestion != null)))
    {
      this.client.setHintArrow(this.suggestion.gameObject.getWorldLocation());
      (this.hintSet = true);
    }
  }

  getSuggestion() {
    if ((this.best != null))
    {
      for (const cupboard of this.cupboards)
      {
        if (((cupboard != null) && (cupboard.alchemyItem == this.best)))
        {
          return cupboard;
        }
      }
    }
    return null;
  }

  renderItemOverlay(graphics, itemId, widgetItem) {
    this.inside();
    if ((((this.best == null) || (this.best.getId() != itemId)) || (!config.alchemy())))
    {
      return;
    }
    this.drawItem(graphics, widgetItem, Color.GREEN);
  }

  drawItem(graphics, item, border) {
    let bounds = item.getCanvasBounds();
    graphics.setColor(border);
    graphics.draw(bounds);
  }

}

