import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class IndexType {
  static ANIMATIONS = Object.assign(new IndexType(), { __enumName: "ANIMATIONS" });
  static SKELETONS = Object.assign(new IndexType(), { __enumName: "SKELETONS" });
  static CONFIGS = Object.assign(new IndexType(), { __enumName: "CONFIGS" });
  static INTERFACES = Object.assign(new IndexType(), { __enumName: "INTERFACES" });
  static SOUNDEFFECTS = Object.assign(new IndexType(), { __enumName: "SOUNDEFFECTS" });
  static MAPS = Object.assign(new IndexType(), { __enumName: "MAPS" });
  static MUSIC_TRACKS = Object.assign(new IndexType(), { __enumName: "MUSIC_TRACKS" });
  static MODELS = Object.assign(new IndexType(), { __enumName: "MODELS" });
  static SPRITES = Object.assign(new IndexType(), { __enumName: "SPRITES" });
  static TEXTURES = Object.assign(new IndexType(), { __enumName: "TEXTURES" });
  static BINARY = Object.assign(new IndexType(), { __enumName: "BINARY" });
  static MUSIC_JINGLES = Object.assign(new IndexType(), { __enumName: "MUSIC_JINGLES" });
  static CLIENTSCRIPT = Object.assign(new IndexType(), { __enumName: "CLIENTSCRIPT" });
  static FONTS = Object.assign(new IndexType(), { __enumName: "FONTS" });
  static MUSIC_SAMPLES = Object.assign(new IndexType(), { __enumName: "MUSIC_SAMPLES" });
  static MUSIC_PATCHES = Object.assign(new IndexType(), { __enumName: "MUSIC_PATCHES" });
  static WORLDMAP_GEOGRAPHY = Object.assign(new IndexType(), { __enumName: "WORLDMAP_GEOGRAPHY" });
  static WORLDMAP = Object.assign(new IndexType(), { __enumName: "WORLDMAP" });
  static WORLDMAP_GROUND = Object.assign(new IndexType(), { __enumName: "WORLDMAP_GROUND" });
  static DBTABLEINDEX = Object.assign(new IndexType(), { __enumName: "DBTABLEINDEX" });
  static ANIMAYAS = Object.assign(new IndexType(), { __enumName: "ANIMAYAS" });
  static GAMEVALS = Object.assign(new IndexType(), { __enumName: "GAMEVALS" });
  name() { return this.__enumName; }
  static values() { return [IndexType.ANIMATIONS, IndexType.SKELETONS, IndexType.CONFIGS, IndexType.INTERFACES, IndexType.SOUNDEFFECTS, IndexType.MAPS, IndexType.MUSIC_TRACKS, IndexType.MODELS, IndexType.SPRITES, IndexType.TEXTURES, IndexType.BINARY, IndexType.MUSIC_JINGLES, IndexType.CLIENTSCRIPT, IndexType.FONTS, IndexType.MUSIC_SAMPLES, IndexType.MUSIC_PATCHES, IndexType.WORLDMAP_GEOGRAPHY, IndexType.WORLDMAP, IndexType.WORLDMAP_GROUND, IndexType.DBTABLEINDEX, IndexType.ANIMAYAS, IndexType.GAMEVALS]; }

  id = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(id) {
    (this.id = id);
  }

  static __clinitDone = false;
  static __clinit() {
    if (IndexType.__clinitDone) return;
    IndexType.__clinitDone = true;
  }

  getNumber() {
    return this.id;
  }

}

