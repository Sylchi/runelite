import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class StructID {
  static __f_SETTINGS_MUSIC_VOLUME_done = false;
  static get SETTINGS_MUSIC_VOLUME() {
    if (!StructID.__f_SETTINGS_MUSIC_VOLUME_done) { StructID.__f_SETTINGS_MUSIC_VOLUME_done = true; StructID.__f_SETTINGS_MUSIC_VOLUME = 2753; }
    return StructID.__f_SETTINGS_MUSIC_VOLUME;
  }
  static set SETTINGS_MUSIC_VOLUME(v) { StructID.__f_SETTINGS_MUSIC_VOLUME = v; StructID.__f_SETTINGS_MUSIC_VOLUME_done = true; }
  static __f_SETTINGS_EFFECT_VOLUME_done = false;
  static get SETTINGS_EFFECT_VOLUME() {
    if (!StructID.__f_SETTINGS_EFFECT_VOLUME_done) { StructID.__f_SETTINGS_EFFECT_VOLUME_done = true; StructID.__f_SETTINGS_EFFECT_VOLUME = 2754; }
    return StructID.__f_SETTINGS_EFFECT_VOLUME;
  }
  static set SETTINGS_EFFECT_VOLUME(v) { StructID.__f_SETTINGS_EFFECT_VOLUME = v; StructID.__f_SETTINGS_EFFECT_VOLUME_done = true; }
  static __f_SETTINGS_AREA_VOLUME_done = false;
  static get SETTINGS_AREA_VOLUME() {
    if (!StructID.__f_SETTINGS_AREA_VOLUME_done) { StructID.__f_SETTINGS_AREA_VOLUME_done = true; StructID.__f_SETTINGS_AREA_VOLUME = 2755; }
    return StructID.__f_SETTINGS_AREA_VOLUME;
  }
  static set SETTINGS_AREA_VOLUME(v) { StructID.__f_SETTINGS_AREA_VOLUME = v; StructID.__f_SETTINGS_AREA_VOLUME_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (StructID.__clinitDone) return;
    StructID.__clinitDone = true;
  }

}

