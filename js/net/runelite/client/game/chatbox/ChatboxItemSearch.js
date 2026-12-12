import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatboxTextInput } from './ChatboxTextInput.js';
import { Ints } from '../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { LinkedHashMap } from '../../../../../../tools/runtime/java/util/LinkedHashMap.js';
import { Client } from '../../../api/Client.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ItemQuantityMode } from '../../../api/widgets/ItemQuantityMode.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetPositionMode } from '../../../api/widgets/WidgetPositionMode.js';
import { WidgetSizeMode } from '../../../api/widgets/WidgetSizeMode.js';
import { WidgetTextAlignment } from '../../../api/widgets/WidgetTextAlignment.js';
import { WidgetType } from '../../../api/widgets/WidgetType.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ItemManager } from '../ItemManager.js';
import { JagexColors } from '../../ui/JagexColors.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { UnsupportedOperationException } from '../../../../../../tools/runtime/java/lang/UnsupportedOperationException.js';
import { ChatboxPanelManager } from './ChatboxPanelManager.js';

export class ChatboxItemSearch extends ChatboxTextInput {
  static __f_ICON_HEIGHT_done = false;
  static get ICON_HEIGHT() {
    if (!ChatboxItemSearch.__f_ICON_HEIGHT_done) { ChatboxItemSearch.__f_ICON_HEIGHT_done = true; ChatboxItemSearch.__f_ICON_HEIGHT = 32; }
    return ChatboxItemSearch.__f_ICON_HEIGHT;
  }
  static set ICON_HEIGHT(v) { ChatboxItemSearch.__f_ICON_HEIGHT = v; ChatboxItemSearch.__f_ICON_HEIGHT_done = true; }
  static __f_ICON_WIDTH_done = false;
  static get ICON_WIDTH() {
    if (!ChatboxItemSearch.__f_ICON_WIDTH_done) { ChatboxItemSearch.__f_ICON_WIDTH_done = true; ChatboxItemSearch.__f_ICON_WIDTH = 36; }
    return ChatboxItemSearch.__f_ICON_WIDTH;
  }
  static set ICON_WIDTH(v) { ChatboxItemSearch.__f_ICON_WIDTH = v; ChatboxItemSearch.__f_ICON_WIDTH_done = true; }
  static __f_PADDING_done = false;
  static get PADDING() {
    if (!ChatboxItemSearch.__f_PADDING_done) { ChatboxItemSearch.__f_PADDING_done = true; ChatboxItemSearch.__f_PADDING = 6; }
    return ChatboxItemSearch.__f_PADDING;
  }
  static set PADDING(v) { ChatboxItemSearch.__f_PADDING = v; ChatboxItemSearch.__f_PADDING_done = true; }
  static __f_MAX_RESULTS_done = false;
  static get MAX_RESULTS() {
    if (!ChatboxItemSearch.__f_MAX_RESULTS_done) { ChatboxItemSearch.__f_MAX_RESULTS_done = true; ChatboxItemSearch.__f_MAX_RESULTS = 24; }
    return ChatboxItemSearch.__f_MAX_RESULTS;
  }
  static set MAX_RESULTS(v) { ChatboxItemSearch.__f_MAX_RESULTS = v; ChatboxItemSearch.__f_MAX_RESULTS_done = true; }
  static __f_FONT_SIZE_done = false;
  static get FONT_SIZE() {
    if (!ChatboxItemSearch.__f_FONT_SIZE_done) { ChatboxItemSearch.__f_FONT_SIZE_done = true; ChatboxItemSearch.__f_FONT_SIZE = 16; }
    return ChatboxItemSearch.__f_FONT_SIZE;
  }
  static set FONT_SIZE(v) { ChatboxItemSearch.__f_FONT_SIZE = v; ChatboxItemSearch.__f_FONT_SIZE_done = true; }
  static __f_HOVERED_OPACITY_done = false;
  static get HOVERED_OPACITY() {
    if (!ChatboxItemSearch.__f_HOVERED_OPACITY_done) { ChatboxItemSearch.__f_HOVERED_OPACITY_done = true; ChatboxItemSearch.__f_HOVERED_OPACITY = 128; }
    return ChatboxItemSearch.__f_HOVERED_OPACITY;
  }
  static set HOVERED_OPACITY(v) { ChatboxItemSearch.__f_HOVERED_OPACITY = v; ChatboxItemSearch.__f_HOVERED_OPACITY_done = true; }
  chatboxPanelManager;
  itemManager;
  client;
  results = new LinkedHashMap();
  tooltipText;
  index = (-1);
  onItemSelected;

  static __fieldAnns = {
    onItemSelected: { type: "Consumer", anns: ["Getter"] },
  };

  static __ctorParams = {
    4: [{ type: "ChatboxPanelManager", ctor: () => ChatboxPanelManager }, { type: "ClientThread", ctor: () => ClientThread }, { type: "ItemManager", ctor: () => ItemManager }, { type: "Client" }],
  };

  constructor(chatboxPanelManager, clientThread, itemManager, client) {
    super(this.chatboxPanelManager, clientThread);
    (this.chatboxPanelManager = chatboxPanelManager);
    (this.itemManager = itemManager);
    (this.client = client);
    lines(1);
    prompt("Item Search");
    onChanged((searchString) => clientThread.invokeLater(() => {
      this.filterResults();
      this.update();
}));
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatboxItemSearch.__clinitDone) return;
    ChatboxItemSearch.__clinitDone = true;
  }

  update() {
    let container = this.chatboxPanelManager.getContainerWidget();
    container.deleteAllChildren();
    let promptWidget = container.createChild((-1), WidgetType.TEXT);
    promptWidget.setText(getPrompt());
    promptWidget.setTextColor(8388608);
    promptWidget.setFontId(getFontID());
    promptWidget.setOriginalX(0);
    promptWidget.setOriginalY(5);
    promptWidget.setXPositionMode(WidgetPositionMode.ABSOLUTE_CENTER);
    promptWidget.setYPositionMode(WidgetPositionMode.ABSOLUTE_TOP);
    promptWidget.setOriginalHeight(ChatboxItemSearch.FONT_SIZE);
    promptWidget.setXTextAlignment(WidgetTextAlignment.CENTER);
    promptWidget.setYTextAlignment(WidgetTextAlignment.CENTER);
    promptWidget.setWidthMode(WidgetSizeMode.MINUS);
    promptWidget.revalidate();
    buildEdit(0, (5 + ChatboxItemSearch.FONT_SIZE), container.getWidth(), ChatboxItemSearch.FONT_SIZE);
    let separator = container.createChild((-1), WidgetType.LINE);
    separator.setOriginalX(0);
    separator.setOriginalY((8 + (ChatboxItemSearch.FONT_SIZE * 2)));
    separator.setXPositionMode(WidgetPositionMode.ABSOLUTE_CENTER);
    separator.setYPositionMode(WidgetPositionMode.ABSOLUTE_TOP);
    separator.setOriginalHeight(0);
    separator.setOriginalWidth(16);
    separator.setWidthMode(WidgetSizeMode.MINUS);
    separator.setTextColor(6710886);
    separator.revalidate();
    let x = ChatboxItemSearch.PADDING;
    let y = (ChatboxItemSearch.PADDING * 3);
    let idx = 0;
    for (const itemComposition of this.results.values())
    {
      let item = container.createChild((-1), WidgetType.GRAPHIC);
      item.setXPositionMode(WidgetPositionMode.ABSOLUTE_LEFT);
      item.setYPositionMode(WidgetPositionMode.ABSOLUTE_TOP);
      item.setOriginalX(x);
      item.setOriginalY((y + (ChatboxItemSearch.FONT_SIZE * 2)));
      item.setOriginalHeight(ChatboxItemSearch.ICON_HEIGHT);
      item.setOriginalWidth(ChatboxItemSearch.ICON_WIDTH);
      item.setName((JagexColors.MENU_TARGET_TAG + itemComposition.getName()));
      item.setItemId(itemComposition.getId());
      item.setItemQuantity(10000);
      item.setItemQuantityMode(ItemQuantityMode.NEVER);
      item.setBorderType(1);
      item.setAction(0, this.tooltipText);
      item.setHasListener(true);
      if ((this.index == idx))
      {
        item.setOpacity(ChatboxItemSearch.HOVERED_OPACITY);
      }
      else
      {
        item.setOnMouseOverListener((ev) => item.setOpacity(ChatboxItemSearch.HOVERED_OPACITY));
        item.setOnMouseLeaveListener((ev) => item.setOpacity(0));
      }
      item.setOnOpListener((ev) => {
        if ((this.onItemSelected != null))
        {
          this.onItemSelected.accept(itemComposition.getId());
        }
        this.chatboxPanelManager.close();
});
      (x += (ChatboxItemSearch.ICON_WIDTH + ChatboxItemSearch.PADDING));
      if (((x + ChatboxItemSearch.ICON_WIDTH) >= container.getWidth()))
      {
        (y += (ChatboxItemSearch.ICON_HEIGHT + ChatboxItemSearch.PADDING));
        (x = ChatboxItemSearch.PADDING);
      }
      item.revalidate();
      (idx++);
    }
  }

  keyPressed(ev) {
    if ((!this.chatboxPanelManager.shouldTakeInput()))
    {
      return;
    }
    switch (ev.getKeyCode()) {
      case KeyEvent.VK_ENTER:
      case KeyEvent.VK_TAB:
      case KeyEvent.VK_RIGHT:
      case KeyEvent.VK_LEFT:
      case KeyEvent.VK_UP:
      case KeyEvent.VK_DOWN:
      default:
    }
  }

  close() {
    value_("");
    this.results.clear();
    (this.index = (-1));
    super.close();
  }

  onDone(onDone) {
    throw new UnsupportedOperationException();
  }

  filterResults() {
    this.results.clear();
    (this.index = (-1));
    let search = getValue().toLowerCase();
    if (__isEmpty(search))
    {
      return;
    }
    let itemIcons = new HashSet();
    for (let i = 0; ((i < this.client.getItemCount()) && (this.results.size() < ChatboxItemSearch.MAX_RESULTS)); (i++))
    {
      let itemComposition = this.itemManager.getItemComposition(this.itemManager.canonicalize(i));
      let name = itemComposition.getName().toLowerCase();
      if ((((!__eq(name, "null")) && name.contains(search)) && (!this.results.containsKey(itemComposition.getId()))))
      {
        let itemIcon = new ItemIcon(itemComposition.getInventoryModel(), itemComposition.getAmbient(), itemComposition.getContrast(), itemComposition.getColorToReplaceWith(), itemComposition.getTextureToReplaceWith());
        if (itemIcons.contains(itemIcon))
        {
          continue;
        }
        itemIcons.add(itemIcon);
        this.results.put(itemComposition.getId(), itemComposition);
      }
    }
  }

  onItemSelected(onItemSelected) {
    (this.onItemSelected = onItemSelected);
    return this;
  }

  tooltipText(text) {
    (this.tooltipText = text);
    return this;
  }

}


export class ItemIcon {
  modelId = 0;
  ambient = 0;
  contrast = 0;
  colorsToReplace;
  texturesToReplace;

  static __clinitDone = false;
  static __clinit() {
    if (ItemIcon.__clinitDone) return;
    ItemIcon.__clinitDone = true;
  }

}

