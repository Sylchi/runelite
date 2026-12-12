import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CameraConfig } from './CameraConfig.js';
import { ControlFunction } from './ControlFunction.js';
import { Ints } from '../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { SettingID } from '../../../api/SettingID.js';
import { BeforeRender } from '../../../api/events/BeforeRender.js';
import { ClientTick } from '../../../api/events/ClientTick.js';
import { FocusChanged } from '../../../api/events/FocusChanged.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { KeyListener } from '../../input/KeyListener.js';
import { KeyManager } from '../../input/KeyManager.js';
import { MouseListener } from '../../input/MouseListener.js';
import { MouseManager } from '../../input/MouseManager.js';
import { Plugin } from '../Plugin.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';

export class CameraPlugin extends Plugin {
  static __f_DEFAULT_ZOOM_INCREMENT_done = false;
  static get DEFAULT_ZOOM_INCREMENT() {
    if (!CameraPlugin.__f_DEFAULT_ZOOM_INCREMENT_done) { CameraPlugin.__f_DEFAULT_ZOOM_INCREMENT_done = true; CameraPlugin.__f_DEFAULT_ZOOM_INCREMENT = 25; }
    return CameraPlugin.__f_DEFAULT_ZOOM_INCREMENT;
  }
  static set DEFAULT_ZOOM_INCREMENT(v) { CameraPlugin.__f_DEFAULT_ZOOM_INCREMENT = v; CameraPlugin.__f_DEFAULT_ZOOM_INCREMENT_done = true; }
  controlDown;
  rightClick;
  middleClick;
  defaultZoomSmallMin = 0;
  defaultZoomSmallMax = 0;
  defaultZoomBigMin = 0;
  defaultZoomBigMax = 0;
  menuHasEntries;
  client;
  clientThread;
  config;
  keyManager;
  mouseManager;
  tooltipManager;
  sliderTooltip;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "CameraConfig", anns: ["Inject"] },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
    mouseManager: { type: "MouseManager", anns: ["Inject"], ctor: () => MouseManager },
    tooltipManager: { type: "TooltipManager", anns: ["Inject"], ctor: () => TooltipManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CameraPlugin.__clinitDone) return;
    CameraPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((CameraConfig).class);
  }

  startUp() {
    (this.rightClick = false);
    (this.middleClick = false);
    (this.menuHasEntries = false);
    this.copyConfigs();
    this.keyManager.registerKeyListener(this);
    this.mouseManager.registerMouseListener(this);
    this.clientThread.invoke(() => {
      let sideSlider = this.client.getWidget(InterfaceID.SettingsSide.ZOOM_SLIDER);
      if ((sideSlider != null))
      {
        this.addZoomTooltip(sideSlider);
      }
      let settingsInit = this.client.getWidget(InterfaceID.Settings.UNIVERSE);
      if ((settingsInit != null))
      {
        this.client.createScriptEventBuilder(settingsInit.getOnLoadListener()).setSource(settingsInit).build().run();
      }
      if ((this.client.getGameState().getState() >= GameState.LOGGED_IN.getState()))
      {
        this.limitsChanged();
      }
});
  }

  shutDown() {
    this.client.setCameraMouseButtonMask(0);
    this.client.setCameraSpeed(1);
    this.client.setCameraPitchRelaxerEnabled(false);
    this.client.setInvertYaw(false);
    this.client.setInvertPitch(false);
    this.client.setCameraShakeDisabled(false);
    this.keyManager.unregisterKeyListener(this);
    this.mouseManager.unregisterMouseListener(this);
    (this.controlDown = false);
    this.clientThread.invoke(() => {
      let sideSlider = this.client.getWidget(InterfaceID.SettingsSide.ZOOM_SLIDER);
      if ((sideSlider != null))
      {
        sideSlider.setOnMouseRepeatListener(null);
      }
      let settingsInit = this.client.getWidget(InterfaceID.Settings.UNIVERSE);
      if ((settingsInit != null))
      {
        this.client.createScriptEventBuilder(settingsInit.getOnLoadListener()).setSource(settingsInit).build().run();
      }
      this.applyConfigs(false, 0);
});
  }

  copyConfigs() {
    this.client.setCameraMouseButtonMask(((this.config.rightClickMovesCamera() && (!this.config.rightClickMenuBlocksCamera())) ? ((1 << MouseEvent.BUTTON2) | (1 << 4)) : 0));
    this.client.setCameraSpeed(this.config.cameraSpeed());
    this.client.setCameraPitchRelaxerEnabled(this.config.relaxCameraPitch());
    this.client.setInvertYaw(this.config.invertYaw());
    this.client.setInvertPitch(this.config.invertPitch());
    this.client.setCameraShakeDisabled(this.config.disableCameraShake());
  }

  limitsChanged() {
    (this.defaultZoomSmallMin = this.client.getVarcIntValue(VarClientID.CAMERA_ZOOM_SMALL_MIN));
    (this.defaultZoomSmallMax = this.client.getVarcIntValue(VarClientID.CAMERA_ZOOM_SMALL_MAX));
    (this.defaultZoomBigMin = this.client.getVarcIntValue(VarClientID.CAMERA_ZOOM_BIG_MIN));
    (this.defaultZoomBigMax = this.client.getVarcIntValue(VarClientID.CAMERA_ZOOM_BIG_MAX));
    this.applyConfigs(this.config.innerLimit(), this.config.outerLimit());
  }

  applyConfigs(innerLimit, outerLimitAdj) {
    this.client.setVarcIntValue(VarClientID.CAMERA_ZOOM_SMALL_MAX, (innerLimit ? CameraConfig.INNER_ZOOM_LIMIT : this.defaultZoomSmallMax));
    this.client.setVarcIntValue(VarClientID.CAMERA_ZOOM_BIG_MAX, (innerLimit ? CameraConfig.INNER_ZOOM_LIMIT : this.defaultZoomBigMax));
    (outerLimitAdj = Ints.constrainToRange(outerLimitAdj, CameraConfig.OUTER_LIMIT_MIN, CameraConfig.OUTER_LIMIT_MAX));
    this.client.setVarcIntValue(VarClientID.CAMERA_ZOOM_SMALL_MIN, (this.defaultZoomSmallMin - outerLimitAdj));
    this.client.setVarcIntValue(VarClientID.CAMERA_ZOOM_BIG_MIN, (this.defaultZoomBigMin - outerLimitAdj));
  }

  onScriptCallbackEvent(event) {
    let intStack = this.client.getIntStack();
    let intStackSize = this.client.getIntStackSize();
    let exponent = 2;
    switch (event.getEventName()) {
      case "scrollWheelZoom":
      case "scrollWheelZoomIncrement":
      case "zoomLinToExp":
      case "zoomExpToLin":
    }
  }

  onScriptPostFired(ev) {
    if ((ev.getScriptId() == ScriptID.CAMERA_SET_ZOOM_LIMITS))
    {
      this.limitsChanged();
    }
  }

  onFocusChanged(event) {
    if ((!event.isFocused()))
    {
      (this.controlDown = false);
    }
  }

  onConfigChanged(ev) {
    if (__eq(ev.getGroup(), "zoom"))
    {
      this.copyConfigs();
      this.clientThread.invoke(() => this.applyConfigs(this.config.innerLimit(), this.config.outerLimit()));
    }
  }

  keyTyped(e) {
  }

  keyPressed(e) {
    if ((e.getKeyCode() == KeyEvent.VK_CONTROL))
    {
      (this.controlDown = true);
    }
  }

  keyReleased(e) {
    if ((e.getKeyCode() == KeyEvent.VK_CONTROL))
    {
      (this.controlDown = false);
      if ((this.config.controlFunction() == ControlFunction.CONTROL_TO_RESET))
      {
        let zoomValue = Ints.constrainToRange(this.config.ctrlZoomValue(), CameraConfig.OUTER_LIMIT_MIN, CameraConfig.INNER_ZOOM_LIMIT);
        this.clientThread.invokeLater(() => this.client.runScript(ScriptID.CAMERA_DO_ZOOM, zoomValue, zoomValue));
      }
    }
  }

  hasMenuEntries(menuEntries) {
    for (const menuEntry of menuEntries)
    {
      let action = menuEntry.getType();
      switch (action) {
        case (typeof CANCEL === 'undefined' ? null : CANCEL):
        case (typeof WALK === 'undefined' ? null : WALK):
        case (typeof SET_HEADING === 'undefined' ? null : SET_HEADING):
        case (typeof EXAMINE_OBJECT === 'undefined' ? null : EXAMINE_OBJECT):
        case (typeof EXAMINE_NPC === 'undefined' ? null : EXAMINE_NPC):
        case (typeof EXAMINE_ITEM_GROUND === 'undefined' ? null : EXAMINE_ITEM_GROUND):
        case (typeof EXAMINE_ITEM === 'undefined' ? null : EXAMINE_ITEM):
        case (typeof CC_OP_LOW_PRIORITY === 'undefined' ? null : CC_OP_LOW_PRIORITY):
        case (typeof GAME_OBJECT_FIRST_OPTION === 'undefined' ? null : GAME_OBJECT_FIRST_OPTION):
        case (typeof GAME_OBJECT_SECOND_OPTION === 'undefined' ? null : GAME_OBJECT_SECOND_OPTION):
        case (typeof GAME_OBJECT_THIRD_OPTION === 'undefined' ? null : GAME_OBJECT_THIRD_OPTION):
        case (typeof GAME_OBJECT_FOURTH_OPTION === 'undefined' ? null : GAME_OBJECT_FOURTH_OPTION):
        case (typeof GAME_OBJECT_FIFTH_OPTION === 'undefined' ? null : GAME_OBJECT_FIFTH_OPTION):
        case (typeof NPC_FIRST_OPTION === 'undefined' ? null : NPC_FIRST_OPTION):
        case (typeof NPC_SECOND_OPTION === 'undefined' ? null : NPC_SECOND_OPTION):
        case (typeof NPC_THIRD_OPTION === 'undefined' ? null : NPC_THIRD_OPTION):
        case (typeof NPC_FOURTH_OPTION === 'undefined' ? null : NPC_FOURTH_OPTION):
        case (typeof NPC_FIFTH_OPTION === 'undefined' ? null : NPC_FIFTH_OPTION):
        case (typeof GROUND_ITEM_FIRST_OPTION === 'undefined' ? null : GROUND_ITEM_FIRST_OPTION):
        case (typeof GROUND_ITEM_SECOND_OPTION === 'undefined' ? null : GROUND_ITEM_SECOND_OPTION):
        case (typeof GROUND_ITEM_THIRD_OPTION === 'undefined' ? null : GROUND_ITEM_THIRD_OPTION):
        case (typeof GROUND_ITEM_FOURTH_OPTION === 'undefined' ? null : GROUND_ITEM_FOURTH_OPTION):
        case (typeof GROUND_ITEM_FIFTH_OPTION === 'undefined' ? null : GROUND_ITEM_FIFTH_OPTION):
        case (typeof PLAYER_FIRST_OPTION === 'undefined' ? null : PLAYER_FIRST_OPTION):
        case (typeof PLAYER_SECOND_OPTION === 'undefined' ? null : PLAYER_SECOND_OPTION):
        case (typeof PLAYER_THIRD_OPTION === 'undefined' ? null : PLAYER_THIRD_OPTION):
        case (typeof PLAYER_FOURTH_OPTION === 'undefined' ? null : PLAYER_FOURTH_OPTION):
        case (typeof PLAYER_FIFTH_OPTION === 'undefined' ? null : PLAYER_FIFTH_OPTION):
        case (typeof PLAYER_SIXTH_OPTION === 'undefined' ? null : PLAYER_SIXTH_OPTION):
        case (typeof PLAYER_SEVENTH_OPTION === 'undefined' ? null : PLAYER_SEVENTH_OPTION):
        case (typeof PLAYER_EIGHTH_OPTION === 'undefined' ? null : PLAYER_EIGHTH_OPTION):
        default:
      }
    }
    return false;
  }

  onClientTick(event) {
    (this.menuHasEntries = this.hasMenuEntries(this.client.getMenuEntries()));
    (this.sliderTooltip = null);
  }

  onScriptPreFired(ev) {
    switch (ev.getScriptId()) {
      case ScriptID.SETTINGS_SLIDER_CHOOSE_ONOP:
      case ScriptID.ZOOM_SLIDER_ONDRAG:
      case ScriptID.SETTINGS_ZOOM_SLIDER_ONDRAG:
    }
  }

  onWidgetLoaded(ev) {
    if ((ev.getGroupId() == InterfaceID.SETTINGS_SIDE))
    {
      this.addZoomTooltip(this.client.getWidget(InterfaceID.SettingsSide.ZOOM_SLIDER));
    }
  }

  addZoomTooltip(w) {
    w.setOnMouseRepeatListener((ev) => (this.sliderTooltip = this.makeSliderTooltip()));
  }

  makeSliderTooltip() {
    let value_ = this.client.getVarcIntValue(VarClientID.CAMERA_ZOOM_BIG);
    let max = (this.config.innerLimit() ? CameraConfig.INNER_ZOOM_LIMIT : this.defaultZoomBigMax);
    return new Tooltip(((("Camera Zoom: " + value_) + " / ") + max));
  }

  onBeforeRender(ev) {
    if ((this.sliderTooltip != null))
    {
      this.tooltipManager.add(this.sliderTooltip);
    }
  }

  mousePressed(mouseEvent) {
    if ((SwingUtilities.isRightMouseButton(mouseEvent) && this.config.rightClickMovesCamera()))
    {
      let oneButton = (this.client.getVarpValue(VarPlayerID.OPTION_MOUSE) == 1);
      if (((!this.menuHasEntries) || oneButton))
      {
        (this.rightClick = true);
        (mouseEvent = new MouseEvent(mouseEvent.getSource(), mouseEvent.getID(), mouseEvent.getWhen(), mouseEvent.getModifiersEx(), mouseEvent.getX(), mouseEvent.getY(), mouseEvent.getClickCount(), mouseEvent.isPopupTrigger(), MouseEvent.BUTTON2));
      }
    }
    else
    if ((SwingUtilities.isMiddleMouseButton(mouseEvent) && this.config.middleClickMenu()))
    {
      (this.middleClick = true);
      (mouseEvent = new MouseEvent(mouseEvent.getSource(), mouseEvent.getID(), mouseEvent.getWhen(), mouseEvent.getModifiersEx(), mouseEvent.getX(), mouseEvent.getY(), mouseEvent.getClickCount(), mouseEvent.isPopupTrigger(), MouseEvent.BUTTON3));
    }
    return mouseEvent;
  }

  mouseReleased(mouseEvent) {
    if (this.rightClick)
    {
      (this.rightClick = false);
      (mouseEvent = new MouseEvent(mouseEvent.getSource(), mouseEvent.getID(), mouseEvent.getWhen(), mouseEvent.getModifiersEx(), mouseEvent.getX(), mouseEvent.getY(), mouseEvent.getClickCount(), mouseEvent.isPopupTrigger(), MouseEvent.BUTTON2));
    }
    if (this.middleClick)
    {
      (this.middleClick = false);
      (mouseEvent = new MouseEvent(mouseEvent.getSource(), mouseEvent.getID(), mouseEvent.getWhen(), mouseEvent.getModifiersEx(), mouseEvent.getX(), mouseEvent.getY(), mouseEvent.getClickCount(), mouseEvent.isPopupTrigger(), MouseEvent.BUTTON3));
    }
    return mouseEvent;
  }

  mouseDragged(mouseEvent) {
    return mouseEvent;
  }

  mouseMoved(mouseEvent) {
    return mouseEvent;
  }

  mouseClicked(mouseEvent) {
    return mouseEvent;
  }

  mouseEntered(mouseEvent) {
    return mouseEvent;
  }

  mouseExited(mouseEvent) {
    return mouseEvent;
  }

}

