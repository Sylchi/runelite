import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Point } from '../../../api/Point.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { WorldMapPoint } from '../../ui/overlay/worldmap/WorldMapPoint.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { PartyMember } from '../../party/PartyMember.js';

export class PartyWorldMapPoint extends WorldMapPoint {
  static __f_ARROW_done = false;
  static get ARROW() {
    if (!PartyWorldMapPoint.__f_ARROW_done) { PartyWorldMapPoint.__f_ARROW_done = true; PartyWorldMapPoint.__f_ARROW = ImageUtil.loadImageResource((PartyWorldMapPoint).class, "/util/clue_arrow.png"); }
    return PartyWorldMapPoint.__f_ARROW;
  }
  static set ARROW(v) { PartyWorldMapPoint.__f_ARROW = v; PartyWorldMapPoint.__f_ARROW_done = true; }
  partyImage;
  member;

  static __ctorParams = {
    2: [{ type: "WorldPoint", ctor: () => WorldPoint }, { type: "PartyMember", ctor: () => PartyMember }],
  };

  constructor(worldPoint, member) {
    super(worldPoint, null);
    (this.member = member);
    this.setSnapToEdge(true);
    this.setJumpOnClick(true);
    this.setImagePoint(new Point((Math.trunc(PartyWorldMapPoint.ARROW.getWidth() / 2)), PartyWorldMapPoint.ARROW.getHeight()));
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyWorldMapPoint.__clinitDone) return;
    PartyWorldMapPoint.__clinitDone = true;
  }

  getName() {
    return this.member.getDisplayName();
  }

  getTooltip() {
    return this.member.getDisplayName();
  }

  getImage() {
    if ((((this.partyImage == null) && (this.member != null)) && (this.member.getAvatar() != null)))
    {
      (this.partyImage = new BufferedImage(PartyWorldMapPoint.ARROW.getWidth(), PartyWorldMapPoint.ARROW.getHeight(), BufferedImage.TYPE_INT_ARGB));
      let g = this.partyImage.getGraphics();
      g.drawImage(PartyWorldMapPoint.ARROW, 0, 0, null);
      g.drawImage(ImageUtil.resizeImage(this.member.getAvatar(), 28, 28), 2, 2, null);
    }
    return this.partyImage;
  }

}

