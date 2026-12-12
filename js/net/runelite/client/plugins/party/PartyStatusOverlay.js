import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { Skill } from '../../../api/Skill.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { PartyMember } from '../../party/PartyMember.js';
import { PartyService } from '../../party/PartyService.js';
import { FontManager } from '../../ui/FontManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PartyConfig } from './PartyConfig.js';

export class PartyStatusOverlay extends Overlay {
  static __f_COLOR_HEALTH_MAX_done = false;
  static get COLOR_HEALTH_MAX() {
    if (!PartyStatusOverlay.__f_COLOR_HEALTH_MAX_done) { PartyStatusOverlay.__f_COLOR_HEALTH_MAX_done = true; PartyStatusOverlay.__f_COLOR_HEALTH_MAX = Color.green; }
    return PartyStatusOverlay.__f_COLOR_HEALTH_MAX;
  }
  static set COLOR_HEALTH_MAX(v) { PartyStatusOverlay.__f_COLOR_HEALTH_MAX = v; PartyStatusOverlay.__f_COLOR_HEALTH_MAX_done = true; }
  static __f_COLOR_HEALTH_MIN_done = false;
  static get COLOR_HEALTH_MIN() {
    if (!PartyStatusOverlay.__f_COLOR_HEALTH_MIN_done) { PartyStatusOverlay.__f_COLOR_HEALTH_MIN_done = true; PartyStatusOverlay.__f_COLOR_HEALTH_MIN = Color.red; }
    return PartyStatusOverlay.__f_COLOR_HEALTH_MIN;
  }
  static set COLOR_HEALTH_MIN(v) { PartyStatusOverlay.__f_COLOR_HEALTH_MIN = v; PartyStatusOverlay.__f_COLOR_HEALTH_MIN_done = true; }
  static __f_COLOR_PRAYER_done = false;
  static get COLOR_PRAYER() {
    if (!PartyStatusOverlay.__f_COLOR_PRAYER_done) { PartyStatusOverlay.__f_COLOR_PRAYER_done = true; PartyStatusOverlay.__f_COLOR_PRAYER = new Color(50, 200, 200); }
    return PartyStatusOverlay.__f_COLOR_PRAYER;
  }
  static set COLOR_PRAYER(v) { PartyStatusOverlay.__f_COLOR_PRAYER = v; PartyStatusOverlay.__f_COLOR_PRAYER_done = true; }
  static __f_COLOR_STAMINA_done = false;
  static get COLOR_STAMINA() {
    if (!PartyStatusOverlay.__f_COLOR_STAMINA_done) { PartyStatusOverlay.__f_COLOR_STAMINA_done = true; PartyStatusOverlay.__f_COLOR_STAMINA = new Color(160, 124, 72); }
    return PartyStatusOverlay.__f_COLOR_STAMINA;
  }
  static set COLOR_STAMINA(v) { PartyStatusOverlay.__f_COLOR_STAMINA = v; PartyStatusOverlay.__f_COLOR_STAMINA_done = true; }
  static __f_COLOR_SPEC_done = false;
  static get COLOR_SPEC() {
    if (!PartyStatusOverlay.__f_COLOR_SPEC_done) { PartyStatusOverlay.__f_COLOR_SPEC_done = true; PartyStatusOverlay.__f_COLOR_SPEC = new Color(225, 225, 0); }
    return PartyStatusOverlay.__f_COLOR_SPEC;
  }
  static set COLOR_SPEC(v) { PartyStatusOverlay.__f_COLOR_SPEC = v; PartyStatusOverlay.__f_COLOR_SPEC_done = true; }
  static __f_OVERLAY_FONT_done = false;
  static get OVERLAY_FONT() {
    if (!PartyStatusOverlay.__f_OVERLAY_FONT_done) { PartyStatusOverlay.__f_OVERLAY_FONT_done = true; PartyStatusOverlay.__f_OVERLAY_FONT = FontManager.getRunescapeBoldFont().deriveFont(16); }
    return PartyStatusOverlay.__f_OVERLAY_FONT;
  }
  static set OVERLAY_FONT(v) { PartyStatusOverlay.__f_OVERLAY_FONT = v; PartyStatusOverlay.__f_OVERLAY_FONT_done = true; }
  client;
  spriteManager;
  config;
  partyService;
  renderHealth = false;
  renderPrayer = false;
  renderStamina = false;
  renderSpec = false;
  renderVeng = false;
  renderSelf = false;

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "SpriteManager", ctor: () => SpriteManager }, { type: "PartyConfig", ctor: () => PartyConfig }, { type: "PartyService", ctor: () => PartyService }],
  };

  constructor(client, spriteManager, config, partyService) {
    super(...arguments);
    (this.client = client);
    (this.spriteManager = spriteManager);
    (this.partyService = partyService);
    (this.config = config);
    this.updateConfig();
    setLayer(OverlayLayer.UNDER_WIDGETS);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_HIGH);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyStatusOverlay.__clinitDone) return;
    PartyStatusOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.partyService.isInParty()))
    {
      return null;
    }
    for (const player of this.client.getPlayers())
    {
      if (((!this.renderSelf) && (player == this.client.getLocalPlayer())))
      {
        continue;
      }
      let partyMember = this.findPartyMember(player);
      if ((partyMember == null))
      {
        continue;
      }
      let renderIx = 0;
      graphics.setFont(PartyStatusOverlay.OVERLAY_FONT);
      if (this.renderHealth)
      {
        let healthRatio = Math.min(1, (partyMember.getStatBoost(Skill.HITPOINTS) / partyMember.getStatBase(Skill.HITPOINTS)));
        let healthColor = ColorUtil.colorLerp(PartyStatusOverlay.COLOR_HEALTH_MIN, PartyStatusOverlay.COLOR_HEALTH_MAX, healthRatio);
        this.renderPlayerOverlay(graphics, player, String.valueOf(partyMember.getStatBoost(Skill.HITPOINTS)), healthColor, (renderIx++));
      }
      if (this.renderPrayer)
      {
        this.renderPlayerOverlay(graphics, player, String.valueOf(partyMember.getStatBoost(Skill.PRAYER)), PartyStatusOverlay.COLOR_PRAYER, (renderIx++));
      }
      if (this.renderStamina)
      {
        this.renderPlayerOverlay(graphics, player, String.valueOf(partyMember.getRunEnergy()), PartyStatusOverlay.COLOR_STAMINA, (renderIx++));
      }
      if (this.renderSpec)
      {
        this.renderPlayerOverlay(graphics, player, String.valueOf(partyMember.getSpecEnergy()), PartyStatusOverlay.COLOR_SPEC, renderIx);
      }
      if ((this.renderVeng && partyMember.isVengeanceActive()))
      {
        let vengIcon = this.spriteManager.getSprite(SpriteID.LunarMagicOn.VENGEANCE_OTHER, 0);
        if ((vengIcon != null))
        {
          this.renderPlayerOverlay(graphics, player, vengIcon);
        }
      }
    }
    return null;
  }

  findPartyMember(p) {
    if (((p == null) || (p.getName() == null)))
    {
      return null;
    }
    return this.partyService.getMemberByDisplayName(p.getName());
  }

  renderPlayerOverlay(...__args) {
    if (__args.length === 5) {
      if (__args[0] instanceof Graphics2D && typeof __args[2] === 'string' && __args[3] instanceof Color && typeof __args[4] === 'number') return this.renderPlayerOverlay$5(...__args);
    }
    if (__args.length === 3) {
      if (__args[0] instanceof Graphics2D && __args[2] instanceof BufferedImage) return this.renderPlayerOverlay$3(...__args);
    }
  }

  renderPlayerOverlay$5(graphics, player, text, color, renderIx) {
    let point = Perspective.localToCanvas(this.client, player.getLocalLocation(), this.client.getPlane(), player.getLogicalHeight());
    if ((point != null))
    {
      let fm = graphics.getFontMetrics();
      let size = fm.getHeight();
      let zOffset = (size * renderIx);
      OverlayUtil.renderTextLocation(graphics, new Point(((point.getX() + size) + 5), (point.getY() + zOffset)), text, color);
    }
  }

  renderPlayerOverlay$3(graphics, player, image) {
    let textLocation = player.getCanvasImageLocation(image, (Math.trunc(player.getLogicalHeight() / 2)));
    if ((textLocation != null))
    {
      OverlayUtil.renderImageLocation(graphics, textLocation, image);
    }
  }

  updateConfig() {
    (this.renderHealth = this.config.statusOverlayHealth());
    (this.renderPrayer = this.config.statusOverlayPrayer());
    (this.renderStamina = this.config.statusOverlayStamina());
    (this.renderSpec = this.config.statusOverlaySpec());
    (this.renderVeng = this.config.statusOverlayVeng());
    (this.renderSelf = this.config.statusOverlayRenderSelf());
  }

}

