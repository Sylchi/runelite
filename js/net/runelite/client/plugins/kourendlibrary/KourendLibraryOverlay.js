import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Book } from './Book.js';
import { KourendLibraryPlugin } from './KourendLibraryPlugin.js';
import { SolvedState } from './SolvedState.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../../api/Client.js';
import { NPC } from '../../../api/NPC.js';
import { Perspective } from '../../../api/Perspective.js';
import { getCanvasTilePoly } from '../../../api/Perspective.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { Bookcase } from './Bookcase.js';
import { KourendLibraryConfig } from './KourendLibraryConfig.js';
import { Library } from './Library.js';

export class KourendLibraryOverlay extends Overlay {
  static __f_MAXIMUM_DISTANCE_done = false;
  static get MAXIMUM_DISTANCE() {
    if (!KourendLibraryOverlay.__f_MAXIMUM_DISTANCE_done) { KourendLibraryOverlay.__f_MAXIMUM_DISTANCE_done = true; KourendLibraryOverlay.__f_MAXIMUM_DISTANCE = 24; }
    return KourendLibraryOverlay.__f_MAXIMUM_DISTANCE;
  }
  static set MAXIMUM_DISTANCE(v) { KourendLibraryOverlay.__f_MAXIMUM_DISTANCE = v; KourendLibraryOverlay.__f_MAXIMUM_DISTANCE_done = true; }
  library;
  client;
  config;
  plugin;

  static __ctorParams = {
    4: [{ type: "Library", ctor: () => Library }, { type: "Client" }, { type: "KourendLibraryConfig", ctor: () => KourendLibraryConfig }, { type: "KourendLibraryPlugin", ctor: () => KourendLibraryPlugin }],
  };

  constructor(library, client, config, plugin) {
    super(...arguments);
    (this.library = library);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (KourendLibraryOverlay.__clinitDone) return;
    KourendLibraryOverlay.__clinitDone = true;
  }

  render(g) {
    let player = this.client.getLocalPlayer();
    if ((player == null))
    {
      return null;
    }
    let playerLoc = player.getWorldLocation();
    if ((playerLoc.getRegionID() != KourendLibraryPlugin.REGION))
    {
      return null;
    }
    let allBookcases = this.library.getBookcasesOnLevel(this.client.getPlane());
    for (const bookcase of allBookcases)
    {
      let caseLoc = bookcase.getLocation();
      if (((Math.abs((playerLoc.getX() - caseLoc.getX())) > KourendLibraryOverlay.MAXIMUM_DISTANCE) || (Math.abs((playerLoc.getY() - caseLoc.getY())) > KourendLibraryOverlay.MAXIMUM_DISTANCE)))
      {
        continue;
      }
      let localBookcase = LocalPoint.fromWorld(this.client, caseLoc);
      if ((localBookcase == null))
      {
        continue;
      }
      let screenBookcase = Perspective.localToCanvas(this.client, localBookcase, caseLoc.getPlane(), 25);
      if ((screenBookcase != null))
      {
        let bookIsKnown = bookcase.isBookSet();
        let book = bookcase.getBook();
        let possible = bookcase.getPossibleBooks();
        if (((!bookIsKnown) && (possible.size() == 1)))
        {
          (book = possible.iterator().next());
          (bookIsKnown = true);
        }
        if (((book == Book.VARLAMORE_ENVOY) && (!this.plugin.showVarlamoreEnvoy())))
        {
          continue;
        }
        let color = (bookIsKnown ? ((book == this.library.getCustomerBook()) ? Color.GREEN : Color.ORANGE) : Color.WHITE);
        if ((((!(bookIsKnown && (book == null))) && (((this.library.getState() == SolvedState.NO_DATA) || (book != null)) || (!__isEmpty(possible)))) && (!this.shouldHideOverlayIfDuplicateBook(book))))
        {
          let poly = getCanvasTilePoly(this.client, localBookcase);
          if ((poly != null))
          {
            OverlayUtil.renderPolygon(g, poly, color);
          }
        }
        let height = 0;
        if (bookIsKnown)
        {
          if (((book != null) && (!this.shouldHideOverlayIfDuplicateBook(book))))
          {
            let fm = g.getFontMetrics();
            let bounds = fm.getStringBounds(book.getShortName(), g);
            (height = ((((bounds.getHeight()) | 0) + book.getIcon().getHeight()) + 6));
            let textLoc = new Point((((screenBookcase.getX() - (Math.trunc(bounds.getWidth() / 2)))) | 0), ((screenBookcase.getY() - (Math.trunc(height / 2))) + ((bounds.getHeight()) | 0)));
            OverlayUtil.renderTextLocation(g, textLoc, book.getShortName(), color);
            g.drawImage(book.getIcon(), (screenBookcase.getX() - (Math.trunc(book.getIcon().getWidth() / 2))), ((screenBookcase.getY() + (Math.trunc(height / 2))) - book.getIcon().getHeight()), null);
          }
        }
        else
        {
          let BOOK_ICON_SIZE = 32;
          let books = possible.stream().filter(__mref(Objects, "nonNull")).limit(9).toArray(__mref(Book, "new"));
          if (((books.length > 1) && (books.length <= 9)))
          {
            let cols = ((Math.ceil(Math.sqrt(books.length))) | 0);
            let rows = ((Math.ceil((books.length / cols))) | 0);
            (height = (rows * BOOK_ICON_SIZE));
            let xbase = (screenBookcase.getX() - (Math.trunc((cols * BOOK_ICON_SIZE) / 2)));
            let ybase = (screenBookcase.getY() - (Math.trunc((rows * BOOK_ICON_SIZE) / 2)));
            for (let i = 0; (i < books.length); (i++))
            {
              let col = (i % cols);
              let row = (Math.trunc(i / cols));
              let x = (col * BOOK_ICON_SIZE);
              let y = (row * BOOK_ICON_SIZE);
              if ((row == (rows - 1)))
              {
                (x += (Math.trunc((BOOK_ICON_SIZE * (books.length % rows)) / 2)));
              }
              g.drawImage(books[i].getIcon(), (xbase + x), (ybase + y), null);
            }
          }
        }
        if (KourendLibraryPlugin.debug)
        {
          let fm = g.getFontMetrics();
          let str = bookcase.getIndex().stream().map(__mref(Object, "toString")).collect(Collectors.joining(", "));
          let bounds = fm.getStringBounds(str, g);
          let textLoc = new Point((((screenBookcase.getX() - (Math.trunc(bounds.getWidth() / 2)))) | 0), (screenBookcase.getY() - (Math.trunc(height / 2))));
          OverlayUtil.renderTextLocation(g, textLoc, str, Color.WHITE);
        }
      }
    }
    let customerId = this.library.getCustomerId();
    if ((customerId != (-1)))
    {
      for (const n of this.plugin.getNpcsToMark())
      {
        if ((n.getId() != customerId))
        {
          continue;
        }
        let b = this.library.getCustomerBook();
        let doesPlayerContainBook = this.plugin.doesPlayerContainBook(b);
        let local = n.getLocalLocation();
        let poly = getCanvasTilePoly(this.client, local);
        OverlayUtil.renderPolygon(g, poly, (doesPlayerContainBook ? Color.GREEN : Color.WHITE));
        let screen = Perspective.localToCanvas(this.client, local, this.client.getPlane(), n.getLogicalHeight());
        if ((screen != null))
        {
          g.drawImage(b.getIcon(), (screen.getX() - (Math.trunc(b.getIcon().getWidth() / 2))), (screen.getY() - b.getIcon().getHeight()), null);
        }
      }
    }
    return null;
  }

  shouldHideOverlayIfDuplicateBook(book) {
    return ((this.config.hideDuplicateBook() && (book != null)) && this.plugin.doesPlayerContainBook(book));
  }

}

