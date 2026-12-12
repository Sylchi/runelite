import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PohIcons } from './PohIcons.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Player } from '../../../api/Player.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { PohConfig } from './PohConfig.js';
import { PohPlugin } from './PohPlugin.js';

export class PohOverlay extends Overlay {
  static __f_PORTALS_done = false;
  static get PORTALS() {
    if (!PohOverlay.__f_PORTALS_done) { PohOverlay.__f_PORTALS_done = true; PohOverlay.__f_PORTALS = [PohIcons.LUMBRIDGE, PohIcons.FALADOR, PohIcons.VARROCK, PohIcons.CAMELOT, PohIcons.ARDOUGNE, PohIcons.YANILLE, PohIcons.LUNARISLE, PohIcons.WATERBIRTH, PohIcons.FISHINGGUILD, PohIcons.SENNTISTEN, PohIcons.KHARYLL, PohIcons.ANNAKARL, PohIcons.KOUREND, PohIcons.MARIM, PohIcons.TROLLSTRONGHOLD, PohIcons.CARRALLANGER, PohIcons.CATHERBY, PohIcons.WEISS, PohIcons.GHORROCK, PohIcons.APEATOLLDUNGEON, PohIcons.BARROWS, PohIcons.BATTLEFRONT, PohIcons.CEMETERY, PohIcons.DRAYNORMANOR, PohIcons.FENKENSTRAINSCASTLE, PohIcons.HARMONYISLAND, PohIcons.ARCEUUSLIBRARY, PohIcons.MINDALTAR, PohIcons.SALVEGRAVEYARD, PohIcons.WESTARDOUGNE, PohIcons.CIVITASILLAFORTIS, PohIcons.TROLLHEIM, PohIcons.PADDEWWA, PohIcons.LASSAR, PohIcons.DAREEYAK, PohIcons.OURANIA, PohIcons.BARBARIAN, PohIcons.KHAZARD, PohIcons.ICEPLATEAU, PohIcons.RESPAWN, PohIcons.BOAT]; }
    return PohOverlay.__f_PORTALS;
  }
  static set PORTALS(v) { PohOverlay.__f_PORTALS = v; PohOverlay.__f_PORTALS_done = true; }
  static __f_MAX_DISTANCE_done = false;
  static get MAX_DISTANCE() {
    if (!PohOverlay.__f_MAX_DISTANCE_done) { PohOverlay.__f_MAX_DISTANCE_done = true; PohOverlay.__f_MAX_DISTANCE = 2350; }
    return PohOverlay.__f_MAX_DISTANCE;
  }
  static set MAX_DISTANCE(v) { PohOverlay.__f_MAX_DISTANCE = v; PohOverlay.__f_MAX_DISTANCE_done = true; }
  iconList = new ArrayList();
  client;
  config;
  plugin;

  static __fieldAnns = {
    iconList: { type: "List", anns: ["Getter"], ctor: () => List },
  };

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "PohConfig", ctor: () => PohConfig }, { type: "PohPlugin", ctor: () => PohPlugin }],
  };

  constructor(client, config, plugin) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PohOverlay.__clinitDone) return;
    PohOverlay.__clinitDone = true;
  }

  render(graphics) {
    let player = this.client.getLocalPlayer();
    if ((player == null))
    {
      return null;
    }
    let localLocation = player.getLocalLocation();
    this.plugin.getPohObjects().forEach((object, tile) => {
      let location = object.getLocalLocation();
      if (((tile.getPlane() == this.client.getPlane()) && (localLocation.distanceTo(location) <= PohOverlay.MAX_DISTANCE)))
      {
        let icon = PohIcons.getIcon(object.getId());
        if (((icon != null) && this.iconList.contains(icon)))
        {
          let minimapLoc = Perspective.getMiniMapImageLocation(this.client, object.getLocalLocation(), icon.getImage());
          if ((minimapLoc != null))
          {
            graphics.drawImage(icon.getImage(), minimapLoc.getX(), minimapLoc.getY(), null);
          }
        }
      }
});
    return null;
  }

  updateConfig() {
    this.iconList.clear();
    if (this.config.showPortals())
    {
      Collections.addAll(this.iconList, PohOverlay.PORTALS);
    }
    if (this.config.showAltar())
    {
      this.iconList.add(PohIcons.ALTAR);
    }
    if (this.config.showGlory())
    {
      this.iconList.add(PohIcons.GLORY);
    }
    if (this.config.showRepairStand())
    {
      this.iconList.add(PohIcons.REPAIR);
    }
    if (this.config.showPools())
    {
      this.iconList.add(PohIcons.POOLS);
    }
    if (this.config.showExitPortal())
    {
      this.iconList.add(PohIcons.EXITPORTAL);
    }
    if (this.config.showSpellbook())
    {
      this.iconList.add(PohIcons.SPELLBOOKALTAR);
    }
    if (this.config.showJewelleryBox())
    {
      this.iconList.add(PohIcons.JEWELLERYBOX);
    }
    if (this.config.showMagicTravel())
    {
      this.iconList.add(PohIcons.MAGICTRAVEL);
    }
    if (this.config.showPortalNexus())
    {
      this.iconList.add(PohIcons.PORTALNEXUS);
    }
    if (this.config.showDigsitePendant())
    {
      this.iconList.add(PohIcons.DIGSITEPENDANT);
    }
    if (this.config.showXericsTalisman())
    {
      this.iconList.add(PohIcons.XERICSTALISMAN);
    }
    if (this.config.showMythicalCape())
    {
      this.iconList.add(PohIcons.MYTHICALCAPE);
    }
  }

}

