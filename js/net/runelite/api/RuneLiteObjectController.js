import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Renderable } from './Renderable.js';
import { LocalPoint } from './coords/LocalPoint.js';

export class RuneLiteObjectController {
  x = 0;
  y = 0;
  z = 0;
  worldView = (-1);
  level = 0;
  radius = 60;
  drawFrontTilesFirst = false;
  orientation = 0;
  renderMode = Renderable.RENDERMODE_DEFAULT;

  getX() {
    return this.x;
  }

  setX(v) {
    this.x = v;
  }

  getY() {
    return this.y;
  }

  setY(v) {
    this.y = v;
  }

  getZ() {
    return this.z;
  }

  setZ(v) {
    this.z = v;
  }

  getWorldView() {
    return this.worldView;
  }

  setWorldView(v) {
    this.worldView = v;
  }

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  getRadius() {
    return this.radius;
  }

  setRadius(v) {
    this.radius = v;
  }

  isDrawFrontTilesFirst() {
    return this.drawFrontTilesFirst;
  }

  setDrawFrontTilesFirst(v) {
    this.drawFrontTilesFirst = v;
  }

  getOrientation() {
    return this.orientation;
  }

  setOrientation(v) {
    this.orientation = v;
  }

  getRenderMode() {
    return this.renderMode;
  }

  setRenderMode(v) {
    this.renderMode = v;
  }

  static __fieldAnns = {
    radius: { type: "int", anns: ["Deprecated"] },
    drawFrontTilesFirst: { type: "boolean", anns: ["Deprecated"] },
    renderMode: { type: "int", anns: ["MagicConstant(intValues={Renderable.RENDERMODE_DEFAULT,Renderable.RENDERMODE_SORTED,Renderable.RENDERMODE_SORTED_NO_DEPTH,Renderable.RENDERMODE_UNSORTED,Renderable.RENDERMODE_UNSORTED_NO_DEPTH,})"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteObjectController.__clinitDone) return;
    RuneLiteObjectController.__clinitDone = true;
  }

  setLocation(point, level) {
    setX(point.getX());
    setY(point.getY());
    setWorldView(point.getWorldView());
    setLevel(level);
  }

  getLocation() {
    return new LocalPoint(this.x, this.y, this.worldView);
  }

  tick(ticksSinceLastFrame) {
  }

  getModel() {
  }

}

