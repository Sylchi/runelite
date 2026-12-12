import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { FontManager } from '../FontManager.js';
import { JShadowedLabel } from './shadowlabel/JShadowedLabel.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PluginErrorPanel extends JPanel {
  noResultsTitle = new JShadowedLabel();
  noResultsDescription = new JShadowedLabel();

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setOpaque(false);
    setBorder(new EmptyBorder(50, 10, 0, 10));
    setLayout(new BorderLayout());
    this.noResultsTitle.setForeground(Color.WHITE);
    this.noResultsTitle.setHorizontalAlignment(SwingConstants.CENTER);
    this.noResultsDescription.setFont(FontManager.getRunescapeSmallFont());
    this.noResultsDescription.setForeground(Color.GRAY);
    this.noResultsDescription.setHorizontalAlignment(SwingConstants.CENTER);
    add(this.noResultsTitle, BorderLayout.NORTH);
    add(this.noResultsDescription, BorderLayout.CENTER);
    setVisible(false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginErrorPanel.__clinitDone) return;
    PluginErrorPanel.__clinitDone = true;
  }

  setContent(title, description) {
    this.noResultsTitle.setText(title);
    this.noResultsDescription.setText((("<html><body style = 'text-align:center'>" + description) + "</body></html>"));
    setVisible(true);
  }

}

