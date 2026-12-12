import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RegionFilterMode } from './RegionFilterMode.js';
import { WorldTableHeader } from './WorldTableHeader.js';
import { WorldTableRow } from './WorldTableRow.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { EnumComposition } from '../../../api/EnumComposition.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../ui/DynamicGridLayout.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { SubscriptionFilterMode } from './SubscriptionFilterMode.js';
import { WorldHopperPlugin } from './WorldHopperPlugin.js';
import { WorldTypeFilter } from './WorldTypeFilter.js';

export class WorldSwitcherPanel extends PluginPanel {
  static __f_ODD_ROW_done = false;
  static get ODD_ROW() {
    if (!WorldSwitcherPanel.__f_ODD_ROW_done) { WorldSwitcherPanel.__f_ODD_ROW_done = true; WorldSwitcherPanel.__f_ODD_ROW = new Color(44, 44, 44); }
    return WorldSwitcherPanel.__f_ODD_ROW;
  }
  static set ODD_ROW(v) { WorldSwitcherPanel.__f_ODD_ROW = v; WorldSwitcherPanel.__f_ODD_ROW_done = true; }
  static __f_WORLD_COLUMN_WIDTH_done = false;
  static get WORLD_COLUMN_WIDTH() {
    if (!WorldSwitcherPanel.__f_WORLD_COLUMN_WIDTH_done) { WorldSwitcherPanel.__f_WORLD_COLUMN_WIDTH_done = true; WorldSwitcherPanel.__f_WORLD_COLUMN_WIDTH = 60; }
    return WorldSwitcherPanel.__f_WORLD_COLUMN_WIDTH;
  }
  static set WORLD_COLUMN_WIDTH(v) { WorldSwitcherPanel.__f_WORLD_COLUMN_WIDTH = v; WorldSwitcherPanel.__f_WORLD_COLUMN_WIDTH_done = true; }
  static __f_PLAYERS_COLUMN_WIDTH_done = false;
  static get PLAYERS_COLUMN_WIDTH() {
    if (!WorldSwitcherPanel.__f_PLAYERS_COLUMN_WIDTH_done) { WorldSwitcherPanel.__f_PLAYERS_COLUMN_WIDTH_done = true; WorldSwitcherPanel.__f_PLAYERS_COLUMN_WIDTH = 40; }
    return WorldSwitcherPanel.__f_PLAYERS_COLUMN_WIDTH;
  }
  static set PLAYERS_COLUMN_WIDTH(v) { WorldSwitcherPanel.__f_PLAYERS_COLUMN_WIDTH = v; WorldSwitcherPanel.__f_PLAYERS_COLUMN_WIDTH_done = true; }
  static __f_PING_COLUMN_WIDTH_done = false;
  static get PING_COLUMN_WIDTH() {
    if (!WorldSwitcherPanel.__f_PING_COLUMN_WIDTH_done) { WorldSwitcherPanel.__f_PING_COLUMN_WIDTH_done = true; WorldSwitcherPanel.__f_PING_COLUMN_WIDTH = 47; }
    return WorldSwitcherPanel.__f_PING_COLUMN_WIDTH;
  }
  static set PING_COLUMN_WIDTH(v) { WorldSwitcherPanel.__f_PING_COLUMN_WIDTH = v; WorldSwitcherPanel.__f_PING_COLUMN_WIDTH_done = true; }
  listContainer = new JPanel();
  active;
  worldHeader;
  playersHeader;
  activityHeader;
  pingHeader;
  orderIndex = WorldOrder.WORLD;
  ascendingOrder = true;
  rows = new ArrayList();
  plugin;
  subscriptionFilterMode;
  regionFilterMode;
  worldTypeFilters;

  static __fieldAnns = {
    active: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)"] },
    subscriptionFilterMode: { type: "SubscriptionFilterMode", anns: ["Setter(AccessLevel.PACKAGE)"], ctor: () => SubscriptionFilterMode },
    regionFilterMode: { type: "Set", anns: ["Setter(AccessLevel.PACKAGE)"] },
    worldTypeFilters: { type: "Set", anns: ["Setter(AccessLevel.PACKAGE)"] },
  };

  static __ctorParams = {
    1: [{ type: "WorldHopperPlugin", ctor: () => WorldHopperPlugin }],
  };

  constructor(plugin) {
    super(...arguments);
    (this.plugin = plugin);
    setBorder(null);
    setLayout(new DynamicGridLayout(0, 1));
    let headerContainer = this.buildHeader();
    this.listContainer.setLayout(new GridLayout(0, 1));
    add(headerContainer);
    add(this.listContainer);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldSwitcherPanel.__clinitDone) return;
    WorldSwitcherPanel.__clinitDone = true;
  }

  onActivate() {
    (this.active = true);
    this.updateList();
  }

  onDeactivate() {
    (this.active = false);
  }

  switchCurrentHighlight(newWorld, lastWorld) {
    for (const row of this.rows)
    {
      if ((row.getWorld().getId() == newWorld))
      {
        row.recolour(true);
      }
      else
      if ((row.getWorld().getId() == lastWorld))
      {
        row.recolour(false);
      }
    }
  }

  updateListData(worldData) {
    for (const worldTableRow of this.rows)
    {
      let world = worldTableRow.getWorld();
      let playerCount = worldData.get_(world.getId());
      if ((playerCount != null))
      {
        worldTableRow.updatePlayerCount(playerCount);
      }
    }
    if ((this.orderIndex == WorldOrder.PLAYERS))
    {
      this.updateList();
    }
  }

  updatePing(world, ping) {
    for (const worldTableRow of this.rows)
    {
      if ((worldTableRow.getWorld().getId() == world))
      {
        worldTableRow.setPing(ping);
        if ((this.orderIndex == WorldOrder.PING))
        {
          this.updateList();
        }
        break;
      }
    }
  }

  hidePing() {
    for (const worldTableRow of this.rows)
    {
      worldTableRow.hidePing();
    }
  }

  showPing() {
    for (const worldTableRow of this.rows)
    {
      worldTableRow.showPing();
    }
  }

  updateList() {
    this.rows.sort((r1, r2) => {
      switch (this.orderIndex) {
        case (typeof PING === 'undefined' ? null : PING):
        case (typeof WORLD === 'undefined' ? null : WORLD):
        case (typeof PLAYERS === 'undefined' ? null : PLAYERS):
        case (typeof ACTIVITY === 'undefined' ? null : ACTIVITY):
        default:
      }
});
    this.rows.sort((r1, r2) => {
      let b1 = this.plugin.isFavorite(r1.getWorld());
      let b2 = this.plugin.isFavorite(r2.getWorld());
      return Boolean.compare(b2, b1);
});
    this.listContainer.removeAll();
    for (let i = 0; (i < this.rows.size()); (i++))
    {
      let row = this.rows.get_(i);
      row.setBackground((((i % 2) == 0) ? WorldSwitcherPanel.ODD_ROW : ColorScheme.DARK_GRAY_COLOR));
      this.listContainer.add(row);
    }
    this.listContainer.revalidate();
    this.listContainer.repaint();
  }

  getCompareValue(row1, row2, compareByFn) {
    let ordering = Ordering.natural();
    if ((!this.ascendingOrder))
    {
      (ordering = ordering.reverse());
    }
    (ordering = ordering.nullsLast());
    return ordering.compare(compareByFn.apply(row1), compareByFn.apply(row2));
  }

  updateFavoriteMenu(world, favorite) {
    for (const row of this.rows)
    {
      if ((row.getWorld().getId() == world))
      {
        row.setFavoriteMenu(favorite);
      }
    }
  }

  populate(worlds, worldLocations) {
    this.rows.clear();
    for (let i = 0; (i < worlds.size()); (i++))
    {
      let world = worlds.get_(i);
      switch (this.subscriptionFilterMode) {
        case (typeof FREE === 'undefined' ? null : FREE):
        case (typeof MEMBERS === 'undefined' ? null : MEMBERS):
      }
      if ((((!__isEmpty(this.regionFilterMode)) && (world.getRegion() != null)) && (!this.regionFilterMode.contains(RegionFilterMode.of_(world.getRegion())))))
      {
        continue;
      }
      if ((!__isEmpty(this.worldTypeFilters)))
      {
        let matches = false;
        for (const worldTypeFilter of this.worldTypeFilters)
        {
          (matches |= worldTypeFilter.matches(world.getTypes()));
        }
        if ((!matches))
        {
          continue;
        }
      }
      this.rows.add(this.buildRow(world, ((i % 2) == 0), ((world.getId() == this.plugin.getCurrentWorld()) && (this.plugin.getLastWorld() != 0)), this.plugin.isFavorite(world), ((worldLocations != null) ? worldLocations.getIntValue(world.getId()) : (-1))));
    }
    this.updateList();
  }

  orderBy(order) {
    this.pingHeader.highlight(false, this.ascendingOrder);
    this.worldHeader.highlight(false, this.ascendingOrder);
    this.playersHeader.highlight(false, this.ascendingOrder);
    this.activityHeader.highlight(false, this.ascendingOrder);
    switch (order) {
      case (typeof PING === 'undefined' ? null : PING):
      case (typeof WORLD === 'undefined' ? null : WORLD):
      case (typeof PLAYERS === 'undefined' ? null : PLAYERS):
      case (typeof ACTIVITY === 'undefined' ? null : ACTIVITY):
    }
    (this.orderIndex = order);
    this.updateList();
  }

  buildHeader() {
    let header = new JPanel(new BorderLayout());
    let leftSide = new JPanel(new BorderLayout());
    let rightSide = new JPanel(new BorderLayout());
    (this.pingHeader = new WorldTableHeader("Ping", (this.orderIndex == WorldOrder.PING), this.ascendingOrder, __mref(this.plugin, "refresh")));
    this.pingHeader.setPreferredSize(new Dimension(WorldSwitcherPanel.PING_COLUMN_WIDTH, 0));
    this.pingHeader.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      if (SwingUtilities.isRightMouseButton(mouseEvent))
      {
        return;
      }
      (this.ascendingOrder = ((this.orderIndex != WorldOrder.PING) || (!this.ascendingOrder)));
      this.orderBy(WorldOrder.PING);
}
 })());
    (this.worldHeader = new WorldTableHeader("World", (this.orderIndex == WorldOrder.WORLD), this.ascendingOrder, __mref(this.plugin, "refresh")));
    this.worldHeader.setPreferredSize(new Dimension(WorldSwitcherPanel.WORLD_COLUMN_WIDTH, 0));
    this.worldHeader.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      if (SwingUtilities.isRightMouseButton(mouseEvent))
      {
        return;
      }
      (this.ascendingOrder = ((this.orderIndex != WorldOrder.WORLD) || (!this.ascendingOrder)));
      this.orderBy(WorldOrder.WORLD);
}
 })());
    (this.playersHeader = new WorldTableHeader("#", (this.orderIndex == WorldOrder.PLAYERS), this.ascendingOrder, __mref(this.plugin, "refresh")));
    this.playersHeader.setPreferredSize(new Dimension(WorldSwitcherPanel.PLAYERS_COLUMN_WIDTH, 0));
    this.playersHeader.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      if (SwingUtilities.isRightMouseButton(mouseEvent))
      {
        return;
      }
      (this.ascendingOrder = ((this.orderIndex != WorldOrder.PLAYERS) || (!this.ascendingOrder)));
      this.orderBy(WorldOrder.PLAYERS);
}
 })());
    (this.activityHeader = new WorldTableHeader("Activity", (this.orderIndex == WorldOrder.ACTIVITY), this.ascendingOrder, __mref(this.plugin, "refresh")));
    this.activityHeader.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      if (SwingUtilities.isRightMouseButton(mouseEvent))
      {
        return;
      }
      (this.ascendingOrder = ((this.orderIndex != WorldOrder.ACTIVITY) || (!this.ascendingOrder)));
      this.orderBy(WorldOrder.ACTIVITY);
}
 })());
    leftSide.add(this.worldHeader, BorderLayout.WEST);
    leftSide.add(this.playersHeader, BorderLayout.CENTER);
    rightSide.add(this.activityHeader, BorderLayout.CENTER);
    rightSide.add(this.pingHeader, BorderLayout.EAST);
    header.add(leftSide, BorderLayout.WEST);
    header.add(rightSide, BorderLayout.CENTER);
    return header;
  }

  buildRow(world, stripe, current, favorite, worldLocation) {
    let row = new WorldTableRow(world, current, favorite, this.plugin.getStoredPing(world), __mref(this.plugin, "hopTo"), (w, add) => {
      if (add)
      {
        this.plugin.addToFavorites(w);
      }
      else
      {
        this.plugin.removeFromFavorites(w);
      }
      this.updateList();
}, worldLocation);
    row.setBackground((stripe ? WorldSwitcherPanel.ODD_ROW : ColorScheme.DARK_GRAY_COLOR));
    return row;
  }

}


export class WorldOrder {
  static WORLD = Object.assign(new WorldOrder(), { __enumName: "WORLD" });
  static PLAYERS = Object.assign(new WorldOrder(), { __enumName: "PLAYERS" });
  static ACTIVITY = Object.assign(new WorldOrder(), { __enumName: "ACTIVITY" });
  static PING = Object.assign(new WorldOrder(), { __enumName: "PING" });
  name() { return this.__enumName; }
  static values() { return [WorldOrder.WORLD, WorldOrder.PLAYERS, WorldOrder.ACTIVITY, WorldOrder.PING]; }

  static __clinitDone = false;
  static __clinit() {
    if (WorldOrder.__clinitDone) return;
    WorldOrder.__clinitDone = true;
  }

}

