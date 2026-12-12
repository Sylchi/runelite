import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Point } from '../../../../api/Point.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class WorldMapPoint {
  image;
  worldPoint;
  target;
  imagePoint;
  snapToEdge;
  currentlyEdgeSnapped;
  jumpOnClick;
  name;
  tooltip;

  getImage() {
    return this.image;
  }

  setImage(v) {
    this.image = v;
  }

  getWorldPoint() {
    return this.worldPoint;
  }

  setWorldPoint(v) {
    this.worldPoint = v;
  }

  getTarget() {
    return this.target;
  }

  setTarget(v) {
    this.target = v;
  }

  getImagePoint() {
    return this.imagePoint;
  }

  setImagePoint(v) {
    this.imagePoint = v;
  }

  isSnapToEdge() {
    return this.snapToEdge;
  }

  setSnapToEdge(v) {
    this.snapToEdge = v;
  }

  isCurrentlyEdgeSnapped() {
    return this.currentlyEdgeSnapped;
  }

  setCurrentlyEdgeSnapped(v) {
    this.currentlyEdgeSnapped = v;
  }

  isJumpOnClick() {
    return this.jumpOnClick;
  }

  setJumpOnClick(v) {
    this.jumpOnClick = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getTooltip() {
    return this.tooltip;
  }

  setTooltip(v) {
    this.tooltip = v;
  }

  static __fieldAnns = {
    target: { type: "WorldPoint", anns: ["Nullable"], ctor: () => WorldPoint },
  };

  static __ctorParams = {
    2: [{ type: "WorldPoint", ctor: () => WorldPoint }, { type: "BufferedImage", ctor: () => BufferedImage }],
  };

  constructor(worldPoint, image) {
    (this.worldPoint = worldPoint);
    (this.image = image);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapPoint.__clinitDone) return;
    WorldMapPoint.__clinitDone = true;
  }

  onEdgeSnap() {
  }

  onEdgeUnsnap() {
  }

}

