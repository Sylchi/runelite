import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DimmableJPanel } from './DimmableJPanel.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { FontManager } from '../FontManager.js';
import { JShadowedLabel } from './shadowlabel/JShadowedLabel.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ProgressBar extends DimmableJPanel {
  maximumValue = 0;
  value_ = 0;
  positions = Collections.emptyList();
  leftLabel = new JShadowedLabel();
  rightLabel = new JShadowedLabel();
  centerLabel = new JShadowedLabel();
  centerLabelText = "";
  dimmedText = "";

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setLayout(new GridLayout(1, 3));
    setBackground(Color.GREEN.darker());
    setForeground(Color.GREEN.brighter());
    setPreferredSize(new Dimension(100, 16));
    this.leftLabel.setFont(FontManager.getRunescapeSmallFont());
    this.leftLabel.setForeground(Color.WHITE);
    this.leftLabel.setBorder(new EmptyBorder(2, 5, 0, 0));
    this.rightLabel.setFont(FontManager.getRunescapeSmallFont());
    this.rightLabel.setForeground(Color.WHITE);
    this.rightLabel.setHorizontalAlignment(SwingConstants.RIGHT);
    this.rightLabel.setBorder(new EmptyBorder(2, 0, 0, 5));
    this.centerLabel.setFont(FontManager.getRunescapeSmallFont());
    this.centerLabel.setForeground(Color.WHITE);
    this.centerLabel.setHorizontalAlignment(SwingConstants.CENTER);
    this.centerLabel.setBorder(new EmptyBorder(2, 0, 0, 0));
    add(this.leftLabel);
    add(this.centerLabel);
    add(this.rightLabel);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ProgressBar.__clinitDone) return;
    ProgressBar.__clinitDone = true;
  }

  paint(g) {
    let percentage = this.getPercentage();
    let topWidth = (((getSize().width * (Math.trunc(percentage / 100)))) | 0);
    super.paint(g);
    g.setColor(getForeground());
    g.fillRect(0, 0, topWidth, 16);
    for (const position of this.positions)
    {
      let xCord = (Math.trunc((getSize().width * position) / this.maximumValue));
      if ((xCord > topWidth))
      {
        g.fillRect(xCord, 0, 1, 16);
      }
    }
    super.paintComponents(g);
  }

  setDimmed(dimmed) {
    super.setDimmed(dimmed);
    if (dimmed)
    {
      this.leftLabel.setForeground(Color.GRAY);
      this.rightLabel.setForeground(Color.GRAY);
      this.centerLabel.setText(this.dimmedText);
    }
    else
    {
      this.leftLabel.setForeground(Color.WHITE);
      this.rightLabel.setForeground(Color.WHITE);
      this.centerLabel.setText(this.centerLabelText);
    }
  }

  setLeftLabel(txt) {
    this.leftLabel.setText(txt);
  }

  setRightLabel(txt) {
    this.rightLabel.setText(txt);
  }

  setCenterLabel(txt) {
    (this.centerLabelText = txt);
    this.centerLabel.setText((isDimmed() ? this.dimmedText : txt));
  }

  setDimmedText(txt) {
    (this.dimmedText = txt);
    this.centerLabel.setText((isDimmed() ? txt : this.centerLabelText));
  }

  getPercentage() {
    if ((this.maximumValue == 0))
    {
      return 0;
    }
    return (Math.trunc((this.value_ * 100) / this.maximumValue));
  }

  setMaximumValue(maximumValue) {
    (this.maximumValue = maximumValue);
    repaint();
  }

  setValue(value_) {
    (this.value_ = value_);
    repaint();
  }

  setPositions(positions) {
    (this.positions = positions);
    repaint();
  }

}

