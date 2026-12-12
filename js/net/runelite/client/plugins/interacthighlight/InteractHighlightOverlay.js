import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { ItemLayer } from '../../../api/ItemLayer.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { TileItem } from '../../../api/TileItem.js';
import { TileObject } from '../../../api/TileObject.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ModelOutlineRenderer } from '../../ui/overlay/outline/ModelOutlineRenderer.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { InteractHighlightConfig } from './InteractHighlightConfig.js';
import { InteractHighlightPlugin } from './InteractHighlightPlugin.js';

export class InteractHighlightOverlay extends Overlay {
  static __f_INTERACT_CLICK_COLOR_done = false;
  static get INTERACT_CLICK_COLOR() {
    if (!InteractHighlightOverlay.__f_INTERACT_CLICK_COLOR_done) { InteractHighlightOverlay.__f_INTERACT_CLICK_COLOR_done = true; InteractHighlightOverlay.__f_INTERACT_CLICK_COLOR = new Color(2432696319); }
    return InteractHighlightOverlay.__f_INTERACT_CLICK_COLOR;
  }
  static set INTERACT_CLICK_COLOR(v) { InteractHighlightOverlay.__f_INTERACT_CLICK_COLOR = v; InteractHighlightOverlay.__f_INTERACT_CLICK_COLOR_done = true; }
  client;
  plugin;
  config;
  modelOutlineRenderer;

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "InteractHighlightPlugin", ctor: () => InteractHighlightPlugin }, { type: "InteractHighlightConfig", ctor: () => InteractHighlightConfig }, { type: "ModelOutlineRenderer", ctor: () => ModelOutlineRenderer }],
  };

  constructor(client, plugin, config, modelOutlineRenderer) {
    super(...arguments);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
    (this.modelOutlineRenderer = modelOutlineRenderer);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    setPriority(PRIORITY_HIGH);
  }

  static __clinitDone = false;
  static __clinit() {
    if (InteractHighlightOverlay.__clinitDone) return;
    InteractHighlightOverlay.__clinitDone = true;
  }

  render(graphics) {
    this.renderMouseover();
    this.renderTarget();
    return null;
  }

  renderMouseover() {
    let menuEntries = this.client.getMenuEntries();
    if ((menuEntries.length == 0))
    {
      return;
    }
    let entry = (this.client.isMenuOpen() ? this.hoveredMenuEntry(menuEntries) : menuEntries[(menuEntries.length - 1)]);
    let menuAction = entry.getType();
    switch (menuAction) {
      case (typeof WIDGET_TARGET_ON_GAME_OBJECT === 'undefined' ? null : WIDGET_TARGET_ON_GAME_OBJECT):
      case (typeof GAME_OBJECT_FIRST_OPTION === 'undefined' ? null : GAME_OBJECT_FIRST_OPTION):
      case (typeof GAME_OBJECT_SECOND_OPTION === 'undefined' ? null : GAME_OBJECT_SECOND_OPTION):
      case (typeof GAME_OBJECT_THIRD_OPTION === 'undefined' ? null : GAME_OBJECT_THIRD_OPTION):
      case (typeof GAME_OBJECT_FOURTH_OPTION === 'undefined' ? null : GAME_OBJECT_FOURTH_OPTION):
      case (typeof GAME_OBJECT_FIFTH_OPTION === 'undefined' ? null : GAME_OBJECT_FIFTH_OPTION):
      case (typeof EXAMINE_OBJECT === 'undefined' ? null : EXAMINE_OBJECT):
      case (typeof WIDGET_TARGET_ON_GROUND_ITEM === 'undefined' ? null : WIDGET_TARGET_ON_GROUND_ITEM):
      case (typeof GROUND_ITEM_FIRST_OPTION === 'undefined' ? null : GROUND_ITEM_FIRST_OPTION):
      case (typeof GROUND_ITEM_SECOND_OPTION === 'undefined' ? null : GROUND_ITEM_SECOND_OPTION):
      case (typeof GROUND_ITEM_THIRD_OPTION === 'undefined' ? null : GROUND_ITEM_THIRD_OPTION):
      case (typeof GROUND_ITEM_FOURTH_OPTION === 'undefined' ? null : GROUND_ITEM_FOURTH_OPTION):
      case (typeof GROUND_ITEM_FIFTH_OPTION === 'undefined' ? null : GROUND_ITEM_FIFTH_OPTION):
      case (typeof EXAMINE_ITEM_GROUND === 'undefined' ? null : EXAMINE_ITEM_GROUND):
      case (typeof WIDGET_TARGET_ON_NPC === 'undefined' ? null : WIDGET_TARGET_ON_NPC):
      case (typeof NPC_FIRST_OPTION === 'undefined' ? null : NPC_FIRST_OPTION):
      case (typeof NPC_SECOND_OPTION === 'undefined' ? null : NPC_SECOND_OPTION):
      case (typeof NPC_THIRD_OPTION === 'undefined' ? null : NPC_THIRD_OPTION):
      case (typeof NPC_FOURTH_OPTION === 'undefined' ? null : NPC_FOURTH_OPTION):
      case (typeof NPC_FIFTH_OPTION === 'undefined' ? null : NPC_FIFTH_OPTION):
      case (typeof EXAMINE_NPC === 'undefined' ? null : EXAMINE_NPC):
      case (typeof WIDGET_TARGET_ON_PLAYER === 'undefined' ? null : WIDGET_TARGET_ON_PLAYER):
      case (typeof PLAYER_FIRST_OPTION === 'undefined' ? null : PLAYER_FIRST_OPTION):
      case (typeof PLAYER_SECOND_OPTION === 'undefined' ? null : PLAYER_SECOND_OPTION):
      case (typeof PLAYER_THIRD_OPTION === 'undefined' ? null : PLAYER_THIRD_OPTION):
      case (typeof PLAYER_FOURTH_OPTION === 'undefined' ? null : PLAYER_FOURTH_OPTION):
      case (typeof PLAYER_FIFTH_OPTION === 'undefined' ? null : PLAYER_FIFTH_OPTION):
      case (typeof PLAYER_SIXTH_OPTION === 'undefined' ? null : PLAYER_SIXTH_OPTION):
      case (typeof PLAYER_SEVENTH_OPTION === 'undefined' ? null : PLAYER_SEVENTH_OPTION):
      case (typeof PLAYER_EIGHTH_OPTION === 'undefined' ? null : PLAYER_EIGHTH_OPTION):
    }
  }

  renderTarget() {
    let interactedObject = this.plugin.getInteractedObject();
    let item = this.plugin.getInteractedItem();
    if ((((item != null) && (interactedObject != null)) && this.config.itemShowInteract()))
    {
      let clickColor = this.getClickColor(this.config.itemHoverHighlightColor(), this.config.itemInteractHighlightColor(), (this.client.getGameCycle() - this.plugin.getGameCycle()));
      this.modelOutlineRenderer.drawOutline(interactedObject, item, this.config.borderWidth(), clickColor, this.config.outlineFeather());
    }
    else
    if ((((interactedObject != null) && (item == null)) && this.config.objectShowInteract()))
    {
      let clickColor = this.getClickColor(this.config.objectHoverHighlightColor(), this.config.objectInteractHighlightColor(), (this.client.getGameCycle() - this.plugin.getGameCycle()));
      this.modelOutlineRenderer.drawOutline(interactedObject, this.config.borderWidth(), clickColor, this.config.outlineFeather());
    }
    let target = this.plugin.getInteractedActor();
    if (((target instanceof NPC) && this.config.npcShowInteract()))
    {
      let startColor = (this.plugin.isAttacked() ? this.config.npcAttackHoverHighlightColor() : this.config.npcHoverHighlightColor());
      let endColor = (this.plugin.isAttacked() ? this.config.npcAttackHighlightColor() : this.config.npcInteractHighlightColor());
      let clickColor = this.getClickColor(startColor, endColor, (this.client.getGameCycle() - this.plugin.getGameCycle()));
      this.modelOutlineRenderer.drawOutline(target, this.config.borderWidth(), clickColor, this.config.outlineFeather());
    }
    else
    if (((target instanceof Player) && this.config.playerShowInteract()))
    {
      let clickColor = this.getClickColor(this.config.playerHoverHighlightColor(), this.config.playerInteractHighlightColor(), (this.client.getGameCycle() - this.plugin.getGameCycle()));
      this.modelOutlineRenderer.drawOutline(target, this.config.borderWidth(), clickColor, this.config.outlineFeather());
    }
  }

  getClickColor(start, end, time) {
    if ((time < 5))
    {
      return ColorUtil.colorLerp(start, InteractHighlightOverlay.INTERACT_CLICK_COLOR, (Math.trunc(time / 5)));
    }
    else
    if ((time < 10))
    {
      return ColorUtil.colorLerp(InteractHighlightOverlay.INTERACT_CLICK_COLOR, end, (Math.trunc((time - 5) / 5)));
    }
    return end;
  }

  hoveredMenuEntry(menuEntries) {
    let menuX = this.client.getMenuX();
    let menuY = this.client.getMenuY();
    let menuWidth = this.client.getMenuWidth();
    let mousePosition = this.client.getMouseCanvasPosition();
    let dy = (mousePosition.getY() - menuY);
    (dy -= 19);
    if ((dy < 0))
    {
      return menuEntries[(menuEntries.length - 1)];
    }
    let idx = (Math.trunc(dy / 15));
    (idx = ((menuEntries.length - 1) - idx));
    if (((((mousePosition.getX() > menuX) && (mousePosition.getX() < (menuX + menuWidth))) && (idx >= 0)) && (idx < menuEntries.length)))
    {
      return menuEntries[idx];
    }
    return menuEntries[(menuEntries.length - 1)];
  }

}

