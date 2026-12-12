import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Layout } from './Layout.js';
import { Room } from './Room.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class LayoutSolver {
  static __f_layouts_done = false;
  static get layouts() {
    if (!LayoutSolver.__f_layouts_done) { LayoutSolver.__f_layouts_done = true; LayoutSolver.__f_layouts = new ArrayList(); }
    return LayoutSolver.__f_layouts;
  }
  static set layouts(v) { LayoutSolver.__f_layouts = v; LayoutSolver.__f_layouts_done = true; }
  static __f_regex_done = false;
  static get regex() {
    if (!LayoutSolver.__f_regex_done) { LayoutSolver.__f_regex_done = true; LayoutSolver.__f_regex = Pattern.compile("^([A-Z]*)\\.([A-Z]*) - #([A-Z]*)#([A-Z]*)$"); }
    return LayoutSolver.__f_regex;
  }
  static set regex(v) { LayoutSolver.__f_regex = v; LayoutSolver.__f_regex_done = true; }
  static __f_codes_done = false;
  static get codes() {
    if (!LayoutSolver.__f_codes_done) { LayoutSolver.__f_codes_done = true; LayoutSolver.__f_codes = ["FSCCP.PCSCF - #WNWSWN#ESEENW", "FSCCS.PCPSF - #WSEEEN#WSWNWS", "FSCPC.CSCPF - #WNWWSE#EENWWW", "SCCFC.PSCSF - #EEENWW#WSEEEN", "SCCFP.CCSPF - #NESEEN#WSWNWS", "SCFCP.CCSPF - #ESEENW#ESWWNW", "SCFCP.CSCFS - #ENEESW#ENWWSW", "SCFCPC.CSPCSF - #ESWWNWS#NESENES", "SCFPC.CSPCF - #WSWWNE#WSEENE", "SCFPC.PCCSF - #WSEENE#WWWSEE", "SCFPC.SCPCF - #NESENE#WSWWNE", "SCPFC.CCPSF - #NWWWSE#WNEESE", "SCPFC.CSPCF - #NEEESW#WWNEEE", "SCPFC.CSPSF - #WWSEEE#NWSWWN", "SCSPF.CCSPF - #ESWWNW#ESENES", "SFCCP.CSCPF - #WNEESE#NWSWWN", "SFCCS.PCPSF - #ENWWSW#ENESEN", "SPCFC.CSPCF - #WWNEEE#WSWNWS", "SPCFC.SCCPF - #ESENES#WWWNEE", "SPSFP.CCCSF - #NWSWWN#ESEENW", "SCFCP.CSCPF - #ENESEN#WWWSEE", "SCPFC.PCSCF - #WNEEES#NWSWNW", "SFCCPC.PCSCPF - #WSEENES#WWWNEEE", "FSPCC.PSCCF - #WWWSEE#ENWWSW", "FSCCP.PCSCF - #ENWWWS#NEESEN", "SCPFC.CCSSF - #NEESEN#WSWWNE"]; }
    return LayoutSolver.__f_codes;
  }
  static set codes(v) { LayoutSolver.__f_codes = v; LayoutSolver.__f_codes_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    0: [],
  };

  constructor() {
    this.build();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LayoutSolver.__clinitDone) return;
    LayoutSolver.__clinitDone = true;
  }

  findLayout(code) {
    let solution = null;
    let matches = 0;
    let match;
    for (const layout of LayoutSolver.layouts)
    {
      (match = true);
      for (let i = 0; (i < code.length); (i++))
      {
        let room = layout.getRoomAt(i);
        let c = code.charCodeAt(i);
        if ((((room != null) && (c != 32)) && (c != room.getSymbol())))
        {
          (match = false);
          break;
        }
      }
      if (match)
      {
        (solution = layout);
        (matches++);
        LayoutSolver.log.debug(("Found matching layout: " + layout.toCode()));
      }
    }
    if ((matches == 1))
    {
      return solution;
    }
    return null;
  }

  calcStart(directions) {
    let startPos = 0;
    let position = 0;
    for (let i = 0; (i < directions.length); (i++))
    {
      let c = directions.charCodeAt(i);
      let delta = this.dirToPosDelta(c);
      (position += delta);
      if (((((position < 0) || (position >= 8)) || ((position == 3) && (delta == (-1)))) || ((position == 4) && (delta == 1))))
      {
        (position -= delta);
        (startPos -= delta);
      }
    }
    return startPos;
  }

  dirToPosDelta(direction) {
    switch (String.valueOf(direction)) {
      case "N":
      case "E":
      case "S":
      case "W":
      default:
    }
  }

  build() {
    for (const code of LayoutSolver.codes)
    {
      let match = LayoutSolver.regex.matcher(code);
      if ((!match.find()))
      {
        continue;
      }
      let symbols;
      let directions;
      let position = this.calcStart(match.group(3));
      let layout = new Layout();
      let lastRoom = null;
      let room;
      for (let floor = 0; (floor < 2); (floor++))
      {
        (symbols = match.group((1 + floor)));
        (directions = match.group((3 + floor)));
        for (let i = 0; (i < directions.length); (i++))
        {
          let symbol = ((i == 0) ? 35 : symbols.charCodeAt((i - 1)));
          (room = new Room(position, symbol));
          if ((lastRoom != null))
          {
            lastRoom.setNext(room);
            room.setPrevious(lastRoom);
          }
          layout.add(room);
          (lastRoom = room);
          let delta = this.dirToPosDelta(directions.charCodeAt(i));
          (position += delta);
        }
        (room = new Room(position, 164));
        room.setPrevious(lastRoom);
        lastRoom.setNext(room);
        layout.add(room);
        (position += 8);
      }
      LayoutSolver.layouts.add(layout);
    }
  }

}

