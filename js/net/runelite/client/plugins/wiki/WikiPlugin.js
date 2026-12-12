import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WikiConfig } from './WikiConfig.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { Client } from '../../../api/Client.js';
import { Menu } from '../../../api/Menu.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { ObjectComposition } from '../../../api/ObjectComposition.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetConfig } from '../../../api/widgets/WidgetConfig.js';
import { WidgetPositionMode } from '../../../api/widgets/WidgetPositionMode.js';
import { WidgetType } from '../../../api/widgets/WidgetType.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { JagexColors } from '../../ui/JagexColors.js';
import { LinkBrowser } from '../../util/LinkBrowser.js';
import { Text } from '../../util/Text.js';
import { HttpUrl } from '../../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { WikiDpsManager } from './WikiDpsManager.js';

export class WikiPlugin extends Plugin {
  static __f_WIKI_BASE_done = false;
  static get WIKI_BASE() {
    if (!WikiPlugin.__f_WIKI_BASE_done) { WikiPlugin.__f_WIKI_BASE_done = true; WikiPlugin.__f_WIKI_BASE = HttpUrl.get_("https://oldschool.runescape.wiki"); }
    return WikiPlugin.__f_WIKI_BASE;
  }
  static set WIKI_BASE(v) { WikiPlugin.__f_WIKI_BASE = v; WikiPlugin.__f_WIKI_BASE_done = true; }
  static __f_WIKI_API_done = false;
  static get WIKI_API() {
    if (!WikiPlugin.__f_WIKI_API_done) { WikiPlugin.__f_WIKI_API_done = true; WikiPlugin.__f_WIKI_API = WikiPlugin.WIKI_BASE.newBuilder().addPathSegments("api.php").build(); }
    return WikiPlugin.__f_WIKI_API;
  }
  static set WIKI_API(v) { WikiPlugin.__f_WIKI_API = v; WikiPlugin.__f_WIKI_API_done = true; }
  static __f_UTM_SOURCE_KEY_done = false;
  static get UTM_SOURCE_KEY() {
    if (!WikiPlugin.__f_UTM_SOURCE_KEY_done) { WikiPlugin.__f_UTM_SOURCE_KEY_done = true; WikiPlugin.__f_UTM_SOURCE_KEY = "utm_source"; }
    return WikiPlugin.__f_UTM_SOURCE_KEY;
  }
  static set UTM_SOURCE_KEY(v) { WikiPlugin.__f_UTM_SOURCE_KEY = v; WikiPlugin.__f_UTM_SOURCE_KEY_done = true; }
  static __f_UTM_SOURCE_VALUE_done = false;
  static get UTM_SOURCE_VALUE() {
    if (!WikiPlugin.__f_UTM_SOURCE_VALUE_done) { WikiPlugin.__f_UTM_SOURCE_VALUE_done = true; WikiPlugin.__f_UTM_SOURCE_VALUE = "runelite"; }
    return WikiPlugin.__f_UTM_SOURCE_VALUE;
  }
  static set UTM_SOURCE_VALUE(v) { WikiPlugin.__f_UTM_SOURCE_VALUE = v; WikiPlugin.__f_UTM_SOURCE_VALUE_done = true; }
  static __f_MENUOP_WIKI_done = false;
  static get MENUOP_WIKI() {
    if (!WikiPlugin.__f_MENUOP_WIKI_done) { WikiPlugin.__f_MENUOP_WIKI_done = true; WikiPlugin.__f_MENUOP_WIKI = "Wiki"; }
    return WikiPlugin.__f_MENUOP_WIKI;
  }
  static set MENUOP_WIKI(v) { WikiPlugin.__f_MENUOP_WIKI = v; WikiPlugin.__f_MENUOP_WIKI_done = true; }
  config;
  clientThread;
  client;
  itemManager;
  wikiSearchChatboxTextInputProvider;
  wikiDpsManager;
  icon;
  wikiSelected = false;
  static __f_CONFIG_GROUP_KEY_done = false;
  static get CONFIG_GROUP_KEY() {
    if (!WikiPlugin.__f_CONFIG_GROUP_KEY_done) { WikiPlugin.__f_CONFIG_GROUP_KEY_done = true; WikiPlugin.__f_CONFIG_GROUP_KEY = "wiki"; }
    return WikiPlugin.__f_CONFIG_GROUP_KEY;
  }
  static set CONFIG_GROUP_KEY(v) { WikiPlugin.__f_CONFIG_GROUP_KEY = v; WikiPlugin.__f_CONFIG_GROUP_KEY_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    config: { type: "WikiConfig", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    client: { type: "Client", anns: ["Inject"] },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    wikiSearchChatboxTextInputProvider: { type: "Provider", anns: ["Inject"] },
    wikiDpsManager: { type: "WikiDpsManager", anns: ["Inject"], ctor: () => WikiDpsManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (WikiPlugin.__clinitDone) return;
    WikiPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((WikiConfig).class);
  }

  startUp() {
    this.clientThread.invokeLater(__mref(this, "addWidgets"));
    this.wikiDpsManager.startUp();
  }

  shutDown() {
    this.clientThread.invokeLater(() => this.removeWidgets());
    this.wikiDpsManager.shutDown();
  }

  removeWidgets(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.removeWidgets$2(...__args);
    }
    if (__args.length === 0) {
      return this.removeWidgets$0(...__args);
    }
  }

  removeWidgets$2(wiki, wikiIcon) {
    let wikiBannerParent = this.client.getWidget(wiki);
    if ((wikiBannerParent == null))
    {
      return true;
    }
    let children = wikiBannerParent.getChildren();
    if (((children == null) || (children.length < 1)))
    {
      return true;
    }
    (children[0] = null);
    let vanilla = this.client.getWidget(wikiIcon);
    if (((vanilla != null) && (this.client.getVarbitValue(VarbitID.WIKI_ICON_DISABLED) == 0)))
    {
      vanilla.setHidden(false);
    }
    return false;
  }

  removeWidgets$0() {
    if ((this.removeWidgets(InterfaceID.Orbs.WIKI, InterfaceID.Orbs.WIKI_ICON) & this.removeWidgets(InterfaceID.OrbsNomap.WIKI, InterfaceID.OrbsNomap.WIKI_ICON)))
    {
      return;
    }
    this.onDeselect();
    this.client.setWidgetSelected(false);
  }

  onWidgetLoaded(l) {
    if (((l.getGroupId() == InterfaceID.ORBS) || (l.getGroupId() == InterfaceID.ORBS_NOMAP)))
    {
      this.addWidgets();
    }
  }

  addWidgets() {
    let wikiBannerParent = this.client.getWidget(InterfaceID.Orbs.WIKI);
    if (((wikiBannerParent == null) || wikiBannerParent.isHidden()))
    {
      (wikiBannerParent = this.client.getWidget(InterfaceID.OrbsNomap.WIKI));
    }
    if (((wikiBannerParent == null) || wikiBannerParent.isHidden()))
    {
      return;
    }
    if ((this.client.getVarbitValue(VarbitID.WIKI_ICON_DISABLED) == 1))
    {
      wikiBannerParent.setOriginalX((this.client.isResized() ? 0 : 8));
      wikiBannerParent.setOriginalY(135);
      wikiBannerParent.setXPositionMode(WidgetPositionMode.ABSOLUTE_RIGHT);
      wikiBannerParent.setYPositionMode(WidgetPositionMode.ABSOLUTE_TOP);
      wikiBannerParent.revalidate();
    }
    {
      let vanilla = this.client.getWidget(InterfaceID.Orbs.WIKI_ICON);
      if ((vanilla != null))
      {
        vanilla.setHidden(true);
      }
      (vanilla = this.client.getWidget(InterfaceID.OrbsNomap.WIKI_ICON));
      if ((vanilla != null))
      {
        vanilla.setHidden(true);
      }
    }
    if ((!this.config.showWikiMinimapButton()))
    {
      return;
    }
    (this.icon = wikiBannerParent.createChild(0, WidgetType.GRAPHIC));
    this.icon.setSpriteId(SpriteID.WikiIcon.DESELECTED);
    this.icon.setOriginalX(0);
    this.icon.setOriginalY(0);
    this.icon.setXPositionMode(WidgetPositionMode.ABSOLUTE_CENTER);
    this.icon.setYPositionMode(WidgetPositionMode.ABSOLUTE_CENTER);
    this.icon.setOriginalWidth(40);
    this.icon.setOriginalHeight(14);
    this.icon.setTargetVerb("Lookup");
    this.icon.setName("Wiki");
    this.icon.setClickMask((((WidgetConfig.USE_GROUND_ITEM | WidgetConfig.USE_NPC) | WidgetConfig.USE_OBJECT) | WidgetConfig.USE_WIDGET));
    this.icon.setNoClickThrough(true);
    this.icon.setOnTargetEnterListener((ev) => {
      (this.wikiSelected = true);
      this.icon.setSpriteId(SpriteID.WikiIcon.SELECTED);
      this.client.setAllWidgetsAreOpTargetable(true);
});
    let searchIndex = (this.config.leftClickSearch() ? 4 : 5);
    this.icon.setAction(searchIndex, "Search");
    this.icon.setAction(6, "DPS");
    this.icon.setOnOpListener((ev) => {
      let op = (ev.getOp() - 1);
      if ((op == searchIndex))
      {
        this.openSearchInput();
      }
      else
      if ((op == 6))
      {
        this.wikiDpsManager.launch();
      }
});
    this.icon.setOnTargetLeaveListener((ev) => this.onDeselect());
    this.icon.revalidate();
  }

  onScriptPostFired(scriptPostFired) {
    if ((scriptPostFired.getScriptId() == ScriptID.WIKI_ICON_UPDATE))
    {
      let w = this.client.getWidget(InterfaceID.Orbs.WIKI_ICON);
      if ((w != null))
      {
        w.setHidden(true);
      }
      (w = this.client.getWidget(InterfaceID.OrbsNomap.WIKI_ICON));
      if ((w != null))
      {
        w.setHidden(true);
      }
    }
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), WikiPlugin.CONFIG_GROUP_KEY))
    {
      this.clientThread.invokeLater(() => {
        this.removeWidgets();
        this.addWidgets();
});
    }
  }

  onDeselect() {
    this.client.setAllWidgetsAreOpTargetable(false);
    (this.wikiSelected = false);
    if ((this.icon != null))
    {
      this.icon.setSpriteId(SpriteID.WikiIcon.DESELECTED);
    }
  }

  onMenuOptionClicked(ev) {
    optarget:
    if (this.wikiSelected)
    {
      this.onDeselect();
      this.client.setWidgetSelected(false);
      ev.consume();
      let type;
      let id;
      let name;
      let location;
      switch (ev.getMenuAction()) {
        case (typeof RUNELITE === 'undefined' ? null : RUNELITE):
        case (typeof CANCEL === 'undefined' ? null : CANCEL):
        case (typeof WIDGET_TARGET_ON_GROUND_ITEM === 'undefined' ? null : WIDGET_TARGET_ON_GROUND_ITEM):
        case (typeof WIDGET_TARGET_ON_NPC === 'undefined' ? null : WIDGET_TARGET_ON_NPC):
        case (typeof WIDGET_TARGET_ON_GAME_OBJECT === 'undefined' ? null : WIDGET_TARGET_ON_GAME_OBJECT):
        case (typeof WIDGET_TARGET_ON_WIDGET === 'undefined' ? null : WIDGET_TARGET_ON_WIDGET):
        default:
      }
      (name = Text.removeTags(name));
      let urlBuilder = WikiPlugin.WIKI_BASE.newBuilder();
      urlBuilder.addPathSegments("w/Special:Lookup").addQueryParameter("type", type).addQueryParameter("id", ("" + id)).addQueryParameter("name", name).addQueryParameter(WikiPlugin.UTM_SOURCE_KEY, WikiPlugin.UTM_SOURCE_VALUE);
      if ((location != null))
      {
        urlBuilder.addQueryParameter("x", ("" + location.getX())).addQueryParameter("y", ("" + location.getY())).addQueryParameter("plane", ("" + location.getPlane()));
      }
      let url = urlBuilder.build();
      LinkBrowser.browse(url.toString());
      return;
    }
  }

  openSearchInput() {
    this.wikiSearchChatboxTextInputProvider.get_().build();
  }

  getWidget(wid, index) {
    let w = this.client.getWidget(wid);
    if ((index != (-1)))
    {
      (w = w.getChild(index));
    }
    return w;
  }

  onMenuEntryAdded(event) {
    let widgetIndex = event.getActionParam0();
    let widgetID = event.getActionParam1();
    if ((this.wikiSelected && (event.getType() == MenuAction.WIDGET_TARGET_ON_WIDGET.getId())))
    {
      let menu = this.client.getMenu();
      let menuEntries = menu.getMenuEntries();
      let w = this.getWidget(widgetID, widgetIndex);
      if ((((w.getType() == WidgetType.GRAPHIC) && (w.getItemId() != (-1))) && (w.getItemId() != ItemID.BLANKOBJECT)))
      {
        for (let ourEntry = (menuEntries.length - 1); (ourEntry >= 0); (ourEntry--))
        {
          let entry = menuEntries[ourEntry];
          if ((entry.getType() == MenuAction.WIDGET_TARGET_ON_WIDGET))
          {
            let id = this.itemManager.canonicalize(w.getItemId());
            let name = this.itemManager.getItemComposition(id).getMembersName();
            if (__eq("null", name))
            {
              menu.removeMenuEntry(entry);
            }
            else
            {
              entry.setTarget((JagexColors.MENU_TARGET_TAG + name));
            }
            break;
          }
        }
      }
      else
      {
        let oldEntries = menuEntries;
        (menuEntries = Arrays.copyOf(menuEntries, (menuEntries.length - 1)));
        for (let ourEntry = (oldEntries.length - 1); ((ourEntry >= 2) && (oldEntries[(oldEntries.length - 1)].getType() != MenuAction.WIDGET_TARGET_ON_WIDGET)); (ourEntry--))
        {
          (menuEntries[(ourEntry - 1)] = oldEntries[ourEntry]);
        }
        this.client.setMenuEntries(menuEntries);
      }
    }
    if (((event.getType() == MenuAction.CC_OP.getId()) && (WidgetUtil.componentToInterface(widgetID) == InterfaceID.STATS)))
    {
      let w = this.getWidget(widgetID, widgetIndex);
      if (((w.getActions() == null) || (w.getParentId() != InterfaceID.Stats.UNIVERSE)))
      {
        return;
      }
      let action = Stream.of_(w.getActions()).filter((s) => ((s != null) && (!__isEmpty(s)))).findFirst().orElse(null);
      if ((action == null))
      {
        return;
      }
      this.client.createMenuEntry((-1)).setTarget(action.replace("View ", "").replace(" guide", "")).setOption(WikiPlugin.MENUOP_WIKI).setType(MenuAction.RUNELITE).onClick((ev) => LinkBrowser.browse(WikiPlugin.WIKI_BASE.newBuilder().addPathSegment("w").addPathSegment(Text.removeTags(ev.getTarget())).addQueryParameter(WikiPlugin.UTM_SOURCE_KEY, WikiPlugin.UTM_SOURCE_VALUE).build().toString()));
    }
    if (((event.getType() == MenuAction.CC_OP.getId()) && (WidgetUtil.componentToInterface(widgetID) == InterfaceID.CA_TASKS)))
    {
      let w = this.getWidget(widgetID, widgetIndex);
      if (((w.getActions() == null) || (w.getParentId() != InterfaceID.CaTasks.TASKS_BACKGROUND)))
      {
        return;
      }
      this.client.getMenu().createMenuEntry((-1)).setTarget(w.getName()).setOption(WikiPlugin.MENUOP_WIKI).setType(MenuAction.RUNELITE).onClick((ev) => LinkBrowser.browse(WikiPlugin.WIKI_BASE.newBuilder().addPathSegment("w").addPathSegment(Text.removeTags(ev.getTarget())).addQueryParameter(WikiPlugin.UTM_SOURCE_KEY, WikiPlugin.UTM_SOURCE_VALUE).build().toString()));
    }
  }

}

