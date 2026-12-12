import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ClientPanel } from './ClientPanel.js';
import { ColorScheme } from './ColorScheme.js';
import { ContainableFrame } from './ContainableFrame.js';
import { OSXFullScreenAdapter } from './OSXFullScreenAdapter.js';
import { FlatClientProperties } from '../../../../../tools/runtime/com/formdev/flatlaf/FlatClientProperties.js';
import { FlatNativeWindowBorder } from '../../../../../tools/runtime/com/formdev/flatlaf/ui/FlatNativeWindowBorder.js';
import { SystemInfo } from '../../../../../tools/runtime/com/formdev/flatlaf/util/SystemInfo.js';
import { Strings } from '../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Component } from '../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../tools/runtime/java/awt/Rectangle.js';
import { TrayIcon } from '../../../../../tools/runtime/java/awt/TrayIcon.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Duration } from '../../../../../tools/runtime/java/time/Duration.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { JDialog } from '../../../../../tools/runtime/javax/swing/JDialog.js';
import { JFrame } from '../../../../../tools/runtime/javax/swing/JFrame.js';
import { JPanel } from '../../../../../tools/runtime/javax/swing/JPanel.js';
import { Client } from '../../api/Client.js';
import { Constants } from '../../api/Constants.js';
import { GameState } from '../../api/GameState.js';
import { Player } from '../../api/Player.js';
import { GameStateChanged } from '../../api/events/GameStateChanged.js';
import { InterfaceID } from '../../api/gameval/InterfaceID.js';
import { Widget } from '../../api/widgets/Widget.js';
import { RuneLiteProperties } from '../RuneLiteProperties.js';
import { ClientThread } from '../callback/ClientThread.js';
import { ConfigManager } from '../config/ConfigManager.js';
import { ExpandResizeType } from '../config/ExpandResizeType.js';
import { RuneLiteConfig } from '../config/RuneLiteConfig.js';
import { WarningOnExit } from '../config/WarningOnExit.js';
import { EventBus } from '../eventbus/EventBus.js';
import { ClientShutdown } from '../events/ClientShutdown.js';
import { ConfigChanged } from '../events/ConfigChanged.js';
import { MouseAdapter } from '../input/MouseAdapter.js';
import { MouseListener } from '../input/MouseListener.js';
import { MouseManager } from '../input/MouseManager.js';
import { RuneLiteLAF } from './laf/RuneLiteLAF.js';
import { RuneLiteRootPaneUI } from './laf/RuneLiteRootPaneUI.js';
import { ImageUtil } from '../util/ImageUtil.js';
import { LinkBrowser } from '../util/LinkBrowser.js';
import { OSType } from '../util/OSType.js';
import { WinUtil } from '../util/WinUtil.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { InterruptedException } from '../../../../../tools/runtime/java/lang/InterruptedException.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';
import { Thread } from '../../../../../tools/runtime/java/lang/Thread.js';

export class ClientUI {
  static __f_CONFIG_GROUP_done = false;
  static get CONFIG_GROUP() {
    if (!ClientUI.__f_CONFIG_GROUP_done) { ClientUI.__f_CONFIG_GROUP_done = true; ClientUI.__f_CONFIG_GROUP = "runelite"; }
    return ClientUI.__f_CONFIG_GROUP;
  }
  static set CONFIG_GROUP(v) { ClientUI.__f_CONFIG_GROUP = v; ClientUI.__f_CONFIG_GROUP_done = true; }
  static __f_CONFIG_CLIENT_BOUNDS_done = false;
  static get CONFIG_CLIENT_BOUNDS() {
    if (!ClientUI.__f_CONFIG_CLIENT_BOUNDS_done) { ClientUI.__f_CONFIG_CLIENT_BOUNDS_done = true; ClientUI.__f_CONFIG_CLIENT_BOUNDS = "clientBounds"; }
    return ClientUI.__f_CONFIG_CLIENT_BOUNDS;
  }
  static set CONFIG_CLIENT_BOUNDS(v) { ClientUI.__f_CONFIG_CLIENT_BOUNDS = v; ClientUI.__f_CONFIG_CLIENT_BOUNDS_done = true; }
  static __f_CONFIG_CLIENT_MAXIMIZED_done = false;
  static get CONFIG_CLIENT_MAXIMIZED() {
    if (!ClientUI.__f_CONFIG_CLIENT_MAXIMIZED_done) { ClientUI.__f_CONFIG_CLIENT_MAXIMIZED_done = true; ClientUI.__f_CONFIG_CLIENT_MAXIMIZED = "clientMaximized"; }
    return ClientUI.__f_CONFIG_CLIENT_MAXIMIZED;
  }
  static set CONFIG_CLIENT_MAXIMIZED(v) { ClientUI.__f_CONFIG_CLIENT_MAXIMIZED = v; ClientUI.__f_CONFIG_CLIENT_MAXIMIZED_done = true; }
  static __f_ICON_128_done = false;
  static get ICON_128() {
    if (!ClientUI.__f_ICON_128_done) { ClientUI.__f_ICON_128_done = true; ClientUI.__f_ICON_128 = ImageUtil.loadImageResource((ClientUI).class, "runelite_128.png"); }
    return ClientUI.__f_ICON_128;
  }
  static set ICON_128(v) { ClientUI.__f_ICON_128 = v; ClientUI.__f_ICON_128_done = true; }
  static __f_ICON_16_done = false;
  static get ICON_16() {
    if (!ClientUI.__f_ICON_16_done) { ClientUI.__f_ICON_16_done = true; ClientUI.__f_ICON_16 = ImageUtil.loadImageResource((ClientUI).class, "runelite_16.png"); }
    return ClientUI.__f_ICON_16;
  }
  static set ICON_16(v) { ClientUI.__f_ICON_16 = v; ClientUI.__f_ICON_16_done = true; }
  config;
  mouseManager;
  client;
  configManager;
  clientThreadProvider;
  eventBus;
  safeMode;
  title;
  sidebar;
  trayIcon;
  sidebarButtonPosition = new Rectangle();
  sidebarOpenIcon;
  sidebarCloseIcon;
  toolbarPanel;
  withTitleBar;
  frame;
  content;
  clientPanel;
  lastClientSize;
  defaultCursor;
  sidebarSide = RuneLiteConfig.SidebarSide.RIGHT;
  lastNormalBounds;
  normalBoundsTimer;
  minMemoryLimit = 400;
  recommendedMemoryLimit = 512;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    trayIcon: { type: "TrayIcon", anns: ["Getter"], ctor: () => TrayIcon },
    minMemoryLimit: { type: "int", anns: ["Inject(optional=true)","Named(minMemoryLimit)","SuppressWarnings(PMD.ImmutableField)"] },
    recommendedMemoryLimit: { type: "int", anns: ["Inject(optional=true)","Named(recommendedMemoryLimit)","SuppressWarnings(PMD.ImmutableField)"] },
  };

  static __ctorParams = {
    10: [{ type: "RuneLiteConfig" }, { type: "MouseManager", ctor: () => MouseManager }, { type: "Client" }, { type: "ConfigManager", ctor: () => ConfigManager }, { type: "Provider" }, { type: "EventBus", ctor: () => EventBus }, { type: "boolean" }, { type: "String", ctor: () => String }, { type: "Provider" }, { type: "Provider" }],
  };

  constructor(config, mouseManager, client, configManager, clientThreadProvider, eventBus, safeMode, title, sidebar, toolbarPanel) {
    (this.config = config);
    (this.mouseManager = mouseManager);
    (this.client = client);
    (this.configManager = configManager);
    (this.clientThreadProvider = clientThreadProvider);
    (this.eventBus = eventBus);
    (this.safeMode = safeMode);
    (this.title = (title + (safeMode ? " (safe mode)" : "")));
    (this.sidebar = sidebar);
    (this.toolbarPanel = toolbarPanel);
    (this.normalBoundsTimer = new Timer(250, (_ev) => this.setLastNormalBounds()));
    this.normalBoundsTimer.setRepeats(false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClientUI.__clinitDone) return;
    ClientUI.__clinitDone = true;
  }

  onConfigChanged(event) {
    if ((!__eq(event.getGroup(), ClientUI.CONFIG_GROUP)))
    {
      return;
    }
    let key = event.getKey();
    switch (key) {
      case RuneLiteConfig.SIDEBAR_SIDE:
      case RuneLiteConfig.GAME_SIZE:
      case RuneLiteConfig.LOCK_WINDOW_SIZE:
      case RuneLiteConfig.CONTAIN_IN_SCREEN:
      case RuneLiteConfig.REMEMBER_SCREEN_BOUNDS:
      case RuneLiteConfig.WINDOW_OPACITY:
      case RuneLiteConfig.GAME_ALWAYS_ON_TOP:
      case RuneLiteConfig.USERNAME_IN_TITLE:
    }
  }

  onGameStateChanged(event) {
    if (((event.getGameState() != GameState.LOGGED_IN) || (!this.config.usernameInTitle())))
    {
      return;
    }
    let client = this.client;
    let clientThread = this.clientThreadProvider.get_();
    clientThread.invokeLater(() => {
      if ((client.getGameState() != GameState.LOGGED_IN))
      {
        return true;
      }
      let player = client.getLocalPlayer();
      if ((player == null))
      {
        return false;
      }
      let name = player.getName();
      if (Strings.isNullOrEmpty(name))
      {
        return false;
      }
      this.frame.setTitle(((this.title + " - ") + name));
      return true;
});
  }

  init() {
    SwingUtilities.invokeAndWait(() => {
      ClientUI.setupDefaults();
      RuneLiteLAF.setup();
      (this.frame = new ContainableFrame());
      if ((OSType.getOSType() == OSType.MacOS))
      {
        OSXFullScreenAdapter.install(this.frame);
      }
      let client = this.client;
      let frameTitle = this.title;
      if (((client.getLauncherDisplayName() != null) && this.config.usernameInTitle()))
      {
        (frameTitle += (" - " + client.getLauncherDisplayName()));
      }
      this.frame.setTitle(frameTitle);
      this.frame.setIconImages(Arrays.asList(ClientUI.ICON_128, ClientUI.ICON_16));
      this.frame.setLocationRelativeTo(this.frame.getOwner());
      this.frame.setResizable(true);
      this.frame.setDefaultCloseOperation(JFrame.DO_NOTHING_ON_CLOSE);
      if ((OSType.getOSType() == OSType.MacOS))
      {
        Desktop.getDesktop().setQuitStrategy(QuitStrategy.CLOSE_ALL_WINDOWS);
      }
      this.frame.addWindowListener(new (class extends WindowAdapter { windowClosing(event) {
        let result = JOptionPane.OK_OPTION;
        if (this.showWarningOnExit())
        {
          try {
            (result = JOptionPane.showConfirmDialog(this.frame, "Are you sure you want to exit?", "Exit", JOptionPane.OK_CANCEL_OPTION, JOptionPane.QUESTION_MESSAGE));
          }
          catch (e)
          {
            ClientUI.log.warn("Unexpected exception occurred while check for confirm required", e);
          }
        }
        if ((result == JOptionPane.OK_OPTION))
        {
          this.shutdownClient();
        }
  }
   })());
      this.frame.addComponentListener(new (class extends ComponentAdapter { componentResized(e) {
        this.windowBoundsChanged();
  }
  componentMoved(e) {
        this.windowBoundsChanged();
  }
   })());
      (this.content = new JPanel());
      this.content.setLayout(new Layout());
      (this.clientPanel = new ClientPanel(this.client));
      this.content.add(this.clientPanel);
      this.content.add(this.sidebar.get_());
      this.frame.setContentPane(this.content);
      let mouseListener = new (class extends MouseAdapter { mousePressed(mouseEvent) {
        if ((SwingUtilities.isLeftMouseButton(mouseEvent) && this.sidebarButtonPosition.contains(mouseEvent.getPoint())))
        {
          SwingUtilities.invokeLater(__mref(this.sidebar.get_(), "toggleSidebar"));
          mouseEvent.consume();
        }
        return mouseEvent;
  }
   })();
      this.mouseManager.registerMouseListener(mouseListener);
      (this.withTitleBar = this.config.enableCustomChrome());
      this.toolbarPanel.get_().setInSidebar((!this.withTitleBar));
      if (this.withTitleBar)
      {
        let menuBar = new JMenuBar();
        menuBar.add(Box.createGlue());
        menuBar.add(this.toolbarPanel.get_());
        this.frame.setJMenuBar(menuBar);
        let rp = this.frame.getRootPane();
        if (FlatNativeWindowBorder.isSupported())
        {
          rp.putClientProperty(FlatClientProperties.USE_WINDOW_DECORATIONS, true);
        }
        else
        if (((OSType.getOSType() == OSType.MacOS) && SystemInfo.isMacFullWindowContentSupported))
        {
          rp.putClientProperty("apple.awt.fullWindowContent", true);
          rp.putClientProperty("apple.awt.transparentTitleBar", true);
          if ((Runtime.version().feature() >= 17))
          {
            rp.putClientProperty("apple.awt.windowTitleVisible", false);
            rp.putClientProperty(RuneLiteRootPaneUI.PROP_RUNELITE_TITLEBAR, true);
            rp.putClientProperty(FlatClientProperties.TITLE_BAR_SHOW_CLOSE, false);
            rp.putClientProperty(FlatClientProperties.TITLE_BAR_SHOW_MAXIMIZE, false);
            rp.putClientProperty(FlatClientProperties.TITLE_BAR_SHOW_ICONIFFY, false);
            rp.putClientProperty(FlatClientProperties.TITLE_BAR_SHOW_ICON, false);
          }
          menuBar.setBorder(new EmptyBorder(3, 70, 3, 10));
        }
        else
        {
          if ((OSType.getOSType() == OSType.Linux))
          {
            JDialog.setDefaultLookAndFeelDecorated(true);
            JFrame.setDefaultLookAndFeelDecorated(true);
          }
          this.frame.setUndecorated(true);
          rp.setWindowDecorationStyle(JRootPane.FRAME);
        }
        this.frame.addWindowStateListener((_ev) => this.applyCustomChromeBorder());
        this.applyCustomChromeBorder();
      }
      else
      {
        (this.sidebarOpenIcon = ImageUtil.loadImageResource((ClientUI).class, "open_rs.png"));
        (this.sidebarCloseIcon = ImageUtil.flipImage(this.sidebarOpenIcon, true, false));
      }
      this.updateFrameConfig(false);
      this.sidebar.get_().init(this.withTitleBar);
      this.updateSidebar();
});
  }

  applyCustomChromeBorder() {
    this.content.setBorder((((this.frame.getExtendedState() & Frame.MAXIMIZED_BOTH) == Frame.MAXIMIZED_BOTH) ? null : new MatteBorder(4, 4, 4, 4, ColorScheme.DARKER_GRAY_COLOR)));
  }

  updateSidebar() {
    (this.sidebarSide = this.config.sidebarSide());
    this.sidebar.get_().setSide(this.sidebarSide);
  }

  show() {
    this.logGraphicsEnvironment();
    SwingUtilities.invokeLater(() => {
      this.frame.pack();
      if (this.config.enableTrayIcon())
      {
        (this.trayIcon = ClientUI.createTrayIcon(ClientUI.ICON_16, this.title, this.frame));
      }
      let appliedSize = false;
      if ((this.config.rememberScreenBounds() && (!this.safeMode)))
      {
        (appliedSize = this.restoreClientBoundsConfig());
        if (appliedSize)
        {
          let insets = this.frame.getInsets();
          let clientBounds = this.frame.getBounds();
          (clientBounds = new Rectangle((clientBounds.x + insets.left), (clientBounds.y + insets.top), (clientBounds.width - (insets.left + insets.right)), (clientBounds.height - (insets.top + insets.bottom))));
          let gc = this.findDisplayFromBounds(clientBounds);
          if ((gc == null))
          {
            ClientUI.log.info("Reset client position. Client bounds: {}x{}x{}x{}", clientBounds.x, clientBounds.y, clientBounds.width, clientBounds.height);
            this.frame.setLocationRelativeTo(this.frame.getOwner());
          }
        }
        if ((this.configManager.getConfiguration(ClientUI.CONFIG_GROUP, ClientUI.CONFIG_CLIENT_MAXIMIZED) != null))
        {
          this.frame.setExtendedState(JFrame.MAXIMIZED_BOTH);
          this.applyCustomChromeBorder();
        }
      }
      if ((!appliedSize))
      {
        this.applyGameSize(true);
        this.frame.setLocationRelativeTo(this.frame.getOwner());
      }
      this.frame.setVisible(true);
      this.frame.setResizable((!this.config.lockWindowSize()));
      this.frame.toFront();
      this.requestFocus();
      ClientUI.log.debug("Showing frame {}", this.frame);
      this.frame.revalidateMinimumSize();
      this.frame.updateContainsInScreen();
});
    let maxMemory = (((Math.trunc((Math.trunc(Runtime.getRuntime().maxMemory() / 1024)) / 1024))) | 0);
    if ((maxMemory < this.minMemoryLimit))
    {
      SwingUtilities.invokeLater(() => {
        let ep = new JEditorPane("text/html", (((((((("Your Java memory limit is " + maxMemory) + "mb, which is lower than the recommended ") + this.recommendedMemoryLimit) + "mb.<br>") + "This can cause instability, and it is recommended you remove or increase this limit.<br>") + "Join <a href=\"") + RuneLiteProperties.getDiscordInvite()) + "\">Discord</a> for assistance."));
        ep.addHyperlinkListener((e) => {
          if (__eq(e.getEventType(), HyperlinkEvent.EventType.ACTIVATED))
          {
            LinkBrowser.browse(e.getURL().toString());
          }
  });
        ep.setEditable(false);
        ep.setOpaque(false);
        JOptionPane.showMessageDialog(this.frame, ep, "Max memory limit low", JOptionPane.WARNING_MESSAGE);
});
    }
  }

  logGraphicsEnvironment() {
    let graphicsEnvironment = GraphicsEnvironment.getLocalGraphicsEnvironment();
    for (const graphicsDevice of graphicsEnvironment.getScreenDevices())
    {
      let configuration = graphicsDevice.getDefaultConfiguration();
      ClientUI.log.debug("Graphics device {}: bounds {} transform: {}", graphicsDevice, configuration.getBounds(), configuration.getDefaultTransform());
    }
  }

  findDisplayFromBounds(bounds) {
    let gds = GraphicsEnvironment.getLocalGraphicsEnvironment().getScreenDevices();
    for (const gd of gds)
    {
      let gc = gd.getDefaultConfiguration();
      let displayBounds = gc.getBounds();
      if (displayBounds.contains(bounds))
      {
        return gc;
      }
    }
    return null;
  }

  showWarningOnExit() {
    if ((this.config.warningOnExit() == WarningOnExit.ALWAYS))
    {
      return true;
    }
    if ((this.config.warningOnExit() == WarningOnExit.LOGGED_IN))
    {
      return (this.client.getGameState() != GameState.LOGIN_SCREEN);
    }
    return false;
  }

  shutdownClient() {
    this.saveClientBoundsConfig();
    let csev = new ClientShutdown();
    this.eventBus.post(csev);
    new Thread(() => {
      csev.waitForAllConsumers(Duration.ofSeconds(10));
      this.client.stopNow();
      try {
        Thread.sleep(1000);
      }
      catch (ignored)
      {
      }
      System.exit(0);
}, "RuneLite Shutdown").start();
  }

  paint(graphics) {
    SwingUtilities.isEventDispatchThread();
    this.frame.paint(graphics);
  }

  getWidth() {
    return this.frame.getWidth();
  }

  getHeight() {
    return this.frame.getHeight();
  }

  isFocused() {
    return this.frame.isFocused();
  }

  requestFocus() {
    switch (OSType.getOSType()) {
      case (typeof MacOS === 'undefined' ? null : MacOS):
      default:
    }
    this.giveClientFocus();
  }

  forceFocus() {
    switch (OSType.getOSType()) {
      case (typeof MacOS === 'undefined' ? null : MacOS):
      case (typeof Windows === 'undefined' ? null : Windows):
      default:
    }
    this.giveClientFocus();
  }

  flashTaskbar() {
    if ((!Taskbar.isTaskbarSupported()))
    {
      ClientUI.log.debug("Taskbar is not supported on this platform");
      return;
    }
    let taskbar = Taskbar.getTaskbar();
    if (taskbar.isSupported(Taskbar.Feature.USER_ATTENTION_WINDOW))
    {
      taskbar.requestWindowUserAttention(this.frame);
    }
    else
    {
      ClientUI.log.debug("USER_ATTENTION_WINDOW is not supported");
    }
  }

  getCurrentCursor() {
    return this.content.getCursor();
  }

  getDefaultCursor() {
    return ((this.defaultCursor != null) ? this.defaultCursor : Cursor.getDefaultCursor());
  }

  setCursor(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof BufferedImage && typeof __args[1] === 'string') return this.setCursor$2(...__args);
    }
    if (__args.length === 1) {
      return this.setCursor$1(...__args);
    }
  }

  setCursor$2(image, name) {
    if ((this.content == null))
    {
      return;
    }
    let hotspot = new Point(0, 0);
    let cursorAwt = Toolkit.getDefaultToolkit().createCustomCursor(image, hotspot, name);
    (this.defaultCursor = cursorAwt);
    this.setCursor(cursorAwt);
  }

  setCursor$1(cursor) {
    this.content.setCursor(cursor);
  }

  resetCursor() {
    if ((this.content == null))
    {
      return;
    }
    (this.defaultCursor = null);
    this.content.setCursor(Cursor.getDefaultCursor());
  }

  getCanvasOffset() {
    let canvas = this.client.getCanvas();
    if ((canvas != null))
    {
      return SwingUtilities.convertPoint(canvas, 0, 0, this.frame);
    }
    return new Point(0, 0);
  }

  getInsets() {
    return this.frame.getInsets();
  }

  paintOverlays(graphics) {
    if (this.withTitleBar)
    {
      return;
    }
    let client = this.client;
    let x = ((client.getRealDimensions().width - this.sidebarOpenIcon.getWidth()) - 5);
    let logoutButton = client.getWidget(InterfaceID.ToplevelPreEoc.STONE10);
    let y = ((((logoutButton != null) && (!logoutButton.isHidden())) && (logoutButton.getParent() != null)) ? (logoutButton.getHeight() + logoutButton.getRelativeY()) : 5);
    let image = (this.sidebar.get_().isVisible() ? this.sidebarCloseIcon : this.sidebarOpenIcon);
    let sidebarButtonRange = new Rectangle((x - 15), 0, (image.getWidth() + 25), client.getRealDimensions().height);
    let mousePosition = new Point((client.getMouseCanvasPosition().getX() + client.getViewportXOffset()), (client.getMouseCanvasPosition().getY() + client.getViewportYOffset()));
    if (sidebarButtonRange.contains(mousePosition.getX(), mousePosition.getY()))
    {
      graphics.drawImage(image, x, y, null);
    }
    this.sidebarButtonPosition.setBounds(x, y, image.getWidth(), image.getHeight());
  }

  getGraphicsConfiguration() {
    return this.frame.getGraphicsConfiguration();
  }

  giveClientFocus() {
    let c = this.client.getCanvas();
    if ((c != null))
    {
      c.requestFocusInWindow();
    }
    else
    {
      this.client.requestFocusInWindow();
    }
  }

  updateFrameConfig(updateResizable) {
    if ((this.frame == null))
    {
      return;
    }
    if (((this.frame.getGraphicsConfiguration().getDevice().getFullScreenWindow() == null) && (!this.safeMode)))
    {
      this.frame.setOpacity((this.config.windowOpacity() / 100));
    }
    if (this.config.usernameInTitle())
    {
      let client = this.client;
      let player = client.getLocalPlayer();
      let playerName = null;
      if (((player != null) && (player.getName() != null)))
      {
        (playerName = player.getName());
      }
      else
      if ((client.getLauncherDisplayName() != null))
      {
        (playerName = client.getLauncherDisplayName());
      }
      if ((playerName != null))
      {
        this.frame.setTitle(((this.title + " - ") + playerName));
      }
    }
    else
    {
      this.frame.setTitle(this.title);
    }
    if (this.frame.isAlwaysOnTopSupported())
    {
      this.frame.setAlwaysOnTop(this.config.gameAlwaysOnTop());
    }
    if (updateResizable)
    {
      this.frame.setResizable((!this.config.lockWindowSize()));
    }
    this.frame.setContainedInScreen(this.config.containInScreen());
    this.frame.updateContainsInScreen();
    if ((!this.config.rememberScreenBounds()))
    {
      this.configManager.unsetConfiguration(ClientUI.CONFIG_GROUP, ClientUI.CONFIG_CLIENT_MAXIMIZED);
      this.configManager.unsetConfiguration(ClientUI.CONFIG_GROUP, ClientUI.CONFIG_CLIENT_BOUNDS);
    }
    this.applyGameSize(false);
  }

  applyGameSize(force) {
    if ((this.client == null))
    {
      return;
    }
    let width = Math.max(Math.min(this.config.gameSize().width, 7680), Constants.GAME_FIXED_WIDTH);
    let height = Math.max(Math.min(this.config.gameSize().height, 2160), Constants.GAME_FIXED_HEIGHT);
    let size = new Dimension(width, height);
    if ((force || (!__eq(size, this.lastClientSize))))
    {
      (this.lastClientSize = size);
      this.content.getLayout().forceClientSize(width, height);
    }
  }

  windowBoundsChanged() {
    this.normalBoundsTimer.stop();
    if (((this.frame.getExtendedState() & JFrame.MAXIMIZED_BOTH) == 0))
    {
      this.normalBoundsTimer.start();
    }
  }

  setLastNormalBounds() {
    if (((this.frame.getExtendedState() & JFrame.MAXIMIZED_BOTH) == 0))
    {
      let insets = this.frame.getInsets();
      let mode;
      let size;
      if ((this.config.automaticResizeType() == ExpandResizeType.KEEP_GAME_SIZE))
      {
        (mode = 103);
        (size = this.clientPanel.getSize());
      }
      else
      {
        (mode = 99);
        (size = this.frame.getSize());
        (size.width -= (insets.left + insets.right));
        (size.height -= (insets.top + insets.bottom));
      }
      let point = this.frame.getLocation();
      (point.x += insets.left);
      (point.y += insets.top);
      (this.lastNormalBounds = ((((((((point.x + ":") + point.y) + ":") + size.width) + ":") + size.height) + ":") + mode));
    }
  }

  saveClientBoundsConfig() {
    if ((this.lastNormalBounds != null))
    {
      this.configManager.setConfiguration(ClientUI.CONFIG_GROUP, ClientUI.CONFIG_CLIENT_BOUNDS, this.lastNormalBounds);
    }
    if (((this.frame.getExtendedState() & JFrame.MAXIMIZED_BOTH) != 0))
    {
      this.configManager.setConfiguration(ClientUI.CONFIG_GROUP, ClientUI.CONFIG_CLIENT_MAXIMIZED, true);
    }
    else
    {
      this.configManager.unsetConfiguration(ClientUI.CONFIG_GROUP, ClientUI.CONFIG_CLIENT_MAXIMIZED);
    }
  }

  restoreClientBoundsConfig() {
    let str = this.configManager.getConfiguration(ClientUI.CONFIG_GROUP, ClientUI.CONFIG_CLIENT_BOUNDS);
    if ((str == null))
    {
      return false;
    }
    try {
      let splitStr = str.split(":");
      let x = Integer.parseInt(splitStr[0]);
      let y = Integer.parseInt(splitStr[1]);
      let width = Integer.parseInt(splitStr[2]);
      let height = Integer.parseInt(splitStr[3]);
      let mode = null;
      if ((splitStr.length > 4))
      {
        (mode = splitStr[4]);
      }
      let insets = this.frame.getInsets();
      if ((mode != null))
      {
        (x -= insets.left);
        (y -= insets.top);
      }
      this.frame.setLocation(x, y);
      if (__eq("g", mode))
      {
        this.content.getLayout().forceClientSize(width, height);
      }
      else
      {
        this.frame.setSize(((width + insets.left) + insets.right), ((height + insets.top) + insets.bottom));
      }
      return true;
    }
    catch (ignored)
    {
      return false;
    }
  }

  static setupDefaults() {
    ClientUI.__clinit();
    let tooltipManager = ToolTipManager.sharedInstance();
    tooltipManager.setLightWeightPopupEnabled(false);
    tooltipManager.setInitialDelay(300);
    tooltipManager.setDismissDelay(10000);
    JPopupMenu.setDefaultLightWeightPopupEnabled(false);
    System.setProperty("sun.awt.noerasebackground", "true");
  }

  static createTrayIcon(icon, title, frame) {
    ClientUI.__clinit();
    if ((!SystemTray.isSupported()))
    {
      return null;
    }
    let systemTray = SystemTray.getSystemTray();
    let trayIcon = new TrayIcon(icon, title);
    trayIcon.setImageAutoSize(true);
    try {
      systemTray.add(trayIcon);
    }
    catch (ex)
    {
      ClientUI.log.debug("Unable to add system tray icon", ex);
      return trayIcon;
    }
    trayIcon.addMouseListener(new (class extends java.awt.event.MouseAdapter { mouseClicked(e) {
      if (((OSType.getOSType() == OSType.MacOS) && (!frame.isFocused())))
      {
        frame.setVisible(false);
        Desktop.getDesktop().requestForeground(true);
      }
      frame.setVisible(true);
      frame.setState(Frame.NORMAL);
}
 })());
    return trayIcon;
  }

}


export class Layout {
  prevState = 0;
  previousContentWidth = 0;
  doingLayout;

  static __clinitDone = false;
  static __clinit() {
    if (Layout.__clinitDone) return;
    Layout.__clinitDone = true;
  }

  addLayoutComponent(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && __args[1] instanceof Component) return this.addLayoutComponent$2(...__args);
      if (__args[0] instanceof Component) return this.addLayoutComponent$2(...__args);
    }
  }

  addLayoutComponent$2(name, comp) {
  }

  addLayoutComponent$2(comp, constraints) {
  }

  removeLayoutComponent(comp) {
  }

  preferredLayoutSize(content) {
    {
      return this.size(content, __mref(Component, "getPreferredSize"));
    }
  }

  minimumLayoutSize(content) {
    {
      return this.size(content, (c) => {
        if ((c == content.getComponent(1)))
        {
          return new Dimension(c.getPreferredSize().width, c.getMinimumSize().height);
        }
        return c.getMinimumSize();
});
    }
  }

  forceClientSize(width, height) {
    let client = content.getComponent(0);
    client.setSize(width, height);
    let insets = content.getInsets();
    content.setSize(content.getWidth(), ((height + insets.top) + insets.bottom));
    this.layout(content, true);
  }

  layoutContainer(content) {
    this.layout(content, false);
  }

  layout(content, forceSizingClient) {
    let changed = (this.prevState ^ frame.getExtendedState());
    (this.prevState = frame.getExtendedState());
    let insets = content.getInsets();
    let insetWidth = (insets.left + insets.right);
    let insetHeight = (insets.top + insets.bottom);
    let client = content.getComponent(0);
    let sidebar = content.getComponent(1);
    log.trace("starting layout  - content={} client={} sidebar={} frame={} prevContent={}", content.getWidth(), client.getWidth(), sidebar.getWidth(), frame.getWidth(), this.previousContentWidth);
    let innerHeight = Math.max((content.getHeight() - insetHeight), Math.max(client.getMinimumSize().height, sidebar.getMinimumSize().height));
    {
      sidebar.setSize(sidebar.getWidth(), innerHeight);
    }
    let minimumSize = this.minimumLayoutSize(content);
    let contentWidth = (Math.max(minimumSize.width, content.getWidth()) - insetWidth);
    if ((this.previousContentWidth <= 0))
    {
      (this.previousContentWidth = contentWidth);
    }
    let clientMinWidth = client.getMinimumSize().width;
    let clientWidth = Math.max(client.getWidth(), clientMinWidth);
    let sidebarWidth = (sidebar.isVisible() ? sidebar.getPreferredSize().width : 0);
    let keepGameSize = (((frame.getExtendedState() & Frame.MAXIMIZED_HORIZ) == 0) && ((config.automaticResizeType() == ExpandResizeType.KEEP_GAME_SIZE) || forceSizingClient));
    if (keepGameSize)
    {
      (clientWidth = Math.max(clientMinWidth, (((clientWidth + content.getWidth()) - insetWidth) - this.previousContentWidth)));
    }
    else
    {
      (clientWidth = Math.max(clientMinWidth, (contentWidth - sidebarWidth)));
    }
    let width = (clientWidth + sidebarWidth);
    content.setSize((width + insetWidth), (innerHeight + insetHeight));
    content.setPreferredSize(content.getSize());
    (this.previousContentWidth = width);
    if ((sidebarSide == RuneLiteConfig.SidebarSide.LEFT))
    {
      sidebar.setBounds(insets.left, insets.top, sidebarWidth, innerHeight);
      client.setBounds((insets.left + sidebarWidth), insets.top, clientWidth, innerHeight);
    }
    else
    {
      client.setBounds(insets.left, insets.top, clientWidth, innerHeight);
      sidebar.setBounds((insets.left + clientWidth), insets.top, sidebarWidth, innerHeight);
    }
    let oldBounds = frame.getBounds();
    frame.revalidateMinimumSize();
    if ((((OSType.getOSType() != OSType.Windows) || ((changed & Frame.MAXIMIZED_BOTH) == 0)) && (!__eq(frame.getPreferredSize(), oldBounds.getSize()))))
    {
      frame.containedSetSize(frame.getPreferredSize(), oldBounds, (sidebarSide == RuneLiteConfig.SidebarSide.LEFT));
      if ((!this.doingLayout))
      {
        try {
          (this.doingLayout = true);
          frame.validate();
        }
        finally
        {
          (this.doingLayout = false);
        }
      }
    }
    log.trace("finishing layout - content={} client={} sidebar={} frame={}", content.getWidth(), client.getWidth(), sidebar.getWidth(), frame.getWidth());
  }

  size(content, sizer) {
    let out = new Dimension(0, 0);
    for (let i = 0; (i < content.getComponentCount()); (i++))
    {
      let child = content.getComponent(i);
      if (child.isVisible())
      {
        let dim = sizer.apply(child);
        (out.width += dim.width);
        (out.height = Math.max(out.height, dim.height));
      }
    }
    let is = content.getInsets();
    (out.width += (is.left + is.right));
    (out.height += (is.top + is.bottom));
    return out;
  }

  maximumLayoutSize(content) {
    return this.size(content, __mref(Component, "getMaximumSize"));
  }

  getLayoutAlignmentX(target) {
    return 0;
  }

  getLayoutAlignmentY(target) {
    return 0;
  }

  invalidateLayout(target) {
  }

}

