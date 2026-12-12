import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClueScroll } from './ClueScroll.js';
import { LocationClueScroll } from './LocationClueScroll.js';
import { NpcClueScroll } from './NpcClueScroll.js';
import { ImmutableList } from '../../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { NPC } from '../../../../api/NPC.js';
import { NPCComposition } from '../../../../api/NPCComposition.js';
import { Quest } from '../../../../api/Quest.js';
import { QuestState } from '../../../../api/QuestState.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { NpcID } from '../../../../api/gameval/NpcID.js';
import { TITLED_CONTENT_COLOR } from '../ClueScrollOverlay.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { IMAGE_Z_OFFSET } from '../ClueScrollWorldOverlay.js';
import { OverlayUtil } from '../../../ui/overlay/OverlayUtil.js';
import { LineComponent } from '../../../ui/overlay/components/LineComponent.js';
import { PanelComponent } from '../../../ui/overlay/components/PanelComponent.js';
import { TitleComponent } from '../../../ui/overlay/components/TitleComponent.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class CipherClue extends ClueScroll {
  static __f_CLUES_done = false;
  static get CLUES() {
    if (!CipherClue.__f_CLUES_done) { CipherClue.__f_CLUES_done = true; CipherClue.__f_CLUES = ImmutableList.of_(CipherClue.builder().itemId(ItemID.TRAIL_CLUE_MEDIUM_CIPHER004).text("BMJ UIF LFCBC TFMMFS").npc(NpcID.FEUD_KEBABMAN_MULTI).location(new WorldPoint(3354, 2974, 0)).area("Pollnivneach").question("How many coins would you need to purchase 133 kebabs from me?").answer("399").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_MEDIUM_CIPHER006).text("GUHCHO").npc(NpcID.PRIESTPERILTRAPPEDMONK_VIS).location(new WorldPoint(3440, 9895, 0)).area("Paterdomus").question("Please solve this for x: 7x - 28=21").answer("7").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_MEDIUM_CIPHER005).text("BZOSZHM GZQKZM").npc(NpcID.CAPTAIN_HARLAN).location(new WorldPoint(3218, 3238, 0)).area("North of Lumbridge castle").question("How many snakeskins are needed in order to craft 44 boots, 29 vambraces and 34 bandanas?").answer("666").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_HARD_CIPHER004).text("ZHLUG ROG PDQ").npc(NpcID.KALPHITE_OLDMAN).location(new WorldPoint(3224, 3112, 0)).area("Kalphite Lair entrance. Fairy ring BIQ").question("SIX LEGS! All of them have 6! There are 25 of them! How many legs?").answer("150").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_MEDIUM_CIPHER003).text("ECRVCKP MJCNGF").npc(NpcID.PISCARILIUS_CAPTAIN_KHALED_DEFAULT).location(new WorldPoint(1845, 3754, 0)).area("Large eastern building in Port Piscarilius").question("How many fishing cranes can you find around here?").answer("5").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_HARD_CIPHER001).text("OVEXON").npc(NpcID.ROVING_FEMALE_WOODELF_TEMP_1).locationProvider((plugin) => (CipherClue.isElunedInPrifddinas(plugin) ? new WorldPoint(3229, 6062, 0) : new WorldPoint(2289, 3144, 0))).areaProvider((plugin) => (CipherClue.isElunedInPrifddinas(plugin) ? "Prifddinas" : "Outside Lletya")).question("A question on elven crystal math. I have 5 and 3 crystals, large and small respectively. A large crystal is worth 10,000 coins and a small is worth but 1,000. How much are all my crystals worth?").answer("53,000").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_HARD_CIPHER005).text("VTYR APCNTGLW").npc(NpcID.KING_PERCIVAL).location(new WorldPoint(2634, 4682, 1)).area("Fisher Realm, first floor. Fairy ring BJR").question("How many cannons are on this here castle?").answer("5").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_HARD_CIPHER002).text("UZZU MUJHRKYYKJ").npc(NpcID.BRUT_OTTO).location(new WorldPoint(2501, 3487, 0)).area("Otto's Grotto").question("How many pyre sites are found around this lake?").answer("3").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_MEDIUM_CIPHER002).text("XJABSE USBJCPSO").npc(NpcID.TRAIBORN).location(new WorldPoint(3112, 3162, 0)).area("First floor of Wizards Tower. Fairy ring DIS").question("How many air runes would I need to cast 630 wind waves?").answer("3150").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_HARD_CIPHER006).text("HCKTA IQFHCVJGT").npc(NpcID.FAIRY_GODFATHER2).location(new WorldPoint(2446, 4428, 0)).area("Zanaris throne room").question("There are 3 inputs and 4 letters on each ring How many total individual fairy ring codes are possible?").answer("64").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_HARD_CIPHER003).text("ZSBKDO ZODO").npc(NpcID.DEAL_PETE).location(new WorldPoint(3680, 3537, 0)).area("Dock northeast of the Ectofuntus").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_HARD_CIPHER007).text("GBJSZ RVFFO").npc(NpcID.FAIRY_QUEEN).location(new WorldPoint(2347, 4435, 0)).area("Fairy Resistance Hideout").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_MEDIUM_CIPHER001).text("QSPGFTTPS HSBDLMFCPOF").npc(NpcID.ARCEUUS_LIBRARY_CUSTOMER_3).location(new WorldPoint(1625, 3802, 0)).area("Ground floor of Arceuus Library").question("How many round tables can be found on this floor of the library?").answer("9").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_HARD_CIPHER009).text("IWPPLQTP").npc(NpcID.GUNNJORN).location(new WorldPoint(2541, 3548, 0)).area("Barbarian Outpost Agility course").build(), CipherClue.builder().itemId(ItemID.TRAIL_CLUE_HARD_CIPHER008).text("BSOPME MZETQPS").npc(NpcID.SWAN_ARNOLD).location(new WorldPoint(2329, 3689, 0)).area("Piscatoris Fishing Colony general store/bank").build(), CipherClue.builder().itemId(ItemID.CLUEQUEST_CLUE1).text("ESBZOPS QJH QFO").location(new WorldPoint(3077, 3260, 0)).area("Inside of Martin the Master Gardener's pig pen in Draynor Village.").build(), CipherClue.builder().itemId(ItemID.TRAIL_HARD_CIPHER_VM01).text("BXJA UNJMNA YRCAR").npc(NpcID.HUNTER_GUILD_PITRI).location(new WorldPoint(1559, 3045, 0)).area("Top of the Hunter Guild").build(), CipherClue.builder().itemId(ItemID.TRAIL_HARD_CIPHER_VM02).text("YAROYGR").npc(NpcID.KASTORI_FISHING_TRADER).location(new WorldPoint(1376, 3037, 0)).area("Kastori").question("If a fish can feed four people, and I'm hosting 15 guests, how many whole fish will I need?").answer("4").build()); }
    return CipherClue.__f_CLUES;
  }
  static set CLUES(v) { CipherClue.__f_CLUES = v; CipherClue.__f_CLUES_done = true; }
  itemId = 0;
  text;
  npc = 0;
  locationProvider;
  areaProvider;
  question;
  answer;

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
  }

  getText() {
    return this.text;
  }

  setText(v) {
    this.text = v;
  }

  getNpc() {
    return this.npc;
  }

  setNpc(v) {
    this.npc = v;
  }

  getLocationProvider() {
    return this.locationProvider;
  }

  setLocationProvider(v) {
    this.locationProvider = v;
  }

  getAreaProvider() {
    return this.areaProvider;
  }

  setAreaProvider(v) {
    this.areaProvider = v;
  }

  getQuestion() {
    return this.question;
  }

  setQuestion(v) {
    this.question = v;
  }

  getAnswer() {
    return this.answer;
  }

  setAnswer(v) {
    this.answer = v;
  }

  static __fieldAnns = {
    question: { type: "String", anns: ["Nullable"], ctor: () => String },
    answer: { type: "String", anns: ["Nullable"], ctor: () => String },
  };

  static __ctorParams = {
    9: [{ type: "Integer", ctor: () => Integer }, { type: "String", ctor: () => String }, { type: "Integer", ctor: () => Integer }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "Function" }, { type: "String", ctor: () => String }, { type: "Function" }, { type: "String", ctor: () => String }, { type: "String", ctor: () => String }],
  };

  constructor(itemId, text, npc, location, locationProvider, area, areaProvider, question, answer) {
    super(...arguments);
    (this.itemId = ((itemId != null) ? itemId : (-1)));
    (this.text = ("The cipher reveals who to speak to next: " + text));
    (this.npc = ((npc != null) ? npc : (-1)));
    (this.locationProvider = ((locationProvider != null) ? locationProvider : (plugin) => location));
    (this.areaProvider = ((areaProvider != null) ? areaProvider : (plugin) => area));
    (this.question = question);
    (this.answer = answer);
  }

  static __clinitDone = false;
  static __clinit() {
    if (CipherClue.__clinitDone) return;
    CipherClue.__clinitDone = true;
  }

  getLocation(plugin) {
    return this.locationProvider.apply(plugin);
  }

  getArea(plugin) {
    return this.areaProvider.apply(plugin);
  }

  makeOverlayHint(panelComponent, plugin) {
    panelComponent.getChildren().add(TitleComponent.builder().text("Cipher Clue").build());
    let npc = this.getNpcComposition(plugin);
    if ((npc != null))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("NPC:").build());
      panelComponent.getChildren().add(LineComponent.builder().left(npc.getName()).leftColor(TITLED_CONTENT_COLOR).build());
    }
    panelComponent.getChildren().add(LineComponent.builder().left("Location:").build());
    panelComponent.getChildren().add(LineComponent.builder().left(this.getArea(plugin)).leftColor(TITLED_CONTENT_COLOR).build());
    if ((getAnswer() != null))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Answer:").build());
      panelComponent.getChildren().add(LineComponent.builder().left(getAnswer()).leftColor(TITLED_CONTENT_COLOR).build());
    }
    renderOverlayNote(panelComponent, plugin);
  }

  makeWorldOverlayHint(graphics, plugin) {
    if ((!this.getLocation(plugin).isInScene(plugin.getClient())))
    {
      return;
    }
    if ((plugin.getNpcsToMark() != null))
    {
      for (const npc of plugin.getNpcsToMark())
      {
        OverlayUtil.renderActorOverlayImage(graphics, npc, plugin.getClueScrollImage(), Color.ORANGE, IMAGE_Z_OFFSET);
      }
    }
  }

  static forItemId(itemId) {
    CipherClue.__clinit();
    for (const clue of CipherClue.CLUES)
    {
      if ((clue.itemId == itemId))
      {
        return clue;
      }
    }
    return null;
  }

  static forText(text) {
    CipherClue.__clinit();
    for (const clue of CipherClue.CLUES)
    {
      if ((__eqIgnoreCase(text, clue.text) || __eqIgnoreCase(text, clue.question)))
      {
        return clue;
      }
    }
    return null;
  }

  getNpcs(plugin) {
    let comp = this.getNpcComposition(plugin);
    return [((comp == null) ? null : comp.getName())];
  }

  getConfigKeys() {
    return [__hash(this.text)];
  }

  getNpcComposition(plugin) {
    if ((this.npc == (-1)))
    {
      return null;
    }
    let composition = plugin.getClient().getNpcDefinition(this.npc);
    if ((composition.getConfigs() != null))
    {
      (composition = composition.transform());
    }
    return composition;
  }

  static isElunedInPrifddinas(plugin) {
    CipherClue.__clinit();
    return (Quest.SONG_OF_THE_ELVES.getState(plugin.getClient()) == QuestState.FINISHED);
  }

}

