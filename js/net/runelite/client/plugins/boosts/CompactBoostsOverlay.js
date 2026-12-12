import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { Skill } from '../../../api/Skill.js';
import { SkillIconManager } from '../../game/SkillIconManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { TextComponent } from '../../ui/overlay/components/TextComponent.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BoostsConfig } from './BoostsConfig.js';
import { BoostsPlugin } from './BoostsPlugin.js';

export class CompactBoostsOverlay extends Overlay {
  static __f_H_PADDING_done = false;
  static get H_PADDING() {
    if (!CompactBoostsOverlay.__f_H_PADDING_done) { CompactBoostsOverlay.__f_H_PADDING_done = true; CompactBoostsOverlay.__f_H_PADDING = 2; }
    return CompactBoostsOverlay.__f_H_PADDING;
  }
  static set H_PADDING(v) { CompactBoostsOverlay.__f_H_PADDING = v; CompactBoostsOverlay.__f_H_PADDING_done = true; }
  static __f_V_PADDING_done = false;
  static get V_PADDING() {
    if (!CompactBoostsOverlay.__f_V_PADDING_done) { CompactBoostsOverlay.__f_V_PADDING_done = true; CompactBoostsOverlay.__f_V_PADDING = 1; }
    return CompactBoostsOverlay.__f_V_PADDING;
  }
  static set V_PADDING(v) { CompactBoostsOverlay.__f_V_PADDING = v; CompactBoostsOverlay.__f_V_PADDING_done = true; }
  static __f_TEXT_WIDTH_done = false;
  static get TEXT_WIDTH() {
    if (!CompactBoostsOverlay.__f_TEXT_WIDTH_done) { CompactBoostsOverlay.__f_TEXT_WIDTH_done = true; CompactBoostsOverlay.__f_TEXT_WIDTH = 22; }
    return CompactBoostsOverlay.__f_TEXT_WIDTH;
  }
  static set TEXT_WIDTH(v) { CompactBoostsOverlay.__f_TEXT_WIDTH = v; CompactBoostsOverlay.__f_TEXT_WIDTH_done = true; }
  static __f_BUFFED_done = false;
  static get BUFFED() {
    if (!CompactBoostsOverlay.__f_BUFFED_done) { CompactBoostsOverlay.__f_BUFFED_done = true; CompactBoostsOverlay.__f_BUFFED = ImageUtil.loadImageResource((CompactBoostsOverlay).class, "buffedsmall.png"); }
    return CompactBoostsOverlay.__f_BUFFED;
  }
  static set BUFFED(v) { CompactBoostsOverlay.__f_BUFFED = v; CompactBoostsOverlay.__f_BUFFED_done = true; }
  static __f_DEBUFFED_done = false;
  static get DEBUFFED() {
    if (!CompactBoostsOverlay.__f_DEBUFFED_done) { CompactBoostsOverlay.__f_DEBUFFED_done = true; CompactBoostsOverlay.__f_DEBUFFED = ImageUtil.loadImageResource((CompactBoostsOverlay).class, "debuffedsmall.png"); }
    return CompactBoostsOverlay.__f_DEBUFFED;
  }
  static set DEBUFFED(v) { CompactBoostsOverlay.__f_DEBUFFED = v; CompactBoostsOverlay.__f_DEBUFFED_done = true; }
  client;
  config;
  plugin;
  skillIconManager;
  curY = 0;
  maxX = 0;

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "BoostsConfig", ctor: () => BoostsConfig }, { type: "BoostsPlugin", ctor: () => BoostsPlugin }, { type: "SkillIconManager", ctor: () => SkillIconManager }],
  };

  constructor(client, config, plugin, skillIconManager) {
    super(this.plugin);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
    (this.skillIconManager = skillIconManager);
    setPosition(OverlayPosition.TOP_LEFT);
    setPriority(PRIORITY_MED);
  }

  static __clinitDone = false;
  static __clinit() {
    if (CompactBoostsOverlay.__clinitDone) return;
    CompactBoostsOverlay.__clinitDone = true;
  }

  render(graphics) {
    let boostedSkills = this.plugin.getSkillsToDisplay();
    if ((!this.config.compactDisplay()))
    {
      return null;
    }
    (this.curY = (this.maxX = 0));
    let fontMetrics = graphics.getFontMetrics();
    let fontHeight = fontMetrics.getHeight();
    for (const skill of boostedSkills)
    {
      let boosted = this.client.getBoostedSkillLevel(skill);
      let base = this.client.getRealSkillLevel(skill);
      let boost = (boosted - base);
      if ((boost == 0))
      {
        continue;
      }
      this.drawBoost(graphics, fontMetrics, fontHeight, this.skillIconManager.getSkillImage(skill, true), this.getTextColor(boost), this.getBoostText(boost, base, boosted));
    }
    let time = this.plugin.getChangeUpTicks();
    if ((time != (-1)))
    {
      this.drawBoost(graphics, fontMetrics, fontHeight, CompactBoostsOverlay.DEBUFFED, ((time < 10) ? Color.RED.brighter() : Color.WHITE), Integer.toString(this.plugin.getChangeTime(time)));
    }
    (time = this.plugin.getChangeDownTicks());
    if ((time != (-1)))
    {
      this.drawBoost(graphics, fontMetrics, fontHeight, CompactBoostsOverlay.BUFFED, ((time < 10) ? Color.RED.brighter() : Color.WHITE), Integer.toString(this.plugin.getChangeTime(time)));
    }
    return new Dimension(this.maxX, this.curY);
  }

  drawBoost(graphics, fontMetrics, fontHeight, image, color, text) {
    graphics.drawImage(image, 0, this.curY, null);
    let stringWidth = fontMetrics.stringWidth(text);
    let textComponent = new TextComponent();
    textComponent.setColor(color);
    textComponent.setText(text);
    textComponent.setOutline(true);
    textComponent.setPosition(new Point(((image.getWidth() + CompactBoostsOverlay.H_PADDING) + (CompactBoostsOverlay.TEXT_WIDTH - stringWidth)), (this.curY + fontHeight)));
    textComponent.render(graphics);
    (this.curY += Math.max(image.getHeight(), fontHeight));
    CompactBoostsOverlay.V_PADDING;
    (this.maxX = Math.max(this.maxX, ((image.getWidth() + CompactBoostsOverlay.H_PADDING) + CompactBoostsOverlay.TEXT_WIDTH)));
  }

  getBoostText(boost, base, boosted) {
    if (this.config.useRelativeBoost())
    {
      return ((boost > 0) ? ("+" + boost) : Integer.toString(boost));
    }
    else
    {
      return Integer.toString(boosted);
    }
  }

  getTextColor(boost) {
    if ((boost < 0))
    {
      return new Color(238, 51, 51);
    }
    return ((boost <= this.config.boostThreshold()) ? Color.YELLOW : Color.GREEN);
  }

}

