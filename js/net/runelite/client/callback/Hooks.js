import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { RenderCallback } from './RenderCallback.js';
import { Dimension } from '../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../tools/runtime/java/awt/Graphics2D.js';
import { KeyEvent } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { PrintWriter } from '../../../../../tools/runtime/java/io/PrintWriter.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../tools/runtime/java/util/Objects.js';
import { Collectors } from '../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../api/Client.js';
import { MainBufferProvider } from '../../api/MainBufferProvider.js';
import { Player } from '../../api/Player.js';
import { Renderable } from '../../api/Renderable.js';
import { Skill } from '../../api/Skill.js';
import { WorldView } from '../../api/WorldView.js';
import { LocalPoint } from '../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../api/coords/WorldPoint.js';
import { BeforeRender } from '../../api/events/BeforeRender.js';
import { FakeXpDrop } from '../../api/events/FakeXpDrop.js';
import { GameTick } from '../../api/events/GameTick.js';
import { PostClientTick } from '../../api/events/PostClientTick.js';
import { ScriptCallbackEvent } from '../../api/events/ScriptCallbackEvent.js';
import { InterfaceID } from '../../api/gameval/InterfaceID.js';
import { Callbacks } from '../../api/hooks/Callbacks.js';
import { Widget } from '../../api/widgets/Widget.js';
import { WorldMap } from '../../api/worldmap/WorldMap.js';
import { WorldMapRenderer } from '../../api/worldmap/WorldMapRenderer.js';
import { Notifier } from '../Notifier.js';
import { RuneLiteProperties } from '../RuneLiteProperties.js';
import { RuntimeConfig } from '../RuntimeConfig.js';
import { TelemetryClient } from '../TelemetryClient.js';
import { ChatMessageManager } from '../chat/ChatMessageManager.js';
import { EventBus } from '../eventbus/EventBus.js';
import { ExternalPluginManager } from '../externalplugins/ExternalPluginManager.js';
import { KeyManager } from '../input/KeyManager.js';
import { MouseManager } from '../input/MouseManager.js';
import { PluginManager } from '../plugins/PluginManager.js';
import { Scheduler } from '../task/Scheduler.js';
import { ClientUI } from '../ui/ClientUI.js';
import { DrawManager } from '../ui/DrawManager.js';
import { OverlayLayer } from '../ui/overlay/OverlayLayer.js';
import { OverlayRenderer } from '../ui/overlay/OverlayRenderer.js';
import { InfoBoxManager } from '../ui/overlay/infobox/InfoBoxManager.js';
import { DeferredEventBus } from '../util/DeferredEventBus.js';
import { LinkBrowser } from '../util/LinkBrowser.js';
import { RSTimeUnit } from '../util/RSTimeUnit.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';
import { Thread } from '../../../../../tools/runtime/java/lang/Thread.js';
import { ClientThread } from './ClientThread.js';
import { RenderCallbackManager } from './RenderCallbackManager.js';

export class Hooks {
  static __f_CHECK_done = false;
  static get CHECK() {
    if (!Hooks.__f_CHECK_done) { Hooks.__f_CHECK_done = true; Hooks.__f_CHECK = RSTimeUnit.GAME_TICKS.getDuration().toNanos(); }
    return Hooks.__f_CHECK;
  }
  static set CHECK(v) { Hooks.__f_CHECK = v; Hooks.__f_CHECK_done = true; }
  static __f_GAME_TICK_done = false;
  static get GAME_TICK() {
    if (!Hooks.__f_GAME_TICK_done) { Hooks.__f_GAME_TICK_done = true; Hooks.__f_GAME_TICK = new GameTick(); }
    return Hooks.__f_GAME_TICK;
  }
  static set GAME_TICK(v) { Hooks.__f_GAME_TICK = v; Hooks.__f_GAME_TICK_done = true; }
  static __f_BEFORE_RENDER_done = false;
  static get BEFORE_RENDER() {
    if (!Hooks.__f_BEFORE_RENDER_done) { Hooks.__f_BEFORE_RENDER_done = true; Hooks.__f_BEFORE_RENDER = new BeforeRender(); }
    return Hooks.__f_BEFORE_RENDER;
  }
  static set BEFORE_RENDER(v) { Hooks.__f_BEFORE_RENDER = v; Hooks.__f_BEFORE_RENDER_done = true; }
  client;
  renderer;
  eventBus;
  deferredEventBus;
  scheduler;
  infoBoxManager;
  chatMessageManager;
  mouseManager;
  keyManager;
  clientThread;
  drawManager;
  notifier;
  clientUi;
  telemetryClient;
  runtimeConfig;
  developerMode;
  renderCallbackManager;
  pluginManager;
  lastStretchedDimensions;
  stretchedImage;
  stretchedGraphics;
  lastCheck;
  shouldProcessGameTick;
  static __f_lastMainBufferProvider;
  static get lastMainBufferProvider() {
    Hooks.__clinit();
    return Hooks.__f_lastMainBufferProvider;
  }
  static set lastMainBufferProvider(v) { Hooks.__clinit(); Hooks.__f_lastMainBufferProvider = v; }
  static __f_lastGraphics;
  static get lastGraphics() {
    Hooks.__clinit();
    return Hooks.__f_lastGraphics;
  }
  static set lastGraphics(v) { Hooks.__clinit(); Hooks.__f_lastGraphics = v; }
  nextError;
  rateLimitedError;
  errorBackoff = 1;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    telemetryClient: { type: "TelemetryClient", anns: ["Nullable"], ctor: () => TelemetryClient },
    runtimeConfig: { type: "RuntimeConfig", anns: ["Nullable"], ctor: () => RuntimeConfig },
  };

  static __ctorParams = {
    18: [{ type: "Client" }, { type: "OverlayRenderer", ctor: () => OverlayRenderer }, { type: "EventBus", ctor: () => EventBus }, { type: "DeferredEventBus", ctor: () => DeferredEventBus }, { type: "Scheduler", ctor: () => Scheduler }, { type: "InfoBoxManager", ctor: () => InfoBoxManager }, { type: "ChatMessageManager", ctor: () => ChatMessageManager }, { type: "MouseManager", ctor: () => MouseManager }, { type: "KeyManager", ctor: () => KeyManager }, { type: "ClientThread", ctor: () => ClientThread }, { type: "DrawManager", ctor: () => DrawManager }, { type: "Notifier", ctor: () => Notifier }, { type: "ClientUI", ctor: () => ClientUI }, { type: "TelemetryClient", ctor: () => TelemetryClient }, { type: "RuntimeConfig", ctor: () => RuntimeConfig }, { type: "boolean" }, { type: "RenderCallbackManager", ctor: () => RenderCallbackManager }, { type: "PluginManager", ctor: () => PluginManager }],
  };

  constructor(client, renderer, eventBus, deferredEventBus, scheduler, infoBoxManager, chatMessageManager, mouseManager, keyManager, clientThread, drawManager, notifier, clientUi, telemetryClient, runtimeConfig, developerMode, renderCallbackManager, pluginManager) {
    (this.client = client);
    (this.renderer = renderer);
    (this.eventBus = eventBus);
    (this.deferredEventBus = deferredEventBus);
    (this.scheduler = scheduler);
    (this.infoBoxManager = infoBoxManager);
    (this.chatMessageManager = chatMessageManager);
    (this.mouseManager = mouseManager);
    (this.keyManager = keyManager);
    (this.clientThread = clientThread);
    (this.drawManager = drawManager);
    (this.notifier = notifier);
    (this.clientUi = clientUi);
    (this.telemetryClient = telemetryClient);
    (this.runtimeConfig = runtimeConfig);
    (this.developerMode = developerMode);
    (this.renderCallbackManager = renderCallbackManager);
    (this.pluginManager = pluginManager);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Hooks.__clinitDone) return;
    Hooks.__clinitDone = true;
  }

  static getGraphics(mainBufferProvider) {
    Hooks.__clinit();
    if (((Hooks.lastGraphics == null) || (Hooks.lastMainBufferProvider != mainBufferProvider)))
    {
      if ((Hooks.lastGraphics != null))
      {
        Hooks.log.debug("Graphics reset!");
        Hooks.lastGraphics.dispose();
      }
      (Hooks.lastMainBufferProvider = mainBufferProvider);
      (Hooks.lastGraphics = mainBufferProvider.getImage().getGraphics());
    }
    return Hooks.lastGraphics;
  }

  post(event) {
    this.eventBus.post(event);
  }

  postDeferred(event) {
    this.deferredEventBus.post(event);
  }

  tick() {
    if (this.shouldProcessGameTick)
    {
      (this.shouldProcessGameTick = false);
      this.deferredEventBus.replay();
      this.eventBus.post(Hooks.GAME_TICK);
      let tick = this.client.getTickCount();
      this.client.setTickCount((tick + 1));
    }
    this.clientThread.invoke();
    let now = System.nanoTime();
    if (((now - this.lastCheck) < Hooks.CHECK))
    {
      return;
    }
    (this.lastCheck = now);
    try {
      this.scheduler.tick();
      this.infoBoxManager.cull();
      this.chatMessageManager.process();
      this.checkWorldMap();
    }
    catch (ex)
    {
      Hooks.log.error("error during main loop tasks", ex);
    }
  }

  tickEnd() {
    this.clientThread.invokeTickEnd();
    this.eventBus.post(new PostClientTick());
  }

  frame() {
    this.eventBus.post(Hooks.BEFORE_RENDER);
  }

  checkWorldMap() {
    let widget = this.client.getWidget(InterfaceID.Worldmap.MAP_CONTAINER);
    if ((widget != null))
    {
      return;
    }
    let worldMap = this.client.getWorldMap();
    if ((worldMap == null))
    {
      return;
    }
    let manager = worldMap.getWorldMapRenderer();
    if (((manager != null) && manager.isLoaded()))
    {
      Hooks.log.debug("World map was closed, reinitializing");
      worldMap.initializeWorldMap(worldMap.getWorldMapData());
    }
  }

  mousePressed(mouseEvent) {
    return this.mouseManager.processMousePressed(mouseEvent);
  }

  mouseReleased(mouseEvent) {
    return this.mouseManager.processMouseReleased(mouseEvent);
  }

  mouseClicked(mouseEvent) {
    return this.mouseManager.processMouseClicked(mouseEvent);
  }

  mouseEntered(mouseEvent) {
    return this.mouseManager.processMouseEntered(mouseEvent);
  }

  mouseExited(mouseEvent) {
    return this.mouseManager.processMouseExited(mouseEvent);
  }

  mouseDragged(mouseEvent) {
    return this.mouseManager.processMouseDragged(mouseEvent);
  }

  mouseMoved(mouseEvent) {
    return this.mouseManager.processMouseMoved(mouseEvent);
  }

  mouseWheelMoved(event) {
    return this.mouseManager.processMouseWheelMoved(event);
  }

  keyPressed(keyEvent) {
    this.keyManager.processKeyPressed(keyEvent);
  }

  keyReleased(keyEvent) {
    this.keyManager.processKeyReleased(keyEvent);
  }

  keyTyped(keyEvent) {
    this.keyManager.processKeyTyped(keyEvent);
  }

  draw(...__args) {
    if (__args.length === 4) {
      if (typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.draw$4(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[1] === 'boolean') return this.draw$2(...__args);
    }
  }

  draw$4(mainBufferProvider, graphics, x, y) {
    if ((graphics == null))
    {
      return;
    }
    let graphics2d = Hooks.getGraphics(mainBufferProvider);
    try {
      this.renderer.renderOverlayLayer(graphics2d, OverlayLayer.ALWAYS_ON_TOP);
    }
    catch (ex)
    {
      Hooks.log.error("Error during overlay rendering", ex);
    }
    this.notifier.processFlash(graphics2d);
    this.clientUi.paintOverlays(graphics2d);
    if (this.client.isGpu())
    {
      return;
    }
    let image = mainBufferProvider.getImage();
    let finalImage;
    if (this.client.isStretchedEnabled())
    {
      let gc = this.clientUi.getGraphicsConfiguration();
      let stretchedDimensions = this.client.getStretchedDimensions();
      let status = (-1);
      if ((((!__eq(stretchedDimensions, this.lastStretchedDimensions)) || (this.stretchedImage == null)) || ((status = this.stretchedImage.validate(gc)) != VolatileImage.IMAGE_OK)))
      {
        Hooks.log.debug("Volatile image non-OK status: {}", status);
        if ((this.stretchedGraphics != null))
        {
          this.stretchedGraphics.dispose();
        }
        if ((((!__eq(stretchedDimensions, this.lastStretchedDimensions)) || (this.stretchedImage == null)) || (status == VolatileImage.IMAGE_INCOMPATIBLE)))
        {
          if ((this.stretchedImage != null))
          {
            this.stretchedImage.flush();
          }
          (this.stretchedImage = gc.createCompatibleVolatileImage(stretchedDimensions.width, stretchedDimensions.height));
          (this.lastStretchedDimensions = stretchedDimensions);
        }
        (this.stretchedGraphics = this.stretchedImage.getGraphics());
      }
      this.stretchedGraphics.setRenderingHint(RenderingHints.KEY_INTERPOLATION, (this.client.isStretchedFast() ? RenderingHints.VALUE_INTERPOLATION_NEAREST_NEIGHBOR : RenderingHints.VALUE_INTERPOLATION_BILINEAR));
      this.stretchedGraphics.drawImage(image, 0, 0, stretchedDimensions.width, stretchedDimensions.height, null);
      (finalImage = this.stretchedImage);
    }
    else
    {
      if ((this.stretchedImage != null))
      {
        Hooks.log.debug("Releasing stretched volatile image");
        this.stretchedGraphics.dispose();
        this.stretchedImage.flush();
        (this.stretchedGraphics = null);
        (this.stretchedImage = null);
        (this.lastStretchedDimensions = null);
      }
      (finalImage = image);
    }
    graphics.drawImage(finalImage, 0, 0, this.client.getCanvas());
    this.drawManager.processDrawComplete(() => this.screenshot(finalImage));
  }

  draw$2(renderable, drawingUi) {
    try {
      return this.renderCallbackManager.addEntity(renderable, drawingUi);
    }
    catch (ex)
    {
      Hooks.log.error("exception from render callback", ex);
    }
    return true;
  }

  screenshot(src) {
    let transform = this.clientUi.getGraphicsConfiguration().getDefaultTransform();
    let swidth = src.getWidth(null);
    let sheight = src.getHeight(null);
    let twidth = ((((swidth * transform.getScaleX()) + 0.5)) | 0);
    let theight = ((((sheight * transform.getScaleY()) + 0.5)) | 0);
    let image = new BufferedImage(twidth, theight, BufferedImage.TYPE_INT_RGB);
    let graphics = image.getGraphics();
    graphics.setTransform(transform);
    graphics.drawImage(src, 0, 0, swidth, sheight, null);
    graphics.dispose();
    return image;
  }

  drawScene() {
    let bufferProvider = this.client.getBufferProvider();
    let graphics2d = Hooks.getGraphics(bufferProvider);
    try {
      this.renderer.renderOverlayLayer(graphics2d, OverlayLayer.ABOVE_SCENE);
    }
    catch (ex)
    {
      Hooks.log.error("Error during overlay rendering", ex);
    }
  }

  drawAboveOverheads() {
    let bufferProvider = this.client.getBufferProvider();
    let graphics2d = Hooks.getGraphics(bufferProvider);
    try {
      this.renderer.renderOverlayLayer(graphics2d, OverlayLayer.UNDER_WIDGETS);
    }
    catch (ex)
    {
      Hooks.log.error("Error during overlay rendering", ex);
    }
  }

  serverTick() {
    (this.shouldProcessGameTick = true);
  }

  drawInterface(interfaceId, widgetItems) {
    let bufferProvider = this.client.getBufferProvider();
    let graphics2d = Hooks.getGraphics(bufferProvider);
    try {
      this.renderer.renderAfterInterface(graphics2d, interfaceId, widgetItems);
    }
    catch (ex)
    {
      Hooks.log.error("Error during overlay rendering", ex);
    }
  }

  drawLayer(layer, widgetItems) {
    let bufferProvider = this.client.getBufferProvider();
    let graphics2d = Hooks.getGraphics(bufferProvider);
    try {
      this.renderer.renderAfterLayer(graphics2d, layer, widgetItems);
    }
    catch (ex)
    {
      Hooks.log.error("Error during overlay rendering", ex);
    }
  }

  onScriptCallbackEvent(scriptCallbackEvent) {
    if ((!__eq(scriptCallbackEvent.getEventName(), "fakeXpDrop")))
    {
      return;
    }
    let intStack = this.client.getIntStack();
    let intStackSize = this.client.getIntStackSize();
    let statId = intStack[(intStackSize - 2)];
    let xp = intStack[(intStackSize - 1)];
    let skill = Skill.values()[statId];
    let fakeXpDrop = new FakeXpDrop(skill, xp);
    this.eventBus.post(fakeXpDrop);
  }

  registerRenderableDrawListener(listener) {
    this.renderCallbackManager.register(listener);
  }

  unregisterRenderableDrawListener(listener) {
    this.renderCallbackManager.unregister(listener);
  }

  error(message, reason) {
    if ((this.telemetryClient == null))
    {
      return;
    }
    let now = System.currentTimeMillis();
    if ((now > this.nextError))
    {
      let sw = new StringWriter();
      sw.append(message);
      if ((reason != null))
      {
        sw.append(" - ").append(reason.toString()).append(10);
        {
          const pw = new PrintWriter(sw);
          try {
            reason.printStackTrace(pw);
          }
          finally
          {
            pw.close();
          }
        }
      }
      let coord = "unk";
      let player = this.client.getLocalPlayer();
      if ((player != null))
      {
        let lp = player.getLocalLocation();
        if (((lp.getWorldView() == WorldView.TOPLEVEL) || (this.client.getClientThread() == Thread.currentThread())))
        {
          let p = WorldPoint.fromLocalInstance(this.client, lp);
          (coord = String.format("%d_%d_%d_%d_%d", p.getPlane(), (Math.trunc(p.getX() / 64)), (Math.trunc(p.getY() / 64)), (p.getX() & 63), (p.getY() & 63)));
        }
      }
      this.telemetryClient.submitError("client error", sw.toString(), Collections.singletonMap("coord", coord));
      if (this.rateLimitedError)
      {
        (this.errorBackoff++);
        (this.rateLimitedError = false);
      }
      else
      {
        (this.errorBackoff = 1);
      }
      (this.nextError = (now + (10000 * this.errorBackoff)));
    }
    else
    {
      (this.rateLimitedError = true);
    }
  }

  openUrl(url) {
    LinkBrowser.browse(url);
  }

  isRuneLiteClientOutdated() {
    if (((this.runtimeConfig == null) || this.developerMode))
    {
      return false;
    }
    let outdatedClientVersions = this.runtimeConfig.getOutdatedClientVersions();
    if (((outdatedClientVersions != null) && outdatedClientVersions.contains(RuneLiteProperties.getVersion())))
    {
      Hooks.log.info("Client is outdated due to outdated client version: {}", RuneLiteProperties.getVersion());
      return true;
    }
    let outdatedPluginVersions = this.runtimeConfig.getOutdatedPluginVersions();
    if ((outdatedPluginVersions != null))
    {
      let plugins = this.pluginManager.getPlugins().stream().map((p) => ExternalPluginManager.getDisplayData(p.getClass())).filter(__mref(Objects, "nonNull")).collect(Collectors.toList());
      for (const outdatedPlugin of outdatedPluginVersions)
      {
        let i = outdatedPlugin.indexOf("==");
        let name;
        let ver;
        if ((i != (-1)))
        {
          (name = outdatedPlugin.substring(0, i));
          (ver = outdatedPlugin.substring((i + 2)));
        }
        else
        {
          (name = outdatedPlugin);
          (ver = null);
        }
        if (plugins.stream().filter((p) => __eq(p.getInternalName(), name)).filter((p) => ((ver == null) || __eq(p.getVersion(), ver))).findAny().isPresent())
        {
          Hooks.log.info("Client is outdated due to outdated plugin: {}", outdatedPlugin);
          return true;
        }
      }
    }
    return false;
  }

}


export class RenderableDrawListener extends RenderCallback {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RenderableDrawListener.__clinitDone) return;
    RenderableDrawListener.__clinitDone = true;
  }

  draw(renderable, ui) {
  }

  addEntity(renderable, ui) {
    return this.draw(renderable, ui);
  }

}

