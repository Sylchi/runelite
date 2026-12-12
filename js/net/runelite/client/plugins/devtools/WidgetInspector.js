import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DevToolsFrame } from './DevToolsFrame.js';
import { WidgetTreeNode } from './WidgetTreeNode.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Client } from '../../../api/Client.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetConfig } from '../../../api/widgets/WidgetConfig.js';
import { WidgetType } from '../../../api/widgets/WidgetType.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { Class } from '../../../../../../tools/runtime/java/lang/Class.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DevToolsConfig } from './DevToolsConfig.js';
import { WidgetInfoTableModel } from './WidgetInfoTableModel.js';

export class WidgetInspector extends DevToolsFrame {
  static __f_widgetNames_done = false;
  static get widgetNames() {
    if (!WidgetInspector.__f_widgetNames_done) { WidgetInspector.__f_widgetNames_done = true; WidgetInspector.__f_widgetNames = new HashMap(); }
    return WidgetInspector.__f_widgetNames;
  }
  static set widgetNames(v) { WidgetInspector.__f_widgetNames = v; WidgetInspector.__f_widgetNames_done = true; }
  static __f_SELECTED_WIDGET_COLOR_done = false;
  static get SELECTED_WIDGET_COLOR() {
    if (!WidgetInspector.__f_SELECTED_WIDGET_COLOR_done) { WidgetInspector.__f_SELECTED_WIDGET_COLOR_done = true; WidgetInspector.__f_SELECTED_WIDGET_COLOR = Color.CYAN; }
    return WidgetInspector.__f_SELECTED_WIDGET_COLOR;
  }
  static set SELECTED_WIDGET_COLOR(v) { WidgetInspector.__f_SELECTED_WIDGET_COLOR = v; WidgetInspector.__f_SELECTED_WIDGET_COLOR_done = true; }
  static __f_SELECTED_WIDGET_HUE;
  static get SELECTED_WIDGET_HUE() {
    WidgetInspector.__clinit();
    return WidgetInspector.__f_SELECTED_WIDGET_HUE;
  }
  static set SELECTED_WIDGET_HUE(v) { WidgetInspector.__clinit(); WidgetInspector.__f_SELECTED_WIDGET_HUE = v; }
  client;
  clientThread;
  config;
  overlay;
  overlayManager;
  widgetTree;
  infoTableModel;
  alwaysOnTop;
  hideHidden;
  root;
  selectedWidget;
  picker = null;
  pickerSelected = false;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    selectedWidget: { type: "Widget", anns: ["Getter"] },
    pickerSelected: { type: "boolean", anns: ["Getter"] },
  };

  static __ctorParams = {
    7: [{ type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "WidgetInfoTableModel", ctor: () => WidgetInfoTableModel }, { type: "DevToolsConfig", ctor: () => DevToolsConfig }, { type: "EventBus", ctor: () => EventBus }, { type: "Provider" }, { type: "OverlayManager", ctor: () => OverlayManager }],
  };

  constructor(client, clientThread, infoTableModel, config, eventBus, overlay, overlayManager) {
    super(...arguments);
    (this.client = client);
    (this.clientThread = clientThread);
    (this.infoTableModel = infoTableModel);
    (this.config = config);
    (this.overlay = overlay);
    (this.overlayManager = overlayManager);
    eventBus.register(this);
    setTitle("RuneLite Widget Inspector");
    setLayout(new BorderLayout());
    (this.widgetTree = new JTree(new DefaultMutableTreeNode()));
    this.widgetTree.setRootVisible(false);
    this.widgetTree.setShowsRootHandles(true);
    this.widgetTree.getSelectionModel().addTreeSelectionListener((e) => {
      let selected = this.widgetTree.getLastSelectedPathComponent();
      if ((selected instanceof WidgetTreeNode))
      {
        let node = selected;
        let widget = node.getWidget();
        this.setSelectedWidget(widget, false);
      }
});
    let treeScrollPane = new JScrollPane(this.widgetTree);
    treeScrollPane.setPreferredSize(new Dimension(400, 800));
    let widgetInfo = new JTable(infoTableModel);
    let infoScrollPane = new JScrollPane(widgetInfo);
    infoScrollPane.setPreferredSize(new Dimension(600, 800));
    let bottomPanel = new JPanel();
    add(bottomPanel, BorderLayout.SOUTH);
    let refreshWidgetsBtn = new JButton("Refresh");
    refreshWidgetsBtn.addActionListener((e) => this.refreshWidgets());
    bottomPanel.add(refreshWidgetsBtn);
    (this.alwaysOnTop = new JCheckBox("Always on top"));
    this.alwaysOnTop.addItemListener((ev) => config.inspectorAlwaysOnTop(this.alwaysOnTop.isSelected()));
    this.onConfigChanged(null);
    bottomPanel.add(this.alwaysOnTop);
    (this.hideHidden = new JCheckBox("Hide hidden"));
    this.hideHidden.setSelected(true);
    this.hideHidden.addItemListener((ev) => this.refreshWidgets());
    bottomPanel.add(this.hideHidden);
    let revalidateWidget = new JButton("Revalidate");
    revalidateWidget.addActionListener((ev) => clientThread.invokeLater(() => {
      if ((this.selectedWidget == null))
      {
        return;
      }
      this.selectedWidget.revalidate();
}));
    bottomPanel.add(revalidateWidget);
    let split = new JSplitPane(JSplitPane.HORIZONTAL_SPLIT, treeScrollPane, infoScrollPane);
    add(split, BorderLayout.CENTER);
    pack();
  }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetInspector.__clinitDone) return;
    WidgetInspector.__clinitDone = true;
    let hsb = new Float32Array(3);
    Color.RGBtoHSB(WidgetInspector.SELECTED_WIDGET_COLOR.getRed(), WidgetInspector.SELECTED_WIDGET_COLOR.getGreen(), WidgetInspector.SELECTED_WIDGET_COLOR.getBlue(), hsb);
    (WidgetInspector.SELECTED_WIDGET_HUE = hsb[0]);
  }

  onConfigChanged(ev) {
    let onTop = this.config.inspectorAlwaysOnTop();
    setAlwaysOnTop(onTop);
    this.alwaysOnTop.setSelected(onTop);
  }

  refreshWidgets() {
    this.clientThread.invokeLater(() => {
      let rootWidgets = this.client.getWidgetRoots();
      (this.root = new DefaultMutableTreeNode());
      let wasSelectedWidget = this.selectedWidget;
      (this.selectedWidget = null);
      for (const widget of rootWidgets)
      {
        let childNode = this.addWidget("R", widget);
        if ((childNode != null))
        {
          this.root.add(childNode);
        }
      }
      SwingUtilities.invokeLater(() => {
        this.widgetTree.setModel(new DefaultTreeModel(this.root));
        this.setSelectedWidget(wasSelectedWidget, true);
  });
});
  }

  addWidget(type, widget) {
    if (((widget == null) || (this.hideHidden.isSelected() && widget.isHidden())))
    {
      return null;
    }
    let node = new WidgetTreeNode(type, widget);
    let childComponents = widget.getDynamicChildren();
    if ((childComponents != null))
    {
      for (const component of childComponents)
      {
        let childNode = this.addWidget("D", component);
        if ((childNode != null))
        {
          node.add(childNode);
        }
      }
    }
    (childComponents = widget.getStaticChildren());
    if ((childComponents != null))
    {
      for (const component of childComponents)
      {
        let childNode = this.addWidget("S", component);
        if ((childNode != null))
        {
          node.add(childNode);
        }
      }
    }
    (childComponents = widget.getNestedChildren());
    if ((childComponents != null))
    {
      for (const component of childComponents)
      {
        let childNode = this.addWidget("N", component);
        if ((childNode != null))
        {
          node.add(childNode);
        }
      }
    }
    return node;
  }

  setSelectedWidget(widget, updateTree) {
    this.infoTableModel.setWidget(widget);
    if ((this.selectedWidget == widget))
    {
      return;
    }
    (this.selectedWidget = widget);
    if (((this.root == null) || (!updateTree)))
    {
      return;
    }
    this.clientThread.invoke(() => {
      let treePath = new Stack();
      for (let w = widget; (w != null); (w = w.getParent()))
      {
        treePath.push(w);
      }
      let node = this.root;
      deeper:
      while ((!treePath.empty()))
      {
        let w = treePath.pop();
        for (let it = node.children(); it.hasMoreElements(); )
        {
          let inner = it.nextElement();
          if (((inner.getWidget().getId() == w.getId()) && (inner.getWidget().getIndex() == w.getIndex())))
          {
            (node = inner);
            continue;
            deeper;
          }
        }
      }
      let fnode = node;
      SwingUtilities.invokeLater(() => {
        this.widgetTree.getSelectionModel().clearSelection();
        this.widgetTree.getSelectionModel().addSelectionPath(new TreePath(fnode.getPath()));
  });
});
  }

  static getWidgetName(componentId) {
    WidgetInspector.__clinit();
    if (__isEmpty(WidgetInspector.widgetNames))
    {
      try {
        for (const innerClass of (InterfaceID).class.getDeclaredClasses())
        {
          for (const field of innerClass.getDeclaredFields())
          {
            let id = field.getInt(null);
            let name = ((innerClass.getSimpleName() + ".") + field.getName());
            WidgetInspector.widgetNames.put(id, name);
          }
        }
      }
      catch (ex)
      {
        WidgetInspector.log.error("error setting up widget names", ex);
      }
    }
    return WidgetInspector.widgetNames.get_(componentId);
  }

  open() {
    super.open();
    this.overlayManager.add(this.overlay.get_());
    this.clientThread.invokeLater(__mref(this, "addPickerWidget"));
  }

  close() {
    this.overlayManager.remove(this.overlay.get_());
    this.clientThread.invokeLater(__mref(this, "removePickerWidget"));
    this.setSelectedWidget(null, false);
    super.close();
  }

  removePickerWidget() {
    if ((this.picker == null))
    {
      return;
    }
    let parent = this.picker.getParent();
    if ((parent == null))
    {
      return;
    }
    let children = parent.getChildren();
    if ((((children == null) || (children.length <= this.picker.getIndex())) || (children[this.picker.getIndex()] != this.picker)))
    {
      return;
    }
    (children[this.picker.getIndex()] = null);
  }

  addPickerWidget() {
    this.removePickerWidget();
    let x = 10;
    let y = 2;
    let parent = this.client.getWidget(InterfaceID.Orbs.UNIVERSE);
    if (((parent == null) || parent.isHidden()))
    {
      (parent = this.client.getWidget(InterfaceID.OrbsNomap.UNIVERSE));
      (x = 32);
      (y = 0);
    }
    if (((parent == null) || parent.isHidden()))
    {
      let roots = this.client.getWidgetRoots();
      (parent = Stream.of_(roots).filter((w) => (((w.getType() == WidgetType.LAYER) && (w.getContentType() == 0)) && (!w.isSelfHidden()))).sorted(Comparator.comparingInt((Widget, w) => (w.getRelativeX() + w.getRelativeY())).reversed().thenComparingInt(__mref(Widget, "getId")).reversed()).findFirst().get_());
      (x = 4);
      (y = 4);
    }
    (this.picker = parent.createChild((-1), WidgetType.GRAPHIC));
    WidgetInspector.log.info("Picker is {}.{} [{}]", WidgetUtil.componentToInterface(this.picker.getId()), WidgetUtil.componentToId(this.picker.getId()), this.picker.getIndex());
    this.picker.setSpriteId(SpriteID.OptionsIcons.MOBILE_FINGER_ON_INTERFACE);
    this.picker.setOriginalWidth(15);
    this.picker.setOriginalHeight(17);
    this.picker.setOriginalX(x);
    this.picker.setOriginalY(y);
    this.picker.revalidate();
    this.picker.setTargetVerb("Select");
    this.picker.setName("Pick");
    this.picker.setClickMask(WidgetConfig.USE_WIDGET);
    this.picker.setNoClickThrough(true);
    this.picker.setOnTargetEnterListener((ev) => {
      (this.pickerSelected = true);
      this.picker.setOpacity(30);
      this.client.setAllWidgetsAreOpTargetable(true);
});
    this.picker.setOnTargetLeaveListener((ev) => this.onPickerDeselect());
  }

  onPickerDeselect() {
    this.client.setAllWidgetsAreOpTargetable(false);
    this.picker.setOpacity(0);
    (this.pickerSelected = false);
  }

  onMenuOptionClicked(ev) {
    if ((!this.pickerSelected))
    {
      return;
    }
    this.onPickerDeselect();
    this.client.setWidgetSelected(false);
    ev.consume();
    let target = this.getWidgetForMenuOption(ev.getMenuAction(), ev.getParam0(), ev.getParam1());
    if ((target == null))
    {
      return;
    }
    this.setSelectedWidget(target, true);
  }

  onMenuEntryAdded(event) {
    if ((!this.pickerSelected))
    {
      return;
    }
    let menuEntries = this.client.getMenuEntries();
    for (let i = 0; (i < menuEntries.length); (i++))
    {
      let entry = menuEntries[i];
      if ((entry.getType() != MenuAction.WIDGET_TARGET_ON_WIDGET))
      {
        continue;
      }
      let name = ((WidgetUtil.componentToInterface(entry.getParam1()) + ".") + WidgetUtil.componentToId(entry.getParam1()));
      if ((entry.getParam0() != (-1)))
      {
        (name += ((" [" + entry.getParam0()) + "]"));
      }
      let color = this.colorForWidget(i, menuEntries.length);
      entry.setTarget(ColorUtil.wrapWithColorTag(name, color));
    }
  }

  colorForWidget(index, length) {
    let h = ((WidgetInspector.SELECTED_WIDGET_HUE + 0.1) + ((0.8 / length) * index));
    return Color.getHSBColor(h, 1, 1);
  }

  getWidgetForMenuOption(type, param0, param1) {
    if ((type == MenuAction.WIDGET_TARGET_ON_WIDGET))
    {
      let w = this.client.getWidget(param1);
      if ((param0 != (-1)))
      {
        (w = w.getChild(param0));
      }
      return w;
    }
    return null;
  }

  static getWidgetIdentifier(widget) {
    WidgetInspector.__clinit();
    let id = widget.getId();
    let str = ((WidgetUtil.componentToInterface(id) + ".") + WidgetUtil.componentToId(id));
    if ((widget.getIndex() != (-1)))
    {
      (str += (("[" + widget.getIndex()) + "]"));
    }
    let name = WidgetInspector.getWidgetName(id);
    if ((name != null))
    {
      (str += (" " + name));
    }
    return str;
  }

}

