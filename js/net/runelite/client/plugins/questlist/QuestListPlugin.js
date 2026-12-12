import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Client } from '../../../api/Client.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { VarClientIntChanged } from '../../../api/events/VarClientIntChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { DBTableID } from '../../../api/gameval/DBTableID.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { SoundEffectID } from '../../../api/gameval/SoundEffectID.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetPositionMode } from '../../../api/widgets/WidgetPositionMode.js';
import { WidgetType } from '../../../api/widgets/WidgetType.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatboxPanelManager } from '../../game/chatbox/ChatboxPanelManager.js';
import { ChatboxTextInput } from '../../game/chatbox/ChatboxTextInput.js';
import { Plugin } from '../Plugin.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class QuestListPlugin extends Plugin {
  static __f_MENU_OPEN_done = false;
  static get MENU_OPEN() {
    if (!QuestListPlugin.__f_MENU_OPEN_done) { QuestListPlugin.__f_MENU_OPEN_done = true; QuestListPlugin.__f_MENU_OPEN = "Open"; }
    return QuestListPlugin.__f_MENU_OPEN;
  }
  static set MENU_OPEN(v) { QuestListPlugin.__f_MENU_OPEN = v; QuestListPlugin.__f_MENU_OPEN_done = true; }
  static __f_MENU_CLOSE_done = false;
  static get MENU_CLOSE() {
    if (!QuestListPlugin.__f_MENU_CLOSE_done) { QuestListPlugin.__f_MENU_CLOSE_done = true; QuestListPlugin.__f_MENU_CLOSE = "Close"; }
    return QuestListPlugin.__f_MENU_CLOSE;
  }
  static set MENU_CLOSE(v) { QuestListPlugin.__f_MENU_CLOSE = v; QuestListPlugin.__f_MENU_CLOSE_done = true; }
  static __f_MENU_SEARCH_done = false;
  static get MENU_SEARCH() {
    if (!QuestListPlugin.__f_MENU_SEARCH_done) { QuestListPlugin.__f_MENU_SEARCH_done = true; QuestListPlugin.__f_MENU_SEARCH = "Search"; }
    return QuestListPlugin.__f_MENU_SEARCH;
  }
  static set MENU_SEARCH(v) { QuestListPlugin.__f_MENU_SEARCH = v; QuestListPlugin.__f_MENU_SEARCH_done = true; }
  client;
  chatboxPanelManager;
  clientThread;
  searchInput;
  questSearchButton;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    chatboxPanelManager: { type: "ChatboxPanelManager", anns: ["Inject"], ctor: () => ChatboxPanelManager },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (QuestListPlugin.__clinitDone) return;
    QuestListPlugin.__clinitDone = true;
  }

  startUp() {
    this.clientThread.invoke(__mref(this, "addQuestButtons"));
  }

  shutDown() {
    let header = this.client.getWidget(InterfaceID.Questlist.UNIVERSE);
    if ((header != null))
    {
      header.deleteAllChildren();
    }
  }

  onScriptPostFired(event) {
    if ((event.getScriptId() == ScriptID.QUESTLIST_INIT))
    {
      this.addQuestButtons();
    }
  }

  addQuestButtons() {
    let header = this.client.getWidget(InterfaceID.Questlist.UNIVERSE);
    if ((header != null))
    {
      header.deleteAllChildren();
      (this.questSearchButton = header.createChild((-1), WidgetType.GRAPHIC));
      this.questSearchButton.setSpriteId(SpriteID.GeSmallicons.SEARCH);
      this.questSearchButton.setOriginalWidth(18);
      this.questSearchButton.setOriginalHeight(17);
      this.questSearchButton.setXPositionMode(WidgetPositionMode.ABSOLUTE_RIGHT);
      this.questSearchButton.setOriginalX(5);
      this.questSearchButton.setOriginalY(0);
      this.questSearchButton.setHasListener(true);
      this.questSearchButton.setAction(1, QuestListPlugin.MENU_OPEN);
      this.questSearchButton.setOnOpListener((e) => this.openSearch());
      this.questSearchButton.setName(QuestListPlugin.MENU_SEARCH);
      this.questSearchButton.revalidate();
    }
  }

  onVarbitChanged(varbitChanged) {
    if ((this.isChatboxOpen() && (!this.isOnQuestTab())))
    {
      this.chatboxPanelManager.close();
    }
  }

  onVarClientIntChanged(varClientIntChanged) {
    if ((varClientIntChanged.getIndex() == VarClientID.TOPLEVEL_PANEL))
    {
      if ((this.isChatboxOpen() && (!this.isOnQuestTab())))
      {
        this.chatboxPanelManager.close();
      }
    }
  }

  onScriptCallbackEvent(scriptCallbackEvent) {
    if (((!__eq("questFilter", scriptCallbackEvent.getEventName())) || (!this.isChatboxOpen())))
    {
      return;
    }
    let filter = this.searchInput.getValue();
    if (Strings.isNullOrEmpty(filter))
    {
      return;
    }
    let intStack = this.client.getIntStack();
    let intStackSize = this.client.getIntStackSize();
    let row = intStack[(intStackSize - 1)];
    let questName = this.client.getDBTableField(row, DBTableID.Quest.COL_DISPLAYNAME, 0)[0];
    (intStack[(intStackSize - 2)] = (questName.toLowerCase().contains(filter.toLowerCase()) ? 0 : 1));
  }

  isOnQuestTab() {
    return ((this.client.getVarbitValue(VarbitID.SIDE_JOURNAL_TAB) == 1) && (this.client.getVarcIntValue(VarClientID.TOPLEVEL_PANEL) == 2));
  }

  isChatboxOpen() {
    return ((this.searchInput != null) && (this.chatboxPanelManager.getCurrentInput() == this.searchInput));
  }

  closeSearch() {
    this.chatboxPanelManager.close();
    this.redrawQuests();
    this.client.playSoundEffect(SoundEffectID.INTERFACE_SELECT1);
  }

  openSearch() {
    this.client.playSoundEffect(SoundEffectID.INTERFACE_SELECT1);
    this.questSearchButton.setAction(1, QuestListPlugin.MENU_CLOSE);
    this.questSearchButton.setOnOpListener((e) => this.closeSearch());
    (this.searchInput = this.chatboxPanelManager.openTextInput("Search quest list").onChanged((s) => this.redrawQuests()).onDone((s) => false).onClose(() => {
      this.redrawQuests();
      this.questSearchButton.setOnOpListener((e) => this.openSearch());
      this.questSearchButton.setAction(1, QuestListPlugin.MENU_OPEN);
}).build());
  }

  redrawQuests() {
    let w = this.client.getWidget(InterfaceID.Questlist.CONTAINER);
    if ((w == null))
    {
      return;
    }
    let onVarTransmitListener = w.getOnVarTransmitListener();
    if ((onVarTransmitListener == null))
    {
      return;
    }
    this.clientThread.invokeLater(() => this.client.runScript(onVarTransmitListener));
  }

}

