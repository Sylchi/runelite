import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ColorValueSlider } from './ColorValueSlider.js';
import { RuneliteColorPicker } from './RuneliteColorPicker.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { JLabel } from '../../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorScheme } from '../../ColorScheme.js';
import { ColorUtil } from '../../../util/ColorUtil.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { NumberFormatException } from '../../../../../../../tools/runtime/java/lang/NumberFormatException.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class ColorValuePanel extends JPanel {
  static __f_DEFAULT_VALUE_done = false;
  static get DEFAULT_VALUE() {
    if (!ColorValuePanel.__f_DEFAULT_VALUE_done) { ColorValuePanel.__f_DEFAULT_VALUE_done = true; ColorValuePanel.__f_DEFAULT_VALUE = ColorUtil.MAX_RGB_VALUE; }
    return ColorValuePanel.__f_DEFAULT_VALUE;
  }
  static set DEFAULT_VALUE(v) { ColorValuePanel.__f_DEFAULT_VALUE = v; ColorValuePanel.__f_DEFAULT_VALUE_done = true; }
  slider = new ColorValueSlider();
  input = new JTextField();
  onValueChanged;

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(labelText) {
    super(...arguments);
    setLayout(new BorderLayout(10, 0));
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    this.input.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.input.setPreferredSize(new Dimension(35, 30));
    this.input.setBorder(new EmptyBorder(5, 5, 5, 5));
    this.input.getDocument().setDocumentFilter(new (class extends DocumentFilter { replace(fb, offset, length, str, attrs) {
      try {
        let text = RuneliteColorPicker.getReplacedText(fb, offset, length, str);
        let value_ = Integer.parseInt(text);
        if (((value_ < ColorUtil.MIN_RGB_VALUE) || (value_ > ColorUtil.MAX_RGB_VALUE)))
        {
          Toolkit.getDefaultToolkit().beep();
          return;
        }
        super.replace(fb, offset, length, str, attrs);
      }
      catch (e)
      {
        Toolkit.getDefaultToolkit().beep();
      }
}
 })());
    this.input.addFocusListener(new (class extends FocusAdapter { focusLost(e) {
      this.updateText();
}
 })());
    this.input.addActionListener((a) => this.updateText());
    let label = new JLabel(labelText);
    label.setPreferredSize(new Dimension(45, 0));
    label.setForeground(Color.WHITE);
    this.slider.setBackground(ColorScheme.DARK_GRAY_COLOR);
    this.slider.setBorder(new EmptyBorder(0, 0, 5, 0));
    this.slider.setPreferredSize(new Dimension((ColorUtil.MAX_RGB_VALUE + ColorValueSlider.KNOB_WIDTH), 30));
    this.update(ColorValuePanel.DEFAULT_VALUE);
    add(label, BorderLayout.WEST);
    add(this.slider, BorderLayout.CENTER);
    add(this.input, BorderLayout.EAST);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ColorValuePanel.__clinitDone) return;
    ColorValuePanel.__clinitDone = true;
  }

  setOnValueChanged(c) {
    (this.onValueChanged = c);
    this.slider.setOnValueChanged(c);
  }

  updateText() {
    let value_ = Integer.parseInt(this.input.getText());
    this.update(value_);
    if ((this.onValueChanged != null))
    {
      this.onValueChanged.accept(this.getValue());
    }
  }

  update(value_) {
    (value_ = ColorUtil.constrainValue(value_));
    this.slider.setValue(value_);
    this.input.setText((value_ + ""));
  }

  getValue() {
    return this.slider.getValue();
  }

}

