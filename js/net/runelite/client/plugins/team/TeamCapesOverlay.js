import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ItemManager } from '../../game/ItemManager.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ComponentOrientation } from '../../ui/overlay/components/ComponentOrientation.js';
import { ImageComponent } from '../../ui/overlay/components/ImageComponent.js';
import { TeamConfig } from './TeamConfig.js';
import { TeamPlugin } from './TeamPlugin.js';

export class TeamCapesOverlay extends OverlayPanel {
  plugin;
  config;
  manager;

  static __ctorParams = {
    3: [{ type: "TeamPlugin", ctor: () => TeamPlugin }, { type: "TeamConfig", ctor: () => TeamConfig }, { type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(plugin, config, manager) {
    super(this.plugin);
    setPosition(OverlayPosition.TOP_LEFT);
    setPriority(PRIORITY_LOW);
    (this.plugin = plugin);
    (this.config = config);
    (this.manager = manager);
    panelComponent.setWrap(true);
    panelComponent.setOrientation(ComponentOrientation.HORIZONTAL);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Teamcapes overlay");
  }

  static __clinitDone = false;
  static __clinit() {
    if (TeamCapesOverlay.__clinitDone) return;
    TeamCapesOverlay.__clinitDone = true;
  }

  render(graphics) {
    let teams = this.plugin.getTeams();
    if ((__isEmpty(teams) || (!this.config.teamCapesOverlay())))
    {
      return null;
    }
    for (const team of teams.entrySet())
    {
      if ((team.getValue() < this.config.getMinimumCapeCount()))
      {
        continue;
      }
      let teamcapeNumber = (team.getKey() - 1);
      let itemID;
      if ((teamcapeNumber < 50))
      {
        (itemID = ((2 * teamcapeNumber) + ItemID.WILDERNESS_CAPE_1));
      }
      else
      {
        (itemID = ((3 * (teamcapeNumber - 50)) + ItemID.WILDERNESS_CAPE_ZERO));
      }
      panelComponent.getChildren().add(new ImageComponent(this.manager.getImage(itemID, team.getValue(), true)));
    }
    return super.render(graphics);
  }

}

