import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DevToolsFrame } from './DevToolsFrame.js';
import { DevToolsPlugin } from './DevToolsPlugin.js';
import { InventoryDeltaPanel } from './InventoryDeltaPanel.js';
import { InventoryItem } from './InventoryItem.js';
import { InventoryLog } from './InventoryLog.js';
import { InventoryLogNode } from './InventoryLogNode.js';
import { InventoryTreeNode } from './InventoryTreeNode.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Client } from '../../../api/Client.js';
import { Item } from '../../../api/Item.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ClientUI } from '../../ui/ClientUI.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';

export class InventoryInspector extends DevToolsFrame {
  static __f_MAX_LOG_ENTRIES_done = false;
  static get MAX_LOG_ENTRIES() {
    if (!InventoryInspector.__f_MAX_LOG_ENTRIES_done) { InventoryInspector.__f_MAX_LOG_ENTRIES_done = true; InventoryInspector.__f_MAX_LOG_ENTRIES = 25; }
    return InventoryInspector.__f_MAX_LOG_ENTRIES;
  }
  static set MAX_LOG_ENTRIES(v) { InventoryInspector.__f_MAX_LOG_ENTRIES = v; InventoryInspector.__f_MAX_LOG_ENTRIES_done = true; }
  client;
  eventBus;
  itemManager;
  nodeMap = new HashMap();
  logMap = new HashMap();
  trackerRootNode = new DefaultMutableTreeNode();
  tree = new JTree(this.trackerRootNode);
  deltaPanel;
  static __f_INV_NAMES_done = false;
  static get INV_NAMES() {
    if (!InventoryInspector.__f_INV_NAMES_done) { InventoryInspector.__f_INV_NAMES_done = true; InventoryInspector.__f_INV_NAMES = DevToolsPlugin.loadFieldNames((InventoryID).class); }
    return InventoryInspector.__f_INV_NAMES;
  }
  static set INV_NAMES(v) { InventoryInspector.__f_INV_NAMES = v; InventoryInspector.__f_INV_NAMES_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "EventBus", ctor: () => EventBus }, { type: "ItemManager", ctor: () => ItemManager }, { type: "ClientThread", ctor: () => ClientThread }],
  };

  constructor(client, eventBus, itemManager, clientThread) {
    super(...arguments);
    (this.client = client);
    (this.eventBus = eventBus);
    (this.itemManager = itemManager);
    (this.deltaPanel = new InventoryDeltaPanel(itemManager));
    setLayout(new BorderLayout());
    setTitle("RuneLite Inventory Inspector");
    setIconImages(Arrays.asList(ClientUI.ICON_128, ClientUI.ICON_16));
    this.tree.setBorder(new EmptyBorder(2, 2, 2, 2));
    this.tree.setRootVisible(false);
    this.tree.setShowsRootHandles(true);
    this.tree.addTreeSelectionListener((e) => {
      if ((e.getNewLeadSelectionPath() == null))
      {
        return;
      }
      let node = e.getNewLeadSelectionPath().getLastPathComponent();
      if ((node instanceof InventoryLogNode))
      {
        clientThread.invoke(() => this.displayItemSnapshot(node));
      }
});
    this.tree.setModel(new DefaultTreeModel(this.trackerRootNode));
    let leftSide = new JPanel();
    leftSide.setLayout(new BorderLayout());
    let trackerScroller = new JScrollPane(this.tree);
    trackerScroller.setPreferredSize(new Dimension(200, 400));
    let vertical = trackerScroller.getVerticalScrollBar();
    vertical.addAdjustmentListener(new (class extends AdjustmentListener { actualMax() {
      return (vertical.getMaximum() - vertical.getModel().getExtent());
}
adjustmentValueChanged(e) {
      if ((vertical.getValue() >= lastMaximum))
      {
        vertical.setValue(actualMax());
      }
      (lastMaximum = actualMax());
}
 })());
    leftSide.add(trackerScroller, BorderLayout.CENTER);
    let refreshBtn = new JButton("Refresh");
    refreshBtn.setFocusable(false);
    refreshBtn.addActionListener((e) => this.refreshTracker());
    let clearBtn = new JButton("Clear");
    clearBtn.setFocusable(false);
    clearBtn.addActionListener((e) => this.clearTracker());
    let bottomRow = new JPanel();
    bottomRow.add(refreshBtn);
    bottomRow.add(clearBtn);
    leftSide.add(bottomRow, BorderLayout.SOUTH);
    let gridScroller = new JScrollPane(this.deltaPanel);
    gridScroller.getViewport().setBackground(ColorScheme.DARK_GRAY_COLOR);
    gridScroller.setPreferredSize(new Dimension(200, 400));
    let split = new JSplitPane(JSplitPane.HORIZONTAL_SPLIT, leftSide, gridScroller);
    add(split, BorderLayout.CENTER);
    pack();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryInspector.__clinitDone) return;
    InventoryInspector.__clinitDone = true;
  }

  open() {
    this.eventBus.register(this);
    super.open();
  }

  close() {
    this.eventBus.unregister(this);
    this.clearTracker();
    super.close();
  }

  onItemContainerChanged(event) {
    let id = event.getContainerId();
    let log = new InventoryLog(id, InventoryInspector.INV_NAMES.getOrDefault(id, ("" + id)), event.getItemContainer().getItems(), this.client.getTickCount());
    this.logMap.put(id, log);
  }

  addLog(invLog) {
    let node = this.nodeMap.computeIfAbsent(invLog.getContainerId(), (k) => new InventoryTreeNode(invLog.getContainerId(), invLog.getContainerName()));
    node.add(new InventoryLogNode(invLog));
    while ((node.getChildCount() > InventoryInspector.MAX_LOG_ENTRIES))
    {
      node.remove(0);
    }
  }

  clearTracker() {
    this.logMap.clear();
    this.nodeMap.clear();
    this.deltaPanel.clear();
    this.trackerRootNode.removeAllChildren();
    this.tree.setModel(new DefaultTreeModel(this.trackerRootNode));
  }

  refreshTracker() {
    this.deltaPanel.clear();
    if ((this.logMap.size() > 0))
    {
      this.logMap.values().forEach(__mref(this, "addLog"));
      this.logMap.clear();
    }
    SwingUtilities.invokeLater(() => {
      this.trackerRootNode.removeAllChildren();
      this.nodeMap.values().forEach(__mref(this.trackerRootNode, "add"));
      this.tree.setModel(new DefaultTreeModel(this.trackerRootNode));
});
  }

  displayItemSnapshot(logNode) {
    let treeNode = this.nodeMap.get_(logNode.getLog().getContainerId());
    if ((treeNode == null))
    {
      InventoryInspector.log.warn("Clicked on a JTree node that doesn't map anywhere: {}", logNode);
      return;
    }
    let curItems = logNode.getLog().getItems();
    let curInventory = this.convertToInventoryItems(curItems);
    let deltas = null;
    if ((treeNode.getIndex(logNode) > 0))
    {
      let prevNode = treeNode.getChildBefore(logNode);
      if ((prevNode instanceof InventoryLogNode))
      {
        let prevLogNode = prevNode;
        (deltas = this.compareItemSnapshots(prevLogNode.getLog().getItems(), curItems));
      }
    }
    let added = ((deltas == null) ? null : deltas[0]);
    let removed = ((deltas == null) ? null : deltas[1]);
    SwingUtilities.invokeLater(() => this.deltaPanel.displayItems(curInventory, added, removed));
  }

  convertToInventoryItems(items) {
    let out = new Array(items.length);
    for (let i = 0; (i < items.length); (i++))
    {
      let item = items[i];
      let c = this.itemManager.getItemComposition(item.getId());
      (out[i] = new InventoryItem(i, item, c.getMembersName(), c.isStackable()));
    }
    return out;
  }

  compareItemSnapshots(previous, current) {
    let qtyMap = new HashMap();
    let maxSlots = Math.max(previous.length, current.length);
    for (let i = 0; (i < maxSlots); (i++))
    {
      let prev = ((previous.length > i) ? previous[i] : null);
      let cur = ((current.length > i) ? current[i] : null);
      if ((prev != null))
      {
        qtyMap.merge(prev.getId(), ((-1) * prev.getQuantity()), __mref(Integer, "sum"));
      }
      if ((cur != null))
      {
        qtyMap.merge(cur.getId(), cur.getQuantity(), __mref(Integer, "sum"));
      }
    }
    let result = qtyMap.entrySet().stream().filter((e) => (e.getValue() != 0)).flatMap((e) => {
      let id = e.getKey();
      let qty = e.getValue();
      let c = this.itemManager.getItemComposition(e.getKey());
      let items = [new InventoryItem((-1), new Item(id, qty), c.getMembersName(), c.isStackable())];
      if (((!c.isStackable()) && ((qty > 1) || (qty < (-1)))))
      {
        (items = new Array(Math.abs(qty)));
        for (let i = 0; (i < Math.abs(qty)); (i++))
        {
          let item = new Item(id, Integer.signum(qty));
          (items[i] = new InventoryItem((-1), item, c.getMembersName(), c.isStackable()));
        }
      }
      return Arrays.stream(items);
}).collect(Collectors.partitioningBy((item) => (item.getItem().getQuantity() > 0)));
    let added = result.get_(true).toArray(new Array(0));
    let removed = result.get_(false).stream().peek((i) => i.setItem(new Item(i.getItem().getId(), (-i.getItem().getQuantity())))).toArray(__mref(InventoryItem, "new"));
    return [added, removed];
  }

}

