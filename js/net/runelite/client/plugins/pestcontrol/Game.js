import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PortalContext } from './PortalContext.js';
import { Rotation } from './Rotation.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { BLUE } from './Portal.js';
import { PURPLE } from './Portal.js';
import { RED } from './Portal.js';
import { YELLOW } from './Portal.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { Portal } from './Portal.js';

export class Game {
  possibleRotations = Rotation.values();
  shieldsDropped = 0;
  purple = new PortalContext(PURPLE);
  blue = new PortalContext(BLUE);
  yellow = new PortalContext(YELLOW);
  red = new PortalContext(RED);

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    purple: { type: "PortalContext", anns: ["Getter"], ctor: () => PortalContext },
    blue: { type: "PortalContext", anns: ["Getter"], ctor: () => PortalContext },
    yellow: { type: "PortalContext", anns: ["Getter"], ctor: () => PortalContext },
    red: { type: "PortalContext", anns: ["Getter"], ctor: () => PortalContext },
  };

  static __clinitDone = false;
  static __clinit() {
    if (Game.__clinitDone) return;
    Game.__clinitDone = true;
  }

  fall(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.fall$1(...__args);
      if (__args[0] instanceof PortalContext) return this.fall$1(...__args);
    }
  }

  fall$1(color) {
    switch (color.toLowerCase()) {
      case "purple":
      case "red":
      case "yellow":
      case "blue":
    }
  }

  fall$1(portal) {
    if ((!portal.isShielded()))
    {
      return;
    }
    Game.log.debug("Shield dropped for {}", portal.getPortal());
    portal.setShielded(false);
    let shieldDrop = (this.shieldsDropped++);
    let rotations = new ArrayList();
    for (const rotation of this.possibleRotations)
    {
      if ((rotation.getPortal(shieldDrop) == portal.getPortal()))
      {
        rotations.add(rotation);
      }
    }
    (this.possibleRotations = rotations.toArray(new Array(rotations.size())));
  }

  die(portal) {
    if (portal.isDead())
    {
      return;
    }
    Game.log.debug("Portal {} died", portal.getPortal());
    portal.setDead(true);
  }

  getNextPortals() {
    let portals = new ArrayList();
    for (const rotation of this.possibleRotations)
    {
      let portal = rotation.getPortal(this.shieldsDropped);
      if (((portal != null) && (!portals.contains(portal))))
      {
        portals.add(portal);
      }
    }
    return portals;
  }

}

