import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Book } from './Book.js';
import { KourendLibraryConfig } from './KourendLibraryConfig.js';
import { KourendLibraryPanel } from './KourendLibraryPanel.js';
import { SolvedState } from './SolvedState.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { EnumSet } from '../../../../../../tools/runtime/java/util/EnumSet.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { Player } from '../../../api/Player.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { AnimationChanged } from '../../../api/events/AnimationChanged.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { AnimationID } from '../../../api/gameval/AnimationID.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Quest } from '../../../api/Quest.js';
import { QuestState } from '../../../api/QuestState.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { Bookcase } from './Bookcase.js';
import { KourendLibraryOverlay } from './KourendLibraryOverlay.js';
import { KourendLibraryTutorialOverlay } from './KourendLibraryTutorialOverlay.js';
import { Library } from './Library.js';

export class KourendLibraryPlugin extends Plugin {
  static __f_BOOK_EXTRACTOR_done = false;
  static get BOOK_EXTRACTOR() {
    if (!KourendLibraryPlugin.__f_BOOK_EXTRACTOR_done) { KourendLibraryPlugin.__f_BOOK_EXTRACTOR_done = true; KourendLibraryPlugin.__f_BOOK_EXTRACTOR = Pattern.compile("'<col=0000ff>(.*)</col>'"); }
    return KourendLibraryPlugin.__f_BOOK_EXTRACTOR;
  }
  static set BOOK_EXTRACTOR(v) { KourendLibraryPlugin.__f_BOOK_EXTRACTOR = v; KourendLibraryPlugin.__f_BOOK_EXTRACTOR_done = true; }
  static __f_TAG_MATCHER_done = false;
  static get TAG_MATCHER() {
    if (!KourendLibraryPlugin.__f_TAG_MATCHER_done) { KourendLibraryPlugin.__f_TAG_MATCHER_done = true; KourendLibraryPlugin.__f_TAG_MATCHER = Pattern.compile("(<[^>]*>)"); }
    return KourendLibraryPlugin.__f_TAG_MATCHER;
  }
  static set TAG_MATCHER(v) { KourendLibraryPlugin.__f_TAG_MATCHER = v; KourendLibraryPlugin.__f_TAG_MATCHER_done = true; }
  static __f_REGION_done = false;
  static get REGION() {
    if (!KourendLibraryPlugin.__f_REGION_done) { KourendLibraryPlugin.__f_REGION_done = true; KourendLibraryPlugin.__f_REGION = 6459; }
    return KourendLibraryPlugin.__f_REGION;
  }
  static set REGION(v) { KourendLibraryPlugin.__f_REGION = v; KourendLibraryPlugin.__f_REGION_done = true; }
  static __f_debug_done = false;
  static get debug() {
    if (!KourendLibraryPlugin.__f_debug_done) { KourendLibraryPlugin.__f_debug_done = true; KourendLibraryPlugin.__f_debug = false; }
    return KourendLibraryPlugin.__f_debug;
  }
  static set debug(v) { KourendLibraryPlugin.__f_debug = v; KourendLibraryPlugin.__f_debug_done = true; }
  clientToolbar;
  client;
  library;
  overlayManager;
  overlay;
  tutorialOverlay;
  config;
  itemManager;
  clientThread;
  panel;
  navButton;
  buttonAttached = false;
  lastBookcaseClick = null;
  lastBookcaseAnimatedOn = null;
  playerBooks = EnumSet.noneOf((Book).class);
  depthsOfDespairState = QuestState.FINISHED;
  npcsToMark = new HashSet();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    client: { type: "Client", anns: ["Inject"] },
    library: { type: "Library", anns: ["Inject"], ctor: () => Library },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "KourendLibraryOverlay", anns: ["Inject"], ctor: () => KourendLibraryOverlay },
    tutorialOverlay: { type: "KourendLibraryTutorialOverlay", anns: ["Inject"], ctor: () => KourendLibraryTutorialOverlay },
    config: { type: "KourendLibraryConfig", anns: ["Inject"] },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    npcsToMark: { type: "Set", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (KourendLibraryPlugin.__clinitDone) return;
    KourendLibraryPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((KourendLibraryConfig).class);
  }

  startUp() {
    Book.fillImages(this.itemManager);
    (this.panel = injector.getInstance((KourendLibraryPanel).class));
    this.panel.init();
    let icon = ImageUtil.loadImageResource(getClass(), "panel_icon.png");
    (this.navButton = NavigationButton.builder().tooltip("Kourend Library").priority(6).icon(icon).panel(this.panel).build());
    this.overlayManager.add(this.overlay);
    this.overlayManager.add(this.tutorialOverlay);
    this.clientThread.invoke(() => {
      if ((this.client.getGameState() == GameState.LOGGED_IN))
      {
        this.updatePlayerBooks();
      }
});
    if ((!this.config.hideButton()))
    {
      this.clientToolbar.addNavigation(this.navButton);
    }
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.overlayManager.remove(this.tutorialOverlay);
    this.clientToolbar.removeNavigation(this.navButton);
    (this.buttonAttached = false);
    (this.lastBookcaseClick = null);
    (this.lastBookcaseAnimatedOn = null);
    (this.playerBooks = EnumSet.noneOf((Book).class));
    this.npcsToMark.clear();
  }

  onConfigChanged(ev) {
    if ((!__eq(KourendLibraryConfig.GROUP_KEY, ev.getGroup())))
    {
      return;
    }
    if (__eq(ev.getKey(), "hideVarlamoreEnvoy"))
    {
      SwingUtilities.invokeLater(__mref(this.panel, "reload"));
    }
    else
    if (__eq(ev.getKey(), "hideButton"))
    {
      SwingUtilities.invokeLater(() => {
        if ((!this.config.hideButton()))
        {
          this.clientToolbar.addNavigation(this.navButton);
        }
        else
        {
          let lp = this.client.getLocalPlayer();
          let inRegion = ((lp != null) && (lp.getWorldLocation().getRegionID() == KourendLibraryPlugin.REGION));
          if (inRegion)
          {
            this.clientToolbar.addNavigation(this.navButton);
          }
          else
          {
            this.clientToolbar.removeNavigation(this.navButton);
          }
        }
});
    }
    else
    if (__eq(ev.getKey(), "showTargetHintArrow"))
    {
      if (((this.client.getLocalPlayer() == null) || (this.client.getLocalPlayer().getWorldLocation().getRegionID() != KourendLibraryPlugin.REGION)))
      {
        return;
      }
      this.updateBookcaseHintArrow();
    }
  }

  onMenuOptionClicked(menuOpt) {
    if (((MenuAction.GAME_OBJECT_FIRST_OPTION == menuOpt.getMenuAction()) && menuOpt.getMenuTarget().contains("Bookshelf")))
    {
      (this.lastBookcaseClick = WorldPoint.fromScene(this.client, menuOpt.getParam0(), menuOpt.getParam1(), this.client.getPlane()));
    }
  }

  onAnimationChanged(anim) {
    if (((anim.getActor() == this.client.getLocalPlayer()) && (anim.getActor().getAnimation() == AnimationID.HUMAN_PICKUPTABLE)))
    {
      (this.lastBookcaseAnimatedOn = this.lastBookcaseClick);
    }
  }

  onChatMessage(event) {
    if ((event.getType() != ChatMessageType.GAMEMESSAGE))
    {
      return;
    }
    if ((this.lastBookcaseAnimatedOn != null))
    {
      if (__eq(event.getMessage(), "You don't find anything useful here."))
      {
        this.library.mark(this.lastBookcaseAnimatedOn, null);
        this.updateBooksPanel();
        (this.lastBookcaseAnimatedOn = null);
      }
    }
    if (event.getMessage().endsWith("You hear the shifting of books due to a mysterious force...or are you just hearing things?"))
    {
      this.library.reset();
    }
  }

  onGameStateChanged(event) {
    if (((event.getGameState() == GameState.LOGIN_SCREEN) || (event.getGameState() == GameState.HOPPING)))
    {
      this.npcsToMark.clear();
    }
  }

  onGameTick(tick) {
    let player = this.client.getLocalPlayer();
    if ((player == null))
    {
      return;
    }
    let inRegion = (player.getWorldLocation().getRegionID() == KourendLibraryPlugin.REGION);
    if ((this.config.hideButton() && (inRegion != this.buttonAttached)))
    {
      SwingUtilities.invokeLater(() => {
        if (inRegion)
        {
          this.panel.reload();
          this.clientToolbar.addNavigation(this.navButton);
        }
        else
        {
          this.clientToolbar.removeNavigation(this.navButton);
        }
});
      (this.buttonAttached = inRegion);
    }
    if ((!inRegion))
    {
      return;
    }
    (this.depthsOfDespairState = Quest.THE_DEPTHS_OF_DESPAIR.getState(this.client));
    if ((this.lastBookcaseAnimatedOn != null))
    {
      let find = this.client.getWidget(InterfaceID.Objectbox.ITEM);
      if ((find != null))
      {
        let book = Book.byId(find.getItemId());
        if ((book != null))
        {
          this.library.mark(this.lastBookcaseAnimatedOn, book);
          this.updateBooksPanel();
          (this.lastBookcaseAnimatedOn = null);
        }
      }
    }
    let npcHead = this.client.getWidget(InterfaceID.ChatLeft.HEAD);
    if ((npcHead != null))
    {
      if (KourendLibraryPlugin.isLibraryCustomer(npcHead.getModelId()))
      {
        let textw = this.client.getWidget(InterfaceID.ChatLeft.TEXT);
        let text = textw.getText();
        let m = KourendLibraryPlugin.BOOK_EXTRACTOR.matcher(text);
        if (m.find())
        {
          let bookName = KourendLibraryPlugin.TAG_MATCHER.matcher(m.group(1).replace("<br>", " ")).replaceAll("");
          let book = Book.byName(bookName);
          if ((book == null))
          {
            KourendLibraryPlugin.log.warn("Book '{}' is not recognised", bookName);
            return;
          }
          this.library.setCustomer(npcHead.getModelId(), book);
          this.updateBooksPanel();
        }
        else
        if (((text.contains("You can have this other book") || text.contains("please accept a token of my thanks.")) || text.contains("Thanks, I'll get on with reading it.")))
        {
          this.library.setCustomer((-1), null);
          this.updateBooksPanel();
        }
      }
    }
  }

  onItemContainerChanged(itemContainerChangedEvent) {
    this.updatePlayerBooks();
  }

  onNpcSpawned(event) {
    if (KourendLibraryPlugin.isLibraryCustomer(event.getNpc().getId()))
    {
      this.npcsToMark.add(event.getNpc());
    }
  }

  onNpcDespawned(event) {
    this.npcsToMark.remove(event.getNpc());
  }

  doesPlayerContainBook(book) {
    return this.playerBooks.contains(book);
  }

  updatePlayerBooks() {
    let itemContainer = this.client.getItemContainer(InventoryID.INV);
    let books = EnumSet.noneOf((Book).class);
    if ((itemContainer != null))
    {
      for (const item of itemContainer.getItems())
      {
        let book = Book.byId(item.getId());
        if ((book != null))
        {
          books.add(book);
        }
      }
    }
    (this.playerBooks = books);
  }

  updateBooksPanel() {
    this.panel.update();
    this.updateBookcaseHintArrow();
  }

  updateBookcaseHintArrow() {
    let customerBook = this.library.getCustomerBook();
    let state = this.library.getState();
    if ((((customerBook == null) || this.doesPlayerContainBook(customerBook)) || (!this.config.showTargetHintArrow())))
    {
      this.client.clearHintArrow();
    }
    else
    if (((state == SolvedState.COMPLETE) && (this.client.getHintArrowPoint() == null)))
    {
      for (const bookcase of this.library.getBookcases())
      {
        let books = bookcase.getPossibleBooks();
        if ((!__isEmpty(books)))
        {
          let book = books.iterator().next();
          if ((book == customerBook))
          {
            let correctLocation = bookcase.getLocation();
            this.client.setHintArrow(correctLocation);
            break;
          }
        }
      }
    }
  }

  showVarlamoreEnvoy() {
    return (this.config.alwaysShowVarlamoreEnvoy() || (this.depthsOfDespairState == QuestState.IN_PROGRESS));
  }

  static isLibraryCustomer(npcId) {
    KourendLibraryPlugin.__clinit();
    return (((npcId == NpcID.ARCEUUS_LIBRARY_CUSTOMER_2) || (npcId == NpcID.ARCEUUS_LIBRARY_CUSTOMER_3)) || (npcId == NpcID.ARCEUUS_LIBRARY_CUSTOMER_4));
  }

}

