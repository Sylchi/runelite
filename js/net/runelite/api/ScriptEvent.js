import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class ScriptEvent {
  MOUSE_X = (-2147483647);
  MOUSE_Y = (-2147483646);
  MENU_OP = (-2147483644);
  WIDGET_ID = (-2147483645);
  WIDGET_INDEX = (-2147483643);
  WIDGET_TARGET_ID = (-2147483642);
  WIDGET_TARGET_INDEX = (-2147483641);
  KEY_CODE = (-2147483640);
  KEY_CHAR = (-2147483639);
  NAME = "event_opbase";

  static __clinitDone = false;
  static __clinit() {
    if (ScriptEvent.__clinitDone) return;
    ScriptEvent.__clinitDone = true;
  }

  getSource() {
  }

  getTarget() {
  }

  getArguments() {
  }

  getOp() {
  }

  getOpbase() {
  }

  getMouseX() {
  }

  getMouseY() {
  }

  getTypedKeyCode() {
  }

  getTypedKeyChar() {
  }

  setCanSendPackets(canSendPackets) {
  }

  run() {
  }

}

