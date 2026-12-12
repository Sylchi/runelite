import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FairyRing } from './FairyRing.js';
import { FairyRingConfig } from './FairyRingConfig.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { DBTableID } from '../../../api/gameval/DBTableID.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { SoundEffectID } from '../../../api/gameval/SoundEffectID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ChatboxPanelManager } from '../../game/chatbox/ChatboxPanelManager.js';
import { ChatboxTextInput } from '../../game/chatbox/ChatboxTextInput.js';
import { Plugin } from '../Plugin.js';
import { Text } from '../../util/Text.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FairyRingPlugin extends Plugin {
  static __f_leftDial_done = false;
  static get leftDial() {
    if (!FairyRingPlugin.__f_leftDial_done) { FairyRingPlugin.__f_leftDial_done = true; FairyRingPlugin.__f_leftDial = ["A", "D", "C", "B"]; }
    return FairyRingPlugin.__f_leftDial;
  }
  static set leftDial(v) { FairyRingPlugin.__f_leftDial = v; FairyRingPlugin.__f_leftDial_done = true; }
  static __f_middleDial_done = false;
  static get middleDial() {
    if (!FairyRingPlugin.__f_middleDial_done) { FairyRingPlugin.__f_middleDial_done = true; FairyRingPlugin.__f_middleDial = ["I", "L", "K", "J"]; }
    return FairyRingPlugin.__f_middleDial;
  }
  static set middleDial(v) { FairyRingPlugin.__f_middleDial = v; FairyRingPlugin.__f_middleDial_done = true; }
  static __f_rightDial_done = false;
  static get rightDial() {
    if (!FairyRingPlugin.__f_rightDial_done) { FairyRingPlugin.__f_rightDial_done = true; FairyRingPlugin.__f_rightDial = ["P", "S", "R", "Q"]; }
    return FairyRingPlugin.__f_rightDial;
  }
  static set rightDial(v) { FairyRingPlugin.__f_rightDial = v; FairyRingPlugin.__f_rightDial_done = true; }
  static __f_EDIT_TAGS_MENU_OPTION_done = false;
  static get EDIT_TAGS_MENU_OPTION() {
    if (!FairyRingPlugin.__f_EDIT_TAGS_MENU_OPTION_done) { FairyRingPlugin.__f_EDIT_TAGS_MENU_OPTION_done = true; FairyRingPlugin.__f_EDIT_TAGS_MENU_OPTION = "Edit Tags"; }
    return FairyRingPlugin.__f_EDIT_TAGS_MENU_OPTION;
  }
  static set EDIT_TAGS_MENU_OPTION(v) { FairyRingPlugin.__f_EDIT_TAGS_MENU_OPTION = v; FairyRingPlugin.__f_EDIT_TAGS_MENU_OPTION_done = true; }
  client;
  config;
  chatboxPanelManager;
  clientThread;
  configManager;
  tagInput;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "FairyRingConfig", anns: ["Inject"] },
    chatboxPanelManager: { type: "ChatboxPanelManager", anns: ["Inject"], ctor: () => ChatboxPanelManager },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FairyRingPlugin.__clinitDone) return;
    FairyRingPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((FairyRingConfig).class);
  }

  resetConfiguration() {
    let extraKeys = this.configManager.getConfigurationKeys(((FairyRingConfig.CONFIG_GROUP + 46) + FairyRingConfig.CONFIG_GROUP_TAGS));
    for (const prefix of extraKeys)
    {
      let keys = this.configManager.getConfigurationKeys(prefix);
      for (const key of keys)
      {
        let str = key.split("\\.", 2);
        if ((str.length == 2))
        {
          this.configManager.unsetConfiguration(str[0], str[1]);
        }
      }
    }
  }

  onVarbitChanged(event) {
    this.setWidgetTextToDestination();
  }

  onWidgetLoaded(widgetLoaded) {
    if ((widgetLoaded.getGroupId() == InterfaceID.FAIRYRINGS_LOG))
    {
      this.setWidgetTextToDestination();
    }
  }

  setWidgetTextToDestination() {
    let fairyRingTeleportButton = this.client.getWidget(InterfaceID.Fairyrings.CONFIRM);
    if (((fairyRingTeleportButton != null) && (!fairyRingTeleportButton.isHidden())))
    {
      let destination;
      try {
        let fairyRingDestination = this.getFairyRingDestination(this.client.getVarbitValue(VarbitID.FAIRYRING_1), this.client.getVarbitValue(VarbitID.FAIRYRING_2), this.client.getVarbitValue(VarbitID.FAIRYRING_3));
        (destination = fairyRingDestination.getDestination());
      }
      catch (ex)
      {
        (destination = "Invalid location");
      }
      fairyRingTeleportButton.setText(destination);
    }
  }

  openSearch() {
    let widget = this.client.getWidget(InterfaceID.FairyringsLog.SEARCH);
    if ((widget != null))
    {
      this.client.setVarcStrValue(VarClientID.MESLAYERINPUT, "");
      this.client.createScriptEventBuilder(widget.getOnOpListener()).setOp(1).build().run();
    }
  }

  onScriptCallbackEvent(ev) {
    let code = null;
    if (__eq("fairyringFilterFavorite", ev.getEventName()))
    {
      let widget = this.client.getWidget(this.client.getIntStack()[(this.client.getIntStackSize() - 2)]);
      if ((widget != null))
      {
        (code = widget.getText());
      }
    }
    else
    if (__eq("fairyringFilterDbrow", ev.getEventName()))
    {
      (code = this.client.getDBTableField(this.client.getIntStack()[(this.client.getIntStackSize() - 2)], DBTableID.Fairyring.COL_CODE, 0)[0]);
    }
    if (((code != null) && (!__isEmpty(code))))
    {
      (code = code.replace(" ", ""));
      let tags = null;
      let ring = FairyRing.forCode(code);
      if ((ring != null))
      {
        (tags = ring.getTags());
      }
      let filter = this.client.getVarcStrValue(VarClientID.FAIRYRINGS_SEARCHSTRING).toLowerCase();
      if (((code.toLowerCase().contains(filter) || ((tags != null) && tags.contains(filter))) || this.getConfigTags(code).stream().anyMatch((s) => s.contains(filter))))
      {
        (this.client.getIntStack()[(this.client.getIntStackSize() - 1)] = 1);
      }
    }
  }

  onGameTick(t) {
    let fairyRingTeleportButton = this.client.getWidget(InterfaceID.Fairyrings.CONFIRM);
    let fairyRingWidgetOpen = ((fairyRingTeleportButton != null) && (!fairyRingTeleportButton.isHidden()));
    let tagInputBoxOpen = ((this.tagInput != null) && (this.chatboxPanelManager.getCurrentInput() == this.tagInput));
    if (((!fairyRingWidgetOpen) && tagInputBoxOpen))
    {
      this.chatboxPanelManager.close();
    }
  }

  getFairyRingDestination(varbitValueDialLeft, varbitValueDialMiddle, varbitValueDialRight) {
    return FairyRing.valueOf(((FairyRingPlugin.leftDial[varbitValueDialLeft] + FairyRingPlugin.middleDial[varbitValueDialMiddle]) + FairyRingPlugin.rightDial[varbitValueDialRight]));
  }

  onMenuEntryAdded(event) {
    if ((((WidgetUtil.componentToInterface(event.getActionParam1()) == InterfaceID.FAIRYRINGS_LOG) && __eq(event.getOption(), "Use code")) && (!__isEmpty(event.getTarget()))))
    {
      this.client.getMenu().createMenuEntry((-1)).setParam0(event.getActionParam0()).setParam1(event.getActionParam1()).setTarget(event.getTarget()).setOption(FairyRingPlugin.EDIT_TAGS_MENU_OPTION).setType(MenuAction.RUNELITE).setIdentifier(event.getIdentifier()).onClick(__mref(this, "setTagMenuOpen"));
    }
  }

  getConfigTags(fairyRingCode) {
    let config = Optional.ofNullable(this.configManager.getConfiguration(((FairyRingConfig.CONFIG_GROUP + 46) + FairyRingConfig.CONFIG_GROUP_TAGS), fairyRingCode)).orElse("").toLowerCase();
    return Text.fromCSV(config);
  }

  setConfigTags(fairyRingCode, tags) {
    if (Strings.isNullOrEmpty(tags))
    {
      this.configManager.unsetConfiguration(((FairyRingConfig.CONFIG_GROUP + 46) + FairyRingConfig.CONFIG_GROUP_TAGS), fairyRingCode);
    }
    else
    {
      this.configManager.setConfiguration(((FairyRingConfig.CONFIG_GROUP + 46) + FairyRingConfig.CONFIG_GROUP_TAGS), fairyRingCode, tags);
    }
  }

  setTagMenuOpen(menuEntry) {
    let code = Text.removeTags(menuEntry.getTarget()).replaceAll(" ", "");
    let initialValue = Text.toCSV(this.getConfigTags(code));
    this.client.playSoundEffect(SoundEffectID.INTERFACE_SELECT1);
    (this.tagInput = this.chatboxPanelManager.openTextInput((("Code " + code) + " tags:")).value_(initialValue).onDone((s) => {
      this.setConfigTags(code, s);
      this.clientThread.invokeLater(() => this.clientThread.invokeLater(__mref(this, "openSearch")));
}).build());
  }

}

