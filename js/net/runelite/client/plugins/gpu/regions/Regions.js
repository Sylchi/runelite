import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Region } from './Region.js';
import { BufferedReader } from '../../../../../../../tools/runtime/java/io/BufferedReader.js';
import { InputStream } from '../../../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../../../tools/runtime/java/io/InputStreamReader.js';
import { Reader } from '../../../../../../../tools/runtime/java/io/Reader.js';
import { StandardCharsets } from '../../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { IllegalArgumentException } from '../../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class Regions {
  static __f_PATTERN_done = false;
  static get PATTERN() {
    if (!Regions.__f_PATTERN_done) { Regions.__f_PATTERN_done = true; Regions.__f_PATTERN = Pattern.compile("^[ \\t]*(?<expr>//.*$|n|m[ \\t]*(?<mrx>[0-9]+)[ \\t]+(?<mry>[0-9]+)|r[ \\t]*(?<rx>[0-9]+)[ \\t]+(?<ry>[0-9]+)|R[ \\t]*(?<rx1>[0-9]+)[ \\t]+(?<ry1>[0-9]+)[ \\t]+(?<rx2>[0-9]+)[ \\t]+(?<ry2>[0-9]+)|c[ \\t]*(?<cx>[0-9-]+)[ \\t]+(?<cy>[0-9-]+)|C[ \\t]*(?<cx1>[0-9-]+)[ \\t]+(?<cy1>[0-9-]+)[ \\t]+(?<cx2>[0-9-]+)[ \\t]+(?<cy2>[0-9-]+)|)[ \\t]*"); }
    return Regions.__f_PATTERN;
  }
  static set PATTERN(v) { Regions.__f_PATTERN = v; Regions.__f_PATTERN_done = true; }
  regions = new ArrayList();
  static __f_REGION_MAP_SIZE_done = false;
  static get REGION_MAP_SIZE() {
    if (!Regions.__f_REGION_MAP_SIZE_done) { Regions.__f_REGION_MAP_SIZE_done = true; Regions.__f_REGION_MAP_SIZE = (Math.trunc((70 * 200) / 8)); }
    return Regions.__f_REGION_MAP_SIZE;
  }
  static set REGION_MAP_SIZE(v) { Regions.__f_REGION_MAP_SIZE = v; Regions.__f_REGION_MAP_SIZE_done = true; }
  regionMap = new Int8Array(Regions.REGION_MAP_SIZE);
  last;

  static __fieldAnns = {
    regions: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
  };

  static __ctorParams = {
    2: [{ type: "InputStream", ctor: () => InputStream }, { type: "String", ctor: () => String }],
    2: [{ type: "Reader", ctor: () => Reader }, { type: "String", ctor: () => String }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof InputStream && typeof __args[1] === 'string') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof Reader && typeof __args[1] === 'string') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(is, filename) {
    this.__ctor0(new InputStreamReader(is, StandardCharsets.UTF_8), filename);
  }

  __ctor1(reader, filename) {
    let br = new BufferedReader(reader);
    let lineNo = 1;
    let rx1 = 0;
    let ry1 = 0;
    let rx2 = 0;
    let ry2 = 0;
    let rid = 0;
    let m = Regions.PATTERN.matcher("");
    for (let line = undefined; ((line = br.readLine()) != null); (lineNo++))
    {
      m.reset(line);
      let end = 0;
      while ((end < line.length))
      {
        m.region(end, line.length);
        if ((!m.find()))
        {
          throw new IllegalArgumentException((((((("Unexpected: \"" + line.substring(end)) + "\" (") + filename) + ":") + lineNo) + ")"));
        }
        (end = m.end());
        let expr = m.group("expr");
        if ((((expr == null) || (expr.length <= 0)) || expr.startsWith("//")))
        {
          continue;
        }
        let cha = expr.charCodeAt(0);
        switch (cha) {
          case 110:
          case 109:
          case 114:
          case 82:
          case 99:
          case 67:
        }
      }
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (Regions.__clinitDone) return;
    Regions.__clinitDone = true;
  }

  getRegionId(cx, cy) {
    let rx = (Math.trunc(cx / 8));
    let ry = (Math.trunc(cy / 8));
    if ((!this.isMarked(rx, ry)))
    {
      return 0;
    }
    if (((this.last != null) && Regions.intersects(cx, cy, this.last)))
    {
      return this.last.id;
    }
    for (const r of this.regions)
    {
      if (Regions.intersects(cx, cy, r))
      {
        (this.last = r);
        return r.id;
      }
    }
    return 0;
  }

  static intersects(cx, cy, r) {
    Regions.__clinit();
    return ((((cx >= r.cx1) && (cy >= r.cy1)) && (cx <= r.cx2)) && (cy <= r.cy2));
  }

  markRegion(rx, ry) {
    let id = ((rx << 8) | ry);
    let idx = (Math.trunc(id / 8));
    if ((idx < this.regionMap.length))
    {
      (this.regionMap[idx] |= (1 << (idx % 8)));
    }
  }

  isMarked(rx, ry) {
    let id = ((rx << 8) | ry);
    let idx = (Math.trunc(id / 8));
    if ((idx < this.regionMap.length))
    {
      return ((this.regionMap[idx] & (1 << (idx % 8))) != 0);
    }
    return true;
  }

}

