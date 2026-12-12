import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Actor } from '../../api/Actor.js';
import { MenuAction } from '../../api/MenuAction.js';
import { MenuEntry } from '../../api/MenuEntry.js';
import { NPC } from '../../api/NPC.js';
import { Player } from '../../api/Player.js';
import { Widget } from '../../api/widgets/Widget.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class TestMenuEntry {
  option;
  target;
  identifier = 0;
  type = 0;
  param0 = 0;
  param1 = 0;
  forceLeftClick;
  itemOp = (-1);
  itemId = (-1);
  widget;
  actor;
  worldViewId = 0;

  static __fieldAnns = {
    itemOp: { type: "int", anns: ["Setter"] },
    itemId: { type: "int", anns: ["Setter"] },
    widget: { type: "Widget", anns: ["Setter"] },
    actor: { type: "Actor", anns: ["Setter"] },
    worldViewId: { type: "int", anns: ["Getter","Setter"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (TestMenuEntry.__clinitDone) return;
    TestMenuEntry.__clinitDone = true;
  }

  getOption() {
    return this.option;
  }

  setOption(option) {
    (this.option = option);
    return this;
  }

  getTarget() {
    return this.target;
  }

  setTarget(target) {
    (this.target = target);
    return this;
  }

  getIdentifier() {
    return this.identifier;
  }

  setIdentifier(identifier) {
    (this.identifier = identifier);
    return this;
  }

  setWorldViewId(wvId) {
    (this.worldViewId = wvId);
    return this;
  }

  getType() {
    return MenuAction.of_(this.type);
  }

  setType(type) {
    (this.type = type.getId());
    return this;
  }

  getParam0() {
    return this.param0;
  }

  setParam0(param0) {
    (this.param0 = param0);
    return this;
  }

  getParam1() {
    return this.param1;
  }

  setParam1(param1) {
    (this.param1 = param1);
    return this;
  }

  isForceLeftClick() {
    return this.forceLeftClick;
  }

  setForceLeftClick(forceLeftClick) {
    (this.forceLeftClick = forceLeftClick);
    return this;
  }

  isDeprioritized() {
    return (this.type >= MenuAction.MENU_ACTION_DEPRIORITIZE_OFFSET);
  }

  setDeprioritized(deprioritized) {
    if (deprioritized)
    {
      if ((this.type < MenuAction.MENU_ACTION_DEPRIORITIZE_OFFSET))
      {
        (this.type += MenuAction.MENU_ACTION_DEPRIORITIZE_OFFSET);
      }
    }
    else
    {
      if ((this.type >= MenuAction.MENU_ACTION_DEPRIORITIZE_OFFSET))
      {
        (this.type -= MenuAction.MENU_ACTION_DEPRIORITIZE_OFFSET);
      }
    }
    return this;
  }

  onClick(...__args) {
    if (__args.length === 1) {
      return this.onClick$1(...__args);
    }
    if (__args.length === 0) {
      return this.onClick$0(...__args);
    }
  }

  onClick$1(callback) {
    return this;
  }

  onClick$0() {
    return null;
  }

  isItemOp() {
    return (this.itemOp != (-1));
  }

  getItemOp() {
    return this.itemOp;
  }

  getItemId() {
    return this.itemId;
  }

  setItemId(itemId) {
    (this.itemId = itemId);
    return this;
  }

  getWidget() {
    return this.widget;
  }

  getNpc() {
    return ((this.actor instanceof NPC) ? this.actor : null);
  }

  getPlayer() {
    return ((this.actor instanceof Player) ? this.actor : null);
  }

  getActor() {
    return this.actor;
  }

  getSubMenu() {
    return null;
  }

  createSubMenu() {
    return null;
  }

  deleteSubMenu() {
  }

}

