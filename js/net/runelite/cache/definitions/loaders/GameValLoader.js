import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { GameValDefinition } from '../GameValDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class GameValLoader {
  static __f_ITEMS_done = false;
  static get ITEMS() {
    if (!GameValLoader.__f_ITEMS_done) { GameValLoader.__f_ITEMS_done = true; GameValLoader.__f_ITEMS = 0; }
    return GameValLoader.__f_ITEMS;
  }
  static set ITEMS(v) { GameValLoader.__f_ITEMS = v; GameValLoader.__f_ITEMS_done = true; }
  static __f_NPCS_done = false;
  static get NPCS() {
    if (!GameValLoader.__f_NPCS_done) { GameValLoader.__f_NPCS_done = true; GameValLoader.__f_NPCS = 1; }
    return GameValLoader.__f_NPCS;
  }
  static set NPCS(v) { GameValLoader.__f_NPCS = v; GameValLoader.__f_NPCS_done = true; }
  static __f_INVENTORIES_done = false;
  static get INVENTORIES() {
    if (!GameValLoader.__f_INVENTORIES_done) { GameValLoader.__f_INVENTORIES_done = true; GameValLoader.__f_INVENTORIES = 2; }
    return GameValLoader.__f_INVENTORIES;
  }
  static set INVENTORIES(v) { GameValLoader.__f_INVENTORIES = v; GameValLoader.__f_INVENTORIES_done = true; }
  static __f_VARPS_done = false;
  static get VARPS() {
    if (!GameValLoader.__f_VARPS_done) { GameValLoader.__f_VARPS_done = true; GameValLoader.__f_VARPS = 3; }
    return GameValLoader.__f_VARPS;
  }
  static set VARPS(v) { GameValLoader.__f_VARPS = v; GameValLoader.__f_VARPS_done = true; }
  static __f_VARBITS_done = false;
  static get VARBITS() {
    if (!GameValLoader.__f_VARBITS_done) { GameValLoader.__f_VARBITS_done = true; GameValLoader.__f_VARBITS = 4; }
    return GameValLoader.__f_VARBITS;
  }
  static set VARBITS(v) { GameValLoader.__f_VARBITS = v; GameValLoader.__f_VARBITS_done = true; }
  static __f_OBJECTS_done = false;
  static get OBJECTS() {
    if (!GameValLoader.__f_OBJECTS_done) { GameValLoader.__f_OBJECTS_done = true; GameValLoader.__f_OBJECTS = 6; }
    return GameValLoader.__f_OBJECTS;
  }
  static set OBJECTS(v) { GameValLoader.__f_OBJECTS = v; GameValLoader.__f_OBJECTS_done = true; }
  static __f_ANIMATIONS_done = false;
  static get ANIMATIONS() {
    if (!GameValLoader.__f_ANIMATIONS_done) { GameValLoader.__f_ANIMATIONS_done = true; GameValLoader.__f_ANIMATIONS = 7; }
    return GameValLoader.__f_ANIMATIONS;
  }
  static set ANIMATIONS(v) { GameValLoader.__f_ANIMATIONS = v; GameValLoader.__f_ANIMATIONS_done = true; }
  static __f_SPOTANIMS_done = false;
  static get SPOTANIMS() {
    if (!GameValLoader.__f_SPOTANIMS_done) { GameValLoader.__f_SPOTANIMS_done = true; GameValLoader.__f_SPOTANIMS = 8; }
    return GameValLoader.__f_SPOTANIMS;
  }
  static set SPOTANIMS(v) { GameValLoader.__f_SPOTANIMS = v; GameValLoader.__f_SPOTANIMS_done = true; }
  static __f_DBROWS_done = false;
  static get DBROWS() {
    if (!GameValLoader.__f_DBROWS_done) { GameValLoader.__f_DBROWS_done = true; GameValLoader.__f_DBROWS = 9; }
    return GameValLoader.__f_DBROWS;
  }
  static set DBROWS(v) { GameValLoader.__f_DBROWS = v; GameValLoader.__f_DBROWS_done = true; }
  static __f_DBTABLES_done = false;
  static get DBTABLES() {
    if (!GameValLoader.__f_DBTABLES_done) { GameValLoader.__f_DBTABLES_done = true; GameValLoader.__f_DBTABLES = 10; }
    return GameValLoader.__f_DBTABLES;
  }
  static set DBTABLES(v) { GameValLoader.__f_DBTABLES = v; GameValLoader.__f_DBTABLES_done = true; }
  static __f_JINGLES_done = false;
  static get JINGLES() {
    if (!GameValLoader.__f_JINGLES_done) { GameValLoader.__f_JINGLES_done = true; GameValLoader.__f_JINGLES = 11; }
    return GameValLoader.__f_JINGLES;
  }
  static set JINGLES(v) { GameValLoader.__f_JINGLES = v; GameValLoader.__f_JINGLES_done = true; }
  static __f_SPRITES_done = false;
  static get SPRITES() {
    if (!GameValLoader.__f_SPRITES_done) { GameValLoader.__f_SPRITES_done = true; GameValLoader.__f_SPRITES = 12; }
    return GameValLoader.__f_SPRITES;
  }
  static set SPRITES(v) { GameValLoader.__f_SPRITES = v; GameValLoader.__f_SPRITES_done = true; }
  static __f_INTERFACES_LEGACY_done = false;
  static get INTERFACES_LEGACY() {
    if (!GameValLoader.__f_INTERFACES_LEGACY_done) { GameValLoader.__f_INTERFACES_LEGACY_done = true; GameValLoader.__f_INTERFACES_LEGACY = 13; }
    return GameValLoader.__f_INTERFACES_LEGACY;
  }
  static set INTERFACES_LEGACY(v) { GameValLoader.__f_INTERFACES_LEGACY = v; GameValLoader.__f_INTERFACES_LEGACY_done = true; }
  static __f_INTERFACES_done = false;
  static get INTERFACES() {
    if (!GameValLoader.__f_INTERFACES_done) { GameValLoader.__f_INTERFACES_done = true; GameValLoader.__f_INTERFACES = 14; }
    return GameValLoader.__f_INTERFACES;
  }
  static set INTERFACES(v) { GameValLoader.__f_INTERFACES = v; GameValLoader.__f_INTERFACES_done = true; }
  static __f_VARCS_done = false;
  static get VARCS() {
    if (!GameValLoader.__f_VARCS_done) { GameValLoader.__f_VARCS_done = true; GameValLoader.__f_VARCS = 15; }
    return GameValLoader.__f_VARCS;
  }
  static set VARCS(v) { GameValLoader.__f_VARCS = v; GameValLoader.__f_VARCS_done = true; }
  static __f_SFX_done = false;
  static get SFX() {
    if (!GameValLoader.__f_SFX_done) { GameValLoader.__f_SFX_done = true; GameValLoader.__f_SFX = 16; }
    return GameValLoader.__f_SFX;
  }
  static set SFX(v) { GameValLoader.__f_SFX = v; GameValLoader.__f_SFX_done = true; }
  static __f_MIDI_done = false;
  static get MIDI() {
    if (!GameValLoader.__f_MIDI_done) { GameValLoader.__f_MIDI_done = true; GameValLoader.__f_MIDI = 17; }
    return GameValLoader.__f_MIDI;
  }
  static set MIDI(v) { GameValLoader.__f_MIDI = v; GameValLoader.__f_MIDI_done = true; }
  static __f_JINGLE_done = false;
  static get JINGLE() {
    if (!GameValLoader.__f_JINGLE_done) { GameValLoader.__f_JINGLE_done = true; GameValLoader.__f_JINGLE = 18; }
    return GameValLoader.__f_JINGLE;
  }
  static set JINGLE(v) { GameValLoader.__f_JINGLE = v; GameValLoader.__f_JINGLE_done = true; }
  static __f_AMBIENTSOUND_done = false;
  static get AMBIENTSOUND() {
    if (!GameValLoader.__f_AMBIENTSOUND_done) { GameValLoader.__f_AMBIENTSOUND_done = true; GameValLoader.__f_AMBIENTSOUND = 19; }
    return GameValLoader.__f_AMBIENTSOUND;
  }
  static set AMBIENTSOUND(v) { GameValLoader.__f_AMBIENTSOUND = v; GameValLoader.__f_AMBIENTSOUND_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (GameValLoader.__clinitDone) return;
    GameValLoader.__clinitDone = true;
  }

  load(gameValId, id, data) {
    let v = new GameValDefinition();
    v.setGameValId(gameValId);
    v.setId(id);
    if ((gameValId == 10))
    {
      let is = new InputStream(data);
      is.readUnsignedByte();
      v.setName(is.readString());
      v.setFiles(new HashMap());
      for (let iid = 0; ; (iid++))
      {
        let counter = is.readUnsignedByte();
        if ((counter == 0))
        {
          break;
        }
        v.getFiles().put(iid, is.readString());
      }
    }
    else
    if ((gameValId == 13))
    {
      let is = new InputStream(data);
      v.setName(is.readString());
      v.setFiles(new HashMap());
      let endIdx = (data.length - 1);
      while ((data[endIdx] != (-1)))
      {
        (endIdx--);
      }
      let msb = 0;
      for (; ; )
      {
        let iid = is.readUnsignedByte();
        if (((iid == 255) && (is.getOffset() == (endIdx + 1))))
        {
          break;
        }
        v.getFiles().put((msb | iid), is.readString());
        if ((iid == 255))
        {
          (msb += 256);
        }
      }
    }
    else
    if ((gameValId == 14))
    {
      let is = new InputStream(data);
      v.setName(is.readString());
      v.setFiles(new HashMap());
      for (; ; )
      {
        let iid = is.readUnsignedShort();
        if ((iid == 65535))
        {
          break;
        }
        v.getFiles().put(iid, is.readString());
      }
    }
    else
    {
      v.setName(new String(data, StandardCharsets.UTF_8));
    }
    return v;
  }

}

