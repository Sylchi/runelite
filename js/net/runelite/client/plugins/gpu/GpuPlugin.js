import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GLBuffer } from './GLBuffer.js';
import { GpuFloatBuffer } from './GpuFloatBuffer.js';
import { GpuPluginConfig } from './GpuPluginConfig.js';
import { Mat4 } from './Mat4.js';
import { ModelUploader } from './ModelUploader.js';
import { SceneUploader } from './SceneUploader.js';
import { Shader } from './Shader.js';
import { TextureManager } from './TextureManager.js';
import { VAO } from './VAO.js';
import { VAOList } from './VAO.js';
import { VBO } from './VBO.js';
import { Zone } from './Zone.js';
import { Ints } from '../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ByteBuffer } from '../../../../../../tools/runtime/java/nio/ByteBuffer.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { BufferProvider } from '../../../api/BufferProvider.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { FloatProjection } from '../../../api/FloatProjection.js';
import { GameObject } from '../../../api/GameObject.js';
import { GameState } from '../../../api/GameState.js';
import { Model } from '../../../api/Model.js';
import { Perspective } from '../../../api/Perspective.js';
import { Projection } from '../../../api/Projection.js';
import { Renderable } from '../../../api/Renderable.js';
import { Scene } from '../../../api/Scene.js';
import { TextureProvider } from '../../../api/TextureProvider.js';
import { TileObject } from '../../../api/TileObject.js';
import { WorldEntity } from '../../../api/WorldEntity.js';
import { WorldView } from '../../../api/WorldView.js';
import { CommandExecuted } from '../../../api/events/CommandExecuted.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { PostClientTick } from '../../../api/events/PostClientTick.js';
import { DrawCallbacks } from '../../../api/hooks/DrawCallbacks.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { RenderCallbackManager } from '../../callback/RenderCallbackManager.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';
import { PluginInstantiationException } from '../PluginInstantiationException.js';
import { PluginManager } from '../PluginManager.js';
import { AntiAliasingMode } from './config/AntiAliasingMode.js';
import { UIScalingMode } from './config/UIScalingMode.js';
import { Template } from './template/Template.js';
import { ClientUI } from '../../ui/ClientUI.js';
import { DrawManager } from '../../ui/DrawManager.js';
import { Exception } from '../../../../../../tools/runtime/java/lang/Exception.js';
import { Float } from '../../../../../../tools/runtime/java/lang/Float.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { InterruptedException } from '../../../../../../tools/runtime/java/lang/InterruptedException.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';
import { RegionManager } from './RegionManager.js';

export class GpuPlugin extends Plugin {
  static __f_MAX_DISTANCE_done = false;
  static get MAX_DISTANCE() {
    if (!GpuPlugin.__f_MAX_DISTANCE_done) { GpuPlugin.__f_MAX_DISTANCE_done = true; GpuPlugin.__f_MAX_DISTANCE = 184; }
    return GpuPlugin.__f_MAX_DISTANCE;
  }
  static set MAX_DISTANCE(v) { GpuPlugin.__f_MAX_DISTANCE = v; GpuPlugin.__f_MAX_DISTANCE_done = true; }
  static __f_MAX_FOG_DEPTH_done = false;
  static get MAX_FOG_DEPTH() {
    if (!GpuPlugin.__f_MAX_FOG_DEPTH_done) { GpuPlugin.__f_MAX_FOG_DEPTH_done = true; GpuPlugin.__f_MAX_FOG_DEPTH = 100; }
    return GpuPlugin.__f_MAX_FOG_DEPTH;
  }
  static set MAX_FOG_DEPTH(v) { GpuPlugin.__f_MAX_FOG_DEPTH = v; GpuPlugin.__f_MAX_FOG_DEPTH_done = true; }
  static __f_SCENE_OFFSET_done = false;
  static get SCENE_OFFSET() {
    if (!GpuPlugin.__f_SCENE_OFFSET_done) { GpuPlugin.__f_SCENE_OFFSET_done = true; GpuPlugin.__f_SCENE_OFFSET = (Math.trunc((Constants.EXTENDED_SCENE_SIZE - Constants.SCENE_SIZE) / 2)); }
    return GpuPlugin.__f_SCENE_OFFSET;
  }
  static set SCENE_OFFSET(v) { GpuPlugin.__f_SCENE_OFFSET = v; GpuPlugin.__f_SCENE_OFFSET_done = true; }
  static __f_UNIFORM_BUFFER_SIZE_done = false;
  static get UNIFORM_BUFFER_SIZE() {
    if (!GpuPlugin.__f_UNIFORM_BUFFER_SIZE_done) { GpuPlugin.__f_UNIFORM_BUFFER_SIZE_done = true; GpuPlugin.__f_UNIFORM_BUFFER_SIZE = (5 * Float.BYTES); }
    return GpuPlugin.__f_UNIFORM_BUFFER_SIZE;
  }
  static set UNIFORM_BUFFER_SIZE(v) { GpuPlugin.__f_UNIFORM_BUFFER_SIZE = v; GpuPlugin.__f_UNIFORM_BUFFER_SIZE_done = true; }
  static __f_NUM_ZONES_done = false;
  static get NUM_ZONES() {
    if (!GpuPlugin.__f_NUM_ZONES_done) { GpuPlugin.__f_NUM_ZONES_done = true; GpuPlugin.__f_NUM_ZONES = (Constants.EXTENDED_SCENE_SIZE >> 3); }
    return GpuPlugin.__f_NUM_ZONES;
  }
  static set NUM_ZONES(v) { GpuPlugin.__f_NUM_ZONES = v; GpuPlugin.__f_NUM_ZONES_done = true; }
  static __f_MAX_WORLDVIEWS_done = false;
  static get MAX_WORLDVIEWS() {
    if (!GpuPlugin.__f_MAX_WORLDVIEWS_done) { GpuPlugin.__f_MAX_WORLDVIEWS_done = true; GpuPlugin.__f_MAX_WORLDVIEWS = 4096; }
    return GpuPlugin.__f_MAX_WORLDVIEWS;
  }
  static set MAX_WORLDVIEWS(v) { GpuPlugin.__f_MAX_WORLDVIEWS = v; GpuPlugin.__f_MAX_WORLDVIEWS_done = true; }
  client;
  clientUI;
  clientThread;
  config;
  textureManager;
  regionManager;
  drawManager;
  pluginManager;
  renderCallbackManager;
  canvas;
  awtContext;
  debugCallback;
  lwjglInitted = false;
  glCapabilities;
  static __f_PROGRAM_done = false;
  static get PROGRAM() {
    if (!GpuPlugin.__f_PROGRAM_done) { GpuPlugin.__f_PROGRAM_done = true; GpuPlugin.__f_PROGRAM = new Shader().add(GL_VERTEX_SHADER, "vert.glsl").add(GL_FRAGMENT_SHADER, "frag.glsl"); }
    return GpuPlugin.__f_PROGRAM;
  }
  static set PROGRAM(v) { GpuPlugin.__f_PROGRAM = v; GpuPlugin.__f_PROGRAM_done = true; }
  static __f_UI_PROGRAM_done = false;
  static get UI_PROGRAM() {
    if (!GpuPlugin.__f_UI_PROGRAM_done) { GpuPlugin.__f_UI_PROGRAM_done = true; GpuPlugin.__f_UI_PROGRAM = new Shader().add(GL_VERTEX_SHADER, "vertui.glsl").add(GL_FRAGMENT_SHADER, "fragui.glsl"); }
    return GpuPlugin.__f_UI_PROGRAM;
  }
  static set UI_PROGRAM(v) { GpuPlugin.__f_UI_PROGRAM = v; GpuPlugin.__f_UI_PROGRAM_done = true; }
  static __f_glProgram_done = false;
  static get glProgram() {
    if (!GpuPlugin.__f_glProgram_done) { GpuPlugin.__f_glProgram_done = true; GpuPlugin.__f_glProgram = 0; }
    return GpuPlugin.__f_glProgram;
  }
  static set glProgram(v) { GpuPlugin.__f_glProgram = v; GpuPlugin.__f_glProgram_done = true; }
  glUiProgram = 0;
  interfaceTexture = 0;
  interfacePbo = 0;
  vaoUiHandle = 0;
  vboUiHandle = 0;
  fboScene = 0;
  sceneFboValid;
  rboColorBuffer = 0;
  rboDepthBuffer = 0;
  textureArrayId = 0;
  glUniformBuffer = new GLBuffer("uniform buffer");
  lastCanvasWidth = 0;
  lastCanvasHeight = 0;
  lastStretchedCanvasWidth = 0;
  lastStretchedCanvasHeight = 0;
  lastAntiAliasingMode;
  lastAnisotropicFilteringLevel = (-1);
  uniformBuffer;
  cameraYaw = 0;
  cameraYaw = 0;
  rts;
  clientUploader;
  clientUploader;
  root;
  subs;
  nextZones;
  nextRoofChanges;
  uniUseFog = 0;
  uniFogColor = 0;
  uniFogDepth = 0;
  uniDrawDistance = 0;
  uniExpandedMapLoadingChunks = 0;
  uniSmoothBanding = 0;
  uniWorldProj = 0;
  static __f_uniEntityProj_done = false;
  static get uniEntityProj() {
    if (!GpuPlugin.__f_uniEntityProj_done) { GpuPlugin.__f_uniEntityProj_done = true; GpuPlugin.__f_uniEntityProj = 0; }
    return GpuPlugin.__f_uniEntityProj;
  }
  static set uniEntityProj(v) { GpuPlugin.__f_uniEntityProj = v; GpuPlugin.__f_uniEntityProj_done = true; }
  static __f_uniEntityTint_done = false;
  static get uniEntityTint() {
    if (!GpuPlugin.__f_uniEntityTint_done) { GpuPlugin.__f_uniEntityTint_done = true; GpuPlugin.__f_uniEntityTint = 0; }
    return GpuPlugin.__f_uniEntityTint;
  }
  static set uniEntityTint(v) { GpuPlugin.__f_uniEntityTint = v; GpuPlugin.__f_uniEntityTint_done = true; }
  uniBrightness = 0;
  uniTex = 0;
  uniTexSourceDimensions = 0;
  uniTexTargetDimensions = 0;
  uniUiAlphaOverlay = 0;
  uniTextures = 0;
  uniTextureAnimations = 0;
  uniBlockMain = 0;
  uniTextureLightMode = 0;
  uniTick = 0;
  uniColorblindIntensity = 0;
  uniUiColorblindIntensity = 0;
  static __f_uniBase_done = false;
  static get uniBase() {
    if (!GpuPlugin.__f_uniBase_done) { GpuPlugin.__f_uniBase_done = true; GpuPlugin.__f_uniBase = 0; }
    return GpuPlugin.__f_uniBase;
  }
  static set uniBase(v) { GpuPlugin.__f_uniBase = v; GpuPlugin.__f_uniBase_done = true; }
  static __f_IDENTITY_done = false;
  static get IDENTITY() {
    if (!GpuPlugin.__f_IDENTITY_done) { GpuPlugin.__f_IDENTITY_done = true; GpuPlugin.__f_IDENTITY = Mat4.identity(); }
    return GpuPlugin.__f_IDENTITY;
  }
  static set IDENTITY(v) { GpuPlugin.__f_IDENTITY = v; GpuPlugin.__f_IDENTITY_done = true; }
  static __f_ALPHA_ZSORT_CLOSE_done = false;
  static get ALPHA_ZSORT_CLOSE() {
    if (!GpuPlugin.__f_ALPHA_ZSORT_CLOSE_done) { GpuPlugin.__f_ALPHA_ZSORT_CLOSE_done = true; GpuPlugin.__f_ALPHA_ZSORT_CLOSE = 2048; }
    return GpuPlugin.__f_ALPHA_ZSORT_CLOSE;
  }
  static set ALPHA_ZSORT_CLOSE(v) { GpuPlugin.__f_ALPHA_ZSORT_CLOSE = v; GpuPlugin.__f_ALPHA_ZSORT_CLOSE_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientUI: { type: "ClientUI", anns: ["Inject"], ctor: () => ClientUI },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "GpuPluginConfig", anns: ["Inject"] },
    textureManager: { type: "TextureManager", anns: ["Inject"], ctor: () => TextureManager },
    regionManager: { type: "RegionManager", anns: ["Inject"], ctor: () => RegionManager },
    drawManager: { type: "DrawManager", anns: ["Inject"], ctor: () => DrawManager },
    pluginManager: { type: "PluginManager", anns: ["Inject"], ctor: () => PluginManager },
    renderCallbackManager: { type: "RenderCallbackManager", anns: ["Inject"], ctor: () => RenderCallbackManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (GpuPlugin.__clinitDone) return;
    GpuPlugin.__clinitDone = true;
  }

  context(...__args) {
    if (__args.length === 1) {
      return this.context$1(...__args);
      return this.context$1(...__args);
    }
  }

  context$1(scene) {
    let wvid = scene.getWorldViewId();
    if ((wvid == WorldView.TOPLEVEL))
    {
      return this.root;
    }
    return this.subs[wvid];
  }

  context$1(wv) {
    let wvid = wv.getId();
    if ((wvid == WorldView.TOPLEVEL))
    {
      return this.root;
    }
    return this.subs[wvid];
  }

  startUp() {
    (this.root = new SceneContext(GpuPlugin.NUM_ZONES, GpuPlugin.NUM_ZONES));
    (this.subs = new Array(GpuPlugin.MAX_WORLDVIEWS));
    let numThreads = this.config.numThreads();
    (this.rts = new Array((numThreads + 1)));
    for (let i = 0; (i < this.rts.length); (i++))
    {
      let rt = (this.rts[i] = new RenderThread());
      (rt.modelUploader = new ModelUploader());
    }
    (this.clientUploader = new SceneUploader(this.renderCallbackManager));
    (mapUploader = new SceneUploader(this.renderCallbackManager));
    this.clientThread.invoke(() => {
      try {
        (this.fboScene = (-1));
        (this.lastAnisotropicFilteringLevel = (-1));
        AWTContext.loadNatives();
        (this.canvas = this.client.getCanvas());
        {
          if ((!this.canvas.isValid()))
          {
            return false;
          }
          (this.awtContext = new AWTContext(this.canvas));
          this.awtContext.configurePixelFormat(0, 0, 0);
        }
        this.awtContext.createGLContext();
        this.canvas.setIgnoreRepaint(true);
        Configuration.SHARED_LIBRARY_EXTRACT_DIRECTORY.set_("lwjgl-rl");
        (this.glCapabilities = GL.createCapabilities());
        GpuPlugin.log.info("Using device: {}", glGetString(GL_RENDERER));
        GpuPlugin.log.info("Using driver: {}", glGetString(GL_VERSION));
        if ((!this.glCapabilities.OpenGL33))
        {
          throw new RuntimeException("OpenGL 3.3 is required but not available");
        }
        (this.lwjglInitted = true);
        this.checkGLErrors();
        if ((GpuPlugin.log.isDebugEnabled() && (this.glCapabilities.glDebugMessageControl != 0)))
        {
          (this.debugCallback = GLUtil.setupDebugMessageCallback());
          if ((this.debugCallback != null))
          {
            glDebugMessageControl(GL_DEBUG_SOURCE_API, GL_DEBUG_TYPE_OTHER, GL_DONT_CARE, 131185, false);
            glDebugMessageControl(GL_DEBUG_SOURCE_API, GL_DEBUG_TYPE_PERFORMANCE, GL_DONT_CARE, 131154, false);
          }
        }
        this.setupSyncMode();
        this.initBuffers();
        this.initVao();
        this.initProgram();
        this.initInterfaceTexture();
        if (this.glCapabilities.OpenGL45)
        {
          glClipControl(GL_LOWER_LEFT, GL_ZERO_TO_ONE);
        }
        this.client.setDrawCallbacks(this);
        this.setupGpuFlags();
        this.client.setExpandedMapLoading(this.config.expandedMapLoadingZones());
        this.client.resizeCanvas();
        (this.lastCanvasWidth = (this.lastCanvasHeight = (-1)));
        (this.lastStretchedCanvasWidth = (this.lastStretchedCanvasHeight = (-1)));
        (this.lastAntiAliasingMode = null);
        (this.textureArrayId = (-1));
        if ((this.client.getGameState() == GameState.LOGGED_IN))
        {
          this.startupWorldLoad();
        }
        this.checkGLErrors();
      }
      catch (e)
      {
        GpuPlugin.log.error("Error starting GPU plugin", e);
        SwingUtilities.invokeLater(() => {
          try {
            this.pluginManager.setPluginEnabled(this, false);
            this.pluginManager.stopPlugin(this);
          }
          catch (ex)
          {
            GpuPlugin.log.error("error stopping plugin", ex);
          }
  });
        this.shutDown();
      }
      return true;
});
  }

  setupGpuFlags() {
    let cpus = Runtime.getRuntime().availableProcessors();
    let threads = Math.min((cpus - 1), this.config.numThreads());
    GpuPlugin.log.debug("Using {} render threads", threads);
    this.client.setGpuFlags((((DrawCallbacks.GPU | (this.config.removeVertexSnapping() ? DrawCallbacks.NO_VERTEX_SNAPPING : 0)) | DrawCallbacks.ZBUF) | DrawCallbacks.RENDER_THREADS(threads)));
  }

  startupWorldLoad() {
    let root = this.client.getTopLevelWorldView();
    let scene = root.getScene();
    this.loadScene(root, scene);
    this.swapScene(scene);
    for (const subEntity of root.worldEntities())
    {
      let sub = subEntity.getWorldView();
      GpuPlugin.log.debug("WorldView loading: {}", sub.getId());
      this.loadSubScene(sub, sub.getScene());
      this.swapSub(sub.getScene());
    }
  }

  shutDown() {
    this.clientThread.invoke(() => {
      this.client.setGpuFlags(0);
      this.client.setDrawCallbacks(null);
      this.client.setUnlockedFps(false);
      this.client.setExpandedMapLoading(0);
      if (this.lwjglInitted)
      {
        if ((this.textureArrayId != (-1)))
        {
          this.textureManager.freeTextureArray(this.textureArrayId);
          (this.textureArrayId = (-1));
        }
        this.root.free();
        this.shutdownInterfaceTexture();
        this.shutdownProgram();
        this.shutdownVao();
        this.shutdownBuffers();
        this.shutdownFbo();
      }
      if ((this.awtContext != null))
      {
        this.awtContext.destroy();
        (this.awtContext = null);
      }
      if ((this.debugCallback != null))
      {
        this.debugCallback.free();
        (this.debugCallback = null);
      }
      (this.glCapabilities = null);
      this.client.resizeCanvas();
});
  }

  provideConfig(configManager) {
    return configManager.getConfig((GpuPluginConfig).class);
  }

  onConfigChanged(configChanged) {
    if (__eq(configChanged.getGroup(), GpuPluginConfig.GROUP))
    {
      if (((__eq(configChanged.getKey(), "unlockFps") || __eq(configChanged.getKey(), "vsyncMode")) || __eq(configChanged.getKey(), "fpsTarget")))
      {
        GpuPlugin.log.debug("Rebuilding sync mode");
        this.clientThread.invokeLater(__mref(this, "setupSyncMode"));
      }
      else
      if (__eq(configChanged.getKey(), "expandedMapLoadingChunks"))
      {
        this.clientThread.invokeLater(() => {
          this.client.setExpandedMapLoading(this.config.expandedMapLoadingZones());
          if ((this.client.getGameState() == GameState.LOGGED_IN))
          {
            this.client.setGameState(GameState.LOADING);
          }
});
      }
      else
      if (__eq(configChanged.getKey(), "removeVertexSnapping"))
      {
        GpuPlugin.log.debug("Toggle {}", configChanged.getKey());
        this.setupGpuFlags();
      }
      else
      if ((__eq(configChanged.getKey(), "uiScalingMode") || __eq(configChanged.getKey(), "colorBlindMode")))
      {
        this.clientThread.invokeLater(() => {
          GpuPlugin.log.debug("Recompiling shaders");
          this.shutdownProgram();
          this.initProgram();
});
      }
      else
      if (__eq(configChanged.getKey(), "numThreads"))
      {
        this.clientThread.invokeLater(() => {
          for (let i = 0; (i < this.rts.length); (i++))
          {
            this.rts[i].vaoO.free();
            this.rts[i].vaoA.free();
          }
          let numThreads = this.config.numThreads();
          (this.rts = new Array((numThreads + 1)));
          for (let i = 0; (i < this.rts.length); (i++))
          {
            let rt = new RenderThread();
            (rt.modelUploader = new ModelUploader());
            (rt.vaoO = new VAOList((i > 0)));
            (rt.vaoA = new VAOList((i > 0)));
            (this.rts[i] = rt);
          }
          this.setupGpuFlags();
});
      }
    }
  }

  setupSyncMode() {
    let unlockFps = this.config.unlockFps();
    this.client.setUnlockedFps(unlockFps);
    let syncMode = (unlockFps ? this.config.syncMode() : GpuPluginConfig.SyncMode.OFF);
    let swapInterval = 0;
    switch (syncMode) {
      case (typeof ON === 'undefined' ? null : ON):
      case (typeof OFF === 'undefined' ? null : OFF):
      case (typeof ADAPTIVE === 'undefined' ? null : ADAPTIVE):
    }
    let actualSwapInterval = this.awtContext.setSwapInterval(swapInterval);
    if ((actualSwapInterval != swapInterval))
    {
      GpuPlugin.log.info("unsupported swap interval {}, got {}", swapInterval, actualSwapInterval);
    }
    this.client.setUnlockedFpsTarget(((actualSwapInterval == 0) ? this.config.fpsTarget() : 0));
    this.checkGLErrors();
  }

  createTemplate() {
    let template = new Template();
    template.add((key) => {
      switch (key) {
        case "texture_config":
        case "sampling_mode":
        case "colorblind_mode":
      }
      return null;
});
    template.addInclude((GpuPlugin).class);
    return template;
  }

  initProgram() {
    glBindVertexArray(this.vaoUiHandle);
    let template = this.createTemplate();
    (GpuPlugin.glProgram = GpuPlugin.PROGRAM.compile(template));
    (this.glUiProgram = GpuPlugin.UI_PROGRAM.compile(template));
    glBindVertexArray(0);
    this.initUniforms();
  }

  initUniforms() {
    (this.uniWorldProj = glGetUniformLocation(GpuPlugin.glProgram, "worldProj"));
    (GpuPlugin.uniEntityProj = glGetUniformLocation(GpuPlugin.glProgram, "entityProj"));
    (GpuPlugin.uniEntityTint = glGetUniformLocation(GpuPlugin.glProgram, "entityTint"));
    (this.uniSmoothBanding = glGetUniformLocation(GpuPlugin.glProgram, "smoothBanding"));
    (this.uniBrightness = glGetUniformLocation(GpuPlugin.glProgram, "brightness"));
    (this.uniUseFog = glGetUniformLocation(GpuPlugin.glProgram, "useFog"));
    (this.uniFogColor = glGetUniformLocation(GpuPlugin.glProgram, "fogColor"));
    (this.uniFogDepth = glGetUniformLocation(GpuPlugin.glProgram, "fogDepth"));
    (this.uniDrawDistance = glGetUniformLocation(GpuPlugin.glProgram, "drawDistance"));
    (this.uniExpandedMapLoadingChunks = glGetUniformLocation(GpuPlugin.glProgram, "expandedMapLoadingChunks"));
    (this.uniTextureLightMode = glGetUniformLocation(GpuPlugin.glProgram, "textureLightMode"));
    (this.uniTick = glGetUniformLocation(GpuPlugin.glProgram, "tick"));
    (this.uniBlockMain = glGetUniformBlockIndex(GpuPlugin.glProgram, "uniforms"));
    (this.uniTextures = glGetUniformLocation(GpuPlugin.glProgram, "textures"));
    (this.uniTextureAnimations = glGetUniformLocation(GpuPlugin.glProgram, "textureAnimations"));
    (GpuPlugin.uniBase = glGetUniformLocation(GpuPlugin.glProgram, "base"));
    (this.uniColorblindIntensity = glGetUniformLocation(GpuPlugin.glProgram, "colorblindIntensity"));
    (this.uniTex = glGetUniformLocation(this.glUiProgram, "tex"));
    (this.uniTexTargetDimensions = glGetUniformLocation(this.glUiProgram, "targetDimensions"));
    (this.uniTexSourceDimensions = glGetUniformLocation(this.glUiProgram, "sourceDimensions"));
    (this.uniUiAlphaOverlay = glGetUniformLocation(this.glUiProgram, "alphaOverlay"));
    (this.uniUiColorblindIntensity = glGetUniformLocation(this.glUiProgram, "colorblindIntensity"));
  }

  shutdownProgram() {
    glDeleteProgram(GpuPlugin.glProgram);
    (GpuPlugin.glProgram = 0);
    glDeleteProgram(this.glUiProgram);
    (this.glUiProgram = 0);
  }

  initVao() {
    (this.vaoUiHandle = glGenVertexArrays());
    (this.vboUiHandle = glGenBuffers());
    glBindVertexArray(this.vaoUiHandle);
    let vboUiBuf = GpuFloatBuffer.allocateDirect((5 * 4));
    vboUiBuf.put([1, 1, 0, 1, 0, 1, (-1), 0, 1, 1, (-1), (-1), 0, 0, 1, (-1), 1, 0, 0, 0]);
    vboUiBuf.rewind();
    glBindBuffer(GL_ARRAY_BUFFER, this.vboUiHandle);
    glBufferData(GL_ARRAY_BUFFER, vboUiBuf, GL_STATIC_DRAW);
    glVertexAttribPointer(0, 3, GL_FLOAT, false, (5 * Float.BYTES), 0);
    glEnableVertexAttribArray(0);
    glVertexAttribPointer(1, 2, GL_FLOAT, false, (5 * Float.BYTES), (3 * Float.BYTES));
    glEnableVertexAttribArray(1);
    glBindVertexArray(0);
    glBindBuffer(GL_ARRAY_BUFFER, 0);
  }

  shutdownVao() {
    glDeleteBuffers(this.vboUiHandle);
    (this.vboUiHandle = 0);
    glDeleteVertexArrays(this.vaoUiHandle);
    (this.vaoUiHandle = 0);
  }

  initBuffers() {
    (this.uniformBuffer = new GpuFloatBuffer(GpuPlugin.UNIFORM_BUFFER_SIZE));
    this.initGlBuffer(this.glUniformBuffer);
    Zone.initBuffer();
    for (let i = 0; (i < this.rts.length); (i++))
    {
      (this.rts[i].vaoO = new VAOList((i > 0)));
      (this.rts[i].vaoA = new VAOList((i > 0)));
    }
  }

  initGlBuffer(glBuffer) {
    (glBuffer.glBufferId = glGenBuffers());
  }

  shutdownBuffers() {
    this.destroyGlBuffer(this.glUniformBuffer);
    (this.uniformBuffer = null);
    Zone.freeBuffer();
    for (let i = 0; (i < this.rts.length); (i++))
    {
      if ((this.rts[i].vaoO != null))
      {
        this.rts[i].vaoO.free();
        (this.rts[i].vaoO = null);
      }
      if ((this.rts[i].vaoA != null))
      {
        this.rts[i].vaoA.free();
        (this.rts[i].vaoA = null);
      }
    }
  }

  destroyGlBuffer(glBuffer) {
    if ((glBuffer.glBufferId != (-1)))
    {
      glDeleteBuffers(glBuffer.glBufferId);
      (glBuffer.glBufferId = (-1));
    }
    (glBuffer.size = (-1));
  }

  initInterfaceTexture() {
    (this.interfacePbo = glGenBuffers());
    (this.interfaceTexture = glGenTextures());
    glBindTexture(GL_TEXTURE_2D, this.interfaceTexture);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
    glBindTexture(GL_TEXTURE_2D, 0);
  }

  shutdownInterfaceTexture() {
    glDeleteBuffers(this.interfacePbo);
    glDeleteTextures(this.interfaceTexture);
    (this.interfaceTexture = (-1));
  }

  initFbo(width, height, aaSamples) {
    let graphicsConfiguration = this.clientUI.getGraphicsConfiguration();
    let transform = graphicsConfiguration.getDefaultTransform();
    (width = this.getScaledValue(transform.getScaleX(), width));
    (height = this.getScaledValue(transform.getScaleY(), height));
    if ((aaSamples > 0))
    {
      glEnable(GL_MULTISAMPLE);
    }
    else
    {
      glDisable(GL_MULTISAMPLE);
    }
    (this.fboScene = glGenFramebuffers());
    glBindFramebuffer(GL_FRAMEBUFFER, this.fboScene);
    (this.rboColorBuffer = glGenRenderbuffers());
    glBindRenderbuffer(GL_RENDERBUFFER, this.rboColorBuffer);
    glRenderbufferStorageMultisample(GL_RENDERBUFFER, aaSamples, GL_RGBA, width, height);
    glFramebufferRenderbuffer(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_RENDERBUFFER, this.rboColorBuffer);
    (this.rboDepthBuffer = glGenRenderbuffers());
    glBindRenderbuffer(GL_RENDERBUFFER, this.rboDepthBuffer);
    glRenderbufferStorageMultisample(GL_RENDERBUFFER, aaSamples, GL_DEPTH_COMPONENT32F, width, height);
    glFramebufferRenderbuffer(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_RENDERBUFFER, this.rboDepthBuffer);
    let status = glCheckFramebufferStatus(GL_FRAMEBUFFER);
    if ((status != GL_FRAMEBUFFER_COMPLETE))
    {
      throw new RuntimeException(("FBO is incomplete. status: " + status));
    }
    glBindFramebuffer(GL_FRAMEBUFFER, this.awtContext.getFramebuffer(false));
    glBindRenderbuffer(GL_RENDERBUFFER, 0);
  }

  shutdownFbo() {
    if ((this.fboScene != (-1)))
    {
      glDeleteFramebuffers(this.fboScene);
      (this.fboScene = (-1));
    }
    if ((this.rboColorBuffer != 0))
    {
      glDeleteRenderbuffers(this.rboColorBuffer);
      (this.rboColorBuffer = 0);
    }
    if ((this.rboDepthBuffer != 0))
    {
      glDeleteRenderbuffers(this.rboDepthBuffer);
      (this.rboDepthBuffer = 0);
    }
  }

  preSceneDraw(scene, entityProjection, cameraX, cameraY, cameraZ, cameraPitch, cameraYaw, minLevel, level, maxLevel, hideRoofIds) {
    let ctx = this.context(scene);
    if ((ctx == null))
    {
      return;
    }
    (ctx.cameraX = ((cameraX) | 0));
    (ctx.cameraY = ((cameraY) | 0));
    (ctx.cameraZ = ((cameraZ) | 0));
    (ctx.minLevel = minLevel);
    (ctx.level = level);
    (ctx.maxLevel = maxLevel);
    (ctx.hideRoofIds = hideRoofIds);
    if ((scene.getWorldViewId() == WorldView.TOPLEVEL))
    {
      for (let i = 0; (i < this.rts.length); (i++))
      {
        this.rts[i].vaoO.map();
        this.rts[i].vaoA.map();
      }
      (this.cameraYaw = this.client.getCameraYaw());
      (this.cameraPitch = this.client.getCameraPitch());
      this.preSceneDrawToplevel(scene, cameraX, cameraY, cameraZ, cameraPitch, cameraYaw);
    }
    else
    {
      System.arraycopy(entityProjection.getProjection(), 0, ctx.projection, 0, 16);
      glUniformMatrix4fv(GpuPlugin.uniEntityProj, false, ctx.projection);
      glUniform4i(GpuPlugin.uniEntityTint, scene.getOverrideHue(), scene.getOverrideSaturation(), scene.getOverrideLuminance(), scene.getOverrideAmount());
    }
  }

  preSceneDrawToplevel(scene, cameraX, cameraY, cameraZ, cameraPitch, cameraYaw) {
    scene.setDrawDistance(this.getDrawDistance());
    this.uniformBuffer.clear();
    this.uniformBuffer.put(cameraYaw).put(cameraPitch).put(cameraX).put(cameraY).put(cameraZ);
    this.uniformBuffer.flip();
    glBindBuffer(GL_UNIFORM_BUFFER, this.glUniformBuffer.glBufferId);
    glBufferData(GL_UNIFORM_BUFFER, this.uniformBuffer.getBuffer(), GL_DYNAMIC_DRAW);
    glBindBuffer(GL_UNIFORM_BUFFER, 0);
    this.uniformBuffer.clear();
    glBindBufferBase(GL_UNIFORM_BUFFER, 0, this.glUniformBuffer.glBufferId);
    this.checkGLErrors();
    let canvasHeight = this.client.getCanvasHeight();
    let canvasWidth = this.client.getCanvasWidth();
    let viewportHeight = this.client.getViewportHeight();
    let viewportWidth = this.client.getViewportWidth();
    {
      let antiAliasingMode = this.config.antiAliasingMode();
      let stretchedDimensions = this.client.getStretchedDimensions();
      let stretchedCanvasWidth = (this.client.isStretchedEnabled() ? stretchedDimensions.width : canvasWidth);
      let stretchedCanvasHeight = (this.client.isStretchedEnabled() ? stretchedDimensions.height : canvasHeight);
      if ((((this.lastStretchedCanvasWidth != stretchedCanvasWidth) || (this.lastStretchedCanvasHeight != stretchedCanvasHeight)) || (this.lastAntiAliasingMode != antiAliasingMode)))
      {
        this.shutdownFbo();
        glBindFramebuffer(GL_FRAMEBUFFER, this.awtContext.getFramebuffer(false));
        let forcedAASamples = glGetInteger(GL_SAMPLES);
        let maxSamples = glGetInteger(GL_MAX_SAMPLES);
        let samples = ((forcedAASamples != 0) ? forcedAASamples : Math.min(antiAliasingMode.getSamples(), maxSamples));
        GpuPlugin.log.debug("AA samples: {}, max samples: {}, forced samples: {}", samples, maxSamples, forcedAASamples);
        this.initFbo(stretchedCanvasWidth, stretchedCanvasHeight, samples);
        (this.lastStretchedCanvasWidth = stretchedCanvasWidth);
        (this.lastStretchedCanvasHeight = stretchedCanvasHeight);
        (this.lastAntiAliasingMode = antiAliasingMode);
      }
      glBindFramebuffer(GL_DRAW_FRAMEBUFFER, this.fboScene);
    }
    let anisotropicFilteringLevel = this.config.anisotropicFilteringLevel();
    if (((this.textureArrayId != (-1)) && (this.lastAnisotropicFilteringLevel != anisotropicFilteringLevel)))
    {
      this.textureManager.setAnisotropicFilteringLevel(this.textureArrayId, anisotropicFilteringLevel);
      (this.lastAnisotropicFilteringLevel = anisotropicFilteringLevel);
    }
    let renderWidthOff = this.client.getViewportXOffset();
    let renderHeightOff = this.client.getViewportYOffset();
    let renderCanvasHeight = canvasHeight;
    let renderViewportHeight = viewportHeight;
    let renderViewportWidth = viewportWidth;
    if (this.client.isStretchedEnabled())
    {
      let dim = this.client.getStretchedDimensions();
      (renderCanvasHeight = dim.height);
      let scaleFactorY = (Math.trunc(dim.getHeight() / canvasHeight));
      let scaleFactorX = (Math.trunc(dim.getWidth() / canvasWidth));
      let padding = 1;
      (renderViewportHeight = (((Math.ceil((scaleFactorY * renderViewportHeight))) | 0) + (padding * 2)));
      (renderViewportWidth = (((Math.ceil((scaleFactorX * renderViewportWidth))) | 0) + (padding * 2)));
      (renderHeightOff = (((Math.floor((scaleFactorY * renderHeightOff))) | 0) - padding));
      (renderWidthOff = (((Math.floor((scaleFactorX * renderWidthOff))) | 0) - padding));
    }
    this.glDpiAwareViewport(renderWidthOff, ((renderCanvasHeight - renderViewportHeight) - renderHeightOff), renderViewportWidth, renderViewportHeight);
    glUseProgram(GpuPlugin.glProgram);
    let drawDistance = this.getDrawDistance();
    let fogDepth = this.config.fogDepth();
    let sky = this.client.getSkyboxColor();
    glUniform1i(this.uniUseFog, ((fogDepth > 0) ? 1 : 0));
    glUniform4f(this.uniFogColor, (Math.trunc(((sky >> 16) & 255) / 255)), (Math.trunc(((sky >> 8) & 255) / 255)), (Math.trunc((sky & 255) / 255)), 1);
    glUniform1i(this.uniFogDepth, fogDepth);
    glUniform1i(this.uniDrawDistance, (drawDistance * Perspective.LOCAL_TILE_SIZE));
    glUniform1i(this.uniExpandedMapLoadingChunks, this.client.getExpandedMapLoading());
    glUniform1f(this.uniColorblindIntensity, this.config.colorBlindIntensity());
    let textureProvider = this.client.getTextureProvider();
    glUniform1f(this.uniBrightness, textureProvider.getBrightness());
    glUniform1f(this.uniSmoothBanding, (this.config.smoothBanding() ? 0 : 1));
    glUniform1f(this.uniTextureLightMode, (this.config.brightTextures() ? 1 : 0));
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      glUniform1i(this.uniTick, (this.client.getGameCycle() & 127));
    }
    let projectionMatrix = Mat4.scale(this.client.getScale(), this.client.getScale(), 1);
    Mat4.mul(projectionMatrix, Mat4.projection(viewportWidth, viewportHeight, 50));
    Mat4.mul(projectionMatrix, Mat4.rotateX(cameraPitch));
    Mat4.mul(projectionMatrix, Mat4.rotateY(cameraYaw));
    Mat4.mul(projectionMatrix, Mat4.translate((-cameraX), (-cameraY), (-cameraZ)));
    glUniformMatrix4fv(this.uniWorldProj, false, projectionMatrix);
    glUniformMatrix4fv(GpuPlugin.uniEntityProj, false, GpuPlugin.IDENTITY);
    glUniform4i(GpuPlugin.uniEntityTint, 0, 0, 0, 0);
    glUniformBlockBinding(GpuPlugin.glProgram, this.uniBlockMain, 0);
    glUniform1i(this.uniTextures, 1);
    glEnable(GL_CULL_FACE);
    glEnable(GL_BLEND);
    glBlendFuncSeparate(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA, GL_ONE, GL_ONE);
    glDepthFunc(GL_GREATER);
    glEnable(GL_DEPTH_TEST);
    this.drawSkybox(scene, sky, cameraX, cameraY, cameraZ);
    this.checkGLErrors();
  }

  drawSkybox(scene, sky, cameraX, cameraY, cameraZ) {
    let skybox = scene.getSkybox();
    if ((skybox == null))
    {
      glClearColor((Math.trunc(((sky >> 16) & 255) / 255)), (Math.trunc(((sky >> 8) & 255) / 255)), (Math.trunc((sky & 255) / 255)), 1);
      glClearDepth(0);
      glClear((GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT));
      return;
    }
    glClearColor(0, 0, 0, 1);
    glClearDepth(0);
    glClear((GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT));
    let size = ((skybox.getFaceCount() * 3) * VAO.VERT_SIZE);
    let rt = this.rts[0];
    let o = rt.vaoO.get_(size);
    rt.modelUploader.uploadTempModel(skybox, 0, 0, 0, 0, ((cameraX) | 0), ((cameraY) | 0), ((cameraZ) | 0), o.vbo.vb);
    let skyboxProjection = Mat4.translate(cameraX, cameraY, cameraZ);
    o.addRange(skyboxProjection, scene, Renderable.RENDERMODE_UNSORTED_NO_DEPTH);
    rt.vaoO.draw();
    glUniformMatrix4fv(GpuPlugin.uniEntityProj, false, GpuPlugin.IDENTITY);
  }

  postSceneDraw(scene) {
    if ((scene.getWorldViewId() == WorldView.TOPLEVEL))
    {
      this.postDrawToplevel();
    }
    else
    {
      glUniform4i(GpuPlugin.uniEntityTint, 0, 0, 0, 0);
      glUniformMatrix4fv(GpuPlugin.uniEntityProj, false, GpuPlugin.IDENTITY);
    }
  }

  postDrawToplevel() {
    glDisable(GL_BLEND);
    glDisable(GL_CULL_FACE);
    glDisable(GL_DEPTH_TEST);
    glBindFramebuffer(GL_DRAW_FRAMEBUFFER, this.awtContext.getFramebuffer(false));
    (this.sceneFboValid = true);
  }

  blitSceneFbo() {
    let width = this.lastStretchedCanvasWidth;
    let height = this.lastStretchedCanvasHeight;
    let graphicsConfiguration = this.clientUI.getGraphicsConfiguration();
    let transform = graphicsConfiguration.getDefaultTransform();
    (width = this.getScaledValue(transform.getScaleX(), width));
    (height = this.getScaledValue(transform.getScaleY(), height));
    let defaultFbo = this.awtContext.getFramebuffer(false);
    glBindFramebuffer(GL_READ_FRAMEBUFFER, this.fboScene);
    glBindFramebuffer(GL_DRAW_FRAMEBUFFER, defaultFbo);
    glBlitFramebuffer(0, 0, width, height, 0, 0, width, height, GL_COLOR_BUFFER_BIT, GL_NEAREST);
    glBindFramebuffer(GL_READ_FRAMEBUFFER, defaultFbo);
    this.checkGLErrors();
  }

  drawZoneOpaque(entityProjection, scene, zx, zz) {
    let ctx = this.context(scene);
    if ((ctx == null))
    {
      return;
    }
    let z = ctx.zones[zx][zz];
    if ((!z.initialized))
    {
      return;
    }
    let offset = ((scene.getWorldViewId() == WorldView.TOPLEVEL) ? (GpuPlugin.SCENE_OFFSET >> 3) : 0);
    z.renderOpaque((zx - offset), (zz - offset), ctx.minLevel, ctx.level, ctx.maxLevel, ctx.hideRoofIds);
    this.checkGLErrors();
  }

  drawZoneAlpha(entityProjection, scene, level, zx, zz) {
    let ctx = this.context(scene);
    if ((ctx == null))
    {
      return;
    }
    let z = ctx.zones[zx][zz];
    if ((!z.initialized))
    {
      return;
    }
    let offset = ((scene.getWorldViewId() == WorldView.TOPLEVEL) ? (GpuPlugin.SCENE_OFFSET >> 3) : 0);
    let dx = (ctx.cameraX - ((zx - offset) << 10));
    let dz = (ctx.cameraZ - ((zz - offset) << 10));
    let close = (((dx * dx) + (dz * dz)) < (GpuPlugin.ALPHA_ZSORT_CLOSE * GpuPlugin.ALPHA_ZSORT_CLOSE));
    if ((level == 0))
    {
      z.alphaSort((zx - offset), (zz - offset), ctx.cameraX, ctx.cameraY, ctx.cameraZ);
      z.multizoneLocs(scene, (zx - offset), (zz - offset), ctx.cameraX, ctx.cameraZ, ctx.zones);
    }
    let rt = this.rts[0];
    z.renderAlpha(rt.modelUploader, (zx - offset), (zz - offset), this.cameraYaw, cameraPitch, ctx.minLevel, ctx.level, ctx.maxLevel, level, ctx.hideRoofIds, ((!close) || (scene.getOverrideAmount() > 0)));
    this.checkGLErrors();
  }

  drawPass(projection, scene, pass) {
    let ctx = this.context(scene);
    if ((ctx == null))
    {
      return;
    }
    if ((pass == DrawCallbacks.PASS_OPAQUE))
    {
      if ((scene.getWorldViewId() == WorldView.TOPLEVEL))
      {
        for (let i = 0; (i < this.rts.length); (i++))
        {
          this.rts[i].vaoO.draw();
        }
      }
      else
      {
        glUniformMatrix4fv(GpuPlugin.uniEntityProj, false, GpuPlugin.IDENTITY);
      }
    }
    else
    if ((pass == DrawCallbacks.PASS_ALPHA))
    {
      for (let x = 0; (x < ctx.sizeX); (x++))
      {
        for (let z = 0; (z < ctx.sizeZ); (z++))
        {
          let zone = ctx.zones[x][z];
          zone.removeTemp();
        }
      }
    }
    else
    if ((pass == DrawCallbacks.PRE_PASS_ALPHA))
    {
      for (let i = 0; (i < this.rts.length); (i++))
      {
        this.rts[i].vaoA.unmap();
      }
      glUniformMatrix4fv(GpuPlugin.uniEntityProj, false, ctx.projection);
      glUniform4i(GpuPlugin.uniEntityTint, scene.getOverrideHue(), scene.getOverrideSaturation(), scene.getOverrideLuminance(), scene.getOverrideAmount());
    }
    this.checkGLErrors();
  }

  drawDynamic(renderThreadId, worldProjection, scene, tileObject, r, m, orient, x, y, z) {
    let ctx = this.context(scene);
    if ((ctx == null))
    {
      return;
    }
    if ((!this.renderCallbackManager.drawObject(scene, tileObject)))
    {
      return;
    }
    let size = ((m.getFaceCount() * 3) * VAO.VERT_SIZE);
    if ((m.getFaceTransparencies() == null))
    {
      let rt = this.rts[(renderThreadId + 1)];
      let o = rt.vaoO.get_(size);
      if ((o == null))
      {
        return;
      }
      rt.modelUploader.uploadTempModel(m, orient, x, y, z, ctx.cameraX, ctx.cameraY, ctx.cameraZ, o.vbo.vb);
      o.addRange(ctx.projection, scene, 0);
    }
    else
    {
      m.calculateBoundsCylinder();
      let rt = this.rts[(renderThreadId + 1)];
      let o = rt.vaoO.get_(size);
      let a = rt.vaoA.get_(size);
      if (((o == null) || (a == null)))
      {
        return;
      }
      let sorter = rt.modelUploader;
      let start = a.vbo.vb.position();
      try {
        sorter.uploadSortedModel(rt, worldProjection, m, orient, x, y, z, ctx.cameraX, ctx.cameraY, ctx.cameraZ, o.vbo.vb, a.vbo.vb, false);
      }
      catch (ex)
      {
        GpuPlugin.log.debug("error drawing entity", ex);
      }
      let end = a.vbo.vb.position();
      o.addRange(ctx.projection, scene, 0);
      if ((end > start))
      {
        let offset = ((scene.getWorldViewId() == WorldView.TOPLEVEL) ? GpuPlugin.SCENE_OFFSET : 0);
        let zx = ((x >> 10) + (offset >> 3));
        let zz = ((z >> 10) + (offset >> 3));
        let zone = ctx.zones[zx][zz];
        let plane = Math.min(ctx.maxLevel, tileObject.getPlane());
        zone.addTempAlphaModel(a.vao, start, end, plane, (x & 1023), y, (z & 1023));
      }
    }
  }

  drawTemp(worldProjection, scene, gameObject, m, orient, x, y, z) {
    let ctx = this.context(scene);
    if ((ctx == null))
    {
      return;
    }
    if ((!this.renderCallbackManager.drawObject(scene, gameObject)))
    {
      return;
    }
    let renderable = gameObject.getRenderable();
    let size = ((m.getFaceCount() * 3) * VAO.VERT_SIZE);
    let renderMode = renderable.getRenderMode();
    if ((((renderMode == Renderable.RENDERMODE_SORTED_NO_DEPTH) || (m.getFaceTransparencies() != null)) || (m.getTransparency() != 0)))
    {
      let rt = this.rts[0];
      let o = rt.vaoO.get_(size);
      let a = rt.vaoA.get_(size);
      let uploader = rt.modelUploader;
      let start = a.vbo.vb.position();
      m.calculateBoundsCylinder();
      try {
        uploader.uploadSortedModel(rt, worldProjection, m, orient, x, y, z, ctx.cameraX, ctx.cameraY, ctx.cameraZ, o.vbo.vb, a.vbo.vb, (renderMode == Renderable.RENDERMODE_SORTED_NO_DEPTH));
      }
      catch (ex)
      {
        GpuPlugin.log.debug("error drawing entity", ex);
      }
      let end = a.vbo.vb.position();
      o.addRange(ctx.projection, scene, ((renderMode == Renderable.RENDERMODE_SORTED_NO_DEPTH) ? renderMode : 0));
      if ((end > start))
      {
        let offset = ((scene.getWorldViewId() == WorldView.TOPLEVEL) ? (GpuPlugin.SCENE_OFFSET >> 3) : 0);
        let zx = ((gameObject.getX() >> 10) + offset);
        let zz = ((gameObject.getY() >> 10) + offset);
        let zone = ctx.zones[zx][zz];
        let plane = Math.min(ctx.maxLevel, gameObject.getPlane());
        zone.addTempAlphaModel(a.vao, start, end, plane, (x & 1023), (y - renderable.getModelHeight()), (z & 1023));
      }
    }
    else
    {
      let rt = this.rts[0];
      let o = rt.vaoO.get_(size);
      let uploader = rt.modelUploader;
      uploader.uploadTempModel(m, orient, x, y, z, ctx.cameraX, ctx.cameraY, ctx.cameraZ, o.vbo.vb);
      o.addRange(ctx.projection, scene, 0);
    }
  }

  invalidateZone(scene, zx, zz) {
    let ctx = this.context(scene);
    if ((ctx == null))
    {
      return;
    }
    let z = ctx.zones[zx][zz];
    if ((!z.invalidate))
    {
      (z.invalidate = true);
      GpuPlugin.log.debug("Zone invalidated: wx={} x={} z={}", scene.getWorldViewId(), zx, zz);
    }
  }

  onPostClientTick(event) {
    let wv = this.client.getTopLevelWorldView();
    if ((wv == null))
    {
      return;
    }
    this.rebuild(wv);
    for (const we of wv.worldEntities())
    {
      (wv = we.getWorldView());
      this.rebuild(wv);
    }
  }

  rebuild(wv) {
    let ctx = this.context(wv);
    if ((ctx == null))
    {
      return;
    }
    for (let x = 0; (x < ctx.sizeX); (x++))
    {
      for (let z = 0; (z < ctx.sizeZ); (z++))
      {
        let zone = ctx.zones[x][z];
        if ((!zone.invalidate))
        {
          continue;
        }
        zone.initialized;
        zone.free();
        (zone = (ctx.zones[x][z] = new Zone()));
        let scene = wv.getScene();
        this.clientUploader.zoneSize(scene, zone, x, z);
        let o = null;
        let a = null;
        let sz = ((zone.sizeO * Zone.VERT_SIZE) * 3);
        if ((sz > 0))
        {
          (o = new VBO(sz));
          o.init(GL_STATIC_DRAW);
          o.map();
        }
        (sz = ((zone.sizeA * Zone.VERT_SIZE) * 3));
        if ((sz > 0))
        {
          (a = new VBO(sz));
          a.init(GL_STATIC_DRAW);
          a.map();
        }
        zone.init(o, a);
        this.clientUploader.uploadZone(scene, zone, x, z);
        zone.unmap();
        (zone.initialized = true);
        (zone.dirty = true);
        GpuPlugin.log.debug("Rebuilt zone wv={} x={} z={}", wv.getId(), x, z);
      }
    }
  }

  prepareInterfaceTexture(canvasWidth, canvasHeight) {
    if (((canvasWidth != this.lastCanvasWidth) || (canvasHeight != this.lastCanvasHeight)))
    {
      (this.lastCanvasWidth = canvasWidth);
      (this.lastCanvasHeight = canvasHeight);
      glBindTexture(GL_TEXTURE_2D, this.interfaceTexture);
      glTexImage2D(GL_TEXTURE_2D, 0, GL_RGBA, canvasWidth, canvasHeight, 0, GL_BGRA, GL_UNSIGNED_BYTE, 0);
      glBindTexture(GL_TEXTURE_2D, 0);
    }
    let bufferProvider = this.client.getBufferProvider();
    let pixels = bufferProvider.getPixels();
    let width = bufferProvider.getWidth();
    let height = bufferProvider.getHeight();
    glBindBuffer(GL_PIXEL_UNPACK_BUFFER, this.interfacePbo);
    glBufferData(GL_PIXEL_UNPACK_BUFFER, ((width * height) * Integer.BYTES), GL_STREAM_DRAW);
    let interfaceBuf = glMapBuffer(GL_PIXEL_UNPACK_BUFFER, GL_WRITE_ONLY);
    if ((interfaceBuf != null))
    {
      interfaceBuf.asIntBuffer().put(pixels, 0, (width * height));
      glUnmapBuffer(GL_PIXEL_UNPACK_BUFFER);
    }
    else
    {
      glBindBuffer(GL_PIXEL_UNPACK_BUFFER, 0);
      return;
    }
    glBindTexture(GL_TEXTURE_2D, this.interfaceTexture);
    glTexSubImage2D(GL_TEXTURE_2D, 0, 0, 0, width, height, GL_BGRA, GL_UNSIGNED_INT_8_8_8_8_REV, 0);
    glBindBuffer(GL_PIXEL_UNPACK_BUFFER, 0);
    glBindTexture(GL_TEXTURE_2D, 0);
  }

  draw(overlayColor) {
    let gameState = this.client.getGameState();
    if ((gameState == GameState.STARTING))
    {
      return;
    }
    let textureProvider = this.client.getTextureProvider();
    if (((this.textureArrayId == (-1)) && (textureProvider != null)))
    {
      (this.textureArrayId = this.textureManager.initTextureArray(textureProvider));
      if ((this.textureArrayId > (-1)))
      {
        let texAnims = this.textureManager.computeTextureAnimations(textureProvider);
        glUseProgram(GpuPlugin.glProgram);
        glUniform2fv(this.uniTextureAnimations, texAnims);
        glUseProgram(0);
      }
    }
    let canvasHeight = this.client.getCanvasHeight();
    let canvasWidth = this.client.getCanvasWidth();
    this.prepareInterfaceTexture(canvasWidth, canvasHeight);
    glClearColor(0, 0, 0, 1);
    glClear(GL_COLOR_BUFFER_BIT);
    if (this.sceneFboValid)
    {
      this.blitSceneFbo();
    }
    this.drawUi(overlayColor, canvasHeight, canvasWidth);
    try {
      this.awtContext.swapBuffers();
    }
    catch (ex)
    {
      if ((!this.canvas.isValid()))
      {
        return;
      }
      GpuPlugin.log.error("error swapping buffers", ex);
      SwingUtilities.invokeLater(() => {
        try {
          this.pluginManager.stopPlugin(this);
        }
        catch (ex2)
        {
          GpuPlugin.log.error("error stopping plugin", ex2);
        }
});
      return;
    }
    this.drawManager.processDrawComplete(__mref(this, "screenshot"));
    glBindFramebuffer(GL_FRAMEBUFFER, this.awtContext.getFramebuffer(false));
    this.checkGLErrors();
  }

  drawUi(overlayColor, canvasHeight, canvasWidth) {
    glEnable(GL_BLEND);
    glBlendFunc(GL_ONE, GL_ONE_MINUS_SRC_ALPHA);
    glBindTexture(GL_TEXTURE_2D, this.interfaceTexture);
    let uiScalingMode = this.config.uiScalingMode();
    glUseProgram(this.glUiProgram);
    glUniform1i(this.uniTex, 0);
    glUniform2i(this.uniTexSourceDimensions, canvasWidth, canvasHeight);
    glUniform4f(this.uniUiAlphaOverlay, (Math.trunc(((overlayColor >> 16) & 255) / 255)), (Math.trunc(((overlayColor >> 8) & 255) / 255)), (Math.trunc((overlayColor & 255) / 255)), (Math.trunc((overlayColor >>> 24) / 255)));
    glUniform1f(this.uniUiColorblindIntensity, this.config.colorBlindIntensity());
    let graphicsConfiguration = this.clientUI.getGraphicsConfiguration();
    let t = graphicsConfiguration.getDefaultTransform();
    if (this.client.isStretchedEnabled())
    {
      let dim = this.client.getStretchedDimensions();
      this.glDpiAwareViewport(0, 0, dim.width, dim.height);
      glUniform2i(this.uniTexTargetDimensions, this.getScaledValue(t.getScaleX(), dim.width), this.getScaledValue(t.getScaleY(), dim.height));
    }
    else
    {
      this.glDpiAwareViewport(0, 0, canvasWidth, canvasHeight);
      glUniform2i(this.uniTexTargetDimensions, this.getScaledValue(t.getScaleX(), canvasWidth), this.getScaledValue(t.getScaleY(), canvasHeight));
    }
    let function_ = (((uiScalingMode == UIScalingMode.LINEAR) || (uiScalingMode == UIScalingMode.HYBRID)) ? GL_LINEAR : GL_NEAREST);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, function_);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, function_);
    glBindVertexArray(this.vaoUiHandle);
    glDrawArrays(GL_TRIANGLE_FAN, 0, 4);
    glBindTexture(GL_TEXTURE_2D, 0);
    glBindVertexArray(0);
    glUseProgram(0);
    glBlendFunc(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA);
    glDisable(GL_BLEND);
  }

  screenshot() {
    let width = this.client.getCanvasWidth();
    let height = this.client.getCanvasHeight();
    if (this.client.isStretchedEnabled())
    {
      let dim = this.client.getStretchedDimensions();
      (width = dim.width);
      (height = dim.height);
    }
    let graphicsConfiguration = this.clientUI.getGraphicsConfiguration();
    let t = graphicsConfiguration.getDefaultTransform();
    (width = this.getScaledValue(t.getScaleX(), width));
    (height = this.getScaledValue(t.getScaleY(), height));
    let image = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
    let pixels = image.getRaster().getDataBuffer().getData();
    glReadBuffer(this.awtContext.getBufferMode());
    glReadPixels(0, 0, width, height, GL_BGRA, GL_UNSIGNED_INT_8_8_8_8_REV, pixels);
    let row = new Int32Array(width);
    for (let y0 = 0, y1 = (height - 1); (y0 < y1); (y0++), (y1--))
    {
      System.arraycopy(pixels, (y0 * width), row, 0, width);
      System.arraycopy(pixels, (y1 * width), pixels, (y0 * width), width);
      System.arraycopy(row, 0, pixels, (y1 * width), width);
    }
    return image;
  }

  onGameStateChanged(gameStateChanged) {
    let state = gameStateChanged.getGameState();
    if ((state.getState() < GameState.LOADING.getState()))
    {
      (this.sceneFboValid = false);
    }
    if ((state == GameState.STARTING))
    {
      if ((this.textureArrayId != (-1)))
      {
        this.textureManager.freeTextureArray(this.textureArrayId);
      }
      (this.textureArrayId = (-1));
      (this.lastAnisotropicFilteringLevel = (-1));
    }
  }

  loadScene(worldView, scene) {
    if ((scene.getWorldViewId() != WorldView.TOPLEVEL))
    {
      this.loadSubScene(worldView, scene);
      return;
    }
    if ((this.nextZones != null))
    {
      GpuPlugin.log.debug("Double zone load!");
      let latch = new CountDownLatch(1);
      this.clientThread.invoke(() => {
        for (let x = 0; (x < GpuPlugin.NUM_ZONES); (x++))
        {
          for (let z = 0; (z < GpuPlugin.NUM_ZONES); (z++))
          {
            let zone = this.nextZones[x][z];
            (!zone.cull);
            if ((!zone.initialized))
            {
              zone.unmap();
              (zone.initialized = true);
              zone.free();
            }
          }
        }
        latch.countDown();
});
      try {
        latch.await_();
      }
      catch (e)
      {
        throw new RuntimeException(e);
      }
      (this.nextZones = null);
      (this.nextRoofChanges = null);
    }
    let ctx = this.root;
    let prev = this.client.getTopLevelWorldView().getScene();
    this.regionManager.prepare(scene);
    let dx = ((scene.getBaseX() - prev.getBaseX()) >> 3);
    let dy = ((scene.getBaseY() - prev.getBaseY()) >> 3);
    let SCENE_ZONES = GpuPlugin.NUM_ZONES;
    for (let x = 0; (x < SCENE_ZONES); (x++))
    {
      for (let z = 0; (z < SCENE_ZONES); (z++))
      {
        (ctx.zones[x][z].cull = true);
      }
    }
    let roofChanges = new HashMap();
    let newZones = new Array(SCENE_ZONES);
    let gameState = this.client.getGameState();
    if (((prev.isInstance() == scene.isInstance()) && (gameState == GameState.LOGGED_IN)))
    {
      let prevTemplates = prev.getInstanceTemplateChunks();
      let curTemplates = scene.getInstanceTemplateChunks();
      let prids = prev.getRoofs();
      let nrids = scene.getRoofs();
      for (let x = 0; (x < SCENE_ZONES); (x++))
      {
        next:
        for (let z = 0; (z < SCENE_ZONES); (z++))
        {
          let ox = (x + dx);
          let oz = (z + dy);
          if (GpuPlugin.canReuse(ctx.zones, ox, oz))
          {
            if (scene.isInstance())
            {
              let jx = (x - (Math.trunc(GpuPlugin.SCENE_OFFSET / 8)));
              let jz = (z - (Math.trunc(GpuPlugin.SCENE_OFFSET / 8)));
              let jox = (ox - (Math.trunc(GpuPlugin.SCENE_OFFSET / 8)));
              let joz = (oz - (Math.trunc(GpuPlugin.SCENE_OFFSET / 8)));
              if (((((jx >= 0) && (jx < (Math.trunc(Constants.SCENE_SIZE / 8)))) && (jz >= 0)) && (jz < (Math.trunc(Constants.SCENE_SIZE / 8)))))
              {
                if (((((jox >= 0) && (jox < (Math.trunc(Constants.SCENE_SIZE / 8)))) && (joz >= 0)) && (joz < (Math.trunc(Constants.SCENE_SIZE / 8)))))
                {
                  for (let level = 0; (level < 4); (level++))
                  {
                    let prevTemplate = prevTemplates[level][jox][joz];
                    let curTemplate = curTemplates[level][jx][jz];
                    if ((prevTemplate != curTemplate))
                    {
                      GpuPlugin.log.error("Instance template reuse mismatch! prev={} cur={}", prevTemplate, curTemplate);
                      continue;
                      next;
                    }
                  }
                }
              }
            }
            let old = ctx.zones[ox][oz];
            old.initialized;
            if (old.dirty)
            {
              continue;
            }
            ((old.sizeO > 0) || (old.sizeA > 0));
            for (let level = 0; (level < 4); (level++))
            {
              for (let tx = 0; (tx < 8); (tx++))
              {
                for (let tz = 0; (tz < 8); (tz++))
                {
                  let prid = prids[level][((ox << 3) + tx)][((oz << 3) + tz)];
                  let nrid = nrids[level][((x << 3) + tx)][((z << 3) + tz)];
                  if (((prid != nrid) && ((prid == 0) || (nrid == 0))))
                  {
                    GpuPlugin.log.trace("Roof mismatch: {} -> {}", prid, nrid);
                    continue;
                    next;
                  }
                  let orid = roofChanges.putIfAbsent(prid, nrid);
                  if ((orid == null))
                  {
                    GpuPlugin.log.trace("Roof change: {} -> {}", prid, nrid);
                  }
                  else
                  if ((orid != nrid))
                  {
                    GpuPlugin.log.trace("Roof mismatch: {} -> {} vs {}", prid, nrid, orid);
                    continue;
                    next;
                  }
                }
              }
            }
            old.cull;
            (old.cull = false);
            (newZones[x][z] = old);
          }
        }
      }
    }
    for (let x = 0; (x < SCENE_ZONES); (x++))
    {
      for (let z = 0; (z < SCENE_ZONES); (z++))
      {
        if ((newZones[x][z] == null))
        {
          (newZones[x][z] = new Zone());
        }
      }
    }
    let sw = Stopwatch.createStarted();
    let len = 0;
    let lena = 0;
    let reused = 0;
    let newzones = 0;
    for (let x = 0; (x < GpuPlugin.NUM_ZONES); (x++))
    {
      for (let z = 0; (z < GpuPlugin.NUM_ZONES); (z++))
      {
        let zone = newZones[x][z];
        if ((!zone.initialized))
        {
          (zone.glVao == 0);
          (zone.glVaoA == 0);
          mapUploader.zoneSize(scene, zone, x, z);
          (len += zone.sizeO);
          (lena += zone.sizeA);
          (newzones++);
        }
        else
        {
          (reused++);
        }
      }
    }
    GpuPlugin.log.debug("Scene size time {} reused {} new {} len opaque {} size opaque {}kb len alpha {} size alpha {}kb", sw, reused, newzones, len, (Math.trunc(((len * Zone.VERT_SIZE) * 3) / 1024)), lena, (Math.trunc(((lena * Zone.VERT_SIZE) * 3) / 1024)));
    let latch = new CountDownLatch(1);
    this.clientThread.invoke(() => {
      for (let x = 0; (x < (Constants.EXTENDED_SCENE_SIZE >> 3)); (x++))
      {
        for (let z = 0; (z < (Constants.EXTENDED_SCENE_SIZE >> 3)); (z++))
        {
          let zone = newZones[x][z];
          if (zone.initialized)
          {
            continue;
          }
          let o = null;
          let a = null;
          let sz = ((zone.sizeO * Zone.VERT_SIZE) * 3);
          if ((sz > 0))
          {
            (o = new VBO(sz));
            o.init(GL_STATIC_DRAW);
            o.map();
          }
          (sz = ((zone.sizeA * Zone.VERT_SIZE) * 3));
          if ((sz > 0))
          {
            (a = new VBO(sz));
            a.init(GL_STATIC_DRAW);
            a.map();
          }
          zone.init(o, a);
        }
      }
      latch.countDown();
});
    try {
      latch.await_();
    }
    catch (e)
    {
      throw new RuntimeException(e);
    }
    (sw = Stopwatch.createStarted());
    for (let x = 0; (x < (Constants.EXTENDED_SCENE_SIZE >> 3)); (x++))
    {
      for (let z = 0; (z < (Constants.EXTENDED_SCENE_SIZE >> 3)); (z++))
      {
        let zone = newZones[x][z];
        if ((!zone.initialized))
        {
          mapUploader.uploadZone(scene, zone, x, z);
        }
      }
    }
    GpuPlugin.log.debug("Scene upload time {}", sw);
    (this.nextZones = newZones);
    (this.nextRoofChanges = roofChanges);
  }

  static canReuse(zones, zx, zz) {
    GpuPlugin.__clinit();
    for (let x = (zx - 1); (x <= (zx + 1)); (x++))
    {
      if (((x < 0) || (x >= GpuPlugin.NUM_ZONES)))
      {
        return false;
      }
      for (let z = (zz - 1); (z <= (zz + 1)); (z++))
      {
        if (((z < 0) || (z >= GpuPlugin.NUM_ZONES)))
        {
          return false;
        }
        let zone = zones[x][z];
        if ((!zone.initialized))
        {
          return false;
        }
        if (((zone.sizeO == 0) && (zone.sizeA == 0)))
        {
          return false;
        }
      }
    }
    return true;
  }

  loadSubScene(worldView, scene) {
    let worldViewId = scene.getWorldViewId();
    (worldViewId != (-1));
    GpuPlugin.log.debug("Loading world view {}", worldViewId);
    let ctx0 = this.subs[worldViewId];
    if ((ctx0 != null))
    {
      GpuPlugin.log.info("Reload of an already loaded worldview?");
      return;
    }
    let ctx = new SceneContext((worldView.getSizeX() >> 3), (worldView.getSizeY() >> 3));
    (this.subs[worldViewId] = ctx);
    for (let x = 0; (x < ctx.sizeX); (x++))
    {
      for (let z = 0; (z < ctx.sizeZ); (z++))
      {
        let zone = ctx.zones[x][z];
        mapUploader.zoneSize(scene, zone, x, z);
      }
    }
    let latch = new CountDownLatch(1);
    this.clientThread.invoke(() => {
      for (let x = 0; (x < ctx.sizeX); (x++))
      {
        for (let z = 0; (z < ctx.sizeZ); (z++))
        {
          let zone = ctx.zones[x][z];
          let o = null;
          let a = null;
          let sz = ((zone.sizeO * Zone.VERT_SIZE) * 3);
          if ((sz > 0))
          {
            (o = new VBO(sz));
            o.init(GL_STATIC_DRAW);
            o.map();
          }
          (sz = ((zone.sizeA * Zone.VERT_SIZE) * 3));
          if ((sz > 0))
          {
            (a = new VBO(sz));
            a.init(GL_STATIC_DRAW);
            a.map();
          }
          zone.init(o, a);
        }
      }
      latch.countDown();
});
    try {
      latch.await_();
    }
    catch (e)
    {
      throw new RuntimeException(e);
    }
    for (let x = 0; (x < ctx.sizeX); (x++))
    {
      for (let z = 0; (z < ctx.sizeZ); (z++))
      {
        let zone = ctx.zones[x][z];
        mapUploader.uploadZone(scene, zone, x, z);
      }
    }
  }

  despawnWorldView(worldView) {
    let worldViewId = worldView.getId();
    if ((worldViewId != WorldView.TOPLEVEL))
    {
      GpuPlugin.log.debug("WorldView despawn: {}", worldViewId);
      let sub = this.subs[worldViewId];
      if ((sub == null))
      {
        return;
      }
      sub.free();
      (this.subs[worldViewId] = null);
    }
  }

  swapScene(scene) {
    if ((scene.getWorldViewId() != WorldView.TOPLEVEL))
    {
      this.swapSub(scene);
      return;
    }
    let ctx = this.root;
    for (let x = 0; (x < ctx.sizeX); (x++))
    {
      for (let z = 0; (z < ctx.sizeZ); (z++))
      {
        let zone = ctx.zones[x][z];
        if (zone.cull)
        {
          zone.free();
        }
        else
        {
          zone.updateRoofs(this.nextRoofChanges);
        }
      }
    }
    (this.nextRoofChanges = null);
    (ctx.zones = this.nextZones);
    (this.nextZones = null);
    for (let x = 0; (x < ctx.zones.length); (x++))
    {
      for (let z = 0; (z < ctx.zones[0].length); (z++))
      {
        let zone = ctx.zones[x][z];
        if ((!zone.initialized))
        {
          zone.unmap();
          (zone.initialized = true);
        }
      }
    }
    this.checkGLErrors();
  }

  swapSub(scene) {
    let ctx = this.context(scene);
    if ((ctx == null))
    {
      return;
    }
    for (let x = 0; (x < ctx.sizeX); (x++))
    {
      for (let z = 0; (z < ctx.sizeZ); (z++))
      {
        let zone = ctx.zones[x][z];
        if ((!zone.initialized))
        {
          zone.unmap();
          (zone.initialized = true);
        }
      }
    }
    GpuPlugin.log.debug("WorldView ready: {}", scene.getWorldViewId());
  }

  getScaledValue(scale, value_) {
    return (((value_ * scale)) | 0);
  }

  glDpiAwareViewport(x, y, width, height) {
    let graphicsConfiguration = this.clientUI.getGraphicsConfiguration();
    let t = graphicsConfiguration.getDefaultTransform();
    glViewport(this.getScaledValue(t.getScaleX(), x), this.getScaledValue(t.getScaleY(), y), this.getScaledValue(t.getScaleX(), width), this.getScaledValue(t.getScaleY(), height));
  }

  getDrawDistance() {
    return Ints.constrainToRange(this.config.drawDistance(), 0, GpuPlugin.MAX_DISTANCE);
  }

  checkGLErrors() {
    if ((!GpuPlugin.log.isDebugEnabled()))
    {
      return;
    }
    for (; ; )
    {
      let err = glGetError();
      if ((err == GL_NO_ERROR))
      {
        return;
      }
      let errStr;
      switch (err) {
        case (typeof GL_INVALID_ENUM === 'undefined' ? null : GL_INVALID_ENUM):
        case (typeof GL_INVALID_VALUE === 'undefined' ? null : GL_INVALID_VALUE):
        case (typeof GL_INVALID_OPERATION === 'undefined' ? null : GL_INVALID_OPERATION):
        case (typeof GL_INVALID_FRAMEBUFFER_OPERATION === 'undefined' ? null : GL_INVALID_FRAMEBUFFER_OPERATION):
        default:
      }
      GpuPlugin.log.debug("glGetError:", new Exception(errStr));
    }
  }

  onCommandExecuted(event) {
    if (__eq(event.getCommand(), "gpumem"))
    {
      let totalSzKb = 0;
      for (let i = 0; (i < this.rts.length); (i++))
      {
        let rt = this.rts[i];
        let szKb = (rt.vaoO.size() + rt.vaoA.size());
        (totalSzKb += szKb);
        GpuPlugin.log.info("RenderThread{}: {}kb", i, szKb);
      }
      GpuPlugin.log.info("Total: {}kb", totalSzKb);
    }
  }

}


export class RenderThread {
  vaoO;
  vaoO;
  tmp = new Float32Array(3);
  modelUploader;

  static __clinitDone = false;
  static __clinit() {
    if (RenderThread.__clinitDone) return;
    RenderThread.__clinitDone = true;
  }

}


export class SceneContext {
  projection = Mat4.identity();
  sizeX = 0;
  sizeX = 0;
  zones;
  cameraX = 0;
  cameraX = 0;
  cameraX = 0;
  minLevel = 0;
  minLevel = 0;
  minLevel = 0;
  hideRoofIds;

  static __ctorParams = {
    2: [{ type: "int" }, { type: "int" }],
  };

  constructor(sizeX, sizeZ) {
    (this.sizeX = sizeX);
    (this.sizeZ = sizeZ);
    (this.zones = new Array(sizeX));
    for (let x = 0; (x < sizeX); (x++))
    {
      for (let z = 0; (z < sizeZ); (z++))
      {
        (this.zones[x][z] = new Zone());
      }
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (SceneContext.__clinitDone) return;
    SceneContext.__clinitDone = true;
  }

  free() {
    for (let x = 0; (x < this.sizeX); (x++))
    {
      for (let z = 0; (z < sizeZ); (z++))
      {
        this.zones[x][z].free();
      }
    }
  }

}

export const MAX_DISTANCE = GpuPlugin.MAX_DISTANCE;
export const MAX_FOG_DEPTH = GpuPlugin.MAX_FOG_DEPTH;
export const uniBase = GpuPlugin.uniBase;
export const uniEntityProj = GpuPlugin.uniEntityProj;
export const uniEntityTint = GpuPlugin.uniEntityTint;

