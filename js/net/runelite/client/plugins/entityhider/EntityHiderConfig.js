import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class EntityHiderConfig extends Config {
  GROUP = "entityhider";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (EntityHiderConfig.__clinitDone) return;
    EntityHiderConfig.__clinitDone = true;
  }

  hideOthers() {
    return true;
  }

  hideOthers2D() {
    return true;
  }

  hidePartyMembers() {
    return false;
  }

  hideFriends() {
    return false;
  }

  hideFriendsChatMembers() {
    return false;
  }

  hideClanChatMembers() {
    return false;
  }

  hideIgnores() {
    return false;
  }

  hideLocalPlayer() {
    return false;
  }

  hideLocalPlayer2D() {
    return false;
  }

  hideNPCs() {
    return false;
  }

  hideNPCs2D() {
    return false;
  }

  hideWorldEntities() {
    return false;
  }

  hidePets() {
    return false;
  }

  hideAttackers() {
    return false;
  }

  hideProjectiles() {
    return false;
  }

  hideDeadNpcs() {
    return false;
  }

  hideThralls() {
    return false;
  }

  hideRandomEvents() {
    return false;
  }

}

