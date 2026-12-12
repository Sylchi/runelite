import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { Book } from './Book.js';

export class BookPanel extends JPanel {
  location = new JLabel();

  static __ctorParams = {
    1: [{ type: "Book", ctor: () => Book }],
  };

  constructor(b) {
    super(...arguments);
    setBorder(new EmptyBorder(3, 3, 3, 3));
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    let layout = new GroupLayout(this);
    this.setLayout(layout);
    let image = new JLabel();
    b.getIcon().addTo(image);
    let name = new JLabel(b.getShortName());
    this.location.setFont(FontManager.getRunescapeSmallFont());
    layout.setVerticalGroup(layout.createParallelGroup().addComponent(image).addGroup(layout.createSequentialGroup().addComponent(name).addComponent(this.location)));
    layout.setHorizontalGroup(layout.createSequentialGroup().addComponent(image).addGap(8).addGroup(layout.createParallelGroup().addComponent(name).addComponent(this.location)));
    setComponentZOrder(image, (getComponentCount() - 1));
  }

  static __clinitDone = false;
  static __clinit() {
    if (BookPanel.__clinitDone) return;
    BookPanel.__clinitDone = true;
  }

  setLocation(location) {
    this.location.setText(location);
  }

  setIsTarget(target) {
    this.location.setForeground((target ? Color.GREEN : Color.ORANGE));
  }

  setIsHeld(held) {
    if (held)
    {
      this.location.setForeground(Color.WHITE);
    }
  }

}

