import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatFilterType } from './ChatFilterType.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ChatFilterConfig extends Config {
  filterLists = "filterLists";

  static __fieldAnns = {
    filterLists: { type: "String", anns: ["ConfigSection(name=Filter lists,description=Custom word, regex, and username filter lists.,position=0,closedByDefault=true)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatFilterConfig.__clinitDone) return;
    ChatFilterConfig.__clinitDone = true;
  }

  filteredWords() {
    return "";
  }

  filteredRegex() {
    return "";
  }

  filteredNames() {
    return "";
  }

  filterType() {
    return ChatFilterType.CENSOR_WORDS;
  }

  filterFriends() {
    return false;
  }

  filterFriendsChat() {
    return false;
  }

  filterClanChat() {
    return false;
  }

  filterGameChat() {
    return false;
  }

  collapseGameChat() {
    return false;
  }

  collapsePlayerChat() {
    return false;
  }

  maxRepeatedPublicChats() {
    return 0;
  }

  stripAccents() {
    return false;
  }

}

