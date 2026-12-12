import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ClientUI } from './ClientUI.js';
import { DynamicGridLayout } from './DynamicGridLayout.js';
import { NavigationButton } from './NavigationButton.js';
import { FlatClientProperties } from '../../../../../tools/runtime/com/formdev/flatlaf/FlatClientProperties.js';
import { FlatUIUtils } from '../../../../../tools/runtime/com/formdev/flatlaf/ui/FlatUIUtils.js';
import { Splitter } from '../../../../../tools/runtime/com/google/common/base/Splitter.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { Component } from '../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../tools/runtime/java/awt/Dimension.js';
import { Point } from '../../../../../tools/runtime/java/awt/Point.js';
import { KeyEvent } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { Comparator } from '../../../../../tools/runtime/java/util/Comparator.js';
import { HashMap } from '../../../../../tools/runtime/java/util/HashMap.js';
import { HashSet } from '../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { JPanel } from '../../../../../tools/runtime/javax/swing/JPanel.js';
import { Client } from '../../api/Client.js';
import { ConfigManager } from '../config/ConfigManager.js';
import { RuneLiteConfig } from '../config/RuneLiteConfig.js';
import { EventBus } from '../eventbus/EventBus.js';
import { ConfigChanged } from '../events/ConfigChanged.js';
import { KeyListener } from '../input/KeyListener.js';
import { HotkeyListener } from '../util/HotkeyListener.js';
import { ImageUtil } from '../util/ImageUtil.js';
import { SwingUtil } from '../util/SwingUtil.js';
import { Boolean } from '../../../../../tools/runtime/java/lang/Boolean.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { NumberFormatException } from '../../../../../tools/runtime/java/lang/NumberFormatException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../tools/runtime/java/lang/StringBuilder.js';
import { ClientToolbarPanel } from './ClientToolbarPanel.js';
import { PluginPanel } from './PluginPanel.js';

export class Sidebar extends JComponent {
  static __f_CONFIG_CLIENT_SIDEBAR_CLOSED_done = false;
  static get CONFIG_CLIENT_SIDEBAR_CLOSED() {
    if (!Sidebar.__f_CONFIG_CLIENT_SIDEBAR_CLOSED_done) { Sidebar.__f_CONFIG_CLIENT_SIDEBAR_CLOSED_done = true; Sidebar.__f_CONFIG_CLIENT_SIDEBAR_CLOSED = "clientSidebarClosed"; }
    return Sidebar.__f_CONFIG_CLIENT_SIDEBAR_CLOSED;
  }
  static set CONFIG_CLIENT_SIDEBAR_CLOSED(v) { Sidebar.__f_CONFIG_CLIENT_SIDEBAR_CLOSED = v; Sidebar.__f_CONFIG_CLIENT_SIDEBAR_CLOSED_done = true; }
  static __f_CONFIG_SIDEBAR_ORDER_done = false;
  static get CONFIG_SIDEBAR_ORDER() {
    if (!Sidebar.__f_CONFIG_SIDEBAR_ORDER_done) { Sidebar.__f_CONFIG_SIDEBAR_ORDER_done = true; Sidebar.__f_CONFIG_SIDEBAR_ORDER = "sidebarOrder"; }
    return Sidebar.__f_CONFIG_SIDEBAR_ORDER;
  }
  static set CONFIG_SIDEBAR_ORDER(v) { Sidebar.__f_CONFIG_SIDEBAR_ORDER = v; Sidebar.__f_CONFIG_SIDEBAR_ORDER_done = true; }
  static __f_TCI_COMPARATOR_done = false;
  static get TCI_COMPARATOR() {
    if (!Sidebar.__f_TCI_COMPARATOR_done) { Sidebar.__f_TCI_COMPARATOR_done = true; Sidebar.__f_TCI_COMPARATOR = Comparator.comparingInt((tci) => tci.priority).thenComparing((tci) => tci.id); }
    return Sidebar.__f_TCI_COMPARATOR;
  }
  static set TCI_COMPARATOR(v) { Sidebar.__f_TCI_COMPARATOR = v; Sidebar.__f_TCI_COMPARATOR_done = true; }
  static __f_OVERFLOW_OPEN_done = false;
  static get OVERFLOW_OPEN() {
    if (!Sidebar.__f_OVERFLOW_OPEN_done) { Sidebar.__f_OVERFLOW_OPEN_done = true; Sidebar.__f_OVERFLOW_OPEN = ImageUtil.loadImageResource((Sidebar).class, "overflow_open.png"); }
    return Sidebar.__f_OVERFLOW_OPEN;
  }
  static set OVERFLOW_OPEN(v) { Sidebar.__f_OVERFLOW_OPEN = v; Sidebar.__f_OVERFLOW_OPEN_done = true; }
  static __f_TAB_HEIGHT_done = false;
  static get TAB_HEIGHT() {
    if (!Sidebar.__f_TAB_HEIGHT_done) { Sidebar.__f_TAB_HEIGHT_done = true; Sidebar.__f_TAB_HEIGHT = 26; }
    return Sidebar.__f_TAB_HEIGHT;
  }
  static set TAB_HEIGHT(v) { Sidebar.__f_TAB_HEIGHT = v; Sidebar.__f_TAB_HEIGHT_done = true; }
  static __f_TAB_WIDTH_done = false;
  static get TAB_WIDTH() {
    if (!Sidebar.__f_TAB_WIDTH_done) { Sidebar.__f_TAB_WIDTH_done = true; Sidebar.__f_TAB_WIDTH = 31; }
    return Sidebar.__f_TAB_WIDTH;
  }
  static set TAB_WIDTH(v) { Sidebar.__f_TAB_WIDTH = v; Sidebar.__f_TAB_WIDTH_done = true; }
  static __f_SELECTION_BAR_WIDTH_done = false;
  static get SELECTION_BAR_WIDTH() {
    if (!Sidebar.__f_SELECTION_BAR_WIDTH_done) { Sidebar.__f_SELECTION_BAR_WIDTH_done = true; Sidebar.__f_SELECTION_BAR_WIDTH = 3; }
    return Sidebar.__f_SELECTION_BAR_WIDTH;
  }
  static set SELECTION_BAR_WIDTH(v) { Sidebar.__f_SELECTION_BAR_WIDTH = v; Sidebar.__f_SELECTION_BAR_WIDTH_done = true; }
  static __f_OVERFLOW_MAX_HEIGHT_done = false;
  static get OVERFLOW_MAX_HEIGHT() {
    if (!Sidebar.__f_OVERFLOW_MAX_HEIGHT_done) { Sidebar.__f_OVERFLOW_MAX_HEIGHT_done = true; Sidebar.__f_OVERFLOW_MAX_HEIGHT = 10; }
    return Sidebar.__f_OVERFLOW_MAX_HEIGHT;
  }
  static set OVERFLOW_MAX_HEIGHT(v) { Sidebar.__f_OVERFLOW_MAX_HEIGHT = v; Sidebar.__f_OVERFLOW_MAX_HEIGHT_done = true; }
  static __f_OVERFLOW_done = false;
  static get OVERFLOW() {
    if (!Sidebar.__f_OVERFLOW_done) { Sidebar.__f_OVERFLOW_done = true; Sidebar.__f_OVERFLOW = ">"; }
    return Sidebar.__f_OVERFLOW;
  }
  static set OVERFLOW(v) { Sidebar.__f_OVERFLOW = v; Sidebar.__f_OVERFLOW_done = true; }
  client;
  toolbarPanel;
  configManager;
  selectedTab;
  draggedTab;
  dragStart = null;
  dragStartContainer;
  hoveredTab;
  hoveredTabContainer;
  dragOffsetX = 0;
  dragOffsetY = 0;
  drag;
  configOrder = new ArrayList();
  sidebarButtons = new TabButtonContainer();
  overflowActive = new TabButtonContainer();
  overflowButtons = new TabButtonContainer();
  overflowButtonBar = new JMenuBar();
  overflowMenu = new OverflowMenu();
  overflowSubmenu = new JMenu();
  registeredButtons = new HashMap();
  selectedTabHistory = new ArrayDeque();
  backgroundColor;
  overflowBackgroundColor;
  underlineColor;
  hoverColor;
  contentAreaColor;
  sidebarSide = RuneLiteConfig.SidebarSide.RIGHT;
  keyListeners;
  toolbarSidebarToggleButton;
  sidebarOpenIcon;
  sidebarCloseIcon;
  pendingWrite;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    selectedTab: { type: "TabButton", anns: ["Nullable"] },
    draggedTab: { type: "TabButton", anns: ["Nullable"] },
    dragStart: { type: "Point", anns: ["Nullable"], ctor: () => Point },
    dragStartContainer: { type: "TabButtonContainer", anns: ["Nullable"] },
    hoveredTab: { type: "TabButton", anns: ["Nullable"] },
    hoveredTabContainer: { type: "TabButtonContainer", anns: ["Nullable"] },
    drag: { type: "MouseEvent", anns: ["Nullable"] },
  };

  static __ctorParams = {
    5: [{ type: "Client" }, { type: "RuneLiteConfig" }, { type: "ClientToolbarPanel", ctor: () => ClientToolbarPanel }, { type: "ConfigManager", ctor: () => ConfigManager }, { type: "EventBus", ctor: () => EventBus }],
  };

  constructor(client, config, toolbarPanel, configManager, eventBus) {
    super(...arguments);
    (this.client = client);
    (this.toolbarPanel = toolbarPanel);
    (this.configManager = configManager);
    eventBus.register(this);
    this.sidebarButtons.setTrailer(this.overflowActive);
    this.overflowActive.setTrailer(this.overflowButtonBar);
    this.overflowActive.setOpaque(false);
    this.overflowMenu.setPreferredSize(new Dimension(Sidebar.TAB_WIDTH, Sidebar.TAB_HEIGHT));
    this.overflowMenu.setMinimumSize(new Dimension(Sidebar.TAB_WIDTH, Sidebar.TAB_HEIGHT));
    this.overflowMenu.getPopupMenu().setLayout(new OverflowMenuLayoutManager());
    this.overflowMenu.add(this.overflowButtons);
    this.overflowMenu.add(this.overflowSubmenu);
    this.overflowButtonBar.putClientProperty(FlatClientProperties.STYLE, "hoverBackground: $TabbedPane.hoverColor; selectionBackground: #0000;");
    this.overflowButtonBar.add(this.overflowMenu);
    addAncestorListener(new (class extends AncestorListener { ancestorAdded(event) {
  
}
ancestorRemoved(event) {
  
}
ancestorMoved(event) {
      this.overflowMenu.setPopupMenuVisibleRL(false);
}
 })());
    setOpaque(true);
    setLayout(new SidebarLayoutManager());
    this.add(this.sidebarButtons);
    this.setOverflowButtonForceShown(false);
    (this.keyListeners = List.of_(new (class extends HotkeyListener { hotkeyPressed() {
      this.toggleSidebar();
}
 })(__mref(config, "sidebarToggleKey")), new (class extends HotkeyListener { hotkeyPressed() {
      this.togglePluginPanel();
}
 })(__mref(config, "panelToggleKey"))));
    this.updateUI();
    this.deserialize(configManager.getConfiguration(RuneLiteConfig.GROUP_NAME, Sidebar.CONFIG_SIDEBAR_ORDER));
    this.setSide(this.sidebarSide);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Sidebar.__clinitDone) return;
    Sidebar.__clinitDone = true;
  }

  updateUI() {
    (this.backgroundColor = UIManager.getColor("ToolBar.background"));
    setBackground(this.backgroundColor);
    (this.overflowBackgroundColor = UIManager.getColor("PopupMenu.background"));
    (this.underlineColor = UIManager.getColor("TabbedPane.underlineColor"));
    (this.hoverColor = UIManager.getColor("TabbedPane.hoverColor"));
    (this.contentAreaColor = UIManager.getColor("TabbedPane.contentAreaColor"));
  }

  init(withTitleBar) {
    let window = SwingUtilities.getWindowAncestor(this);
    if (withTitleBar)
    {
      (this.sidebarOpenIcon = ImageUtil.loadImageResource((ClientUI).class, "open.png"));
      (this.sidebarCloseIcon = ImageUtil.flipImage(this.sidebarOpenIcon, true, false));
      (this.toolbarSidebarToggleButton = this.toolbarPanel.add(NavigationButton.builder().priority(100).icon(this.sidebarCloseIcon).tooltip("Close sidebar").onClick(__mref(this, "toggleSidebar")).build(), false));
    }
    else
    {
      let trailer = new JPanel();
      trailer.setOpaque(false);
      trailer.add(this.overflowActive);
      trailer.add(this.toolbarPanel);
      trailer.setLayout(new DynamicGridLayout(0, 1));
      this.sidebarButtons.setTrailer(trailer);
    }
    if ((this.configManager.getConfiguration(RuneLiteConfig.GROUP_NAME, Sidebar.CONFIG_CLIENT_SIDEBAR_CLOSED, (Boolean).class) == Boolean.TRUE))
    {
      this.openPanel(null, false, true);
    }
    KeyboardFocusManager.getCurrentKeyboardFocusManager().addKeyEventDispatcher(__mref(this, "dispatchWindowKeyEvent"));
    window.addWindowFocusListener(new (class extends WindowFocusListener { windowGainedFocus(e) {
  
}
windowLostFocus(e) {
      for (const keyListener of this.keyListeners)
      {
        keyListener.focusLost();
      }
      this.overflowMenu.setPopupMenuVisibleRL(false);
}
 })());
    Toolkit.getDefaultToolkit().addAWTEventListener((ev) => {
      if ((ev.getID() == MouseEvent.MOUSE_RELEASED))
      {
        this.stopDrag();
      }
      else
      if (((ev.getID() == MouseEvent.MOUSE_DRAGGED) && (this.draggedTab != null)))
      {
        this.insert(this.draggedTab, ev);
      }
}, (AWTEvent.MOUSE_EVENT_MASK | AWTEvent.MOUSE_MOTION_EVENT_MASK));
  }

  setSide(sidebarSide) {
    (this.sidebarSide = sidebarSide);
    this.overflowMenu.setIcon(new ImageIcon(((sidebarSide == RuneLiteConfig.SidebarSide.LEFT) ? ImageUtil.flipImage(Sidebar.OVERFLOW_OPEN, true, false) : Sidebar.OVERFLOW_OPEN)));
    revalidate();
  }

  add(navBtn) {
    let tb = new TabButton(navBtn);
    let existing = this.registeredButtons.putIfAbsent(Sidebar.sanitizeID(navBtn.getId()), tb);
    if ((existing != null))
    {
      if ((existing.navBtn != navBtn))
      {
        Sidebar.log.warn("Tried to add {} with same id as {}", existing.navBtn, navBtn);
      }
      return;
    }
    let tci = this.findOrder(navBtn);
    (tci.real = tb);
    this.add(tb.panel);
    this.reassignButtons();
  }

  remove(navBtn) {
    let id = Sidebar.sanitizeID(navBtn.getId());
    let tb = this.registeredButtons.get_(id);
    if ((tb == null))
    {
      return;
    }
    if ((tb.navBtn != navBtn))
    {
      Sidebar.log.warn("Tried to remove {} with same id as {}", tb.navBtn, navBtn);
      return;
    }
    this.registeredButtons.remove(id);
    for (const v of this.configOrder)
    {
      if ((v instanceof TabConfigItem))
      {
        let tci = v;
        if ((tci.real == tb))
        {
          (tci.real = null);
        }
      }
    }
    let closingOpenTab = (this.selectedTab == tb);
    this.selectedTabHistory.removeIf((it) => (it.tabBtn == tb));
    this.remove(navBtn.getPanel().getWrappedPanel());
    if (closingOpenTab)
    {
      let entry = (__isEmpty(this.selectedTabHistory) ? new HistoryEntry(true, null) : this.selectedTabHistory.getLast());
      this.openPanel(entry.tabBtn, (isVisible() && entry.sidebarOpen), false);
    }
    this.reassignButtons();
  }

  dispatchWindowKeyEvent(ev) {
    if ((!SwingUtilities.getWindowAncestor(this).isFocused()))
    {
      return false;
    }
    for (const listener of this.keyListeners)
    {
      switch (ev.getID()) {
        case KeyEvent.KEY_TYPED:
        case KeyEvent.KEY_PRESSED:
        case KeyEvent.KEY_RELEASED:
      }
      if (ev.isConsumed())
      {
        return true;
      }
    }
    return false;
  }

  toggleSidebar() {
    this.openPanel(this.selectedTab, (!isVisible()), true);
  }

  togglePluginPanel() {
    if (((!isVisible()) || (this.selectedTab == null)))
    {
      let open = null;
      for (let it = this.selectedTabHistory.descendingIterator(); it.hasNext(); )
      {
        let historyEntry = it.next();
        if ((historyEntry.tabBtn != null))
        {
          (open = historyEntry.tabBtn);
          break;
        }
      }
      if (((open == null) && (!__isEmpty(this.registeredButtons))))
      {
        for (const v of this.configOrder)
        {
          if ((v instanceof TabConfigItem))
          {
            (open = v.real);
            if ((open != null))
            {
              break;
            }
          }
        }
      }
      this.openPanel(open, true, false);
    }
    else
    {
      this.openPanel(null, true, false);
    }
  }

  findOrder(btn) {
    let search = new TabConfigItem(btn);
    let hi = 0;
    let hitOverflow = false;
    for (const v of this.configOrder)
    {
      if ((v instanceof TabConfigItem))
      {
        let tci = v;
        if (__eq(search.id, tci.id))
        {
          return tci;
        }
        if (((!hitOverflow) && (Sidebar.TCI_COMPARATOR.compare(tci, search) > 0)))
        {
          (hi++);
        }
      }
      else
      if (__eq(Sidebar.OVERFLOW, v))
      {
        (hitOverflow = true);
      }
    }
    let maxIdx = 0;
    {
      let lo = 0;
      let max = hi;
      let i = 0;
      for (; (i < this.configOrder.size()); (i++))
      {
        let v = this.configOrder.get_(i);
        if ((v instanceof TabConfigItem))
        {
          let tci = v;
          let cmp = Sidebar.TCI_COMPARATOR.compare(tci, search);
          if ((cmp < 0))
          {
            (lo++);
          }
          if ((cmp > 0))
          {
            (hi--);
          }
          let sum = (lo + hi);
          if ((sum >= max))
          {
            (max = sum);
            (maxIdx = (i + 1));
          }
        }
        else
        if (__eq(Sidebar.OVERFLOW, v))
        {
          break;
        }
      }
    }
    this.configOrder.add(maxIdx, search);
    return search;
  }

  reassignButtons() {
    this.sidebarButtons.buttons.clear();
    this.overflowButtons.buttons.clear();
    let into = this.sidebarButtons;
    for (const v of this.configOrder)
    {
      if ((v instanceof TabConfigItem))
      {
        let tci = v;
        if ((tci.real != null))
        {
          (tci.real.parent = into);
          (tci.real.idx = into.buttons.size());
          into.buttons.add(tci.real);
        }
      }
      else
      if (__eq(Sidebar.OVERFLOW, v))
      {
        into.buttonsChanged();
        (into = this.overflowButtons);
      }
    }
    this.updateOverflowActive();
    into.buttonsChanged();
  }

  updateOverflowActive() {
    this.overflowActive.buttons.clear();
    if ((this.overflowButtons.buttons.size() > 0))
    {
      this.overflowMenu.setEnabled(true);
      let overflowIsActive = this.overflowButtons.buttons.contains(this.selectedTab);
      this.overflowActive.buttons.add((overflowIsActive ? this.selectedTab : null));
    }
    else
    {
      this.overflowMenu.setEnabled(false);
    }
    this.sidebarButtons.revalidate();
  }

  setOverflowButtonForceShown(shown) {
    this.overflowMenu.setDisabledIcon((shown ? this.overflowMenu.getIcon() : new ImageIcon()));
  }

  openPanel(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof NavigationButton) return this.openPanel$1(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[1] === 'boolean' && typeof __args[2] === 'boolean') return this.openPanel$3(...__args);
    }
  }

  openPanel$1(button) {
    let tb = null;
    if ((button != null))
    {
      (tb = this.registeredButtons.get_(Sidebar.sanitizeID(button.getId())));
      if ((tb == null))
      {
        return;
      }
    }
    this.openPanel(tb, true, true);
  }

  openPanel$3(tabBtn, showSidebar, pushHistory) {
    let prevTab = (isVisible() ? this.selectedTab : null);
    let newTab = (showSidebar ? tabBtn : null);
    if (((newTab != prevTab) && (prevTab != null)))
    {
      SwingUtil.deactivate(prevTab.pluginPanel);
    }
    if ((isVisible() != showSidebar))
    {
      if (showSidebar)
      {
        this.configManager.unsetConfiguration(RuneLiteConfig.GROUP_NAME, Sidebar.CONFIG_CLIENT_SIDEBAR_CLOSED);
      }
      else
      {
        this.configManager.setConfiguration(RuneLiteConfig.GROUP_NAME, Sidebar.CONFIG_CLIENT_SIDEBAR_CLOSED, true);
      }
      this.setVisible(showSidebar);
      if ((this.toolbarSidebarToggleButton != null))
      {
        this.toolbarSidebarToggleButton.setIcon(new ImageIcon((showSidebar ? this.sidebarCloseIcon : this.sidebarOpenIcon)));
        this.toolbarSidebarToggleButton.setToolTipText((showSidebar ? "Close sidebar" : "Open sidebar"));
      }
    }
    if ((tabBtn != this.selectedTab))
    {
      if ((this.selectedTab != null))
      {
        this.selectedTab.panel.setVisible(false);
      }
      (this.selectedTab = tabBtn);
      if ((this.selectedTab != null))
      {
        this.selectedTab.panel.setVisible(true);
      }
    }
    if ((newTab == null))
    {
      this.giveClientFocus();
    }
    else
    if ((prevTab != newTab))
    {
      SwingUtil.activate(newTab.pluginPanel);
    }
    this.overflowMenu.setPopupMenuVisibleRL(false);
    this.updateOverflowActive();
    this.revalidate();
    this.repaint();
    if (pushHistory)
    {
      pushHistory();
    }
  }

  giveClientFocus() {
    let c = this.client.getCanvas();
    if ((c != null))
    {
      c.requestFocusInWindow();
    }
  }

  pushHistory() {
    this.selectedTabHistory.addLast(new HistoryEntry(this.isVisible(), this.selectedTab));
    if ((this.selectedTabHistory.size() > 4))
    {
      let ent = this.selectedTabHistory.removeFirst();
      if (((ent.tabBtn != null) && this.selectedTabHistory.stream().noneMatch((it) => (it.tabBtn != null))))
      {
        this.selectedTabHistory.removeFirst();
        this.selectedTabHistory.addFirst(ent);
      }
    }
  }

  insert(button, source) {
    let IDX_OVERFLOW_APPEND = (-2);
    if (((this.drag != null) && (button.parent != null)))
    {
      button.parent.repaint();
    }
    (this.drag = source);
    let insertPoint = null;
    let newIdx = (-1);
    let mtPt = SwingUtilities.convertPoint(source.getComponent(), source.getX(), source.getY(), this.overflowMenu);
    if ((this.overflowMenu.contains(mtPt) && (source.getComponent() != this.overflowButtons)))
    {
      this.overflowMenu.setPopupMenuVisibleRL(true);
      (newIdx = IDX_OVERFLOW_APPEND);
    }
    else
    {
      let min = Integer.MAX_VALUE;
      for (const tc of [this.overflowButtons, this.sidebarButtons])
      {
        if ((!tc.isShowing()))
        {
          continue;
        }
        if ((!tc.isValid()))
        {
          tc.validate();
        }
        let pt = SwingUtilities.convertPoint(source.getComponent(), source.getX(), source.getY(), tc);
        let contained = tc.contains(pt);
        if (contained)
        {
          (min = Integer.MAX_VALUE);
          (insertPoint = null);
        }
        for (let i = 0; (i < tc.buttons.size()); (i++))
        {
          let dx = ((tc.x[i] + (Math.trunc(Sidebar.TAB_WIDTH / 2))) - pt.x);
          let dy = ((tc.y[i] + (Math.trunc(Sidebar.TAB_HEIGHT / 2))) - pt.y);
          let dist = ((dx * dx) + (dy * dy));
          if ((dist < min))
          {
            (min = dist);
            (insertPoint = tc.buttons.get_(i));
          }
        }
        if (contained)
        {
          if ((insertPoint == null))
          {
            (newIdx = ((tc == this.sidebarButtons) ? 0 : IDX_OVERFLOW_APPEND));
          }
          break;
        }
      }
    }
    if ((insertPoint == button))
    {
      return;
    }
    if (((insertPoint == null) && (newIdx == (-1))))
    {
      return;
    }
    let oldIdx = (-1);
    for (let i = 0; (i < this.configOrder.size()); (i++))
    {
      let v = this.configOrder.get_(i);
      if ((v instanceof TabConfigItem))
      {
        let tci = v;
        if ((tci.real == button))
        {
          (oldIdx = i);
        }
        else
        if (((newIdx == (-1)) && (tci.real == insertPoint)))
        {
          (newIdx = i);
        }
        else
        {
          continue;
        }
        if (((oldIdx != (-1)) && (newIdx != (-1))))
        {
          break;
        }
      }
    }
    if ((newIdx == IDX_OVERFLOW_APPEND))
    {
      if ((!this.configOrder.contains(Sidebar.OVERFLOW)))
      {
        this.configOrder.add(Sidebar.OVERFLOW);
      }
      (newIdx = (this.configOrder.size() - 1));
    }
    if (((newIdx != (-1)) && (oldIdx != (-1))))
    {
      let old = this.configOrder.remove(oldIdx);
      this.configOrder.add(newIdx, old);
      this.serialize();
      this.reassignButtons();
      button.parent.repaint();
    }
  }

  serialize() {
    let sb = new StringBuilder();
    for (const v of this.configOrder)
    {
      if ((v instanceof TabConfigItem))
      {
        let tci = v;
        sb.append(tci.id).append(32).append(tci.priority).append(44);
      }
      else
      if ((v instanceof String))
      {
        sb.append(v).append(44);
      }
    }
    if ((sb.length > 0))
    {
      sb.setLength((sb.length - 1));
    }
    (this.pendingWrite = sb.toString());
    this.configManager.setConfiguration(RuneLiteConfig.GROUP_NAME, Sidebar.CONFIG_SIDEBAR_ORDER, this.pendingWrite);
    (this.pendingWrite = null);
  }

  deserialize(ser) {
    if ((ser == null))
    {
      (ser = "");
    }
    let newConfigOrder = new ArrayList();
    let keys = new HashSet();
    for (const part of Splitter.on(44).split(ser))
    {
      if (__eq(Sidebar.OVERFLOW, part))
      {
        newConfigOrder.add(Sidebar.OVERFLOW);
      }
      else
      {
        let idx = part.indexOf(32);
        if ((idx != (-1)))
        {
          let id = part.substring(0, idx);
          if (keys.add(id))
          {
            try {
              let prio = Integer.parseInt(part.substring((idx + 1)));
              newConfigOrder.add(new TabConfigItem(id, prio));
            }
            catch (ignored)
            {
            }
          }
        }
      }
    }
    (this.configOrder = newConfigOrder);
    for (const v of this.registeredButtons.values())
    {
      (this.findOrder(v.navBtn).real = v);
    }
    this.reassignButtons();
  }

  onConfigChanged(ev) {
    if ((__eq(RuneLiteConfig.GROUP_NAME, ev.getGroup()) && __eq(Sidebar.CONFIG_SIDEBAR_ORDER, ev.getKey())))
    {
      if (((this.pendingWrite == null) || (!__eq(this.pendingWrite, ev.getNewValue()))))
      {
        SwingUtilities.invokeLater(() => this.deserialize(ev.getNewValue()));
      }
    }
  }

  stopDrag() {
    (this.dragStart = null);
    (this.dragStartContainer = null);
    if ((this.draggedTab == null))
    {
      return;
    }
    (this.draggedTab = null);
    (this.drag = null);
    this.sidebarButtons.revalidate();
    this.overflowButtons.revalidate();
    this.setOverflowButtonForceShown(false);
  }

  repaintTab() {
    if ((this.hoveredTab != null))
    {
      this.hoveredTab.parent.repaint(this.hoveredTab.parent.x[this.hoveredTab.idx], this.hoveredTab.parent.y[this.hoveredTab.idx], Sidebar.TAB_WIDTH, Sidebar.TAB_HEIGHT);
      if (this.overflowActive.buttons.contains(this.hoveredTab))
      {
        this.overflowActive.repaint();
      }
    }
  }

  static sanitizeID(id) {
    Sidebar.__clinit();
    return id.replace(",", "").replace(" ", "");
  }

}


export class HistoryEntry {
  sidebarOpen;
  tabBtn;

  static __clinitDone = false;
  static __clinit() {
    if (HistoryEntry.__clinitDone) return;
    HistoryEntry.__clinitDone = true;
  }

}


export class TabButtonContainer extends JComponent {
  buttons = new ArrayList();
  trailer;
  buttonsPerColumn = 0;
  columns = 0;
  x = new Int32Array(10);
  y = new Int32Array(10);

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    ToolTipManager.sharedInstance().registerComponent(this);
    setOpaque(true);
    setLayout(this);
    let ma = new (class extends MouseAdapter { mousePressed(e) {
      let btnIdx = this.findButton(e.getX(), e.getY());
      if ((btnIdx == (-1)))
      {
        (dragStart = null);
        (dragStartContainer = null);
        return;
      }
      let btn = this.buttons.get_(btnIdx);
      if ((e.getButton() == MouseEvent.BUTTON1))
      {
        if ((((btn == selectedTab) || (selectedTab == null)) || (TabButtonContainer.this_ == overflowButtons)))
        {
          (pendingClick = true);
        }
        else
        {
          (pendingClick = false);
          openPanel(btn, true, true);
        }
        (dragStart = e.getPoint());
        (dragStartContainer = TabButtonContainer.this_);
        (dragOffsetX = (e.getX() - this.x[btnIdx]));
        (dragOffsetY = (e.getY() - this.y[btnIdx]));
      }
      else
      if ((e.getButton() == MouseEvent.BUTTON3))
      {
        if ((btn.navBtn.getPopup() != null))
        {
          let isSubmenu = (TabButtonContainer.this_ == overflowButtons);
          if (isSubmenu)
          {
            overflowSubmenu.getPopupMenu().removeAll();
          }
          let popupMenu = (isSubmenu ? overflowSubmenu.getPopupMenu() : new JPopupMenu());
          for (const entry of btn.navBtn.getPopup().entrySet())
          {
            let menuItem = new JMenuItem(entry.getKey());
            let cb = entry.getValue();
            menuItem.addActionListener((ev) => cb.run());
            popupMenu.add(menuItem);
          }
          let pt = e.getPoint();
          if (isSubmenu)
          {
            overflowSubmenu.setMenuLocation(pt.x, pt.y);
            let msm = MenuSelectionManager.defaultManager();
            let path = [overflowButtonBar, overflowMenu, overflowMenu.getPopupMenu(), overflowSubmenu, overflowSubmenu.getPopupMenu()];
            msm.setSelectedPath(Arrays.copyOf(path, (path.length - 2)));
            msm.setSelectedPath(path);
          }
          else
          {
            popupMenu.show(TabButtonContainer.this_, pt.x, pt.y);
          }
        }
      }
}
mouseClicked(e) {
      if ((pendingClick && (e.getButton() == MouseEvent.BUTTON1)))
      {
        let btnIdx = this.findButton(e.getX(), e.getY());
        if ((btnIdx != (-1)))
        {
          let btn = this.buttons.get_(btnIdx);
          if ((btn == selectedTab))
          {
            openPanel(null, true, true);
          }
          else
          {
            openPanel(btn, true, true);
          }
        }
        (pendingClick = false);
      }
}
mouseReleased(e) {
      stopDrag();
}
mouseDragged(e) {
      if ((((draggedTab == null) && (dragStart != null)) && (dragStartContainer == TabButtonContainer.this_)))
      {
        if ((dragStart.distanceSq(e.getX(), e.getY()) > (10 * 10)))
        {
          let btnIdx = this.findButton(dragStart.x, dragStart.y);
          if ((btnIdx == (-1)))
          {
            (draggedTab = null);
          }
          else
          {
            (draggedTab = this.buttons.get_(btnIdx));
          }
          (pendingClick = false);
          setOverflowButtonForceShown((draggedTab != null));
        }
      }
      if ((draggedTab != null))
      {
        insert(draggedTab, e);
      }
}
mouseExited(e) {
      repaintTab();
      if ((hoveredTabContainer == TabButtonContainer.this_))
      {
        (hoveredTab = null);
        (hoveredTabContainer = null);
      }
}
mouseMoved(e) {
      repaintTab();
      let btnIdx = this.findButton(e.getX(), e.getY());
      if ((btnIdx == (-1)))
      {
        (hoveredTab = null);
        (hoveredTabContainer = null);
      }
      else
      {
        (hoveredTab = this.buttons.get_(btnIdx));
        (hoveredTabContainer = TabButtonContainer.this_);
      }
      repaintTab();
}
 })();
    addMouseListener(ma);
    addMouseMotionListener(ma);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TabButtonContainer.__clinitDone) return;
    TabButtonContainer.__clinitDone = true;
  }

  setTrailer(c) {
    if ((this.trailer != null))
    {
      this.remove(this.trailer);
    }
    (this.trailer = c);
    if ((this.trailer != null))
    {
      this.add(this.trailer);
    }
    revalidate();
    repaint();
  }

  addLayoutComponent(name, comp) {
  }

  removeLayoutComponent(comp) {
  }

  calculateSize(minimum, height) {
    let drivenHeight = (this == sidebarButtons);
    let insets = getInsets();
    let xInsets = (insets.left + insets.right);
    let yInsets = (insets.bottom + insets.top);
    let count = this.buttons.size();
    let trailerHeight = 0;
    if ((this.trailer != null))
    {
      let trailerSize = (minimum ? this.trailer.getMinimumSize() : this.trailer.getPreferredSize());
      (trailerHeight = trailerSize.height);
      (count += (Math.trunc(((trailerSize.height + TAB_HEIGHT) - 1) / TAB_HEIGHT)));
    }
    let rows;
    if (drivenHeight)
    {
      let realHeight = (height - yInsets);
      (rows = (Math.trunc(realHeight / TAB_HEIGHT)));
    }
    else
    {
      (rows = Math.min(count, OVERFLOW_MAX_HEIGHT));
    }
    let columns = ((rows > 0) ? Math.max(1, (Math.trunc(((count + rows) - 1) / rows))) : 1);
    if ((draggedTab != null))
    {
      (columns = Math.max(columns, this.columns));
    }
    (this.columns = columns);
    (rows = (Math.trunc(((count + columns) - 1) / columns)));
    let width = (columns * TAB_WIDTH);
    if (drivenHeight)
    {
      (height = TAB_HEIGHT);
    }
    else
    {
      (height = (rows * TAB_HEIGHT));
    }
    (height = Math.max(height, trailerHeight));
    return new Dimension((width + xInsets), (height + yInsets));
  }

  minimumLayoutSize(comp) {
    return this.calculateSize(true, comp.getHeight());
  }

  preferredLayoutSize(comp) {
    return this.calculateSize(false, comp.getHeight());
  }

  layoutContainer(comp) {
    let lastColumnItems = 0;
    if ((this.trailer != null))
    {
      let trailerSize = this.trailer.getMinimumSize();
      (lastColumnItems += (Math.trunc(((trailerSize.height + TAB_HEIGHT) - 1) / TAB_HEIGHT)));
      this.trailer.setBounds(((sidebarSide == RuneLiteConfig.SidebarSide.LEFT) ? 0 : (getWidth() - TAB_WIDTH)), (getHeight() - trailerSize.height), TAB_WIDTH, trailerSize.height);
    }
    let insets = comp.getInsets();
    let yInsets = (insets.bottom + insets.top);
    let rows = (Math.trunc((comp.getHeight() - yInsets) / TAB_HEIGHT));
    let count = (this.buttons.size() + lastColumnItems);
    let columns = ((rows > 0) ? Math.max(1, (Math.trunc(((count + rows) - 1) / rows))) : 1);
    if ((draggedTab != null))
    {
      (columns = Math.max(columns, this.columns));
    }
    (this.columns = columns);
    let size = this.buttons.size();
    (this.buttonsPerColumn = Math.max(1, (Math.trunc(((size + columns) - 1) / columns))));
    while ((((((size - 1) % this.buttonsPerColumn) + 1) > (rows - lastColumnItems)) && (lastColumnItems < rows)))
    {
      (this.buttonsPerColumn++);
    }
    let xOrigin = insets.left;
    let tabStride = TAB_WIDTH;
    if ((sidebarSide == RuneLiteConfig.SidebarSide.LEFT))
    {
      (xOrigin += ((columns - 1) * tabStride));
      (tabStride = (-tabStride));
    }
    for (let i = 0; (i < this.buttons.size()); (i++))
    {
      let btn = this.buttons.get_(i);
      if ((btn != null))
      {
        (this.x[i] = (xOrigin + ((Math.trunc(i / this.buttonsPerColumn)) * tabStride)));
        (this.y[i] = (insets.top + ((i % this.buttonsPerColumn) * TAB_HEIGHT)));
      }
    }
    repaint();
  }

  buttonsChanged() {
    if ((this.x.length < this.buttons.size()))
    {
      (this.x = Arrays.copyOf(this.x, (this.buttons.size() + 10)));
      (this.y = Arrays.copyOf(this.y, this.x.length));
    }
    revalidate();
    if ((((this == overflowButtons) && overflowMenu.isPopupMenuVisible()) && ((draggedTab == null) || (dragStartContainer != this))))
    {
      let window = SwingUtilities.getWindowAncestor(this);
      (window.getType() == Window.Type.POPUP);
      window.pack();
      let origin = overflowMenu.getPopupMenuOrigin();
      let screen = overflowMenu.getPopupMenu().getInvoker().getLocationOnScreen();
      overflowMenu.getPopupMenu().setLocation((origin.x + screen.x), (origin.y + screen.y));
    }
  }

  findButton(x, y) {
    for (let i = 0; (i < this.buttons.size()); (i++))
    {
      let tb = this.buttons.get_(i);
      if ((((((tb != null) && (x >= this.x[i])) && (x < (this.x[i] + TAB_WIDTH))) && (y >= this.y[i])) && (y < (this.y[i] + TAB_HEIGHT))))
      {
        return i;
      }
    }
    return (-1);
  }

  paintComponent(g) {
    let backgroundColor = ((this == overflowButtons) ? overflowBackgroundColor : Sidebar.this_.backgroundColor);
    if (isOpaque())
    {
      g.setColor(backgroundColor);
      g.fillRect(0, 0, getWidth(), getHeight());
    }
    if ((this == sidebarButtons))
    {
      g.setColor(contentAreaColor);
      g.fillRect(((sidebarSide == RuneLiteConfig.SidebarSide.LEFT) ? (getWidth() - 1) : 0), 0, 1, getHeight());
    }
    let drawDragged = false;
    for (let i = 0; (i < this.buttons.size()); (i++))
    {
      let btn = this.buttons.get_(i);
      if ((((btn != null) && (btn == draggedTab)) && (this != overflowActive)))
      {
        (drawDragged = true);
        g.setColor(FlatUIUtils.deriveColor(hoverColor, backgroundColor));
        g.fillRect(x[i], y[i], TAB_WIDTH, TAB_HEIGHT);
      }
      else
      {
        this.paintTab(g, btn, x[i], y[i]);
      }
    }
    if (drawDragged)
    {
      let pt = SwingUtilities.convertPoint(drag.getSource(), drag.getX(), drag.getY(), this);
      let x = Math.max(0, Math.min((getWidth() - TAB_WIDTH), (pt.x - dragOffsetX)));
      let y = Math.max(0, Math.min((getHeight() - TAB_HEIGHT), (pt.y - dragOffsetY)));
      this.paintTab(g, draggedTab, x, y);
    }
  }

  paintTab(g, btn, x, y) {
    if ((btn == null))
    {
      return;
    }
    let background = backgroundColor;
    if (((((draggedTab == null) && (btn == hoveredTab)) && (hoveredTabContainer == TabButtonContainer.this_)) || (btn == draggedTab)))
    {
      (background = hoverColor);
    }
    g.setColor(FlatUIUtils.deriveColor(background, backgroundColor));
    g.fillRect(x, y, TAB_WIDTH, TAB_HEIGHT);
    if ((btn == selectedTab))
    {
      g.setColor(underlineColor);
      g.fillRect(((sidebarSide == RuneLiteConfig.SidebarSide.LEFT) ? ((x + TAB_WIDTH) - SELECTION_BAR_WIDTH) : x), y, SELECTION_BAR_WIDTH, TAB_HEIGHT);
    }
    btn.icon.paintIcon(this, g, (x + (Math.trunc((TAB_WIDTH - btn.icon.getIconWidth()) / 2))), (y + (Math.trunc((TAB_HEIGHT - btn.icon.getIconHeight()) / 2))));
  }

  getToolTipText(e) {
    let btn = this.findButton(e.getX(), e.getY());
    if ((btn != (-1)))
    {
      return this.buttons.get_(btn).navBtn.getTooltip();
    }
    return super.getToolTipText(e);
  }

}


export class SidebarLayoutManager {
  static __clinitDone = false;
  static __clinit() {
    if (SidebarLayoutManager.__clinitDone) return;
    SidebarLayoutManager.__clinitDone = true;
  }

  addLayoutComponent(name, comp) {
  }

  removeLayoutComponent(comp) {
  }

  calculateSize(comp, minimum) {
    let insets = comp.getInsets();
    let sizeSz = sidebarButtons.calculateSize(minimum, ((comp.getHeight() - insets.top) - insets.bottom));
    let w = sizeSz.width;
    let h = sizeSz.height;
    if ((selectedTab != null))
    {
      let tabSz = (minimum ? selectedTab.panel.getMinimumSize() : selectedTab.panel.getPreferredSize());
      (w += tabSz.width);
      (h = Math.max(h, tabSz.height));
    }
    (w += (insets.left + insets.right));
    (h += (insets.bottom + insets.top));
    return new Dimension(w, h);
  }

  minimumLayoutSize(parent) {
    return this.calculateSize(parent, true);
  }

  preferredLayoutSize(parent) {
    return this.calculateSize(parent, false);
  }

  layoutContainer(comp) {
    let insets = comp.getInsets();
    let x = insets.left;
    let y = insets.top;
    let w = ((comp.getWidth() - insets.left) - insets.right);
    let h = ((comp.getHeight() - insets.top) - insets.bottom);
    let sw = sidebarButtons.calculateSize(false, h).width;
    (w -= sw);
    if ((sidebarSide == RuneLiteConfig.SidebarSide.LEFT))
    {
      sidebarButtons.setBounds(x, y, sw, h);
      (x += sw);
    }
    else
    {
      sidebarButtons.setBounds(w, y, sw, h);
    }
    let selectedPanel = null;
    if ((selectedTab != null))
    {
      (selectedPanel = selectedTab.panel);
    }
    for (let i = 0; (i < comp.getComponentCount()); (i++))
    {
      let in_ = comp.getComponent(i);
      if ((in_ != sidebarButtons))
      {
        in_.setBounds(x, y, w, h);
        in_.setVisible((in_ == selectedPanel));
      }
    }
  }

}


export class TabConfigItem {
  id;
  priority = 0;
  real;

  static __ctorParams = {
    1: [{ type: "NavigationButton", ctor: () => NavigationButton }],
  };

  __chain2(a0, a1) {
    this.id = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.priority = a1;
    if (typeof a1 === 'function') a1.test = a1;
  }

  constructor(btn) {
    this.__chain2(sanitizeID(btn.getId()), btn.getPriority());
  }

  static __clinitDone = false;
  static __clinit() {
    if (TabConfigItem.__clinitDone) return;
    TabConfigItem.__clinitDone = true;
  }

}


export class TabButton {
  navBtn;
  panel;
  pluginPanel;
  icon;
  idx = 0;
  parent;

  static __ctorParams = {
    1: [{ type: "NavigationButton", ctor: () => NavigationButton }],
  };

  constructor(navBtn) {
    (this.navBtn = navBtn);
    (this.pluginPanel = navBtn.getPanel());
    (this.panel = this.pluginPanel.getWrappedPanel());
    let TAB_SIZE = 16;
    (this.icon = new ImageIcon(ImageUtil.resizeImage(navBtn.getIcon(), TAB_SIZE, TAB_SIZE)));
  }

  static __clinitDone = false;
  static __clinit() {
    if (TabButton.__clinitDone) return;
    TabButton.__clinitDone = true;
  }

}


export class OverflowMenu extends JMenu {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (OverflowMenu.__clinitDone) return;
    OverflowMenu.__clinitDone = true;
  }

  getPopupMenuOrigin() {
    let sz = overflowMenu.getPopupMenu().getPreferredSize();
    let sidebarPt = SwingUtilities.convertPoint(sidebarButtons, 0, 0, overflowMenu);
    return new Point(((sidebarSide == RuneLiteConfig.SidebarSide.LEFT) ? (sidebarPt.x + sidebarButtons.getWidth()) : (sidebarPt.x - sz.width)), (overflowMenu.getHeight() - sz.height));
  }

  setPopupMenuVisibleRL(visible) {
    if ((isPopupMenuVisible() == visible))
    {
      return;
    }
    MenuSelectionManager.defaultManager().clearSelectedPath();
    if (visible)
    {
      let msm = MenuSelectionManager.defaultManager();
      let path = [getParent(), this, this.getPopupMenu()];
      msm.setSelectedPath(path);
    }
  }

}


export class OverflowMenuLayoutManager {
  static __clinitDone = false;
  static __clinit() {
    if (OverflowMenuLayoutManager.__clinitDone) return;
    OverflowMenuLayoutManager.__clinitDone = true;
  }

  addLayoutComponent(name, comp) {
  }

  removeLayoutComponent(comp) {
  }

  preferredLayoutSize(parent) {
    return overflowButtons.getPreferredSize();
  }

  minimumLayoutSize(parent) {
    return overflowButtons.getMinimumSize();
  }

  layoutContainer(parent) {
    for (let i = 0; (i < parent.getComponentCount()); (i++))
    {
      let comp = parent.getComponent(i);
      if ((comp == overflowButtons))
      {
        comp.setBounds(parent.getBounds());
      }
      else
      {
        comp.setBounds(0, 0, 0, 0);
      }
    }
  }

}

