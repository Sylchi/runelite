import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Quest } from '../../../../api/Quest.js';
import { Skill } from '../../../../api/Skill.js';
import { CombatLevelRequirement } from '../CombatLevelRequirement.js';
import { GenericDiaryRequirement } from '../GenericDiaryRequirement.js';
import { OrRequirement } from '../OrRequirement.js';
import { QuestRequirement } from '../QuestRequirement.js';
import { SkillRequirement } from '../SkillRequirement.js';

export class KaramjaDiaryRequirement extends GenericDiaryRequirement {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    add("Use the rope swing to travel to the small island north-west of Karamja, where the moss giants are.", new SkillRequirement(Skill.AGILITY, 10));
    add("Mine some gold from the rocks on the north-west peninsula of Karamja.", new SkillRequirement(Skill.MINING, 40));
    add("Explore Cairn Island to the west of Karamja.", new SkillRequirement(Skill.AGILITY, 15));
    add("Claim a ticket from the Agility Arena in Brimhaven.", new SkillRequirement(Skill.AGILITY, 30));
    add("Discover hidden wall in the dungeon below the volcano.", new QuestRequirement(Quest.DRAGON_SLAYER_I, true));
    add("Visit the Isle of Crandor via the dungeon below the volcano.", new QuestRequirement(Quest.DRAGON_SLAYER_I, true));
    add("Use Vigroy and Hajedy's cart service.", new QuestRequirement(Quest.SHILO_VILLAGE));
    add("Earn 100% favour in the village of Tai Bwo Wannai.", new SkillRequirement(Skill.WOODCUTTING, 10), new QuestRequirement(Quest.JUNGLE_POTION));
    add("Cook a spider on a stick.", new SkillRequirement(Skill.COOKING, 16));
    add("Charter the Lady of the Waves from Cairn Isle to Port Khazard.", new QuestRequirement(Quest.SHILO_VILLAGE));
    add("Cut a log from a teak tree.", new SkillRequirement(Skill.WOODCUTTING, 35), new QuestRequirement(Quest.JUNGLE_POTION));
    add("Cut a log from a mahogany tree.", new SkillRequirement(Skill.WOODCUTTING, 50), new QuestRequirement(Quest.JUNGLE_POTION));
    add("Catch a karambwan.", new SkillRequirement(Skill.FISHING, 65), new QuestRequirement(Quest.TAI_BWO_WANNAI_TRIO, true));
    add("Exchange gems for a machete.", new QuestRequirement(Quest.JUNGLE_POTION));
    add("Use the gnome glider to travel to Karamja.", new QuestRequirement(Quest.THE_GRAND_TREE));
    add("Grow a healthy fruit tree in the patch near Brimhaven.", new SkillRequirement(Skill.FARMING, 27));
    add("Trap a horned graahk.", new SkillRequirement(Skill.HUNTER, 41));
    add("Chop the vines to gain deeper access to Brimhaven Dungeon.", new SkillRequirement(Skill.WOODCUTTING, 10));
    add("Cross the lava using the stepping stones within Brimhaven Dungeon.", new SkillRequirement(Skill.AGILITY, 12));
    add("Climb the stairs within Brimhaven Dungeon.", new SkillRequirement(Skill.WOODCUTTING, 10));
    add("Charter a ship from the shipyard in the far east of Karamja.", new QuestRequirement(Quest.THE_GRAND_TREE));
    add("Mine a red topaz from a gem rock.", new SkillRequirement(Skill.MINING, 40), new OrRequirement(new QuestRequirement(Quest.SHILO_VILLAGE), new QuestRequirement(Quest.JUNGLE_POTION)));
    add("Craft some nature runes from Essence.", new SkillRequirement(Skill.RUNECRAFT, 44));
    add("Cook a karambwan thoroughly.", new SkillRequirement(Skill.COOKING, 30), new QuestRequirement(Quest.TAI_BWO_WANNAI_TRIO));
    add("Kill a deathwing in the dungeon under the Kharazi Jungle.", new SkillRequirement(Skill.WOODCUTTING, 15), new SkillRequirement(Skill.STRENGTH, 50), new SkillRequirement(Skill.AGILITY, 50), new SkillRequirement(Skill.THIEVING, 50), new SkillRequirement(Skill.MINING, 52), new QuestRequirement(Quest.LEGENDS_QUEST));
    add("Use the crossbow shortcut south of the volcano.", new SkillRequirement(Skill.AGILITY, 53), new SkillRequirement(Skill.RANGED, 42), new SkillRequirement(Skill.STRENGTH, 21));
    add("Collect 5 palm leaves.", new SkillRequirement(Skill.WOODCUTTING, 15), new QuestRequirement(Quest.LEGENDS_QUEST));
    add("Be assigned a Slayer task by the Slayer Master in Shilo Village.", new CombatLevelRequirement(100), new SkillRequirement(Skill.SLAYER, 50), new QuestRequirement(Quest.SHILO_VILLAGE));
    add("Craft 56 Nature runes simultaneously from Essence without the use of Extracts.", new SkillRequirement(Skill.RUNECRAFT, 91));
    add("Check the health of a palm tree in Brimhaven.", new SkillRequirement(Skill.FARMING, 68));
    add("Create an antivenom potion whilst standing in the horse shoe mine.", new SkillRequirement(Skill.HERBLORE, 87));
    add("Check the health of your Calquat tree patch.", new SkillRequirement(Skill.FARMING, 72));
  }

  static __clinitDone = false;
  static __clinit() {
    if (KaramjaDiaryRequirement.__clinitDone) return;
    KaramjaDiaryRequirement.__clinitDone = true;
  }

}

