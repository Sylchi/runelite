import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Serializer } from './Serializer.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { TrayIcon } from '../../../../../tools/runtime/java/awt/TrayIcon.js';
import { Boolean } from '../../../../../tools/runtime/java/lang/Boolean.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { FlashNotification } from './FlashNotification.js';
import { NotificationSound } from './NotificationSound.js';
import { RequestFocusType } from './RequestFocusType.js';

export class Notification {
  static __f_OFF_done = false;
  static get OFF() {
    if (!Notification.__f_OFF_done) { Notification.__f_OFF_done = true; Notification.__f_OFF = new Notification(); }
    return Notification.__f_OFF;
  }
  static set OFF(v) { Notification.__f_OFF = v; Notification.__f_OFF_done = true; }
  static __f_ON_done = false;
  static get ON() {
    if (!Notification.__f_ON_done) { Notification.__f_ON_done = true; Notification.__f_ON = new Notification().withEnabled(true); }
    return Notification.__f_ON;
  }
  static set ON(v) { Notification.__f_ON = v; Notification.__f_ON_done = true; }
  enabled;
  initialized;
  override;
  tray;
  trayIconType = TrayIcon.MessageType.NONE;
  requestFocus;
  sound;
  soundName;
  volume = 0;
  timeout = 0;
  gameMessage;
  flash;
  flashColor;
  sendWhenFocused;

  withEnabled(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.enabled = v;
    return c;
  }

  withInitialized(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.initialized = v;
    return c;
  }

  withOverride(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.override = v;
    return c;
  }

  withTray(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.tray = v;
    return c;
  }

  withTrayIconType(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.trayIconType = v;
    return c;
  }

  withRequestFocus(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.requestFocus = v;
    return c;
  }

  withSound(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.sound = v;
    return c;
  }

  withSoundName(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.soundName = v;
    return c;
  }

  withVolume(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.volume = v;
    return c;
  }

  withTimeout(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.timeout = v;
    return c;
  }

  withGameMessage(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.gameMessage = v;
    return c;
  }

  withFlash(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.flash = v;
    return c;
  }

  withFlashColor(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.flashColor = v;
    return c;
  }

  withSendWhenFocused(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.sendWhenFocused = v;
    return c;
  }

  isEnabled() {
    return this.enabled;
  }

  setEnabled(v) {
    this.enabled = v;
  }

  isInitialized() {
    return this.initialized;
  }

  setInitialized(v) {
    this.initialized = v;
  }

  isOverride() {
    return this.override;
  }

  setOverride(v) {
    this.override = v;
  }

  isTray() {
    return this.tray;
  }

  setTray(v) {
    this.tray = v;
  }

  getTrayIconType() {
    return this.trayIconType;
  }

  setTrayIconType(v) {
    this.trayIconType = v;
  }

  getRequestFocus() {
    return this.requestFocus;
  }

  setRequestFocus(v) {
    this.requestFocus = v;
  }

  getSound() {
    return this.sound;
  }

  setSound(v) {
    this.sound = v;
  }

  getSoundName() {
    return this.soundName;
  }

  setSoundName(v) {
    this.soundName = v;
  }

  getVolume() {
    return this.volume;
  }

  setVolume(v) {
    this.volume = v;
  }

  getTimeout() {
    return this.timeout;
  }

  setTimeout(v) {
    this.timeout = v;
  }

  isGameMessage() {
    return this.gameMessage;
  }

  setGameMessage(v) {
    this.gameMessage = v;
  }

  getFlash() {
    return this.flash;
  }

  setFlash(v) {
    this.flash = v;
  }

  getFlashColor() {
    return this.flashColor;
  }

  setFlashColor(v) {
    this.flashColor = v;
  }

  isSendWhenFocused() {
    return this.sendWhenFocused;
  }

  setSendWhenFocused(v) {
    this.sendWhenFocused = v;
  }

  static __fieldAnns = {
    soundName: { type: "String", anns: ["Nullable"], ctor: () => String },
  };

  constructor(a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13) {
    this.enabled = a0;
    this.initialized = a1;
    this.override = a2;
    this.tray = a3;
    this.trayIconType = a4;
    this.requestFocus = a5;
    this.sound = a6;
    this.soundName = a7;
    this.volume = a8;
    this.timeout = a9;
    this.gameMessage = a10;
    this.flash = a11;
    this.flashColor = a12;
    this.sendWhenFocused = a13;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Notification.__clinitDone) return;
    Notification.__clinitDone = true;
  }

}

export class NotificationSerializer {
  gson;

  static __ctorParams = {
    1: [{ type: "Gson" }],
  };

  constructor(gson) {
    (this.gson = gson);
  }

  static __clinitDone = false;
  static __clinit() {
    if (NotificationSerializer.__clinitDone) return;
    NotificationSerializer.__clinitDone = true;
  }

  serialize(value_) {
    return this.gson.toJson(value_);
  }

  deserialize(s) {
    if ((__eq("true", s) || __eq("false", s)))
    {
      return new Notification().withEnabled(Boolean.parseBoolean(s));
    }
    return this.gson.fromJson(s, (Notification).class);
  }

}

