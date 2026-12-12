import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class GameValDefinition {
  gameValId = 0;
  id = 0;
  name;
  files = Map.of_();

  getGameValId() {
    return this.gameValId;
  }

  setGameValId(v) {
    this.gameValId = v;
  }

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getFiles() {
    return this.files;
  }

  setFiles(v) {
    this.files = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (GameValDefinition.__clinitDone) return;
    GameValDefinition.__clinitDone = true;
  }

}

