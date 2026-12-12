import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Quest } from '../../../../api/Quest.js';
import { Skill } from '../../../../api/Skill.js';
import { GenericDiaryRequirement } from '../GenericDiaryRequirement.js';
import { QuestRequirement } from '../QuestRequirement.js';
import { SkillRequirement } from '../SkillRequirement.js';

export class FremennikDiaryRequirement extends GenericDiaryRequirement {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    add("Catch a Cerulean twitch.", new SkillRequirement(Skill.HUNTER, 11));
    add("Change your boots at Yrsa's Shoe Store.", new QuestRequirement(Quest.THE_FREMENNIK_TRIALS));
    add("Craft a tiara from scratch in Rellekka.", new SkillRequirement(Skill.CRAFTING, 23), new SkillRequirement(Skill.MINING, 20), new SkillRequirement(Skill.SMITHING, 20), new QuestRequirement(Quest.THE_FREMENNIK_TRIALS));
    add("Browse the Stonemasons shop.", new QuestRequirement(Quest.THE_GIANT_DWARF, true));
    add("Steal from the Keldagrim crafting or baker's stall.", new SkillRequirement(Skill.THIEVING, 5), new QuestRequirement(Quest.THE_GIANT_DWARF, true));
    add("Enter the Troll Stronghold.", new QuestRequirement(Quest.DEATH_PLATEAU), new QuestRequirement(Quest.TROLL_STRONGHOLD, true));
    add("Chop and burn some oak logs in the Fremennik Province.", new SkillRequirement(Skill.WOODCUTTING, 15), new SkillRequirement(Skill.FIREMAKING, 15));
    add("Slay a Brine rat.", new SkillRequirement(Skill.SLAYER, 47), new QuestRequirement(Quest.OLAFS_QUEST, true));
    add("Travel to the Snowy Hunter Area via Eagle.", new QuestRequirement(Quest.EAGLES_PEAK));
    add("Mine some coal in Rellekka.", new SkillRequirement(Skill.MINING, 30), new QuestRequirement(Quest.THE_FREMENNIK_TRIALS));
    add("Steal from the Rellekka Fish stalls.", new SkillRequirement(Skill.THIEVING, 42), new QuestRequirement(Quest.THE_FREMENNIK_TRIALS));
    add("Travel to Miscellania by Fairy ring.", new QuestRequirement(Quest.THE_FREMENNIK_TRIALS), new QuestRequirement(Quest.FAIRYTALE_II__CURE_A_QUEEN, true));
    add("Catch a Snowy knight.", new SkillRequirement(Skill.HUNTER, 35));
    add("Pick up your Pet Rock from your POH Menagerie.", new SkillRequirement(Skill.CONSTRUCTION, 37), new QuestRequirement(Quest.THE_FREMENNIK_TRIALS));
    add("Visit the Lighthouse from Waterbirth island.", new QuestRequirement(Quest.HORROR_FROM_THE_DEEP), new QuestRequirement(Quest.THE_FREMENNIK_TRIALS, true));
    add("Mine some gold at the Arzinian mine.", new SkillRequirement(Skill.MINING, 40), new QuestRequirement(Quest.BETWEEN_A_ROCK, true));
    add("Teleport to Trollheim.", new SkillRequirement(Skill.MAGIC, 61), new QuestRequirement(Quest.EADGARS_RUSE));
    add("Catch a Sabre-toothed Kyatt.", new SkillRequirement(Skill.HUNTER, 55));
    add("Mix a super defence potion in the Fremennik province.", new SkillRequirement(Skill.HERBLORE, 66));
    add("Steal from the Keldagrim Gem Stall.", new SkillRequirement(Skill.THIEVING, 75), new QuestRequirement(Quest.THE_GIANT_DWARF, true));
    add("Craft a Fremennik shield on Neitiznot.", new SkillRequirement(Skill.WOODCUTTING, 56), new QuestRequirement(Quest.THE_FREMENNIK_ISLES));
    add("Mine 5 Adamantite ores on Jatizso.", new SkillRequirement(Skill.MINING, 70), new QuestRequirement(Quest.THE_FREMENNIK_ISLES));
    add("Obtain 100% support from your kingdom subjects.", new QuestRequirement(Quest.THRONE_OF_MISCELLANIA));
    add("Teleport to Waterbirth Island.", new SkillRequirement(Skill.MAGIC, 72), new QuestRequirement(Quest.LUNAR_DIPLOMACY));
    add("Obtain the Blast Furnace Foreman's permission to use the Blast Furnace for free.", new SkillRequirement(Skill.SMITHING, 60), new QuestRequirement(Quest.THE_GIANT_DWARF, true));
    add("Craft 56 astral runes simultaneously from Essence without the use of Extracts.", new SkillRequirement(Skill.RUNECRAFT, 82), new QuestRequirement(Quest.LUNAR_DIPLOMACY));
    add("Create a dragonstone amulet in the Neitiznot furnace.", new SkillRequirement(Skill.CRAFTING, 80), new QuestRequirement(Quest.THE_FREMENNIK_ISLES, true));
    add("Complete a lap of the Rellekka agility course.", new SkillRequirement(Skill.AGILITY, 80));
    add("Kill the generals of Armadyl, Bandos, Saradomin and Zamorak in the God Wars Dungeon.", new SkillRequirement(Skill.AGILITY, 70), new SkillRequirement(Skill.STRENGTH, 70), new SkillRequirement(Skill.HITPOINTS, 70), new SkillRequirement(Skill.RANGED, 70), new QuestRequirement(Quest.TROLL_STRONGHOLD));
    add("Slay a Spiritual mage within the Godwars Dungeon.", new SkillRequirement(Skill.SLAYER, 83), new QuestRequirement(Quest.TROLL_STRONGHOLD));
  }

  static __clinitDone = false;
  static __clinit() {
    if (FremennikDiaryRequirement.__clinitDone) return;
    FremennikDiaryRequirement.__clinitDone = true;
  }

}

