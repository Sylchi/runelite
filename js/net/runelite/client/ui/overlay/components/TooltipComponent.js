import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { BackgroundComponent } from './BackgroundComponent.js';
import { ComponentConstants } from './ComponentConstants.js';
import { LayoutableRenderableEntity } from './LayoutableRenderableEntity.js';
import { TextComponent } from './TextComponent.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { FontMetrics } from '../../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Pattern } from '../../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { IndexedSprite } from '../../../../api/IndexedSprite.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class TooltipComponent {
  static __f_BR_done = false;
  static get BR() {
    if (!TooltipComponent.__f_BR_done) { TooltipComponent.__f_BR_done = true; TooltipComponent.__f_BR = Pattern.compile("</?br>"); }
    return TooltipComponent.__f_BR;
  }
  static set BR(v) { TooltipComponent.__f_BR = v; TooltipComponent.__f_BR_done = true; }
  static __f_OFFSET_done = false;
  static get OFFSET() {
    if (!TooltipComponent.__f_OFFSET_done) { TooltipComponent.__f_OFFSET_done = true; TooltipComponent.__f_OFFSET = 4; }
    return TooltipComponent.__f_OFFSET;
  }
  static set OFFSET(v) { TooltipComponent.__f_OFFSET = v; TooltipComponent.__f_OFFSET_done = true; }
  static __f_MOD_ICON_WIDTH_done = false;
  static get MOD_ICON_WIDTH() {
    if (!TooltipComponent.__f_MOD_ICON_WIDTH_done) { TooltipComponent.__f_MOD_ICON_WIDTH_done = true; TooltipComponent.__f_MOD_ICON_WIDTH = 13; }
    return TooltipComponent.__f_MOD_ICON_WIDTH;
  }
  static set MOD_ICON_WIDTH(v) { TooltipComponent.__f_MOD_ICON_WIDTH = v; TooltipComponent.__f_MOD_ICON_WIDTH_done = true; }
  text;
  backgroundColor = ComponentConstants.STANDARD_BACKGROUND_COLOR;
  position = new Point();
  modIcons;

  setText(v) {
    this.text = v;
  }

  setBackgroundColor(v) {
    this.backgroundColor = v;
  }

  setPosition(v) {
    this.position = v;
  }

  setModIcons(v) {
    this.modIcons = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (TooltipComponent.__clinitDone) return;
    TooltipComponent.__clinitDone = true;
  }

  render(graphics) {
    let metrics = graphics.getFontMetrics();
    let textDescent = metrics.getDescent();
    let textHeight = metrics.getHeight();
    let tooltipWidth = 0;
    let tooltipHeight = 0;
    let lines = TooltipComponent.BR.split(text);
    for (const line of lines)
    {
      let textWidth = TooltipComponent.calculateTextWidth(metrics, line);
      if ((textWidth > tooltipWidth))
      {
        (tooltipWidth = textWidth);
      }
      (tooltipHeight += textHeight);
    }
    let x = this.position.x;
    let y = this.position.y;
    let tooltipBackground = new Rectangle(x, y, (tooltipWidth + (TooltipComponent.OFFSET * 2)), (tooltipHeight + (TooltipComponent.OFFSET * 2)));
    let backgroundComponent = new BackgroundComponent();
    backgroundComponent.setBackgroundColor(this.backgroundColor);
    backgroundComponent.setRectangle(tooltipBackground);
    backgroundComponent.render(graphics);
    graphics.setColor(Color.WHITE);
    let textX = (x + TooltipComponent.OFFSET);
    let textY = (y + TooltipComponent.OFFSET);
    let lineX;
    let nextColor = Color.WHITE;
    for (let i = 0; (i < lines.length); (i++))
    {
      (lineX = textX);
      let line = lines[i];
      let chars = line.toCharArray();
      let begin = 0;
      let inTag = false;
      for (let j = 0; (j < chars.length); (j++))
      {
        if ((chars[j] == 60))
        {
          let textComponent = new TextComponent();
          textComponent.setColor(nextColor);
          let text = line.substring(begin, j);
          textComponent.setText(text);
          textComponent.setPosition(lineX, ((textY + ((i + 1) * textHeight)) - textDescent));
          textComponent.render(graphics);
          (lineX += metrics.stringWidth(text));
          (begin = j);
          (inTag = true);
        }
        else
        if (((chars[j] == 62) && inTag))
        {
          let subLine = line.substring((begin + 1), j);
          if (subLine.startsWith("col="))
          {
            let argument = subLine.substring(4);
            (nextColor = Color.decode(("#" + argument)));
          }
          else
          if (__eq(subLine, "/col"))
          {
            (nextColor = Color.WHITE);
          }
          else
          if (subLine.startsWith("img="))
          {
            if ((this.modIcons != null))
            {
              let argument = subLine.substring(4);
              let iconId = Integer.parseInt(argument);
              let modIcon = this.modIcons[iconId];
              this.renderModIcon(graphics, lineX, ((textY + (i * textHeight)) - textDescent), modIcon);
              (lineX += modIcon.getWidth());
            }
          }
          else
          {
            let textComponent = new TextComponent();
            textComponent.setColor(nextColor);
            let text = line.substring(begin, (j + 1));
            textComponent.setText(text);
            textComponent.setPosition(lineX, ((textY + ((i + 1) * textHeight)) - textDescent));
            textComponent.render(graphics);
            (lineX += metrics.stringWidth(text));
          }
          (begin = (j + 1));
          (inTag = false);
        }
      }
      let textComponent = new TextComponent();
      textComponent.setColor(nextColor);
      textComponent.setText(line.substring(begin));
      textComponent.setPosition(lineX, ((textY + ((i + 1) * textHeight)) - textDescent));
      textComponent.render(graphics);
    }
    return new Dimension((tooltipWidth + (TooltipComponent.OFFSET * 2)), (tooltipHeight + (TooltipComponent.OFFSET * 2)));
  }

  static calculateTextWidth(metrics, line) {
    TooltipComponent.__clinit();
    let chars = line.toCharArray();
    let textWidth = 0;
    let begin = 0;
    let inTag = false;
    for (let j = 0; (j < chars.length); (j++))
    {
      if ((chars[j] == 60))
      {
        (textWidth += metrics.stringWidth(line.substring(begin, j)));
        (begin = j);
        (inTag = true);
      }
      else
      if (((chars[j] == 62) && inTag))
      {
        let subLine = line.substring((begin + 1), j);
        if (subLine.startsWith("img="))
        {
          (textWidth += TooltipComponent.MOD_ICON_WIDTH);
        }
        else
        if (((!subLine.startsWith("col=")) && (!subLine.startsWith("/col"))))
        {
          (textWidth += metrics.stringWidth(line.substring(begin, (j + 1))));
        }
        (begin = (j + 1));
        (inTag = false);
      }
    }
    (textWidth += metrics.stringWidth(line.substring(begin)));
    return textWidth;
  }

  renderModIcon(graphics, x, y, modIcon) {
    let sourceOffset = 0;
    for (let y2 = 0; (y2 < modIcon.getHeight()); (y2++))
    {
      for (let x2 = 0; (x2 < modIcon.getWidth()); (x2++))
      {
        let index = (modIcon.getPixels()[(sourceOffset++)] & 255);
        if ((index != 0))
        {
          graphics.setColor(new Color(modIcon.getPalette()[index]));
          graphics.drawLine((x + x2), (y + y2), (x + x2), (y + y2));
        }
      }
    }
  }

  getBounds() {
    return null;
  }

  setPreferredLocation(position) {
    (this.position = position);
  }

  setPreferredSize(dimension) {
  }

}

export const calculateTextWidth = TooltipComponent.calculateTextWidth;

