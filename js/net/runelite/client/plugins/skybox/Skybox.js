import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { BufferedReader } from '../../../../../../tools/runtime/java/io/BufferedReader.js';
import { InputStream } from '../../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../../tools/runtime/java/io/InputStreamReader.js';
import { Reader } from '../../../../../../tools/runtime/java/io/Reader.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { NumberFormatException } from '../../../../../../tools/runtime/java/lang/NumberFormatException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class Skybox {
  static __f_SQRT2_done = false;
  static get SQRT2() {
    if (!Skybox.__f_SQRT2_done) { Skybox.__f_SQRT2_done = true; Skybox.__f_SQRT2 = Math.sqrt(2); }
    return Skybox.__f_SQRT2;
  }
  static set SQRT2(v) { Skybox.__f_SQRT2 = v; Skybox.__f_SQRT2_done = true; }
  static __f_BLEND_DISTRIBUTION_done = false;
  static get BLEND_DISTRIBUTION() {
    if (!Skybox.__f_BLEND_DISTRIBUTION_done) { Skybox.__f_BLEND_DISTRIBUTION_done = true; Skybox.__f_BLEND_DISTRIBUTION = 3.075; }
    return Skybox.__f_BLEND_DISTRIBUTION;
  }
  static set BLEND_DISTRIBUTION(v) { Skybox.__f_BLEND_DISTRIBUTION = v; Skybox.__f_BLEND_DISTRIBUTION_done = true; }
  static __f_BLEND_RADIUS_done = false;
  static get BLEND_RADIUS() {
    if (!Skybox.__f_BLEND_RADIUS_done) { Skybox.__f_BLEND_RADIUS_done = true; Skybox.__f_BLEND_RADIUS = 5; }
    return Skybox.__f_BLEND_RADIUS;
  }
  static set BLEND_RADIUS(v) { Skybox.__f_BLEND_RADIUS = v; Skybox.__f_BLEND_RADIUS_done = true; }
  static __f_MAX_BLEND_done = false;
  static get MAX_BLEND() {
    if (!Skybox.__f_MAX_BLEND_done) { Skybox.__f_MAX_BLEND_done = true; Skybox.__f_MAX_BLEND = (((Math.trunc((Skybox.BLEND_RADIUS * 8) / Skybox.BLEND_DISTRIBUTION))) | 0); }
    return Skybox.__f_MAX_BLEND;
  }
  static set MAX_BLEND(v) { Skybox.__f_MAX_BLEND = v; Skybox.__f_MAX_BLEND_done = true; }
  static __f_PLANE_ALL_done = false;
  static get PLANE_ALL() {
    if (!Skybox.__f_PLANE_ALL_done) { Skybox.__f_PLANE_ALL_done = true; Skybox.__f_PLANE_ALL = 15; }
    return Skybox.__f_PLANE_ALL;
  }
  static set PLANE_ALL(v) { Skybox.__f_PLANE_ALL = v; Skybox.__f_PLANE_ALL_done = true; }
  static __f_PATTERN_done = false;
  static get PATTERN() {
    if (!Skybox.__f_PATTERN_done) { Skybox.__f_PATTERN_done = true; Skybox.__f_PATTERN = Pattern.compile("^[ \\t]*(?<expr>//.*$|m[ \\t]*(?<mrx>[0-9]+)[ \\t]+(?<mry>[0-9]+)|r[ \\t]*(?<rx>[0-9]+)[ \\t]+(?<ry>[0-9]+)|R[ \\t]*(?<rx1>[0-9]+)[ \\t]+(?<ry1>[0-9]+)[ \\t]+(?<rx2>[0-9]+)[ \\t]+(?<ry2>[0-9]+)|c[ \\t]*(?<cx>[0-9-]+)[ \\t]+(?<cy>[0-9-]+)|C[ \\t]*(?<cx1>[0-9-]+)[ \\t]+(?<cy1>[0-9-]+)[ \\t]+(?<cx2>[0-9-]+)[ \\t]+(?<cy2>[0-9-]+)|#[ \\t]*(?<color>[0-9a-fA-F]{6}|[0-9a-fA-F]{3})|p[ \\t]*(?<plane>all|0?[ \\t]*1?[ \\t]*2?[ \\t]*3?)|b[ \\t]*(?<blend>[0-9]+)|bounds[ \\t]+(?<bx1>[0-9]+)[ \\t]+(?<by1>[0-9]+)[ \\t]+(?<bx2>[0-9]+)[ \\t]+(?<by2>[0-9]+))[ \\t]*"); }
    return Skybox.__f_PATTERN;
  }
  static set PATTERN(v) { Skybox.__f_PATTERN = v; Skybox.__f_PATTERN_done = true; }
  chunks = 0;
  planeOverrides = 0;
  x1 = 0;
  y1 = 0;
  x2 = 0;
  y2 = 0;
  stride = 0;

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
    let chunks = null;
    let planeOverrides = new Int32Array(64);
    let planeOverrideEnd = 0;
    let x1 = 0;
    let y1 = 0;
    let x2 = 0;
    let y2 = 0;
    let stride = 0;
    let br = new BufferedReader(reader);
    let lineNo = 1;
    let color = 0;
    let plane = Skybox.PLANE_ALL;
    let rx1 = 0;
    let ry1 = 0;
    let rx2 = 0;
    let ry2 = 0;
    try {
      let m = Skybox.PATTERN.matcher("");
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
          if ((chunks == null))
          {
            if ((!expr.startsWith("bounds")))
            {
              throw new IllegalArgumentException((((("Expected bounds (" + filename) + ":") + lineNo) + ")"));
            }
            (x1 = (Integer.parseInt(m.group("bx1")) * 8));
            (y1 = (Integer.parseInt(m.group("by1")) * 8));
            (x2 = ((Integer.parseInt(m.group("bx2")) + 1) * 8));
            (y2 = ((Integer.parseInt(m.group("by2")) + 1) * 8));
            (stride = (x2 - x1));
            (chunks = new Int32Array((stride * (y2 - y1))));
            Arrays.fill(chunks, (-1));
            continue;
          }
          let cha = expr.charCodeAt(0);
          switch (cha) {
            case 35:
            case 98:
            case 109:
            case 112:
            case 114:
            case 82:
            case 99:
            case 67:
          }
        }
      }
    }
    catch (ex)
    {
      throw new IllegalArgumentException((((("Expected number (" + filename) + ":") + lineNo) + ")"), ex);
    }
    if ((chunks == null))
    {
      throw new IllegalArgumentException((filename + ": no data"));
    }
    (this.chunks = chunks);
    (this.planeOverrides = planeOverrides);
    (this.stride = stride);
    (this.x1 = x1);
    (this.y1 = y1);
    (this.x2 = x2);
    (this.y2 = y2);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Skybox.__clinitDone) return;
    Skybox.__clinitDone = true;
  }

  chunkData(cx, cy, plane, chunkMapper) {
    if ((chunkMapper != null))
    {
      let itp = chunkMapper.getTemplateChunk(cx, cy, plane);
      if ((itp == (-1)))
      {
        return (-1);
      }
      (cy = ((itp >> 3) & 2047));
      (cx = ((itp >> 14) & 1023));
      (plane = ((itp >> 24) & 3));
    }
    if ((cx < this.x1))
    {
      (cx = this.x1);
    }
    if ((cx >= this.x2))
    {
      (cx = (this.x2 - 1));
    }
    if ((cy < this.y1))
    {
      (cy = this.y1);
    }
    if ((cy >= this.y2))
    {
      (cy = (this.y2 - 1));
    }
    let cv = this.chunks[((this.stride * (cy - this.y1)) + (cx - this.x1))];
    if ((cv == (-1)))
    {
      return (-1);
    }
    if (((cv & 2147483648) != 0))
    {
      (cv = this.planeOverrides[((cv & 2147483647) | plane)]);
    }
    return cv;
  }

  getColorForPoint(x, y, px, py, plane, brightness, chunkMapper) {
    (x /= 8);
    (y /= 8);
    let centerChunkData = this.chunkData((Math.trunc(px / 8)), (Math.trunc(py / 8)), plane, chunkMapper);
    if ((centerChunkData == (-1)))
    {
      return 0;
    }
    let t = 0;
    let ty = 0;
    let tco = 0;
    let tcg = 0;
    let xmin = (((x - Skybox.BLEND_RADIUS)) | 0);
    let xmax = ((Math.ceil((x + Skybox.BLEND_RADIUS))) | 0);
    let ymin = (((y - Skybox.BLEND_RADIUS)) | 0);
    let ymax = ((Math.ceil((y + Skybox.BLEND_RADIUS))) | 0);
    for (let ucx = xmin; (ucx < xmax); (ucx++))
    {
      for (let ucy = ymin; (ucy <= ymax); (ucy++))
      {
        let val = this.chunkData(ucx, ucy, plane, chunkMapper);
        if ((val == (-1)))
        {
          continue;
        }
        let sigma = (((val >>> 24) + 0.125) / 8);
        let minDist = (1 + (sigma * Skybox.BLEND_DISTRIBUTION));
        let dxl = (ucx - x);
        let dxh = (dxl + 1);
        if (((dxl < (-minDist)) || (dxl > minDist)))
        {
          continue;
        }
        let dyl = (ucy - y);
        let dyh = (dyl + 1);
        if (((dyl < (-minDist)) || (dyh > minDist)))
        {
          continue;
        }
        let erfdivc = (sigma * Skybox.SQRT2);
        let m = ((this.erf((Math.trunc(dxl / erfdivc))) - this.erf((Math.trunc(dxh / erfdivc)))) * (this.erf((Math.trunc(dyl / erfdivc))) - this.erf((Math.trunc(dyh / erfdivc)))));
        let vy = (((val >>> 16) & 255) / 255);
        let vco = (((((val >>> 8)) << 24) >> 24) / 128);
        let vcg = ((((val) << 24) >> 24) / 128);
        (ty += (vy * m));
        (tco += (vco * m));
        (tcg += (vcg * m));
        (t += m);
      }
    }
    let ay = (((Math.min(Math.max(Math.round(((Math.trunc(ty / t)) * 255)), 0), 255)) << 24) >> 24);
    let aco = (((Math.min(Math.max(Math.round(((tco * 128) / t)), (-128)), 127)) << 24) >> 24);
    let acg = (((Math.min(Math.max(Math.round(((tcg * 128) / t)), (-128)), 127)) << 24) >> 24);
    let g = ((ay - (acg >> 1)) & 255);
    let tmp = ((g + acg) & 255);
    let r = ((tmp - (aco >> 1)) & 255);
    let b = ((r + aco) & 255);
    let hsb = Color.RGBtoHSB(r, g, b, null);
    (hsb[2] = Math.pow(hsb[2], brightness));
    return (16777215 & Color.HSBtoRGB(hsb[0], hsb[1], hsb[2]));
  }

  erf(x) {
    let ax = Math.abs(x);
    let t = (1 / (1 + (ax * 0.3275911)));
    let y = (1 - ((((((((((1.061405429 * t) - 1.453152027) * t) + 1.421413741) * t) - 0.284496736) * t) + 0.254829592) * t) * Math.exp(((-ax) * ax))));
    return Math.copySign(y, x);
  }

  render(resolution, line, plane, chunkMapper) {
    let w = (((((this.x2 - this.x1) * 8) * resolution)) | 0);
    let h = (((((this.y2 - this.y1) * 8) * resolution)) | 0);
    let img = new BufferedImage(w, h, BufferedImage.TYPE_INT_ARGB);
    let lineEvery = ((line <= 0) ? Integer.MAX_VALUE : (((line * resolution)) | 0));
    for (let y = 0; (y < h); (y++))
    {
      for (let x = 0; (x < w); (x++))
      {
        let color;
        if ((((x % lineEvery) == 0) || ((y % lineEvery) == 0)))
        {
          (color = 16777215);
        }
        else
        {
          let fx = ((this.x1 * 8) + (Math.trunc(x / resolution)));
          let fy = ((this.y1 * 8) + (Math.trunc(y / resolution)));
          (color = this.getColorForPoint(fx, fy, ((fx) | 0), ((fy) | 0), plane, 0.8, chunkMapper));
        }
        img.setRGB(x, ((h - 1) - y), (color | 4278190080));
      }
    }
    return img;
  }

}


export class ChunkMapper {
  static __clinitDone = false;
  static __clinit() {
    if (ChunkMapper.__clinitDone) return;
    ChunkMapper.__clinitDone = true;
  }

  getTemplateChunk(cx, cy, plane) {
  }

}

