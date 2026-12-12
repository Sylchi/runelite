import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ComponentConstants } from './ComponentConstants.js';
import { LayoutableRenderableEntity } from './LayoutableRenderableEntity.js';
import { TextComponent } from './TextComponent.js';
import { MoreObjects } from '../../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Strings } from '../../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { FontMetrics } from '../../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Text } from '../../../util/Text.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../../tools/runtime/java/lang/StringBuilder.js';

export class LineComponent {
  left;
  right;
  leftColor = Color.WHITE;
  rightColor = Color.WHITE;
  leftFont;
  rightFont;
  preferredLocation = new Point();
  preferredSize = new Dimension(ComponentConstants.STANDARD_WIDTH, 0);
  bounds = new Rectangle();

  setLeft(v) {
    this.left = v;
  }

  setRight(v) {
    this.right = v;
  }

  setLeftColor(v) {
    this.leftColor = v;
  }

  setRightColor(v) {
    this.rightColor = v;
  }

  setLeftFont(v) {
    this.leftFont = v;
  }

  setRightFont(v) {
    this.rightFont = v;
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
    leftColor: { type: "Color", anns: ["Builder.Default"], ctor: () => Color },
    rightColor: { type: "Color", anns: ["Builder.Default"], ctor: () => Color },
    preferredLocation: { type: "Point", anns: ["Builder.Default"], ctor: () => Point },
    preferredSize: { type: "Dimension", anns: ["Builder.Default"], ctor: () => Dimension },
    bounds: { type: "Rectangle", anns: ["Builder.Default","Getter"], ctor: () => Rectangle },
  };

  static __clinitDone = false;
  static __clinit() {
    if (LineComponent.__clinitDone) return;
    LineComponent.__clinitDone = true;
  }

  render(graphics) {
    let left = MoreObjects.firstNonNull(this.left, "");
    let right = MoreObjects.firstNonNull(this.right, "");
    let leftFont = MoreObjects.firstNonNull(this.leftFont, graphics.getFont());
    let rightFont = MoreObjects.firstNonNull(this.rightFont, graphics.getFont());
    let lfm = graphics.getFontMetrics(leftFont);
    let rfm = graphics.getFontMetrics(rightFont);
    let fmHeight = Math.max(lfm.getHeight(), rfm.getHeight());
    let baseX = this.preferredLocation.x;
    let baseY = (this.preferredLocation.y + fmHeight);
    let x = baseX;
    let y = baseY;
    let leftFullWidth = LineComponent.getLineWidth(left, lfm);
    let rightFullWidth = LineComponent.getLineWidth(right, rfm);
    let textComponent = new TextComponent();
    if ((this.preferredSize.width < (leftFullWidth + rightFullWidth)))
    {
      let leftSmallWidth = this.preferredSize.width;
      let rightSmallWidth = 0;
      if ((!Strings.isNullOrEmpty(right)))
      {
        (rightSmallWidth = (Math.trunc(this.preferredSize.width / 3)));
        (leftSmallWidth -= rightSmallWidth);
      }
      let leftSplitLines = LineComponent.lineBreakText(left, leftSmallWidth, lfm);
      let rightSplitLines = LineComponent.lineBreakText(right, rightSmallWidth, rfm);
      let lineCount = Math.max(leftSplitLines.length, rightSplitLines.length);
      for (let i = 0; (i < lineCount); (i++))
      {
        if ((i < leftSplitLines.length))
        {
          let leftText = leftSplitLines[i];
          textComponent.setPosition(x, y);
          textComponent.setText(leftText);
          textComponent.setColor(this.leftColor);
          textComponent.setFont(leftFont);
          textComponent.render(graphics);
        }
        if ((i < rightSplitLines.length))
        {
          let rightText = rightSplitLines[i];
          textComponent.setPosition(((x + this.preferredSize.width) - LineComponent.getLineWidth(rightText, rfm)), y);
          textComponent.setText(rightText);
          textComponent.setColor(this.rightColor);
          textComponent.setFont(rightFont);
          textComponent.render(graphics);
        }
        (y += fmHeight);
      }
      let dimension = new Dimension(this.preferredSize.width, (y - baseY));
      this.bounds.setLocation(this.preferredLocation);
      this.bounds.setSize(dimension);
      return dimension;
    }
    if ((!__isEmpty(left)))
    {
      textComponent.setPosition(x, y);
      textComponent.setText(left);
      textComponent.setColor(this.leftColor);
      textComponent.setFont(leftFont);
      textComponent.render(graphics);
    }
    if ((!__isEmpty(right)))
    {
      textComponent.setPosition(((x + this.preferredSize.width) - rightFullWidth), y);
      textComponent.setText(right);
      textComponent.setColor(this.rightColor);
      textComponent.setFont(rightFont);
      textComponent.render(graphics);
    }
    (y += fmHeight);
    let dimension = new Dimension(this.preferredSize.width, (y - baseY));
    this.bounds.setLocation(this.preferredLocation);
    this.bounds.setSize(dimension);
    return dimension;
  }

  static getLineWidth(line, metrics) {
    LineComponent.__clinit();
    return metrics.stringWidth(Text.removeTags(line));
  }

  static lineBreakText(text, maxWidth, metrics) {
    LineComponent.__clinit();
    let words = text.split(" ");
    if ((words.length == 0))
    {
      return new Array(0);
    }
    let wrapped = new StringBuilder(words[0]);
    let spaceLeft = (maxWidth - metrics.stringWidth(wrapped.toString()));
    for (let i = 1; (i < words.length); (i++))
    {
      let word = words[i];
      let wordLen = metrics.stringWidth(word);
      let spaceWidth = metrics.stringWidth(" ");
      if (((wordLen + spaceWidth) > spaceLeft))
      {
        wrapped.append(10).append(word);
        (spaceLeft = (maxWidth - wordLen));
      }
      else
      {
        wrapped.append(32).append(word);
        (spaceLeft -= (spaceWidth + wordLen));
      }
    }
    return wrapped.toString().split("\n");
  }

}

