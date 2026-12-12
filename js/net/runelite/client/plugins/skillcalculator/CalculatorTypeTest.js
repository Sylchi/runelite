import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CalculatorType } from './CalculatorType.js';
import { SkillAction } from './skills/SkillAction.js';
import { SkillBonus } from './skills/SkillBonus.js';
import { fail } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class CalculatorTypeTest {
  static __clinitDone = false;
  static __clinit() {
    if (CalculatorTypeTest.__clinitDone) return;
    CalculatorTypeTest.__clinitDone = true;
  }

  skillActionsInOrder() {
    for (const calculatorType of CalculatorType.values())
    {
      let skillName = calculatorType.getSkill().getName();
      let prevLevel = 0;
      let prevXP = 0;
      let prevName = "";
      for (const skillAction of calculatorType.getSkillActions())
      {
        let currentLevel = skillAction.getLevel();
        let currentXP = skillAction.getXp();
        let currentName = skillAction.toString();
        if ((currentLevel < prevLevel))
        {
          fail((((skillName + " skill action ") + skillAction) + " is not ordered by level."));
        }
        else
        if ((currentLevel == prevLevel))
        {
          if ((currentXP < prevXP))
          {
            fail((((((skillName + " skill action ") + skillAction) + " is not ordered by xp among level ") + currentLevel) + " actions."));
          }
          else
          if (((currentXP == prevXP) && (__cmp(currentName, prevName) < 0)))
          {
            fail((((((((skillName + " skill action ") + skillAction) + " is not ordered alphabetically among ") + currentXP) + "xp skills at level ") + currentLevel) + 46));
          }
        }
        (prevLevel = currentLevel);
        (prevXP = currentXP);
        (prevName = currentName);
      }
    }
  }

  testSkillBonusesMutuallyStack() {
    for (const calculatorType of CalculatorType.values())
    {
      let skillBonuses = calculatorType.getSkillBonuses();
      if ((skillBonuses == null))
      {
        continue;
      }
      let skillName = calculatorType.getSkill().getName();
      for (const skillBonus of skillBonuses)
      {
        for (const stackedSkillBonus of skillBonus.getCanBeStackedWith())
        {
          if ((!stackedSkillBonus.getCanBeStackedWith().contains(skillBonus)))
          {
            fail(((((skillName + " skill bonus ") + skillBonus) + " is not mutually stacked with skill bonus ") + stackedSkillBonus));
          }
        }
      }
    }
  }

}

