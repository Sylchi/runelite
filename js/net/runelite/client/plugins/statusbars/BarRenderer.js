import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { FontManager } from '../../ui/FontManager.js';
import { TextComponent } from '../../ui/overlay/components/TextComponent.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StatusBarsConfig } from './StatusBarsConfig.js';

export class BarRenderer {
  static __f_BACKGROUND_done = false;
  static get BACKGROUND() {
    if (!BarRenderer.__f_BACKGROUND_done) { BarRenderer.__f_BACKGROUND_done = true; BarRenderer.__f_BACKGROUND = new Color(0, 0, 0, 150); }
    return BarRenderer.__f_BACKGROUND;
  }
  static set BACKGROUND(v) { BarRenderer.__f_BACKGROUND = v; BarRenderer.__f_BACKGROUND_done = true; }
  static __f_OVERHEAL_COLOR_done = false;
  static get OVERHEAL_COLOR() {
    if (!BarRenderer.__f_OVERHEAL_COLOR_done) { BarRenderer.__f_OVERHEAL_COLOR_done = true; BarRenderer.__f_OVERHEAL_COLOR = new Color(216, 255, 139, 150); }
    return BarRenderer.__f_OVERHEAL_COLOR;
  }
  static set OVERHEAL_COLOR(v) { BarRenderer.__f_OVERHEAL_COLOR = v; BarRenderer.__f_OVERHEAL_COLOR_done = true; }
  static __f_SKILL_ICON_HEIGHT_done = false;
  static get SKILL_ICON_HEIGHT() {
    if (!BarRenderer.__f_SKILL_ICON_HEIGHT_done) { BarRenderer.__f_SKILL_ICON_HEIGHT_done = true; BarRenderer.__f_SKILL_ICON_HEIGHT = 35; }
    return BarRenderer.__f_SKILL_ICON_HEIGHT;
  }
  static set SKILL_ICON_HEIGHT(v) { BarRenderer.__f_SKILL_ICON_HEIGHT = v; BarRenderer.__f_SKILL_ICON_HEIGHT_done = true; }
  static __f_COUNTER_ICON_HEIGHT_done = false;
  static get COUNTER_ICON_HEIGHT() {
    if (!BarRenderer.__f_COUNTER_ICON_HEIGHT_done) { BarRenderer.__f_COUNTER_ICON_HEIGHT_done = true; BarRenderer.__f_COUNTER_ICON_HEIGHT = 18; }
    return BarRenderer.__f_COUNTER_ICON_HEIGHT;
  }
  static set COUNTER_ICON_HEIGHT(v) { BarRenderer.__f_COUNTER_ICON_HEIGHT = v; BarRenderer.__f_COUNTER_ICON_HEIGHT_done = true; }
  static __f_BORDER_SIZE_done = false;
  static get BORDER_SIZE() {
    if (!BarRenderer.__f_BORDER_SIZE_done) { BarRenderer.__f_BORDER_SIZE_done = true; BarRenderer.__f_BORDER_SIZE = 1; }
    return BarRenderer.__f_BORDER_SIZE;
  }
  static set BORDER_SIZE(v) { BarRenderer.__f_BORDER_SIZE = v; BarRenderer.__f_BORDER_SIZE_done = true; }
  static __f_MIN_ICON_AND_COUNTER_WIDTH_done = false;
  static get MIN_ICON_AND_COUNTER_WIDTH() {
    if (!BarRenderer.__f_MIN_ICON_AND_COUNTER_WIDTH_done) { BarRenderer.__f_MIN_ICON_AND_COUNTER_WIDTH_done = true; BarRenderer.__f_MIN_ICON_AND_COUNTER_WIDTH = 16; }
    return BarRenderer.__f_MIN_ICON_AND_COUNTER_WIDTH;
  }
  static set MIN_ICON_AND_COUNTER_WIDTH(v) { BarRenderer.__f_MIN_ICON_AND_COUNTER_WIDTH = v; BarRenderer.__f_MIN_ICON_AND_COUNTER_WIDTH_done = true; }
  static __f_DEFAULT_WIDTH_done = false;
  static get DEFAULT_WIDTH() {
    if (!BarRenderer.__f_DEFAULT_WIDTH_done) { BarRenderer.__f_DEFAULT_WIDTH_done = true; BarRenderer.__f_DEFAULT_WIDTH = 20; }
    return BarRenderer.__f_DEFAULT_WIDTH;
  }
  static set DEFAULT_WIDTH(v) { BarRenderer.__f_DEFAULT_WIDTH = v; BarRenderer.__f_DEFAULT_WIDTH_done = true; }
  static __f_MIN_WIDTH_done = false;
  static get MIN_WIDTH() {
    if (!BarRenderer.__f_MIN_WIDTH_done) { BarRenderer.__f_MIN_WIDTH_done = true; BarRenderer.__f_MIN_WIDTH = 3; }
    return BarRenderer.__f_MIN_WIDTH;
  }
  static set MIN_WIDTH(v) { BarRenderer.__f_MIN_WIDTH = v; BarRenderer.__f_MIN_WIDTH_done = true; }
  static __f_MAX_WIDTH_done = false;
  static get MAX_WIDTH() {
    if (!BarRenderer.__f_MAX_WIDTH_done) { BarRenderer.__f_MAX_WIDTH_done = true; BarRenderer.__f_MAX_WIDTH = 40; }
    return BarRenderer.__f_MAX_WIDTH;
  }
  static set MAX_WIDTH(v) { BarRenderer.__f_MAX_WIDTH = v; BarRenderer.__f_MAX_WIDTH_done = true; }
  maxValueSupplier;
  currentValueSupplier;
  healSupplier;
  colorSupplier;
  healColorSupplier;
  iconSupplier;
  maxValue = 0;
  currentValue = 0;

  static __clinitDone = false;
  static __clinit() {
    if (BarRenderer.__clinitDone) return;
    BarRenderer.__clinitDone = true;
  }

  refreshSkills() {
    (this.maxValue = this.maxValueSupplier.get_());
    (this.currentValue = this.currentValueSupplier.get_());
  }

  renderBar(config, graphics, x, y, width, height) {
    let filledHeight = BarRenderer.getBarHeight(this.maxValue, this.currentValue, height);
    let fill = this.colorSupplier.get_();
    this.refreshSkills();
    graphics.setColor(BarRenderer.BACKGROUND);
    graphics.drawRect(x, y, (width - BarRenderer.BORDER_SIZE), (height - BarRenderer.BORDER_SIZE));
    graphics.fillRect(x, y, width, height);
    graphics.setColor(fill);
    graphics.fillRect((x + BarRenderer.BORDER_SIZE), ((y + BarRenderer.BORDER_SIZE) + (height - filledHeight)), (width - (BarRenderer.BORDER_SIZE * 2)), (filledHeight - (BarRenderer.BORDER_SIZE * 2)));
    if (config.enableRestorationBars())
    {
      this.renderRestore(graphics, x, y, width, height);
    }
    if ((config.enableSkillIcon() || config.enableCounter()))
    {
      this.renderIconsAndCounters(config, graphics, x, y, width);
    }
  }

  renderIconsAndCounters(config, graphics, x, y, width) {
    if ((width < BarRenderer.MIN_ICON_AND_COUNTER_WIDTH))
    {
      return;
    }
    let skillIconEnabled = config.enableSkillIcon();
    if (skillIconEnabled)
    {
      let icon = this.iconSupplier.get_();
      if ((icon != null))
      {
        let xDraw = ((x + (Math.trunc(width / 2))) - (Math.trunc(icon.getWidth(null) / 2)));
        graphics.drawImage(icon, xDraw, (y + 4), null);
      }
    }
    if (config.enableCounter())
    {
      graphics.setFont(FontManager.getRunescapeSmallFont());
      let counterText = Integer.toString(this.currentValue);
      let widthOfCounter = graphics.getFontMetrics().stringWidth(counterText);
      let centerText = ((Math.trunc(width / 2)) - (Math.trunc(widthOfCounter / 2)));
      let yOffset = (skillIconEnabled ? BarRenderer.SKILL_ICON_HEIGHT : BarRenderer.COUNTER_ICON_HEIGHT);
      let textComponent = new TextComponent();
      textComponent.setText(counterText);
      textComponent.setPosition(new Point((x + centerText), (y + yOffset)));
      textComponent.render(graphics);
    }
  }

  renderRestore(graphics, x, y, width, height) {
    let heal = this.healSupplier.get_();
    if ((heal <= 0))
    {
      return;
    }
    let filledCurrentHeight = BarRenderer.getBarHeight(this.maxValue, this.currentValue, height);
    let filledHealHeight = BarRenderer.getBarHeight(this.maxValue, heal, height);
    let fillY;
    let fillHeight;
    let color = this.healColorSupplier.get_();
    graphics.setColor(color);
    if (((filledHealHeight + filledCurrentHeight) > height))
    {
      graphics.setColor(BarRenderer.OVERHEAL_COLOR);
      (fillY = (y + BarRenderer.BORDER_SIZE));
      (fillHeight = ((height - filledCurrentHeight) - BarRenderer.BORDER_SIZE));
    }
    else
    {
      (fillY = (((y + BarRenderer.BORDER_SIZE) + height) - (filledCurrentHeight + filledHealHeight)));
      (fillHeight = filledHealHeight);
    }
    graphics.fillRect((x + BarRenderer.BORDER_SIZE), fillY, (width - (BarRenderer.BORDER_SIZE * 2)), fillHeight);
  }

  static getBarHeight(base, current, size) {
    BarRenderer.__clinit();
    let ratio = (current / base);
    if ((ratio >= 1))
    {
      return size;
    }
    return ((Math.round((ratio * size))) | 0);
  }

}

