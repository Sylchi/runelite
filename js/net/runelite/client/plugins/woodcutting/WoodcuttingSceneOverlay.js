import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { NPC } from '../../../api/NPC.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { ItemManager } from '../../game/ItemManager.js';
import { FontManager } from '../../ui/FontManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { ProgressPieComponent } from '../../ui/overlay/components/ProgressPieComponent.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { TreeRespawn } from './TreeRespawn.js';
import { WoodcuttingConfig } from './WoodcuttingConfig.js';
import { WoodcuttingPlugin } from './WoodcuttingPlugin.js';

export class WoodcuttingSceneOverlay extends Overlay {
  static __f_ROTTING_LEAVES_done = false;
  static get ROTTING_LEAVES() {
    if (!WoodcuttingSceneOverlay.__f_ROTTING_LEAVES_done) { WoodcuttingSceneOverlay.__f_ROTTING_LEAVES_done = true; WoodcuttingSceneOverlay.__f_ROTTING_LEAVES = new Color(179, 0, 0); }
    return WoodcuttingSceneOverlay.__f_ROTTING_LEAVES;
  }
  static set ROTTING_LEAVES(v) { WoodcuttingSceneOverlay.__f_ROTTING_LEAVES = v; WoodcuttingSceneOverlay.__f_ROTTING_LEAVES_done = true; }
  static __f_GREEN_LEAVES_done = false;
  static get GREEN_LEAVES() {
    if (!WoodcuttingSceneOverlay.__f_GREEN_LEAVES_done) { WoodcuttingSceneOverlay.__f_GREEN_LEAVES_done = true; WoodcuttingSceneOverlay.__f_GREEN_LEAVES = new Color(0, 179, 0); }
    return WoodcuttingSceneOverlay.__f_GREEN_LEAVES;
  }
  static set GREEN_LEAVES(v) { WoodcuttingSceneOverlay.__f_GREEN_LEAVES = v; WoodcuttingSceneOverlay.__f_GREEN_LEAVES_done = true; }
  static __f_DROPPINGS_done = false;
  static get DROPPINGS() {
    if (!WoodcuttingSceneOverlay.__f_DROPPINGS_done) { WoodcuttingSceneOverlay.__f_DROPPINGS_done = true; WoodcuttingSceneOverlay.__f_DROPPINGS = new Color(120, 88, 76); }
    return WoodcuttingSceneOverlay.__f_DROPPINGS;
  }
  static set DROPPINGS(v) { WoodcuttingSceneOverlay.__f_DROPPINGS = v; WoodcuttingSceneOverlay.__f_DROPPINGS_done = true; }
  static __f_WILD_MUSHROOMS_done = false;
  static get WILD_MUSHROOMS() {
    if (!WoodcuttingSceneOverlay.__f_WILD_MUSHROOMS_done) { WoodcuttingSceneOverlay.__f_WILD_MUSHROOMS_done = true; WoodcuttingSceneOverlay.__f_WILD_MUSHROOMS = new Color(220, 220, 220); }
    return WoodcuttingSceneOverlay.__f_WILD_MUSHROOMS;
  }
  static set WILD_MUSHROOMS(v) { WoodcuttingSceneOverlay.__f_WILD_MUSHROOMS = v; WoodcuttingSceneOverlay.__f_WILD_MUSHROOMS_done = true; }
  static __f_SPLINTERED_BARK_done = false;
  static get SPLINTERED_BARK() {
    if (!WoodcuttingSceneOverlay.__f_SPLINTERED_BARK_done) { WoodcuttingSceneOverlay.__f_SPLINTERED_BARK_done = true; WoodcuttingSceneOverlay.__f_SPLINTERED_BARK = new Color(0, 0, 179); }
    return WoodcuttingSceneOverlay.__f_SPLINTERED_BARK;
  }
  static set SPLINTERED_BARK(v) { WoodcuttingSceneOverlay.__f_SPLINTERED_BARK = v; WoodcuttingSceneOverlay.__f_SPLINTERED_BARK_done = true; }
  client;
  config;
  itemManager;
  plugin;

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "WoodcuttingConfig", ctor: () => WoodcuttingConfig }, { type: "ItemManager", ctor: () => ItemManager }, { type: "WoodcuttingPlugin", ctor: () => WoodcuttingPlugin }],
  };

  constructor(client, config, itemManager, plugin) {
    super(...arguments);
    (this.client = client);
    (this.config = config);
    (this.itemManager = itemManager);
    (this.plugin = plugin);
    setLayer(OverlayLayer.ABOVE_SCENE);
    setPosition(OverlayPosition.DYNAMIC);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WoodcuttingSceneOverlay.__clinitDone) return;
    WoodcuttingSceneOverlay.__clinitDone = true;
  }

  render(graphics) {
    this.renderRedwoods(graphics);
    this.renderTimers(graphics);
    this.renderForestryRoots(graphics);
    this.renderForestrySapling(graphics);
    this.renderForestryFlowers(graphics);
    this.renderForestryPoachers(graphics);
    this.renderForestryPheasants(graphics);
    this.renderForestryBeeHive(graphics);
    this.renderEnchantmentRitual(graphics);
    this.renderLeprechaun(graphics);
    return null;
  }

  renderForestryRoots(graphics) {
    if (((!__isEmpty(this.plugin.getRoots())) && this.config.highlightGlowingRoots()))
    {
      for (const treeRoot of this.plugin.getRoots())
      {
        if ((treeRoot.getId() != ObjectID.GATHERING_EVENT_RISING_ROOTS_SPECIAL))
        {
          continue;
        }
        let clickbox = treeRoot.getClickbox();
        if ((clickbox == null))
        {
          continue;
        }
        let color = Color.GREEN;
        graphics.setColor(color);
        graphics.draw(clickbox);
        graphics.setColor(ColorUtil.colorWithAlpha(color, (Math.trunc(color.getAlpha() / 5))));
        graphics.fill(clickbox);
      }
    }
  }

  renderForestrySapling(graphics) {
    if (((!__isEmpty(this.plugin.getSaplingIngredients())) && this.config.highlightMulch()))
    {
      let order = this.plugin.getSaplingOrder();
      let sb = new StringBuilder();
      graphics.setFont(FontManager.getRunescapeBoldFont().deriveFont(16));
      for (const ingredient of this.plugin.getSaplingIngredients())
      {
        let letter;
        let color;
        switch (ingredient.getId()) {
          case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_1:
          case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_2:
          case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_3:
          case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_4A:
          case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_4B:
          case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_4C:
          case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_5:
          default:
        }
        sb.setLength(0);
        sb.append(letter);
        let numSolved = 0;
        let found = false;
        for (let i = 0; (i < order.length); (i++))
        {
          if ((order[i] == ingredient))
          {
            (found = true);
            if ((sb.length == 1))
            {
              sb.append(" -");
            }
            sb.append(32).append((i + 1));
          }
          if ((order[i] != null))
          {
            (numSolved++);
          }
        }
        if (((numSolved >= 3) && (!found)))
        {
          continue;
        }
        let poly = ingredient.getCanvasTilePoly();
        if ((poly != null))
        {
          OverlayUtil.renderPolygon(graphics, poly, color);
        }
        let text = sb.toString();
        let textLocation = ingredient.getCanvasTextLocation(graphics, text, 0);
        if ((textLocation != null))
        {
          OverlayUtil.renderTextLocation(graphics, textLocation, text, Color.WHITE);
        }
      }
    }
  }

  renderForestryFlowers(graphics) {
    if (((!__isEmpty(this.plugin.getFlowers())) && this.config.highlightFlowers()))
    {
      let activeFlowers = this.plugin.getActiveFlowers();
      for (const flower of this.plugin.getFlowers())
      {
        if (((activeFlowers.size() == 2) && (!activeFlowers.contains(flower))))
        {
          continue;
        }
        let poly = flower.getCanvasTilePoly();
        if ((poly != null))
        {
          OverlayUtil.renderPolygon(graphics, poly, Color.YELLOW);
        }
      }
    }
  }

  renderForestryPoachers(graphics) {
    if (((this.plugin.getFoxTrap() != null) && this.config.highlightFoxTrap()))
    {
      let foxTrap = this.plugin.getFoxTrap();
      let poly = foxTrap.getCanvasTilePoly();
      if ((poly != null))
      {
        OverlayUtil.renderPolygon(graphics, poly, Color.RED);
      }
    }
  }

  renderForestryPheasants(graphics) {
    if (((!__isEmpty(this.plugin.getPheasantNests())) && this.config.highlightPheasantNest()))
    {
      for (const nest of this.plugin.getPheasantNests())
      {
        if ((nest.getId() == ObjectID.GATHERING_EVENT_PHEASANT_NEST02))
        {
          let poly = nest.getCanvasTilePoly();
          if ((poly != null))
          {
            OverlayUtil.renderPolygon(graphics, poly, Color.GREEN);
          }
        }
      }
      let forester = this.plugin.getFreakyForester();
      if ((forester != null))
      {
        let poly = forester.getCanvasTilePoly();
        if ((poly != null))
        {
          OverlayUtil.renderPolygon(graphics, poly, Color.GREEN);
        }
      }
    }
  }

  renderForestryBeeHive(graphics) {
    if (((this.plugin.getUnfinishedBeeHive() != null) && this.config.highlightBeeHive()))
    {
      let beehive = this.plugin.getUnfinishedBeeHive();
      let poly = beehive.getCanvasTilePoly();
      if ((poly != null))
      {
        OverlayUtil.renderPolygon(graphics, poly, Color.ORANGE);
      }
    }
  }

  renderEnchantmentRitual(graphics) {
    let solution = this.plugin.solveCircles();
    if (((solution != null) && this.config.highlightRitualCircle()))
    {
      let poly = solution.getCanvasTilePoly();
      if ((poly != null))
      {
        OverlayUtil.renderPolygon(graphics, poly, Color.GREEN);
      }
    }
  }

  renderLeprechaun(graphics) {
    if (((!__isEmpty(this.plugin.getEndOfRainbows())) && this.config.highlightLeprechaunRainbow()))
    {
      for (const rainbow of this.plugin.getEndOfRainbows())
      {
        let poly = rainbow.getCanvasTilePoly();
        if ((poly != null))
        {
          OverlayUtil.renderPolygon(graphics, poly, Color.GREEN);
        }
      }
    }
  }

  renderRedwoods(graphics) {
    if (((this.plugin.getSession() == null) || (!this.config.showRedwoodTrees())))
    {
      return;
    }
    for (const treeObject of this.plugin.getRedwoods())
    {
      if ((treeObject.getWorldLocation().distanceTo(this.client.getLocalPlayer().getWorldLocation()) <= 12))
      {
        OverlayUtil.renderImageLocation(this.client, graphics, treeObject.getLocalLocation(), this.itemManager.getImage(ItemID.REDWOOD_LOGS), 120);
      }
    }
  }

  renderTimers(graphics) {
    let respawns = this.plugin.getRespawns();
    if ((__isEmpty(respawns) || (!this.config.showRespawnTimers())))
    {
      return;
    }
    let now = Instant.now();
    for (const treeRespawn of respawns)
    {
      let minLocation = LocalPoint.fromWorld(this.client, treeRespawn.getWorldLocation());
      if ((minLocation == null))
      {
        continue;
      }
      let centeredLocation = new LocalPoint((minLocation.getX() + (treeRespawn.getLenX() * Perspective.LOCAL_HALF_TILE_SIZE)), (minLocation.getY() + (treeRespawn.getLenY() * Perspective.LOCAL_HALF_TILE_SIZE)));
      let percent = ((now.toEpochMilli() - treeRespawn.getStartTime().toEpochMilli()) / treeRespawn.getRespawnTime());
      let point = Perspective.localToCanvas(this.client, centeredLocation, this.client.getPlane());
      if (((point == null) || (percent > 1)))
      {
        continue;
      }
      let ppc = new ProgressPieComponent();
      ppc.setBorderColor(Color.ORANGE);
      ppc.setFill(Color.YELLOW);
      ppc.setPosition(point);
      ppc.setProgress(percent);
      ppc.render(graphics);
    }
  }

}

