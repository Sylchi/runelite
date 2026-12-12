import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { UIActionSlot } from './UIActionSlot.js';
import { UICombinedActionSlot } from './UICombinedActionSlot.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { NumberFormat } from '../../../../../../tools/runtime/java/text/NumberFormat.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Client } from '../../../api/Client.js';
import { Experience } from '../../../api/Experience.js';
import { Skill } from '../../../api/Skill.js';
import { WorldType } from '../../../api/WorldType.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ItemManager } from '../../game/ItemManager.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { SkillAction } from './skills/SkillAction.js';
import { SkillBonus } from './skills/SkillBonus.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../ui/DynamicGridLayout.js';
import { FontManager } from '../../ui/FontManager.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { IconTextField } from '../../ui/components/IconTextField.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { CalculatorType } from './CalculatorType.js';
import { UICalculatorInputArea } from './UICalculatorInputArea.js';

export class SkillCalculator extends JPanel {
  static __f_MAX_XP_MULTIPLIER_done = false;
  static get MAX_XP_MULTIPLIER() {
    if (!SkillCalculator.__f_MAX_XP_MULTIPLIER_done) { SkillCalculator.__f_MAX_XP_MULTIPLIER_done = true; SkillCalculator.__f_MAX_XP_MULTIPLIER = 32; }
    return SkillCalculator.__f_MAX_XP_MULTIPLIER;
  }
  static set MAX_XP_MULTIPLIER(v) { SkillCalculator.__f_MAX_XP_MULTIPLIER = v; SkillCalculator.__f_MAX_XP_MULTIPLIER_done = true; }
  static __f_EMPTY_PANEL_done = false;
  static get EMPTY_PANEL() {
    if (!SkillCalculator.__f_EMPTY_PANEL_done) { SkillCalculator.__f_EMPTY_PANEL_done = true; SkillCalculator.__f_EMPTY_PANEL = new JLabel("No F2P actions to show."); }
    return SkillCalculator.__f_EMPTY_PANEL;
  }
  static set EMPTY_PANEL(v) { SkillCalculator.__f_EMPTY_PANEL = v; SkillCalculator.__f_EMPTY_PANEL_done = true; }
  uiInput;
  client;
  clientThread;
  spriteManager;
  itemManager;
  uiActionSlots = new ArrayList();
  combinedActionSlot;
  combinedActionSlots = new ArrayList();
  bonusCheckBoxes = new HashMap();
  searchBar = new IconTextField();
  currentCalculator;
  currentLevel = 1;
  currentXP = Experience.getXpForLevel(this.currentLevel);
  targetLevel = (this.currentLevel + 1);
  targetXP = Experience.getXpForLevel(this.targetLevel);
  xpMultiplier = 1;
  currentBonuses = new HashSet();

  static __ctorParams = {
    5: [{ type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "UICalculatorInputArea", ctor: () => UICalculatorInputArea }, { type: "SpriteManager", ctor: () => SpriteManager }, { type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(client, clientThread, uiInput, spriteManager, itemManager) {
    super(...arguments);
    (this.client = client);
    (this.clientThread = clientThread);
    (this.uiInput = uiInput);
    (this.spriteManager = spriteManager);
    (this.itemManager = itemManager);
    (this.combinedActionSlot = new UICombinedActionSlot(spriteManager));
    this.searchBar.setIcon(IconTextField.Icon.SEARCH);
    this.searchBar.setPreferredSize(new Dimension((PluginPanel.PANEL_WIDTH - 20), 30));
    this.searchBar.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.searchBar.setHoverBackgroundColor(ColorScheme.DARK_GRAY_HOVER_COLOR);
    this.searchBar.addClearListener(__mref(this, "onSearch"));
    this.searchBar.addKeyListener(new (class extends KeyAdapter { keyTyped(e) {
      this.onSearch();
}
 })());
    setLayout(new DynamicGridLayout(0, 1, 0, 5));
    uiInput.getUiFieldCurrentLevel().addActionListener((e) => {
      this.onFieldCurrentLevelUpdated();
      uiInput.getUiFieldTargetLevel().requestFocusInWindow();
});
    uiInput.getUiFieldCurrentXP().addActionListener((e) => {
      this.onFieldCurrentXPUpdated();
      uiInput.getUiFieldTargetXP().requestFocusInWindow();
});
    uiInput.getUiFieldTargetLevel().addActionListener((e) => this.onFieldTargetLevelUpdated());
    uiInput.getUiFieldTargetXP().addActionListener((e) => this.onFieldTargetXPUpdated());
    uiInput.getUiFieldXPMultiplier().addChangeListener((e) => this.onFieldXPMultiplierUpdated());
    uiInput.getUiFieldCurrentLevel().addFocusListener(SkillCalculator.buildFocusAdapter((e) => this.onFieldCurrentLevelUpdated()));
    uiInput.getUiFieldCurrentXP().addFocusListener(SkillCalculator.buildFocusAdapter((e) => this.onFieldCurrentXPUpdated()));
    uiInput.getUiFieldTargetLevel().addFocusListener(SkillCalculator.buildFocusAdapter((e) => this.onFieldTargetLevelUpdated()));
    uiInput.getUiFieldTargetXP().addFocusListener(SkillCalculator.buildFocusAdapter((e) => this.onFieldTargetXPUpdated()));
    uiInput.getUiFieldXPMultiplier().addFocusListener(SkillCalculator.buildFocusAdapter((e) => this.onFieldXPMultiplierUpdated()));
  }

  static __clinitDone = false;
  static __clinit() {
    if (SkillCalculator.__clinitDone) return;
    SkillCalculator.__clinitDone = true;
    SkillCalculator.EMPTY_PANEL.setHorizontalAlignment(SwingConstants.CENTER);
    SkillCalculator.EMPTY_PANEL.setBorder(new EmptyBorder(50, 0, 0, 0));
  }

  openCalculator(calculatorType, forceReload) {
    (this.currentXP = this.client.getSkillExperience(calculatorType.getSkill()));
    (this.currentLevel = Experience.getLevelForXp(this.currentXP));
    if ((forceReload || (this.currentCalculator != calculatorType)))
    {
      (this.currentCalculator = calculatorType);
      this.currentBonuses.clear();
      let endGoalVarp = SkillCalculator.endGoalVarpForSkill(calculatorType.getSkill());
      let endGoal = this.client.getVarpValue(endGoalVarp);
      if ((endGoal != (-1)))
      {
        (this.targetLevel = Experience.getLevelForXp(endGoal));
        (this.targetXP = endGoal);
      }
      else
      {
        (this.targetLevel = SkillCalculator.enforceSkillBounds((this.currentLevel + 1)));
        (this.targetXP = Experience.getXpForLevel(this.targetLevel));
      }
      removeAll();
      this.searchBar.setText(null);
      this.clearCombinedSlots();
      if (this.client.getWorldType().contains(WorldType.MEMBERS))
      {
        this.renderBonusOptions();
      }
      add(this.combinedActionSlot);
      add(this.searchBar);
      this.renderActionSlots();
    }
    this.updateInputFields();
  }

  updateCombinedAction() {
    let size = this.combinedActionSlots.size();
    if ((size > 1))
    {
      this.combinedActionSlot.setTitle((size + " actions selected"));
    }
    else
    if ((size == 1))
    {
      this.combinedActionSlot.setTitle("1 action selected");
    }
    else
    {
      this.combinedActionSlot.setTitle("No action selected");
      this.combinedActionSlot.setText("Shift-click to select multiple");
      return;
    }
    let actionCount = 0;
    let neededXP = (this.targetXP - this.currentXP);
    let xp = 0;
    for (const slot of this.combinedActionSlots)
    {
      (xp += slot.getValue());
    }
    if ((neededXP > 0))
    {
      (xp != 0);
      (neededXP *= 10);
      (actionCount = ((Math.trunc((neededXP - 1) / xp)) + 1));
    }
    this.combinedActionSlot.setText(SkillCalculator.formatXPActionString(xp, actionCount, "exp - "));
  }

  clearCombinedSlots() {
    for (const slot of this.combinedActionSlots)
    {
      slot.setSelected(false);
    }
    this.combinedActionSlots.clear();
  }

  renderBonusOptions() {
    let skillBonuses = this.currentCalculator.getSkillBonuses();
    if ((skillBonuses == null))
    {
      return;
    }
    for (const bonus of skillBonuses)
    {
      let checkboxPanel = this.buildCheckboxPanel(bonus);
      add(checkboxPanel);
    }
    if ((skillBonuses.length > 0))
    {
      add(Box.createRigidArea(new Dimension(0, 4)));
    }
  }

  buildCheckboxPanel(bonus) {
    let uiOption = new JPanel(new BorderLayout());
    let uiLabel = new JLabel(SkillCalculator.generateDisplayNameForBonus(bonus));
    let uiCheckbox = new JCheckBox();
    uiLabel.setForeground(Color.WHITE);
    uiLabel.setFont(FontManager.getRunescapeSmallFont());
    uiOption.setBorder(BorderFactory.createEmptyBorder(1, 7, 1, 0));
    uiCheckbox.addActionListener((event) => this.adjustCheckboxes(uiCheckbox, bonus));
    uiOption.add(uiLabel, BorderLayout.WEST);
    uiOption.add(uiCheckbox, BorderLayout.EAST);
    this.bonusCheckBoxes.put(bonus, uiCheckbox);
    return uiOption;
  }

  static generateDisplayNameForBonus(bonus) {
    SkillCalculator.__clinit();
    return (((bonus.getName() + " (") + SkillCalculator.formatBonusPercentage(bonus.getValue())) + "%)");
  }

  static formatBonusPercentage(bonus) {
    SkillCalculator.__clinit();
    let bonusValue = Math.round((10000 * bonus));
    let bonusPercent = (Math.trunc(bonusValue / 100));
    let bonusPercentInt = ((bonusPercent) | 0);
    if ((bonusPercent == bonusPercentInt))
    {
      return String.valueOf(bonusPercentInt);
    }
    else
    {
      return String.valueOf(bonusPercent);
    }
  }

  adjustCheckboxes(target, bonus) {
    for (const entry of this.bonusCheckBoxes.entrySet())
    {
      if (((entry.getValue() != target) && (!entry.getKey().getCanBeStackedWith().contains(bonus))))
      {
        this.currentBonuses.remove(entry.getKey());
        entry.getValue().setSelected(false);
      }
    }
    if (target.isSelected())
    {
      this.currentBonuses.add(bonus);
    }
    else
    {
      this.currentBonuses.remove(bonus);
    }
    this.calculate();
  }

  renderActionSlots() {
    this.uiActionSlots.clear();
    for (const action of this.currentCalculator.getSkillActions())
    {
      let uiIcon = new JLabel();
      if ((action.getIcon() != (-1)))
      {
        this.itemManager.getImage(action.getIcon()).addTo(uiIcon);
      }
      else
      if ((action.getSprite() != (-1)))
      {
        this.spriteManager.addSpriteTo(uiIcon, action.getSprite(), 0);
      }
      let slot = new UIActionSlot(action, this.clientThread, this.itemManager, uiIcon);
      this.uiActionSlots.add(slot);
      slot.addMouseListener(new (class extends MouseAdapter { mousePressed(e) {
        if ((!e.isShiftDown()))
        {
          this.clearCombinedSlots();
        }
        if (slot.isSelected())
        {
          this.combinedActionSlots.remove(slot);
        }
        else
        {
          this.combinedActionSlots.add(slot);
        }
        slot.setSelected((!slot.isSelected()));
        this.updateCombinedAction();
}
 })());
    }
    if (this.client.getWorldType().contains(WorldType.MEMBERS))
    {
      this.uiActionSlots.forEach(__mref(this, "add"));
      revalidate();
      repaint();
    }
    else
    {
      this.clientThread.invokeLater(() => {
        let membersActions = this.uiActionSlots.stream().filter((slot) => (!slot.getAction().isMembers(this.itemManager))).collect(Collectors.toList());
        SwingUtilities.invokeLater(() => {
          if (__isEmpty(membersActions))
          {
            add(SkillCalculator.EMPTY_PANEL);
          }
          else
          {
            membersActions.forEach(__mref(this, "add"));
          }
          revalidate();
          repaint();
  });
});
    }
  }

  calculate() {
    for (const slot of this.uiActionSlots)
    {
      let actionCount = 0;
      let neededXP = (this.targetXP - this.currentXP);
      let action = slot.getAction();
      let bonus = 1;
      for (const skillBonus of this.currentBonuses)
      {
        if (action.isBonusApplicable(skillBonus))
        {
          (bonus *= skillBonus.getValue());
        }
      }
      let xp = ((Math.floor((((action.getXp() * 10) * bonus) * this.xpMultiplier))) | 0);
      if ((neededXP > 0))
      {
        (neededXP *= 10);
        (actionCount = ((Math.trunc((neededXP - 1) / xp)) + 1));
      }
      slot.setText(((("Lvl. " + action.getLevel()) + " (") + SkillCalculator.formatXPActionString(xp, actionCount, "exp) - ")));
      slot.setAvailable((this.currentLevel >= action.getLevel()));
      slot.setOverlapping((action.getLevel() < this.targetLevel));
      slot.setValue(xp);
    }
    this.updateCombinedAction();
  }

  static formatXPActionString(xp, actionCount, expExpression) {
    SkillCalculator.__clinit();
    let integer = (Math.trunc(xp / 10));
    let frac = (xp % 10);
    return (((((frac != 0) ? ((integer + ".") + frac) : integer) + expExpression) + NumberFormat.getIntegerInstance().format(actionCount)) + ((actionCount == 1) ? " action" : " actions"));
  }

  updateInputFields() {
    if ((this.targetXP < this.currentXP))
    {
      (this.targetLevel = SkillCalculator.enforceSkillBounds((this.currentLevel + 1)));
      (this.targetXP = Experience.getXpForLevel(this.targetLevel));
    }
    let cXP = String.format("%,d", this.currentXP);
    let tXP = String.format("%,d", this.targetXP);
    let nXP = String.format("%,d", (this.targetXP - this.currentXP));
    this.uiInput.setCurrentLevelInput(this.currentLevel);
    this.uiInput.setCurrentXPInput(cXP);
    this.uiInput.setTargetLevelInput(this.targetLevel);
    this.uiInput.setTargetXPInput(tXP);
    this.uiInput.setNeededXP((nXP + " XP required to reach target XP"));
    this.uiInput.setXPMultiplier(this.xpMultiplier);
    this.calculate();
  }

  onFieldCurrentLevelUpdated() {
    (this.currentLevel = SkillCalculator.enforceSkillBounds(this.uiInput.getCurrentLevelInput()));
    (this.currentXP = Experience.getXpForLevel(this.currentLevel));
    this.updateInputFields();
  }

  onFieldXPMultiplierUpdated() {
    (this.xpMultiplier = SkillCalculator.enforceMultiplierBounds(this.uiInput.getXPMultiplierInput()));
    this.updateInputFields();
  }

  onFieldCurrentXPUpdated() {
    (this.currentXP = SkillCalculator.enforceXPBounds(this.uiInput.getCurrentXPInput()));
    (this.currentLevel = Experience.getLevelForXp(this.currentXP));
    this.updateInputFields();
  }

  onFieldTargetLevelUpdated() {
    (this.targetLevel = SkillCalculator.enforceSkillBounds(this.uiInput.getTargetLevelInput()));
    (this.targetXP = Experience.getXpForLevel(this.targetLevel));
    this.updateInputFields();
  }

  onFieldTargetXPUpdated() {
    (this.targetXP = SkillCalculator.enforceXPBounds(this.uiInput.getTargetXPInput()));
    (this.targetLevel = Experience.getLevelForXp(this.targetXP));
    this.updateInputFields();
  }

  static enforceSkillBounds(input) {
    SkillCalculator.__clinit();
    return Math.min(Experience.MAX_VIRT_LEVEL, Math.max(1, input));
  }

  static enforceXPBounds(input) {
    SkillCalculator.__clinit();
    return Math.min(Experience.MAX_SKILL_XP, Math.max(0, input));
  }

  static enforceMultiplierBounds(input) {
    SkillCalculator.__clinit();
    return Math.min(SkillCalculator.MAX_XP_MULTIPLIER, Math.max(1, input));
  }

  onSearch() {
    this.uiActionSlots.forEach((slot) => {
      if (SkillCalculator.slotContainsText(slot, this.searchBar.getText()))
      {
        super.add(slot);
      }
      else
      {
        super.remove(slot);
      }
      revalidate();
});
  }

  static slotContainsText(slot, text) {
    SkillCalculator.__clinit();
    return slot.getActionName().toLowerCase().contains(text.toLowerCase());
  }

  static buildFocusAdapter(focusLostConsumer) {
    SkillCalculator.__clinit();
    return new (class extends FocusAdapter { focusLost(e) {
      focusLostConsumer.accept(e);
}
 })();
  }

  static endGoalVarpForSkill(skill) {
    SkillCalculator.__clinit();
    switch (skill) {
      case (typeof ATTACK === 'undefined' ? null : ATTACK):
      case (typeof MINING === 'undefined' ? null : MINING):
      case (typeof WOODCUTTING === 'undefined' ? null : WOODCUTTING):
      case (typeof DEFENCE === 'undefined' ? null : DEFENCE):
      case (typeof MAGIC === 'undefined' ? null : MAGIC):
      case (typeof RANGED === 'undefined' ? null : RANGED):
      case (typeof HITPOINTS === 'undefined' ? null : HITPOINTS):
      case (typeof AGILITY === 'undefined' ? null : AGILITY):
      case (typeof STRENGTH === 'undefined' ? null : STRENGTH):
      case (typeof PRAYER === 'undefined' ? null : PRAYER):
      case (typeof SLAYER === 'undefined' ? null : SLAYER):
      case (typeof FISHING === 'undefined' ? null : FISHING):
      case (typeof RUNECRAFT === 'undefined' ? null : RUNECRAFT):
      case (typeof HERBLORE === 'undefined' ? null : HERBLORE):
      case (typeof FIREMAKING === 'undefined' ? null : FIREMAKING):
      case (typeof CONSTRUCTION === 'undefined' ? null : CONSTRUCTION):
      case (typeof HUNTER === 'undefined' ? null : HUNTER):
      case (typeof COOKING === 'undefined' ? null : COOKING):
      case (typeof FARMING === 'undefined' ? null : FARMING):
      case (typeof CRAFTING === 'undefined' ? null : CRAFTING):
      case (typeof SMITHING === 'undefined' ? null : SMITHING):
      case (typeof THIEVING === 'undefined' ? null : THIEVING):
      case (typeof FLETCHING === 'undefined' ? null : FLETCHING):
      case (typeof SAILING === 'undefined' ? null : SAILING):
      default:
    }
  }

}

export const MAX_XP_MULTIPLIER = SkillCalculator.MAX_XP_MULTIPLIER;
export const formatBonusPercentage = SkillCalculator.formatBonusPercentage;

