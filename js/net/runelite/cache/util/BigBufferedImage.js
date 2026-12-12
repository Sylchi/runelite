import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Point } from '../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { DataBuffer } from '../../../../../tools/runtime/java/awt/image/DataBuffer.js';
import { WritableRaster } from '../../../../../tools/runtime/java/awt/image/WritableRaster.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { RandomAccessFile } from '../../../../../tools/runtime/java/io/RandomAccessFile.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { HashSet } from '../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { InterruptedException } from '../../../../../tools/runtime/java/lang/InterruptedException.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';
import { Thread } from '../../../../../tools/runtime/java/lang/Thread.js';

export class BigBufferedImage extends BufferedImage {
  static __f_TMP_DIR_done = false;
  static get TMP_DIR() {
    if (!BigBufferedImage.__f_TMP_DIR_done) { BigBufferedImage.__f_TMP_DIR_done = true; BigBufferedImage.__f_TMP_DIR = System.getProperty("java.io.tmpdir"); }
    return BigBufferedImage.__f_TMP_DIR;
  }
  static set TMP_DIR(v) { BigBufferedImage.__f_TMP_DIR = v; BigBufferedImage.__f_TMP_DIR_done = true; }
  static __f_MAX_PIXELS_IN_MEMORY_done = false;
  static get MAX_PIXELS_IN_MEMORY() {
    if (!BigBufferedImage.__f_MAX_PIXELS_IN_MEMORY_done) { BigBufferedImage.__f_MAX_PIXELS_IN_MEMORY_done = true; BigBufferedImage.__f_MAX_PIXELS_IN_MEMORY = (1024 * 1024); }
    return BigBufferedImage.__f_MAX_PIXELS_IN_MEMORY;
  }
  static set MAX_PIXELS_IN_MEMORY(v) { BigBufferedImage.__f_MAX_PIXELS_IN_MEMORY = v; BigBufferedImage.__f_MAX_PIXELS_IN_MEMORY_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    4: [{ type: "ColorModel" }, { type: "SimpleRaster" }, { type: "boolean" }, { type: "Hashtable" }],
  };

  constructor(cm, raster, isRasterPremultiplied, properties) {
    super(cm, raster, isRasterPremultiplied, properties);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BigBufferedImage.__clinitDone) return;
    BigBufferedImage.__clinitDone = true;
  }

  static create(...__args) {
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number') return BigBufferedImage.create$3(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof File && typeof __args[1] === 'number') return BigBufferedImage.create$2(...__args);
    }
  }

  static create$3(width, height, imageType) {
    BigBufferedImage.__clinit();
    if (((width * height) > BigBufferedImage.MAX_PIXELS_IN_MEMORY))
    {
      try {
        let tempDir = new File(BigBufferedImage.TMP_DIR);
        return BigBufferedImage.createBigBufferedImage(tempDir, width, height, imageType);
      }
      catch (e)
      {
        throw new RuntimeException(e);
      }
    }
    else
    {
      return new BufferedImage(width, height, imageType);
    }
  }

  static create$2(inputFile, imageType) {
    BigBufferedImage.__clinit();
    {
      const stream = ImageIO.createImageInputStream(inputFile);
      try {
        let readers = ImageIO.getImageReaders(stream);
        if (readers.hasNext())
        {
          try {
            let reader = readers.next();
            reader.setInput(stream, true, true);
            let width = reader.getWidth(reader.getMinIndex());
            let height = reader.getHeight(reader.getMinIndex());
            let image = BigBufferedImage.create(width, height, imageType);
            let cores = Math.max(1, (Math.trunc(Runtime.getRuntime().availableProcessors() / 2)));
            let block = Math.min((Math.trunc((Math.trunc(BigBufferedImage.MAX_PIXELS_IN_MEMORY / cores)) / width)), ((Math.ceil((height / cores))) | 0));
            let generalExecutor = Executors.newFixedThreadPool(cores);
            let partLoaders = new ArrayList();
            for (let y = 0; (y < height); (y += block))
            {
              partLoaders.add(new ImagePartLoader(y, width, Math.min(block, (height - y)), inputFile, image));
            }
            generalExecutor.invokeAll(partLoaders);
            generalExecutor.shutdown();
            return image;
          }
          catch (ex)
          {
            BigBufferedImage.log.error(null, ex);
          }
        }
      }
      finally
      {
        stream.close();
      }
    }
    return null;
  }

  static createBigBufferedImage(tempDir, width, height, imageType) {
    BigBufferedImage.__clinit();
    let buffer = new FileDataBuffer(tempDir, (width * height), 4);
    let colorModel;
    let sampleModel;
    switch (imageType) {
      case (typeof TYPE_INT_RGB === 'undefined' ? null : TYPE_INT_RGB):
      case (typeof TYPE_INT_ARGB === 'undefined' ? null : TYPE_INT_ARGB):
      default:
    }
    let raster = new SimpleRaster(sampleModel, buffer, new Point(0, 0));
    let image = new BigBufferedImage(colorModel, raster, colorModel.isAlphaPremultiplied(), null);
    return image;
  }

  dispose(...__args) {
    if (__args.length === 0) {
      return this.dispose$0(...__args);
    }
    if (__args.length === 1) {
      return this.dispose$1(...__args);
    }
  }

  dispose$0() {
    getRaster().dispose();
  }

  static dispose$1(image) {
    BigBufferedImage.__clinit();
    if ((image instanceof BigBufferedImage))
    {
      image.dispose();
    }
  }

}


export class ImagePartLoader {
  y = 0;
  image;
  region;
  file;

  static __ctorParams = {
    5: [{ type: "int" }, { type: "int" }, { type: "int" }, { type: "File", ctor: () => File }, { type: "BufferedImage", ctor: () => BufferedImage }],
  };

  constructor(y, width, height, file, image) {
    (this.y = y);
    (this.image = image);
    (this.file = file);
    (this.region = new Rectangle(0, y, width, height));
  }

  static __clinitDone = false;
  static __clinit() {
    if (ImagePartLoader.__clinitDone) return;
    ImagePartLoader.__clinitDone = true;
  }

  call() {
    Thread.currentThread().setPriority((Math.trunc((Thread.MIN_PRIORITY + Thread.NORM_PRIORITY) / 2)));
    {
      const stream = ImageIO.createImageInputStream(this.file);
      try {
        let readers = ImageIO.getImageReaders(stream);
        if (readers.hasNext())
        {
          let reader = readers.next();
          reader.setInput(stream, true, true);
          let param = reader.getDefaultReadParam();
          param.setSourceRegion(this.region);
          let part = reader.read(0, param);
          let source = part.getRaster();
          let target = this.image.getRaster();
          target.setRect(0, this.y, source);
        }
      }
      finally
      {
        stream.close();
      }
    }
    return ImagePartLoader.this_;
  }

}


export class SimpleRaster extends WritableRaster {
  static __ctorParams = {
    3: [{ type: "SampleModel" }, { type: "FileDataBuffer" }, { type: "Point", ctor: () => Point }],
  };

  constructor(sampleModel, dataBuffer, origin) {
    super(sampleModel, dataBuffer, origin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SimpleRaster.__clinitDone) return;
    SimpleRaster.__clinitDone = true;
  }

  dispose() {
    getDataBuffer().dispose();
  }

}


export class FileDataBufferDeleterHook extends Thread {
  static __f_undisposedBuffers_done = false;
  static get undisposedBuffers() {
    if (!FileDataBufferDeleterHook.__f_undisposedBuffers_done) { FileDataBufferDeleterHook.__f_undisposedBuffers_done = true; FileDataBufferDeleterHook.__f_undisposedBuffers = new HashSet(); }
    return FileDataBufferDeleterHook.__f_undisposedBuffers;
  }
  static set undisposedBuffers(v) { FileDataBufferDeleterHook.__f_undisposedBuffers = v; FileDataBufferDeleterHook.__f_undisposedBuffers_done = true; }

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FileDataBufferDeleterHook.__clinitDone) return;
    FileDataBufferDeleterHook.__clinitDone = true;
    Runtime.getRuntime().addShutdownHook(new FileDataBufferDeleterHook());
  }

  run() {
    let buffers = FileDataBufferDeleterHook.undisposedBuffers.toArray(new Array(0));
    for (const b of buffers)
    {
      b.disposeNow();
    }
  }

}


export class FileDataBuffer extends DataBuffer {
  id = ((("buffer-" + System.currentTimeMillis()) + "-") + (((Math.random() * 1000)) | 0));
  dir;
  path;
  files;
  accessFiles;
  buffer;

  static __ctorParams = {
    2: [{ type: "File", ctor: () => File }, { type: "int" }],
    3: [{ type: "File", ctor: () => File }, { type: "int" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof File && typeof __args[1] === 'number') {
      super(TYPE_BYTE, size);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof File && typeof __args[1] === 'number' && typeof __args[2] === 'number') {
      super(TYPE_BYTE, size, numBanks);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(dir, size) {
    (this.dir = dir);
    this.init();
  }

  __ctor1(dir, size, numBanks) {
    (this.dir = dir);
    this.init();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FileDataBuffer.__clinitDone) return;
    FileDataBuffer.__clinitDone = true;
  }

  init() {
    FileDataBufferDeleterHook.undisposedBuffers.add(this);
    if ((this.dir == null))
    {
      (this.dir = new File("."));
    }
    if ((!this.dir.exists()))
    {
      throw new RuntimeException(("FileDataBuffer constructor parameter dir does not exist: " + this.dir));
    }
    if ((!this.dir.isDirectory()))
    {
      throw new RuntimeException(("FileDataBuffer constructor parameter dir is not a directory: " + this.dir));
    }
    (this.path = ((this.dir.getPath() + "/") + this.id));
    let subDir = new File(this.path);
    subDir.mkdir();
    (this.buffer = new Array(banks));
    (this.accessFiles = new Array(banks));
    (this.files = new Array(banks));
    for (let i = 0; (i < banks); (i++))
    {
      let file = (this.files[i] = new File((((this.path + "/bank") + i) + ".dat")));
      let randomAccessFile = (this.accessFiles[i] = new RandomAccessFile(file, "rw"));
      (this.buffer[i] = randomAccessFile.getChannel().map(FileChannel.MapMode.READ_WRITE, 0, getSize()));
    }
  }

  getElem(bank, i) {
    return (this.buffer[bank].get_(i) & 255);
  }

  setElem(bank, i, val) {
    this.buffer[bank].put(i, (((val) << 24) >> 24));
  }

  finalize() {
    this.dispose();
  }

  dispose() {
    new (class extends Thread { run() {
      this.disposeNow();
}
 })().start();
  }

  disposeNow() {
    (this.buffer = null);
    if ((this.accessFiles != null))
    {
      for (const file of this.accessFiles)
      {
        try {
          file.close();
        }
        catch (e)
        {
          e.printStackTrace();
        }
      }
      (this.accessFiles = null);
    }
    if ((this.files != null))
    {
      for (const file of this.files)
      {
        file.delete_();
      }
      (this.files = null);
    }
    if ((this.path != null))
    {
      new File(this.path).delete_();
      (this.path = null);
    }
  }

}

