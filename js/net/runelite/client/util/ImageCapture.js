import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ImageUploadStyle } from './ImageUploadStyle.js';
import { ImageUtil } from './ImageUtil.js';
import { Text } from './Text.js';
import { TransferableBufferedImage } from './TransferableBufferedImage.js';
import { Strings } from '../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Graphics2D } from '../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../tools/runtime/java/awt/Point.js';
import { TrayIcon } from '../../../../../tools/runtime/java/awt/TrayIcon.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { Client } from '../../api/Client.js';
import { GameState } from '../../api/GameState.js';
import { Notifier } from '../Notifier.js';
import { SCREENSHOT_DIR } from '../RuneLite.js';
import { RuneScapeProfileType } from '../config/RuneScapeProfileType.js';
import { EventBus } from '../eventbus/EventBus.js';
import { ScreenshotTaken } from '../events/ScreenshotTaken.js';
import { ClientUI } from '../ui/ClientUI.js';
import { DrawManager } from '../ui/DrawManager.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ImageCapture {
  static __f_TIME_FORMAT_done = false;
  static get TIME_FORMAT() {
    if (!ImageCapture.__f_TIME_FORMAT_done) { ImageCapture.__f_TIME_FORMAT_done = true; ImageCapture.__f_TIME_FORMAT = new SimpleDateFormat("yyyy-MM-dd_HH-mm-ss"); }
    return ImageCapture.__f_TIME_FORMAT;
  }
  static set TIME_FORMAT(v) { ImageCapture.__f_TIME_FORMAT = v; ImageCapture.__f_TIME_FORMAT_done = true; }
  client;
  notifier;
  clientUi;
  drawManager;
  executor;
  eventBus;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (ImageCapture.__clinitDone) return;
    ImageCapture.__clinitDone = true;
  }

  takeScreenshot(...__args) {
    if (__args.length === 5) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'boolean' && typeof __args[3] === 'boolean' && typeof __args[4] === 'boolean') return this.takeScreenshot$5(...__args);
      if (__args[0] instanceof BufferedImage && typeof __args[1] === 'string' && typeof __args[2] === 'string' && typeof __args[3] === 'boolean' && __args[4] instanceof ImageUploadStyle) return this.takeScreenshot$5(...__args);
    }
    if (__args.length === 4) {
      if (__args[0] instanceof BufferedImage && typeof __args[1] === 'string' && typeof __args[2] === 'boolean' && __args[3] instanceof ImageUploadStyle) return this.takeScreenshot$4(...__args);
    }
  }

  takeScreenshot$5(subDir, fileName, includeClientFrame, notify, copyToClipboard) {
    this.drawManager.requestNextFrameListener((img) => {
      this.executor.submit(() => {
        let screenshot;
        if (includeClientFrame)
        {
          (screenshot = this.addClientFrame(img));
        }
        else
        {
          (screenshot = ImageUtil.bufferedImageFromImage(img));
        }
        this.saveScreenshot(screenshot, fileName, subDir, notify, copyToClipboard);
  });
});
  }

  takeScreenshot$5(screenshot, fileName, subDir, notify, imageUploadStyle) {
    this.saveScreenshot(screenshot, fileName, subDir, notify, (imageUploadStyle == ImageUploadStyle.CLIPBOARD));
  }

  takeScreenshot$4(screenshot, fileName, notify, imageUploadStyle) {
    this.takeScreenshot(screenshot, fileName, null, notify, imageUploadStyle);
  }

  addClientFrame(image) {
    let transform = this.clientUi.getGraphicsConfiguration().getDefaultTransform();
    let insets = this.clientUi.getInsets();
    transform.translate((-insets.left), (-insets.top));
    let screenshotWidth = ImageCapture.getScaledValue(transform.getScaleX(), ((this.clientUi.getWidth() - insets.left) - insets.right));
    let screenshotHeight = ImageCapture.getScaledValue(transform.getScaleY(), ((this.clientUi.getHeight() - insets.top) - insets.bottom));
    let screenshot = new BufferedImage(screenshotWidth, screenshotHeight, BufferedImage.TYPE_INT_ARGB);
    let graphics = screenshot.getGraphics();
    let originalTransform = graphics.getTransform();
    graphics.setTransform(transform);
    try {
      SwingUtilities.invokeAndWait(() => this.clientUi.paint(graphics));
    }
    catch (__e)
    {
      ImageCapture.log.warn("unable to paint client UI on screenshot", e);
    }
    let canvasOffset = this.clientUi.getCanvasOffset();
    (canvasOffset.x -= insets.left);
    (canvasOffset.y -= insets.top);
    let gameOffsetX = ImageCapture.getScaledValue(transform.getScaleX(), ((canvasOffset.getX()) | 0));
    let gameOffsetY = ImageCapture.getScaledValue(transform.getScaleY(), ((canvasOffset.getY()) | 0));
    graphics.setTransform(originalTransform);
    graphics.drawImage(image, gameOffsetX, gameOffsetY, null);
    graphics.dispose();
    return screenshot;
  }

  static getScaledValue(scale, value_) {
    ImageCapture.__clinit();
    return (((value_ * scale)) | 0);
  }

  saveScreenshot(screenshot, fileName, subDir, notify, saveToClipboard) {
    if ((this.client.getGameState() == GameState.LOGIN_SCREEN))
    {
      ImageCapture.log.debug("Login screenshot prevented");
      return;
    }
    let playerFolder;
    if (((this.client.getLocalPlayer() != null) && (this.client.getLocalPlayer().getName() != null)))
    {
      let playerDir = this.client.getLocalPlayer().getName();
      let profileType = RuneScapeProfileType.getCurrent(this.client);
      if ((profileType != RuneScapeProfileType.STANDARD))
      {
        (playerDir += ("-" + Text.titleCase(profileType)));
      }
      if ((!Strings.isNullOrEmpty(subDir)))
      {
        (playerDir += (File.separator + subDir));
      }
      (playerFolder = new File(SCREENSHOT_DIR, playerDir));
    }
    else
    {
      (playerFolder = SCREENSHOT_DIR);
    }
    playerFolder.mkdirs();
    (fileName += ((__isEmpty(fileName) ? "" : " ") + ImageCapture.format(new Date())));
    let screenshotFile = new File(playerFolder, (fileName + ".png"));
    let i = 1;
    while (screenshotFile.exists())
    {
      (screenshotFile = new File(playerFolder, ((fileName + String.format("(%d)", (i++))) + ".png")));
    }
    try {
      ImageIO.write(screenshot, "PNG", screenshotFile);
    }
    catch (ex)
    {
      ImageCapture.log.error("error writing screenshot", ex);
      return;
    }
    if (saveToClipboard)
    {
      let clipboard = Toolkit.getDefaultToolkit().getSystemClipboard();
      let transferableBufferedImage = new TransferableBufferedImage(screenshot);
      clipboard.setContents(transferableBufferedImage, null);
      if (notify)
      {
        this.notifier.notify("A screenshot was saved and inserted into your clipboard!", TrayIcon.MessageType.INFO);
      }
    }
    else
    if (notify)
    {
      this.notifier.notify(("A screenshot was saved to " + screenshotFile), TrayIcon.MessageType.INFO);
    }
    let screenshotTaken = new ScreenshotTaken(screenshotFile, screenshot);
    this.eventBus.post(screenshotTaken);
  }

  static format(date) {
    ImageCapture.__clinit();
    {
      return ImageCapture.TIME_FORMAT.format(date);
    }
  }

}

