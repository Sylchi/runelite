import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { ImmutableMultimap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMultimap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { TrailToSpot } from './TrailToSpot.js';

export class HerbiboarSearchSpot {
  static A_MUSHROOM = Object.assign(new HerbiboarSearchSpot(), { __enumName: "A_MUSHROOM" });
  static A_PATCH = Object.assign(new HerbiboarSearchSpot(), { __enumName: "A_PATCH" });
  static B_SEAWEED = Object.assign(new HerbiboarSearchSpot(), { __enumName: "B_SEAWEED" });
  static C_MUSHROOM = Object.assign(new HerbiboarSearchSpot(), { __enumName: "C_MUSHROOM" });
  static C_PATCH = Object.assign(new HerbiboarSearchSpot(), { __enumName: "C_PATCH" });
  static D_PATCH = Object.assign(new HerbiboarSearchSpot(), { __enumName: "D_PATCH" });
  static D_SEAWEED = Object.assign(new HerbiboarSearchSpot(), { __enumName: "D_SEAWEED" });
  static E_MUSHROOM = Object.assign(new HerbiboarSearchSpot(), { __enumName: "E_MUSHROOM" });
  static E_PATCH = Object.assign(new HerbiboarSearchSpot(), { __enumName: "E_PATCH" });
  static F_MUSHROOM = Object.assign(new HerbiboarSearchSpot(), { __enumName: "F_MUSHROOM" });
  static F_PATCH = Object.assign(new HerbiboarSearchSpot(), { __enumName: "F_PATCH" });
  static G_MUSHROOM = Object.assign(new HerbiboarSearchSpot(), { __enumName: "G_MUSHROOM" });
  static G_PATCH = Object.assign(new HerbiboarSearchSpot(), { __enumName: "G_PATCH" });
  static H_SEAWEED_EAST = Object.assign(new HerbiboarSearchSpot(), { __enumName: "H_SEAWEED_EAST" });
  static H_SEAWEED_WEST = Object.assign(new HerbiboarSearchSpot(), { __enumName: "H_SEAWEED_WEST" });
  static I_MUSHROOM = Object.assign(new HerbiboarSearchSpot(), { __enumName: "I_MUSHROOM" });
  static I_PATCH = Object.assign(new HerbiboarSearchSpot(), { __enumName: "I_PATCH" });
  static J_PATCH = Object.assign(new HerbiboarSearchSpot(), { __enumName: "J_PATCH" });
  static K_PATCH = Object.assign(new HerbiboarSearchSpot(), { __enumName: "K_PATCH" });
  name() { return this.__enumName; }
  static values() { return [HerbiboarSearchSpot.A_MUSHROOM, HerbiboarSearchSpot.A_PATCH, HerbiboarSearchSpot.B_SEAWEED, HerbiboarSearchSpot.C_MUSHROOM, HerbiboarSearchSpot.C_PATCH, HerbiboarSearchSpot.D_PATCH, HerbiboarSearchSpot.D_SEAWEED, HerbiboarSearchSpot.E_MUSHROOM, HerbiboarSearchSpot.E_PATCH, HerbiboarSearchSpot.F_MUSHROOM, HerbiboarSearchSpot.F_PATCH, HerbiboarSearchSpot.G_MUSHROOM, HerbiboarSearchSpot.G_PATCH, HerbiboarSearchSpot.H_SEAWEED_EAST, HerbiboarSearchSpot.H_SEAWEED_WEST, HerbiboarSearchSpot.I_MUSHROOM, HerbiboarSearchSpot.I_PATCH, HerbiboarSearchSpot.J_PATCH, HerbiboarSearchSpot.K_PATCH]; }

  static GROUPS;
  static SPOTS;
  static TRAILS;
  group;
  location;
  trails;

  getGroup() {
    return this.group;
  }

  setGroup(v) {
    this.group = v;
  }

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  getTrails() {
    return this.trails;
  }

  setTrails(v) {
    this.trails = v;
  }

  static __ctorParams = {
    3: [{ type: "Group" }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "TrailToSpot", ctor: () => TrailToSpot }],
  };

  constructor(group, location, trails) {
    (this.group = group);
    (this.location = location);
    (this.trails = ImmutableList.copyOf(trails));
  }

  static __clinitDone = false;
  static __clinit() {
    if (HerbiboarSearchSpot.__clinitDone) return;
    HerbiboarSearchSpot.__clinitDone = true;
    let groupBuilder = new ImmutableMultimap.Builder();
    let spotBuilder = new ImmutableSet.Builder();
    let trailBuilder = new ImmutableSet.Builder();
    for (const spot of values())
    {
      groupBuilder.put(spot.getGroup(), spot);
      spotBuilder.add(spot.getLocation());
      for (const trail of spot.getTrails())
      {
        trailBuilder.addAll(trail.getFootprintIds());
      }
    }
    (HerbiboarSearchSpot.GROUPS = groupBuilder.build());
    (HerbiboarSearchSpot.SPOTS = spotBuilder.build());
    (HerbiboarSearchSpot.TRAILS = trailBuilder.build());
  }

  static isTrail(id) {
    HerbiboarSearchSpot.__clinit();
    return HerbiboarSearchSpot.TRAILS.contains(id);
  }

  static isSearchSpot(location) {
    HerbiboarSearchSpot.__clinit();
    return HerbiboarSearchSpot.SPOTS.contains(location);
  }

  static getGroupLocations(group) {
    HerbiboarSearchSpot.__clinit();
    return HerbiboarSearchSpot.GROUPS.get_(group).stream().map(__mref(HerbiboarSearchSpot, "getLocation")).collect(Collectors.toList());
  }

}


export class Group {
  static A = Object.assign(new Group(), { __enumName: "A" });
  static B = Object.assign(new Group(), { __enumName: "B" });
  static C = Object.assign(new Group(), { __enumName: "C" });
  static D = Object.assign(new Group(), { __enumName: "D" });
  static E = Object.assign(new Group(), { __enumName: "E" });
  static F = Object.assign(new Group(), { __enumName: "F" });
  static G = Object.assign(new Group(), { __enumName: "G" });
  static H = Object.assign(new Group(), { __enumName: "H" });
  static I = Object.assign(new Group(), { __enumName: "I" });
  static J = Object.assign(new Group(), { __enumName: "J" });
  static K = Object.assign(new Group(), { __enumName: "K" });
  name() { return this.__enumName; }
  static values() { return [Group.A, Group.B, Group.C, Group.D, Group.E, Group.F, Group.G, Group.H, Group.I, Group.J, Group.K]; }

  static __clinitDone = false;
  static __clinit() {
    if (Group.__clinitDone) return;
    Group.__clinitDone = true;
  }

}

