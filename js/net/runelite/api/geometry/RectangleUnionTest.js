import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { RectangleUnion } from './RectangleUnion.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Random } from '../../../../../tools/runtime/java/util/Random.js';
import { Assert } from '../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';

export class RectangleUnionTest {
  static __f_ITERATIONS_done = false;
  static get ITERATIONS() {
    if (!RectangleUnionTest.__f_ITERATIONS_done) { RectangleUnionTest.__f_ITERATIONS_done = true; RectangleUnionTest.__f_ITERATIONS = 100; }
    return RectangleUnionTest.__f_ITERATIONS;
  }
  static set ITERATIONS(v) { RectangleUnionTest.__f_ITERATIONS = v; RectangleUnionTest.__f_ITERATIONS_done = true; }
  static __f_WIDTH_done = false;
  static get WIDTH() {
    if (!RectangleUnionTest.__f_WIDTH_done) { RectangleUnionTest.__f_WIDTH_done = true; RectangleUnionTest.__f_WIDTH = 1000; }
    return RectangleUnionTest.__f_WIDTH;
  }
  static set WIDTH(v) { RectangleUnionTest.__f_WIDTH = v; RectangleUnionTest.__f_WIDTH_done = true; }
  static __f_MAX_RECTS_done = false;
  static get MAX_RECTS() {
    if (!RectangleUnionTest.__f_MAX_RECTS_done) { RectangleUnionTest.__f_MAX_RECTS_done = true; RectangleUnionTest.__f_MAX_RECTS = 50; }
    return RectangleUnionTest.__f_MAX_RECTS;
  }
  static set MAX_RECTS(v) { RectangleUnionTest.__f_MAX_RECTS = v; RectangleUnionTest.__f_MAX_RECTS_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (RectangleUnionTest.__clinitDone) return;
    RectangleUnionTest.__clinitDone = true;
  }

  test() {
    for (let count = 1; (count < RectangleUnionTest.MAX_RECTS); (count++))
    {
      for (let r = 0; (r < RectangleUnionTest.ITERATIONS); (r++))
      {
        let rand = new Random(((count << 16) | r));
        let id = ((count + "rects_iteration") + r);
        RectangleUnionTest.log.info(id);
        let wanted = new BufferedImage(RectangleUnionTest.WIDTH, RectangleUnionTest.WIDTH, BufferedImage.TYPE_BYTE_BINARY);
        let got = new BufferedImage(RectangleUnionTest.WIDTH, RectangleUnionTest.WIDTH, BufferedImage.TYPE_BYTE_BINARY);
        let wg = wanted.createGraphics();
        wg.setColor(Color.WHITE);
        let gg = got.createGraphics();
        gg.setColor(Color.WHITE);
        let rects = new ArrayList(count);
        for (let i = 0; (i < count); (i++))
        {
          let x1;
          let y1;
          let x2;
          let y2;
          do
          {
            (x1 = rand.nextInt(RectangleUnionTest.WIDTH));
            (x2 = rand.nextInt(RectangleUnionTest.WIDTH));
          }
          while ((x1 >= x2));
          do
          {
            (y1 = rand.nextInt(RectangleUnionTest.WIDTH));
            (y2 = rand.nextInt(RectangleUnionTest.WIDTH));
          }
          while ((y1 >= y2));
          let rect = new RectangleUnion.Rectangle(x1, y1, x2, y2);
          RectangleUnionTest.log.trace("{}", rect);
          rects.add(rect);
          wg.fillRect(x1, y1, (x2 - x1), (y2 - y1));
        }
        let union = RectangleUnion.union(rects);
        gg.fill(union);
        loop:
        for (let x = 0; (x < RectangleUnionTest.WIDTH); (x++))
        {
          for (let y = 0; (y < RectangleUnionTest.WIDTH); (y++))
          {
            if ((wanted.getRGB(x, y) != got.getRGB(x, y)))
            {
              let tmp = new File(System.getProperty("java.io.tmpdir"));
              ImageIO.write(wanted, "png", new File(tmp, (id + "_wanted.png")));
              ImageIO.write(got, "png", new File(tmp, (id + "_got.png")));
              Assert.fail(id);
              break;
              loop;
            }
          }
        }
      }
    }
  }

}

