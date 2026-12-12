import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BarRenderer } from './BarRenderer.js';
import { StatusBarsConfig } from './StatusBarsConfig.js';
import { Viewport } from './Viewport.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { EnumMap } from '../../../../../../tools/runtime/java/util/EnumMap.js';
import { Client } from '../../../api/Client.js';
import { Experience } from '../../../api/Experience.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { Point } from '../../../api/Point.js';
import { Prayer } from '../../../api/Prayer.js';
import { Skill } from '../../../api/Skill.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { AlternateSprites } from '../../game/AlternateSprites.js';
import { SkillIconManager } from '../../game/SkillIconManager.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { Effect } from '../itemstats/Effect.js';
import { ItemStatChangesService } from '../itemstats/ItemStatChangesService.js';
import { StatChange } from '../itemstats/StatChange.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StatusBarsPlugin } from './StatusBarsPlugin.js';

export class StatusBarsOverlay extends Overlay {
  static __f_PRAYER_COLOR_done = false;
  static get PRAYER_COLOR() {
    if (!StatusBarsOverlay.__f_PRAYER_COLOR_done) { StatusBarsOverlay.__f_PRAYER_COLOR_done = true; StatusBarsOverlay.__f_PRAYER_COLOR = new Color(50, 200, 200, 175); }
    return StatusBarsOverlay.__f_PRAYER_COLOR;
  }
  static set PRAYER_COLOR(v) { StatusBarsOverlay.__f_PRAYER_COLOR = v; StatusBarsOverlay.__f_PRAYER_COLOR_done = true; }
  static __f_ACTIVE_PRAYER_COLOR_done = false;
  static get ACTIVE_PRAYER_COLOR() {
    if (!StatusBarsOverlay.__f_ACTIVE_PRAYER_COLOR_done) { StatusBarsOverlay.__f_ACTIVE_PRAYER_COLOR_done = true; StatusBarsOverlay.__f_ACTIVE_PRAYER_COLOR = new Color(57, 255, 186, 225); }
    return StatusBarsOverlay.__f_ACTIVE_PRAYER_COLOR;
  }
  static set ACTIVE_PRAYER_COLOR(v) { StatusBarsOverlay.__f_ACTIVE_PRAYER_COLOR = v; StatusBarsOverlay.__f_ACTIVE_PRAYER_COLOR_done = true; }
  static __f_HEALTH_COLOR_done = false;
  static get HEALTH_COLOR() {
    if (!StatusBarsOverlay.__f_HEALTH_COLOR_done) { StatusBarsOverlay.__f_HEALTH_COLOR_done = true; StatusBarsOverlay.__f_HEALTH_COLOR = new Color(225, 35, 0, 125); }
    return StatusBarsOverlay.__f_HEALTH_COLOR;
  }
  static set HEALTH_COLOR(v) { StatusBarsOverlay.__f_HEALTH_COLOR = v; StatusBarsOverlay.__f_HEALTH_COLOR_done = true; }
  static __f_POISONED_COLOR_done = false;
  static get POISONED_COLOR() {
    if (!StatusBarsOverlay.__f_POISONED_COLOR_done) { StatusBarsOverlay.__f_POISONED_COLOR_done = true; StatusBarsOverlay.__f_POISONED_COLOR = new Color(0, 145, 0, 150); }
    return StatusBarsOverlay.__f_POISONED_COLOR;
  }
  static set POISONED_COLOR(v) { StatusBarsOverlay.__f_POISONED_COLOR = v; StatusBarsOverlay.__f_POISONED_COLOR_done = true; }
  static __f_VENOMED_COLOR_done = false;
  static get VENOMED_COLOR() {
    if (!StatusBarsOverlay.__f_VENOMED_COLOR_done) { StatusBarsOverlay.__f_VENOMED_COLOR_done = true; StatusBarsOverlay.__f_VENOMED_COLOR = new Color(0, 65, 0, 150); }
    return StatusBarsOverlay.__f_VENOMED_COLOR;
  }
  static set VENOMED_COLOR(v) { StatusBarsOverlay.__f_VENOMED_COLOR = v; StatusBarsOverlay.__f_VENOMED_COLOR_done = true; }
  static __f_HEAL_COLOR_done = false;
  static get HEAL_COLOR() {
    if (!StatusBarsOverlay.__f_HEAL_COLOR_done) { StatusBarsOverlay.__f_HEAL_COLOR_done = true; StatusBarsOverlay.__f_HEAL_COLOR = new Color(255, 112, 6, 150); }
    return StatusBarsOverlay.__f_HEAL_COLOR;
  }
  static set HEAL_COLOR(v) { StatusBarsOverlay.__f_HEAL_COLOR = v; StatusBarsOverlay.__f_HEAL_COLOR_done = true; }
  static __f_PRAYER_HEAL_COLOR_done = false;
  static get PRAYER_HEAL_COLOR() {
    if (!StatusBarsOverlay.__f_PRAYER_HEAL_COLOR_done) { StatusBarsOverlay.__f_PRAYER_HEAL_COLOR_done = true; StatusBarsOverlay.__f_PRAYER_HEAL_COLOR = new Color(57, 255, 186, 75); }
    return StatusBarsOverlay.__f_PRAYER_HEAL_COLOR;
  }
  static set PRAYER_HEAL_COLOR(v) { StatusBarsOverlay.__f_PRAYER_HEAL_COLOR = v; StatusBarsOverlay.__f_PRAYER_HEAL_COLOR_done = true; }
  static __f_ENERGY_HEAL_COLOR_done = false;
  static get ENERGY_HEAL_COLOR() {
    if (!StatusBarsOverlay.__f_ENERGY_HEAL_COLOR_done) { StatusBarsOverlay.__f_ENERGY_HEAL_COLOR_done = true; StatusBarsOverlay.__f_ENERGY_HEAL_COLOR = new Color(199, 118, 0, 218); }
    return StatusBarsOverlay.__f_ENERGY_HEAL_COLOR;
  }
  static set ENERGY_HEAL_COLOR(v) { StatusBarsOverlay.__f_ENERGY_HEAL_COLOR = v; StatusBarsOverlay.__f_ENERGY_HEAL_COLOR_done = true; }
  static __f_RUN_STAMINA_COLOR_done = false;
  static get RUN_STAMINA_COLOR() {
    if (!StatusBarsOverlay.__f_RUN_STAMINA_COLOR_done) { StatusBarsOverlay.__f_RUN_STAMINA_COLOR_done = true; StatusBarsOverlay.__f_RUN_STAMINA_COLOR = new Color(160, 124, 72, 255); }
    return StatusBarsOverlay.__f_RUN_STAMINA_COLOR;
  }
  static set RUN_STAMINA_COLOR(v) { StatusBarsOverlay.__f_RUN_STAMINA_COLOR = v; StatusBarsOverlay.__f_RUN_STAMINA_COLOR_done = true; }
  static __f_SPECIAL_ATTACK_COLOR_done = false;
  static get SPECIAL_ATTACK_COLOR() {
    if (!StatusBarsOverlay.__f_SPECIAL_ATTACK_COLOR_done) { StatusBarsOverlay.__f_SPECIAL_ATTACK_COLOR_done = true; StatusBarsOverlay.__f_SPECIAL_ATTACK_COLOR = new Color(3, 153, 0, 195); }
    return StatusBarsOverlay.__f_SPECIAL_ATTACK_COLOR;
  }
  static set SPECIAL_ATTACK_COLOR(v) { StatusBarsOverlay.__f_SPECIAL_ATTACK_COLOR = v; StatusBarsOverlay.__f_SPECIAL_ATTACK_COLOR_done = true; }
  static __f_ENERGY_COLOR_done = false;
  static get ENERGY_COLOR() {
    if (!StatusBarsOverlay.__f_ENERGY_COLOR_done) { StatusBarsOverlay.__f_ENERGY_COLOR_done = true; StatusBarsOverlay.__f_ENERGY_COLOR = new Color(199, 174, 0, 220); }
    return StatusBarsOverlay.__f_ENERGY_COLOR;
  }
  static set ENERGY_COLOR(v) { StatusBarsOverlay.__f_ENERGY_COLOR = v; StatusBarsOverlay.__f_ENERGY_COLOR_done = true; }
  static __f_DISEASE_COLOR_done = false;
  static get DISEASE_COLOR() {
    if (!StatusBarsOverlay.__f_DISEASE_COLOR_done) { StatusBarsOverlay.__f_DISEASE_COLOR_done = true; StatusBarsOverlay.__f_DISEASE_COLOR = new Color(255, 193, 75, 181); }
    return StatusBarsOverlay.__f_DISEASE_COLOR;
  }
  static set DISEASE_COLOR(v) { StatusBarsOverlay.__f_DISEASE_COLOR = v; StatusBarsOverlay.__f_DISEASE_COLOR_done = true; }
  static __f_PARASITE_COLOR_done = false;
  static get PARASITE_COLOR() {
    if (!StatusBarsOverlay.__f_PARASITE_COLOR_done) { StatusBarsOverlay.__f_PARASITE_COLOR_done = true; StatusBarsOverlay.__f_PARASITE_COLOR = new Color(196, 62, 109, 181); }
    return StatusBarsOverlay.__f_PARASITE_COLOR;
  }
  static set PARASITE_COLOR(v) { StatusBarsOverlay.__f_PARASITE_COLOR = v; StatusBarsOverlay.__f_PARASITE_COLOR_done = true; }
  static __f_HEIGHT_done = false;
  static get HEIGHT() {
    if (!StatusBarsOverlay.__f_HEIGHT_done) { StatusBarsOverlay.__f_HEIGHT_done = true; StatusBarsOverlay.__f_HEIGHT = 252; }
    return StatusBarsOverlay.__f_HEIGHT;
  }
  static set HEIGHT(v) { StatusBarsOverlay.__f_HEIGHT = v; StatusBarsOverlay.__f_HEIGHT_done = true; }
  static __f_RESIZED_BOTTOM_HEIGHT_done = false;
  static get RESIZED_BOTTOM_HEIGHT() {
    if (!StatusBarsOverlay.__f_RESIZED_BOTTOM_HEIGHT_done) { StatusBarsOverlay.__f_RESIZED_BOTTOM_HEIGHT_done = true; StatusBarsOverlay.__f_RESIZED_BOTTOM_HEIGHT = 272; }
    return StatusBarsOverlay.__f_RESIZED_BOTTOM_HEIGHT;
  }
  static set RESIZED_BOTTOM_HEIGHT(v) { StatusBarsOverlay.__f_RESIZED_BOTTOM_HEIGHT = v; StatusBarsOverlay.__f_RESIZED_BOTTOM_HEIGHT_done = true; }
  static __f_RESIZED_BOTTOM_OFFSET_Y_done = false;
  static get RESIZED_BOTTOM_OFFSET_Y() {
    if (!StatusBarsOverlay.__f_RESIZED_BOTTOM_OFFSET_Y_done) { StatusBarsOverlay.__f_RESIZED_BOTTOM_OFFSET_Y_done = true; StatusBarsOverlay.__f_RESIZED_BOTTOM_OFFSET_Y = 12; }
    return StatusBarsOverlay.__f_RESIZED_BOTTOM_OFFSET_Y;
  }
  static set RESIZED_BOTTOM_OFFSET_Y(v) { StatusBarsOverlay.__f_RESIZED_BOTTOM_OFFSET_Y = v; StatusBarsOverlay.__f_RESIZED_BOTTOM_OFFSET_Y_done = true; }
  static __f_RESIZED_BOTTOM_OFFSET_X_done = false;
  static get RESIZED_BOTTOM_OFFSET_X() {
    if (!StatusBarsOverlay.__f_RESIZED_BOTTOM_OFFSET_X_done) { StatusBarsOverlay.__f_RESIZED_BOTTOM_OFFSET_X_done = true; StatusBarsOverlay.__f_RESIZED_BOTTOM_OFFSET_X = 10; }
    return StatusBarsOverlay.__f_RESIZED_BOTTOM_OFFSET_X;
  }
  static set RESIZED_BOTTOM_OFFSET_X(v) { StatusBarsOverlay.__f_RESIZED_BOTTOM_OFFSET_X = v; StatusBarsOverlay.__f_RESIZED_BOTTOM_OFFSET_X_done = true; }
  static __f_MAX_SPECIAL_ATTACK_VALUE_done = false;
  static get MAX_SPECIAL_ATTACK_VALUE() {
    if (!StatusBarsOverlay.__f_MAX_SPECIAL_ATTACK_VALUE_done) { StatusBarsOverlay.__f_MAX_SPECIAL_ATTACK_VALUE_done = true; StatusBarsOverlay.__f_MAX_SPECIAL_ATTACK_VALUE = 100; }
    return StatusBarsOverlay.__f_MAX_SPECIAL_ATTACK_VALUE;
  }
  static set MAX_SPECIAL_ATTACK_VALUE(v) { StatusBarsOverlay.__f_MAX_SPECIAL_ATTACK_VALUE = v; StatusBarsOverlay.__f_MAX_SPECIAL_ATTACK_VALUE_done = true; }
  static __f_MAX_RUN_ENERGY_VALUE_done = false;
  static get MAX_RUN_ENERGY_VALUE() {
    if (!StatusBarsOverlay.__f_MAX_RUN_ENERGY_VALUE_done) { StatusBarsOverlay.__f_MAX_RUN_ENERGY_VALUE_done = true; StatusBarsOverlay.__f_MAX_RUN_ENERGY_VALUE = 100; }
    return StatusBarsOverlay.__f_MAX_RUN_ENERGY_VALUE;
  }
  static set MAX_RUN_ENERGY_VALUE(v) { StatusBarsOverlay.__f_MAX_RUN_ENERGY_VALUE = v; StatusBarsOverlay.__f_MAX_RUN_ENERGY_VALUE_done = true; }
  client;
  plugin;
  config;
  itemStatService;
  skillIconManager;
  spriteManager;
  heartDisease;
  heartPoison;
  heartVenom;
  barRenderers = new EnumMap((StatusBarsConfig.BarMode).class);

  static __ctorParams = {
    6: [{ type: "Client" }, { type: "StatusBarsPlugin", ctor: () => StatusBarsPlugin }, { type: "StatusBarsConfig" }, { type: "SkillIconManager", ctor: () => SkillIconManager }, { type: "ItemStatChangesService" }, { type: "SpriteManager", ctor: () => SpriteManager }],
  };

  constructor(client, plugin, config, skillIconManager, itemstatservice, spriteManager) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
    (this.itemStatService = itemstatservice);
    (this.skillIconManager = skillIconManager);
    (this.spriteManager = spriteManager);
    (this.heartDisease = ImageUtil.loadImageResource((AlternateSprites).class, AlternateSprites.DISEASE_HEART));
    (this.heartPoison = ImageUtil.loadImageResource((AlternateSprites).class, AlternateSprites.POISON_HEART));
    (this.heartVenom = ImageUtil.loadImageResource((AlternateSprites).class, AlternateSprites.VENOM_HEART));
    this.initRenderers();
  }

  static __clinitDone = false;
  static __clinit() {
    if (StatusBarsOverlay.__clinitDone) return;
    StatusBarsOverlay.__clinitDone = true;
  }

  initRenderers() {
    this.barRenderers.put(StatusBarsConfig.BarMode.HITPOINTS, new BarRenderer(() => (this.inLms() ? Experience.MAX_REAL_LEVEL : this.client.getRealSkillLevel(Skill.HITPOINTS)), () => this.client.getBoostedSkillLevel(Skill.HITPOINTS), () => this.getRestoreValue(Skill.HITPOINTS.getName()), () => {
      let poisonState = this.client.getVarpValue(VarPlayerID.POISON);
      if ((poisonState >= 1000000))
      {
        return StatusBarsOverlay.VENOMED_COLOR;
      }
      if ((poisonState > 0))
      {
        return StatusBarsOverlay.POISONED_COLOR;
      }
      if ((this.client.getVarpValue(VarPlayerID.DISEASE) > 0))
      {
        return StatusBarsOverlay.DISEASE_COLOR;
      }
      if ((this.client.getVarbitValue(VarbitID.PARASITE) >= 1))
      {
        return StatusBarsOverlay.PARASITE_COLOR;
      }
      return StatusBarsOverlay.HEALTH_COLOR;
}, () => StatusBarsOverlay.HEAL_COLOR, () => {
      let poisonState = this.client.getVarpValue(VarPlayerID.POISON);
      if (((poisonState > 0) && (poisonState < 50)))
      {
        return this.heartPoison;
      }
      if ((poisonState >= 1000000))
      {
        return this.heartVenom;
      }
      if ((this.client.getVarpValue(VarPlayerID.DISEASE) > 0))
      {
        return this.heartDisease;
      }
      return this.loadSprite(SpriteID.OrbIcon.HITPOINTS);
}));
    this.barRenderers.put(StatusBarsConfig.BarMode.PRAYER, new BarRenderer(() => (this.inLms() ? Experience.MAX_REAL_LEVEL : this.client.getRealSkillLevel(Skill.PRAYER)), () => this.client.getBoostedSkillLevel(Skill.PRAYER), () => this.getRestoreValue(Skill.PRAYER.getName()), () => {
      let prayerColor = StatusBarsOverlay.PRAYER_COLOR;
      for (const pray of Prayer.values())
      {
        if (this.client.isPrayerActive(pray))
        {
          (prayerColor = StatusBarsOverlay.ACTIVE_PRAYER_COLOR);
          break;
        }
      }
      return prayerColor;
}, () => StatusBarsOverlay.PRAYER_HEAL_COLOR, () => this.skillIconManager.getSkillImage(Skill.PRAYER, true)));
    this.barRenderers.put(StatusBarsConfig.BarMode.RUN_ENERGY, new BarRenderer(() => StatusBarsOverlay.MAX_RUN_ENERGY_VALUE, () => (Math.trunc(this.client.getEnergy() / 100)), () => this.getRestoreValue("Run Energy"), () => {
      if ((this.client.getVarbitValue(VarbitID.STAMINA_ACTIVE) != 0))
      {
        return StatusBarsOverlay.RUN_STAMINA_COLOR;
      }
      else
      {
        return StatusBarsOverlay.ENERGY_COLOR;
      }
}, () => StatusBarsOverlay.ENERGY_HEAL_COLOR, () => this.loadSprite(SpriteID.OrbIcon.WALK)));
    this.barRenderers.put(StatusBarsConfig.BarMode.SPECIAL_ATTACK, new BarRenderer(() => StatusBarsOverlay.MAX_SPECIAL_ATTACK_VALUE, () => (Math.trunc(this.client.getVarpValue(VarPlayerID.SA_ENERGY) / 10)), () => 0, () => StatusBarsOverlay.SPECIAL_ATTACK_COLOR, () => null, () => this.loadSprite(SpriteID.OrbIcon.SPECIAL)));
    this.barRenderers.put(StatusBarsConfig.BarMode.WARMTH, new BarRenderer(() => 100, () => (Math.trunc(this.client.getVarbitValue(VarbitID.WINT_WARMTH) / 10)), () => 0, () => new Color(244, 97, 0), () => null, () => this.skillIconManager.getSkillImage(Skill.FIREMAKING, true)));
  }

  render(g) {
    if ((!this.plugin.isBarsDisplayed()))
    {
      return null;
    }
    let curViewport = null;
    let curWidget = null;
    for (const viewport of Viewport.values())
    {
      let viewportWidget = this.client.getWidget(viewport.getViewport());
      if (((viewportWidget != null) && (!viewportWidget.isHidden())))
      {
        (curViewport = viewport);
        (curWidget = viewportWidget);
        break;
      }
    }
    if ((curViewport == null))
    {
      return null;
    }
    let offsetLeft = curViewport.getOffsetLeft();
    let offsetRight = curViewport.getOffsetRight();
    let location = curWidget.getCanvasLocation();
    let width;
    let height;
    let offsetLeftBarX;
    let offsetLeftBarY;
    let offsetRightBarX;
    let offsetRightBarY;
    if ((curViewport == Viewport.RESIZED_BOTTOM))
    {
      (width = this.config.barWidth());
      (height = StatusBarsOverlay.RESIZED_BOTTOM_HEIGHT);
      let barWidthOffset = (width - BarRenderer.DEFAULT_WIDTH);
      (offsetLeftBarX = (((location.getX() + StatusBarsOverlay.RESIZED_BOTTOM_OFFSET_X) - offsetLeft.getX()) - (2 * barWidthOffset)));
      (offsetLeftBarY = ((location.getY() - StatusBarsOverlay.RESIZED_BOTTOM_OFFSET_Y) - offsetLeft.getY()));
      (offsetRightBarX = (((location.getX() + StatusBarsOverlay.RESIZED_BOTTOM_OFFSET_X) - offsetRight.getX()) - barWidthOffset));
      (offsetRightBarY = ((location.getY() - StatusBarsOverlay.RESIZED_BOTTOM_OFFSET_Y) - offsetRight.getY()));
    }
    else
    {
      (width = BarRenderer.DEFAULT_WIDTH);
      (height = StatusBarsOverlay.HEIGHT);
      (offsetLeftBarX = (location.getX() - offsetLeft.getX()));
      (offsetLeftBarY = (location.getY() - offsetLeft.getY()));
      (offsetRightBarX = ((location.getX() - offsetRight.getX()) + curWidget.getWidth()));
      (offsetRightBarY = (location.getY() - offsetRight.getY()));
    }
    let left = this.barRenderers.get_(this.config.leftBarMode());
    let right = this.barRenderers.get_(this.config.rightBarMode());
    if ((left != null))
    {
      left.renderBar(this.config, g, offsetLeftBarX, offsetLeftBarY, width, height);
    }
    if ((right != null))
    {
      right.renderBar(this.config, g, offsetRightBarX, offsetRightBarY, width, height);
    }
    return null;
  }

  getRestoreValue(skill) {
    let menu = this.client.getMenuEntries();
    let menuSize = menu.length;
    if ((menuSize == 0))
    {
      return 0;
    }
    let entry = menu[(menuSize - 1)];
    let widget = entry.getWidget();
    let restoreValue = 0;
    if (((widget != null) && (widget.getId() == InterfaceID.Inventory.ITEMS)))
    {
      let change = this.itemStatService.getItemStatChanges(widget.getItemId());
      if ((change != null))
      {
        for (const c of change.calculate(this.client).getStatChanges())
        {
          let value_ = c.getTheoretical();
          if (((value_ != 0) && __eq(c.getStat().getName(), skill)))
          {
            (restoreValue = value_);
          }
        }
      }
    }
    return restoreValue;
  }

  loadSprite(spriteId) {
    return this.spriteManager.getSprite(spriteId, 0);
  }

  inLms() {
    return (this.client.getWidget(InterfaceID.BrOverlay.CONTENT) != null);
  }

}

