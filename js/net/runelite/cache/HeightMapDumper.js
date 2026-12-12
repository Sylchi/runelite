import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Color } from '../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Store } from './fs/Store.js';
import { Region } from './region/Region.js';
import { RegionLoader } from './region/RegionLoader.js';
import { KeyProvider } from './util/KeyProvider.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { Integer } from '../../../../tools/runtime/java/lang/Integer.js';
import { System } from '../../../../tools/runtime/java/lang/System.js';

export class HeightMapDumper {
  static __f_logger_done = false;
  static get logger() {
    if (!HeightMapDumper.__f_logger_done) { HeightMapDumper.__f_logger_done = true; HeightMapDumper.__f_logger = LoggerFactory.getLogger((HeightMapDumper).class); }
    return HeightMapDumper.__f_logger;
  }
  static set logger(v) { HeightMapDumper.__f_logger = v; HeightMapDumper.__f_logger_done = true; }
  static __f_MAP_SCALE_done = false;
  static get MAP_SCALE() {
    if (!HeightMapDumper.__f_MAP_SCALE_done) { HeightMapDumper.__f_MAP_SCALE_done = true; HeightMapDumper.__f_MAP_SCALE = 1; }
    return HeightMapDumper.__f_MAP_SCALE;
  }
  static set MAP_SCALE(v) { HeightMapDumper.__f_MAP_SCALE = v; HeightMapDumper.__f_MAP_SCALE_done = true; }
  static __f_MAX_HEIGHT_done = false;
  static get MAX_HEIGHT() {
    if (!HeightMapDumper.__f_MAX_HEIGHT_done) { HeightMapDumper.__f_MAX_HEIGHT_done = true; HeightMapDumper.__f_MAX_HEIGHT = 2048; }
    return HeightMapDumper.__f_MAX_HEIGHT;
  }
  static set MAX_HEIGHT(v) { HeightMapDumper.__f_MAX_HEIGHT = v; HeightMapDumper.__f_MAX_HEIGHT_done = true; }
  store;
  regionLoader;

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (HeightMapDumper.__clinitDone) return;
    HeightMapDumper.__clinitDone = true;
  }

  load(keyProvider) {
    (this.regionLoader = new RegionLoader(this.store, keyProvider));
    this.regionLoader.loadRegions();
    this.regionLoader.calculateBounds();
  }

  drawHeightMap(z) {
    let minX = this.regionLoader.getLowestX().getBaseX();
    let minY = this.regionLoader.getLowestY().getBaseY();
    let maxX = (this.regionLoader.getHighestX().getBaseX() + Region.X);
    let maxY = (this.regionLoader.getHighestY().getBaseY() + Region.Y);
    let dimX = (maxX - minX);
    let dimY = (maxY - minY);
    (dimX *= HeightMapDumper.MAP_SCALE);
    (dimY *= HeightMapDumper.MAP_SCALE);
    HeightMapDumper.logger.info("Map image dimensions: {}px x {}px, {}px per map square ({} MB)", dimX, dimY, HeightMapDumper.MAP_SCALE, (Math.trunc((Math.trunc((dimX * dimY) / 1024)) / 1024)));
    let image = new BufferedImage(dimX, dimY, BufferedImage.TYPE_INT_RGB);
    this.draw(image, z);
    return image;
  }

  draw(image, z) {
    let max = Integer.MIN_VALUE;
    let min = Integer.MAX_VALUE;
    for (const region of this.regionLoader.getRegions())
    {
      let baseX = region.getBaseX();
      let baseY = region.getBaseY();
      let drawBaseX = (baseX - this.regionLoader.getLowestX().getBaseX());
      let drawBaseY = (this.regionLoader.getHighestY().getBaseY() - baseY);
      for (let x = 0; (x < Region.X); (x++))
      {
        let drawX = (drawBaseX + x);
        for (let y = 0; (y < Region.Y); (y++))
        {
          let drawY = (drawBaseY + ((Region.Y - 1) - y));
          let height = region.getTileHeight(z, x, y);
          if ((height > max))
          {
            (max = height);
          }
          if ((height < min))
          {
            (min = height);
          }
          let rgb = this.toColor(height);
          this.drawMapSquare(image, drawX, drawY, rgb);
        }
      }
    }
    System.out.println(("max " + max));
    System.out.println(("min " + min));
  }

  toColor(height) {
    (height = (-height));
    let color = (height / HeightMapDumper.MAX_HEIGHT);
    ((color >= 0) && (color <= 1));
    return new Color(color, color, color).getRGB();
  }

  drawMapSquare(image, x, y, rgb) {
    (x *= HeightMapDumper.MAP_SCALE);
    (y *= HeightMapDumper.MAP_SCALE);
    for (let i = 0; (i < HeightMapDumper.MAP_SCALE); (i++))
    {
      for (let j = 0; (j < HeightMapDumper.MAP_SCALE); (j++))
      {
        image.setRGB((x + i), (y + j), rgb);
      }
    }
  }

}

