import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DevToolsFrame } from './DevToolsFrame.js';
import { WidgetInspector } from './WidgetInspector.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Client } from '../../../api/Client.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../ui/DynamicGridLayout.js';
import { FontManager } from '../../ui/FontManager.js';
import { Text } from '../../util/Text.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { NumberFormatException } from '../../../../../../tools/runtime/java/lang/NumberFormatException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ScriptInspector extends DevToolsFrame {
  static __f_DEFAULT_BLACKLIST_done = false;
  static get DEFAULT_BLACKLIST() {
    if (!ScriptInspector.__f_DEFAULT_BLACKLIST_done) { ScriptInspector.__f_DEFAULT_BLACKLIST_done = true; ScriptInspector.__f_DEFAULT_BLACKLIST = "3174,1004"; }
    return ScriptInspector.__f_DEFAULT_BLACKLIST;
  }
  static set DEFAULT_BLACKLIST(v) { ScriptInspector.__f_DEFAULT_BLACKLIST = v; ScriptInspector.__f_DEFAULT_BLACKLIST_done = true; }
  static __f_MAX_LOG_ENTRIES_done = false;
  static get MAX_LOG_ENTRIES() {
    if (!ScriptInspector.__f_MAX_LOG_ENTRIES_done) { ScriptInspector.__f_MAX_LOG_ENTRIES_done = true; ScriptInspector.__f_MAX_LOG_ENTRIES = 10000; }
    return ScriptInspector.__f_MAX_LOG_ENTRIES;
  }
  static set MAX_LOG_ENTRIES(v) { ScriptInspector.__f_MAX_LOG_ENTRIES = v; ScriptInspector.__f_MAX_LOG_ENTRIES_done = true; }
  client;
  eventBus;
  configManager;
  tracker = new JPanel();
  currentNode;
  lastTick = 0;
  blacklist;
  highlights;
  jList;
  listModel;
  state = ListState.BLACKLIST;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    blacklist: { type: "Set", anns: ["SuppressWarnings({PMD.ImmutableField})"] },
    highlights: { type: "Set", anns: ["SuppressWarnings({PMD.ImmutableField})"] },
  };

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "EventBus", ctor: () => EventBus }, { type: "ConfigManager", ctor: () => ConfigManager }],
  };

  constructor(client, eventBus, configManager) {
    super(...arguments);
    (this.eventBus = eventBus);
    (this.client = client);
    (this.configManager = configManager);
    setTitle("RuneLite Script Inspector");
    setLayout(new BorderLayout());
    this.tracker.setLayout(new DynamicGridLayout(0, 1, 0, 3));
    let leftSide = new JPanel();
    leftSide.setLayout(new BorderLayout());
    let trackerWrapper = new JPanel();
    trackerWrapper.setLayout(new BorderLayout());
    trackerWrapper.add(this.tracker, BorderLayout.NORTH);
    let trackerScroller = new JScrollPane(trackerWrapper);
    trackerScroller.setPreferredSize(new Dimension(400, 400));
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
    let bottomLeftRow = new JPanel();
    let clearBtn = new JButton("Clear");
    clearBtn.addActionListener((e) => {
      this.tracker.removeAll();
      this.tracker.revalidate();
});
    bottomLeftRow.add(clearBtn);
    leftSide.add(bottomLeftRow, BorderLayout.SOUTH);
    add(leftSide, BorderLayout.CENTER);
    let blacklistConfig = configManager.getConfiguration("devtools", "blacklist");
    if ((blacklistConfig == null))
    {
      (blacklistConfig = ScriptInspector.DEFAULT_BLACKLIST);
    }
    try {
      (this.blacklist = new HashSet(Lists.transform(Text.fromCSV(blacklistConfig), __mref(Integer, "parseInt"))));
    }
    catch (e)
    {
      (this.blacklist = new HashSet(Lists.transform(Text.fromCSV(ScriptInspector.DEFAULT_BLACKLIST), __mref(Integer, "parseInt"))));
    }
    let highlightsConfig = configManager.getConfiguration("devtools", "highlights");
    if ((highlightsConfig == null))
    {
      (highlightsConfig = "");
    }
    try {
      (this.highlights = new HashSet(Lists.transform(Text.fromCSV(highlightsConfig), __mref(Integer, "parseInt"))));
    }
    catch (e)
    {
      (this.highlights = new HashSet());
    }
    let rightSide = new JPanel();
    rightSide.setLayout(new BorderLayout());
    (this.listModel = new DefaultListModel());
    this.changeState(ListState.BLACKLIST);
    (this.jList = new JList(this.listModel));
    this.jList.setSelectionMode(ListSelectionModel.SINGLE_SELECTION);
    let listScrollPane = new JScrollPane(this.jList);
    let blacklistButton = new JButton("Blacklist");
    blacklistButton.addActionListener((e) => this.changeState(ListState.BLACKLIST));
    let highlightsButton = new JButton("Highlights");
    highlightsButton.addActionListener((e) => this.changeState(ListState.HIGHLIGHT));
    let topLeftRow = new JPanel();
    topLeftRow.setLayout(new FlowLayout());
    topLeftRow.add(blacklistButton);
    topLeftRow.add(highlightsButton);
    rightSide.add(topLeftRow, BorderLayout.NORTH);
    rightSide.add(listScrollPane, BorderLayout.CENTER);
    let jSpinner = new JSpinner();
    let mySpinnerEditor = jSpinner.getEditor();
    let textField = mySpinnerEditor.getTextField();
    textField.setColumns(5);
    let addButton = new JButton("Add");
    addButton.addActionListener((e) => this.addToSet(jSpinner));
    let removeButton = new JButton("Remove");
    removeButton.addActionListener((e) => this.removeSelectedFromSet());
    let bottomButtonRow = new JPanel();
    bottomButtonRow.setLayout(new FlowLayout());
    bottomButtonRow.add(addButton);
    bottomButtonRow.add(jSpinner);
    bottomButtonRow.add(removeButton);
    rightSide.add(bottomButtonRow, BorderLayout.SOUTH);
    add(rightSide, BorderLayout.EAST);
    pack();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScriptInspector.__clinitDone) return;
    ScriptInspector.__clinitDone = true;
  }

  onScriptPreFired(event) {
    let newNode = new ScriptTreeNode(event.getScriptId());
    if ((event.getScriptEvent() != null))
    {
      newNode.setSource(event.getScriptEvent().getSource());
      newNode.setArgs(event.getScriptEvent().getArguments());
    }
    if ((this.currentNode == null))
    {
      (this.currentNode = newNode);
    }
    else
    {
      let count = 0;
      let children = this.currentNode.children();
      if ((children != null))
      {
        while (children.hasMoreElements())
        {
          let child = children.nextElement();
          if ((child.getScriptId() == event.getScriptId()))
          {
            (count++);
          }
        }
        newNode.setDuplicateNumber((count + 1));
      }
      this.currentNode.add(newNode);
      (this.currentNode = newNode);
    }
  }

  onScriptPostFired(event) {
    if (((this.currentNode == null) || (this.currentNode.getScriptId() != event.getScriptId())))
    {
      ScriptInspector.log.warn(("a script was post-fired that was never pre-fired. Script id: " + event.getScriptId()));
      return;
    }
    if ((this.currentNode.getParent() != null))
    {
      (this.currentNode = this.currentNode.getParent());
    }
    else
    {
      this.addScriptLog(this.currentNode);
      (this.currentNode = null);
    }
  }

  open() {
    this.eventBus.register(this);
    super.open();
  }

  close() {
    this.configManager.setConfiguration("devtools", "highlights", Text.toCSV(Lists.transform(new ArrayList(this.highlights), __mref(String, "valueOf"))));
    this.configManager.setConfiguration("devtools", "blacklist", Text.toCSV(Lists.transform(new ArrayList(this.blacklist), __mref(String, "valueOf"))));
    (this.currentNode = null);
    this.eventBus.unregister(this);
    super.close();
  }

  addScriptLog(treeNode) {
    if (this.blacklist.contains(treeNode.getScriptId()))
    {
      return;
    }
    let tick = this.client.getTickCount();
    SwingUtilities.invokeLater(() => {
      if ((tick != this.lastTick))
      {
        (this.lastTick = tick);
        let header = new JLabel(("Tick " + tick));
        header.setFont(FontManager.getRunescapeSmallFont());
        header.setBorder(new CompoundBorder(BorderFactory.createMatteBorder(0, 0, 1, 0, ColorScheme.LIGHT_GRAY_COLOR), BorderFactory.createEmptyBorder(3, 6, 0, 0)));
        this.tracker.add(header);
      }
      let treeModel = new DefaultTreeModel(treeNode);
      let tree = new JTree(treeModel);
      tree.setRootVisible(true);
      tree.setShowsRootHandles(true);
      tree.collapsePath(new TreePath(treeNode));
      let highlightNode = this.findHighlightPathNode(treeNode);
      if ((highlightNode != null))
      {
        tree.setExpandsSelectedPaths(true);
        tree.setSelectionPath(new TreePath(treeModel.getPathToRoot(highlightNode)));
      }
      this.tracker.add(tree);
      while ((this.tracker.getComponentCount() > ScriptInspector.MAX_LOG_ENTRIES))
      {
        this.tracker.remove(0);
      }
      this.tracker.revalidate();
});
  }

  changeState(state) {
    (this.state = state);
    this.refreshList();
  }

  addToSet(spinner) {
    let script = spinner.getValue();
    let set_ = this.getSet();
    set_.add(script);
    this.refreshList();
    spinner.setValue(0);
  }

  removeSelectedFromSet() {
    let index = this.jList.getSelectedIndex();
    if ((index == (-1)))
    {
      return;
    }
    let script = this.listModel.get_(index);
    this.getSet().remove(script);
    this.refreshList();
  }

  refreshList() {
    this.listModel.clear();
    let set_ = this.getSet();
    for (const i of set_)
    {
      this.listModel.addElement(i);
    }
  }

  getSet() {
    let set_;
    if ((this.state == ListState.BLACKLIST))
    {
      (set_ = this.blacklist);
    }
    else
    {
      (set_ = this.highlights);
    }
    return set_;
  }

  findHighlightPathNode(node) {
    if (this.highlights.contains(node.getScriptId()))
    {
      return node;
    }
    let children = node.children();
    if ((children != null))
    {
      while (children.hasMoreElements())
      {
        let child = children.nextElement();
        let find = this.findHighlightPathNode(child);
        if ((find != null))
        {
          return find;
        }
      }
    }
    return null;
  }

}


export class ListState {
  static BLACKLIST = Object.assign(new ListState(), { __enumName: "BLACKLIST" });
  static HIGHLIGHT = Object.assign(new ListState(), { __enumName: "HIGHLIGHT" });
  name() { return this.__enumName; }
  static values() { return [ListState.BLACKLIST, ListState.HIGHLIGHT]; }

  static __clinitDone = false;
  static __clinit() {
    if (ListState.__clinitDone) return;
    ListState.__clinitDone = true;
  }

}


export class ScriptTreeNode extends DefaultMutableTreeNode {
  scriptId = 0;
  source;
  duplicateNumber = 1;
  args;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScriptTreeNode.__clinitDone) return;
    ScriptTreeNode.__clinitDone = true;
  }

  toString() {
    let output = Integer.toString(this.scriptId);
    if ((this.duplicateNumber != 1))
    {
      (output += ((" (" + this.duplicateNumber) + ")"));
    }
    if ((this.source != null))
    {
      let id = this.source.getId();
      (output += ((("  -  " + WidgetUtil.componentToInterface(id)) + ".") + WidgetUtil.componentToId(id)));
      if ((this.source.getIndex() != (-1)))
      {
        (output += (("[" + this.source.getIndex()) + "]"));
      }
      let name = WidgetInspector.getWidgetName(id);
      if ((name != null))
      {
        (output += (" " + name));
      }
    }
    if ((this.args != null))
    {
      (output += (" args: " + Arrays.toString(this.args)));
    }
    return output;
  }

}

