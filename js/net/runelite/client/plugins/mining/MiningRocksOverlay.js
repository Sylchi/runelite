import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Rock } from './Rock.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ProgressPieComponent } from '../../ui/overlay/components/ProgressPieComponent.js';
import { MiningPlugin } from './MiningPlugin.js';
import { RockRespawn } from './RockRespawn.js';

export class MiningRocksOverlay extends Overlay {
  static __f_DAEYALT_MAX_RESPAWN_TIME_done = false;
  static get DAEYALT_MAX_RESPAWN_TIME() {
    if (!MiningRocksOverlay.__f_DAEYALT_MAX_RESPAWN_TIME_done) { MiningRocksOverlay.__f_DAEYALT_MAX_RESPAWN_TIME_done = true; MiningRocksOverlay.__f_DAEYALT_MAX_RESPAWN_TIME = 110; }
    return MiningRocksOverlay.__f_DAEYALT_MAX_RESPAWN_TIME;
  }
  static set DAEYALT_MAX_RESPAWN_TIME(v) { MiningRocksOverlay.__f_DAEYALT_MAX_RESPAWN_TIME = v; MiningRocksOverlay.__f_DAEYALT_MAX_RESPAWN_TIME_done = true; }
  static __f_DAEYALT_MIN_RESPAWN_TIME_done = false;
  static get DAEYALT_MIN_RESPAWN_TIME() {
    if (!MiningRocksOverlay.__f_DAEYALT_MIN_RESPAWN_TIME_done) { MiningRocksOverlay.__f_DAEYALT_MIN_RESPAWN_TIME_done = true; MiningRocksOverlay.__f_DAEYALT_MIN_RESPAWN_TIME = 91; }
    return MiningRocksOverlay.__f_DAEYALT_MIN_RESPAWN_TIME;
  }
  static set DAEYALT_MIN_RESPAWN_TIME(v) { MiningRocksOverlay.__f_DAEYALT_MIN_RESPAWN_TIME = v; MiningRocksOverlay.__f_DAEYALT_MIN_RESPAWN_TIME_done = true; }
  static __f_DAEYALT_RANDOM_PERCENT_THRESHOLD_done = false;
  static get DAEYALT_RANDOM_PERCENT_THRESHOLD() {
    if (!MiningRocksOverlay.__f_DAEYALT_RANDOM_PERCENT_THRESHOLD_done) { MiningRocksOverlay.__f_DAEYALT_RANDOM_PERCENT_THRESHOLD_done = true; MiningRocksOverlay.__f_DAEYALT_RANDOM_PERCENT_THRESHOLD = (MiningRocksOverlay.DAEYALT_MIN_RESPAWN_TIME / MiningRocksOverlay.DAEYALT_MAX_RESPAWN_TIME); }
    return MiningRocksOverlay.__f_DAEYALT_RANDOM_PERCENT_THRESHOLD;
  }
  static set DAEYALT_RANDOM_PERCENT_THRESHOLD(v) { MiningRocksOverlay.__f_DAEYALT_RANDOM_PERCENT_THRESHOLD = v; MiningRocksOverlay.__f_DAEYALT_RANDOM_PERCENT_THRESHOLD_done = true; }
  static __f_DARK_GREEN_done = false;
  static get DARK_GREEN() {
    if (!MiningRocksOverlay.__f_DARK_GREEN_done) { MiningRocksOverlay.__f_DARK_GREEN_done = true; MiningRocksOverlay.__f_DARK_GREEN = new Color(0, 100, 0); }
    return MiningRocksOverlay.__f_DARK_GREEN;
  }
  static set DARK_GREEN(v) { MiningRocksOverlay.__f_DARK_GREEN = v; MiningRocksOverlay.__f_DARK_GREEN_done = true; }
  static __f_MOTHERLODE_UPPER_FLOOR_HEIGHT_done = false;
  static get MOTHERLODE_UPPER_FLOOR_HEIGHT() {
    if (!MiningRocksOverlay.__f_MOTHERLODE_UPPER_FLOOR_HEIGHT_done) { MiningRocksOverlay.__f_MOTHERLODE_UPPER_FLOOR_HEIGHT_done = true; MiningRocksOverlay.__f_MOTHERLODE_UPPER_FLOOR_HEIGHT = (-500); }
    return MiningRocksOverlay.__f_MOTHERLODE_UPPER_FLOOR_HEIGHT;
  }
  static set MOTHERLODE_UPPER_FLOOR_HEIGHT(v) { MiningRocksOverlay.__f_MOTHERLODE_UPPER_FLOOR_HEIGHT = v; MiningRocksOverlay.__f_MOTHERLODE_UPPER_FLOOR_HEIGHT_done = true; }
  client;
  plugin;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "MiningPlugin", ctor: () => MiningPlugin }],
  };

  constructor(client, plugin) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.plugin = plugin);
    (this.client = client);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MiningRocksOverlay.__clinitDone) return;
    MiningRocksOverlay.__clinitDone = true;
  }

  render(graphics) {
    let respawns = this.plugin.getRespawns();
    if (__isEmpty(respawns))
    {
      return null;
    }
    let now = Instant.now();
    for (const rockRespawn of respawns)
    {
      let loc = LocalPoint.fromWorld(this.client, rockRespawn.getWorldPoint());
      if ((loc == null))
      {
        continue;
      }
      let percent = ((now.toEpochMilli() - rockRespawn.getStartTime().toEpochMilli()) / rockRespawn.getRespawnTime());
      let point = Perspective.localToCanvas(this.client, loc, this.client.getPlane(), rockRespawn.getZOffset());
      if (((point == null) || (percent > 1)))
      {
        continue;
      }
      let rock = rockRespawn.getRock();
      let localLocation = this.client.getLocalPlayer().getLocalLocation();
      if (((rock == Rock.MLM_ORE_VEIN) && (this.isUpstairsMotherlode(localLocation) != this.isUpstairsMotherlode(loc))))
      {
        continue;
      }
      let pieFillColor = Color.YELLOW;
      let pieBorderColor = Color.ORANGE;
      if (((rock == Rock.DAEYALT_ESSENCE) && (percent > MiningRocksOverlay.DAEYALT_RANDOM_PERCENT_THRESHOLD)))
      {
        (pieFillColor = Color.GREEN);
        (pieBorderColor = MiningRocksOverlay.DARK_GREEN);
      }
      let ppc = new ProgressPieComponent();
      ppc.setBorderColor(pieBorderColor);
      ppc.setFill(pieFillColor);
      ppc.setPosition(point);
      ppc.setProgress(percent);
      ppc.render(graphics);
    }
    return null;
  }

  isUpstairsMotherlode(localPoint) {
    return (Perspective.getTileHeight(this.client, localPoint, 0) < MiningRocksOverlay.MOTHERLODE_UPPER_FLOOR_HEIGHT);
  }

}

