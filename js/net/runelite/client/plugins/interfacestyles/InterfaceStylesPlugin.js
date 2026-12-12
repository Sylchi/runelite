import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { HealthbarOverride } from './HealthbarOverride.js';
import { InterfaceStylesConfig } from './InterfaceStylesConfig.js';
import { Skin } from './Skin.js';
import { SpriteOverride } from './SpriteOverride.js';
import { WidgetOffset } from './WidgetOffset.js';
import { WidgetOverride } from './WidgetOverride.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { HealthBarConfig } from '../../../api/HealthBarConfig.js';
import { Menu } from '../../../api/Menu.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { Player } from '../../../api/Player.js';
import { SpritePixels } from '../../../api/SpritePixels.js';
import { BeforeMenuRender } from '../../../api/events/BeforeMenuRender.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { MenuOpened } from '../../../api/events/MenuOpened.js';
import { PostClientTick } from '../../../api/events/PostClientTick.js';
import { PostHealthBarConfig } from '../../../api/events/PostHealthBarConfig.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { Plugin } from '../Plugin.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class InterfaceStylesPlugin extends Plugin {
  client;
  clientThread;
  config;
  spriteManager;
  defaultCrossSprites;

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
    config: { type: "InterfaceStylesConfig", anns: ["Inject"] },
    spriteManager: { type: "SpriteManager", anns: ["Inject"], ctor: () => SpriteManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InterfaceStylesPlugin.__clinitDone) return;
    InterfaceStylesPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((InterfaceStylesConfig).class);
  }

  startUp() {
    this.queueUpdateAllOverrides();
  }

  shutDown() {
    this.clientThread.invoke(() => {
      this.restoreWidgetDimensions();
      this.removeGameframe();
      this.restoreHealthBars();
      this.restoreCrossSprites();
});
  }

  onGameStateChanged(gameStateChanged) {
    if ((gameStateChanged.getGameState() == GameState.STARTING))
    {
      this.queueUpdateAllOverrides();
    }
  }

  queueUpdateAllOverrides() {
    this.clientThread.invoke(() => {
      if ((this.client.getGameState().getState() < GameState.LOGIN_SCREEN.getState()))
      {
        return false;
      }
      this.updateAllOverrides();
      return true;
});
  }

  onConfigChanged(config) {
    if (__eq(config.getGroup(), "interfaceStyles"))
    {
      this.clientThread.invoke(__mref(this, "updateAllOverrides"));
    }
  }

  onMenuOpened(event) {
    if (this.config.condensePlayerOptions())
    {
      this.condensePlayerOptions();
    }
  }

  condensePlayerOptions() {
    let menuEntries = this.client.getMenuEntries();
    let newMenus = new Array(menuEntries.length);
    let newIdx = 0;
    let submenu = null;
    let prev = null;
    let changed = false;
    for (const menuEntry of menuEntries)
    {
      let type = menuEntry.getType();
      let player = menuEntry.getPlayer();
      if (((((player != null) && (type != MenuAction.ITEM_USE_ON_PLAYER)) && (type != MenuAction.WIDGET_TARGET_ON_PLAYER)) && (type != MenuAction.WALK)))
      {
        let option = menuEntry.getOption();
        let deprioritized = menuEntry.isDeprioritized();
        if ((prev != player))
        {
          menuEntry.setOption("");
          menuEntry.setType(MenuAction.RUNELITE_PLAYER);
          menuEntry.setDeprioritized(false);
          (submenu = menuEntry.createSubMenu());
          (newMenus[(newIdx++)] = menuEntry);
        }
        (submenu != null);
        submenu.createMenuEntry((-1)).setIdentifier(menuEntry.getIdentifier()).setOption(option).setTarget(menuEntry.getTarget()).setType(type).setParam0(menuEntry.getParam0()).setParam1(menuEntry.getParam1()).setWorldViewId(menuEntry.getWorldViewId()).setDeprioritized(deprioritized);
        (changed = true);
      }
      else
      {
        (newMenus[(newIdx++)] = menuEntry);
      }
      (prev = player);
    }
    if (changed)
    {
      this.client.setMenuEntries(Arrays.copyOf(newMenus, newIdx));
    }
  }

  onScriptCallbackEvent(event) {
    if ((__eq("forceStackStones", event.getEventName()) && this.config.alwaysStack()))
    {
      let intStack = this.client.getIntStack();
      let intStackSize = this.client.getIntStackSize();
      (intStack[(intStackSize - 1)] = 1);
    }
  }

  onPostClientTick(event) {
    this.adjustWidgetDimensions();
  }

  onPostHealthBarConfig(postHealthBar) {
    if ((!this.config.hdHealthBars()))
    {
      return;
    }
    let healthBar = postHealthBar.getHealthBarConfig();
    let override = HealthbarOverride.get_(healthBar.getHealthBarFrontSpriteId());
    if ((override != null))
    {
      healthBar.setPadding(override.getPadding());
    }
  }

  updateAllOverrides() {
    this.removeGameframe();
    this.overrideSprites();
    this.overrideWidgetSprites();
    this.restoreWidgetDimensions();
    this.adjustWidgetDimensions();
    this.overrideHealthBars();
    this.overrideCrossSprites();
  }

  onBeforeMenuRender(event) {
    if (this.config.hdMenu())
    {
      this.client.draw2010Menu(this.config.menuAlpha());
      event.consume();
    }
    else
    if ((this.config.menuAlpha() != 255))
    {
      this.client.drawOriginalMenu(this.config.menuAlpha());
      event.consume();
    }
  }

  overrideSprites() {
    let configuredSkin = this.config.skin();
    if ((configuredSkin == Skin.DEFAULT))
    {
      return;
    }
    for (const spriteOverride of SpriteOverride.values())
    {
      for (const skin of spriteOverride.getSkin())
      {
        if ((skin == configuredSkin))
        {
          let configSkin = ((skin.getExtendSkin() != null) ? skin.getExtendSkin().toString() : skin.toString());
          let file = (((configSkin + "/") + spriteOverride.getSpriteID()) + ".png");
          let spritePixels = this.getFileSpritePixels(file);
          if ((spriteOverride.getSpriteID() == SpriteID.COMPASS))
          {
            this.client.setCompass(spritePixels);
          }
          else
          {
            this.client.getSpriteOverrides().put(spriteOverride.getSpriteID(), spritePixels);
          }
        }
      }
    }
  }

  restoreSprites() {
    this.client.getWidgetSpriteCache().reset();
    for (const spriteOverride of SpriteOverride.values())
    {
      this.client.getSpriteOverrides().remove(spriteOverride.getSpriteID());
    }
  }

  overrideWidgetSprites() {
    let configuredSkin = this.config.skin();
    if ((configuredSkin == Skin.DEFAULT))
    {
      return;
    }
    for (const widgetOverride of WidgetOverride.values())
    {
      if (((widgetOverride.getSkin() == configuredSkin) || (widgetOverride.getSkin() == configuredSkin.getExtendSkin())))
      {
        let configSkin = ((configuredSkin.getExtendSkin() != null) ? configuredSkin.getExtendSkin().toString() : configuredSkin.toString());
        let file = (((configSkin + "/widget/") + widgetOverride.getName()) + ".png");
        let spritePixels = this.getFileSpritePixels(file);
        if ((spritePixels != null))
        {
          for (const widgetInfo of widgetOverride.getWidgetInfo())
          {
            this.client.getWidgetSpriteOverrides().put(widgetInfo, spritePixels);
          }
        }
      }
    }
  }

  restoreWidgetSprites() {
    for (const widgetOverride of WidgetOverride.values())
    {
      for (const widgetInfo of widgetOverride.getWidgetInfo())
      {
        this.client.getWidgetSpriteOverrides().remove(widgetInfo);
      }
    }
  }

  getFileSpritePixels(file) {
    try {
      InterfaceStylesPlugin.log.debug("Loading: {}", file);
      let image = ImageUtil.loadImageResource(this.getClass(), file);
      return ImageUtil.getImageSpritePixels(image, this.client);
    }
    catch (ex)
    {
      InterfaceStylesPlugin.log.debug("Unable to load image: ", ex);
    }
    return null;
  }

  adjustWidgetDimensions() {
    let skin = this.config.skin();
    if ((skin == Skin.DEFAULT))
    {
      return;
    }
    for (const widgetOffset of WidgetOffset.values())
    {
      if ((widgetOffset.getSkin() != skin))
      {
        continue;
      }
      let widget = this.client.getWidget(widgetOffset.getComponent());
      if ((widget == null))
      {
        continue;
      }
      if (((widgetOffset.getSpriteId() == null) || (widgetOffset.getSpriteId() == widget.getSpriteId())))
      {
        if ((widgetOffset.getOffsetX() != null))
        {
          widget.setRelativeX(widgetOffset.getOffsetX());
        }
        if ((widgetOffset.getOffsetY() != null))
        {
          widget.setRelativeY(widgetOffset.getOffsetY());
        }
        if ((widgetOffset.getWidth() != null))
        {
          widget.setWidth(widgetOffset.getWidth());
        }
        if ((widgetOffset.getHeight() != null))
        {
          widget.setHeight(widgetOffset.getHeight());
        }
      }
    }
  }

  overrideHealthBars() {
    if (this.config.hdHealthBars())
    {
      this.spriteManager.addSpriteOverrides(HealthbarOverride.values());
      this.clientThread.invokeLater(__mref(this.client, "resetHealthBarCaches"));
    }
    else
    {
      this.restoreHealthBars();
    }
  }

  restoreHealthBars() {
    this.spriteManager.removeSpriteOverrides(HealthbarOverride.values());
    this.clientThread.invokeLater(__mref(this.client, "resetHealthBarCaches"));
  }

  overrideCrossSprites() {
    if (this.config.rsCrossSprites())
    {
      if ((this.defaultCrossSprites != null))
      {
        return;
      }
      let crossSprites = this.client.getCrossSprites();
      if ((crossSprites == null))
      {
        return;
      }
      (this.defaultCrossSprites = new Array(crossSprites.length));
      System.arraycopy(crossSprites, 0, this.defaultCrossSprites, 0, this.defaultCrossSprites.length);
      for (let i = 0; (i < crossSprites.length); (i++))
      {
        let newSprite = this.getFileSpritePixels((("rs3/cross_sprites/" + i) + ".png"));
        if ((newSprite == null))
        {
          continue;
        }
        (crossSprites[i] = newSprite);
      }
    }
    else
    {
      this.restoreCrossSprites();
    }
  }

  restoreCrossSprites() {
    if ((this.defaultCrossSprites == null))
    {
      return;
    }
    let crossSprites = this.client.getCrossSprites();
    if (((crossSprites != null) && (this.defaultCrossSprites.length == crossSprites.length)))
    {
      System.arraycopy(this.defaultCrossSprites, 0, crossSprites, 0, this.defaultCrossSprites.length);
    }
    (this.defaultCrossSprites = null);
  }

  restoreWidgetDimensions() {
    for (const widgetOffset of WidgetOffset.values())
    {
      let widget = this.client.getWidget(widgetOffset.getComponent());
      if ((widget != null))
      {
        widget.revalidate();
      }
    }
  }

  removeGameframe() {
    this.restoreSprites();
    this.restoreWidgetSprites();
    let compassImage = this.spriteManager.getSprite(SpriteID.COMPASS, 0);
    if ((compassImage != null))
    {
      let compass = ImageUtil.getImageSpritePixels(compassImage, this.client);
      this.client.setCompass(compass);
    }
  }

}

