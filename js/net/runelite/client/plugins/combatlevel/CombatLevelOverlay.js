import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Client } from '../../../api/Client.js';
import { Experience } from '../../../api/Experience.js';
import { Skill } from '../../../api/Skill.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { CombatLevelConfig } from './CombatLevelConfig.js';

export class CombatLevelOverlay extends Overlay {
  static __f_COMBAT_LEVEL_COLOUR_done = false;
  static get COMBAT_LEVEL_COLOUR() {
    if (!CombatLevelOverlay.__f_COMBAT_LEVEL_COLOUR_done) { CombatLevelOverlay.__f_COMBAT_LEVEL_COLOUR_done = true; CombatLevelOverlay.__f_COMBAT_LEVEL_COLOUR = new Color(16750623); }
    return CombatLevelOverlay.__f_COMBAT_LEVEL_COLOUR;
  }
  static set COMBAT_LEVEL_COLOUR(v) { CombatLevelOverlay.__f_COMBAT_LEVEL_COLOUR = v; CombatLevelOverlay.__f_COMBAT_LEVEL_COLOUR_done = true; }
  client;
  config;
  tooltipManager;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "CombatLevelConfig", ctor: () => CombatLevelConfig }, { type: "TooltipManager", ctor: () => TooltipManager }],
  };

  constructor(client, config, tooltipManager) {
    super(...arguments);
    (this.client = client);
    (this.config = config);
    (this.tooltipManager = tooltipManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (CombatLevelOverlay.__clinitDone) return;
    CombatLevelOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (((!this.config.showLevelsUntil()) || ((this.client.getLocalPlayer() != null) && (this.client.getLocalPlayer().getCombatLevel() == Experience.MAX_COMBAT_LEVEL))))
    {
      return null;
    }
    let combatTabLevelWidget = this.client.getWidget(InterfaceID.CombatInterface.LEVEL);
    let characterTabWidget = this.client.getWidget(InterfaceID.AccountSummarySidepanel.SUMMARY_CONTENTS);
    let combatCanvas = null;
    if (((combatTabLevelWidget != null) && (!combatTabLevelWidget.isHidden())))
    {
      (combatCanvas = combatTabLevelWidget.getBounds());
    }
    else
    if (((characterTabWidget != null) && (!characterTabWidget.isHidden())))
    {
      (combatCanvas = characterTabWidget.getChild(9).getBounds());
    }
    if ((combatCanvas == null))
    {
      return null;
    }
    if (combatCanvas.contains(this.client.getMouseCanvasPosition().getX(), this.client.getMouseCanvasPosition().getY()))
    {
      this.tooltipManager.add(new Tooltip(this.getLevelsUntilTooltip()));
    }
    return null;
  }

  getLevelsUntilTooltip() {
    let attackLevel = this.client.getRealSkillLevel(Skill.ATTACK);
    let strengthLevel = this.client.getRealSkillLevel(Skill.STRENGTH);
    let defenceLevel = this.client.getRealSkillLevel(Skill.DEFENCE);
    let hitpointsLevel = this.client.getRealSkillLevel(Skill.HITPOINTS);
    let magicLevel = this.client.getRealSkillLevel(Skill.MAGIC);
    let rangeLevel = this.client.getRealSkillLevel(Skill.RANGED);
    let prayerLevel = this.client.getRealSkillLevel(Skill.PRAYER);
    let meleeNeed = Experience.getNextCombatLevelMelee(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let hpDefNeed = Experience.getNextCombatLevelHpDef(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let rangeNeed = Experience.getNextCombatLevelRange(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let magicNeed = Experience.getNextCombatLevelMagic(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let prayerNeed = Experience.getNextCombatLevelPrayer(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let sb = new StringBuilder();
    sb.append(ColorUtil.wrapWithColorTag("Next combat level:</br>", CombatLevelOverlay.COMBAT_LEVEL_COLOUR));
    if (((attackLevel + strengthLevel) < (Experience.MAX_REAL_LEVEL * 2)))
    {
      sb.append(meleeNeed).append(" Attack/Strength</br>");
    }
    if (((hitpointsLevel + defenceLevel) < (Experience.MAX_REAL_LEVEL * 2)))
    {
      sb.append(hpDefNeed).append(" Defence/Hitpoints</br>");
    }
    if ((rangeLevel < Experience.MAX_REAL_LEVEL))
    {
      sb.append(rangeNeed).append(" Ranged</br>");
    }
    if ((magicLevel < Experience.MAX_REAL_LEVEL))
    {
      sb.append(magicNeed).append(" Magic</br>");
    }
    if ((prayerLevel < Experience.MAX_REAL_LEVEL))
    {
      sb.append(prayerNeed).append(" Prayer");
    }
    return sb.toString();
  }

}

