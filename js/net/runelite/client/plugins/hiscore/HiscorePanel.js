import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { KeyListener } from '../../../../../../tools/runtime/java/awt/event/KeyListener.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Client } from '../../../api/Client.js';
import { Experience } from '../../../api/Experience.js';
import { Player } from '../../../api/Player.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { IconTextField } from '../../ui/components/IconTextField.js';
import { MaterialTab } from '../../ui/components/materialtabs/MaterialTab.js';
import { MaterialTabGroup } from '../../ui/components/materialtabs/MaterialTabGroup.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { HiscoreClient } from '../../hiscore/HiscoreClient.js';
import { HiscoreEndpoint } from '../../hiscore/HiscoreEndpoint.js';
import { HiscoreResult } from '../../hiscore/HiscoreResult.js';
import { HiscoreSkill } from '../../hiscore/HiscoreSkill.js';
import { OVERALL } from '../../hiscore/HiscoreSkill.js';
import { ATTACK } from '../../hiscore/HiscoreSkill.js';
import { DEFENCE } from '../../hiscore/HiscoreSkill.js';
import { STRENGTH } from '../../hiscore/HiscoreSkill.js';
import { HITPOINTS } from '../../hiscore/HiscoreSkill.js';
import { RANGED } from '../../hiscore/HiscoreSkill.js';
import { PRAYER } from '../../hiscore/HiscoreSkill.js';
import { MAGIC } from '../../hiscore/HiscoreSkill.js';
import { COOKING } from '../../hiscore/HiscoreSkill.js';
import { WOODCUTTING } from '../../hiscore/HiscoreSkill.js';
import { FLETCHING } from '../../hiscore/HiscoreSkill.js';
import { FISHING } from '../../hiscore/HiscoreSkill.js';
import { FIREMAKING } from '../../hiscore/HiscoreSkill.js';
import { CRAFTING } from '../../hiscore/HiscoreSkill.js';
import { SMITHING } from '../../hiscore/HiscoreSkill.js';
import { MINING } from '../../hiscore/HiscoreSkill.js';
import { HERBLORE } from '../../hiscore/HiscoreSkill.js';
import { AGILITY } from '../../hiscore/HiscoreSkill.js';
import { THIEVING } from '../../hiscore/HiscoreSkill.js';
import { SLAYER } from '../../hiscore/HiscoreSkill.js';
import { FARMING } from '../../hiscore/HiscoreSkill.js';
import { RUNECRAFT } from '../../hiscore/HiscoreSkill.js';
import { HUNTER } from '../../hiscore/HiscoreSkill.js';
import { CONSTRUCTION } from '../../hiscore/HiscoreSkill.js';
import { SAILING } from '../../hiscore/HiscoreSkill.js';
import { LEAGUE_POINTS } from '../../hiscore/HiscoreSkill.js';
import { BOUNTY_HUNTER_HUNTER } from '../../hiscore/HiscoreSkill.js';
import { BOUNTY_HUNTER_ROGUE } from '../../hiscore/HiscoreSkill.js';
import { CLUE_SCROLL_ALL } from '../../hiscore/HiscoreSkill.js';
import { CLUE_SCROLL_BEGINNER } from '../../hiscore/HiscoreSkill.js';
import { CLUE_SCROLL_EASY } from '../../hiscore/HiscoreSkill.js';
import { CLUE_SCROLL_MEDIUM } from '../../hiscore/HiscoreSkill.js';
import { CLUE_SCROLL_HARD } from '../../hiscore/HiscoreSkill.js';
import { CLUE_SCROLL_ELITE } from '../../hiscore/HiscoreSkill.js';
import { CLUE_SCROLL_MASTER } from '../../hiscore/HiscoreSkill.js';
import { LAST_MAN_STANDING } from '../../hiscore/HiscoreSkill.js';
import { PVP_ARENA_RANK } from '../../hiscore/HiscoreSkill.js';
import { SOUL_WARS_ZEAL } from '../../hiscore/HiscoreSkill.js';
import { RIFTS_CLOSED } from '../../hiscore/HiscoreSkill.js';
import { COLOSSEUM_GLORY } from '../../hiscore/HiscoreSkill.js';
import { COLLECTIONS_LOGGED } from '../../hiscore/HiscoreSkill.js';
import { HiscoreSkillType } from '../../hiscore/HiscoreSkillType.js';
import { Skill } from '../../hiscore/Skill.js';
import { ArrayUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { StringUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/StringUtils.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { HiscoreConfig } from './HiscoreConfig.js';
import { HiscorePlugin } from './HiscorePlugin.js';
import { NameAutocompleter } from './NameAutocompleter.js';

export class HiscorePanel extends PluginPanel {
  static __f_MAX_USERNAME_LENGTH_done = false;
  static get MAX_USERNAME_LENGTH() {
    if (!HiscorePanel.__f_MAX_USERNAME_LENGTH_done) { HiscorePanel.__f_MAX_USERNAME_LENGTH_done = true; HiscorePanel.__f_MAX_USERNAME_LENGTH = 12; }
    return HiscorePanel.__f_MAX_USERNAME_LENGTH;
  }
  static set MAX_USERNAME_LENGTH(v) { HiscorePanel.__f_MAX_USERNAME_LENGTH = v; HiscorePanel.__f_MAX_USERNAME_LENGTH_done = true; }
  static __f_SKILLS_done = false;
  static get SKILLS() {
    if (!HiscorePanel.__f_SKILLS_done) { HiscorePanel.__f_SKILLS_done = true; HiscorePanel.__f_SKILLS = ImmutableList.of_(ATTACK, HITPOINTS, MINING, STRENGTH, AGILITY, SMITHING, DEFENCE, HERBLORE, FISHING, RANGED, THIEVING, COOKING, PRAYER, CRAFTING, FIREMAKING, MAGIC, FLETCHING, WOODCUTTING, RUNECRAFT, SLAYER, FARMING, CONSTRUCTION, HUNTER, SAILING); }
    return HiscorePanel.__f_SKILLS;
  }
  static set SKILLS(v) { HiscorePanel.__f_SKILLS = v; HiscorePanel.__f_SKILLS_done = true; }
  static __f_ENDPOINTS_done = false;
  static get ENDPOINTS() {
    if (!HiscorePanel.__f_ENDPOINTS_done) { HiscorePanel.__f_ENDPOINTS_done = true; HiscorePanel.__f_ENDPOINTS = [HiscoreEndpoint.NORMAL, HiscoreEndpoint.IRONMAN, HiscoreEndpoint.HARDCORE_IRONMAN, HiscoreEndpoint.ULTIMATE_IRONMAN, HiscoreEndpoint.DEADMAN, HiscoreEndpoint.PURE, HiscoreEndpoint.LEVEL_3_SKILLER, HiscoreEndpoint.SEASONAL, HiscoreEndpoint.HARDCORE_MAIN]; }
    return HiscorePanel.__f_ENDPOINTS;
  }
  static set ENDPOINTS(v) { HiscorePanel.__f_ENDPOINTS = v; HiscorePanel.__f_ENDPOINTS_done = true; }
  plugin;
  config;
  nameAutocompleter;
  hiscoreClient;
  spriteManager;
  searchBar;
  skillLabels = new HashMap();
  tabGroup;
  selectedEndPoint;
  loading = false;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    6: [{ type: "Client" }, { type: "HiscorePlugin", ctor: () => HiscorePlugin }, { type: "HiscoreConfig", ctor: () => HiscoreConfig }, { type: "NameAutocompleter", ctor: () => NameAutocompleter }, { type: "HiscoreClient", ctor: () => HiscoreClient }, { type: "SpriteManager", ctor: () => SpriteManager }],
  };

  constructor(client, plugin, config, nameAutocompleter, hiscoreClient, spriteManager) {
    super(...arguments);
    (this.plugin = plugin);
    (this.config = config);
    (this.nameAutocompleter = nameAutocompleter);
    (this.hiscoreClient = hiscoreClient);
    (this.spriteManager = spriteManager);
    setBorder(BorderFactory.createEmptyBorder(10, 10, 0, 10));
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    setLayout(new GridBagLayout());
    let c = new GridBagConstraints();
    (c.fill = GridBagConstraints.HORIZONTAL);
    (c.gridx = 0);
    (c.gridy = 0);
    (c.weightx = 1);
    (c.weighty = 0);
    (c.insets = new Insets(0, 0, 10, 0));
    (this.searchBar = new IconTextField());
    this.searchBar.setIcon(IconTextField.Icon.SEARCH);
    this.searchBar.setPreferredSize(new Dimension((PluginPanel.PANEL_WIDTH - 20), 30));
    this.searchBar.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.searchBar.setHoverBackgroundColor(ColorScheme.DARK_GRAY_HOVER_COLOR);
    this.searchBar.setMinimumSize(new Dimension(0, 30));
    this.searchBar.addActionListener((e) => this.lookup());
    this.searchBar.addMouseListener(new (class extends MouseAdapter { mouseClicked(e) {
      if ((e.getClickCount() != 2))
      {
        return;
      }
      let localPlayer = client.getLocalPlayer();
      if ((localPlayer != null))
      {
        this.lookup(localPlayer.getName(), plugin.getLocalHiscoreEndpoint());
      }
}
 })());
    this.searchBar.addClearListener(() => {
      this.searchBar.setIcon(IconTextField.Icon.SEARCH);
      this.searchBar.setEditable(true);
      (this.loading = false);
});
    add(this.searchBar, c);
    (c.gridy++);
    (this.tabGroup = new MaterialTabGroup());
    this.tabGroup.setLayout(new GridLayout(3, 3, 7, 7));
    for (const endpoint of HiscorePanel.ENDPOINTS)
    {
      let iconImage = ImageUtil.loadImageResource(getClass(), (endpoint.name().toLowerCase() + ".png"));
      let tab = new MaterialTab(new ImageIcon(iconImage), this.tabGroup, null);
      tab.setToolTipText((endpoint.getName() + " Hiscores"));
      tab.setOnSelectEvent(() => {
        if (this.loading)
        {
          return false;
        }
        (this.selectedEndPoint = endpoint);
        return true;
});
      tab.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
        if (this.loading)
        {
          return;
        }
        this.lookup();
}
 })());
      this.tabGroup.addTab(tab);
    }
    this.tabGroup.select(this.tabGroup.getTab(0));
    add(this.tabGroup, c);
    (c.gridy++);
    let statsPanel = new JPanel();
    statsPanel.setLayout(new GridLayout(8, 3));
    statsPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    statsPanel.setBorder(new EmptyBorder(5, 0, 5, 0));
    for (const skill of HiscorePanel.SKILLS)
    {
      let panel = this.makeHiscorePanel(skill);
      statsPanel.add(panel);
    }
    add(statsPanel, c);
    (c.gridy++);
    let totalPanel = new JPanel();
    totalPanel.setLayout(new GridLayout(1, 2));
    totalPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    totalPanel.add(this.makeHiscorePanel(null));
    totalPanel.add(this.makeHiscorePanel(OVERALL));
    add(totalPanel, c);
    (c.gridy++);
    let minigamePanel = new JPanel();
    minigamePanel.setLayout(new GridLayout(0, 3));
    minigamePanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    minigamePanel.add(this.makeHiscorePanel(CLUE_SCROLL_ALL));
    minigamePanel.add(this.makeHiscorePanel(LEAGUE_POINTS));
    minigamePanel.add(this.makeHiscorePanel(LAST_MAN_STANDING));
    minigamePanel.add(this.makeHiscorePanel(SOUL_WARS_ZEAL));
    minigamePanel.add(this.makeHiscorePanel(RIFTS_CLOSED));
    minigamePanel.add(this.makeHiscorePanel(COLOSSEUM_GLORY));
    minigamePanel.add(this.makeHiscorePanel(COLLECTIONS_LOGGED));
    minigamePanel.add(this.makeHiscorePanel(BOUNTY_HUNTER_ROGUE));
    minigamePanel.add(this.makeHiscorePanel(BOUNTY_HUNTER_HUNTER));
    minigamePanel.add(this.makeHiscorePanel(PVP_ARENA_RANK));
    add(minigamePanel, c);
    (c.gridy++);
    let bossPanel = new JPanel();
    bossPanel.setLayout(new GridLayout(0, 3));
    bossPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    let bosses = Arrays.stream(HiscoreSkill.values()).filter((hs) => (hs.getType() == HiscoreSkillType.BOSS)).sorted().collect(Collectors.toList());
    for (const skill of bosses)
    {
      let panel = this.makeHiscorePanel(skill);
      bossPanel.add(panel);
    }
    add(bossPanel, c);
    (c.gridy++);
    this.addInputKeyListener(nameAutocompleter);
  }

  static __clinitDone = false;
  static __clinit() {
    if (HiscorePanel.__clinitDone) return;
    HiscorePanel.__clinitDone = true;
  }

  shutdown() {
    this.removeInputKeyListener(this.nameAutocompleter);
  }

  onActivate() {
    super.onActivate();
    this.searchBar.requestFocusInWindow();
  }

  makeHiscorePanel(skill) {
    let skillType = ((skill == null) ? HiscoreSkillType.SKILL : skill.getType());
    let label = new JLabel();
    label.setToolTipText(((skill == null) ? "Combat" : skill.getName()));
    label.setFont(FontManager.getRunescapeSmallFont());
    label.setText(HiscorePanel.pad("--", skillType));
    this.spriteManager.getSpriteAsync(((skill == null) ? SpriteID.SideIcons.COMBAT : skill.getSpriteId()), 0, (sprite) => SwingUtilities.invokeLater(() => {
      let scaledSprite = ImageUtil.resizeImage(ImageUtil.resizeCanvas(sprite, 25, 25), 20, 20);
      label.setIcon(new ImageIcon(scaledSprite));
}));
    let totalLabel = ((skill == OVERALL) || (skill == null));
    label.setIconTextGap((totalLabel ? 10 : 4));
    let skillPanel = new JPanel();
    skillPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    skillPanel.setBorder(new EmptyBorder(2, 0, 2, 0));
    this.skillLabels.put(skill, label);
    skillPanel.add(label);
    return skillPanel;
  }

  lookup(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && __args[1] instanceof HiscoreEndpoint) return this.lookup$2(...__args);
    }
    if (__args.length === 0) {
      return this.lookup$0(...__args);
    }
  }

  lookup$2(username, endpoint) {
    this.searchBar.setText(username);
    this.tabGroup.select(this.tabGroup.getTab(ArrayUtils.indexOf(HiscorePanel.ENDPOINTS, endpoint)));
    this.lookup();
  }

  lookup$0() {
    let lookup = HiscorePanel.sanitize(this.searchBar.getText());
    if (Strings.isNullOrEmpty(lookup))
    {
      return;
    }
    if ((lookup.length > HiscorePanel.MAX_USERNAME_LENGTH))
    {
      this.searchBar.setIcon(IconTextField.Icon.ERROR);
      (this.loading = false);
      return;
    }
    repaint();
    this.searchBar.setEditable(false);
    this.searchBar.setIcon(IconTextField.Icon.LOADING_DARKER);
    (this.loading = true);
    for (const entry of this.skillLabels.entrySet())
    {
      let skill = entry.getKey();
      let label = entry.getValue();
      let skillType = ((skill == null) ? HiscoreSkillType.SKILL : skill.getType());
      label.setText(HiscorePanel.pad("--", skillType));
      label.setToolTipText(((skill == null) ? "Combat" : skill.getName()));
    }
    if ((this.selectedEndPoint == null))
    {
      (this.selectedEndPoint = HiscoreEndpoint.NORMAL);
    }
    this.hiscoreClient.lookupAsync(lookup, this.selectedEndPoint).whenCompleteAsync((result, ex) => SwingUtilities.invokeLater(() => {
      if ((!__eq(HiscorePanel.sanitize(this.searchBar.getText()), lookup)))
      {
        return;
      }
      if (((result == null) || (ex != null)))
      {
        if ((ex != null))
        {
          HiscorePanel.log.warn(("Error fetching Hiscore data " + ex.getMessage()));
        }
        this.searchBar.setIcon(IconTextField.Icon.ERROR);
        this.searchBar.setEditable(true);
        (this.loading = false);
        return;
      }
      this.searchBar.setIcon(IconTextField.Icon.SEARCH);
      this.searchBar.setEditable(true);
      (this.loading = false);
      this.applyHiscoreResult(result);
}));
  }

  applyHiscoreResult(result) {
    SwingUtilities.isEventDispatchThread();
    repaint();
    this.nameAutocompleter.addToSearchHistory(result.getPlayer().toLowerCase());
    for (const entry of this.skillLabels.entrySet())
    {
      let skill = entry.getKey();
      let label = entry.getValue();
      let s;
      if ((skill == null))
      {
        if ((result.getPlayer() != null))
        {
          let combatLevel = Experience.getCombatLevel(result.getSkill(ATTACK).getLevel(), result.getSkill(STRENGTH).getLevel(), result.getSkill(DEFENCE).getLevel(), result.getSkill(HITPOINTS).getLevel(), result.getSkill(MAGIC).getLevel(), result.getSkill(RANGED).getLevel(), result.getSkill(PRAYER).getLevel());
          label.setText(Integer.toString(combatLevel));
        }
      }
      else
      if (((s = result.getSkill(skill)) != null))
      {
        let exp = s.getExperience();
        let isSkill = (skill.getType() == HiscoreSkillType.SKILL);
        let level = (-1);
        if (((this.config.virtualLevels() && isSkill) && (exp > (-1))))
        {
          (level = Experience.getLevelForXp(((exp) | 0)));
        }
        else
        if (((!isSkill) || (exp != (-1))))
        {
          (level = s.getLevel());
        }
        if ((level > 0))
        {
          label.setText(HiscorePanel.pad(HiscorePanel.formatLevel(level), skill.getType()));
        }
      }
      label.setToolTipText(this.detailsHtml(result, skill));
    }
  }

  addInputKeyListener(l) {
    this.searchBar.addKeyListener(l);
  }

  removeInputKeyListener(l) {
    this.searchBar.removeKeyListener(l);
  }

  detailsHtml(result, skill) {
    let openingTags = "<html><body style = 'padding: 5px;color:#989898'>";
    let closingTags = "</html><body>";
    let content = "";
    if ((skill == null))
    {
      let combatLevel = Experience.getCombatLevelPrecise(result.getSkill(ATTACK).getLevel(), result.getSkill(STRENGTH).getLevel(), result.getSkill(DEFENCE).getLevel(), result.getSkill(HITPOINTS).getLevel(), result.getSkill(MAGIC).getLevel(), result.getSkill(RANGED).getLevel(), result.getSkill(PRAYER).getLevel());
      let combatExperience = result.getSkill(ATTACK).getExperience();
      (result.getSkill(STRENGTH).getExperience() + result.getSkill(DEFENCE).getExperience());
      (result.getSkill(HITPOINTS).getExperience() + result.getSkill(MAGIC).getExperience());
      (result.getSkill(RANGED).getExperience() + result.getSkill(PRAYER).getExperience());
      (content += "<p><span style = 'color:white'>Combat</span></p>");
      (content += (("<p><span style = 'color:white'>Exact Combat Level:</span> " + QuantityFormatter.formatNumber(combatLevel)) + "</p>"));
      (content += (("<p><span style = 'color:white'>Experience:</span> " + QuantityFormatter.formatNumber(combatExperience)) + "</p>"));
    }
    else
    {
      switch (skill) {
        case CLUE_SCROLL_ALL:
        case BOUNTY_HUNTER_ROGUE:
        case BOUNTY_HUNTER_HUNTER:
        case PVP_ARENA_RANK:
        case LAST_MAN_STANDING:
        case SOUL_WARS_ZEAL:
        case RIFTS_CLOSED:
        case COLOSSEUM_GLORY:
        case COLLECTIONS_LOGGED:
        case LEAGUE_POINTS:
        case OVERALL:
        default:
      }
    }
    if (((skill != null) && (skill.getType() == HiscoreSkillType.SKILL)))
    {
      let hiscoreSkill = result.getSkill(skill);
      if (((hiscoreSkill != null) && (hiscoreSkill.getExperience() >= 0)))
      {
        let currentXp = ((hiscoreSkill.getExperience()) | 0);
        let currentLevel = Experience.getLevelForXp(currentXp);
        let xpForCurrentLevel = Experience.getXpForLevel(currentLevel);
        let xpForNextLevel = (((currentLevel + 1) <= Experience.MAX_VIRT_LEVEL) ? Experience.getXpForLevel((currentLevel + 1)) : (-1));
        let xpGained = (currentXp - xpForCurrentLevel);
        let xpGoal = ((xpForNextLevel != (-1)) ? (xpForNextLevel - xpForCurrentLevel) : 100);
        let progress = ((((Math.trunc(xpGained / xpGoal)) * 100)) | 0);
        (content += "<div style = 'margin-top:3px'>");
        "<div style = 'background: #070707; border: 1px solid #070707; height: 6px; width: 100%;'>";
        (("<div style = 'height: 6px; width: " + progress) + "%; background: #dc8a00;'>");
        "</div>";
        "</div>";
        "</div>";
      }
    }
    return ((openingTags + content) + closingTags);
  }

  static buildMinigameTooltip(s, hiscoreSkill) {
    HiscorePanel.__clinit();
    let rank = ((s.getRank() == (-1)) ? "Unranked" : QuantityFormatter.formatNumber(s.getRank()));
    let content = "";
    (content += (("<p><span style = 'color:white'>" + hiscoreSkill.getName()) + "</span></p>"));
    (content += (("<p><span style = 'color:white'>Rank:</span> " + rank) + "</p>"));
    if ((s.getLevel() > (-1)))
    {
      (content += (("<p><span style = 'color:white'>Score:</span> " + QuantityFormatter.formatNumber(s.getLevel())) + "</p>"));
    }
    return content;
  }

  static buildClueLine(result, name, skill) {
    HiscorePanel.__clinit();
    let sk = result.getSkill(skill);
    let count = ((sk.getLevel() == (-1)) ? "0" : QuantityFormatter.formatNumber(sk.getLevel()));
    let rank = ((sk.getRank() == (-1)) ? "Unranked" : QuantityFormatter.formatNumber(sk.getRank()));
    return (((((("<p><span style = 'color:white'>" + name) + ":</span> ") + count) + " <span style = 'color:white'>Rank:</span> ") + rank) + "</p>");
  }

  static sanitize(lookup) {
    HiscorePanel.__clinit();
    return lookup.replace(160, 32);
  }

  static formatLevel(level) {
    HiscorePanel.__clinit();
    if ((level < 10000))
    {
      return Integer.toString(level);
    }
    else
    {
      return ((Math.trunc(level / 1000)) + "k");
    }
  }

  static pad(str, type) {
    HiscorePanel.__clinit();
    let pad = ((type == HiscoreSkillType.BOSS) ? 4 : 2);
    return StringUtils.leftPad(str, pad);
  }

}

export const formatLevel = HiscorePanel.formatLevel;

