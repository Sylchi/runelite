import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ComponentConstants } from './ComponentConstants.js';
import { LayoutableRenderableEntity } from './LayoutableRenderableEntity.js';
import { TextComponent } from './TextComponent.js';
import { Strings } from '../../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { FontMetrics } from '../../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class ProgressBarComponent {
  static __f_DECIMAL_FORMAT_done = false;
  static get DECIMAL_FORMAT() {
    if (!ProgressBarComponent.__f_DECIMAL_FORMAT_done) { ProgressBarComponent.__f_DECIMAL_FORMAT_done = true; ProgressBarComponent.__f_DECIMAL_FORMAT = new DecimalFormat("0.0"); }
    return ProgressBarComponent.__f_DECIMAL_FORMAT;
  }
  static set DECIMAL_FORMAT(v) { ProgressBarComponent.__f_DECIMAL_FORMAT = v; ProgressBarComponent.__f_DECIMAL_FORMAT_done = true; }
  static __f_DECIMAL_FORMAT_ABS_done = false;
  static get DECIMAL_FORMAT_ABS() {
    if (!ProgressBarComponent.__f_DECIMAL_FORMAT_ABS_done) { ProgressBarComponent.__f_DECIMAL_FORMAT_ABS_done = true; ProgressBarComponent.__f_DECIMAL_FORMAT_ABS = new DecimalFormat("#0"); }
    return ProgressBarComponent.__f_DECIMAL_FORMAT_ABS;
  }
  static set DECIMAL_FORMAT_ABS(v) { ProgressBarComponent.__f_DECIMAL_FORMAT_ABS = v; ProgressBarComponent.__f_DECIMAL_FORMAT_ABS_done = true; }
  static __f_SIDE_LABEL_OFFSET_done = false;
  static get SIDE_LABEL_OFFSET() {
    if (!ProgressBarComponent.__f_SIDE_LABEL_OFFSET_done) { ProgressBarComponent.__f_SIDE_LABEL_OFFSET_done = true; ProgressBarComponent.__f_SIDE_LABEL_OFFSET = 4; }
    return ProgressBarComponent.__f_SIDE_LABEL_OFFSET;
  }
  static set SIDE_LABEL_OFFSET(v) { ProgressBarComponent.__f_SIDE_LABEL_OFFSET = v; ProgressBarComponent.__f_SIDE_LABEL_OFFSET_done = true; }
  minimum;
  maximum = 100;
  value_;
  labelDisplayMode = LabelDisplayMode.PERCENTAGE;
  centerLabel;
  leftLabel;
  rightLabel;
  foregroundColor = new Color(82, 161, 82);
  backgroundColor = new Color(255, 255, 255, 127);
  fontColor = Color.WHITE;
  preferredLocation = new Point();
  preferredSize = new Dimension(ComponentConstants.STANDARD_WIDTH, 16);
  bounds = new Rectangle();

  setMinimum(v) {
    this.minimum = v;
  }

  setMaximum(v) {
    this.maximum = v;
  }

  setValue(v) {
    this.value_ = v;
  }

  setLabelDisplayMode(v) {
    this.labelDisplayMode = v;
  }

  setCenterLabel(v) {
    this.centerLabel = v;
  }

  setLeftLabel(v) {
    this.leftLabel = v;
  }

  setRightLabel(v) {
    this.rightLabel = v;
  }

  setForegroundColor(v) {
    this.foregroundColor = v;
  }

  setBackgroundColor(v) {
    this.backgroundColor = v;
  }

  setFontColor(v) {
    this.fontColor = v;
  }

  setPreferredLocation(v) {
    this.preferredLocation = v;
  }

  setPreferredSize(v) {
    this.preferredSize = v;
  }

  setBounds(v) {
    this.bounds = v;
  }

  static __fieldAnns = {
    bounds: { type: "Rectangle", anns: ["Getter"], ctor: () => Rectangle },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ProgressBarComponent.__clinitDone) return;
    ProgressBarComponent.__clinitDone = true;
  }

  render(graphics) {
    let metrics = graphics.getFontMetrics();
    let barX = this.preferredLocation.x;
    let barY = this.preferredLocation.y;
    let span = (this.maximum - this.minimum);
    let currentValue = (this.value_ - this.minimum);
    let pc = (Math.trunc(currentValue / span));
    let textToWrite;
    switch (this.labelDisplayMode) {
      case (typeof TEXT_ONLY === 'undefined' ? null : TEXT_ONLY):
      case (typeof PERCENTAGE === 'undefined' ? null : PERCENTAGE):
      case (typeof BOTH === 'undefined' ? null : BOTH):
      case (typeof FULL === 'undefined' ? null : FULL):
      default:
    }
    if ((!Strings.isNullOrEmpty(this.centerLabel)))
    {
      if ((!__isEmpty(textToWrite)))
      {
        (textToWrite += " ");
      }
      (textToWrite += this.centerLabel);
    }
    let width = this.preferredSize.width;
    let height = Math.max(this.preferredSize.height, 16);
    let progressTextX = (barX + (Math.trunc((width - metrics.stringWidth(textToWrite)) / 2)));
    let progressTextY = ((barY + (Math.trunc((height - metrics.getHeight()) / 2))) + metrics.getHeight());
    let progressFill = (((width * Math.min(1, pc))) | 0);
    graphics.setColor(this.backgroundColor);
    graphics.fillRect((barX + progressFill), barY, (width - progressFill), height);
    graphics.setColor(this.foregroundColor);
    graphics.fillRect(barX, barY, progressFill, height);
    let textComponent = new TextComponent();
    textComponent.setPosition(progressTextX, progressTextY);
    textComponent.setColor(this.fontColor);
    textComponent.setText(textToWrite);
    textComponent.render(graphics);
    if ((this.leftLabel != null))
    {
      let leftTextComponent = new TextComponent();
      leftTextComponent.setPosition((barX + ProgressBarComponent.SIDE_LABEL_OFFSET), progressTextY);
      leftTextComponent.setColor(this.fontColor);
      leftTextComponent.setText(this.leftLabel);
      leftTextComponent.render(graphics);
    }
    if ((this.rightLabel != null))
    {
      let leftTextComponent = new TextComponent();
      leftTextComponent.setPosition((((barX + width) - metrics.stringWidth(this.rightLabel)) - ProgressBarComponent.SIDE_LABEL_OFFSET), progressTextY);
      leftTextComponent.setColor(this.fontColor);
      leftTextComponent.setText(this.rightLabel);
      leftTextComponent.render(graphics);
    }
    let dimension = new Dimension(width, height);
    this.bounds.setLocation(this.preferredLocation);
    this.bounds.setSize(dimension);
    return dimension;
  }

  static formatFullProgress(current, maximum) {
    ProgressBarComponent.__clinit();
    return ((ProgressBarComponent.DECIMAL_FORMAT_ABS.format(Math.floor(current)) + "/") + maximum);
  }

  static formatPercentageProgress(ratio) {
    ProgressBarComponent.__clinit();
    return (ProgressBarComponent.DECIMAL_FORMAT.format((ratio * 100)) + "%");
  }

}


export class LabelDisplayMode {
  static PERCENTAGE = Object.assign(new LabelDisplayMode(), { __enumName: "PERCENTAGE" });
  static FULL = Object.assign(new LabelDisplayMode(), { __enumName: "FULL" });
  static TEXT_ONLY = Object.assign(new LabelDisplayMode(), { __enumName: "TEXT_ONLY" });
  static BOTH = Object.assign(new LabelDisplayMode(), { __enumName: "BOTH" });
  name() { return this.__enumName; }
  static values() { return [LabelDisplayMode.PERCENTAGE, LabelDisplayMode.FULL, LabelDisplayMode.TEXT_ONLY, LabelDisplayMode.BOTH]; }

  static __clinitDone = false;
  static __clinit() {
    if (LabelDisplayMode.__clinitDone) return;
    LabelDisplayMode.__clinitDone = true;
  }

}

