import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LoginScreenConfig } from './LoginScreenConfig.js';
import { LoginScreenOverride } from './LoginScreenOverride.js';
import { CharMatcher } from '../../../../../../tools/runtime/com/google/common/base/CharMatcher.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Files } from '../../../../../../tools/runtime/com/google/common/io/Files.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Random } from '../../../../../../tools/runtime/java/util/Random.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { SpritePixels } from '../../../api/SpritePixels.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { RuneLite } from '../../RuneLite.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ProfileChanged } from '../../events/ProfileChanged.js';
import { KeyListener } from '../../input/KeyListener.js';
import { KeyManager } from '../../input/KeyManager.js';
import { Plugin } from '../Plugin.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { OSType } from '../../util/OSType.js';
import { HttpUrl } from '../../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class LoginScreenPlugin extends Plugin {
  static __f_MAX_USERNAME_LENGTH_done = false;
  static get MAX_USERNAME_LENGTH() {
    if (!LoginScreenPlugin.__f_MAX_USERNAME_LENGTH_done) { LoginScreenPlugin.__f_MAX_USERNAME_LENGTH_done = true; LoginScreenPlugin.__f_MAX_USERNAME_LENGTH = 254; }
    return LoginScreenPlugin.__f_MAX_USERNAME_LENGTH;
  }
  static set MAX_USERNAME_LENGTH(v) { LoginScreenPlugin.__f_MAX_USERNAME_LENGTH = v; LoginScreenPlugin.__f_MAX_USERNAME_LENGTH_done = true; }
  static __f_MAX_PIN_LENGTH_done = false;
  static get MAX_PIN_LENGTH() {
    if (!LoginScreenPlugin.__f_MAX_PIN_LENGTH_done) { LoginScreenPlugin.__f_MAX_PIN_LENGTH_done = true; LoginScreenPlugin.__f_MAX_PIN_LENGTH = 6; }
    return LoginScreenPlugin.__f_MAX_PIN_LENGTH;
  }
  static set MAX_PIN_LENGTH(v) { LoginScreenPlugin.__f_MAX_PIN_LENGTH = v; LoginScreenPlugin.__f_MAX_PIN_LENGTH_done = true; }
  static __f_CUSTOM_LOGIN_SCREEN_FILE_done = false;
  static get CUSTOM_LOGIN_SCREEN_FILE() {
    if (!LoginScreenPlugin.__f_CUSTOM_LOGIN_SCREEN_FILE_done) { LoginScreenPlugin.__f_CUSTOM_LOGIN_SCREEN_FILE_done = true; LoginScreenPlugin.__f_CUSTOM_LOGIN_SCREEN_FILE = new File(RuneLite.RUNELITE_DIR, "login.png"); }
    return LoginScreenPlugin.__f_CUSTOM_LOGIN_SCREEN_FILE;
  }
  static set CUSTOM_LOGIN_SCREEN_FILE(v) { LoginScreenPlugin.__f_CUSTOM_LOGIN_SCREEN_FILE = v; LoginScreenPlugin.__f_CUSTOM_LOGIN_SCREEN_FILE_done = true; }
  static __f_LOGINSCREENS_done = false;
  static get LOGINSCREENS() {
    if (!LoginScreenPlugin.__f_LOGINSCREENS_done) { LoginScreenPlugin.__f_LOGINSCREENS_done = true; LoginScreenPlugin.__f_LOGINSCREENS = new File(RuneLite.CACHE_DIR, "loginscreens"); }
    return LoginScreenPlugin.__f_LOGINSCREENS;
  }
  static set LOGINSCREENS(v) { LoginScreenPlugin.__f_LOGINSCREENS = v; LoginScreenPlugin.__f_LOGINSCREENS_done = true; }
  client;
  clientThread;
  config;
  keyManager;
  okHttpClient;
  staticBase;
  usernameCache;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "LoginScreenConfig", anns: ["Inject"] },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
    okHttpClient: { type: "OkHttpClient", anns: ["Inject"], ctor: () => OkHttpClient },
    staticBase: { type: "HttpUrl", anns: ["Inject","Named(runelite.static.base)"], ctor: () => HttpUrl },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LoginScreenPlugin.__clinitDone) return;
    LoginScreenPlugin.__clinitDone = true;
  }

  startUp() {
    this.applyUsername();
    this.keyManager.registerKeyListener(this);
    this.clientThread.invoke(__mref(this, "overrideLoginScreen"));
  }

  shutDown() {
    if (this.config.syncUsername())
    {
      this.client.getPreferences().setRememberedUsername(this.usernameCache);
    }
    this.keyManager.unregisterKeyListener(this);
    this.clientThread.invoke(() => {
      this.restoreLoginScreen();
      this.client.setShouldRenderLoginScreenFire(true);
});
  }

  getConfig(configManager) {
    return configManager.getConfig((LoginScreenConfig).class);
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), "loginscreen"))
    {
      this.clientThread.invoke(__mref(this, "overrideLoginScreen"));
    }
  }

  onGameStateChanged(event) {
    if ((!this.config.syncUsername()))
    {
      return;
    }
    if ((event.getGameState() == GameState.LOGIN_SCREEN))
    {
      this.applyUsername();
    }
    else
    if ((event.getGameState() == GameState.LOGGED_IN))
    {
      let username = "";
      if ((this.client.getPreferences().getRememberedUsername() != null))
      {
        (username = this.client.getUsername());
      }
      if (__eq(this.config.username(), username))
      {
        return;
      }
      LoginScreenPlugin.log.debug("Saving username: {}", username);
      this.config.username(username);
    }
  }

  onProfileChanged(profileChanged) {
    this.applyUsername();
  }

  applyUsername() {
    if ((!this.config.syncUsername()))
    {
      return;
    }
    let gameState = this.client.getGameState();
    if ((gameState == GameState.LOGIN_SCREEN))
    {
      let username = this.config.username();
      if (Strings.isNullOrEmpty(username))
      {
        return;
      }
      if ((this.usernameCache == null))
      {
        (this.usernameCache = this.client.getPreferences().getRememberedUsername());
      }
      this.client.getPreferences().setRememberedUsername(username);
    }
  }

  isEnabledOnLoginScreen() {
    return true;
  }

  keyTyped(e) {
  }

  keyPressed(e) {
    if (((!this.config.pasteEnabled()) || ((this.client.getGameState() != GameState.LOGIN_SCREEN) && (this.client.getGameState() != GameState.LOGIN_SCREEN_AUTHENTICATOR))))
    {
      return;
    }
    let isModifierDown = ((OSType.getOSType() == OSType.MacOS) ? e.isMetaDown() : e.isControlDown());
    if (((e.getKeyCode() == KeyEvent.VK_V) && isModifierDown))
    {
      try {
        let data = Toolkit.getDefaultToolkit().getSystemClipboard().getData(DataFlavor.stringFlavor).toString().trim();
        switch (this.client.getLoginIndex()) {
          case 2:
          case 4:
        }
      }
      catch (__e)
      {
        LoginScreenPlugin.log.warn("failed to fetch clipboard data", ex);
      }
    }
  }

  keyReleased(e) {
  }

  overrideLoginScreen() {
    this.client.setShouldRenderLoginScreenFire(this.config.showLoginFire());
    let loginScreen = this.config.loginScreen();
    if ((loginScreen == LoginScreenOverride.OFF))
    {
      this.restoreLoginScreen();
      return;
    }
    if ((loginScreen == LoginScreenOverride.CUSTOM))
    {
      if (LoginScreenPlugin.CUSTOM_LOGIN_SCREEN_FILE.exists())
      {
        try {
          let image;
          {
            (image = ImageIO.read(LoginScreenPlugin.CUSTOM_LOGIN_SCREEN_FILE));
          }
          let pixels = ImageUtil.getImageSpritePixels(image, this.client);
          this.client.setLoginScreen(pixels);
        }
        catch (e)
        {
          LoginScreenPlugin.log.error("error loading custom login screen", e);
          this.restoreLoginScreen();
        }
      }
    }
    else
    {
      if ((loginScreen == LoginScreenOverride.RANDOM))
      {
        let filtered = Arrays.stream(LoginScreenOverride.values()).filter((screen) => (screen.getFileName() != null)).toArray(__mref(LoginScreenOverride, "new"));
        (loginScreen = filtered[new Random().nextInt(filtered.length)]);
      }
      this.fetchLoginScreenImage(loginScreen, (image) => this.clientThread.invoke(() => {
        let pixels = ImageUtil.getImageSpritePixels(image, this.client);
        this.client.setLoginScreen(pixels);
}));
    }
  }

  restoreLoginScreen() {
    this.client.setLoginScreen(null);
  }

  fetchLoginScreenImage(ls, imageConsumer) {
    let imagePath = new File(LoginScreenPlugin.LOGINSCREENS, ls.getFileName());
    try {
      if (imagePath.exists())
      {
        let hash = Files.asByteSource(imagePath).hash(Hashing.sha256()).toString();
        if (__eq(hash, ls.getHash()))
        {
          let image;
          {
            const in_ = Files.asByteSource(imagePath).openStream();
            try {
              {
                (image = ImageIO.read(in_));
              }
            }
            finally
            {
              in_.close();
            }
          }
          LoginScreenPlugin.log.debug("Using cached login screen {}", ls.getFileName());
          imageConsumer.accept(image);
          return;
        }
      }
    }
    catch (ex)
    {
      LoginScreenPlugin.log.debug(null, ex);
    }
    LoginScreenPlugin.log.info("Downloading login screen {}", ls.getFileName());
    let url = this.staticBase.newBuilder().addPathSegments(("loginscreens/" + ls.getFileName())).build();
    let request = new Request.Builder().url(url).build();
    this.okHttpClient.newCall(request).enqueue(new (class extends Callback { onResponse(call, response) {
      LoginScreenPlugin.LOGINSCREENS.mkdirs();
      {
        const response = response;
        const in_ = response.body().byteStream();
        try {
          Files.asByteSink(imagePath).writeFrom(in_);
        }
        finally
        {
          response.close();
          in_.close();
        }
      }
      let image;
      {
        const in_ = Files.asByteSource(imagePath).openStream();
        try {
          {
            (image = ImageIO.read(in_));
          }
        }
        finally
        {
          in_.close();
        }
      }
      imageConsumer.accept(image);
}
onFailure(call, e) {
      LoginScreenPlugin.log.error("unable to download login screen {}", ls, e);
}
 })());
  }

}

