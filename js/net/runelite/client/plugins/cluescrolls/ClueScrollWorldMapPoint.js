import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Point } from '../../../api/Point.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { WorldMapPoint } from '../../ui/overlay/worldmap/WorldMapPoint.js';
import { ClueScrollPlugin } from './ClueScrollPlugin.js';

export class ClueScrollWorldMapPoint extends WorldMapPoint {
  plugin;
  clueScrollWorldImage;
  clueScrollWorldImagePoint;

  static __ctorParams = {
    2: [{ type: "WorldPoint", ctor: () => WorldPoint }, { type: "ClueScrollPlugin", ctor: () => ClueScrollPlugin }],
  };

  constructor(worldPoint, plugin) {
    super(worldPoint, null);
    (this.clueScrollWorldImage = new BufferedImage(plugin.getMapArrow().getWidth(), plugin.getMapArrow().getHeight(), BufferedImage.TYPE_INT_ARGB));
    let graphics = this.clueScrollWorldImage.getGraphics();
    graphics.drawImage(plugin.getMapArrow(), 0, 0, null);
    graphics.drawImage(plugin.getClueScrollImage(), 0, 0, null);
    (this.clueScrollWorldImagePoint = new Point((Math.trunc(this.clueScrollWorldImage.getWidth() / 2)), this.clueScrollWorldImage.getHeight()));
    (this.plugin = plugin);
    this.setSnapToEdge(true);
    this.setJumpOnClick(true);
    this.setName("Clue Scroll");
    this.setImage(this.clueScrollWorldImage);
    this.setImagePoint(this.clueScrollWorldImagePoint);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClueScrollWorldMapPoint.__clinitDone) return;
    ClueScrollWorldMapPoint.__clinitDone = true;
  }

  onEdgeSnap() {
    this.setImage(this.plugin.getClueScrollImage());
    this.setImagePoint(null);
  }

  onEdgeUnsnap() {
    this.setImage(this.clueScrollWorldImage);
    this.setImagePoint(this.clueScrollWorldImagePoint);
  }

}

