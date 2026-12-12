import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LocationsDefinition } from '../LocationsDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { Location } from '../../region/Location.js';
import { Position } from '../../region/Position.js';

export class LocationsLoader {
  static __clinitDone = false;
  static __clinit() {
    if (LocationsLoader.__clinitDone) return;
    LocationsLoader.__clinitDone = true;
  }

  load(regionX, regionY, b) {
    let loc = new LocationsDefinition();
    loc.setRegionX(regionX);
    loc.setRegionY(regionY);
    this.loadLocations(loc, b);
    return loc;
  }

  loadLocations(loc, b) {
    let buf = new InputStream(b);
    let id = (-1);
    let idOffset;
    while (((idOffset = buf.readUnsignedIntSmartShortCompat()) != 0))
    {
      (id += idOffset);
      let position = 0;
      let positionOffset;
      while (((positionOffset = buf.readUnsignedShortSmart()) != 0))
      {
        (position += (positionOffset - 1));
        let localY = (position & 63);
        let localX = ((position >> 6) & 63);
        let height = ((position >> 12) & 3);
        let attributes = buf.readUnsignedByte();
        let type = (attributes >> 2);
        let orientation = (attributes & 3);
        loc.getLocations().add(new Location(id, type, orientation, new Position(localX, localY, height)));
      }
    }
  }

}

