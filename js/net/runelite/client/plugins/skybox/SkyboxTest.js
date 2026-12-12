import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Skybox } from './Skybox.js';
import { SkyboxPlugin } from './SkyboxPlugin.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { InputStream } from '../../../../../../tools/runtime/java/io/InputStream.js';
import { Assert } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class SkyboxTest {
  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (SkyboxTest.__clinitDone) return;
    SkyboxTest.__clinitDone = true;
  }

  testLoadSimple() {
    let skybox = new Skybox(CharSource.wrap("bounds 0 0 100 100 #00F // R 0 0 100 100\r\nr 99 99").openStream(), "simple");
    Assert.assertEquals(0, skybox.getColorForPoint(0, 0, 0, 0, 0, 1, null));
    let x = ((99 * 64) + 32);
    let y = ((99 * 64) + 32);
    Assert.assertEquals(255, skybox.getColorForPoint(x, y, x, y, 0, 1, null));
  }

  testLoadActual() {
    let start;
    let skybox;
    {
      const in_ = (SkyboxPlugin).class.getResourceAsStream("skybox.txt");
      try {
        (start = System.nanoTime());
        (skybox = new Skybox(in_, "skybox.txt"));
      }
      finally
      {
        in_.close();
      }
    }
    SkyboxTest.log.info("Parse took {}ms", (Math.trunc((System.nanoTime() - start) / 1000000)));
    let skyboxFile = System.getProperty("skyboxExport");
    if ((!Strings.isNullOrEmpty(skyboxFile)))
    {
      (start = System.nanoTime());
      let img = skybox.render(1, 0, 0, null);
      let time = (System.nanoTime() - start);
      SkyboxTest.log.info("Map render took {}ms", (Math.trunc(time / 1000000)));
      SkyboxTest.log.info("Single render takes ~{}ns/frame", (Math.trunc(time / (img.getWidth() * img.getHeight()))));
      ImageIO.write(img, "png", new File(skyboxFile));
    }
    Assert.assertNotEquals(skybox.getColorForPoint(3232, 3232, 3232, 3232, 0, 0.9, null), 0);
  }

}

