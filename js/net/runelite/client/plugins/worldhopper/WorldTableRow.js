import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldHopperPlugin } from './WorldHopperPlugin.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { EnumSet } from '../../../../../../tools/runtime/java/util/EnumSet.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { FontManager } from '../../ui/FontManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WorldTableRow extends JPanel {
  static __f_FLAG_AUS;
  static get FLAG_AUS() {
    WorldTableRow.__clinit();
    return WorldTableRow.__f_FLAG_AUS;
  }
  static set FLAG_AUS(v) { WorldTableRow.__clinit(); WorldTableRow.__f_FLAG_AUS = v; }
  static __f_FLAG_UK;
  static get FLAG_UK() {
    WorldTableRow.__clinit();
    return WorldTableRow.__f_FLAG_UK;
  }
  static set FLAG_UK(v) { WorldTableRow.__clinit(); WorldTableRow.__f_FLAG_UK = v; }
  static __f_FLAG_US;
  static get FLAG_US() {
    WorldTableRow.__clinit();
    return WorldTableRow.__f_FLAG_US;
  }
  static set FLAG_US(v) { WorldTableRow.__clinit(); WorldTableRow.__f_FLAG_US = v; }
  static __f_FLAG_US_EAST;
  static get FLAG_US_EAST() {
    WorldTableRow.__clinit();
    return WorldTableRow.__f_FLAG_US_EAST;
  }
  static set FLAG_US_EAST(v) { WorldTableRow.__clinit(); WorldTableRow.__f_FLAG_US_EAST = v; }
  static __f_FLAG_US_WEST;
  static get FLAG_US_WEST() {
    WorldTableRow.__clinit();
    return WorldTableRow.__f_FLAG_US_WEST;
  }
  static set FLAG_US_WEST(v) { WorldTableRow.__clinit(); WorldTableRow.__f_FLAG_US_WEST = v; }
  static __f_FLAG_GER;
  static get FLAG_GER() {
    WorldTableRow.__clinit();
    return WorldTableRow.__f_FLAG_GER;
  }
  static set FLAG_GER(v) { WorldTableRow.__clinit(); WorldTableRow.__f_FLAG_GER = v; }
  static __f_FLAG_BR;
  static get FLAG_BR() {
    WorldTableRow.__clinit();
    return WorldTableRow.__f_FLAG_BR;
  }
  static set FLAG_BR(v) { WorldTableRow.__clinit(); WorldTableRow.__f_FLAG_BR = v; }
  static __f_FLAG_JP;
  static get FLAG_JP() {
    WorldTableRow.__clinit();
    return WorldTableRow.__f_FLAG_JP;
  }
  static set FLAG_JP(v) { WorldTableRow.__clinit(); WorldTableRow.__f_FLAG_JP = v; }
  static __f_FLAG_SG;
  static get FLAG_SG() {
    WorldTableRow.__clinit();
    return WorldTableRow.__f_FLAG_SG;
  }
  static set FLAG_SG(v) { WorldTableRow.__clinit(); WorldTableRow.__f_FLAG_SG = v; }
  static __f_FLAG_ZA;
  static get FLAG_ZA() {
    WorldTableRow.__clinit();
    return WorldTableRow.__f_FLAG_ZA;
  }
  static set FLAG_ZA(v) { WorldTableRow.__clinit(); WorldTableRow.__f_FLAG_ZA = v; }
  static __f_WORLD_COLUMN_WIDTH_done = false;
  static get WORLD_COLUMN_WIDTH() {
    if (!WorldTableRow.__f_WORLD_COLUMN_WIDTH_done) { WorldTableRow.__f_WORLD_COLUMN_WIDTH_done = true; WorldTableRow.__f_WORLD_COLUMN_WIDTH = 60; }
    return WorldTableRow.__f_WORLD_COLUMN_WIDTH;
  }
  static set WORLD_COLUMN_WIDTH(v) { WorldTableRow.__f_WORLD_COLUMN_WIDTH = v; WorldTableRow.__f_WORLD_COLUMN_WIDTH_done = true; }
  static __f_PLAYERS_COLUMN_WIDTH_done = false;
  static get PLAYERS_COLUMN_WIDTH() {
    if (!WorldTableRow.__f_PLAYERS_COLUMN_WIDTH_done) { WorldTableRow.__f_PLAYERS_COLUMN_WIDTH_done = true; WorldTableRow.__f_PLAYERS_COLUMN_WIDTH = 40; }
    return WorldTableRow.__f_PLAYERS_COLUMN_WIDTH;
  }
  static set PLAYERS_COLUMN_WIDTH(v) { WorldTableRow.__f_PLAYERS_COLUMN_WIDTH = v; WorldTableRow.__f_PLAYERS_COLUMN_WIDTH_done = true; }
  static __f_PING_COLUMN_WIDTH_done = false;
  static get PING_COLUMN_WIDTH() {
    if (!WorldTableRow.__f_PING_COLUMN_WIDTH_done) { WorldTableRow.__f_PING_COLUMN_WIDTH_done = true; WorldTableRow.__f_PING_COLUMN_WIDTH = 35; }
    return WorldTableRow.__f_PING_COLUMN_WIDTH;
  }
  static set PING_COLUMN_WIDTH(v) { WorldTableRow.__f_PING_COLUMN_WIDTH = v; WorldTableRow.__f_PING_COLUMN_WIDTH_done = true; }
  static __f_CURRENT_WORLD_done = false;
  static get CURRENT_WORLD() {
    if (!WorldTableRow.__f_CURRENT_WORLD_done) { WorldTableRow.__f_CURRENT_WORLD_done = true; WorldTableRow.__f_CURRENT_WORLD = new Color(66, 227, 17); }
    return WorldTableRow.__f_CURRENT_WORLD;
  }
  static set CURRENT_WORLD(v) { WorldTableRow.__f_CURRENT_WORLD = v; WorldTableRow.__f_CURRENT_WORLD_done = true; }
  static __f_DANGEROUS_WORLD_done = false;
  static get DANGEROUS_WORLD() {
    if (!WorldTableRow.__f_DANGEROUS_WORLD_done) { WorldTableRow.__f_DANGEROUS_WORLD_done = true; WorldTableRow.__f_DANGEROUS_WORLD = new Color(251, 62, 62); }
    return WorldTableRow.__f_DANGEROUS_WORLD;
  }
  static set DANGEROUS_WORLD(v) { WorldTableRow.__f_DANGEROUS_WORLD = v; WorldTableRow.__f_DANGEROUS_WORLD_done = true; }
  static __f_BETA_WORLD_done = false;
  static get BETA_WORLD() {
    if (!WorldTableRow.__f_BETA_WORLD_done) { WorldTableRow.__f_BETA_WORLD_done = true; WorldTableRow.__f_BETA_WORLD = new Color(79, 145, 255); }
    return WorldTableRow.__f_BETA_WORLD;
  }
  static set BETA_WORLD(v) { WorldTableRow.__f_BETA_WORLD = v; WorldTableRow.__f_BETA_WORLD_done = true; }
  static __f_MEMBERS_WORLD_done = false;
  static get MEMBERS_WORLD() {
    if (!WorldTableRow.__f_MEMBERS_WORLD_done) { WorldTableRow.__f_MEMBERS_WORLD_done = true; WorldTableRow.__f_MEMBERS_WORLD = new Color(210, 193, 53); }
    return WorldTableRow.__f_MEMBERS_WORLD;
  }
  static set MEMBERS_WORLD(v) { WorldTableRow.__f_MEMBERS_WORLD = v; WorldTableRow.__f_MEMBERS_WORLD_done = true; }
  static __f_FREE_WORLD_done = false;
  static get FREE_WORLD() {
    if (!WorldTableRow.__f_FREE_WORLD_done) { WorldTableRow.__f_FREE_WORLD_done = true; WorldTableRow.__f_FREE_WORLD = new Color(200, 200, 200); }
    return WorldTableRow.__f_FREE_WORLD;
  }
  static set FREE_WORLD(v) { WorldTableRow.__f_FREE_WORLD = v; WorldTableRow.__f_FREE_WORLD_done = true; }
  static __f_SEASONAL_WORLD_done = false;
  static get SEASONAL_WORLD() {
    if (!WorldTableRow.__f_SEASONAL_WORLD_done) { WorldTableRow.__f_SEASONAL_WORLD_done = true; WorldTableRow.__f_SEASONAL_WORLD = new Color(133, 177, 178); }
    return WorldTableRow.__f_SEASONAL_WORLD;
  }
  static set SEASONAL_WORLD(v) { WorldTableRow.__f_SEASONAL_WORLD = v; WorldTableRow.__f_SEASONAL_WORLD_done = true; }
  static __f_PVP_ARENA_WORLD_done = false;
  static get PVP_ARENA_WORLD() {
    if (!WorldTableRow.__f_PVP_ARENA_WORLD_done) { WorldTableRow.__f_PVP_ARENA_WORLD_done = true; WorldTableRow.__f_PVP_ARENA_WORLD = new Color(144, 179, 255); }
    return WorldTableRow.__f_PVP_ARENA_WORLD;
  }
  static set PVP_ARENA_WORLD(v) { WorldTableRow.__f_PVP_ARENA_WORLD = v; WorldTableRow.__f_PVP_ARENA_WORLD_done = true; }
  static __f_QUEST_SPEEDRUNNING_WORLD_done = false;
  static get QUEST_SPEEDRUNNING_WORLD() {
    if (!WorldTableRow.__f_QUEST_SPEEDRUNNING_WORLD_done) { WorldTableRow.__f_QUEST_SPEEDRUNNING_WORLD_done = true; WorldTableRow.__f_QUEST_SPEEDRUNNING_WORLD = new Color(94, 213, 201); }
    return WorldTableRow.__f_QUEST_SPEEDRUNNING_WORLD;
  }
  static set QUEST_SPEEDRUNNING_WORLD(v) { WorldTableRow.__f_QUEST_SPEEDRUNNING_WORLD = v; WorldTableRow.__f_QUEST_SPEEDRUNNING_WORLD_done = true; }
  static __f_FRESH_START_WORLD_done = false;
  static get FRESH_START_WORLD() {
    if (!WorldTableRow.__f_FRESH_START_WORLD_done) { WorldTableRow.__f_FRESH_START_WORLD_done = true; WorldTableRow.__f_FRESH_START_WORLD = new Color(255, 211, 83); }
    return WorldTableRow.__f_FRESH_START_WORLD;
  }
  static set FRESH_START_WORLD(v) { WorldTableRow.__f_FRESH_START_WORLD = v; WorldTableRow.__f_FRESH_START_WORLD_done = true; }
  static __f_LOCATION_US_WEST_done = false;
  static get LOCATION_US_WEST() {
    if (!WorldTableRow.__f_LOCATION_US_WEST_done) { WorldTableRow.__f_LOCATION_US_WEST_done = true; WorldTableRow.__f_LOCATION_US_WEST = (-73); }
    return WorldTableRow.__f_LOCATION_US_WEST;
  }
  static set LOCATION_US_WEST(v) { WorldTableRow.__f_LOCATION_US_WEST = v; WorldTableRow.__f_LOCATION_US_WEST_done = true; }
  static __f_LOCATION_US_EAST_done = false;
  static get LOCATION_US_EAST() {
    if (!WorldTableRow.__f_LOCATION_US_EAST_done) { WorldTableRow.__f_LOCATION_US_EAST_done = true; WorldTableRow.__f_LOCATION_US_EAST = (-42); }
    return WorldTableRow.__f_LOCATION_US_EAST;
  }
  static set LOCATION_US_EAST(v) { WorldTableRow.__f_LOCATION_US_EAST = v; WorldTableRow.__f_LOCATION_US_EAST_done = true; }
  world;
  onFavorite;
  playerCount = 0;
  worldLocation = 0;
  favoriteMenuOption = new JMenuItem();
  worldField;
  playerCountField;
  activityField;
  pingField;
  ping = 0;
  lastBackground;

  static __fieldAnns = {
    world: { type: "World", anns: ["Getter"] },
    playerCount: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  static __ctorParams = {
    7: [{ type: "World" }, { type: "boolean" }, { type: "boolean" }, { type: "Integer", ctor: () => Integer }, { type: "Consumer" }, { type: "BiConsumer" }, { type: "int" }],
  };

  constructor(world, current, favorite, ping, onSelect, onFavorite, worldLocation) {
    super(...arguments);
    (this.world = world);
    (this.onFavorite = onFavorite);
    (this.playerCount = world.getPlayers());
    (this.worldLocation = worldLocation);
    setLayout(new BorderLayout());
    setBorder(new EmptyBorder(2, 0, 2, 0));
    addMouseListener(new (class extends MouseAdapter { mouseClicked(mouseEvent) {
      if ((mouseEvent.getClickCount() == 2))
      {
        if ((onSelect != null))
        {
          onSelect.accept(world);
        }
      }
}
mousePressed(mouseEvent) {
      if ((mouseEvent.getClickCount() == 2))
      {
        setBackground(getBackground().brighter());
      }
}
mouseReleased(mouseEvent) {
      if ((mouseEvent.getClickCount() == 2))
      {
        setBackground(getBackground().darker());
      }
}
mouseEntered(mouseEvent) {
      (WorldTableRow.this_.lastBackground = getBackground());
      setBackground(getBackground().brighter());
}
mouseExited(mouseEvent) {
      setBackground(this.lastBackground);
}
 })());
    this.setFavoriteMenu(favorite);
    let popupMenu = new JPopupMenu();
    popupMenu.setBorder(new EmptyBorder(5, 5, 5, 5));
    popupMenu.add(this.favoriteMenuOption);
    setComponentPopupMenu(popupMenu);
    let leftSide = new JPanel(new BorderLayout());
    let rightSide = new JPanel(new BorderLayout());
    leftSide.setOpaque(false);
    rightSide.setOpaque(false);
    let worldField = this.buildWorldField();
    worldField.setPreferredSize(new Dimension(WorldTableRow.WORLD_COLUMN_WIDTH, 0));
    worldField.setOpaque(false);
    let pingField = this.buildPingField(ping);
    pingField.setPreferredSize(new Dimension(WorldTableRow.PING_COLUMN_WIDTH, 0));
    pingField.setOpaque(false);
    let playersField = this.buildPlayersField();
    playersField.setPreferredSize(new Dimension(WorldTableRow.PLAYERS_COLUMN_WIDTH, 0));
    playersField.setOpaque(false);
    let activityField = this.buildActivityField();
    activityField.setBorder(new EmptyBorder(5, 5, 5, 5));
    activityField.setOpaque(false);
    this.recolour(current);
    leftSide.add(worldField, BorderLayout.WEST);
    leftSide.add(playersField, BorderLayout.CENTER);
    rightSide.add(activityField, BorderLayout.CENTER);
    rightSide.add(pingField, BorderLayout.EAST);
    add(leftSide, BorderLayout.WEST);
    add(rightSide, BorderLayout.CENTER);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldTableRow.__clinitDone) return;
    WorldTableRow.__clinitDone = true;
    (WorldTableRow.FLAG_AUS = new ImageIcon(ImageUtil.loadImageResource((WorldHopperPlugin).class, "flag_aus.png")));
    (WorldTableRow.FLAG_UK = new ImageIcon(ImageUtil.loadImageResource((WorldHopperPlugin).class, "flag_uk.png")));
    (WorldTableRow.FLAG_US = new ImageIcon(ImageUtil.loadImageResource((WorldHopperPlugin).class, "flag_us.png")));
    (WorldTableRow.FLAG_US_EAST = new ImageIcon(ImageUtil.loadImageResource((WorldHopperPlugin).class, "flag_us_east.png")));
    (WorldTableRow.FLAG_US_WEST = new ImageIcon(ImageUtil.loadImageResource((WorldHopperPlugin).class, "flag_us_west.png")));
    (WorldTableRow.FLAG_GER = new ImageIcon(ImageUtil.loadImageResource((WorldHopperPlugin).class, "flag_ger.png")));
    (WorldTableRow.FLAG_BR = new ImageIcon(ImageUtil.loadImageResource((WorldHopperPlugin).class, "flag_br.png")));
    (WorldTableRow.FLAG_JP = new ImageIcon(ImageUtil.loadImageResource((WorldHopperPlugin).class, "flag_jp.png")));
    (WorldTableRow.FLAG_SG = new ImageIcon(ImageUtil.loadImageResource((WorldHopperPlugin).class, "flag_sg.png")));
    (WorldTableRow.FLAG_ZA = new ImageIcon(ImageUtil.loadImageResource((WorldHopperPlugin).class, "flag_za.png")));
  }

  setFavoriteMenu(favorite) {
    let favoriteAction = (favorite ? (("Remove " + this.world.getId()) + " from favorites") : (("Add " + this.world.getId()) + " to favorites"));
    this.favoriteMenuOption.setText(favoriteAction);
    for (const listener of this.favoriteMenuOption.getActionListeners())
    {
      this.favoriteMenuOption.removeActionListener(listener);
    }
    this.favoriteMenuOption.addActionListener((e) => this.onFavorite.accept(this.world, (!favorite)));
  }

  updatePlayerCount(playerCount) {
    (this.playerCount = playerCount);
    this.playerCountField.setText(WorldTableRow.playerCountString(playerCount));
  }

  static playerCountString(playerCount) {
    WorldTableRow.__clinit();
    return ((playerCount < 0) ? "OFF" : Integer.toString(playerCount));
  }

  setPing(ping) {
    (this.ping = ping);
    this.pingField.setText(((ping <= 0) ? "-" : Integer.toString(ping)));
  }

  hidePing() {
    this.pingField.setText("-");
  }

  showPing() {
    this.setPing(this.ping);
  }

  getPing() {
    return this.ping;
  }

  recolour(current) {
    this.playerCountField.setForeground((current ? WorldTableRow.CURRENT_WORLD : Color.WHITE));
    this.pingField.setForeground((current ? WorldTableRow.CURRENT_WORLD : Color.WHITE));
    if (current)
    {
      this.activityField.setForeground(WorldTableRow.CURRENT_WORLD);
      this.worldField.setForeground(WorldTableRow.CURRENT_WORLD);
      return;
    }
    let types = this.world.getTypes();
    if ((((types.contains(WorldType.PVP) || types.contains(WorldType.HIGH_RISK)) || types.contains(WorldType.DEADMAN)) || types.contains(WorldType.HARDCORE_MAIN)))
    {
      this.activityField.setForeground(WorldTableRow.DANGEROUS_WORLD);
    }
    else
    if ((types.contains(WorldType.SEASONAL) || types.contains(WorldType.TOURNAMENT)))
    {
      this.activityField.setForeground(WorldTableRow.SEASONAL_WORLD);
    }
    else
    if (((types.contains(WorldType.NOSAVE_MODE) || types.contains(WorldType.BETA_WORLD)) || types.contains(WorldType.LEGACY_ONLY)))
    {
      this.activityField.setForeground(WorldTableRow.BETA_WORLD);
    }
    else
    if (types.contains(WorldType.PVP_ARENA))
    {
      this.activityField.setForeground(WorldTableRow.PVP_ARENA_WORLD);
    }
    else
    if (types.contains(WorldType.QUEST_SPEEDRUNNING))
    {
      this.activityField.setForeground(WorldTableRow.QUEST_SPEEDRUNNING_WORLD);
    }
    else
    if (types.contains(WorldType.FRESH_START_WORLD))
    {
      this.activityField.setForeground(WorldTableRow.FRESH_START_WORLD);
    }
    else
    {
      this.activityField.setForeground(Color.WHITE);
    }
    this.worldField.setForeground((types.contains(WorldType.MEMBERS) ? WorldTableRow.MEMBERS_WORLD : WorldTableRow.FREE_WORLD));
  }

  buildPlayersField() {
    let column = new JPanel(new BorderLayout());
    column.setBorder(new EmptyBorder(0, 5, 0, 5));
    (this.playerCountField = new JLabel(WorldTableRow.playerCountString(this.world.getPlayers())));
    this.playerCountField.setFont(FontManager.getRunescapeSmallFont());
    column.add(this.playerCountField, BorderLayout.WEST);
    return column;
  }

  buildPingField(ping) {
    let column = new JPanel(new BorderLayout());
    column.setBorder(new EmptyBorder(0, 5, 0, 5));
    (this.pingField = new JLabel("-"));
    this.pingField.setFont(FontManager.getRunescapeSmallFont());
    column.add(this.pingField, BorderLayout.EAST);
    if ((ping != null))
    {
      this.setPing(ping);
    }
    return column;
  }

  buildActivityField() {
    let column = new JPanel(new BorderLayout());
    column.setBorder(new EmptyBorder(0, 5, 0, 5));
    let activity = this.world.getActivity();
    (this.activityField = new JLabel(activity));
    this.activityField.setFont(FontManager.getRunescapeSmallFont());
    if (((activity != null) && (activity.length > 16)))
    {
      this.activityField.setToolTipText(activity);
      this.activityField.addMouseListener(new (class extends MouseAdapter { mouseClicked(e) {
        dispatchEvent(e);
}
mousePressed(e) {
        dispatchEvent(e);
}
mouseReleased(e) {
        dispatchEvent(e);
}
mouseEntered(e) {
        dispatchEvent(e);
}
mouseExited(e) {
        dispatchEvent(e);
}
 })());
    }
    column.add(this.activityField, BorderLayout.WEST);
    return column;
  }

  buildWorldField() {
    let column = new JPanel(new BorderLayout(7, 0));
    column.setBorder(new EmptyBorder(0, 5, 0, 5));
    (this.worldField = new JLabel((this.world.getId() + "")));
    let flagIcon = WorldTableRow.getFlag(this.world.getRegion(), this.worldLocation);
    if ((flagIcon != null))
    {
      let flag = new JLabel(flagIcon);
      column.add(flag, BorderLayout.WEST);
    }
    column.add(this.worldField, BorderLayout.CENTER);
    return column;
  }

  static getFlag(region, worldLocation) {
    WorldTableRow.__clinit();
    if ((region == null))
    {
      return null;
    }
    switch (region) {
      case (typeof UNITED_STATES_OF_AMERICA === 'undefined' ? null : UNITED_STATES_OF_AMERICA):
      case (typeof UNITED_KINGDOM === 'undefined' ? null : UNITED_KINGDOM):
      case (typeof AUSTRALIA === 'undefined' ? null : AUSTRALIA):
      case (typeof GERMANY === 'undefined' ? null : GERMANY):
      case (typeof BRAZIL === 'undefined' ? null : BRAZIL):
      case (typeof JAPAN === 'undefined' ? null : JAPAN):
      case (typeof SINGAPORE === 'undefined' ? null : SINGAPORE):
      case (typeof SOUTH_AFRICA === 'undefined' ? null : SOUTH_AFRICA):
      default:
    }
  }

}

