import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { AreaManager } from './AreaManager.js';
import { ConfigType } from './ConfigType.js';
import { FontManager } from './FontManager.js';
import { FontName } from './FontName.js';
import { IndexType } from './IndexType.js';
import { ObjectManager } from './ObjectManager.js';
import { SpriteManager } from './SpriteManager.js';
import { TextureManager } from './TextureManager.js';
import { WorldMapManager } from './WorldMapManager.js';
import { Color } from '../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { FileInputStream } from '../../../../tools/runtime/java/io/FileInputStream.js';
import { ArrayList } from '../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../tools/runtime/java/util/Arrays.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../tools/runtime/java/util/List.js';
import { AreaDefinition } from './definitions/AreaDefinition.js';
import { FontDefinition } from './definitions/FontDefinition.js';
import { ObjectDefinition } from './definitions/ObjectDefinition.js';
import { OverlayDefinition } from './definitions/OverlayDefinition.js';
import { SpriteDefinition } from './definitions/SpriteDefinition.js';
import { UnderlayDefinition } from './definitions/UnderlayDefinition.js';
import { WorldMapElementDefinition } from './definitions/WorldMapElementDefinition.js';
import { OverlayLoader } from './definitions/loaders/OverlayLoader.js';
import { SpriteLoader } from './definitions/loaders/SpriteLoader.js';
import { UnderlayLoader } from './definitions/loaders/UnderlayLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { RSTextureProvider } from './item/RSTextureProvider.js';
import { JagexColor } from './models/JagexColor.js';
import { Location } from './region/Location.js';
import { Position } from './region/Position.js';
import { Region } from './region/Region.js';
import { RegionLoader } from './region/RegionLoader.js';
import { BigBufferedImage } from './util/BigBufferedImage.js';
import { KeyProvider } from './util/KeyProvider.js';
import { XteaKeyManager } from './util/XteaKeyManager.js';
import { Math } from '../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../tools/runtime/java/lang/System.js';

export class MapImageDumper {
  static __f_MAP_SCALE_done = false;
  static get MAP_SCALE() {
    if (!MapImageDumper.__f_MAP_SCALE_done) { MapImageDumper.__f_MAP_SCALE_done = true; MapImageDumper.__f_MAP_SCALE = 4; }
    return MapImageDumper.__f_MAP_SCALE;
  }
  static set MAP_SCALE(v) { MapImageDumper.__f_MAP_SCALE = v; MapImageDumper.__f_MAP_SCALE_done = true; }
  static __f_BLEND_done = false;
  static get BLEND() {
    if (!MapImageDumper.__f_BLEND_done) { MapImageDumper.__f_BLEND_done = true; MapImageDumper.__f_BLEND = 5; }
    return MapImageDumper.__f_BLEND;
  }
  static set BLEND(v) { MapImageDumper.__f_BLEND = v; MapImageDumper.__f_BLEND_done = true; }
  static __f_TILE_SHAPE_2D;
  static get TILE_SHAPE_2D() {
    MapImageDumper.__clinit();
    return MapImageDumper.__f_TILE_SHAPE_2D;
  }
  static set TILE_SHAPE_2D(v) { MapImageDumper.__clinit(); MapImageDumper.__f_TILE_SHAPE_2D = v; }
  wallColor = (((((238 + (((this.random() * 20)) | 0)) - 10) << 16) + (((238 + (((this.random() * 20)) | 0)) - 10) << 8)) + ((238 + (((this.random() * 20)) | 0)) - 10));
  doorColor = (((238 + (((this.random() * 20)) | 0)) - 10) << 16);
  store;
  underlays = new HashMap();
  overlays = new HashMap();
  mapDecorations;
  regionLoader;
  areas;
  sprites;
  fonts;
  worldMapManager;
  rsTextureProvider;
  objectManager;
  labelRegions;
  outlineRegions;
  renderMap = true;
  renderObjects = true;
  renderIcons = true;
  renderWalls = true;
  renderOverlays = true;
  renderLabels = true;
  transparency = false;
  lowMemory = true;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    labelRegions: { type: "boolean", anns: ["Getter","Setter"] },
    outlineRegions: { type: "boolean", anns: ["Getter","Setter"] },
    renderMap: { type: "boolean", anns: ["Getter","Setter"] },
    renderObjects: { type: "boolean", anns: ["Getter","Setter"] },
    renderIcons: { type: "boolean", anns: ["Getter","Setter"] },
    renderWalls: { type: "boolean", anns: ["Getter","Setter"] },
    renderOverlays: { type: "boolean", anns: ["Getter","Setter"] },
    renderLabels: { type: "boolean", anns: ["Getter","Setter"] },
    transparency: { type: "boolean", anns: ["Getter","Setter"] },
    lowMemory: { type: "boolean", anns: ["Getter","Setter"] },
  };

  static __ctorParams = {
    2: [{ type: "Store", ctor: () => Store }, { type: "KeyProvider" }],
    2: [{ type: "Store", ctor: () => Store }, { type: "RegionLoader", ctor: () => RegionLoader }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof Store) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof Store && __args[1] instanceof RegionLoader) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(store, keyProvider) {
    this.__ctor0(store, new RegionLoader(store, keyProvider));
  }

  __ctor1(store, regionLoader) {
    (this.store = store);
    (this.regionLoader = regionLoader);
    (this.areas = new AreaManager(store));
    (this.sprites = new SpriteManager(store));
    (this.fonts = new FontManager(store));
    (this.worldMapManager = new WorldMapManager(store));
    (this.objectManager = new ObjectManager(store));
  }

  static __clinitDone = false;
  static __clinit() {
    if (MapImageDumper.__clinitDone) return;
    MapImageDumper.__clinitDone = true;
  }

  static main(args) {
    MapImageDumper.__clinit();
    let options = new Options();
    options.addOption(Option.builder().longOpt("cachedir").hasArg().required().build());
    options.addOption(Option.builder().longOpt("xteapath").hasArg().build());
    options.addOption(Option.builder().longOpt("outputdir").hasArg().required().build());
    let parser = new DefaultParser();
    let cmd;
    try {
      (cmd = parser.parse(options, args));
    }
    catch (ex)
    {
      System.err.println(("Error parsing command line options: " + ex.getMessage()));
      System.exit((-1));
      return;
    }
    let cacheDirectory = cmd.getOptionValue("cachedir");
    let xteaJSONPath = cmd.getOptionValue("xteapath");
    let outputDirectory = cmd.getOptionValue("outputdir");
    let xteaKeyManager = new XteaKeyManager();
    if ((xteaJSONPath != null))
    {
      {
        const fin = new FileInputStream(xteaJSONPath);
        try {
          xteaKeyManager.loadKeys(fin);
        }
        finally
        {
          fin.close();
        }
      }
    }
    let base = new File(cacheDirectory);
    let outDir = new File(outputDirectory);
    outDir.mkdirs();
    {
      const store = new Store(base);
      try {
        store.load();
        let dumper = new MapImageDumper(store, xteaKeyManager);
        dumper.load();
        for (let i = 0; (i < Region.Z); (i++))
        {
          let image = dumper.drawMap(i);
          let imageFile = new File(outDir, (("img-" + i) + ".png"));
          ImageIO.write(image, "png", imageFile);
          MapImageDumper.log.info("Wrote image {}", imageFile);
        }
      }
      finally
      {
        store.close();
      }
    }
  }

  random() {
    return (-1.2);
  }

  load() {
    this.loadUnderlays(this.store);
    this.loadOverlays(this.store);
    this.objectManager.load();
    let textureManager = new TextureManager(this.store);
    textureManager.load();
    (this.rsTextureProvider = new RSTextureProvider(textureManager, this.sprites));
    this.loadRegions();
    this.areas.load();
    this.sprites.load();
    this.loadSprites();
    this.fonts.load();
    this.worldMapManager.load();
    return this;
  }

  drawMap(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.drawMap$1(...__args);
    }
    if (__args.length === 5) {
      if (__args[0] instanceof BufferedImage && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number' && __args[4] instanceof Region) return this.drawMap$5(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof BufferedImage && typeof __args[1] === 'number') return this.drawMap$2(...__args);
    }
    if (__args.length === 3) {
      if (__args[1] instanceof Region && typeof __args[2] === 'number') return this.drawMap$3(...__args);
    }
  }

  drawMap$1(z) {
    let minX = this.regionLoader.getLowestX().getBaseX();
    let minY = this.regionLoader.getLowestY().getBaseY();
    let maxX = (this.regionLoader.getHighestX().getBaseX() + Region.X);
    let maxY = (this.regionLoader.getHighestY().getBaseY() + Region.Y);
    let dimX = (maxX - minX);
    let dimY = (maxY - minY);
    let pixelsX = (dimX * MapImageDumper.MAP_SCALE);
    let pixelsY = (dimY * MapImageDumper.MAP_SCALE);
    MapImageDumper.log.info("Map image dimensions: {}px x {}px, {}px per map square ({} MB). Max memory: {}mb", pixelsX, pixelsY, MapImageDumper.MAP_SCALE, (Math.trunc((Math.trunc(((pixelsX * pixelsY) * 3) / 1024)) / 1024)), (Math.trunc((Math.trunc(Runtime.getRuntime().maxMemory() / 1024)) / 1024)));
    let image;
    if (this.lowMemory)
    {
      (image = BigBufferedImage.create(pixelsX, pixelsY, (this.transparency ? BufferedImage.TYPE_INT_ARGB : BufferedImage.TYPE_INT_RGB)));
    }
    else
    {
      (image = new BufferedImage(pixelsX, pixelsY, (this.transparency ? BufferedImage.TYPE_INT_ARGB : BufferedImage.TYPE_INT_RGB)));
    }
    this.drawMap(image, z);
    this.drawObjects(image, z);
    this.drawMapIcons(image, z);
    this.drawMapLabels(image, z);
    return image;
  }

  drawMap$5(image, drawBaseX, drawBaseY, z, region) {
    if ((!this.renderMap))
    {
      return;
    }
    let map = new Int32Array(4);
    for (let x = 0; (x < Region.X); (x++))
    {
      for (let y = 0; (y < Region.Y); (y++))
      {
        let isBridge = ((region.getTileSetting(1, x, ((Region.Y - y) - 1)) & 2) != 0);
        let tileZ = (z + (isBridge ? 1 : 0));
        if ((tileZ >= Region.Z))
        {
          continue;
        }
        let tileSetting = region.getTileSetting(z, x, ((Region.Y - y) - 1));
        if (((tileSetting & 24) == 0))
        {
          if (((z == 0) && isBridge))
          {
            this.drawTile(image, map, region, drawBaseX, drawBaseY, 0, x, y);
          }
          this.drawTile(image, map, region, drawBaseX, drawBaseY, tileZ, x, y);
        }
        if ((tileZ < 3))
        {
          let upTileSetting = region.getTileSetting((z + 1), x, ((Region.Y - y) - 1));
          if (((upTileSetting & 8) != 0))
          {
            this.drawTile(image, map, region, drawBaseX, drawBaseY, (tileZ + 1), x, y);
          }
        }
      }
    }
  }

  drawMap$2(image, z) {
    for (const region of this.regionLoader.getRegions())
    {
      let baseX = region.getBaseX();
      let baseY = region.getBaseY();
      let drawBaseX = (baseX - this.regionLoader.getLowestX().getBaseX());
      let drawBaseY = (this.regionLoader.getHighestY().getBaseY() - baseY);
      this.drawMap(image, drawBaseX, drawBaseY, z, region);
    }
  }

  drawMap$3(pixels, region, z) {
    if ((MapImageDumper.TILE_SHAPE_2D == null))
    {
      this.generateTileShapes();
    }
    let baseX = region.getBaseX();
    let baseY = region.getBaseY();
    let len = (Region.X + (MapImageDumper.BLEND * 2));
    let hues = new Int32Array(len);
    let sats = new Int32Array(len);
    let light = new Int32Array(len);
    let mul = new Int32Array(len);
    let num = new Int32Array(len);
    let hasLeftRegion = (this.regionLoader.findRegionForWorldCoordinates((baseX - 1), baseY) != null);
    let hasRightRegion = (this.regionLoader.findRegionForWorldCoordinates((baseX + Region.X), baseY) != null);
    let hasUpRegion = (this.regionLoader.findRegionForWorldCoordinates(baseX, (baseY + Region.Y)) != null);
    let hasDownRegion = (this.regionLoader.findRegionForWorldCoordinates(baseX, (baseY - 1)) != null);
    for (let xi = (hasLeftRegion ? ((-MapImageDumper.BLEND) * 2) : (-MapImageDumper.BLEND)); (xi < (Region.X + (hasRightRegion ? (MapImageDumper.BLEND * 2) : MapImageDumper.BLEND))); (xi++))
    {
      for (let yi = (hasDownRegion ? (-MapImageDumper.BLEND) : 0); (yi < (Region.Y + (hasUpRegion ? MapImageDumper.BLEND : 0))); (yi++))
      {
        let xr = (xi + MapImageDumper.BLEND);
        if (((xr >= (hasLeftRegion ? (-MapImageDumper.BLEND) : 0)) && (xr < (Region.X + (hasRightRegion ? MapImageDumper.BLEND : 0)))))
        {
          let r = this.regionLoader.findRegionForWorldCoordinates((baseX + xr), (baseY + yi));
          if ((r != null))
          {
            let underlayId = r.getUnderlayId(z, MapImageDumper.convert(xr), MapImageDumper.convert(yi));
            if ((underlayId > 0))
            {
              let underlay = this.findUnderlay((underlayId - 1));
              (hues[(yi + MapImageDumper.BLEND)] += (Math.trunc((underlay.getHue() * 256) / underlay.getHueMultiplier())));
              (sats[(yi + MapImageDumper.BLEND)] += underlay.getSaturation());
              (light[(yi + MapImageDumper.BLEND)] += underlay.getLightness());
              (mul[(yi + MapImageDumper.BLEND)] += underlay.getHueMultiplier());
              (num[(yi + MapImageDumper.BLEND)]++);
            }
          }
        }
        let xl = (xi - MapImageDumper.BLEND);
        if (((xl >= (hasLeftRegion ? (-MapImageDumper.BLEND) : 0)) && (xl < (Region.X + (hasRightRegion ? MapImageDumper.BLEND : 0)))))
        {
          let r = this.regionLoader.findRegionForWorldCoordinates((baseX + xl), (baseY + yi));
          if ((r != null))
          {
            let underlayId = r.getUnderlayId(z, MapImageDumper.convert(xl), MapImageDumper.convert(yi));
            if ((underlayId > 0))
            {
              let underlay = this.findUnderlay((underlayId - 1));
              (hues[(yi + MapImageDumper.BLEND)] -= (Math.trunc((underlay.getHue() * 256) / underlay.getHueMultiplier())));
              (sats[(yi + MapImageDumper.BLEND)] -= underlay.getSaturation());
              (light[(yi + MapImageDumper.BLEND)] -= underlay.getLightness());
              (mul[(yi + MapImageDumper.BLEND)] -= underlay.getHueMultiplier());
              (num[(yi + MapImageDumper.BLEND)]--);
            }
          }
        }
      }
      if (((xi >= 0) && (xi < Region.X)))
      {
        let runningHues = 0;
        let runningSat = 0;
        let runningLight = 0;
        let runningMultiplier = 0;
        let runningNumber = 0;
        for (let yi = (hasDownRegion ? ((-MapImageDumper.BLEND) * 2) : (-MapImageDumper.BLEND)); (yi < (Region.Y + (hasUpRegion ? (MapImageDumper.BLEND * 2) : MapImageDumper.BLEND))); (yi++))
        {
          let yu = (yi + MapImageDumper.BLEND);
          if (((yu >= (hasDownRegion ? (-MapImageDumper.BLEND) : 0)) && (yu < (Region.Y + (hasUpRegion ? MapImageDumper.BLEND : 0)))))
          {
            (runningHues += hues[(yu + MapImageDumper.BLEND)]);
            (runningSat += sats[(yu + MapImageDumper.BLEND)]);
            (runningLight += light[(yu + MapImageDumper.BLEND)]);
            (runningMultiplier += mul[(yu + MapImageDumper.BLEND)]);
            (runningNumber += num[(yu + MapImageDumper.BLEND)]);
          }
          let yd = (yi - MapImageDumper.BLEND);
          if (((yd >= (hasDownRegion ? (-MapImageDumper.BLEND) : 0)) && (yd < (Region.Y + (hasUpRegion ? MapImageDumper.BLEND : 0)))))
          {
            (runningHues -= hues[(yd + MapImageDumper.BLEND)]);
            (runningSat -= sats[(yd + MapImageDumper.BLEND)]);
            (runningLight -= light[(yd + MapImageDumper.BLEND)]);
            (runningMultiplier -= mul[(yd + MapImageDumper.BLEND)]);
            (runningNumber -= num[(yd + MapImageDumper.BLEND)]);
          }
          if (((yi >= 0) && (yi < Region.Y)))
          {
            let r = this.regionLoader.findRegionForWorldCoordinates((baseX + xi), (baseY + yi));
            if ((r != null))
            {
              let underlayId = r.getUnderlayId(z, MapImageDumper.convert(xi), MapImageDumper.convert(yi));
              let overlayId = r.getOverlayId(z, MapImageDumper.convert(xi), MapImageDumper.convert(yi));
              if (((underlayId > 0) || (overlayId > 0)))
              {
                let underlayHsl = (-1);
                if ((underlayId > 0))
                {
                  let avgHue = (Math.trunc(runningHues / runningNumber));
                  let avgSat = (Math.trunc(runningSat / runningNumber));
                  let avgLight = (Math.trunc(runningLight / runningNumber));
                  if ((avgLight < 0))
                  {
                    (avgLight = 0);
                  }
                  else
                  if ((avgLight > 255))
                  {
                    (avgLight = 255);
                  }
                  (underlayHsl = this.packHslFull(avgHue, avgSat, avgLight));
                }
                let underlayRgb = 0;
                if ((underlayHsl != (-1)))
                {
                  (underlayRgb = JagexColor.getRGBFull(underlayHsl));
                }
                let shape;
                let rotation;
                let overlayRgb = 0;
                if ((overlayId == 0))
                {
                  (shape = (rotation = 0));
                }
                else
                {
                  (shape = (r.getOverlayPath(z, MapImageDumper.convert(xi), MapImageDumper.convert(yi)) + 1));
                  (rotation = r.getOverlayRotation(z, MapImageDumper.convert(xi), MapImageDumper.convert(yi)));
                  let overlayDefinition = this.findOverlay((overlayId - 1));
                  let overlayTexture = overlayDefinition.getTexture();
                  let hsl;
                  if ((overlayTexture >= 0))
                  {
                    (hsl = this.rsTextureProvider.getAverageTextureRGB(overlayTexture));
                    (hsl = this.packHslFull((JagexColor.unpackHue((((hsl) << 16) >> 16)) * 4), (JagexColor.unpackSaturation((((hsl) << 16) >> 16)) * 32), (JagexColor.unpackLuminance((((hsl) << 16) >> 16)) * 2)));
                  }
                  else
                  if ((overlayDefinition.getRgbColor() == 16711935))
                  {
                    (hsl = (-2));
                  }
                  else
                  {
                    (hsl = this.packHslFull(overlayDefinition.getHue(), overlayDefinition.getSaturation(), overlayDefinition.getLightness()));
                  }
                  if ((hsl != (-2)))
                  {
                    (hsl = MapImageDumper.adjustHSLListness0(hsl));
                    (overlayRgb = JagexColor.getRGBFull(hsl));
                  }
                  if ((overlayDefinition.getSecondaryRgbColor() != (-1)))
                  {
                    let hue = overlayDefinition.getOtherHue();
                    let sat = overlayDefinition.getOtherSaturation();
                    let olight = overlayDefinition.getOtherLightness();
                    (hsl = this.packHslFull(hue, sat, olight));
                    (overlayRgb = JagexColor.getRGBFull(hsl));
                  }
                }
                if ((!this.renderOverlays))
                {
                  (overlayRgb = underlayRgb);
                }
                if ((shape == 0))
                {
                  let drawX = xi;
                  let drawY = ((Region.Y - 1) - yi);
                  if ((underlayRgb != 0))
                  {
                    this.drawMapSquare(pixels, drawX, drawY, underlayRgb);
                  }
                }
                else
                if ((shape == 1))
                {
                  let drawX = xi;
                  let drawY = ((Region.Y - 1) - yi);
                  this.drawMapSquare(pixels, drawX, drawY, overlayRgb);
                }
                else
                {
                  (shape--);
                  let drawX = (xi * MapImageDumper.MAP_SCALE);
                  let drawY = (((Region.Y - 1) - yi) * MapImageDumper.MAP_SCALE);
                  (rotation = this.convertTileRotation(rotation, shape));
                  (shape = this.convertTileShape(shape));
                  if ((underlayRgb != 0))
                  {
                    let idx = 0;
                    for (let iy = 0; (iy < MapImageDumper.MAP_SCALE); (iy++))
                    {
                      for (let ix = 0; (ix < MapImageDumper.MAP_SCALE); (ix++))
                      {
                        let p = ((MapImageDumper.TILE_SHAPE_2D[(shape - 1)][rotation][(idx++)] == 0) ? underlayRgb : overlayRgb);
                        this.setPixels(pixels, (drawX + ix), (drawY + iy), p);
                      }
                    }
                  }
                  else
                  {
                    let rotIdx = 0;
                    for (let iy = 0; (iy < MapImageDumper.MAP_SCALE); (iy++))
                    {
                      for (let ix = 0; (ix < MapImageDumper.MAP_SCALE); (ix++))
                      {
                        if ((MapImageDumper.TILE_SHAPE_2D[(shape - 1)][rotation][(rotIdx++)] != 0))
                        {
                          this.setPixels(pixels, (drawX + ix), (drawY + iy), overlayRgb);
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }

  drawNeighborObjects(image, rx, ry, dx, dy, z) {
    let neighbor = this.regionLoader.findRegionForRegionCoordinates((rx + dx), (ry + dy));
    if ((neighbor == null))
    {
      return;
    }
    this.drawObjects(image, (Region.X * dx), (Region.Y * (-dy)), neighbor, z);
  }

  drawRegion(region, z) {
    let pixelsX = (Region.X * MapImageDumper.MAP_SCALE);
    let pixelsY = (Region.Y * MapImageDumper.MAP_SCALE);
    let image = new BufferedImage(pixelsX, pixelsY, (this.transparency ? BufferedImage.TYPE_INT_ARGB : BufferedImage.TYPE_INT_RGB));
    this.drawMap(image, 0, 0, z, region);
    this.drawNeighborObjects(image, region.getRegionX(), region.getRegionY(), (-1), (-1), z);
    this.drawNeighborObjects(image, region.getRegionX(), region.getRegionY(), (-1), 0, z);
    this.drawNeighborObjects(image, region.getRegionX(), region.getRegionY(), (-1), 1, z);
    this.drawNeighborObjects(image, region.getRegionX(), region.getRegionY(), 0, (-1), z);
    this.drawObjects(image, 0, 0, region, z);
    this.drawNeighborObjects(image, region.getRegionX(), region.getRegionY(), 0, 1, z);
    this.drawNeighborObjects(image, region.getRegionX(), region.getRegionY(), 1, (-1), z);
    this.drawNeighborObjects(image, region.getRegionX(), region.getRegionY(), 1, 0, z);
    this.drawNeighborObjects(image, region.getRegionX(), region.getRegionY(), 1, 1, z);
    this.drawMapIcons(image, 0, 0, region, z);
    return image;
  }

  drawTile(to, planes, region, drawBaseX, drawBaseY, z, x, y) {
    let pixels = planes[z];
    if ((pixels == null))
    {
      (pixels = (planes[z] = new Int32Array((Region.X * MapImageDumper.MAP_SCALE))));
      this.drawMap(pixels, region, z);
    }
    for (let i = 0; (i < MapImageDumper.MAP_SCALE); (i++))
    {
      for (let j = 0; (j < MapImageDumper.MAP_SCALE); (j++))
      {
        let argb = pixels[((x * MapImageDumper.MAP_SCALE) + i)][((y * MapImageDumper.MAP_SCALE) + j)];
        if ((argb != 0))
        {
          to.setRGB((((drawBaseX * MapImageDumper.MAP_SCALE) + (x * MapImageDumper.MAP_SCALE)) + i), (((drawBaseY * MapImageDumper.MAP_SCALE) + (y * MapImageDumper.MAP_SCALE)) + j), argb);
        }
      }
    }
  }

  setPixels(pixels, x, y, value_) {
    if (((((x >= 0) && (y >= 0)) && (x < pixels.length)) && (y < pixels[x].length)))
    {
      (pixels[x][y] = value_);
    }
    else
    {
      System.err.println(((("Ground drawing out of bounds! " + x) + ", ") + y));
    }
  }

  convertTileRotation(rotation, shape) {
    if ((shape == 9))
    {
      (rotation = ((rotation + 1) & 3));
    }
    if ((shape == 10))
    {
      (rotation = ((rotation + 3) & 3));
    }
    if ((shape == 11))
    {
      (rotation = ((rotation + 3) & 3));
    }
    return rotation;
  }

  convertTileShape(shape) {
    return (((shape != 9) && (shape != 10)) ? ((shape == 11) ? 8 : shape) : 1);
  }

  generateTileShapes() {
    (MapImageDumper.TILE_SHAPE_2D = new Int8Array(8));
    this.genTileShapes1();
    this.genTileShapes2();
    this.genTileShapes3();
    this.genTileShapes4();
    this.genTileShapes5();
    this.genTileShapes6();
    this.genTileShapes7();
    this.genTileShapes8();
  }

  genTileShapes1() {
    let shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE));
    let index = 0;
    let x;
    let y;
    for ((x = 0); (x < MapImageDumper.MAP_SCALE); (x++))
    {
      for ((y = 0); (y < MapImageDumper.MAP_SCALE); (y++))
      {
        /* unhandled stmt postinc */;
        index;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[0][0] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (index = 0);
    for ((x = (MapImageDumper.MAP_SCALE - 1)); (x >= 0); (x--))
    {
      for ((y = 0); (y < MapImageDumper.MAP_SCALE); (y++))
      {
        /* unhandled stmt postinc */;
        index;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[0][1] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (index = 0);
    for ((x = 0); (x < MapImageDumper.MAP_SCALE); (x++))
    {
      for ((y = 0); (y < MapImageDumper.MAP_SCALE); (y++))
      {
        /* unhandled stmt postinc */;
        index;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[0][2] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (index = 0);
    for ((x = (MapImageDumper.MAP_SCALE - 1)); (x >= 0); (x--))
    {
      for ((y = 0); (y < MapImageDumper.MAP_SCALE); (y++))
      {
        /* unhandled stmt postinc */;
        index;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[0][3] = shape);
  }

  genTileShapes2() {
    let shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE));
    let var2 = 0;
    let var3;
    let var4;
    for ((var3 = (MapImageDumper.MAP_SCALE - 1)); (var3 >= 0); (var3--))
    {
      for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[1][0] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var2 = 0);
    for ((var3 = 0); (var3 < MapImageDumper.MAP_SCALE); (var3++))
    {
      for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
      {
        if (((var2 >= 0) && (var2 < shape.length)))
        {
          /* unhandled stmt postinc */;
          var2;
        }
        else
        {
          (var2++);
        }
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[1][1] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var2 = 0);
    for ((var3 = 0); (var3 < MapImageDumper.MAP_SCALE); (var3++))
    {
      for ((var4 = (MapImageDumper.MAP_SCALE - 1)); (var4 >= 0); (var4--))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[1][2] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var2 = 0);
    for ((var3 = (MapImageDumper.MAP_SCALE - 1)); (var3 >= 0); (var3--))
    {
      for ((var4 = (MapImageDumper.MAP_SCALE - 1)); (var4 >= 0); (var4--))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[1][3] = shape);
  }

  genTileShapes3() {
    let shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE));
    let var2 = 0;
    let var3;
    let var4;
    for ((var3 = (MapImageDumper.MAP_SCALE - 1)); (var3 >= 0); (var3--))
    {
      for ((var4 = (MapImageDumper.MAP_SCALE - 1)); (var4 >= 0); (var4--))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[2][0] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var2 = 0);
    for ((var3 = (MapImageDumper.MAP_SCALE - 1)); (var3 >= 0); (var3--))
    {
      for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[2][1] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var2 = 0);
    for ((var3 = 0); (var3 < MapImageDumper.MAP_SCALE); (var3++))
    {
      for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[2][2] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var2 = 0);
    for ((var3 = 0); (var3 < MapImageDumper.MAP_SCALE); (var3++))
    {
      for ((var4 = (MapImageDumper.MAP_SCALE - 1)); (var4 >= 0); (var4--))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[2][3] = shape);
  }

  genTileShapes4() {
    let shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE));
    let var2 = 0;
    let var3;
    let var4;
    for ((var3 = (MapImageDumper.MAP_SCALE - 1)); (var3 >= 0); (var3--))
    {
      for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[3][0] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var2 = 0);
    for ((var3 = 0); (var3 < MapImageDumper.MAP_SCALE); (var3++))
    {
      for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[3][1] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var2 = 0);
    for ((var3 = 0); (var3 < MapImageDumper.MAP_SCALE); (var3++))
    {
      for ((var4 = (MapImageDumper.MAP_SCALE - 1)); (var4 >= 0); (var4--))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[3][2] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var2 = 0);
    for ((var3 = (MapImageDumper.MAP_SCALE - 1)); (var3 >= 0); (var3--))
    {
      for ((var4 = (MapImageDumper.MAP_SCALE - 1)); (var4 >= 0); (var4--))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[3][3] = shape);
  }

  genTileShapes5() {
    let shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE));
    let var2 = 0;
    let var3;
    let var4;
    for ((var3 = (MapImageDumper.MAP_SCALE - 1)); (var3 >= 0); (var3--))
    {
      for ((var4 = (MapImageDumper.MAP_SCALE - 1)); (var4 >= 0); (var4--))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[4][0] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var2 = 0);
    for ((var3 = (MapImageDumper.MAP_SCALE - 1)); (var3 >= 0); (var3--))
    {
      for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[4][1] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var2 = 0);
    for ((var3 = 0); (var3 < MapImageDumper.MAP_SCALE); (var3++))
    {
      for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[4][2] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var2 = 0);
    for ((var3 = 0); (var3 < MapImageDumper.MAP_SCALE); (var3++))
    {
      for ((var4 = (MapImageDumper.MAP_SCALE - 1)); (var4 >= 0); (var4--))
      {
        /* unhandled stmt postinc */;
        var2;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[4][3] = shape);
  }

  genTileShapes6() {
    let shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE));
    let var2 = false;
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    let var3 = 0;
    let var4;
    let var5;
    for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
    {
      for ((var5 = 0); (var5 < MapImageDumper.MAP_SCALE); (var5++))
      {
        /* unhandled stmt postinc */;
        var3;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[5][0] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var3 = 0);
    for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
    {
      for ((var5 = 0); (var5 < MapImageDumper.MAP_SCALE); (var5++))
      {
        /* unhandled stmt postinc */;
        var3;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[5][1] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var3 = 0);
    for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
    {
      for ((var5 = 0); (var5 < MapImageDumper.MAP_SCALE); (var5++))
      {
        /* unhandled stmt postinc */;
        var3;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[5][2] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var3 = 0);
    for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
    {
      for ((var5 = 0); (var5 < MapImageDumper.MAP_SCALE); (var5++))
      {
        /* unhandled stmt postinc */;
        var3;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[5][3] = shape);
  }

  genTileShapes7() {
    let shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE));
    let var2 = false;
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    let var3 = 0;
    let var4;
    let var5;
    for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
    {
      for ((var5 = 0); (var5 < MapImageDumper.MAP_SCALE); (var5++))
      {
        /* unhandled stmt postinc */;
        var3;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[6][0] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var3 = 0);
    for ((var4 = (MapImageDumper.MAP_SCALE - 1)); (var4 >= 0); (var4--))
    {
      for ((var5 = 0); (var5 < MapImageDumper.MAP_SCALE); (var5++))
      {
        /* unhandled stmt postinc */;
        var3;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[6][1] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var3 = 0);
    for ((var4 = (MapImageDumper.MAP_SCALE - 1)); (var4 >= 0); (var4--))
    {
      for ((var5 = (MapImageDumper.MAP_SCALE - 1)); (var5 >= 0); (var5--))
      {
        /* unhandled stmt postinc */;
        var3;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[6][2] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var3 = 0);
    for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
    {
      for ((var5 = (MapImageDumper.MAP_SCALE - 1)); (var5 >= 0); (var5--))
      {
        /* unhandled stmt postinc */;
        var3;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[6][3] = shape);
  }

  genTileShapes8() {
    let shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE));
    let var2 = false;
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    let var3 = 0;
    let var4;
    let var5;
    for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
    {
      for ((var5 = 0); (var5 < MapImageDumper.MAP_SCALE); (var5++))
      {
        /* unhandled stmt postinc */;
        var3;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[7][0] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var3 = 0);
    for ((var4 = (MapImageDumper.MAP_SCALE - 1)); (var4 >= 0); (var4--))
    {
      for ((var5 = 0); (var5 < MapImageDumper.MAP_SCALE); (var5++))
      {
        /* unhandled stmt postinc */;
        var3;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[7][1] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var3 = 0);
    for ((var4 = (MapImageDumper.MAP_SCALE - 1)); (var4 >= 0); (var4--))
    {
      for ((var5 = (MapImageDumper.MAP_SCALE - 1)); (var5 >= 0); (var5--))
      {
        /* unhandled stmt postinc */;
        var3;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[7][2] = shape);
    (shape = new Int8Array((MapImageDumper.MAP_SCALE * MapImageDumper.MAP_SCALE)));
    (var3 = 0);
    for ((var4 = 0); (var4 < MapImageDumper.MAP_SCALE); (var4++))
    {
      for ((var5 = (MapImageDumper.MAP_SCALE - 1)); (var5 >= 0); (var5--))
      {
        /* unhandled stmt postinc */;
        var3;
      }
    }
    (MapImageDumper.TILE_SHAPE_2D[7][3] = shape);
  }

  static convert(d) {
    MapImageDumper.__clinit();
    if ((d >= 0))
    {
      return (d % 64);
    }
    else
    {
      return ((64 - (-(d % 64))) - 1);
    }
  }

  drawObjects(...__args) {
    if (__args.length === 5) {
      if (__args[0] instanceof BufferedImage && typeof __args[1] === 'number' && typeof __args[2] === 'number' && __args[3] instanceof Region && typeof __args[4] === 'number') return this.drawObjects$5(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof BufferedImage && typeof __args[1] === 'number') return this.drawObjects$2(...__args);
    }
  }

  drawObjects$5(image, drawBaseX, drawBaseY, region, z) {
    if ((!this.renderObjects))
    {
      return;
    }
    let planeLocs = new ArrayList();
    let pushDownLocs = new ArrayList();
    let layers = Arrays.asList(planeLocs, pushDownLocs);
    for (let localX = 0; (localX < Region.X); (localX++))
    {
      let regionX = (localX + region.getBaseX());
      for (let localY = 0; (localY < Region.Y); (localY++))
      {
        let regionY = (localY + region.getBaseY());
        planeLocs.clear();
        pushDownLocs.clear();
        let isBridge = ((region.getTileSetting(1, localX, localY) & 2) != 0);
        let tileZ = (z + (isBridge ? 1 : 0));
        for (const loc of region.getLocations())
        {
          let pos = loc.getPosition();
          if (((pos.getX() != regionX) || (pos.getY() != regionY)))
          {
            continue;
          }
          if (((pos.getZ() == tileZ) && ((region.getTileSetting(z, localX, localY) & 24) == 0)))
          {
            planeLocs.add(loc);
          }
          else
          if ((((z < 3) && (pos.getZ() == (tileZ + 1))) && ((region.getTileSetting((z + 1), localX, localY) & 8) != 0)))
          {
            pushDownLocs.add(loc);
          }
        }
        for (const locs of layers)
        {
          if (this.renderWalls)
          {
            for (const location of locs)
            {
              let type = location.getType();
              if (((type >= 0) && (type <= 3)))
              {
                let rotation = location.getOrientation();
                let object = this.findObject(location.getId());
                let drawX = ((drawBaseX + localX) * MapImageDumper.MAP_SCALE);
                let drawY = ((drawBaseY + ((Region.Y - object.getSizeY()) - localY)) * MapImageDumper.MAP_SCALE);
                let rgb = this.wallColor;
                if ((object.getWallOrDoor() != 0))
                {
                  (rgb = this.doorColor);
                }
                (rgb |= 4278190080);
                if ((object.getMapSceneID() != (-1)))
                {
                  this.blitMapDecoration(image, drawX, drawY, object);
                }
                else
                if (((((drawX >= 0) && (drawY >= 0)) && (drawX < image.getWidth())) && (drawY < image.getHeight())))
                {
                  if (((type == 0) || (type == 2)))
                  {
                    let xOffset = ((rotation == 2) ? (MapImageDumper.MAP_SCALE - 1) : 0);
                    let yOffset = ((rotation == 3) ? (MapImageDumper.MAP_SCALE - 1) : 0);
                    do
                    {
                      image.setRGB((drawX + xOffset), (drawY + yOffset), rgb);
                      switch (rotation) {
                        case 0:
                        case 2:
                        case 1:
                        case 3:
                      }
                    }
                    while (((xOffset < MapImageDumper.MAP_SCALE) && (yOffset < MapImageDumper.MAP_SCALE)));
                  }
                  if ((type == 3))
                  {
                    if ((rotation == 0))
                    {
                      image.setRGB((drawX + 0), (drawY + 0), rgb);
                    }
                    else
                    if ((rotation == 1))
                    {
                      image.setRGB(((drawX + MapImageDumper.MAP_SCALE) - 1), (drawY + 0), rgb);
                    }
                    else
                    if ((rotation == 2))
                    {
                      image.setRGB(((drawX + MapImageDumper.MAP_SCALE) - 1), ((drawY + MapImageDumper.MAP_SCALE) - 1), rgb);
                    }
                    else
                    if ((rotation == 3))
                    {
                      image.setRGB((drawX + 0), ((drawY + MapImageDumper.MAP_SCALE) - 1), rgb);
                    }
                  }
                  if ((type == 2))
                  {
                    let xOffset = ((rotation == 1) ? (MapImageDumper.MAP_SCALE - 1) : 0);
                    let yOffset = ((rotation == 2) ? (MapImageDumper.MAP_SCALE - 1) : 0);
                    do
                    {
                      image.setRGB((drawX + xOffset), (drawY + yOffset), rgb);
                      switch (rotation) {
                        case 1:
                        case 3:
                        case 0:
                        case 2:
                      }
                    }
                    while (((xOffset < MapImageDumper.MAP_SCALE) && (yOffset < MapImageDumper.MAP_SCALE)));
                  }
                }
              }
            }
            for (const location of locs)
            {
              let type = location.getType();
              if ((type == 9))
              {
                let rotation = location.getOrientation();
                let object = this.findObject(location.getId());
                let drawX = ((drawBaseX + localX) * MapImageDumper.MAP_SCALE);
                let drawY = ((drawBaseY + ((Region.Y - object.getSizeY()) - localY)) * MapImageDumper.MAP_SCALE);
                if ((object.getMapSceneID() != (-1)))
                {
                  this.blitMapDecoration(image, drawX, drawY, object);
                  continue;
                }
                if (((((drawX >= 0) && (drawY >= 0)) && (drawX < image.getWidth())) && (drawY < image.getHeight())))
                {
                  let rgb = this.wallColor;
                  if ((object.getWallOrDoor() != 0))
                  {
                    (rgb = this.doorColor);
                  }
                  if (((rotation != 0) && (rotation != 2)))
                  {
                    let xOffset = 0;
                    let yOffset = 0;
                    do
                    {
                      image.setRGB((drawX + xOffset), (drawY + yOffset), rgb);
                      (yOffset++);
                      (xOffset++);
                    }
                    while (((xOffset < MapImageDumper.MAP_SCALE) && (yOffset < MapImageDumper.MAP_SCALE)));
                  }
                  else
                  {
                    let xOffset = 0;
                    let yOffset = (MapImageDumper.MAP_SCALE - 1);
                    do
                    {
                      image.setRGB((drawX + xOffset), (drawY + yOffset), rgb);
                      (yOffset--);
                      (xOffset++);
                    }
                    while (((xOffset < MapImageDumper.MAP_SCALE) && (yOffset >= 0)));
                  }
                }
              }
            }
          }
          for (const location of locs)
          {
            let type = location.getType();
            if (((type == 22) || ((type >= 9) && (type <= 11))))
            {
              let object = this.findObject(location.getId());
              let drawX = ((drawBaseX + localX) * MapImageDumper.MAP_SCALE);
              let objSizeOffset = Math.max(2, object.getOffsetY());
              let drawY = ((drawBaseY + ((Region.Y - objSizeOffset) - localY)) * MapImageDumper.MAP_SCALE);
              if ((object.getMapSceneID() != (-1)))
              {
                this.blitMapDecoration(image, drawX, drawY, object);
              }
            }
          }
        }
      }
    }
  }

  drawObjects$2(image, z) {
    for (const region of this.regionLoader.getRegions())
    {
      let baseX = region.getBaseX();
      let baseY = region.getBaseY();
      let drawBaseX = (baseX - this.regionLoader.getLowestX().getBaseX());
      let drawBaseY = (this.regionLoader.getHighestY().getBaseY() - baseY);
      this.drawObjects(image, drawBaseX, drawBaseY, region, z);
    }
  }

  drawMapIcons(...__args) {
    if (__args.length === 5) {
      if (__args[0] instanceof BufferedImage && typeof __args[1] === 'number' && typeof __args[2] === 'number' && __args[3] instanceof Region && typeof __args[4] === 'number') return this.drawMapIcons$5(...__args);
      if (__args[0] instanceof BufferedImage && __args[1] instanceof Region && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number') return this.drawMapIcons$5(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof BufferedImage && typeof __args[1] === 'number') return this.drawMapIcons$2(...__args);
    }
  }

  drawMapIcons$5(image, drawBaseX, drawBaseY, region, z) {
    let baseX = region.getBaseX();
    let baseY = region.getBaseY();
    let graphics = image.createGraphics();
    this.drawMapIcons(image, region, z, drawBaseX, drawBaseY);
    if (this.labelRegions)
    {
      graphics.setColor(Color.WHITE);
      let str = (((((((baseX + ",") + baseY) + " (") + region.getRegionX()) + ",") + region.getRegionY()) + ")");
      graphics.drawString(str, (drawBaseX * MapImageDumper.MAP_SCALE), ((drawBaseY * MapImageDumper.MAP_SCALE) + graphics.getFontMetrics().getHeight()));
    }
    if (this.outlineRegions)
    {
      graphics.setColor(Color.WHITE);
      graphics.drawRect((drawBaseX * MapImageDumper.MAP_SCALE), (drawBaseY * MapImageDumper.MAP_SCALE), (Region.X * MapImageDumper.MAP_SCALE), (Region.Y * MapImageDumper.MAP_SCALE));
    }
    graphics.dispose();
  }

  drawMapIcons$2(image, z) {
    for (const region of this.regionLoader.getRegions())
    {
      let baseX = region.getBaseX();
      let baseY = region.getBaseY();
      let drawBaseX = (baseX - this.regionLoader.getLowestX().getBaseX());
      let drawBaseY = (this.regionLoader.getHighestY().getBaseY() - baseY);
      this.drawMapIcons(image, drawBaseX, drawBaseY, region, z);
    }
  }

  drawMapIcons$5(img, region, z, drawBaseX, drawBaseY) {
    if ((!this.renderIcons))
    {
      return;
    }
    for (const location of region.getLocations())
    {
      let localX = (location.getPosition().getX() - region.getBaseX());
      let localY = (location.getPosition().getY() - region.getBaseY());
      if ((z != location.getPosition().getZ()))
      {
        continue;
      }
      let od = this.findObject(location.getId());
      (od != null);
      let drawX = (drawBaseX + localX);
      let drawY = (drawBaseY + ((Region.Y - 1) - localY));
      if ((od.getMapAreaId() != (-1)))
      {
        let area = this.areas.getArea(od.getMapAreaId());
        (area != null);
        let sprite = this.sprites.findSprite(area.spriteId, 0);
        (sprite != null);
        this.blitIcon(img, ((drawX * MapImageDumper.MAP_SCALE) - (Math.trunc(sprite.getMaxWidth() / 2))), ((drawY * MapImageDumper.MAP_SCALE) - (Math.trunc(sprite.getMaxHeight() / 2))), sprite, 1);
      }
    }
    let elements = this.worldMapManager.getElements();
    for (const element of elements)
    {
      let area = this.areas.getArea(element.getAreaDefinitionId());
      let worldPosition = element.getWorldPosition();
      let regionX = (Math.trunc(worldPosition.getX() / Region.X));
      let regionY = (Math.trunc(worldPosition.getY() / Region.Y));
      if ((((((area == null) || (area.getName() != null)) || (worldPosition.getZ() != z)) || (regionX != region.getRegionX())) || (regionY != region.getRegionY())))
      {
        continue;
      }
      let localX = (worldPosition.getX() - region.getBaseX());
      let localY = (worldPosition.getY() - region.getBaseY());
      let drawX = (drawBaseX + localX);
      let drawY = (drawBaseY + ((Region.Y - 1) - localY));
      let sprite = this.sprites.findSprite(area.spriteId, 0);
      this.blitIcon(img, ((drawX * MapImageDumper.MAP_SCALE) - (Math.trunc(sprite.getMaxWidth() / 2))), ((drawY * MapImageDumper.MAP_SCALE) - (Math.trunc(sprite.getMaxHeight() / 2))), sprite, 1);
    }
  }

  drawMapLabels(image, z) {
    if ((!this.renderLabels))
    {
      return;
    }
    let fontSizes = [FontName.VERDANA_11, FontName.VERDANA_13, FontName.VERDANA_15];
    let elements = this.worldMapManager.getElements();
    for (const element of elements)
    {
      let area = this.areas.getArea(element.getAreaDefinitionId());
      let worldPosition = element.getWorldPosition();
      if ((((area == null) || (area.getName() == null)) || (worldPosition.getZ() != z)))
      {
        continue;
      }
      let fontSize = fontSizes[area.getTextScale()];
      let font = this.fonts.findFontByName(fontSize.getName());
      let areaLabel = area.getName();
      let lines = areaLabel.split("<br>");
      let ascent = 0;
      for (const line of lines)
      {
        let advance = 0;
        let stringWidth = font.stringWidth(line);
        for (let i = 0; (i < line.length); (i++))
        {
          let c = line.charCodeAt(i);
          let sprite = this.sprites.findSpriteByArchiveName(fontSize.getName(), c);
          if (((sprite.getWidth() != 0) && (sprite.getHeight() != 0)))
          {
            let drawX = (worldPosition.getX() - this.regionLoader.getLowestX().getBaseX());
            let drawY = (((this.regionLoader.getHighestY().getBaseY() - worldPosition.getY()) + Region.Y) - 2);
            this.blitGlyph(image, (((drawX * MapImageDumper.MAP_SCALE) + advance) - (Math.trunc(stringWidth / 2))), (((drawY * MapImageDumper.MAP_SCALE) + ascent) - (Math.trunc(font.getAscent() / 2))), area.getTextColor(), sprite);
          }
          (advance += font.getAdvances()[c]);
        }
        (ascent += (Math.trunc(font.getAscent() / 2)));
      }
    }
  }

  findObject(id) {
    return this.objectManager.getObject(id);
  }

  packHslFull(hue, saturation, light) {
    return JagexColor.packHSLFull(hue, saturation, light);
  }

  static adjustHSL_something(hsl, constant) {
    MapImageDumper.__clinit();
    if ((hsl == (-1)))
    {
      return 12345678;
    }
    else
    {
      (constant = (Math.trunc(((hsl & 127) * constant) / 128)));
      if ((constant < 2))
      {
        (constant = 2);
      }
      else
      if ((constant > 126))
      {
        (constant = 126);
      }
      return ((hsl & 65408) + constant);
    }
  }

  static adjustHSLListness0(hsl) {
    MapImageDumper.__clinit();
    let multiplier = 0.898;
    let hue = JagexColor.unpackHueFull(hsl);
    let saturation = JagexColor.unpackSaturationFull(hsl);
    let light = JagexColor.unpackLuminanceFull(hsl);
    let constant = (((light * multiplier)) | 0);
    if ((constant < 2))
    {
      (constant = 2);
    }
    else
    if ((constant > 255))
    {
      (constant = 255);
    }
    return JagexColor.packHSLFull(hue, saturation, constant);
  }

  drawMapSquare(pixels, x, y, rgb) {
    (x *= MapImageDumper.MAP_SCALE);
    (y *= MapImageDumper.MAP_SCALE);
    for (let i = 0; (i < MapImageDumper.MAP_SCALE); (i++))
    {
      for (let j = 0; (j < MapImageDumper.MAP_SCALE); (j++))
      {
        (pixels[(x + i)][(y + j)] = rgb);
      }
    }
  }

  loadRegions() {
    this.regionLoader.loadRegions();
    this.regionLoader.calculateBounds();
    MapImageDumper.log.debug("North most region: {}", this.regionLoader.getLowestY().getBaseY());
    MapImageDumper.log.debug("South most region: {}", this.regionLoader.getHighestY().getBaseY());
    MapImageDumper.log.debug("West most region:  {}", this.regionLoader.getLowestX().getBaseX());
    MapImageDumper.log.debug("East most region:  {}", this.regionLoader.getHighestX().getBaseX());
  }

  loadUnderlays(store) {
    let storage = store.getStorage();
    let index = store.getIndex(IndexType.CONFIGS);
    let archive = index.getArchive(ConfigType.UNDERLAY.getId());
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    for (const file of files.getFiles())
    {
      let loader = new UnderlayLoader();
      let underlay = loader.load(file.getFileId(), file.getContents());
      this.underlays.put(underlay.getId(), underlay);
    }
  }

  findUnderlay(id) {
    return this.underlays.get_(id);
  }

  loadOverlays(store) {
    let storage = store.getStorage();
    let index = store.getIndex(IndexType.CONFIGS);
    let archive = index.getArchive(ConfigType.OVERLAY.getId());
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    for (const file of files.getFiles())
    {
      let loader = new OverlayLoader();
      let overlay = loader.load(file.getFileId(), file.getContents());
      this.overlays.put(overlay.getId(), overlay);
    }
  }

  findOverlay(id) {
    return this.overlays.get_(id);
  }

  loadSprites() {
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.SPRITES);
    let a = index.findArchiveByName("mapscene");
    let contents = a.decompress(storage.loadArchive(a));
    let loader = new SpriteLoader();
    (this.mapDecorations = loader.load(a.getArchiveId(), contents));
  }

  blitMapDecoration(dst, x, y, object) {
    let sprite = this.mapDecorations[object.getMapSceneID()];
    let scale = (MapImageDumper.MAP_SCALE / 4);
    this.blitIcon(dst, x, (y + MapImageDumper.MAP_SCALE), sprite, scale);
  }

  blitIcon(dst, x, y, sprite, scale) {
    sprite.normalize();
    (x += sprite.getOffsetX());
    (y += sprite.getOffsetY());
    let displayHeight = (((sprite.getHeight() * scale)) | 0);
    let displayWidth = (((sprite.getWidth() * scale)) | 0);
    let stepSizeHeight = ((1 + 1) - scale);
    let stepSizeWidth = ((1 + 1) - scale);
    let ymin = Math.max(0, (-y));
    let ymax = Math.min(displayHeight, (dst.getHeight() - y));
    let xmin = Math.max(0, (-x));
    let xmax = Math.min(displayWidth, (dst.getWidth() - x));
    let indexX = 0;
    let indexY = 0;
    for (let yo = ymin; (yo < ymax); (yo++))
    {
      for (let xo = xmin; (xo < xmax); (xo++))
      {
        let index = (((indexX) | 0) + (((indexY) | 0) * sprite.getWidth()));
        let color = sprite.pixelIdx[index];
        if ((color != 0))
        {
          dst.setRGB((x + xo), (y + yo), (sprite.palette[(color & 255)] | 4278190080));
        }
        (indexX += stepSizeWidth);
      }
      (indexY += stepSizeHeight);
      (indexX = 0);
    }
  }

  blitGlyphIcon(dst, x, y, sprite) {
    (x += sprite.getOffsetX());
    (y += sprite.getOffsetY());
    let ymin = Math.max(0, (-y));
    let ymax = Math.min(sprite.getHeight(), (dst.getHeight() - y));
    let xmin = Math.max(0, (-x));
    let xmax = Math.min(sprite.getWidth(), (dst.getWidth() - x));
    for (let yo = ymin; (yo < ymax); (yo++))
    {
      for (let xo = xmin; (xo < xmax); (xo++))
      {
        let rgb = sprite.getPixels()[(xo + (yo * sprite.getWidth()))];
        if ((rgb != 0))
        {
          dst.setRGB((x + xo), (y + yo), (rgb | 4278190080));
        }
      }
    }
  }

  blitGlyph(dst, x, y, color, glyph) {
    let pixels = glyph.getPixels();
    let shadowPixels = new Int32Array(pixels.length);
    for (let i = 0; (i < pixels.length); (i++))
    {
      if ((pixels[i] != 0))
      {
        (pixels[i] = color);
        (shadowPixels[i] = 4278190080);
      }
    }
    let shadow = new SpriteDefinition();
    shadow.setPixels(shadowPixels);
    shadow.setOffsetX(glyph.getOffsetX());
    shadow.setOffsetY(glyph.getOffsetY());
    shadow.setWidth(glyph.getWidth());
    shadow.setHeight(glyph.getHeight());
    this.blitGlyphIcon(dst, (x + 1), (y + 1), shadow);
    this.blitGlyphIcon(dst, x, y, glyph);
  }

}

