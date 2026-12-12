import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Config } from './Config.js';
import { ExpandResizeType } from './ExpandResizeType.js';
import { FlashNotification } from './FlashNotification.js';
import { FontType } from './FontType.js';
import { Keybind } from './Keybind.js';
import { NotificationSound } from './NotificationSound.js';
import { RequestFocusType } from './RequestFocusType.js';
import { TooltipPositionType } from './TooltipPositionType.js';
import { WarningOnExit } from './WarningOnExit.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { InputEvent } from '../../../../../tools/runtime/java/awt/event/InputEvent.js';
import { KeyEvent } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Constants } from '../../api/Constants.js';
import { ContainableFrame } from '../ui/ContainableFrame.js';
import { ComponentConstants } from '../ui/overlay/components/ComponentConstants.js';
import { OSType } from '../util/OSType.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class RuneLiteConfig extends Config {
  GROUP_NAME = "runelite";
  SIDEBAR_SIDE = "sidebarSide";
  GAME_SIZE = "gameSize";
  LOCK_WINDOW_SIZE = "lockWindowSize";
  CONTAIN_IN_SCREEN = "containInScreen2";
  REMEMBER_SCREEN_BOUNDS = "rememberScreenBounds";
  WINDOW_OPACITY = "uiWindowOpacity";
  GAME_ALWAYS_ON_TOP = "gameAlwaysOnTop";
  USERNAME_IN_TITLE = "usernameInTitle";
  windowSettings = "windowSettings";
  notificationSettings = "notificationSettings";
  overlaySettings = "overlaySettings";

  static __fieldAnns = {
    windowSettings: { type: "String", anns: ["ConfigSection(name=Window settings,description=Settings relating to the client's window and frame.,position=0)"], ctor: () => String },
    notificationSettings: { type: "String", anns: ["ConfigSection(name=Notification settings,description=Settings relating to notifications.,position=1)"], ctor: () => String },
    overlaySettings: { type: "String", anns: ["ConfigSection(name=Overlay settings,description=Settings relating to fonts.,position=2)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteConfig.__clinitDone) return;
    RuneLiteConfig.__clinitDone = true;
  }

  gameSize() {
    return Constants.GAME_FIXED_SIZE;
  }

  automaticResizeType() {
    return ExpandResizeType.KEEP_GAME_SIZE;
  }

  lockWindowSize() {
    return false;
  }

  containInScreen() {
    return ContainableFrame.Mode.RESIZING;
  }

  rememberScreenBounds() {
    return true;
  }

  enableCustomChrome() {
    return (OSType.getOSType() == OSType.Windows);
  }

  windowOpacity() {
    return 100;
  }

  gameAlwaysOnTop() {
    return false;
  }

  warningOnExit() {
    return WarningOnExit.LOGGED_IN;
  }

  usernameInTitle() {
    return true;
  }

  sidebarSide() {
    return SidebarSide.RIGHT;
  }

  enableTrayIcon() {
    return true;
  }

  enableTrayNotifications() {
    return true;
  }

  notificationRequestFocus() {
    return RequestFocusType.OFF;
  }

  notificationSound() {
    return NotificationSound.NATIVE;
  }

  notificationVolume() {
    return 100;
  }

  notificationTimeout() {
    return 10000;
  }

  enableGameMessageNotification() {
    return false;
  }

  flashNotification() {
    return FlashNotification.DISABLED;
  }

  sendNotificationsWhenFocused() {
    return false;
  }

  notificationFlashColor() {
    return new Color(255, 0, 0, 70);
  }

  dynamicOverlayFont() {
    return FontType.SMALL;
  }

  tooltipFont() {
    return FontType.SMALL;
  }

  interfaceFont() {
    return FontType.REGULAR;
  }

  infoboxFont() {
    return FontType.REGULAR;
  }

  tooltipPosition() {
    return TooltipPositionType.UNDER_CURSOR;
  }

  infoBoxVertical() {
    return false;
  }

  infoBoxSize() {
    return 35;
  }

  infoBoxTextOutline() {
    return false;
  }

  overlayBackgroundColor() {
    return ComponentConstants.STANDARD_BACKGROUND_COLOR;
  }

  sidebarToggleKey() {
    return new Keybind(KeyEvent.VK_F11, InputEvent.CTRL_DOWN_MASK);
  }

  panelToggleKey() {
    return new Keybind(KeyEvent.VK_F12, InputEvent.CTRL_DOWN_MASK);
  }

  blockExtraMouseButtons() {
    return true;
  }

  useWikiItemPrices() {
    return true;
  }

  dragHotkey() {
    return Keybind.ALT;
  }

}


export class SidebarSide {
  static RIGHT = Object.assign(new SidebarSide(), { __enumName: "RIGHT" });
  static LEFT = Object.assign(new SidebarSide(), { __enumName: "LEFT" });
  name() { return this.__enumName; }
  static values() { return [SidebarSide.RIGHT, SidebarSide.LEFT]; }

  static __clinitDone = false;
  static __clinit() {
    if (SidebarSide.__clinitDone) return;
    SidebarSide.__clinitDone = true;
  }

}

