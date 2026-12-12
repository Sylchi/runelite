import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Quest } from '../../../../api/Quest.js';
import { Skill } from '../../../../api/Skill.js';
import { CombatLevelRequirement } from '../CombatLevelRequirement.js';
import { GenericDiaryRequirement } from '../GenericDiaryRequirement.js';
import { QuestRequirement } from '../QuestRequirement.js';
import { SkillRequirement } from '../SkillRequirement.js';

export class WesternDiaryRequirement extends GenericDiaryRequirement {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    add("Catch a Copper Longtail.", new SkillRequirement(Skill.HUNTER, 9));
    add("Complete a novice game of Pest Control.", new CombatLevelRequirement(40));
    add("Mine some Iron Ore near Piscatoris.", new SkillRequirement(Skill.MINING, 15));
    add("Claim any Chompy bird hat from Rantz.", new QuestRequirement(Quest.BIG_CHOMPY_BIRD_HUNTING));
    add("Have Brimstail teleport you to the Essence Mine.", new QuestRequirement(Quest.RUNE_MYSTERIES));
    add("Fletch an Oak Shortbow in the Gnome Stronghold.", new SkillRequirement(Skill.FLETCHING, 20));
    add("Take the agility shortcut from the Grand Tree to Otto's Grotto.", new SkillRequirement(Skill.AGILITY, 37), new QuestRequirement(Quest.TREE_GNOME_VILLAGE), new QuestRequirement(Quest.THE_GRAND_TREE));
    add("Travel to the Gnome Stronghold by Spirit Tree.", new QuestRequirement(Quest.TREE_GNOME_VILLAGE));
    add("Trap a Spined Larupia.", new SkillRequirement(Skill.HUNTER, 31));
    add("Fish some Bass on Ape Atoll.", new SkillRequirement(Skill.FISHING, 46), new QuestRequirement(Quest.MONKEY_MADNESS_I, true));
    add("Chop and burn some teak logs on Ape Atoll.", new SkillRequirement(Skill.WOODCUTTING, 35), new SkillRequirement(Skill.FIREMAKING, 35), new QuestRequirement(Quest.MONKEY_MADNESS_I, true));
    add("Complete an intermediate game of Pest Control.", new CombatLevelRequirement(70));
    add("Travel to the Feldip Hills by Gnome Glider.", new QuestRequirement(Quest.ONE_SMALL_FAVOUR), new QuestRequirement(Quest.THE_GRAND_TREE));
    add("Claim a Chompy bird hat from Rantz after registering at least 125 kills.", new QuestRequirement(Quest.BIG_CHOMPY_BIRD_HUNTING));
    add("Travel from Eagles' Peak to the Feldip Hills by Eagle.", new QuestRequirement(Quest.EAGLES_PEAK));
    add("Make a Chocolate Bomb at the Grand Tree.", new SkillRequirement(Skill.COOKING, 42));
    add("Complete a delivery for the Gnome Restaurant.", new SkillRequirement(Skill.COOKING, 29));
    add("Turn your small crystal seed into a Crystal saw.", new QuestRequirement(Quest.THE_EYES_OF_GLOUPHRIE));
    add("Mine some Gold ore underneath the Grand Tree.", new SkillRequirement(Skill.MINING, 40), new QuestRequirement(Quest.THE_GRAND_TREE));
    add("Kill an Elf with a Crystal bow.", new SkillRequirement(Skill.RANGED, 70), new SkillRequirement(Skill.AGILITY, 56), new QuestRequirement(Quest.ROVING_ELVES));
    add("Catch and cook a Monkfish in Piscatoris.", new SkillRequirement(Skill.FISHING, 62), new SkillRequirement(Skill.COOKING, 62), new QuestRequirement(Quest.SWAN_SONG));
    add("Complete a Veteran game of Pest Control.", new CombatLevelRequirement(100));
    add("Catch a Dashing Kebbit.", new SkillRequirement(Skill.HUNTER, 69));
    add("Complete a lap of the Ape Atoll agility course.", new SkillRequirement(Skill.AGILITY, 48), new QuestRequirement(Quest.MONKEY_MADNESS_I));
    add("Chop and burn some Mahogany logs on Ape Atoll.", new SkillRequirement(Skill.WOODCUTTING, 50), new SkillRequirement(Skill.FIREMAKING, 50), new QuestRequirement(Quest.MONKEY_MADNESS_I));
    add("Mine some Adamantite ore in Tirannwn.", new SkillRequirement(Skill.MINING, 70), new QuestRequirement(Quest.REGICIDE));
    add("Check the health of your Palm tree in Lletya.", new SkillRequirement(Skill.FARMING, 68), new QuestRequirement(Quest.MOURNINGS_END_PART_I, true));
    add("Claim a Chompy bird hat from Rantz after registering at least 300 kills.", new QuestRequirement(Quest.BIG_CHOMPY_BIRD_HUNTING));
    add("Build an Isafdar painting in your POH Quest hall.", new SkillRequirement(Skill.CONSTRUCTION, 65), new QuestRequirement(Quest.ROVING_ELVES));
    add("Kill Zulrah.", new QuestRequirement(Quest.REGICIDE, true));
    add("Teleport to Ape Atoll.", new SkillRequirement(Skill.MAGIC, 64), new QuestRequirement(Quest.RECIPE_FOR_DISASTER, true));
    add("Pickpocket a Gnome.", new SkillRequirement(Skill.THIEVING, 75));
    add("Fletch a Magic Longbow in Tirannwn.", new SkillRequirement(Skill.FLETCHING, 85), new QuestRequirement(Quest.MOURNINGS_END_PART_I));
    add("Kill the Thermonuclear Smoke devil (Does not require task).", new SkillRequirement(Skill.SLAYER, 93));
    add("Have Prissy Scilla protect your Magic tree.", new SkillRequirement(Skill.FARMING, 75));
    add("Use the Elven overpass advanced cliffside shortcut.", new SkillRequirement(Skill.AGILITY, 85), new QuestRequirement(Quest.UNDERGROUND_PASS));
    add("Claim a Chompy bird hat from Rantz after registering at least 1000 kills.", new QuestRequirement(Quest.BIG_CHOMPY_BIRD_HUNTING));
    add("Pickpocket an Elf.", new SkillRequirement(Skill.THIEVING, 85), new QuestRequirement(Quest.MOURNINGS_END_PART_I, true));
  }

  static __clinitDone = false;
  static __clinit() {
    if (WesternDiaryRequirement.__clinitDone) return;
    WesternDiaryRequirement.__clinitDone = true;
  }

}

