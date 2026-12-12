import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { HashMap } from '../../../../../../../tools/runtime/java/util/HashMap.js';
import { HashSet } from '../../../../../../../tools/runtime/java/util/HashSet.js';
import { LinkedList } from '../../../../../../../tools/runtime/java/util/LinkedList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../../api/Client.js';
import { GameState } from '../../../../api/GameState.js';
import { GroundObject } from '../../../../api/GroundObject.js';
import { NPC } from '../../../../api/NPC.js';
import { Perspective } from '../../../../api/Perspective.js';
import { WallObject } from '../../../../api/WallObject.js';
import { Angle } from '../../../../api/coords/Angle.js';
import { Direction } from '../../../../api/coords/Direction.js';
import { LocalPoint } from '../../../../api/coords/LocalPoint.js';
import { WorldArea } from '../../../../api/coords/WorldArea.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { GameStateChanged } from '../../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../../api/events/GameTick.js';
import { GroundObjectSpawned } from '../../../../api/events/GroundObjectSpawned.js';
import { NpcDespawned } from '../../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../../api/events/NpcSpawned.js';
import { WallObjectSpawned } from '../../../../api/events/WallObjectSpawned.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { NpcID } from '../../../../api/gameval/NpcID.js';
import { ObjectID } from '../../../../api/gameval/ObjectID.js';
import { MTAConfig } from '../MTAConfig.js';
import { MTARoom } from '../MTARoom.js';
import { IllegalStateException } from '../../../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class TelekineticRoom extends MTARoom {
  static __f_MAZE_GUARDIAN_MOVING_done = false;
  static get MAZE_GUARDIAN_MOVING() {
    if (!TelekineticRoom.__f_MAZE_GUARDIAN_MOVING_done) { TelekineticRoom.__f_MAZE_GUARDIAN_MOVING_done = true; TelekineticRoom.__f_MAZE_GUARDIAN_MOVING = NpcID.MAGICTRAINING_GUARD_MAZE_MOVING; }
    return TelekineticRoom.__f_MAZE_GUARDIAN_MOVING;
  }
  static set MAZE_GUARDIAN_MOVING(v) { TelekineticRoom.__f_MAZE_GUARDIAN_MOVING = v; TelekineticRoom.__f_MAZE_GUARDIAN_MOVING_done = true; }
  static __f_TELEKINETIC_WALL_done = false;
  static get TELEKINETIC_WALL() {
    if (!TelekineticRoom.__f_TELEKINETIC_WALL_done) { TelekineticRoom.__f_TELEKINETIC_WALL_done = true; TelekineticRoom.__f_TELEKINETIC_WALL = ObjectID.MAGICTRAINING_MINIWALL; }
    return TelekineticRoom.__f_TELEKINETIC_WALL;
  }
  static set TELEKINETIC_WALL(v) { TelekineticRoom.__f_TELEKINETIC_WALL = v; TelekineticRoom.__f_TELEKINETIC_WALL_done = true; }
  static __f_TELEKINETIC_FINISH_done = false;
  static get TELEKINETIC_FINISH() {
    if (!TelekineticRoom.__f_TELEKINETIC_FINISH_done) { TelekineticRoom.__f_TELEKINETIC_FINISH_done = true; TelekineticRoom.__f_TELEKINETIC_FINISH = ObjectID.MAGICTRAINING_MINI_STATUE_PITFALL; }
    return TelekineticRoom.__f_TELEKINETIC_FINISH;
  }
  static set TELEKINETIC_FINISH(v) { TelekineticRoom.__f_TELEKINETIC_FINISH = v; TelekineticRoom.__f_TELEKINETIC_FINISH_done = true; }
  client;
  telekineticWalls = new ArrayList();
  moves = new Stack();
  destination;
  location;
  finishLocation;
  bounds;
  guardian;
  numMazeWalls = 0;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    2: [{ type: "MTAConfig" }, { type: "Client" }],
  };

  constructor(config, client) {
    super(config);
    (this.client = client);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TelekineticRoom.__clinitDone) return;
    TelekineticRoom.__clinitDone = true;
  }

  resetRoom() {
    (this.finishLocation = null);
    this.telekineticWalls.clear();
  }

  onWallObjectSpawned(event) {
    let wall = event.getWallObject();
    if ((wall.getId() != TelekineticRoom.TELEKINETIC_WALL))
    {
      return;
    }
    this.telekineticWalls.add(wall);
  }

  onGameStateChanged(event) {
    if ((event.getGameState() == GameState.LOADING))
    {
      this.resetRoom();
    }
  }

  onGroundObjectSpawned(event) {
    let object = event.getGroundObject();
    if ((object.getId() == TelekineticRoom.TELEKINETIC_FINISH))
    {
      (this.finishLocation = object.getWorldLocation());
    }
  }

  onGameTick(event) {
    if (((!this.inside()) || (!config.telekinetic())))
    {
      (this.numMazeWalls = 0);
      this.moves.clear();
      return;
    }
    if ((this.telekineticWalls.size() != this.numMazeWalls))
    {
      (this.bounds = this.getBounds(this.telekineticWalls.toArray(new Array(0))));
      (this.numMazeWalls = this.telekineticWalls.size());
      this.client.clearHintArrow();
    }
    else
    if ((this.guardian != null))
    {
      let current;
      if ((this.guardian.getId() == TelekineticRoom.MAZE_GUARDIAN_MOVING))
      {
        (this.destination = this.getGuardianDestination());
        (current = WorldPoint.fromLocal(this.client, this.destination));
      }
      else
      {
        (this.destination = null);
        (current = this.guardian.getWorldLocation());
      }
      if (__eq(current, this.location))
      {
        return;
      }
      TelekineticRoom.log.debug("Updating guarding location {} -> {}", this.location, current);
      (this.location = current);
      if (__eq(this.location, this.finishLocation))
      {
        this.client.clearHintArrow();
      }
      else
      {
        TelekineticRoom.log.debug("Rebuilding moves due to guardian move");
        (this.moves = this.build());
      }
    }
    else
    {
      this.client.clearHintArrow();
      this.moves.clear();
    }
  }

  onNpcSpawned(event) {
    let npc = event.getNpc();
    if (((npc.getId() == NpcID.MAGICTRAINING_GUARD_MAZE_INCOMPLETE) || (npc.getId() == TelekineticRoom.MAZE_GUARDIAN_MOVING)))
    {
      (this.guardian = npc);
    }
  }

  onNpcDespawned(event) {
    let npc = event.getNpc();
    if ((npc == this.guardian))
    {
      (this.guardian = null);
    }
  }

  inside() {
    return (this.client.getWidget(InterfaceID.MAGICTRAINING_TELE, 0) != null);
  }

  under(graphics2D) {
    if (((this.inside() && (this.numMazeWalls > 0)) && (this.guardian != null)))
    {
      if ((this.destination != null))
      {
        graphics2D.setColor(Color.ORANGE);
        this.renderLocalPoint(graphics2D, this.destination);
      }
      if ((!__isEmpty(this.moves)))
      {
        if ((this.guardian.getId() == TelekineticRoom.MAZE_GUARDIAN_MOVING))
        {
          graphics2D.setColor(Color.YELLOW);
        }
        else
        if ((this.moves.peek() == this.getPosition()))
        {
          graphics2D.setColor(Color.GREEN);
        }
        else
        {
          graphics2D.setColor(Color.RED);
        }
        let tile = Perspective.getCanvasTilePoly(this.client, this.guardian.getLocalLocation());
        if ((tile != null))
        {
          graphics2D.drawPolygon(tile);
        }
        let optimal = optimal(0);
        if ((optimal != null))
        {
          this.client.setHintArrow(optimal);
          this.renderWorldPoint(graphics2D, optimal);
        }
      }
      if ((this.moves.size() >= 2))
      {
        let optimal = optimal(1);
        if ((optimal != null))
        {
          graphics2D.setColor(Color.CYAN);
          this.renderWorldPoint(graphics2D, optimal);
        }
      }
    }
  }

  optimal(index) {
    let current = this.client.getLocalPlayer().getWorldLocation();
    let next = this.moves.get_(((this.moves.size() - 1) - index));
    let areaNext = this.getIndicatorLine(next);
    let nearestNext = this.nearest(areaNext, current);
    if ((this.moves.size() <= (1 + index)))
    {
      return nearestNext;
    }
    let after = this.moves.get_(((this.moves.size() - 2) - index));
    let areaAfter = this.getIndicatorLine(after);
    let nearestAfter = this.nearest(areaAfter, nearestNext);
    return this.nearest(areaNext, nearestAfter);
  }

  static manhattan(point1, point2) {
    TelekineticRoom.__clinit();
    return (Math.abs((point1.getX() - point2.getX())) + Math.abs((point2.getY() - point1.getY())));
  }

  nearest(area, worldPoint) {
    let dist = Integer.MAX_VALUE;
    let nearest = null;
    for (const areaPoint of area.toWorldPointList())
    {
      let currDist = TelekineticRoom.manhattan(areaPoint, worldPoint);
      if (((nearest == null) || (dist > currDist)))
      {
        (nearest = areaPoint);
        (dist = currDist);
      }
    }
    return nearest;
  }

  renderWorldPoint(graphics, worldPoint) {
    this.renderLocalPoint(graphics, LocalPoint.fromWorld(this.client, worldPoint));
  }

  renderLocalPoint(graphics, local) {
    if ((local != null))
    {
      let canvasTilePoly = Perspective.getCanvasTilePoly(this.client, local);
      if ((canvasTilePoly != null))
      {
        graphics.drawPolygon(canvasTilePoly);
      }
    }
  }

  build(...__args) {
    if (__args.length === 0) {
      return this.build$0(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof WorldPoint) return this.build$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[1] instanceof WorldPoint) return this.build$2(...__args);
    }
  }

  build$0() {
    if ((this.guardian.getId() == TelekineticRoom.MAZE_GUARDIAN_MOVING))
    {
      let converted = WorldPoint.fromLocal(this.client, this.getGuardianDestination());
      return this.build(converted);
    }
    else
    {
      return this.build(this.guardian.getWorldLocation());
    }
  }

  build$1(start) {
    let visit = new LinkedList();
    let closed = new HashSet();
    let scores = new HashMap();
    let edges = new HashMap();
    scores.put(start, 0);
    visit.add(start);
    while ((!__isEmpty(visit)))
    {
      let next = visit.poll();
      closed.add(next);
      let localNext = LocalPoint.fromWorld(this.client, next);
      let neighbours = neighbours(localNext);
      for (const neighbour of neighbours)
      {
        if ((neighbour == null))
        {
          continue;
        }
        let nghbWorld = WorldPoint.fromLocal(this.client, neighbour);
        if (((!__eq(nghbWorld, next)) && (!closed.contains(nghbWorld))))
        {
          let score = (scores.get_(next) + 1);
          if (((!scores.containsKey(nghbWorld)) || (scores.get_(nghbWorld) > score)))
          {
            scores.put(nghbWorld, score);
            edges.put(nghbWorld, next);
            visit.add(nghbWorld);
          }
        }
      }
    }
    return this.build(edges, this.finishLocation);
  }

  build$2(edges, finish) {
    let path = new Stack();
    let current = finish;
    while (edges.containsKey(current))
    {
      let next = edges.get_(current);
      if ((next.getX() > current.getX()))
      {
        path.add(Direction.WEST);
      }
      else
      if ((next.getX() < current.getX()))
      {
        path.add(Direction.EAST);
      }
      else
      if ((next.getY() > current.getY()))
      {
        path.add(Direction.SOUTH);
      }
      else
      {
        path.add(Direction.NORTH);
      }
      (current = next);
    }
    return path;
  }

  getGuardianDestination() {
    let angle = new Angle(this.guardian.getOrientation());
    let facing = angle.getNearestDirection();
    return this.neighbour(this.guardian.getLocalLocation(), facing);
  }

  neighbours(point) {
    return [this.neighbour(point, Direction.NORTH), this.neighbour(point, Direction.SOUTH), this.neighbour(point, Direction.EAST), this.neighbour(point, Direction.WEST)];
  }

  neighbour(point, direction) {
    let worldPoint = WorldPoint.fromLocal(this.client, point);
    let area = worldPoint.toWorldArea();
    let dx;
    let dy;
    switch (direction) {
      case (typeof NORTH === 'undefined' ? null : NORTH):
      case (typeof SOUTH === 'undefined' ? null : SOUTH):
      case (typeof EAST === 'undefined' ? null : EAST):
      case (typeof WEST === 'undefined' ? null : WEST):
      default:
    }
    while (area.canTravelInDirection(this.client.getTopLevelWorldView(), dx, dy))
    {
      (worldPoint = area.toWorldPoint().dx(dx).dy(dy));
      (area = worldPoint.toWorldArea());
    }
    return LocalPoint.fromWorld(this.client, worldPoint);
  }

  getBounds(walls) {
    let minX = Integer.MAX_VALUE;
    let minY = Integer.MAX_VALUE;
    let maxX = Integer.MIN_VALUE;
    let maxY = Integer.MIN_VALUE;
    for (const wall of walls)
    {
      let point = wall.getWorldLocation();
      (minX = Math.min(minX, point.getX()));
      (minY = Math.min(minY, point.getY()));
      (maxX = Math.max(maxX, point.getX()));
      (maxY = Math.max(maxY, point.getY()));
    }
    return new Rectangle(minX, minY, (maxX - minX), (maxY - minY));
  }

  getPosition() {
    let mine = this.client.getLocalPlayer().getWorldLocation();
    if ((((mine.getY() >= this.bounds.getMaxY()) && (mine.getX() < this.bounds.getMaxX())) && (mine.getX() > this.bounds.getX())))
    {
      return Direction.NORTH;
    }
    else
    if ((((mine.getY() <= this.bounds.getY()) && (mine.getX() < this.bounds.getMaxX())) && (mine.getX() > this.bounds.getX())))
    {
      return Direction.SOUTH;
    }
    else
    if ((((mine.getX() >= this.bounds.getMaxX()) && (mine.getY() < this.bounds.getMaxY())) && (mine.getY() > this.bounds.getY())))
    {
      return Direction.EAST;
    }
    else
    if ((((mine.getX() <= this.bounds.getX()) && (mine.getY() < this.bounds.getMaxY())) && (mine.getY() > this.bounds.getY())))
    {
      return Direction.WEST;
    }
    return null;
  }

  getIndicatorLine(direction) {
    switch (direction) {
      case (typeof NORTH === 'undefined' ? null : NORTH):
      case (typeof SOUTH === 'undefined' ? null : SOUTH):
      case (typeof WEST === 'undefined' ? null : WEST):
      case (typeof EAST === 'undefined' ? null : EAST):
    }
    return null;
  }

}

