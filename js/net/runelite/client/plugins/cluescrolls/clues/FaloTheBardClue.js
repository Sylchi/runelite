import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClueScroll } from './ClueScroll.js';
import { EmoteClue } from './EmoteClue.js';
import { NpcClueScroll } from './NpcClueScroll.js';
import { ImmutableList } from '../../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Item } from '../../../../api/Item.js';
import { NPC } from '../../../../api/NPC.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { TITLED_CONTENT_COLOR } from '../ClueScrollOverlay.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { IMAGE_Z_OFFSET } from '../ClueScrollWorldOverlay.js';
import { AnyRequirementCollection } from './item/AnyRequirementCollection.js';
import { ItemRequirement } from './item/ItemRequirement.js';
import { RangeItemRequirement } from './item/RangeItemRequirement.js';
import { SingleItemRequirement } from './item/SingleItemRequirement.js';
import { FontManager } from '../../../ui/FontManager.js';
import { OverlayUtil } from '../../../ui/overlay/OverlayUtil.js';
import { LineComponent } from '../../../ui/overlay/components/LineComponent.js';
import { PanelComponent } from '../../../ui/overlay/components/PanelComponent.js';
import { TitleComponent } from '../../../ui/overlay/components/TitleComponent.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class FaloTheBardClue extends ClueScroll {
  static __f_CLUE_TEXT_PREFIX_done = false;
  static get CLUE_TEXT_PREFIX() {
    if (!FaloTheBardClue.__f_CLUE_TEXT_PREFIX_done) { FaloTheBardClue.__f_CLUE_TEXT_PREFIX_done = true; FaloTheBardClue.__f_CLUE_TEXT_PREFIX = Pattern.compile("^(?:Okay, )?here goes\\.\\.\\. ", Pattern.CASE_INSENSITIVE); }
    return FaloTheBardClue.__f_CLUE_TEXT_PREFIX;
  }
  static set CLUE_TEXT_PREFIX(v) { FaloTheBardClue.__f_CLUE_TEXT_PREFIX = v; FaloTheBardClue.__f_CLUE_TEXT_PREFIX_done = true; }
  static __f_CLUES_done = false;
  static get CLUES() {
    if (!FaloTheBardClue.__f_CLUES_done) { FaloTheBardClue.__f_CLUES_done = true; FaloTheBardClue.__f_CLUES = ImmutableList.of_(new FaloTheBardClue("A blood red weapon, a strong curved sword, found on the island of primate lords.", FaloTheBardClue.any("Dragon scimitar", FaloTheBardClue.item(ItemID.DRAGON_SCIMITAR), FaloTheBardClue.item(ItemID.DRAGON_SCIMITAR_ORNAMENT))), new FaloTheBardClue("A book that preaches of some great figure, lending strength, might and vigour.", FaloTheBardClue.any("Any completed god book", FaloTheBardClue.item(ItemID.SARADOMINBOOK_COMPLETE), FaloTheBardClue.item(ItemID.GUTHIXBOOK_COMPLETE), FaloTheBardClue.item(ItemID.ZAMORAKBOOK_COMPLETE), FaloTheBardClue.item(ItemID.ARMADYLBOOK_COMPLETE), FaloTheBardClue.item(ItemID.BANDOSBOOK_COMPLETE), FaloTheBardClue.item(ItemID.ZAROSBOOK_COMPLETE), FaloTheBardClue.item(ItemID.LEAGUE_3_BOOK_SARADOMIN), FaloTheBardClue.item(ItemID.LEAGUE_3_BOOK_GUTHIX), FaloTheBardClue.item(ItemID.LEAGUE_3_BOOK_ZAMORAK), FaloTheBardClue.item(ItemID.LEAGUE_3_BOOK_ARMADYL), FaloTheBardClue.item(ItemID.LEAGUE_3_BOOK_BANDOS), FaloTheBardClue.item(ItemID.LEAGUE_3_BOOK_ZAROS))), new FaloTheBardClue("A bow of elven craft was made, it shimmers bright, but will soon fade.", FaloTheBardClue.any("Crystal Bow", EmoteClue.ACTIVE_CRYSTAL_BOW_OR_BOW_OF_FAERDHINEN)), new FaloTheBardClue("A fiery axe of great inferno, when you use it, you'll wonder where the logs go.", FaloTheBardClue.any("Infernal axe", FaloTheBardClue.item(ItemID.INFERNAL_AXE), FaloTheBardClue.item(ItemID.INFERNAL_AXE_EMPTY), FaloTheBardClue.item(ItemID.TRAILBLAZER_AXE), FaloTheBardClue.item(ItemID.TRAILBLAZER_AXE_EMPTY), FaloTheBardClue.item(ItemID.TRAILBLAZER_RELOADED_AXE), FaloTheBardClue.item(ItemID.TRAILBLAZER_RELOADED_AXE_EMPTY))), new FaloTheBardClue("A mark used to increase one's grace, found atop a seer's place.", FaloTheBardClue.item(ItemID.GRACE)), new FaloTheBardClue("A molten beast with fiery breath, you acquire these with its death.", FaloTheBardClue.item(ItemID.LAVA_DRAGON_BONES)), new FaloTheBardClue("A shiny helmet of flight, to obtain this with melee, struggle you might.", FaloTheBardClue.item(ItemID.ARMADYL_HELMET)), new FaloTheBardClue("A sword held in the other hand, red its colour, Cyclops strength you must withstand.", FaloTheBardClue.any("Dragon or Avernic Defender", FaloTheBardClue.item(ItemID.DRAGON_PARRYINGDAGGER), FaloTheBardClue.item(ItemID.DRAGON_PARRYINGDAGGER_T), FaloTheBardClue.item(ItemID.DRAGON_PARRYINGDAGGER_TROUVER), FaloTheBardClue.item(ItemID.DRAGON_PARRYINGDAGGER_T_TROUVER), FaloTheBardClue.item(ItemID.INFERNAL_DEFENDER), FaloTheBardClue.item(ItemID.INFERNAL_DEFENDER_TROUVER), FaloTheBardClue.item(ItemID.INFERNAL_DEFENDER_GHOMMAL_5), FaloTheBardClue.item(ItemID.INFERNAL_DEFENDER_GHOMMAL_5_TROUVER), FaloTheBardClue.item(ItemID.INFERNAL_DEFENDER_GHOMMAL_6), FaloTheBardClue.item(ItemID.INFERNAL_DEFENDER_GHOMMAL_6_TROUVER))), new FaloTheBardClue("A token used to kill mythical beasts, in hopes of a blade or just for an xp feast.", FaloTheBardClue.item(ItemID.WARGUILD_TOKENS)), new FaloTheBardClue("Green is my favourite, mature ale I do love, this takes your herblore above.", FaloTheBardClue.item(ItemID.MATURE_GREENMANS_ALE)), new FaloTheBardClue("It can hold down a boat or crush a goat, this object, you see, is quite heavy.", FaloTheBardClue.any("Barrelchest anchor", FaloTheBardClue.item(ItemID.BRAIN_ANCHOR), FaloTheBardClue.item(ItemID.BH_BRAIN_ANCHOR_IMBUE))), new FaloTheBardClue("It comes from the ground, underneath the snowy plain. Trolls aplenty, with what looks like a mane.", FaloTheBardClue.item(ItemID.BASALT)), new FaloTheBardClue("No attack to wield, only strength is required, made of obsidian, but with no room for a shield.", FaloTheBardClue.any("Tzhaar-ket-om", FaloTheBardClue.item(ItemID.TZHAAR_MAUL), FaloTheBardClue.item(ItemID.TZHAAR_MAUL_T))), new FaloTheBardClue("Penance healers runners and more, obtaining this body often gives much deplore.", FaloTheBardClue.any("Fighter Torso", FaloTheBardClue.item(ItemID.BARBASSAULT_PENANCE_FIGHTER_TORSO), FaloTheBardClue.item(ItemID.BARBASSAULT_PENANCE_FIGHTER_TORSO_TROUVER))), new FaloTheBardClue("Strangely found in a chest, many believe these gloves are the best.", FaloTheBardClue.item(ItemID.HUNDRED_GAUNTLETS_LEVEL_10)), new FaloTheBardClue("These gloves of white won't help you fight, but aid in cooking, they just might.", FaloTheBardClue.item(ItemID.GAUNTLETS_OF_COOKING)), new FaloTheBardClue("They come from some time ago, from a land unto the east. Fossilised they have become, this small and gentle beast.", FaloTheBardClue.item(ItemID.FOSSIL_NUMULITE)), new FaloTheBardClue("To slay a dragon you must first do, before this chest piece can be put on you.", FaloTheBardClue.item(ItemID.RUNE_PLATEBODY)), new FaloTheBardClue("Vampyres are agile opponents, damaged best with a weapon of many components.", FaloTheBardClue.any("Rod of Ivandis or Ivandis/Blisterwood/Hallowed flail", FaloTheBardClue.range(ItemID.BURGH_ROD_COMMAND_FINAL_10, ItemID.BURGH_ROD_COMMAND_FINAL_1), FaloTheBardClue.item(ItemID.IVANDIS_FLAIL), FaloTheBardClue.item(ItemID.BLISTERWOOD_FLAIL), FaloTheBardClue.item(ItemID.HALLOWED_FLAIL))), new FaloTheBardClue("You won't bring me to heel, unless you have a bright red keel.", FaloTheBardClue.item(ItemID.SAILING_BOAT_KEEL_PART_DRAGON))); }
    return FaloTheBardClue.__f_CLUES;
  }
  static set CLUES(v) { FaloTheBardClue.__f_CLUES = v; FaloTheBardClue.__f_CLUES_done = true; }
  static __f_LOCATION_done = false;
  static get LOCATION() {
    if (!FaloTheBardClue.__f_LOCATION_done) { FaloTheBardClue.__f_LOCATION_done = true; FaloTheBardClue.__f_LOCATION = new WorldPoint(2689, 3550, 0); }
    return FaloTheBardClue.__f_LOCATION;
  }
  static set LOCATION(v) { FaloTheBardClue.__f_LOCATION = v; FaloTheBardClue.__f_LOCATION_done = true; }
  static __f_FALO_THE_BARD_done = false;
  static get FALO_THE_BARD() {
    if (!FaloTheBardClue.__f_FALO_THE_BARD_done) { FaloTheBardClue.__f_FALO_THE_BARD_done = true; FaloTheBardClue.__f_FALO_THE_BARD = "Falo the Bard"; }
    return FaloTheBardClue.__f_FALO_THE_BARD;
  }
  static set FALO_THE_BARD(v) { FaloTheBardClue.__f_FALO_THE_BARD = v; FaloTheBardClue.__f_FALO_THE_BARD_done = true; }
  text;
  itemRequirements;

  getText() {
    return this.text;
  }

  setText(v) {
    this.text = v;
  }

  getItemRequirements() {
    return this.itemRequirements;
  }

  setItemRequirements(v) {
    this.itemRequirements = v;
  }

  static __fieldAnns = {
    itemRequirements: { type: "ItemRequirement", anns: ["Nonnull"] },
  };

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "ItemRequirement" }],
  };

  constructor(text, itemRequirements) {
    super(...arguments);
    (this.text = text);
    (this.itemRequirements = itemRequirements);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FaloTheBardClue.__clinitDone) return;
    FaloTheBardClue.__clinitDone = true;
  }

  static item(itemId) {
    FaloTheBardClue.__clinit();
    return new SingleItemRequirement(itemId);
  }

  static any(name, requirements) {
    FaloTheBardClue.__clinit();
    return new AnyRequirementCollection(name, requirements);
  }

  static range(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return FaloTheBardClue.range$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'number' && typeof __args[2] === 'number') return FaloTheBardClue.range$3(...__args);
    }
  }

  static range$2(startItemId, endItemId) {
    FaloTheBardClue.__clinit();
    return FaloTheBardClue.range(null, startItemId, endItemId);
  }

  static range$3(name, startItemId, endItemId) {
    FaloTheBardClue.__clinit();
    return new RangeItemRequirement(name, startItemId, endItemId);
  }

  makeOverlayHint(panelComponent, plugin) {
    panelComponent.getChildren().add(TitleComponent.builder().text("Falo the Bard Clue").build());
    panelComponent.getChildren().add(LineComponent.builder().left("NPC:").build());
    panelComponent.getChildren().add(LineComponent.builder().left(FaloTheBardClue.FALO_THE_BARD).leftColor(TITLED_CONTENT_COLOR).build());
    panelComponent.getChildren().add(LineComponent.builder().left("Item:").build());
    let inventory = plugin.getInventoryItems();
    if ((inventory == null))
    {
      (inventory = new Array(0));
    }
    for (const requirement of this.itemRequirements)
    {
      let inventoryFulfilled = requirement.fulfilledBy(inventory);
      panelComponent.getChildren().add(LineComponent.builder().left(requirement.getCollectiveName(plugin.getClient())).leftColor(TITLED_CONTENT_COLOR).right((inventoryFulfilled ? "✓" : "✗")).rightFont(FontManager.getDefaultFont()).rightColor((inventoryFulfilled ? Color.GREEN : Color.RED)).build());
    }
    renderOverlayNote(panelComponent, plugin);
  }

  makeWorldOverlayHint(graphics, plugin) {
    if ((!FaloTheBardClue.LOCATION.isInScene(plugin.getClient())))
    {
      return;
    }
    for (const npc of plugin.getNpcsToMark())
    {
      OverlayUtil.renderActorOverlayImage(graphics, npc, plugin.getClueScrollImage(), Color.ORANGE, IMAGE_Z_OFFSET);
    }
  }

  getNpcs(plugin) {
    return [FaloTheBardClue.FALO_THE_BARD];
  }

  getConfigKeys() {
    return [__hash(this.text)];
  }

  static forText(text) {
    FaloTheBardClue.__clinit();
    for (const clue of FaloTheBardClue.CLUES)
    {
      if (__eqIgnoreCase(clue.text, text))
      {
        return clue;
      }
    }
    return null;
  }

  static forChatboxText(sender, dialogText) {
    FaloTheBardClue.__clinit();
    if ((!__eq(FaloTheBardClue.FALO_THE_BARD, sender)))
    {
      return null;
    }
    let matcher = FaloTheBardClue.CLUE_TEXT_PREFIX.matcher(dialogText);
    if ((!matcher.find()))
    {
      return null;
    }
    return FaloTheBardClue.forText(dialogText.substring(matcher.end()));
  }

}

