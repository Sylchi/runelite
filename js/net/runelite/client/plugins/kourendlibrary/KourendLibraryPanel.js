import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Book } from './Book.js';
import { BookPanel } from './BookPanel.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Bookcase } from './Bookcase.js';
import { KourendLibraryPlugin } from './KourendLibraryPlugin.js';
import { Library } from './Library.js';

export class KourendLibraryPanel extends PluginPanel {
  static __f_RESET_ICON;
  static get RESET_ICON() {
    KourendLibraryPanel.__clinit();
    return KourendLibraryPanel.__f_RESET_ICON;
  }
  static set RESET_ICON(v) { KourendLibraryPanel.__clinit(); KourendLibraryPanel.__f_RESET_ICON = v; }
  static __f_RESET_HOVER_ICON;
  static get RESET_HOVER_ICON() {
    KourendLibraryPanel.__clinit();
    return KourendLibraryPanel.__f_RESET_HOVER_ICON;
  }
  static set RESET_HOVER_ICON(v) { KourendLibraryPanel.__clinit(); KourendLibraryPanel.__f_RESET_HOVER_ICON = v; }
  plugin;
  library;
  bookPanels = new HashMap();

  static __ctorParams = {
    2: [{ type: "KourendLibraryPlugin", ctor: () => KourendLibraryPlugin }, { type: "Library", ctor: () => Library }],
  };

  constructor(plugin, library) {
    super();
    (this.plugin = plugin);
    (this.library = library);
  }

  static __clinitDone = false;
  static __clinit() {
    if (KourendLibraryPanel.__clinitDone) return;
    KourendLibraryPanel.__clinitDone = true;
    let resetIcon = ImageUtil.loadImageResource((KourendLibraryPanel).class, "/util/reset.png");
    (KourendLibraryPanel.RESET_ICON = new ImageIcon(resetIcon));
    (KourendLibraryPanel.RESET_HOVER_ICON = new ImageIcon(ImageUtil.alphaOffset(resetIcon, (-100))));
  }

  init() {
    setLayout(new BorderLayout(0, 5));
    setBorder(new EmptyBorder(10, 10, 10, 10));
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    let books = new JPanel(new GridBagLayout());
    let c = new GridBagConstraints();
    (c.fill = GridBagConstraints.HORIZONTAL);
    (c.weightx = 1);
    (c.gridx = 0);
    (c.gridy = 0);
    Stream.of_(Book.values()).filter((b) => ((b != Book.VARLAMORE_ENVOY) || this.plugin.showVarlamoreEnvoy())).sorted(Comparator.comparing(__mref(Book, "getShortName"))).forEach((b) => {
      let p = new BookPanel(b);
      this.bookPanels.put(b, p);
      books.add(p, c);
      (c.gridy++);
});
    let reset = new JButton("Reset", KourendLibraryPanel.RESET_ICON);
    reset.setRolloverIcon(KourendLibraryPanel.RESET_HOVER_ICON);
    reset.addActionListener((ev) => {
      this.library.reset();
      this.update();
});
    add(reset, BorderLayout.NORTH);
    add(books, BorderLayout.CENTER);
    this.update();
  }

  update() {
    SwingUtilities.invokeLater(() => {
      let customerBook = this.library.getCustomerBook();
      for (const b of this.bookPanels.entrySet())
      {
        let book = b.getKey();
        let panel = b.getValue();
        panel.setIsTarget((customerBook == book));
        panel.setIsHeld(this.plugin.doesPlayerContainBook(book));
      }
      let bookLocations = new HashMap();
      for (const bookcase of this.library.getBookcases())
      {
        if ((bookcase.getBook() != null))
        {
          bookLocations.computeIfAbsent(bookcase.getBook(), (a) => new HashSet()).add(bookcase.getLocationString());
        }
        else
        {
          for (const book of bookcase.getPossibleBooks())
          {
            if ((book != null))
            {
              bookLocations.computeIfAbsent(book, (a) => new HashSet()).add(bookcase.getLocationString());
            }
          }
        }
      }
      for (const e of this.bookPanels.entrySet())
      {
        let locs = bookLocations.get_(e.getKey());
        if (((locs == null) || (locs.size() > 3)))
        {
          e.getValue().setLocation("Unknown");
        }
        else
        {
          e.getValue().setLocation((("<html>" + locs.stream().collect(Collectors.joining("<br>"))) + "</html>"));
        }
      }
});
  }

  reload() {
    this.bookPanels.clear();
    removeAll();
    this.init();
  }

}

