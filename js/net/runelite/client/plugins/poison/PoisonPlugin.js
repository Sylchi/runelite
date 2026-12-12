import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PoisonConfig } from './PoisonConfig.js';
import { PoisonInfobox } from './PoisonInfobox.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { AlternateSprites } from '../../game/AlternateSprites.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { Plugin } from '../Plugin.js';
import { FontManager } from '../../ui/FontManager.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PoisonOverlay } from './PoisonOverlay.js';

export class PoisonPlugin extends Plugin {
  static __f_POISON_TICK_MILLIS_done = false;
  static get POISON_TICK_MILLIS() {
    if (!PoisonPlugin.__f_POISON_TICK_MILLIS_done) { PoisonPlugin.__f_POISON_TICK_MILLIS_done = true; PoisonPlugin.__f_POISON_TICK_MILLIS = 18200; }
    return PoisonPlugin.__f_POISON_TICK_MILLIS;
  }
  static set POISON_TICK_MILLIS(v) { PoisonPlugin.__f_POISON_TICK_MILLIS = v; PoisonPlugin.__f_POISON_TICK_MILLIS_done = true; }
  static __f_VENOM_THRESHOLD_done = false;
  static get VENOM_THRESHOLD() {
    if (!PoisonPlugin.__f_VENOM_THRESHOLD_done) { PoisonPlugin.__f_VENOM_THRESHOLD_done = true; PoisonPlugin.__f_VENOM_THRESHOLD = 1000000; }
    return PoisonPlugin.__f_VENOM_THRESHOLD;
  }
  static set VENOM_THRESHOLD(v) { PoisonPlugin.__f_VENOM_THRESHOLD = v; PoisonPlugin.__f_VENOM_THRESHOLD_done = true; }
  static __f_VENOM_MAXIUMUM_DAMAGE_done = false;
  static get VENOM_MAXIUMUM_DAMAGE() {
    if (!PoisonPlugin.__f_VENOM_MAXIUMUM_DAMAGE_done) { PoisonPlugin.__f_VENOM_MAXIUMUM_DAMAGE_done = true; PoisonPlugin.__f_VENOM_MAXIUMUM_DAMAGE = 20; }
    return PoisonPlugin.__f_VENOM_MAXIUMUM_DAMAGE;
  }
  static set VENOM_MAXIUMUM_DAMAGE(v) { PoisonPlugin.__f_VENOM_MAXIUMUM_DAMAGE = v; PoisonPlugin.__f_VENOM_MAXIUMUM_DAMAGE_done = true; }
  static __f_HEART_DISEASE;
  static get HEART_DISEASE() {
    PoisonPlugin.__clinit();
    return PoisonPlugin.__f_HEART_DISEASE;
  }
  static set HEART_DISEASE(v) { PoisonPlugin.__clinit(); PoisonPlugin.__f_HEART_DISEASE = v; }
  static __f_HEART_POISON;
  static get HEART_POISON() {
    PoisonPlugin.__clinit();
    return PoisonPlugin.__f_HEART_POISON;
  }
  static set HEART_POISON(v) { PoisonPlugin.__clinit(); PoisonPlugin.__f_HEART_POISON = v; }
  static __f_HEART_VENOM;
  static get HEART_VENOM() {
    PoisonPlugin.__clinit();
    return PoisonPlugin.__f_HEART_VENOM;
  }
  static set HEART_VENOM(v) { PoisonPlugin.__clinit(); PoisonPlugin.__f_HEART_VENOM = v; }
  client;
  clientThread;
  poisonOverlay;
  overlayManager;
  infoBoxManager;
  spriteManager;
  config;
  lastDamage = 0;
  envenomed;
  infobox;
  poisonNaturalCure;
  nextPoisonTick;
  heart;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    poisonOverlay: { type: "PoisonOverlay", anns: ["Inject"], ctor: () => PoisonOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    spriteManager: { type: "SpriteManager", anns: ["Inject"], ctor: () => SpriteManager },
    config: { type: "PoisonConfig", anns: ["Inject"] },
    lastDamage: { type: "int", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PoisonPlugin.__clinitDone) return;
    PoisonPlugin.__clinitDone = true;
    (PoisonPlugin.HEART_DISEASE = ImageUtil.resizeCanvas(ImageUtil.loadImageResource((AlternateSprites).class, AlternateSprites.DISEASE_HEART), 26, 26));
    (PoisonPlugin.HEART_POISON = ImageUtil.resizeCanvas(ImageUtil.loadImageResource((AlternateSprites).class, AlternateSprites.POISON_HEART), 26, 26));
    (PoisonPlugin.HEART_VENOM = ImageUtil.resizeCanvas(ImageUtil.loadImageResource((AlternateSprites).class, AlternateSprites.VENOM_HEART), 26, 26));
  }

  getConfig(configManager) {
    return configManager.getConfig((PoisonConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.poisonOverlay);
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.clientThread.invoke(__mref(this, "checkHealthIcon"));
    }
  }

  shutDown() {
    this.overlayManager.remove(this.poisonOverlay);
    if ((this.infobox != null))
    {
      this.infoBoxManager.removeInfoBox(this.infobox);
      (this.infobox = null);
    }
    (this.envenomed = false);
    (this.lastDamage = 0);
    (this.poisonNaturalCure = null);
    (this.nextPoisonTick = null);
    this.clientThread.invoke(__mref(this, "resetHealthIcon"));
  }

  onVarbitChanged(event) {
    if ((event.getVarpId() == VarPlayerID.POISON))
    {
      let poisonValue = event.getValue();
      (this.nextPoisonTick = Instant.now().plus(Duration.of_(PoisonPlugin.POISON_TICK_MILLIS, ChronoUnit.MILLIS)));
      let damage = PoisonPlugin.nextDamage(poisonValue);
      (this.lastDamage = damage);
      (this.envenomed = (poisonValue >= PoisonPlugin.VENOM_THRESHOLD));
      if ((poisonValue < PoisonPlugin.VENOM_THRESHOLD))
      {
        (this.poisonNaturalCure = Instant.now().plus(Duration.of_((PoisonPlugin.POISON_TICK_MILLIS * poisonValue), ChronoUnit.MILLIS)));
      }
      else
      {
        (this.poisonNaturalCure = null);
      }
      if (this.config.showInfoboxes())
      {
        if ((this.infobox != null))
        {
          this.infoBoxManager.removeInfoBox(this.infobox);
          (this.infobox = null);
        }
        if ((damage > 0))
        {
          let image = this.getSplat((this.envenomed ? SpriteID.Hitmark.HITSPLAT_DARK_GREEN_VENOM : SpriteID.Hitmark.HITSPLAT_GREEN_POISON), damage);
          if ((image != null))
          {
            (this.infobox = new PoisonInfobox(image, this));
            this.infoBoxManager.addInfoBox(this.infobox);
          }
        }
      }
      this.checkHealthIcon();
    }
    else
    if ((event.getVarpId() == VarPlayerID.DISEASE))
    {
      this.checkHealthIcon();
    }
  }

  onConfigChanged(event) {
    if ((!__eq(event.getGroup(), PoisonConfig.GROUP)))
    {
      return;
    }
    if (((!this.config.showInfoboxes()) && (this.infobox != null)))
    {
      this.infoBoxManager.removeInfoBox(this.infobox);
      (this.infobox = null);
    }
    if (this.config.changeHealthIcon())
    {
      this.clientThread.invoke(__mref(this, "checkHealthIcon"));
    }
    else
    {
      this.clientThread.invoke(__mref(this, "resetHealthIcon"));
    }
  }

  static nextDamage(poisonValue) {
    PoisonPlugin.__clinit();
    let damage;
    if ((poisonValue >= PoisonPlugin.VENOM_THRESHOLD))
    {
      (poisonValue -= (PoisonPlugin.VENOM_THRESHOLD - 3));
      (damage = (poisonValue * 2));
      if ((damage > PoisonPlugin.VENOM_MAXIUMUM_DAMAGE))
      {
        (damage = PoisonPlugin.VENOM_MAXIUMUM_DAMAGE);
      }
    }
    else
    {
      (damage = ((Math.ceil((poisonValue / 5))) | 0));
    }
    return damage;
  }

  getSplat(id, damage) {
    let rawSplat = this.spriteManager.getSprite(id, 0);
    if ((rawSplat == null))
    {
      return null;
    }
    let splat = new BufferedImage(rawSplat.getColorModel(), rawSplat.copyData(null), rawSplat.getColorModel().isAlphaPremultiplied(), null);
    let g = splat.getGraphics();
    g.setFont(FontManager.getRunescapeSmallFont());
    let metrics = g.getFontMetrics();
    let text = String.valueOf(damage);
    let x = (Math.trunc((splat.getWidth() - metrics.stringWidth(text)) / 2));
    let y = ((Math.trunc((splat.getHeight() - metrics.getHeight()) / 2)) + metrics.getAscent());
    g.setColor(Color.BLACK);
    g.drawString(String.valueOf(damage), (x + 1), (y + 1));
    g.setColor(Color.WHITE);
    g.drawString(String.valueOf(damage), x, y);
    return splat;
  }

  static getFormattedTime(endTime) {
    PoisonPlugin.__clinit();
    let timeLeft = Duration.between(Instant.now(), endTime);
    let seconds = (((Math.trunc(timeLeft.toMillis() / 1000))) | 0);
    let minutes = (Math.trunc(seconds / 60));
    let secs = (seconds % 60);
    return String.format("%d:%02d", minutes, secs);
  }

  createTooltip() {
    let line1 = MessageFormat.format("Next {0} damage: {1}</br>Time until damage: {2}", (this.envenomed ? "venom" : "poison"), ColorUtil.wrapWithColorTag(String.valueOf(this.lastDamage), Color.RED), PoisonPlugin.getFormattedTime(this.nextPoisonTick));
    let line2 = (this.envenomed ? "" : MessageFormat.format("</br>Time until cure: {0}", PoisonPlugin.getFormattedTime(this.poisonNaturalCure)));
    return (line1 + line2);
  }

  checkHealthIcon() {
    if ((!this.config.changeHealthIcon()))
    {
      return;
    }
    let newHeart;
    let poison = this.client.getVarpValue(VarPlayerID.POISON);
    if ((poison >= PoisonPlugin.VENOM_THRESHOLD))
    {
      (newHeart = PoisonPlugin.HEART_VENOM);
    }
    else
    if ((poison > 0))
    {
      (newHeart = PoisonPlugin.HEART_POISON);
    }
    else
    if ((this.client.getVarpValue(VarPlayerID.DISEASE) > 0))
    {
      (newHeart = PoisonPlugin.HEART_DISEASE);
    }
    else
    {
      this.resetHealthIcon();
      return;
    }
    if ((newHeart != this.heart))
    {
      (this.heart = newHeart);
      this.client.getWidgetSpriteCache().reset();
      this.client.getSpriteOverrides().put(SpriteID.OrbIcon.HITPOINTS, ImageUtil.getImageSpritePixels(this.heart, this.client));
    }
  }

  resetHealthIcon() {
    if ((this.heart == null))
    {
      return;
    }
    this.client.getWidgetSpriteCache().reset();
    this.client.getSpriteOverrides().remove(SpriteID.OrbIcon.HITPOINTS);
    (this.heart = null);
  }

}

