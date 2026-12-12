import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Skill } from '../../../api/Skill.js';
import { PartyMember } from '../../party/PartyMember.js';
import { PartyService } from '../../party/PartyService.js';
import { PartyMemberData } from './data/PartyMemberData.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../ui/DynamicGridLayout.js';
import { FontManager } from '../../ui/FontManager.js';
import { MouseDragEventForwarder } from '../../ui/components/MouseDragEventForwarder.js';
import { ProgressBar } from '../../ui/components/ProgressBar.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { PartyConfig } from './PartyConfig.js';

export class PartyMemberBox extends JPanel {
  static __f_HP_FG_done = false;
  static get HP_FG() {
    if (!PartyMemberBox.__f_HP_FG_done) { PartyMemberBox.__f_HP_FG_done = true; PartyMemberBox.__f_HP_FG = new Color(0, 146, 54, 230); }
    return PartyMemberBox.__f_HP_FG;
  }
  static set HP_FG(v) { PartyMemberBox.__f_HP_FG = v; PartyMemberBox.__f_HP_FG_done = true; }
  static __f_HP_BG_done = false;
  static get HP_BG() {
    if (!PartyMemberBox.__f_HP_BG_done) { PartyMemberBox.__f_HP_BG_done = true; PartyMemberBox.__f_HP_BG = new Color(102, 15, 16, 230); }
    return PartyMemberBox.__f_HP_BG;
  }
  static set HP_BG(v) { PartyMemberBox.__f_HP_BG = v; PartyMemberBox.__f_HP_BG_done = true; }
  static __f_PRAY_FG_done = false;
  static get PRAY_FG() {
    if (!PartyMemberBox.__f_PRAY_FG_done) { PartyMemberBox.__f_PRAY_FG_done = true; PartyMemberBox.__f_PRAY_FG = new Color(0, 149, 151); }
    return PartyMemberBox.__f_PRAY_FG;
  }
  static set PRAY_FG(v) { PartyMemberBox.__f_PRAY_FG = v; PartyMemberBox.__f_PRAY_FG_done = true; }
  static __f_PRAY_BG_done = false;
  static get PRAY_BG() {
    if (!PartyMemberBox.__f_PRAY_BG_done) { PartyMemberBox.__f_PRAY_BG_done = true; PartyMemberBox.__f_PRAY_BG = Color.black; }
    return PartyMemberBox.__f_PRAY_BG;
  }
  static set PRAY_BG(v) { PartyMemberBox.__f_PRAY_BG = v; PartyMemberBox.__f_PRAY_BG_done = true; }
  memberPartyData;
  partyService;
  hpBar = new ProgressBar();
  prayerBar = new ProgressBar();
  name = new JLabel();
  avatar = new JLabel();
  config;
  avatarSet;

  static __fieldAnns = {
    memberPartyData: { type: "PartyMemberData", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => PartyMemberData },
  };

  static __ctorParams = {
    4: [{ type: "PartyConfig", ctor: () => PartyConfig }, { type: "JComponent" }, { type: "PartyMemberData", ctor: () => PartyMemberData }, { type: "PartyService", ctor: () => PartyService }],
  };

  constructor(config, panel, memberPartyData, partyService) {
    super(...arguments);
    (this.config = config);
    (this.memberPartyData = memberPartyData);
    (this.partyService = partyService);
    setLayout(new BorderLayout());
    setBorder(new EmptyBorder(5, 0, 0, 0));
    let container = new JPanel();
    container.setLayout(new BorderLayout());
    container.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    container.setBorder(new EmptyBorder(5, 5, 5, 5));
    let border = BorderFactory.createLineBorder(Color.gray, 1);
    this.avatar.setBorder(border);
    this.avatar.setHorizontalAlignment(SwingConstants.CENTER);
    this.avatar.setVerticalAlignment(SwingConstants.CENTER);
    this.avatar.setPreferredSize(new Dimension(35, 35));
    let headerPanel = new JPanel();
    headerPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    headerPanel.setLayout(new BorderLayout());
    headerPanel.setBorder(new EmptyBorder(0, 0, 3, 0));
    let namesPanel = new JPanel();
    namesPanel.setLayout(new DynamicGridLayout(2, 1));
    namesPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    namesPanel.setBorder(new EmptyBorder(2, 5, 2, 5));
    this.name.setFont(FontManager.getRunescapeSmallFont());
    this.name.putClientProperty("html.disable", Boolean.TRUE);
    namesPanel.add(this.name);
    headerPanel.add(this.avatar, BorderLayout.WEST);
    headerPanel.add(namesPanel, BorderLayout.CENTER);
    let progressWrapper = new JPanel();
    progressWrapper.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    progressWrapper.setLayout(new DynamicGridLayout(2, 1, 0, 2));
    this.hpBar.setBackground(PartyMemberBox.HP_BG);
    this.hpBar.setForeground(PartyMemberBox.HP_FG);
    this.prayerBar.setBackground(PartyMemberBox.PRAY_BG);
    this.prayerBar.setForeground(PartyMemberBox.PRAY_FG);
    progressWrapper.add(this.hpBar);
    progressWrapper.add(this.prayerBar);
    container.add(headerPanel, BorderLayout.NORTH);
    container.add(progressWrapper, BorderLayout.SOUTH);
    let mouseDragEventForwarder = new MouseDragEventForwarder(panel);
    container.addMouseListener(mouseDragEventForwarder);
    container.addMouseMotionListener(mouseDragEventForwarder);
    add(container, BorderLayout.NORTH);
    this.update();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyMemberBox.__clinitDone) return;
    PartyMemberBox.__clinitDone = true;
  }

  update() {
    let member = this.partyService.getMemberById(this.memberPartyData.getMemberId());
    if (((!this.avatarSet) && (member.getAvatar() != null)))
    {
      let icon = new ImageIcon(ImageUtil.resizeImage(member.getAvatar(), 32, 32));
      icon.getImage().flush();
      this.avatar.setIcon(icon);
      (this.avatarSet = true);
    }
    this.hpBar.setValue(member.getStatBoost(Skill.HITPOINTS));
    this.hpBar.setMaximumValue(member.getStatBase(Skill.HITPOINTS));
    this.hpBar.setCenterLabel(PartyMemberBox.progressBarLabel(member.getStatBoost(Skill.HITPOINTS), member.getStatBase(Skill.HITPOINTS)));
    this.prayerBar.setValue(member.getStatBoost(Skill.PRAYER));
    this.prayerBar.setMaximumValue(member.getStatBase(Skill.PRAYER));
    this.prayerBar.setCenterLabel(PartyMemberBox.progressBarLabel(member.getStatBoost(Skill.PRAYER), member.getStatBase(Skill.PRAYER)));
    let playerColor = (this.config.recolorNames() ? this.memberPartyData.getColor() : Color.WHITE);
    let isLoggedIn = member.isLoggedIn();
    this.name.setForeground((isLoggedIn ? playerColor : Color.GRAY));
    this.name.setText(member.getDisplayName());
  }

  static progressBarLabel(current, max) {
    PartyMemberBox.__clinit();
    return ((current + "/") + max);
  }

}

