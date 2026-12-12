import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FlatTextField } from './FlatTextField.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { KeyListener } from '../../../../../../tools/runtime/java/awt/event/KeyListener.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorScheme } from '../ColorScheme.js';
import { FontManager } from '../FontManager.js';
import { SwingUtil } from '../../util/SwingUtil.js';
import { StringUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/StringUtils.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class IconTextField extends JPanel {
  iconWrapperLabel;
  textField;
  clearButton;
  suggestionButton;
  suggestionListModel;
  clearListeners = new ArrayList();

  static __fieldAnns = {
    suggestionListModel: { type: "DefaultListModel", anns: ["Getter"] },
  };

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setLayout(new BorderLayout());
    (this.iconWrapperLabel = new JLabel());
    this.iconWrapperLabel.setPreferredSize(new Dimension(30, 0));
    this.iconWrapperLabel.setVerticalAlignment(JLabel.CENTER);
    this.iconWrapperLabel.setHorizontalAlignment(JLabel.CENTER);
    (this.textField = new FlatTextField());
    this.textField.setBorder(null);
    let innerTxt = this.textField.getTextField();
    innerTxt.removeMouseListener(innerTxt.getMouseListeners()[(innerTxt.getMouseListeners().length - 1)]);
    let hoverEffect = new (class extends MouseAdapter { mouseEntered(mouseEvent) {
      if (this.textField.isBlocked())
      {
        return;
      }
      let hoverColor = this.textField.getHoverBackgroundColor();
      if ((hoverColor != null))
      {
        IconTextField.super_.setBackground(hoverColor);
        this.textField.setBackground(hoverColor, false);
      }
}
mouseExited(mouseEvent) {
      this.setBackground(this.textField.getBackgroundColor());
}
 })();
    this.textField.addMouseListener(hoverEffect);
    innerTxt.addMouseListener(hoverEffect);
    (this.clearButton = this.createRHSButton(ColorScheme.PROGRESS_ERROR_COLOR, Color.PINK, FontManager.getRunescapeBoldFont()));
    this.clearButton.setText("×");
    this.clearButton.addActionListener((evt) => {
      this.setText(null);
      for (const l of this.clearListeners)
      {
        l.run();
      }
});
    (this.suggestionListModel = new DefaultListModel());
    this.suggestionListModel.addListDataListener(new (class extends ListDataListener { intervalAdded(e) {
      this.updateContextButton();
}
intervalRemoved(e) {
      this.updateContextButton();
}
contentsChanged(e) {
      this.updateContextButton();
}
 })());
    let suggestionList = new JList();
    suggestionList.setSelectionMode(ListSelectionModel.SINGLE_SELECTION);
    suggestionList.setModel(this.suggestionListModel);
    suggestionList.addListSelectionListener((e) => {
      let val = suggestionList.getSelectedValue();
      if ((val == null))
      {
        return;
      }
      this.textField.setText(val);
      this.textField.getTextField().selectAll();
      this.textField.getTextField().requestFocusInWindow();
});
    let popup = new JPopupMenu();
    popup.setLightWeightPopupEnabled(true);
    popup.setLayout(new BorderLayout());
    popup.add(suggestionList, BorderLayout.CENTER);
    popup.addFocusListener(new (class extends FocusAdapter { focusLost(e) {
      popup.setVisible(false);
      suggestionList.clearSelection();
}
 })());
    (this.suggestionButton = this.createRHSButton(ColorScheme.LIGHT_GRAY_COLOR, ColorScheme.MEDIUM_GRAY_COLOR, FontManager.getDefaultBoldFont()));
    this.suggestionButton.setText("▾");
    this.suggestionButton.addActionListener((e) => {
      suggestionList.setPreferredSize(new Dimension(getWidth(), suggestionList.getPreferredSize().height));
      popup.show(IconTextField.this_, 0, this.suggestionButton.getHeight());
      popup.revalidate();
      popup.requestFocusInWindow();
});
    this.textField.getTextField().getDocument().addDocumentListener(new (class extends DocumentListener { insertUpdate(e) {
      this.updateContextButton();
}
removeUpdate(e) {
      this.updateContextButton();
}
changedUpdate(e) {
      this.updateContextButton();
}
 })());
    let rhsButtons = new JPanel();
    rhsButtons.setBackground(new Color(0, 0, 0, 0));
    rhsButtons.setOpaque(false);
    rhsButtons.setLayout(new BorderLayout());
    rhsButtons.add(this.clearButton, BorderLayout.EAST);
    rhsButtons.add(this.suggestionButton, BorderLayout.WEST);
    this.updateContextButton();
    add(this.iconWrapperLabel, BorderLayout.WEST);
    add(this.textField, BorderLayout.CENTER);
    add(rhsButtons, BorderLayout.EAST);
  }

  static __clinitDone = false;
  static __clinit() {
    if (IconTextField.__clinitDone) return;
    IconTextField.__clinitDone = true;
  }

  createRHSButton(fg, rollover, font) {
    let b = new JButton();
    b.setPreferredSize(new Dimension(30, 0));
    b.setFont(font);
    b.setBorder(null);
    b.setRolloverEnabled(true);
    SwingUtil.removeButtonDecorations(b);
    b.setForeground(fg);
    b.addMouseListener(new (class extends MouseAdapter { mouseEntered(mouseEvent) {
      b.setForeground(rollover);
      this.textField.dispatchEvent(mouseEvent);
}
mouseExited(mouseEvent) {
      b.setForeground(fg);
      this.textField.dispatchEvent(mouseEvent);
}
 })());
    return b;
  }

  updateContextButton() {
    let empty = StringUtils.isBlank(this.textField.getText());
    this.clearButton.setVisible((!empty));
    this.suggestionButton.setVisible(((!__isEmpty(this.suggestionListModel)) && empty));
  }

  addActionListener(actionListener) {
    this.textField.addActionListener(actionListener);
  }

  setIcon(...__args) {
    if (__args.length === 1) {
      return this.setIcon$1(...__args);
      return this.setIcon$1(...__args);
    }
  }

  setIcon$1(icon) {
    let imageIcon = new ImageIcon(this.getClass().getResource(icon.getFile()));
    this.iconWrapperLabel.setIcon(imageIcon);
  }

  setIcon$1(imageIcon) {
    this.iconWrapperLabel.setIcon(imageIcon);
  }

  getText() {
    return this.textField.getText();
  }

  setText(text) {
    SwingUtilities.isEventDispatchThread();
    this.textField.setText(text);
  }

  setBackground(color) {
    if ((color == null))
    {
      return;
    }
    super.setBackground(color);
    if ((this.textField != null))
    {
      this.textField.setBackground(color);
    }
  }

  setHoverBackgroundColor(hoverBackgroundColor) {
    if ((hoverBackgroundColor == null))
    {
      return;
    }
    this.textField.setHoverBackgroundColor(hoverBackgroundColor);
  }

  addKeyListener(keyListener) {
    this.textField.addKeyListener(keyListener);
  }

  addClearListener(clearListener) {
    this.clearListeners.add(clearListener);
  }

  removeKeyListener(keyListener) {
    this.textField.removeKeyListener(keyListener);
  }

  setEditable(editable) {
    this.textField.setEditable(editable);
    if ((!editable))
    {
      super.setBackground(this.textField.getBackgroundColor());
    }
  }

  requestFocusInWindow() {
    super.requestFocusInWindow();
    return this.textField.requestFocusInWindow();
  }

  getDocument() {
    return this.textField.getDocument();
  }

}


export class Icon {
  static SEARCH = Object.assign(new Icon(), { __enumName: "SEARCH" });
  static LOADING = Object.assign(new Icon(), { __enumName: "LOADING" });
  static LOADING_DARKER = Object.assign(new Icon(), { __enumName: "LOADING_DARKER" });
  static ERROR = Object.assign(new Icon(), { __enumName: "ERROR" });
  name() { return this.__enumName; }
  static values() { return [Icon.SEARCH, Icon.LOADING, Icon.LOADING_DARKER, Icon.ERROR]; }

  file;

  static __clinitDone = false;
  static __clinit() {
    if (Icon.__clinitDone) return;
    Icon.__clinitDone = true;
  }

}

