import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { NotesConfig } from './NotesConfig.js';

export class NotesPanel extends PluginPanel {
  notesEditor = new JTextArea();
  undoRedo = new UndoManager();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (NotesPanel.__clinitDone) return;
    NotesPanel.__clinitDone = true;
  }

  init(config) {
    getParent().setLayout(new BorderLayout());
    getParent().add(this, BorderLayout.CENTER);
    setLayout(new BorderLayout());
    setBorder(BorderFactory.createEmptyBorder(10, 10, 10, 10));
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    this.notesEditor.setTabSize(2);
    this.notesEditor.setLineWrap(true);
    this.notesEditor.setWrapStyleWord(true);
    let notesContainer = new JPanel();
    notesContainer.setLayout(new BorderLayout());
    notesContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.notesEditor.setOpaque(false);
    let data = config.notesData();
    this.notesEditor.setText(data);
    this.undoRedo.setLimit(500);
    this.notesEditor.getDocument().addUndoableEditListener((e) => this.undoRedo.addEdit(e.getEdit()));
    this.notesEditor.getInputMap().put(KeyStroke.getKeyStroke("control Z"), "Undo");
    this.notesEditor.getInputMap().put(KeyStroke.getKeyStroke("control Y"), "Redo");
    this.notesEditor.getActionMap().put("Undo", new (class extends AbstractAction { actionPerformed(e) {
      try {
        if (this.undoRedo.canUndo())
        {
          this.undoRedo.undo();
        }
      }
      catch (ex)
      {
        NotesPanel.log.warn(("Notes Document Unable To Undo: " + ex));
      }
}
 })("Undo"));
    this.notesEditor.getActionMap().put("Redo", new (class extends AbstractAction { actionPerformed(e) {
      try {
        if (this.undoRedo.canRedo())
        {
          this.undoRedo.redo();
        }
      }
      catch (ex)
      {
        NotesPanel.log.warn(("Notes Document Unable To Redo: " + ex));
      }
}
 })("Redo"));
    this.notesEditor.addFocusListener(new (class extends FocusListener { focusGained(e) {
  
}
focusLost(e) {
      notesChanged(this.notesEditor.getDocument());
}
notesChanged(doc) {
      try {
        let data = doc.getText(0, doc.getLength());
        config.notesData(data);
      }
      catch (ex)
      {
        NotesPanel.log.warn(("Notes Document Bad Location: " + ex));
      }
}
 })());
    notesContainer.add(this.notesEditor, BorderLayout.CENTER);
    notesContainer.setBorder(new EmptyBorder(10, 10, 10, 10));
    add(notesContainer, BorderLayout.CENTER);
  }

  setNotes(data) {
    this.notesEditor.setText(data);
  }

}

