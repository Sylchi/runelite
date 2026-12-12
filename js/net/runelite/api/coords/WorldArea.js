import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { LocalPoint } from './LocalPoint.js';
import { WorldPoint } from './WorldPoint.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Comparator } from '../../../../../tools/runtime/java/util/Comparator.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../tools/runtime/java/util/stream/Collectors.js';
import { CollisionData } from '../CollisionData.js';
import { CollisionDataFlag } from '../CollisionDataFlag.js';
import { Point } from '../Point.js';
import { Tile } from '../Tile.js';
import { WorldView } from '../WorldView.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class WorldArea {
  x = 0;
  y = 0;
  width = 0;
  height = 0;
  plane = 0;

  static __fieldAnns = {
    x: { type: "int", anns: ["Getter"] },
    y: { type: "int", anns: ["Getter"] },
    width: { type: "int", anns: ["Getter"] },
    height: { type: "int", anns: ["Getter"] },
    plane: { type: "int", anns: ["Getter"] },
  };

  static __ctorParams = {
    5: [{ type: "int" }, { type: "int" }, { type: "int" }, { type: "int" }, { type: "int" }],
    3: [{ type: "WorldPoint", ctor: () => WorldPoint }, { type: "int" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof WorldPoint && typeof __args[1] === 'number' && typeof __args[2] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(x, y, width, height, plane) {
    (this.x = x);
    (this.y = y);
    (this.width = width);
    (this.height = height);
    (this.plane = plane);
  }

  __ctor1(location, width, height) {
    (this.x = location.getX());
    (this.y = location.getY());
    (this.plane = location.getPlane());
    (this.width = width);
    (this.height = height);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldArea.__clinitDone) return;
    WorldArea.__clinitDone = true;
  }

  getAxisDistances(other) {
    let p1 = this.getComparisonPoint(other);
    let p2 = other.getComparisonPoint(this);
    return new Point(Math.abs((p1.getX() - p2.getX())), Math.abs((p1.getY() - p2.getY())));
  }

  distanceTo(...__args) {
    if (__args.length === 1) {
      return this.distanceTo$1(...__args);
      if (__args[0] instanceof WorldPoint) return this.distanceTo$1(...__args);
    }
  }

  distanceTo$1(other) {
    if ((this.getPlane() != other.getPlane()))
    {
      return Integer.MAX_VALUE;
    }
    return this.distanceTo2D(other);
  }

  distanceTo$1(other) {
    return this.distanceTo(other.toWorldArea());
  }

  distanceTo2D(...__args) {
    if (__args.length === 1) {
      return this.distanceTo2D$1(...__args);
      if (__args[0] instanceof WorldPoint) return this.distanceTo2D$1(...__args);
    }
  }

  distanceTo2D$1(other) {
    let distances = this.getAxisDistances(other);
    return Math.max(distances.getX(), distances.getY());
  }

  distanceTo2D$1(other) {
    return this.distanceTo2D(other.toWorldArea());
  }

  contains(worldPoint) {
    return (this.distanceTo(worldPoint) == 0);
  }

  contains2D(worldPoint) {
    return (this.distanceTo2D(worldPoint) == 0);
  }

  isInMeleeDistance(...__args) {
    if (__args.length === 1) {
      return this.isInMeleeDistance$1(...__args);
      if (__args[0] instanceof WorldPoint) return this.isInMeleeDistance$1(...__args);
    }
  }

  isInMeleeDistance$1(other) {
    if (((other == null) || (this.getPlane() != other.getPlane())))
    {
      return false;
    }
    let distances = this.getAxisDistances(other);
    return ((distances.getX() + distances.getY()) == 1);
  }

  isInMeleeDistance$1(other) {
    return this.isInMeleeDistance(other.toWorldArea());
  }

  intersectsWith(other) {
    if ((this.getPlane() != other.getPlane()))
    {
      return false;
    }
    let distances = this.getAxisDistances(other);
    return ((distances.getX() + distances.getY()) == 0);
  }

  canTravelInDirection(...__args) {
    if (__args.length === 3) {
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.canTravelInDirection$3(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.canTravelInDirection$4(...__args);
    }
  }

  canTravelInDirection$3(wv, dx, dy) {
    return this.canTravelInDirection(wv, dx, dy, (x) => true);
  }

  canTravelInDirection$4(wv, dx, dy, extraCondition) {
    (dx = Integer.signum(dx));
    (dy = Integer.signum(dy));
    if (((dx == 0) && (dy == 0)))
    {
      return true;
    }
    let lp = LocalPoint.fromWorld(wv, x, y);
    let startX = (lp.getSceneX() + dx);
    let startY = (lp.getSceneY() + dy);
    let checkX = (startX + ((dx > 0) ? (this.width - 1) : 0));
    let checkY = (startY + ((dy > 0) ? (this.height - 1) : 0));
    let endX = ((startX + this.width) - 1);
    let endY = ((startY + this.height) - 1);
    let xFlags = CollisionDataFlag.BLOCK_MOVEMENT_FULL;
    let yFlags = CollisionDataFlag.BLOCK_MOVEMENT_FULL;
    let xyFlags = CollisionDataFlag.BLOCK_MOVEMENT_FULL;
    let xWallFlagsSouth = CollisionDataFlag.BLOCK_MOVEMENT_FULL;
    let xWallFlagsNorth = CollisionDataFlag.BLOCK_MOVEMENT_FULL;
    let yWallFlagsWest = CollisionDataFlag.BLOCK_MOVEMENT_FULL;
    let yWallFlagsEast = CollisionDataFlag.BLOCK_MOVEMENT_FULL;
    if ((dx < 0))
    {
      (xFlags |= CollisionDataFlag.BLOCK_MOVEMENT_EAST);
      (xWallFlagsSouth |= (CollisionDataFlag.BLOCK_MOVEMENT_SOUTH | CollisionDataFlag.BLOCK_MOVEMENT_SOUTH_EAST));
      (xWallFlagsNorth |= (CollisionDataFlag.BLOCK_MOVEMENT_NORTH | CollisionDataFlag.BLOCK_MOVEMENT_NORTH_EAST));
    }
    if ((dx > 0))
    {
      (xFlags |= CollisionDataFlag.BLOCK_MOVEMENT_WEST);
      (xWallFlagsSouth |= (CollisionDataFlag.BLOCK_MOVEMENT_SOUTH | CollisionDataFlag.BLOCK_MOVEMENT_SOUTH_WEST));
      (xWallFlagsNorth |= (CollisionDataFlag.BLOCK_MOVEMENT_NORTH | CollisionDataFlag.BLOCK_MOVEMENT_NORTH_WEST));
    }
    if ((dy < 0))
    {
      (yFlags |= CollisionDataFlag.BLOCK_MOVEMENT_NORTH);
      (yWallFlagsWest |= (CollisionDataFlag.BLOCK_MOVEMENT_WEST | CollisionDataFlag.BLOCK_MOVEMENT_NORTH_WEST));
      (yWallFlagsEast |= (CollisionDataFlag.BLOCK_MOVEMENT_EAST | CollisionDataFlag.BLOCK_MOVEMENT_NORTH_EAST));
    }
    if ((dy > 0))
    {
      (yFlags |= CollisionDataFlag.BLOCK_MOVEMENT_SOUTH);
      (yWallFlagsWest |= (CollisionDataFlag.BLOCK_MOVEMENT_WEST | CollisionDataFlag.BLOCK_MOVEMENT_SOUTH_WEST));
      (yWallFlagsEast |= (CollisionDataFlag.BLOCK_MOVEMENT_EAST | CollisionDataFlag.BLOCK_MOVEMENT_SOUTH_EAST));
    }
    if (((dx < 0) && (dy < 0)))
    {
      (xyFlags |= CollisionDataFlag.BLOCK_MOVEMENT_NORTH_EAST);
    }
    if (((dx < 0) && (dy > 0)))
    {
      (xyFlags |= CollisionDataFlag.BLOCK_MOVEMENT_SOUTH_EAST);
    }
    if (((dx > 0) && (dy < 0)))
    {
      (xyFlags |= CollisionDataFlag.BLOCK_MOVEMENT_NORTH_WEST);
    }
    if (((dx > 0) && (dy > 0)))
    {
      (xyFlags |= CollisionDataFlag.BLOCK_MOVEMENT_SOUTH_WEST);
    }
    let collisionData = wv.getCollisionMaps();
    if ((collisionData == null))
    {
      return false;
    }
    let collisionDataFlags = collisionData[this.plane].getFlags();
    if ((dx != 0))
    {
      for (let y = startY; (y <= endY); (y++))
      {
        if ((((collisionDataFlags[checkX][y] & xFlags) != 0) || (!extraCondition.test(WorldPoint.fromScene(wv, checkX, y, this.plane)))))
        {
          return false;
        }
      }
      for (let y = (startY + 1); (y <= endY); (y++))
      {
        if (((collisionDataFlags[checkX][y] & xWallFlagsSouth) != 0))
        {
          return false;
        }
      }
      for (let y = (endY - 1); (y >= startY); (y--))
      {
        if (((collisionDataFlags[checkX][y] & xWallFlagsNorth) != 0))
        {
          return false;
        }
      }
    }
    if ((dy != 0))
    {
      for (let x = startX; (x <= endX); (x++))
      {
        if ((((collisionDataFlags[x][checkY] & yFlags) != 0) || (!extraCondition.test(WorldPoint.fromScene(wv, x, checkY, this.plane)))))
        {
          return false;
        }
      }
      for (let x = (startX + 1); (x <= endX); (x++))
      {
        if (((collisionDataFlags[x][checkY] & yWallFlagsWest) != 0))
        {
          return false;
        }
      }
      for (let x = (endX - 1); (x >= startX); (x--))
      {
        if (((collisionDataFlags[x][checkY] & yWallFlagsEast) != 0))
        {
          return false;
        }
      }
    }
    if (((dx != 0) && (dy != 0)))
    {
      if ((((collisionDataFlags[checkX][checkY] & xyFlags) != 0) || (!extraCondition.test(WorldPoint.fromScene(wv, checkX, checkY, this.plane)))))
      {
        return false;
      }
      if ((this.width == 1))
      {
        if ((((collisionDataFlags[checkX][(checkY - dy)] & xFlags) != 0) && extraCondition.test(WorldPoint.fromScene(wv, checkX, startY, this.plane))))
        {
          return false;
        }
      }
      if ((this.height == 1))
      {
        if ((((collisionDataFlags[(checkX - dx)][checkY] & yFlags) != 0) && extraCondition.test(WorldPoint.fromScene(wv, startX, checkY, this.plane))))
        {
          return false;
        }
      }
    }
    return true;
  }

  getComparisonPoint(other) {
    let x;
    let y;
    if ((other.x <= this.x))
    {
      (x = this.x);
    }
    else
    if ((other.x >= ((this.x + this.width) - 1)))
    {
      (x = ((this.x + this.width) - 1));
    }
    else
    {
      (x = other.x);
    }
    if ((other.y <= this.y))
    {
      (y = this.y);
    }
    else
    if ((other.y >= ((this.y + this.height) - 1)))
    {
      (y = ((this.y + this.height) - 1));
    }
    else
    {
      (y = other.y);
    }
    return new Point(x, y);
  }

  hasLineOfSightTo(...__args) {
    if (__args.length === 2) {
      return this.hasLineOfSightTo$2(...__args);
      if (__args[1] instanceof WorldPoint) return this.hasLineOfSightTo$2(...__args);
    }
    if (__args.length === 3) {
      return this.hasLineOfSightTo$3(...__args);
    }
  }

  hasLineOfSightTo$2(wv, other) {
    if ((this.plane != other.getPlane()))
    {
      return false;
    }
    let fromEdges = other.getVisibleCandidates(this);
    let toEdges = this.getVisibleCandidates(other);
    let tiles = wv.getScene().getTiles();
    for (const fromPoint of fromEdges)
    {
      for (const toPoint of toEdges)
      {
        let fromLp = LocalPoint.fromWorld(wv, fromPoint);
        let toLp = LocalPoint.fromWorld(wv, toPoint);
        if (((fromLp == null) || (toLp == null)))
        {
          continue;
        }
        let sourceTile = tiles[this.plane][fromLp.getSceneX()][fromLp.getSceneY()];
        let targetTile = tiles[other.getPlane()][toLp.getSceneX()][toLp.getSceneY()];
        if (((sourceTile == null) || (targetTile == null)))
        {
          continue;
        }
        if (WorldArea.hasLineOfSightTo(wv, sourceTile, targetTile))
        {
          return true;
        }
      }
    }
    return false;
  }

  static hasLineOfSightTo$3(wv, from, to) {
    WorldArea.__clinit();
    if ((from.getPlane() != to.getPlane()))
    {
      return false;
    }
    let collisionData = wv.getCollisionMaps();
    if ((collisionData == null))
    {
      return false;
    }
    let z = from.getPlane();
    let collisionDataFlags = collisionData[z].getFlags();
    let p1 = from.getSceneLocation();
    let p2 = to.getSceneLocation();
    if (((p1.getX() == p2.getX()) && (p1.getY() == p2.getY())))
    {
      return true;
    }
    let dx = (p2.getX() - p1.getX());
    let dy = (p2.getY() - p1.getY());
    let dxAbs = Math.abs(dx);
    let dyAbs = Math.abs(dy);
    let xFlags = CollisionDataFlag.BLOCK_LINE_OF_SIGHT_FULL;
    let yFlags = CollisionDataFlag.BLOCK_LINE_OF_SIGHT_FULL;
    if ((dx < 0))
    {
      (xFlags |= CollisionDataFlag.BLOCK_LINE_OF_SIGHT_EAST);
    }
    else
    {
      (xFlags |= CollisionDataFlag.BLOCK_LINE_OF_SIGHT_WEST);
    }
    if ((dy < 0))
    {
      (yFlags |= CollisionDataFlag.BLOCK_LINE_OF_SIGHT_NORTH);
    }
    else
    {
      (yFlags |= CollisionDataFlag.BLOCK_LINE_OF_SIGHT_SOUTH);
    }
    if ((dxAbs > dyAbs))
    {
      let x = p1.getX();
      let yBig = (p1.getY() << 16);
      let slope = (Math.trunc((dy << 16) / dxAbs));
      (yBig += 32768);
      if ((dy < 0))
      {
        (yBig--);
      }
      let direction = ((dx < 0) ? (-1) : 1);
      while ((x != p2.getX()))
      {
        (x += direction);
        let y = (yBig >>> 16);
        if (((collisionDataFlags[x][y] & xFlags) != 0))
        {
          return false;
        }
        (yBig += slope);
        let nextY = (yBig >>> 16);
        if (((nextY != y) && ((collisionDataFlags[x][nextY] & yFlags) != 0)))
        {
          return false;
        }
      }
    }
    else
    {
      let y = p1.getY();
      let xBig = (p1.getX() << 16);
      let slope = (Math.trunc((dx << 16) / dyAbs));
      (xBig += 32768);
      if ((dx < 0))
      {
        (xBig--);
      }
      let direction = ((dy < 0) ? (-1) : 1);
      while ((y != p2.getY()))
      {
        (y += direction);
        let x = (xBig >>> 16);
        if (((collisionDataFlags[x][y] & yFlags) != 0))
        {
          return false;
        }
        (xBig += slope);
        let nextX = (xBig >>> 16);
        if (((nextX != x) && ((collisionDataFlags[nextX][y] & xFlags) != 0)))
        {
          return false;
        }
      }
    }
    return true;
  }

  hasLineOfSightTo$2(wv, other) {
    return WorldArea.hasLineOfSightTo(wv, other.toWorldArea());
  }

  getVisibleCandidates(other) {
    let compPoint = this.getComparisonPoint(other);
    let byDistance = Comparator.comparingInt((p) => p.distanceTo(new WorldPoint(compPoint.getX(), compPoint.getY(), this.getPlane())));
    return other.toWorldPointList().stream().filter((p) => WorldArea.isEdgePoint(other, p)).filter((p) => this.isVisibleCandidate(other, p)).sorted(byDistance).collect(Collectors.toList());
  }

  static isEdgePoint(wa, p) {
    WorldArea.__clinit();
    return ((((p.getX() == wa.getX()) || (p.getX() == ((wa.getX() + wa.getWidth()) - 1))) || (p.getY() == wa.getY())) || (p.getY() == ((wa.getY() + wa.getHeight()) - 1)));
  }

  isVisibleCandidate(other, p) {
    if (this.intersectsWith(other))
    {
      return false;
    }
    if ((((this.getX() + this.getWidth()) - 1) > ((other.getX() + other.getWidth()) - 1)))
    {
      if ((this.getY() < other.getY()))
      {
        return ((p.getX() == ((other.getX() + other.getWidth()) - 1)) || (p.getY() == other.getY()));
      }
      if ((((this.getY() + this.getHeight()) - 1) > ((other.getY() + other.getHeight()) - 1)))
      {
        return ((p.getX() == ((other.getX() + other.getWidth()) - 1)) || (p.getY() == ((other.getY() + other.getHeight()) - 1)));
      }
      return (p.getX() == ((other.getX() + other.getWidth()) - 1));
    }
    else
    if ((this.getX() < other.getX()))
    {
      if ((this.getY() < other.getY()))
      {
        return ((p.getX() == other.getX()) || (p.getY() == other.getY()));
      }
      if ((((this.getY() + this.getHeight()) - 1) > ((other.getY() + other.getHeight()) - 1)))
      {
        return ((p.getX() == other.getX()) || (p.getY() == ((other.getY() + other.getHeight()) - 1)));
      }
      return (p.getX() == other.getX());
    }
    else
    if ((this.getY() > ((other.getY() + other.getHeight()) - 1)))
    {
      return (p.getY() == ((other.getY() + other.getHeight()) - 1));
    }
    else
    if ((this.getY() < other.getY()))
    {
      return (p.getY() == other.getY());
    }
    return false;
  }

  toWorldPoint() {
    return new WorldPoint(this.x, this.y, this.plane);
  }

  toWorldPointList() {
    let list = new ArrayList((this.width * this.height));
    for (let x = 0; (x < this.width); (x++))
    {
      for (let y = 0; (y < this.height); (y++))
      {
        list.add(new WorldPoint((getX() + x), (getY() + y), getPlane()));
      }
    }
    return list;
  }

}

