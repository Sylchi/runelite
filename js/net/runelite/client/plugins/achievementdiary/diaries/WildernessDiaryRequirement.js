import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Quest } from '../../../../api/Quest.js';
import { Skill } from '../../../../api/Skill.js';
import { GenericDiaryRequirement } from '../GenericDiaryRequirement.js';
import { OrRequirement } from '../OrRequirement.js';
import { QuestRequirement } from '../QuestRequirement.js';
import { SkillRequirement } from '../SkillRequirement.js';

export class WildernessDiaryRequirement extends GenericDiaryRequirement {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    add("Cast Low Alchemy at the Fountain of Rune.", new SkillRequirement(Skill.MAGIC, 21));
    add("Kill an Earth Warrior in the Wilderness beneath Edgeville.", new SkillRequirement(Skill.AGILITY, 15));
    add("Mine some Iron ore in the Wilderness.", new SkillRequirement(Skill.MINING, 15));
    add("Have the Mage of Zamorak teleport you to the Abyss.", new QuestRequirement(Quest.ENTER_THE_ABYSS));
    add("Mine some Mithril ore in the wilderness.", new SkillRequirement(Skill.MINING, 55));
    add("Chop some yew logs from a fallen Ent.", new SkillRequirement(Skill.WOODCUTTING, 61));
    add("Enter the Wilderness Godwars Dungeon.", new OrRequirement(new SkillRequirement(Skill.AGILITY, 60), new SkillRequirement(Skill.STRENGTH, 60)));
    add("Complete a lap of the Wilderness Agility course.", new SkillRequirement(Skill.AGILITY, 52));
    add("Charge an Earth Orb.", new SkillRequirement(Skill.MAGIC, 60));
    add("Kill a Bloodveld in the Wilderness Godwars Dungeon.", new SkillRequirement(Skill.SLAYER, 50));
    add("Smith a Golden helmet in the Resource Area.", new SkillRequirement(Skill.SMITHING, 50), new QuestRequirement(Quest.BETWEEN_A_ROCK, true));
    add("Cast one of the 3 God spells against another player in the Wilderness.", new SkillRequirement(Skill.MAGIC, 60), new QuestRequirement(Quest.MAGE_ARENA_I));
    add("Charge an Air Orb.", new SkillRequirement(Skill.MAGIC, 66));
    add("Catch a Black Salamander in the Wilderness.", new SkillRequirement(Skill.HUNTER, 67));
    add("Smith an Adamant scimitar in the Resource Area.", new SkillRequirement(Skill.SMITHING, 75));
    add("Take the agility shortcut from Trollheim into the Wilderness.", new SkillRequirement(Skill.AGILITY, 64), new QuestRequirement(Quest.DEATH_PLATEAU));
    add("Kill a Spiritual warrior in the Wilderness Godwars Dungeon.", new SkillRequirement(Skill.SLAYER, 68));
    add("Fish some Raw Lava Eel in the Wilderness.", new SkillRequirement(Skill.FISHING, 53));
    add("Teleport to Ghorrock.", new SkillRequirement(Skill.MAGIC, 96), new QuestRequirement(Quest.DESERT_TREASURE_I));
    add("Fish and Cook a Dark Crab in the Resource Area.", new SkillRequirement(Skill.FISHING, 85), new SkillRequirement(Skill.COOKING, 90));
    add("Smith a rune scimitar from scratch in the Resource Area.", new SkillRequirement(Skill.MINING, 85), new SkillRequirement(Skill.SMITHING, 90));
    add("Steal from the Rogues' chest.", new SkillRequirement(Skill.THIEVING, 84));
    add("Slay a spiritual mage inside the wilderness Godwars Dungeon.", new SkillRequirement(Skill.SLAYER, 83), new OrRequirement(new SkillRequirement(Skill.AGILITY, 60), new SkillRequirement(Skill.STRENGTH, 60)));
    add("Cut and burn some magic logs in the Resource Area.", new SkillRequirement(Skill.WOODCUTTING, 75), new SkillRequirement(Skill.FIREMAKING, 75));
  }

  static __clinitDone = false;
  static __clinit() {
    if (WildernessDiaryRequirement.__clinitDone) return;
    WildernessDiaryRequirement.__clinitDone = true;
  }

}

