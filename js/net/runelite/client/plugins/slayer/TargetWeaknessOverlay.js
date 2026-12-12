import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Task } from './Task.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { NPC } from '../../../api/NPC.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { ItemManager } from '../../game/ItemManager.js';
import { NPCManager } from '../../game/NPCManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { SlayerConfig } from './SlayerConfig.js';
import { SlayerPlugin } from './SlayerPlugin.js';

export class TargetWeaknessOverlay extends Overlay {
  client;
  config;
  plugin;
  itemManager;
  npcManager;

  static __ctorParams = {
    5: [{ type: "Client" }, { type: "SlayerConfig", ctor: () => SlayerConfig }, { type: "SlayerPlugin", ctor: () => SlayerPlugin }, { type: "ItemManager", ctor: () => ItemManager }, { type: "NPCManager", ctor: () => NPCManager }],
  };

  constructor(client, config, plugin, itemManager, npcManager) {
    super(...arguments);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
    (this.itemManager = itemManager);
    (this.npcManager = npcManager);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.UNDER_WIDGETS);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TargetWeaknessOverlay.__clinitDone) return;
    TargetWeaknessOverlay.__clinitDone = true;
  }

  render(graphics) {
    let targets = this.plugin.getTargets();
    if ((__isEmpty(targets) || (!this.config.weaknessPrompt())))
    {
      return null;
    }
    let curTask = Task.getTask(this.plugin.getTaskName());
    if ((((curTask == null) || (curTask.getWeaknessThreshold() < 0)) || (curTask.getWeaknessItem() < 0)))
    {
      return null;
    }
    let threshold = curTask.getWeaknessThreshold();
    let image = this.itemManager.getImage(curTask.getWeaknessItem());
    if ((image == null))
    {
      return null;
    }
    for (const target of targets)
    {
      let currentHealth = this.calculateHealth(target);
      if (((currentHealth >= 0) && (currentHealth <= threshold)))
      {
        this.renderTargetItem(graphics, target, image);
      }
    }
    return null;
  }

  calculateHealth(target) {
    if (((target == null) || (target.getName() == null)))
    {
      return (-1);
    }
    let healthScale = target.getHealthScale();
    let healthRatio = target.getHealthRatio();
    let maxHealth = this.npcManager.getHealth(target.getId());
    if ((((healthRatio < 0) || (healthScale <= 0)) || (maxHealth == null)))
    {
      return (-1);
    }
    return ((((Math.trunc((maxHealth * healthRatio) / healthScale)) + 0.5)) | 0);
  }

  renderTargetItem(graphics, actor, image) {
    let actorPosition = actor.getLocalLocation();
    let offset = (actor.getLogicalHeight() + 40);
    if (((actorPosition == null) || (image == null)))
    {
      return;
    }
    let imageLoc = Perspective.getCanvasImageLocation(this.client, actorPosition, image, offset);
    if ((imageLoc != null))
    {
      OverlayUtil.renderImageLocation(graphics, imageLoc, image);
    }
  }

}

