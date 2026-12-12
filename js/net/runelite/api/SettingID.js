import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class SettingID {
  static __f_CAMERA_ZOOM_done = false;
  static get CAMERA_ZOOM() {
    if (!SettingID.__f_CAMERA_ZOOM_done) { SettingID.__f_CAMERA_ZOOM_done = true; SettingID.__f_CAMERA_ZOOM = 14; }
    return SettingID.__f_CAMERA_ZOOM;
  }
  static set CAMERA_ZOOM(v) { SettingID.__f_CAMERA_ZOOM = v; SettingID.__f_CAMERA_ZOOM_done = true; }
  static __f_MUSIC_VOLUME_done = false;
  static get MUSIC_VOLUME() {
    if (!SettingID.__f_MUSIC_VOLUME_done) { SettingID.__f_MUSIC_VOLUME_done = true; SettingID.__f_MUSIC_VOLUME = 30; }
    return SettingID.__f_MUSIC_VOLUME;
  }
  static set MUSIC_VOLUME(v) { SettingID.__f_MUSIC_VOLUME = v; SettingID.__f_MUSIC_VOLUME_done = true; }
  static __f_EFFECT_VOLUME_done = false;
  static get EFFECT_VOLUME() {
    if (!SettingID.__f_EFFECT_VOLUME_done) { SettingID.__f_EFFECT_VOLUME_done = true; SettingID.__f_EFFECT_VOLUME = 31; }
    return SettingID.__f_EFFECT_VOLUME;
  }
  static set EFFECT_VOLUME(v) { SettingID.__f_EFFECT_VOLUME = v; SettingID.__f_EFFECT_VOLUME_done = true; }
  static __f_AREA_VOLUME_done = false;
  static get AREA_VOLUME() {
    if (!SettingID.__f_AREA_VOLUME_done) { SettingID.__f_AREA_VOLUME_done = true; SettingID.__f_AREA_VOLUME = 32; }
    return SettingID.__f_AREA_VOLUME;
  }
  static set AREA_VOLUME(v) { SettingID.__f_AREA_VOLUME = v; SettingID.__f_AREA_VOLUME_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (SettingID.__clinitDone) return;
    SettingID.__clinitDone = true;
  }

}

