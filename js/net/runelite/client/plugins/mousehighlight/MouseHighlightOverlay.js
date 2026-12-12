import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { MouseHighlightConfig } from './MouseHighlightConfig.js';

export class MouseHighlightOverlay extends Overlay {
  static __f_WIDGET_MENU_ACTIONS_done = false;
  static get WIDGET_MENU_ACTIONS() {
    if (!MouseHighlightOverlay.__f_WIDGET_MENU_ACTIONS_done) { MouseHighlightOverlay.__f_WIDGET_MENU_ACTIONS_done = true; MouseHighlightOverlay.__f_WIDGET_MENU_ACTIONS = ImmutableSet.of_(MenuAction.WIDGET_TYPE_1, MenuAction.WIDGET_TARGET, MenuAction.WIDGET_CLOSE, MenuAction.WIDGET_TYPE_4, MenuAction.WIDGET_TYPE_5, MenuAction.WIDGET_CONTINUE, MenuAction.ITEM_USE_ON_ITEM, MenuAction.WIDGET_USE_ON_ITEM, MenuAction.ITEM_FIRST_OPTION, MenuAction.ITEM_SECOND_OPTION, MenuAction.ITEM_THIRD_OPTION, MenuAction.ITEM_FOURTH_OPTION, MenuAction.ITEM_FIFTH_OPTION, MenuAction.ITEM_USE, MenuAction.WIDGET_FIRST_OPTION, MenuAction.WIDGET_SECOND_OPTION, MenuAction.WIDGET_THIRD_OPTION, MenuAction.WIDGET_FOURTH_OPTION, MenuAction.WIDGET_FIFTH_OPTION, MenuAction.EXAMINE_ITEM, MenuAction.WIDGET_TARGET_ON_WIDGET, MenuAction.CC_OP_LOW_PRIORITY, MenuAction.CC_OP); }
    return MouseHighlightOverlay.__f_WIDGET_MENU_ACTIONS;
  }
  static set WIDGET_MENU_ACTIONS(v) { MouseHighlightOverlay.__f_WIDGET_MENU_ACTIONS = v; MouseHighlightOverlay.__f_WIDGET_MENU_ACTIONS_done = true; }
  tooltipManager;
  client;
  config;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "TooltipManager", ctor: () => TooltipManager }, { type: "MouseHighlightConfig", ctor: () => MouseHighlightConfig }],
  };

  constructor(client, tooltipManager, config) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    drawAfterInterface(InterfaceID.TOPLEVEL_DISPLAY);
    (this.client = client);
    (this.tooltipManager = tooltipManager);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MouseHighlightOverlay.__clinitDone) return;
    MouseHighlightOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (this.client.isMenuOpen())
    {
      return null;
    }
    let menuEntries = this.client.getMenuEntries();
    let last = (menuEntries.length - 1);
    if ((last < 0))
    {
      return null;
    }
    let menuEntry = menuEntries[last];
    let target = menuEntry.getTarget();
    let option = menuEntry.getOption();
    let type = menuEntry.getType();
    if (((type == MenuAction.RUNELITE_OVERLAY) || (type == MenuAction.CC_OP_LOW_PRIORITY)))
    {
      return null;
    }
    if (Strings.isNullOrEmpty(option))
    {
      return null;
    }
    switch (option) {
      case "Walk here":
      case "Cancel":
      case "Continue":
      case "Set heading":
      case "Move":
    }
    if (MouseHighlightOverlay.WIDGET_MENU_ACTIONS.contains(type))
    {
      let widgetId = menuEntry.getParam1();
      let groupId = WidgetUtil.componentToInterface(widgetId);
      if ((!this.config.uiTooltip()))
      {
        return null;
      }
      if (((!this.config.chatboxTooltip()) && (groupId == InterfaceID.CHATBOX)))
      {
        return null;
      }
      if ((this.config.disableSpellbooktooltip() && (groupId == InterfaceID.MAGIC_SPELLBOOK)))
      {
        return null;
      }
    }
    let tooltipTimeout = this.client.getVarcIntValue(VarClientID.TOOLTIP_TIME);
    if ((tooltipTimeout > this.client.getGameCycle()))
    {
      return null;
    }
    let tooltipDisplayed = this.client.getVarcIntValue(VarClientID.TOOLTIP_BUILT);
    if ((tooltipDisplayed == 1))
    {
      return null;
    }
    this.tooltipManager.addFront(new Tooltip((option + (Strings.isNullOrEmpty(target) ? "" : (" " + target)))));
    return null;
  }

}

