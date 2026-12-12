import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TeamConfig extends Config {
  GROUP = "teamCapes";
  teamSection = "teamSection";
  friendsChatSection = "friendsChatSection";
  clanChatSection = "clanChatSection";

  static __fieldAnns = {
    teamSection: { type: "String", anns: ["ConfigSection(name=Team,description=Configuration for teams.,position=10)"], ctor: () => String },
    friendsChatSection: { type: "String", anns: ["ConfigSection(name=Friends chat,description=Configuration for friends chat.,position=20)"], ctor: () => String },
    clanChatSection: { type: "String", anns: ["ConfigSection(name=Clan chat,description=Configuration for clan chat.,position=30)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TeamConfig.__clinitDone) return;
    TeamConfig.__clinitDone = true;
  }

  teamCapesOverlay() {
    return false;
  }

  getMinimumCapeCount() {
    return 1;
  }

  friendsChatMemberCounter() {
    return false;
  }

  clanChatMemberCounter() {
    return false;
  }

}

