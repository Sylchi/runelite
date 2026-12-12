import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { RuneLite } from './RuneLite.js';
import { RuneLiteProperties } from './RuneLiteProperties.js';
import { Strings } from '../../../../tools/runtime/com/google/common/base/Strings.js';
import { Escaper } from '../../../../tools/runtime/com/google/common/escape/Escaper.js';
import { Escapers } from '../../../../tools/runtime/com/google/common/escape/Escapers.js';
import { Color } from '../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../tools/runtime/java/awt/Rectangle.js';
import { TrayIcon } from '../../../../tools/runtime/java/awt/TrayIcon.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../tools/runtime/java/io/InputStream.js';
import { Files } from '../../../../tools/runtime/java/nio/file/Files.js';
import { Path } from '../../../../tools/runtime/java/nio/file/Path.js';
import { Instant } from '../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../api/ChatMessageType.js';
import { Client } from '../api/Client.js';
import { Constants } from '../api/Constants.js';
import { GameState } from '../api/GameState.js';
import { Player } from '../api/Player.js';
import { AudioPlayer } from './audio/AudioPlayer.js';
import { ChatColorType } from './chat/ChatColorType.js';
import { ChatMessageBuilder } from './chat/ChatMessageBuilder.js';
import { ChatMessageManager } from './chat/ChatMessageManager.js';
import { QueuedMessage } from './chat/QueuedMessage.js';
import { FlashNotification } from './config/FlashNotification.js';
import { Notification } from './config/Notification.js';
import { RuneLiteConfig } from './config/RuneLiteConfig.js';
import { EventBus } from './eventbus/EventBus.js';
import { NotificationFired } from './events/NotificationFired.js';
import { ClientUI } from './ui/ClientUI.js';
import { OSType } from './util/OSType.js';
import { Exception } from '../../../../tools/runtime/java/lang/Exception.js';
import { Math } from '../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class Notifier {
  static __f_DOUBLE_QUOTE_done = false;
  static get DOUBLE_QUOTE() {
    if (!Notifier.__f_DOUBLE_QUOTE_done) { Notifier.__f_DOUBLE_QUOTE_done = true; Notifier.__f_DOUBLE_QUOTE = "\""; }
    return Notifier.__f_DOUBLE_QUOTE;
  }
  static set DOUBLE_QUOTE(v) { Notifier.__f_DOUBLE_QUOTE = v; Notifier.__f_DOUBLE_QUOTE_done = true; }
  static __f_SHELL_ESCAPE_done = false;
  static get SHELL_ESCAPE() {
    if (!Notifier.__f_SHELL_ESCAPE_done) { Notifier.__f_SHELL_ESCAPE_done = true; Notifier.__f_SHELL_ESCAPE = Escapers.builder().addEscape(34, "'").build(); }
    return Notifier.__f_SHELL_ESCAPE;
  }
  static set SHELL_ESCAPE(v) { Notifier.__f_SHELL_ESCAPE = v; Notifier.__f_SHELL_ESCAPE_done = true; }
  static __f_MINIMUM_FLASH_DURATION_MILLIS_done = false;
  static get MINIMUM_FLASH_DURATION_MILLIS() {
    if (!Notifier.__f_MINIMUM_FLASH_DURATION_MILLIS_done) { Notifier.__f_MINIMUM_FLASH_DURATION_MILLIS_done = true; Notifier.__f_MINIMUM_FLASH_DURATION_MILLIS = 2000; }
    return Notifier.__f_MINIMUM_FLASH_DURATION_MILLIS;
  }
  static set MINIMUM_FLASH_DURATION_MILLIS(v) { Notifier.__f_MINIMUM_FLASH_DURATION_MILLIS = v; Notifier.__f_MINIMUM_FLASH_DURATION_MILLIS_done = true; }
  static __f_MINIMUM_FLASH_DURATION_TICKS_done = false;
  static get MINIMUM_FLASH_DURATION_TICKS() {
    if (!Notifier.__f_MINIMUM_FLASH_DURATION_TICKS_done) { Notifier.__f_MINIMUM_FLASH_DURATION_TICKS_done = true; Notifier.__f_MINIMUM_FLASH_DURATION_TICKS = (Math.trunc(Notifier.MINIMUM_FLASH_DURATION_MILLIS / Constants.CLIENT_TICK_LENGTH)); }
    return Notifier.__f_MINIMUM_FLASH_DURATION_TICKS;
  }
  static set MINIMUM_FLASH_DURATION_TICKS(v) { Notifier.__f_MINIMUM_FLASH_DURATION_TICKS = v; Notifier.__f_MINIMUM_FLASH_DURATION_TICKS_done = true; }
  static __f_NOTIFICATION_FILE_done = false;
  static get NOTIFICATION_FILE() {
    if (!Notifier.__f_NOTIFICATION_FILE_done) { Notifier.__f_NOTIFICATION_FILE_done = true; Notifier.__f_NOTIFICATION_FILE = new File(RuneLite.RUNELITE_DIR, "notification.wav"); }
    return Notifier.__f_NOTIFICATION_FILE;
  }
  static set NOTIFICATION_FILE(v) { Notifier.__f_NOTIFICATION_FILE = v; Notifier.__f_NOTIFICATION_FILE_done = true; }
  static __f_NOTIFICATIONS_DIR_done = false;
  static get NOTIFICATIONS_DIR() {
    if (!Notifier.__f_NOTIFICATIONS_DIR_done) { Notifier.__f_NOTIFICATIONS_DIR_done = true; Notifier.__f_NOTIFICATIONS_DIR = RuneLite.NOTIFICATIONS_DIR; }
    return Notifier.__f_NOTIFICATIONS_DIR;
  }
  static set NOTIFICATIONS_DIR(v) { Notifier.__f_NOTIFICATIONS_DIR = v; Notifier.__f_NOTIFICATIONS_DIR_done = true; }
  client;
  runeLiteConfig;
  clientUI;
  executorService;
  chatMessageManager;
  eventBus;
  audioPlayer;
  appName;
  notifyIconPath;
  terminalNotifierAvailable;
  flashStart;
  flashNotification;
  flashColor;
  mouseLastPressedMillis;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    8: [{ type: "ClientUI", ctor: () => ClientUI }, { type: "Client" }, { type: "RuneLiteConfig" }, { type: "ScheduledExecutorService" }, { type: "ChatMessageManager", ctor: () => ChatMessageManager }, { type: "EventBus", ctor: () => EventBus }, { type: "AudioPlayer", ctor: () => AudioPlayer }, { type: "String", ctor: () => String }],
  };

  constructor(clientUI, client, runeliteConfig, executorService, chatMessageManager, eventBus, audioPlayer, appName) {
    (this.client = client);
    (this.clientUI = clientUI);
    (this.runeLiteConfig = runeliteConfig);
    (this.executorService = executorService);
    (this.chatMessageManager = chatMessageManager);
    (this.eventBus = eventBus);
    (this.audioPlayer = audioPlayer);
    (this.appName = appName);
    (this.notifyIconPath = RuneLite.RUNELITE_DIR.toPath().resolve("icon.png"));
    if (((!Strings.isNullOrEmpty(RuneLiteProperties.getLauncherVersion())) && (OSType.getOSType() == OSType.MacOS)))
    {
      executorService.execute(() => (this.terminalNotifierAvailable = this.isTerminalNotifierAvailable()));
    }
    this.storeIcon();
    Notifier.NOTIFICATIONS_DIR.mkdirs();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Notifier.__clinitDone) return;
    Notifier.__clinitDone = true;
  }

  defaultNotification(trayMessageType) {
    return new Notification(true, true, true, this.runeLiteConfig.enableTrayNotifications(), trayMessageType, this.runeLiteConfig.notificationRequestFocus(), this.runeLiteConfig.notificationSound(), null, this.runeLiteConfig.notificationVolume(), this.runeLiteConfig.notificationTimeout(), this.runeLiteConfig.enableGameMessageNotification(), this.runeLiteConfig.flashNotification(), this.runeLiteConfig.notificationFlashColor(), this.runeLiteConfig.sendNotificationsWhenFocused());
  }

  notify(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.notify$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string') return this.notify$2(...__args);
      if (__args[0] instanceof Notification && typeof __args[1] === 'string') return this.notify$2(...__args);
    }
  }

  notify$1(message) {
    let notif = this.defaultNotification(TrayIcon.MessageType.NONE);
    this.notify(notif, message);
  }

  notify$2(message, type) {
    let notif = this.defaultNotification(type);
    this.notify(notif, message);
  }

  notify$2(notification, message) {
    if ((!notification.isEnabled()))
    {
      return;
    }
    if (((!notification.isOverride()) || (!notification.isInitialized())))
    {
      (notification = this.defaultNotification(notification.getTrayIconType()));
    }
    notification.isInitialized();
    Notifier.log.debug("{}", message);
    this.eventBus.post(new NotificationFired(notification, message, notification.getTrayIconType()));
    if (((!notification.isSendWhenFocused()) && this.clientUI.isFocused()))
    {
      return;
    }
    switch (notification.getRequestFocus()) {
      case (typeof REQUEST === 'undefined' ? null : REQUEST):
      case (typeof TASKBAR === 'undefined' ? null : TASKBAR):
      case (typeof FORCE === 'undefined' ? null : FORCE):
    }
    if (notification.isTray())
    {
      this.sendNotification(notification, this.buildTitle(), message);
    }
    switch (notification.getSound()) {
      case (typeof NATIVE === 'undefined' ? null : NATIVE):
      case (typeof CUSTOM === 'undefined' ? null : CUSTOM):
    }
    if ((notification.isGameMessage() && (this.client.getGameState() == GameState.LOGGED_IN)))
    {
      let formattedMessage = new ChatMessageBuilder().append(ChatColorType.HIGHLIGHT).append(message).build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).name(this.appName).runeLiteFormattedMessage(formattedMessage).build());
    }
    if ((notification.getFlash() != FlashNotification.DISABLED))
    {
      (this.flashNotification = notification.getFlash());
      (this.flashColor = notification.getFlashColor());
      (this.flashStart = Instant.now());
      (this.mouseLastPressedMillis = this.client.getMouseLastPressedMillis());
    }
  }

  buildTitle() {
    let player = this.client.getLocalPlayer();
    if ((player == null))
    {
      return this.appName;
    }
    let name = player.getName();
    if (Strings.isNullOrEmpty(name))
    {
      return this.appName;
    }
    return ((this.appName + " - ") + name);
  }

  processFlash(graphics) {
    if ((((((this.flashStart == null) || (this.flashNotification == null)) || (this.flashColor == null)) || (this.client.getGameState() != GameState.LOGGED_IN)) || (this.flashNotification == FlashNotification.DISABLED)))
    {
      (this.flashStart = null);
      (this.flashNotification = null);
      (this.flashColor = null);
      return;
    }
    if (Instant.now().minusMillis(Notifier.MINIMUM_FLASH_DURATION_MILLIS).isAfter(this.flashStart))
    {
      switch (this.flashNotification) {
        case (typeof FLASH_TWO_SECONDS === 'undefined' ? null : FLASH_TWO_SECONDS):
        case (typeof SOLID_TWO_SECONDS === 'undefined' ? null : SOLID_TWO_SECONDS):
        case (typeof SOLID_UNTIL_CANCELLED === 'undefined' ? null : SOLID_UNTIL_CANCELLED):
        case (typeof FLASH_UNTIL_CANCELLED === 'undefined' ? null : FLASH_UNTIL_CANCELLED):
      }
    }
    if ((((this.client.getGameCycle() % 40) >= 20) && ((this.flashNotification == FlashNotification.FLASH_TWO_SECONDS) || (this.flashNotification == FlashNotification.FLASH_UNTIL_CANCELLED))))
    {
      return;
    }
    let color = graphics.getColor();
    graphics.setColor(this.flashColor);
    graphics.fill(new Rectangle(this.client.getCanvas().getSize()));
    graphics.setColor(color);
  }

  sendNotification(notification, title, message) {
    switch (OSType.getOSType()) {
      case (typeof Linux === 'undefined' ? null : Linux):
      case (typeof MacOS === 'undefined' ? null : MacOS):
      default:
    }
  }

  sendTrayNotification(notification, title, message) {
    if ((this.clientUI.getTrayIcon() != null))
    {
      this.clientUI.getTrayIcon().displayMessage(title, message, notification.getTrayIconType());
    }
  }

  sendLinuxNotification(notification, title, message) {
    let commands = new ArrayList();
    commands.add("notify-send");
    commands.add(title);
    commands.add(message);
    commands.add("-a");
    commands.add(Notifier.SHELL_ESCAPE.escape(this.appName));
    commands.add("-i");
    commands.add(Notifier.SHELL_ESCAPE.escape(this.notifyIconPath.toAbsolutePath().toString()));
    commands.add("-u");
    commands.add(Notifier.toUrgency(notification.getTrayIconType()));
    if ((notification.getTimeout() > 0))
    {
      commands.add("-t");
      commands.add(String.valueOf(notification.getTimeout()));
    }
    this.executorService.submit(() => {
      try {
        let notificationProcess = Notifier.sendCommand(commands);
        let exited = notificationProcess.waitFor(500, TimeUnit.MILLISECONDS);
        if ((exited && (notificationProcess.exitValue() == 0)))
        {
          return;
        }
      }
      catch (__e)
      {
        Notifier.log.debug("error sending notification", ex);
      }
      this.sendTrayNotification(notification, title, message);
});
  }

  sendMacNotification(title, message) {
    let commands = new ArrayList();
    if (this.terminalNotifierAvailable)
    {
      Collections.addAll(commands, "sh", "-lc", "\"$@\"", "--", "terminal-notifier", "-title", title, "-message", message, "-group", "net.runelite.launcher", "-sender", "net.runelite.launcher");
    }
    else
    {
      commands.add("osascript");
      commands.add("-e");
      let script = ((((((("display notification " + Notifier.DOUBLE_QUOTE) + Notifier.SHELL_ESCAPE.escape(message)) + Notifier.DOUBLE_QUOTE) + " with title ") + Notifier.DOUBLE_QUOTE) + Notifier.SHELL_ESCAPE.escape(title)) + Notifier.DOUBLE_QUOTE);
      commands.add(script);
    }
    try {
      Notifier.sendCommand(commands);
    }
    catch (ex)
    {
      Notifier.log.warn("error sending notification", ex);
    }
  }

  static sendCommand(commands) {
    Notifier.__clinit();
    return new ProcessBuilder(commands).redirectErrorStream(true).start();
  }

  storeIcon() {
    if (((OSType.getOSType() == OSType.Linux) && (!Files.exists(this.notifyIconPath))))
    {
      {
        const stream = (Notifier).class.getResourceAsStream("/net/runelite/client/ui/runelite_128.png");
        try {
          Files.copy(stream, this.notifyIconPath);
        }
        catch (ex)
        {
          Notifier.log.warn(null, ex);
        }
        finally
        {
          stream.close();
        }
      }
    }
  }

  isTerminalNotifierAvailable() {
    try {
      let exec = Runtime.getRuntime().exec(["sh", "-lc", "terminal-notifier -help"]);
      if ((!exec.waitFor(2, TimeUnit.SECONDS)))
      {
        return false;
      }
      return (exec.exitValue() == 0);
    }
    catch (__e)
    {
      return false;
    }
  }

  static toUrgency(type) {
    Notifier.__clinit();
    switch (type) {
      case (typeof WARNING === 'undefined' ? null : WARNING):
      case (typeof ERROR === 'undefined' ? null : ERROR):
      default:
    }
  }

  tryPlayCustomSound(notification) {
    let volume = (Math.trunc(notification.getVolume() / 100));
    let gainDB = (Math.log10(volume) * 20);
    try {
      if ((notification.getSoundName() != null))
      {
        this.audioPlayer.play(new File(Notifier.NOTIFICATIONS_DIR, notification.getSoundName()), gainDB);
      }
      else
      if (Notifier.NOTIFICATION_FILE.exists())
      {
        this.audioPlayer.play(Notifier.NOTIFICATION_FILE, gainDB);
      }
      else
      {
        this.audioPlayer.play((Notifier).class, "notification.wav", gainDB);
      }
    }
    catch (e)
    {
      Notifier.log.warn("Unable to play notification sound", e);
    }
  }

}

