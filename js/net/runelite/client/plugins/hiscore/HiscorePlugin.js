import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { HiscoreConfig } from './HiscoreConfig.js';
import { HiscorePanel } from './HiscorePanel.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { IconID } from '../../../api/IconID.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { Player } from '../../../api/Player.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { MenuOpened } from '../../../api/events/MenuOpened.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { HiscoreEndpoint } from '../../hiscore/HiscoreEndpoint.js';
import { Plugin } from '../Plugin.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class HiscorePlugin extends Plugin {
  static __f_LOOKUP_done = false;
  static get LOOKUP() {
    if (!HiscorePlugin.__f_LOOKUP_done) { HiscorePlugin.__f_LOOKUP_done = true; HiscorePlugin.__f_LOOKUP = "Lookup"; }
    return HiscorePlugin.__f_LOOKUP;
  }
  static set LOOKUP(v) { HiscorePlugin.__f_LOOKUP = v; HiscorePlugin.__f_LOOKUP_done = true; }
  static __f_BOUNTY_PATTERN_done = false;
  static get BOUNTY_PATTERN() {
    if (!HiscorePlugin.__f_BOUNTY_PATTERN_done) { HiscorePlugin.__f_BOUNTY_PATTERN_done = true; HiscorePlugin.__f_BOUNTY_PATTERN = Pattern.compile("You have been assigned a new target: <col=[0-9a-f]+>(.*)</col>"); }
    return HiscorePlugin.__f_BOUNTY_PATTERN;
  }
  static set BOUNTY_PATTERN(v) { HiscorePlugin.__f_BOUNTY_PATTERN = v; HiscorePlugin.__f_BOUNTY_PATTERN_done = true; }
  playerIndexName = new HashMap();
  client;
  menuManager;
  clientToolbar;
  config;
  navButton;
  hiscorePanel;
  localHiscoreEndpoint;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    menuManager: { type: "Provider", anns: ["Inject"] },
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    config: { type: "HiscoreConfig", anns: ["Inject"] },
    localHiscoreEndpoint: { type: "HiscoreEndpoint", anns: ["Getter"], ctor: () => HiscoreEndpoint },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (HiscorePlugin.__clinitDone) return;
    HiscorePlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((HiscoreConfig).class);
  }

  startUp() {
    (this.hiscorePanel = injector.getInstance((HiscorePanel).class));
    let icon = ImageUtil.loadImageResource(getClass(), "normal.png");
    (this.navButton = NavigationButton.builder().tooltip("Hiscore").icon(icon).priority(5).panel(this.hiscorePanel).build());
    this.clientToolbar.addNavigation(this.navButton);
    if (this.config.playerOption())
    {
      this.menuManager.get_().addPlayerMenuItem(HiscorePlugin.LOOKUP);
    }
  }

  shutDown() {
    this.hiscorePanel.shutdown();
    this.clientToolbar.removeNavigation(this.navButton);
    this.playerIndexName.clear();
    this.menuManager.get_().removePlayerMenuItem(HiscorePlugin.LOOKUP);
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), "hiscore"))
    {
      this.menuManager.get_().removePlayerMenuItem(HiscorePlugin.LOOKUP);
      if (this.config.playerOption())
      {
        this.menuManager.get_().addPlayerMenuItem(HiscorePlugin.LOOKUP);
      }
    }
  }

  onMenuOpened(event) {
    this.playerIndexName.clear();
    for (const entry of event.getMenuEntries())
    {
      if (((entry.getType() != MenuAction.RUNELITE_PLAYER) || (!__eq(entry.getOption(), HiscorePlugin.LOOKUP))))
      {
        continue;
      }
      let player = entry.getPlayer();
      if ((player == null))
      {
        continue;
      }
      this.playerIndexName.put(entry.getIdentifier(), player.getName());
    }
  }

  onMenuEntryAdded(event) {
    if ((((event.getType() != MenuAction.CC_OP.getId()) && (event.getType() != MenuAction.CC_OP_LOW_PRIORITY.getId())) || (!this.config.menuOption())))
    {
      return;
    }
    let option = event.getOption();
    let componentId = event.getActionParam1();
    let groupId = WidgetUtil.componentToInterface(componentId);
    if (((((((((groupId == InterfaceID.FRIENDS) && __eq(option, "Delete")) || ((groupId == InterfaceID.CHATCHANNEL_CURRENT) && (__eq(option, "Add ignore") || __eq(option, "Remove friend")))) || ((groupId == InterfaceID.CHATBOX) && (__eq(option, "Add ignore") || __eq(option, "Message")))) || ((groupId == InterfaceID.IGNORE) && __eq(option, "Delete"))) || (((componentId == InterfaceID.ClansSidepanel.PLAYERLIST) || (componentId == InterfaceID.ClansGuestSidepanel.PLAYERLIST)) && (__eq(option, "Add ignore") || __eq(option, "Remove friend")))) || ((groupId == InterfaceID.PM_CHAT) && (__eq(option, "Add ignore") || __eq(option, "Message")))) || ((groupId == InterfaceID.GIM_SIDEPANEL) && ((__eq(option, "Add friend") || __eq(option, "Remove friend")) || __eq(option, "Remove ignore")))))
    {
      this.client.createMenuEntry((-2)).setOption(HiscorePlugin.LOOKUP).setTarget(event.getTarget()).setType(MenuAction.RUNELITE).setIdentifier(event.getIdentifier()).onClick((e) => {
        let chatMessageEndpoint = HiscorePlugin.findHiscoreEndpointFromPlayerName(e.getTarget());
        let endpoint = HiscoreEndpoint.fromWorldTypes(this.client.getWorldType());
        if (((chatMessageEndpoint != HiscoreEndpoint.NORMAL) || (endpoint == HiscoreEndpoint.SEASONAL)))
        {
          (endpoint = chatMessageEndpoint);
        }
        let target = Text.removeTags(e.getTarget());
        this.lookupPlayer(target, endpoint);
});
    }
  }

  onMenuOptionClicked(event) {
    if (((event.getMenuAction() == MenuAction.RUNELITE_PLAYER) && __eq(event.getMenuOption(), HiscorePlugin.LOOKUP)))
    {
      let player = event.getMenuEntry().getPlayer();
      let target;
      if ((player != null))
      {
        (target = player.getName());
      }
      else
      {
        (target = this.playerIndexName.get_(event.getId()));
      }
      this.playerIndexName.clear();
      this.lookupPlayer(target, this.getWorldEndpoint());
    }
  }

  onChatMessage(event) {
    if (((event.getType() != ChatMessageType.GAMEMESSAGE) || (!this.config.bountylookup())))
    {
      return;
    }
    let message = event.getMessage();
    let m = HiscorePlugin.BOUNTY_PATTERN.matcher(message);
    if (m.matches())
    {
      this.lookupPlayer(m.group(1), HiscoreEndpoint.NORMAL);
    }
  }

  onVarbitChanged(event) {
    (this.localHiscoreEndpoint = this.findHiscoreEndpointFromLocalPlayer());
  }

  lookupPlayer(playerName, endpoint) {
    SwingUtilities.invokeLater(() => {
      this.clientToolbar.openPanel(this.navButton);
      this.hiscorePanel.lookup(playerName, endpoint);
});
  }

  getWorldEndpoint() {
    return HiscoreEndpoint.fromWorldTypes(this.client.getWorldType());
  }

  findHiscoreEndpointFromLocalPlayer() {
    let profile = this.getWorldEndpoint();
    if ((profile != HiscoreEndpoint.NORMAL))
    {
      return profile;
    }
    switch (this.client.getVarbitValue(VarbitID.IRONMAN)) {
      case 1:
      case 2:
      case 3:
    }
    return HiscoreEndpoint.NORMAL;
  }

  static findHiscoreEndpointFromPlayerName(name) {
    HiscorePlugin.__clinit();
    if (name.contains(IconID.IRONMAN.toString()))
    {
      return HiscoreEndpoint.IRONMAN;
    }
    if (name.contains(IconID.ULTIMATE_IRONMAN.toString()))
    {
      return HiscoreEndpoint.ULTIMATE_IRONMAN;
    }
    if (name.contains(IconID.HARDCORE_IRONMAN.toString()))
    {
      return HiscoreEndpoint.HARDCORE_IRONMAN;
    }
    if (name.contains(IconID.LEAGUE.toString()))
    {
      return HiscoreEndpoint.SEASONAL;
    }
    if (name.contains(IconID.HARDCORE_MAIN.toString()))
    {
      return HiscoreEndpoint.HARDCORE_MAIN;
    }
    return HiscoreEndpoint.NORMAL;
  }

}

