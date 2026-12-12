import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ChatNotificationsConfig extends Config {
  highlightLists = "highlightLists";

  static __fieldAnns = {
    highlightLists: { type: "String", anns: ["ConfigSection(name=Highlight lists,description=Custom single word and regex filter lists.,position=0)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatNotificationsConfig.__clinitDone) return;
    ChatNotificationsConfig.__clinitDone = true;
  }

  highlightWordsString() {
    return "";
  }

  highlightRegexString() {
    return "";
  }

  highlightOwnName() {
    return true;
  }

  notifyOnOwnName() {
    return Notification.OFF;
  }

  notifyOnHighlight() {
    return Notification.OFF;
  }

  notifyOnTrade() {
    return Notification.OFF;
  }

  notifyOnDuel() {
    return Notification.OFF;
  }

  notifyOnBroadcast() {
    return Notification.OFF;
  }

  notifyOnPM() {
    return Notification.OFF;
  }

}

