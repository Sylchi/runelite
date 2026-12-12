import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CalculatorType } from './CalculatorType.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { SkillIconManager } from '../../game/SkillIconManager.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { MaterialTab } from '../../ui/components/materialtabs/MaterialTab.js';
import { MaterialTabGroup } from '../../ui/components/materialtabs/MaterialTabGroup.js';
import { SkillCalculator } from './SkillCalculator.js';
import { UICalculatorInputArea } from './UICalculatorInputArea.js';

export class SkillCalculatorPanel extends PluginPanel {
  uiCalculator;
  iconManager;
  tabGroup;
  currentTab;
  shouldForceReload;

  static __ctorParams = {
    3: [{ type: "SkillCalculator", ctor: () => SkillCalculator }, { type: "SkillIconManager", ctor: () => SkillIconManager }, { type: "UICalculatorInputArea", ctor: () => UICalculatorInputArea }],
  };

  constructor(skillCalculator, iconManager, uiInput) {
    super();
    getScrollPane().setVerticalScrollBarPolicy(JScrollPane.VERTICAL_SCROLLBAR_ALWAYS);
    (this.iconManager = iconManager);
    (this.uiCalculator = skillCalculator);
    setBorder(new EmptyBorder(10, 10, 10, 10));
    setLayout(new GridBagLayout());
    let c = new GridBagConstraints();
    (c.fill = GridBagConstraints.HORIZONTAL);
    (c.weightx = 1);
    (c.gridx = 0);
    (c.gridy = 0);
    (this.tabGroup = new MaterialTabGroup());
    this.tabGroup.setLayout(new GridLayout(0, 6, 7, 7));
    this.addCalculatorButtons();
    uiInput.setBorder(new EmptyBorder(15, 0, 15, 0));
    uiInput.setBackground(ColorScheme.DARK_GRAY_COLOR);
    add(this.tabGroup, c);
    (c.gridy++);
    add(uiInput, c);
    (c.gridy++);
    add(this.uiCalculator, c);
    (c.gridy++);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SkillCalculatorPanel.__clinitDone) return;
    SkillCalculatorPanel.__clinitDone = true;
  }

  addCalculatorButtons() {
    for (const calculatorType of CalculatorType.values())
    {
      let icon = new ImageIcon(this.iconManager.getSkillImage(calculatorType.getSkill(), true));
      let tab = new MaterialTab(icon, this.tabGroup, null);
      tab.setOnSelectEvent(() => {
        this.uiCalculator.openCalculator(calculatorType, this.shouldForceReload);
        (this.currentTab = tab);
        (this.shouldForceReload = false);
        return true;
});
      this.tabGroup.addTab(tab);
    }
  }

  reloadCurrentCalculator() {
    if ((this.currentTab != null))
    {
      (this.shouldForceReload = true);
      SwingUtilities.invokeLater(() => this.tabGroup.select(this.currentTab));
    }
  }

}

