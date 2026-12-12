import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { MenuAction } from './MenuAction.js';

export class MenuEntry {
  static __clinitDone = false;
  static __clinit() {
    if (MenuEntry.__clinitDone) return;
    MenuEntry.__clinitDone = true;
  }

  getOption() {
  }

  setOption(option) {
  }

  getTarget() {
  }

  setTarget(target) {
  }

  getIdentifier() {
  }

  setIdentifier(identifier) {
  }

  getType() {
  }

  setType(type) {
  }

  getParam0() {
  }

  setParam0(param0) {
  }

  getParam1() {
  }

  setParam1(param1) {
  }

  isForceLeftClick() {
  }

  setForceLeftClick(forceLeftClick) {
  }

  getWorldViewId() {
  }

  setWorldViewId(worldViewId) {
  }

  isDeprioritized() {
  }

  setDeprioritized(deprioritized) {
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
  }

  onClick$0() {
  }

  isItemOp() {
  }

  getItemOp() {
  }

  getItemId() {
  }

  setItemId(itemId) {
  }

  getWidget() {
  }

  getNpc() {
  }

  getPlayer() {
  }

  getActor() {
  }

  getSubMenu() {
  }

  createSubMenu() {
  }

  deleteSubMenu() {
  }

}

