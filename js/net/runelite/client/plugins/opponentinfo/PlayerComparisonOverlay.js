import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { Player } from '../../../api/Player.js';
import { Skill } from '../../../api/Skill.js';
import { HiscoreManager } from '../../hiscore/HiscoreManager.js';
import { HiscoreResult } from '../../hiscore/HiscoreResult.js';
import { HiscoreSkill } from '../../hiscore/HiscoreSkill.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { PanelComponent } from '../../ui/overlay/components/PanelComponent.js';
import { TitleComponent } from '../../ui/overlay/components/TitleComponent.js';
import { Text } from '../../util/Text.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { OpponentInfoConfig } from './OpponentInfoConfig.js';
import { OpponentInfoPlugin } from './OpponentInfoPlugin.js';

export class PlayerComparisonOverlay extends Overlay {
  static __f_HIGHER_STAT_TEXT_COLOR_done = false;
  static get HIGHER_STAT_TEXT_COLOR() {
    if (!PlayerComparisonOverlay.__f_HIGHER_STAT_TEXT_COLOR_done) { PlayerComparisonOverlay.__f_HIGHER_STAT_TEXT_COLOR_done = true; PlayerComparisonOverlay.__f_HIGHER_STAT_TEXT_COLOR = Color.GREEN; }
    return PlayerComparisonOverlay.__f_HIGHER_STAT_TEXT_COLOR;
  }
  static set HIGHER_STAT_TEXT_COLOR(v) { PlayerComparisonOverlay.__f_HIGHER_STAT_TEXT_COLOR = v; PlayerComparisonOverlay.__f_HIGHER_STAT_TEXT_COLOR_done = true; }
  static __f_LOWER_STAT_TEXT_COLOR_done = false;
  static get LOWER_STAT_TEXT_COLOR() {
    if (!PlayerComparisonOverlay.__f_LOWER_STAT_TEXT_COLOR_done) { PlayerComparisonOverlay.__f_LOWER_STAT_TEXT_COLOR_done = true; PlayerComparisonOverlay.__f_LOWER_STAT_TEXT_COLOR = Color.RED; }
    return PlayerComparisonOverlay.__f_LOWER_STAT_TEXT_COLOR;
  }
  static set LOWER_STAT_TEXT_COLOR(v) { PlayerComparisonOverlay.__f_LOWER_STAT_TEXT_COLOR = v; PlayerComparisonOverlay.__f_LOWER_STAT_TEXT_COLOR_done = true; }
  static __f_NEUTRAL_TEXT_COLOR_done = false;
  static get NEUTRAL_TEXT_COLOR() {
    if (!PlayerComparisonOverlay.__f_NEUTRAL_TEXT_COLOR_done) { PlayerComparisonOverlay.__f_NEUTRAL_TEXT_COLOR_done = true; PlayerComparisonOverlay.__f_NEUTRAL_TEXT_COLOR = Color.WHITE; }
    return PlayerComparisonOverlay.__f_NEUTRAL_TEXT_COLOR;
  }
  static set NEUTRAL_TEXT_COLOR(v) { PlayerComparisonOverlay.__f_NEUTRAL_TEXT_COLOR = v; PlayerComparisonOverlay.__f_NEUTRAL_TEXT_COLOR_done = true; }
  static __f_HIGHLIGHT_COLOR_done = false;
  static get HIGHLIGHT_COLOR() {
    if (!PlayerComparisonOverlay.__f_HIGHLIGHT_COLOR_done) { PlayerComparisonOverlay.__f_HIGHLIGHT_COLOR_done = true; PlayerComparisonOverlay.__f_HIGHLIGHT_COLOR = new Color(255, 200, 0, 255); }
    return PlayerComparisonOverlay.__f_HIGHLIGHT_COLOR;
  }
  static set HIGHLIGHT_COLOR(v) { PlayerComparisonOverlay.__f_HIGHLIGHT_COLOR = v; PlayerComparisonOverlay.__f_HIGHLIGHT_COLOR_done = true; }
  static __f_COMBAT_SKILLS_done = false;
  static get COMBAT_SKILLS() {
    if (!PlayerComparisonOverlay.__f_COMBAT_SKILLS_done) { PlayerComparisonOverlay.__f_COMBAT_SKILLS_done = true; PlayerComparisonOverlay.__f_COMBAT_SKILLS = [Skill.ATTACK, Skill.STRENGTH, Skill.DEFENCE, Skill.HITPOINTS, Skill.RANGED, Skill.MAGIC, Skill.PRAYER]; }
    return PlayerComparisonOverlay.__f_COMBAT_SKILLS;
  }
  static set COMBAT_SKILLS(v) { PlayerComparisonOverlay.__f_COMBAT_SKILLS = v; PlayerComparisonOverlay.__f_COMBAT_SKILLS_done = true; }
  static __f_HISCORE_COMBAT_SKILLS_done = false;
  static get HISCORE_COMBAT_SKILLS() {
    if (!PlayerComparisonOverlay.__f_HISCORE_COMBAT_SKILLS_done) { PlayerComparisonOverlay.__f_HISCORE_COMBAT_SKILLS_done = true; PlayerComparisonOverlay.__f_HISCORE_COMBAT_SKILLS = [HiscoreSkill.ATTACK, HiscoreSkill.STRENGTH, HiscoreSkill.DEFENCE, HiscoreSkill.HITPOINTS, HiscoreSkill.RANGED, HiscoreSkill.MAGIC, HiscoreSkill.PRAYER]; }
    return PlayerComparisonOverlay.__f_HISCORE_COMBAT_SKILLS;
  }
  static set HISCORE_COMBAT_SKILLS(v) { PlayerComparisonOverlay.__f_HISCORE_COMBAT_SKILLS = v; PlayerComparisonOverlay.__f_HISCORE_COMBAT_SKILLS_done = true; }
  static __f_LEFT_COLUMN_HEADER_done = false;
  static get LEFT_COLUMN_HEADER() {
    if (!PlayerComparisonOverlay.__f_LEFT_COLUMN_HEADER_done) { PlayerComparisonOverlay.__f_LEFT_COLUMN_HEADER_done = true; PlayerComparisonOverlay.__f_LEFT_COLUMN_HEADER = "Skill"; }
    return PlayerComparisonOverlay.__f_LEFT_COLUMN_HEADER;
  }
  static set LEFT_COLUMN_HEADER(v) { PlayerComparisonOverlay.__f_LEFT_COLUMN_HEADER = v; PlayerComparisonOverlay.__f_LEFT_COLUMN_HEADER_done = true; }
  static __f_RIGHT_COLUMN_HEADER_done = false;
  static get RIGHT_COLUMN_HEADER() {
    if (!PlayerComparisonOverlay.__f_RIGHT_COLUMN_HEADER_done) { PlayerComparisonOverlay.__f_RIGHT_COLUMN_HEADER_done = true; PlayerComparisonOverlay.__f_RIGHT_COLUMN_HEADER = "You/Them"; }
    return PlayerComparisonOverlay.__f_RIGHT_COLUMN_HEADER;
  }
  static set RIGHT_COLUMN_HEADER(v) { PlayerComparisonOverlay.__f_RIGHT_COLUMN_HEADER = v; PlayerComparisonOverlay.__f_RIGHT_COLUMN_HEADER_done = true; }
  client;
  opponentInfoPlugin;
  config;
  hiscoreManager;
  panelComponent = new PanelComponent();

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "OpponentInfoPlugin", ctor: () => OpponentInfoPlugin }, { type: "OpponentInfoConfig", ctor: () => OpponentInfoConfig }, { type: "HiscoreManager", ctor: () => HiscoreManager }],
  };

  constructor(client, opponentInfoPlugin, config, hiscoreManager) {
    super(this.opponentInfoPlugin);
    (this.client = client);
    (this.opponentInfoPlugin = opponentInfoPlugin);
    (this.config = config);
    (this.hiscoreManager = hiscoreManager);
    setPosition(OverlayPosition.BOTTOM_LEFT);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Opponent info overlay");
  }

  static __clinitDone = false;
  static __clinit() {
    if (PlayerComparisonOverlay.__clinitDone) return;
    PlayerComparisonOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.config.lookupOnInteraction()))
    {
      return null;
    }
    let opponent = this.opponentInfoPlugin.getLastOpponent();
    if ((opponent == null))
    {
      return null;
    }
    if ((!(opponent instanceof Player)))
    {
      return null;
    }
    let opponentName = Text.removeTags(opponent.getName());
    let hiscoreResult = this.hiscoreManager.lookupAsync(opponentName, this.opponentInfoPlugin.getHiscoreEndpoint());
    if ((hiscoreResult == null))
    {
      return null;
    }
    this.panelComponent.getChildren().clear();
    this.generateComparisonTable(this.panelComponent, hiscoreResult);
    return this.panelComponent.render(graphics);
  }

  generateComparisonTable(panelComponent, opponentSkills) {
    let opponentName = opponentSkills.getPlayer();
    panelComponent.getChildren().add(TitleComponent.builder().text(opponentName).color(PlayerComparisonOverlay.HIGHLIGHT_COLOR).build());
    panelComponent.getChildren().add(LineComponent.builder().left(PlayerComparisonOverlay.LEFT_COLUMN_HEADER).leftColor(PlayerComparisonOverlay.HIGHLIGHT_COLOR).right(PlayerComparisonOverlay.RIGHT_COLUMN_HEADER).rightColor(PlayerComparisonOverlay.HIGHLIGHT_COLOR).build());
    for (let i = 0; (i < PlayerComparisonOverlay.COMBAT_SKILLS.length); (i++))
    {
      let hiscoreSkill = PlayerComparisonOverlay.HISCORE_COMBAT_SKILLS[i];
      let skill = PlayerComparisonOverlay.COMBAT_SKILLS[i];
      let opponentSkill = opponentSkills.getSkill(hiscoreSkill);
      if (((opponentSkill == null) || (opponentSkill.getLevel() == (-1))))
      {
        continue;
      }
      let playerSkillLevel = this.client.getRealSkillLevel(skill);
      let opponentSkillLevel = opponentSkill.getLevel();
      panelComponent.getChildren().add(LineComponent.builder().left(hiscoreSkill.getName()).right(((Integer.toString(playerSkillLevel) + "/") + Integer.toString(opponentSkillLevel))).rightColor(PlayerComparisonOverlay.comparisonStatColor(playerSkillLevel, opponentSkillLevel)).build());
    }
  }

  static comparisonStatColor(a, b) {
    PlayerComparisonOverlay.__clinit();
    if ((a > b))
    {
      return PlayerComparisonOverlay.HIGHER_STAT_TEXT_COLOR;
    }
    if ((a < b))
    {
      return PlayerComparisonOverlay.LOWER_STAT_TEXT_COLOR;
    }
    return PlayerComparisonOverlay.NEUTRAL_TEXT_COLOR;
  }

}

