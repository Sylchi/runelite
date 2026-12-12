import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PlayerNameLocation } from './PlayerNameLocation.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PlayerIndicatorsConfig extends Config {
  GROUP = "playerindicators";
  highlightSection = "section";

  static __fieldAnns = {
    highlightSection: { type: "String", anns: ["ConfigSection(name=Highlight options,description=Toggle highlighted players by type (self, friends, etc.) and choose their highlight colors.,position=99)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PlayerIndicatorsConfig.__clinitDone) return;
    PlayerIndicatorsConfig.__clinitDone = true;
  }

  highlightOwnPlayer() {
    return HighlightSetting.DISABLED;
  }

  getOwnPlayerColor() {
    return new Color(0, 184, 212);
  }

  highlightPartyMembers() {
    return HighlightSetting.ENABLED;
  }

  getPartyMemberColor() {
    return new Color(234, 123, 91);
  }

  highlightFriends() {
    return HighlightSetting.ENABLED;
  }

  getFriendColor() {
    return new Color(0, 200, 83);
  }

  highlightFriendsChat() {
    return HighlightSetting.ENABLED;
  }

  getFriendsChatMemberColor() {
    return new Color(170, 0, 255);
  }

  highlightTeamMembers() {
    return HighlightSetting.ENABLED;
  }

  getTeamMemberColor() {
    return new Color(19, 110, 247);
  }

  highlightClanMembers() {
    return HighlightSetting.ENABLED;
  }

  getClanMemberColor() {
    return new Color(36, 15, 171);
  }

  highlightOthers() {
    return HighlightSetting.DISABLED;
  }

  getOthersColor() {
    return Color.RED;
  }

  drawTiles() {
    return false;
  }

  playerNamePosition() {
    return PlayerNameLocation.ABOVE_HEAD;
  }

  drawMinimapNames() {
    return false;
  }

  colorPlayerMenu() {
    return true;
  }

  showFriendsChatRanks() {
    return true;
  }

  showClanChatRanks() {
    return true;
  }

}


export class HighlightSetting {
  static DISABLED = Object.assign(new HighlightSetting(), { __enumName: "DISABLED" });
  static ENABLED = Object.assign(new HighlightSetting(), { __enumName: "ENABLED" });
  static PVP = Object.assign(new HighlightSetting(), { __enumName: "PVP" });
  name() { return this.__enumName; }
  static values() { return [HighlightSetting.DISABLED, HighlightSetting.ENABLED, HighlightSetting.PVP]; }

  static __clinitDone = false;
  static __clinit() {
    if (HighlightSetting.__clinitDone) return;
    HighlightSetting.__clinitDone = true;
  }

}

