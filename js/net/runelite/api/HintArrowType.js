import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class HintArrowType {
  static __f_NONE_done = false;
  static get NONE() {
    if (!HintArrowType.__f_NONE_done) { HintArrowType.__f_NONE_done = true; HintArrowType.__f_NONE = 0; }
    return HintArrowType.__f_NONE;
  }
  static set NONE(v) { HintArrowType.__f_NONE = v; HintArrowType.__f_NONE_done = true; }
  static __f_NPC_done = false;
  static get NPC() {
    if (!HintArrowType.__f_NPC_done) { HintArrowType.__f_NPC_done = true; HintArrowType.__f_NPC = 1; }
    return HintArrowType.__f_NPC;
  }
  static set NPC(v) { HintArrowType.__f_NPC = v; HintArrowType.__f_NPC_done = true; }
  static __f_COORDINATE_done = false;
  static get COORDINATE() {
    if (!HintArrowType.__f_COORDINATE_done) { HintArrowType.__f_COORDINATE_done = true; HintArrowType.__f_COORDINATE = 2; }
    return HintArrowType.__f_COORDINATE;
  }
  static set COORDINATE(v) { HintArrowType.__f_COORDINATE = v; HintArrowType.__f_COORDINATE_done = true; }
  static __f_PLAYER_done = false;
  static get PLAYER() {
    if (!HintArrowType.__f_PLAYER_done) { HintArrowType.__f_PLAYER_done = true; HintArrowType.__f_PLAYER = 3; }
    return HintArrowType.__f_PLAYER;
  }
  static set PLAYER(v) { HintArrowType.__f_PLAYER = v; HintArrowType.__f_PLAYER_done = true; }
  static __f_WORLDENTITY_done = false;
  static get WORLDENTITY() {
    if (!HintArrowType.__f_WORLDENTITY_done) { HintArrowType.__f_WORLDENTITY_done = true; HintArrowType.__f_WORLDENTITY = 4; }
    return HintArrowType.__f_WORLDENTITY;
  }
  static set WORLDENTITY(v) { HintArrowType.__f_WORLDENTITY = v; HintArrowType.__f_WORLDENTITY_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (HintArrowType.__clinitDone) return;
    HintArrowType.__clinitDone = true;
  }

}

