import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Quest } from '../../../../api/Quest.js';
import { Skill } from '../../../../api/Skill.js';
import { GenericDiaryRequirement } from '../GenericDiaryRequirement.js';
import { QuestRequirement } from '../QuestRequirement.js';
import { SkillRequirement } from '../SkillRequirement.js';

export class ArdougneDiaryRequirement extends GenericDiaryRequirement {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    add("Have Wizard Cromperty teleport you to the Rune Essence mine.", new QuestRequirement(Quest.RUNE_MYSTERIES));
    add("Steal a cake from the Ardougne market stalls.", new SkillRequirement(Skill.THIEVING, 5));
    add("Enter the Combat Training Camp north of W. Ardougne.", new QuestRequirement(Quest.BIOHAZARD));
    add("Enter the Unicorn pen in Ardougne zoo using Fairy rings.", new QuestRequirement(Quest.FAIRYTALE_II__CURE_A_QUEEN, true));
    add("Grapple over Yanille's south wall.", new SkillRequirement(Skill.AGILITY, 39), new SkillRequirement(Skill.STRENGTH, 38), new SkillRequirement(Skill.RANGED, 21));
    add("Harvest some strawberries from the Ardougne farming patch.", new SkillRequirement(Skill.FARMING, 31));
    add("Cast the Ardougne Teleport spell.", new SkillRequirement(Skill.MAGIC, 51), new QuestRequirement(Quest.PLAGUE_CITY));
    add("Travel to Castlewars by Hot Air Balloon.", new SkillRequirement(Skill.FIREMAKING, 50), new QuestRequirement(Quest.ENLIGHTENED_JOURNEY));
    add("Claim buckets of sand from Bert in Yanille.", new SkillRequirement(Skill.CRAFTING, 49), new QuestRequirement(Quest.THE_HAND_IN_THE_SAND));
    add("Catch any fish on the Fishing Platform.", new QuestRequirement(Quest.SEA_SLUG, true));
    add("Pickpocket the master farmer north of Ardougne.", new SkillRequirement(Skill.THIEVING, 38));
    add("Collect some Nightshade from the Skavid Caves.", new QuestRequirement(Quest.WATCHTOWER, true));
    add("Kill a swordchick in the Tower of Life.", new QuestRequirement(Quest.TOWER_OF_LIFE));
    add("Equip Iban's upgraded staff or upgrade an Iban staff.", new SkillRequirement(Skill.MAGIC, 50), new SkillRequirement(Skill.ATTACK, 50), new QuestRequirement(Quest.UNDERGROUND_PASS));
    add("Visit the Island East of the Necromancer's tower.", new QuestRequirement(Quest.FAIRYTALE_II__CURE_A_QUEEN, true));
    add("Recharge some Jewellery at the Totem in the Legends Guild.", new QuestRequirement(Quest.LEGENDS_QUEST));
    add("Recharge some Jewellery at Totem in the Legends Guild.", new QuestRequirement(Quest.LEGENDS_QUEST));
    add("Enter the Magic Guild.", new SkillRequirement(Skill.MAGIC, 66));
    add("Steal from a chest in Ardougne Castle.", new SkillRequirement(Skill.THIEVING, 72));
    add("Have a zookeeper put you in Ardougne Zoo's monkey cage.", new QuestRequirement(Quest.MONKEY_MADNESS_I, true));
    add("Teleport to the Watchtower.", new SkillRequirement(Skill.MAGIC, 58), new QuestRequirement(Quest.WATCHTOWER));
    add("Catch a Red Salamander.", new SkillRequirement(Skill.HUNTER, 59));
    add("Check the health of a Palm tree near tree gnome village.", new SkillRequirement(Skill.FARMING, 68));
    add("Pick some Poison Ivy berries from the patch south of Ardougne.", new SkillRequirement(Skill.FARMING, 70));
    add("Smith a Mithril platebody near Ardougne.", new SkillRequirement(Skill.SMITHING, 68));
    add("Enter your POH from Yanille.", new SkillRequirement(Skill.CONSTRUCTION, 50));
    add("Smith a Dragon sq shield in West Ardougne.", new SkillRequirement(Skill.SMITHING, 60), new QuestRequirement(Quest.LEGENDS_QUEST));
    add("Craft some Death runes from Essence.", new SkillRequirement(Skill.RUNECRAFT, 65), new QuestRequirement(Quest.MOURNINGS_END_PART_II));
    add("Catch a Manta ray in the Fishing Trawler and cook it in Port Khazard.", new SkillRequirement(Skill.FISHING, 81), new SkillRequirement(Skill.COOKING, 91));
    add("Picklock the door to the basement of Yanille Agility Dungeon.", new SkillRequirement(Skill.THIEVING, 82));
    add("Pickpocket a Hero.", new SkillRequirement(Skill.THIEVING, 80));
    add("Make a rune crossbow yourself from scratch within Witchaven or Yanille.", new SkillRequirement(Skill.CRAFTING, 10), new SkillRequirement(Skill.SMITHING, 91), new SkillRequirement(Skill.FLETCHING, 69));
    add("Imbue a Salve amulet at Nightmare Zone, or equip a Salve amulet that was imbued there.", new QuestRequirement(Quest.HAUNTED_MINE));
    add("Pick some Torstol from the patch north of Ardougne.", new SkillRequirement(Skill.FARMING, 85));
    add("Complete a lap of Ardougne's rooftop agility course.", new SkillRequirement(Skill.AGILITY, 90));
    add("Cast Ice Barrage on another player within Castle Wars.", new SkillRequirement(Skill.MAGIC, 94), new QuestRequirement(Quest.DESERT_TREASURE_I));
  }

  static __clinitDone = false;
  static __clinit() {
    if (ArdougneDiaryRequirement.__clinitDone) return;
    ArdougneDiaryRequirement.__clinitDone = true;
  }

}

