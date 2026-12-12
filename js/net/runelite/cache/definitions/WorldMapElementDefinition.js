import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Position } from '../region/Position.js';

export class WorldMapElementDefinition {
  position;
  offset;
  areaDefinitionId = 0;
  membersOnly;

  getPosition() {
    return this.position;
  }

  setPosition(v) {
    this.position = v;
  }

  getOffset() {
    return this.offset;
  }

  setOffset(v) {
    this.offset = v;
  }

  getAreaDefinitionId() {
    return this.areaDefinitionId;
  }

  setAreaDefinitionId(v) {
    this.areaDefinitionId = v;
  }

  isMembersOnly() {
    return this.membersOnly;
  }

  setMembersOnly(v) {
    this.membersOnly = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapElementDefinition.__clinitDone) return;
    WorldMapElementDefinition.__clinitDone = true;
  }

  getWorldPosition() {
    if ((this.offset == null))
    {
      return new Position(this.position.getX(), this.position.getY(), 0);
    }
    return new Position((this.position.getX() + this.offset.getX()), (this.position.getY() + this.offset.getY()), this.offset.getZ());
  }

}

